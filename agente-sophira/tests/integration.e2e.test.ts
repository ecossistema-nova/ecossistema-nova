import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";
import {
  createFaciStoreFromEnv,
  type FaciStore,
  type FACIOperationRecord,
} from "../src/server/faciStore.ts";
import {
  INFINITEPAY_PRODUCT_SPECS,
  PostPaymentCoordinator,
  buildPostPaymentClientEmail,
  verifyInfinitePayPayment,
} from "../src/server/postPaymentService.ts";

const BASE_URL = (process.env.TEST_BASE_URL || "http://127.0.0.1:3000").replace(/\/+$/, "");
const ADMIN_TEST_EMAIL = "treorianova@gmail.com";

const isValidEmail = (email: unknown): boolean => {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254 || /[\r\n\0<>]/.test(trimmed)) return false;
  return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(trimmed);
};

async function apiJson(
  route: string,
  options: RequestInit = {}
): Promise<{ status: number; data: any; rawText: string }> {
  const res = await fetch(`${BASE_URL}${route}`, options);
  const rawText = await res.text();
  let data: any = null;
  try {
    data = JSON.parse(rawText);
  } catch {
    data = { rawText };
  }
  return { status: res.status, data, rawText };
}

function resolveLiveSmtpTransporter() {
  const host = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const user = (process.env.SMTP_USER || "").trim();
  const rawPass = (process.env.SMTP_PASS || process.env.SMTP_PASSWORD || "").trim();
  const pass =
    host.toLowerCase().includes("gmail") && /^[a-z0-9]{4}(?:\s+[a-z0-9]{4}){3}$/i.test(rawPass)
      ? rawPass.replace(/\s+/g, "")
      : rawPass;
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  if (!host || !user || !pass) return null;
  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
}

describe("Auditoria de Integração & E2E Controlado — N.O.V.A. / F.A.C.I.", () => {
  let store: FaciStore;
  let adminToken: string | null = null;
  const createdOperationCodes: string[] = [];
  const createdWebhookKeys: string[] = [];
  const createdStudyIds: string[] = [];
  let initialSeqLastValue: number | null = null;
  let initialSeqIsCalled: boolean | null = null;

  before(async () => {
    store = createFaciStoreFromEnv();
    await store.init();

    // Preserva estado original da sequência #F caso seja PostgreSQL
    if (store.mode === "postgres") {
      const pool = (store as any).pool;
      if (pool) {
        const seqRes = await pool.query("SELECT last_value, is_called FROM faci_codigo_seq");
        initialSeqLastValue = Number(seqRes.rows[0]?.last_value ?? 1);
        initialSeqIsCalled = Boolean(seqRes.rows[0]?.is_called);
      }
    }

    const masterPass = (process.env.MASTER_ADMIN_PASS || "").trim();
    const masterUser = (process.env.MASTER_ADMIN_USER || "eu.wolvo").trim();
    if (masterPass) {
      const auth = await apiJson("/api/faci/admin/verify-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: masterUser, password: masterPass }),
      });
      if (auth.status === 200 && auth.data?.token) {
        adminToken = auth.data.token;
      }
    }
  });

  after(async () => {
    // Limpeza garantida de todos os registros sintéticos criados nos testes
    if (store?.mode === "postgres") {
      const pool = (store as any).pool;
      if (pool) {
        for (const ek of createdWebhookKeys) {
          await pool.query("DELETE FROM faci_webhook_events WHERE event_key = $1", [ek]).catch(() => {});
        }
        for (const codigo of createdOperationCodes) {
          await pool.query("DELETE FROM faci_webhook_events WHERE codigo = $1", [codigo]).catch(() => {});
          await pool.query("DELETE FROM faci_operations WHERE codigo = $1", [codigo]).catch(() => {});
        }
        for (const studyId of createdStudyIds) {
          await pool.query("DELETE FROM faci_ecosystem_studies WHERE id = $1", [studyId]).catch(() => {});
        }
        if (initialSeqLastValue !== null && initialSeqIsCalled !== null) {
          await pool
            .query("SELECT setval('faci_codigo_seq', $1, $2)", [initialSeqLastValue, initialSeqIsCalled])
            .catch(() => {});
        }
      }
    }
    if (store) {
      await store.close();
    }
  });

  it("1. Verifica saúde básica, SPA /admin e paridade do catálogo com todos os 8 produtos", async () => {
    const health = await apiJson("/api/health");
    assert.equal(health.status, 200);
    assert.equal(health.data?.status, "ok");

    const adminHtml = await apiJson("/admin");
    assert.equal(adminHtml.status, 200);
    assert.ok(adminHtml.rawText.includes("<!doctype html") || adminHtml.rawText.includes("<!DOCTYPE html"));

    const catalog = await apiJson("/api/public/faci/catalog");
    assert.equal(catalog.status, 200);
    const modalidades: any[] = catalog.data?.modalidades || [];
    assert.equal(modalidades.length, 8);

    const expectedCatalog: Record<string, { valor: number; plataforma: string }> = {
      kit_navegacao_nova: { valor: 29.99, plataforma: "Kiwify" },
      kit_aplicacao_nova: { valor: 49.99, plataforma: "Kiwify" },
      rapido: { valor: 30, plataforma: "InfinitePay" },
      "1_marcha": { valor: 50, plataforma: "InfinitePay" },
      "2_marchas": { valor: 70, plataforma: "InfinitePay" },
      "3_marchas": { valor: 90, plataforma: "InfinitePay" },
      assessoria_personalizada: { valor: 150, plataforma: "InfinitePay" },
      oficina_lentes: { valor: 200, plataforma: "InfinitePay" },
    };

    for (const [id, exp] of Object.entries(expectedCatalog)) {
      const found = modalidades.find((m) => m.id === id);
      assert.ok(found, `Produto ${id} ausente no catálogo`);
      assert.equal(found.valor, exp.valor);
      assert.equal(found.plataforma, exp.plataforma);
    }

    // Validação de entrada em create-order (rejeita Kiwify e campos inválidos antes de ir à InfinitePay)
    const kiwifyOrder = await apiJson("/api/faci/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        modalidade: "kit_navegacao_nova",
        clienteNome: "Teste Auditoria",
        clienteEmail: ADMIN_TEST_EMAIL,
      }),
    });
    assert.equal(kiwifyOrder.status, 400);

    const badEmailOrder = await apiJson("/api/faci/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        modalidade: "rapido",
        clienteNome: "Teste Auditoria",
        clienteEmail: "invalido",
      }),
    });
    assert.equal(badEmailOrder.status, 400);
  });

  it("2. Auditoria de Segurança — fail-closed (401), bypass desabilitado (410), brute-force (429) e bloqueio Sophira β (403)", async () => {
    // Endpoint antigo desabilitado permanentemente
    const bypass = await apiJson("/api/faci/confirm-payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ codigo: "#F0001" }),
    });
    assert.equal(bypass.status, 410);

    // Todos os endpoints administrativos devem exigir token válido (401 sem token ou com token inválido)
    const protectedRoutes: Array<{ method: "GET" | "POST"; path: string; body?: unknown }> = [
      { method: "GET", path: "/api/faci/admin/operations" },
      { method: "GET", path: "/api/faci/admin/webhooks" },
      { method: "GET", path: "/api/webhook/infinitepay/logs" },
      { method: "GET", path: "/api/faci/admin/readiness" },
      { method: "GET", path: "/api/faci/admin/persistence-status" },
      { method: "GET", path: "/api/faci/admin/status-operacional" },
      { method: "GET", path: "/api/faci/admin/export-snapshot" },
      { method: "GET", path: "/api/faci/operations" },
      { method: "POST", path: "/api/faci/execute", body: { materia: "teste" } },
      { method: "POST", path: "/api/faci/admin/create-manual", body: { modalidade: "rapido" } },
      { method: "POST", path: "/api/faci/admin/save-devolutiva", body: { codigo: "#F0001", devolutivaText: "x" } },
      { method: "POST", path: "/api/faci/admin/update-status", body: { codigo: "#F0001", estado: "DISPONÍVEL" } },
      { method: "POST", path: "/api/faci/admin/confirm-operation", body: { codigo: "#F0001" } },
      { method: "POST", path: "/api/faci/admin/contingency-email-preview", body: { codigo: "#F0001" } },
      { method: "POST", path: "/api/faci/admin/mark-manual-delivery", body: { codigo: "#F0001" } },
      { method: "POST", path: "/api/faci/admin/retry-email", body: { codigo: "#F0001" } },
      { method: "POST", path: "/api/faci/admin/reprocess-pending", body: {} },
      { method: "POST", path: "/api/faci/admin/backup-snapshot", body: {} },
      { method: "POST", path: "/api/faci/admin/test-email", body: {} },
      { method: "POST", path: "/api/faci/send-devolutiva-email", body: { devolutivaText: "x" } },
      { method: "POST", path: "/api/faci/check-payment-api", body: { codigo: "#F0001" } },
      { method: "POST", path: "/api/faci/internal/process-webhook", body: { eventKey: "k" } },
    ];

    for (const r of protectedRoutes) {
      const noAuth = await apiJson(r.path, {
        method: r.method,
        headers: { "Content-Type": "application/json" },
        ...(r.method === "POST" ? { body: JSON.stringify(r.body || {}) } : {}),
      });
      assert.equal(noAuth.status, 401, `Rota ${r.method} ${r.path} deveria retornar 401 sem auth, retornou ${noAuth.status}`);

      const wrongAuth = await apiJson(r.path, {
        method: r.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer token-invalido-auditoria",
        },
        ...(r.method === "POST" ? { body: JSON.stringify(r.body || {}) } : {}),
      });
      assert.equal(wrongAuth.status, 401, `Rota ${r.method} ${r.path} deveria retornar 401 com token errado`);
    }

    // Bloqueio Sophira β (λ → 0)
    const perms = await apiJson("/api/sophira/permissions");
    assert.equal(perms.status, 200);
    const blockedTools: string[] = perms.data?.blockedCommercialServiceTools || [];
    assert.ok(blockedTools.length >= 9);

    for (const tool of blockedTools) {
      const toolRes = await apiJson("/ai/tools/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool, arguments: {} }),
      });
      assert.equal(toolRes.status, 403, `Ferramenta comercial ${tool} deveria bloquear com 403`);
      assert.equal(toolRes.data?.errorCode, "SERVICE_EXECUTION_FORBIDDEN_FOR_AGENT");
    }

    // Instrumento permitido continua funcionando
    const calcRes = await apiJson("/ai/tools/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tool: "calculate_nar_cac", arguments: { coerencia: 0.7, delta: 0.2 } }),
    });
    assert.equal(calcRes.status, 200);
    assert.equal(calcRes.data?.success, true);

    // Middleware de bloqueio de agente autônomo nos endpoints de serviço
    for (const svcRoute of ["/api/faci/create-order", "/api/faci/submit-material", "/api/faci/request-human"]) {
      const blocked = await apiJson(svcRoute, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-sophira-agent": "true",
        },
        body: JSON.stringify({}),
      });
      assert.equal(blocked.status, 403, `Endpoint ${svcRoute} deveria bloquear x-sophira-agent: true com 403`);
    }

    // Rate limiting / bloqueio por força bruta usando IP sintético isolado
    const testFakeIp = `198.51.100.${Math.floor(10 + Math.random() * 200)}`;
    for (let i = 1; i <= 5; i++) {
      const attempt = await apiJson("/api/faci/admin/verify-auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Forwarded-For": testFakeIp,
        },
        body: JSON.stringify({ username: "eu.wolvo", password: `senha-errada-${i}` }),
      });
      assert.equal(attempt.status, 401);
    }
    const lockedAttempt = await apiJson("/api/faci/admin/verify-auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": testFakeIp,
      },
      body: JSON.stringify({ username: "eu.wolvo", password: "senha-errada-6" }),
    });
    assert.equal(lockedAttempt.status, 429, "6ª tentativa inválida consecutiva deve retornar HTTP 429");

    // Isolamento no bundle frontend (se dist/assets existir)
    const distAssetsDir = path.join(process.cwd(), "dist", "assets");
    if (fs.existsSync(distAssetsDir)) {
      const jsFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith(".js"));
      const bundleContent = jsFiles.map((f) => fs.readFileSync(path.join(distAssetsDir, f), "utf-8")).join("\n");
      assert.ok(!bundleContent.includes("gci1pAMAMTLTL5fd9"), "URL do formulário privado vazou no bundle público!");
      for (const secretKey of ["MASTER_ADMIN_PASS", "MASTER_TOKEN", "ADMIN_AUTH_SALT", "SMTP_PASS"]) {
        const val = (process.env[secretKey] || "").trim();
        if (val.length >= 6) {
          assert.ok(!bundleContent.includes(val), `Segredo ${secretKey} vazou no bundle frontend!`);
        }
      }
    }
  });

  it("3. Comportamento Real dos Webhooks Live & Auditoria de Lacuna do Enfileiramento Cloud Tasks", async () => {
    assert.equal(store.mode, "postgres", "Teste exige store PostgreSQL ativo");

    // 3.1 Payload sem order_nsu -> 400
    const noNsu = await apiJson("/api/webhook/infinitepay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "paid" }),
    });
    assert.equal(noNsu.status, 400);

    // 3.2 order_nsu inexistente -> 404 + grava not_found no PG
    const fakeNsu = `NSU-UNKNOWN-${Date.now()}`;
    const fakeTx = `TX-UNKNOWN-${Date.now()}`;
    createdWebhookKeys.push(`${fakeNsu}::${fakeTx}::paid`);
    const unknownWh = await apiJson("/api/webhook/infinitepay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order_nsu: fakeNsu,
        transaction_nsu: fakeTx,
        status: "paid",
      }),
    });
    assert.equal(unknownWh.status, 404);

    // 3.3 Pedido PENDENTE real no PG recebendo webhook com Cloud Tasks não configurado:
    // Etapa 2A: persiste duravelmente no PG e executa fallback inline headless (202 pending_payment ou 503 retryable)
    const pendingNsu = `NSU-AUDIT-WH-${Date.now()}`;
    const pendingOp = await store.createOperation({
      modalidade: "rapido",
      modalidadeNome: INFINITEPAY_PRODUCT_SPECS.rapido.modalidadeNome,
      valor: 30,
      expectedAmountCentavos: 3000,
      pagamento: "PENDENTE",
      estado: "PENDENTE",
      origem: "ONLINE_INFINITEPAY",
      order_nsu: pendingNsu,
      createdAt: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
      clienteNome: "Teste Webhook Headless",
      clienteEmail: ADMIN_TEST_EMAIL,
      trocasDisponiveis: 1,
      trocasUtilizadas: 0,
      operador: "HUMANO",
      emailStatus: "pending_payment",
      emailAttempts: 0,
      emailTemplateUsed: "faci_rapido",
    });
    createdOperationCodes.push(pendingOp.codigo);

    const whTx = `TX-WH-${Date.now()}`;
    const whKey = `${pendingNsu}::${whTx}::paid`;
    createdWebhookKeys.push(whKey);

    const liveWhRes = await apiJson("/api/webhook/infinitepay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order_nsu: pendingNsu,
        transaction_nsu: whTx,
        invoice_slug: "slug-wh-test",
        status: "paid",
      }),
    });

    assert.ok(
      liveWhRes.status === 202 || liveWhRes.status === 503,
      `Esperado 202 (pendente p/ reconciliador) ou 503 (retentável), recebido ${liveWhRes.status}`
    );
    assert.equal(liveWhRes.data?.inlineFallback, true);
    assert.ok(
      ["pending_payment", "verification_unavailable", "inline_processing_timeout"].includes(
        String(liveWhRes.data?.status || "")
      ),
      `Status inesperado no fallback inline: ${liveWhRes.data?.status}`
    );

    const logs = await store.listWebhookLogs(20);
    const savedLog = logs.find((l) => l.eventKey === whKey);
    assert.ok(savedLog, "Webhook deveria ter sido persistido duravelmente no PostgreSQL");
    assert.ok(
      ["retryable", "enqueue_uncertain"].includes(String(savedLog.processingStatus || "")),
      `processingStatus inesperado: ${savedLog.processingStatus}`
    );

    // 3.4 Pedido já finalizado (APROVADO + email_sent) deduplica e retorna 200 already_processed
    await store.confirmPayment({
      codigo: pendingOp.codigo,
      orderNsu: pendingNsu,
      transactionNsu: whTx,
      paidAmountCentavos: 3000,
      source: "PAYMENT_CHECK",
    });
    await store.updateOperation(pendingOp.codigo, {
      emailStatus: "email_sent",
      emailSentAt: new Date().toISOString(),
      emailMessageId: "<dedup-test@nova.test>",
    });

    const dupKey = `${pendingNsu}::${whTx}::paid`;
    createdWebhookKeys.push(dupKey);
    const dupWh = await apiJson("/api/faci/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order_nsu: pendingNsu,
        transaction_nsu: whTx,
        status: "paid",
      }),
    });
    assert.equal(dupWh.status, 200);
    assert.equal(dupWh.data?.deduplicated, true);
    assert.equal(dupWh.data?.status, "already_processed");
  });

  it("4. PostgreSQL Durável — Concorrência, Advisory Lock, Leases e Idempotência", async () => {
    const concNsu = `NSU-PG-CONC-${Date.now()}`;
    const op = await store.createOperation({
      modalidade: "2_marchas",
      modalidadeNome: INFINITEPAY_PRODUCT_SPECS["2_marchas"].modalidadeNome,
      valor: 70,
      expectedAmountCentavos: 7000,
      pagamento: "PENDENTE",
      estado: "PENDENTE",
      origem: "ONLINE_INFINITEPAY",
      order_nsu: concNsu,
      createdAt: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
      clienteNome: "Teste Concorrencia PG",
      clienteEmail: ADMIN_TEST_EMAIL,
      trocasDisponiveis: 2,
      trocasUtilizadas: 0,
      operador: "HUMANO",
      emailStatus: "pending_payment",
      emailAttempts: 0,
      emailTemplateUsed: "faci_2_marchas",
    });
    createdOperationCodes.push(op.codigo);

    // Confirmação concorrente via FOR UPDATE
    const [c1, c2] = await Promise.all([
      store.confirmPayment({ orderNsu: concNsu, codigo: op.codigo, paidAmountCentavos: 7000, source: "PAYMENT_CHECK" }),
      store.confirmPayment({ orderNsu: concNsu, codigo: op.codigo, paidAmountCentavos: 7000, source: "PAYMENT_CHECK" }),
    ]);
    assert.equal(c1.success, true);
    assert.equal(c2.success, true);
    const newlyApprovedCount = [c1, c2].filter((c) => c.alreadyApproved === false).length;
    assert.equal(newlyApprovedCount, 1, "Exatamente 1 transação deve aprovar pela primeira vez");

    // Lease concorrente de e-mail no PostgreSQL
    const [el1, el2] = await Promise.all([
      store.claimPostPaymentEmailLease({ codigo: op.codigo, isValidEmail, templateKey: "faci_2_marchas", leaseMs: 30000 }),
      store.claimPostPaymentEmailLease({ codigo: op.codigo, isValidEmail, templateKey: "faci_2_marchas", leaseMs: 30000 }),
    ]);
    const leaseStatuses = [el1.status, el2.status].sort();
    assert.deepEqual(leaseStatuses, ["claimed", "in_flight"]);

    // Lease expirado recupera automaticamente
    await store.updateOperation(op.codigo, {
      emailStatus: "email_sending",
      emailLockUntil: new Date(Date.now() - 5000).toISOString(),
    });
    const recovered = await store.claimPostPaymentEmailLease({
      codigo: op.codigo,
      isValidEmail,
      templateKey: "faci_2_marchas",
      leaseMs: 30000,
    });
    assert.equal(recovered.status, "claimed");

    // Advisory lock PostgreSQL
    const lockRun = await store.withReconciliationLock(78642099, async () => "locked-ok");
    assert.equal(lockRun.acquired, true);
    assert.equal(lockRun.result, "locked-ok");
  });

  it("5. TESTE E2E CONTROLADO COMPLETO (Pedido PG -> Webhook PG -> payment_check simulado -> PG Confirmado -> PostPaymentCoordinator -> SMTP REAL -> /retorno -> Admin)", async (t) => {
    const transporter = resolveLiveSmtpTransporter();
    if (!transporter || !adminToken) {
      t.skip("Credenciais SMTP ou Admin não carregadas neste processo para execução real ao vivo.");
      return;
    }

    const e2eNsu = `NSU-E2E-${Date.now()}`;
    const e2eTx = `TX-E2E-${Date.now()}`;
    const e2eSlug = `slug-e2e-${Date.now()}`;
    const e2eWebhookKey = `${e2eNsu}::${e2eTx}::paid`;
    createdWebhookKeys.push(e2eWebhookKey);

    // Passo 1-2: Criar pedido PENDENTE no PostgreSQL para treorianova@gmail.com
    const op = await store.createOperation({
      modalidade: "1_marcha",
      modalidadeNome: INFINITEPAY_PRODUCT_SPECS["1_marcha"].modalidadeNome,
      valor: 50,
      expectedAmountCentavos: 5000,
      pagamento: "PENDENTE",
      estado: "PENDENTE",
      origem: "ONLINE_INFINITEPAY",
      metodoPagamento: "Pix",
      order_nsu: e2eNsu,
      slug: e2eSlug,
      createdAt: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
      clienteNome: "Auditoria E2E N.O.V.A.",
      clienteEmail: ADMIN_TEST_EMAIL,
      trocasDisponiveis: 1,
      trocasUtilizadas: 0,
      operador: "HUMANO",
      emailStatus: "pending_payment",
      emailAttempts: 0,
      emailTemplateUsed: "faci_1_marcha",
    });
    createdOperationCodes.push(op.codigo);

    // Verifica /retorno antes da confirmação (e confirma que PII NÃO vaza)
    const statusBefore = await apiJson(`/api/faci/status-by-nsu/${encodeURIComponent(e2eNsu)}`);
    assert.equal(statusBefore.status, 200);
    assert.equal(statusBefore.data?.found, true);
    assert.equal(statusBefore.data?.paymentStatus, "processing");
    assert.equal(statusBefore.data?.isApproved, false);
    assert.equal(statusBefore.data?.emailDispatched, false);
    assert.equal(statusBefore.data?.clienteEmail, undefined);

    // Passo 4-8: Registra webhook e verifica pagamento (mock HTTP payment_check) -> persiste APROVADO no PG
    const whInsert = await store.recordWebhookEventIfNew({
      id: `WH-E2E-${Date.now()}`,
      timestamp: new Date().toISOString(),
      endpoint: "/api/webhook/infinitepay",
      order_nsu: e2eNsu,
      transaction_nsu: e2eTx,
      slug: e2eSlug,
      eventKey: e2eWebhookKey,
      status: "paid",
      isApproved: false,
      codigo: op.codigo,
      rawPayload: { order_nsu: e2eNsu, transaction_nsu: e2eTx, slug: e2eSlug, status: "paid" },
      processingStatus: "queued",
      taskGeneration: 1,
    });
    assert.equal(whInsert.inserted, true);

    const claimWh = await store.claimWebhookProcessingLease({ eventKey: e2eWebhookKey });
    assert.equal(claimWh.status, "claimed");

    const verification = await verifyInfinitePayPayment({
      operacao: op,
      transactionNsu: e2eTx,
      slug: e2eSlug,
      fetchImpl: (async () =>
        new Response(
          JSON.stringify({
            success: true,
            paid: true,
            order_nsu: e2eNsu,
            transaction_nsu: e2eTx,
            slug: e2eSlug,
            amount: 5000,
            paid_amount: 5000,
            currency: "BRL",
            capture_method: "pix",
            customer: { email: ADMIN_TEST_EMAIL },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )) as typeof fetch,
    });
    assert.equal(verification.verified, true);
    assert.equal(verification.paid, true);

    const confirmed = await store.confirmPayment({
      orderNsu: e2eNsu,
      codigo: op.codigo,
      transactionNsu: verification.transactionNsu,
      slug: verification.slug,
      paidAmountCentavos: verification.paidAmountCentavos,
      metodoPagamento: verification.captureMethod,
      source: "PAYMENT_CHECK",
    });
    assert.equal(confirmed.success, true);
    assert.equal(confirmed.operacao?.pagamento, "APROVADO");
    assert.equal(confirmed.operacao?.estado, "DISPONÍVEL");
    await store.markWebhookApproved(e2eNsu, e2eWebhookKey);

    // Passo 9-16: PostPaymentCoordinator + Gmail SMTP REAL para treorianova@gmail.com
    const fromAddress = (
      process.env.SMTP_FROM ||
      (process.env.SMTP_USER
        ? `"N.O.V.A. | F.A.C.I." <${process.env.SMTP_USER}>`
        : `"N.O.V.A. | F.A.C.I." <${ADMIN_TEST_EMAIL}>`)
    ).trim();

    const coordinator = new PostPaymentCoordinator();
    const mailOutcome = await coordinator.sendClientEmailWithStoreLease({
      store,
      operacao: confirmed.operacao!,
      transporter,
      fromAddress,
      isValidEmail,
    });

    assert.equal(mailOutcome.sent, true, `Falha no disparo SMTP real: ${mailOutcome.error}`);
    assert.ok(mailOutcome.messageId && mailOutcome.messageId.length > 4, "Message-ID SMTP real ausente");
    await store.completeWebhookProcessingLease({
      eventKey: e2eWebhookKey,
      status: "processed",
      isApproved: true,
    });

    console.log(
      "[E2E_REAL_EMAIL_RESULT]",
      JSON.stringify({
        codigo: op.codigo,
        orderNsu: e2eNsu,
        fromAddress,
        to: ADMIN_TEST_EMAIL,
        replyTo: ADMIN_TEST_EMAIL,
        templateKey: mailOutcome.operacao?.emailTemplateUsed,
        subject: buildPostPaymentClientEmail(confirmed.operacao!).subject,
        messageId: mailOutcome.messageId,
        emailStatus: mailOutcome.operacao?.emailStatus,
      })
    );

    // Verifica idempotência no mesmo pedido
    const dupMail = await coordinator.sendClientEmailWithStoreLease({
      store,
      operacao: mailOutcome.operacao as FACIOperationRecord,
      transporter,
      fromAddress,
      isValidEmail,
    });
    assert.equal(dupMail.alreadySent, true);

    // Verifica /retorno ao vivo refletindo PG atualizado
    const statusAfter = await apiJson(`/api/faci/status-by-nsu/${encodeURIComponent(e2eNsu)}`);
    assert.equal(statusAfter.status, 200);
    assert.equal(statusAfter.data?.paymentStatus, "confirmed");
    assert.equal(statusAfter.data?.isApproved, true);
    assert.equal(statusAfter.data?.emailDispatched, true);

    // Verifica endpoints administrativos reais no servidor com esta operação
    const adminOps = await apiJson("/api/faci/admin/operations", {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(adminOps.status, 200);
    assert.ok(adminOps.data?.operations?.some((o: any) => o.codigo === op.codigo));

    const adminWh = await apiJson("/api/faci/admin/webhooks", {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(adminWh.status, 200);
    assert.ok(adminWh.data?.webhooks?.some((w: any) => w.eventKey === e2eWebhookKey));

    // Confirmar novamente pelo admin deve bloquear duplicidade (409)
    const dupConfirm = await apiJson("/api/faci/admin/confirm-operation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ codigo: op.codigo }),
    });
    assert.equal(dupConfirm.status, 409);

    // Preview de contingência manual retorna instruções válidas
    const preview = await apiJson("/api/faci/admin/contingency-email-preview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ codigo: op.codigo }),
    });
    assert.equal(preview.status, 200);
    assert.equal(preview.data?.alreadySent, true);
    assert.equal(preview.data?.replyTo, ADMIN_TEST_EMAIL);

    // Execução F.A.C.I. autenticada + gravação de devolutiva oficial -> CONCLUÍDA
    const execRes = await apiJson("/api/faci/execute", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        codigo: op.codigo,
        materia: "Matéria controlada para validação técnica do fluxo F.A.C.I. pós-pagamento.",
        modalidade: "1_marcha",
        operacaoTipo: "d8",
        autorizarEstudoProcesso: false,
      }),
    });
    assert.equal(execRes.status, 200);
    assert.equal(execRes.data?.success, true);
    assert.ok(String(execRes.data?.rawResponse || "").includes("DEVOLUTIVA"));

    const saveDev = await apiJson("/api/faci/admin/save-devolutiva", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        codigo: op.codigo,
        devolutivaText: execRes.data.rawResponse,
        marchas: execRes.data.marchas,
        operacaoTipo: "d8",
        marcarConcluida: true,
      }),
    });
    assert.equal(saveDev.status, 200);
    assert.equal(saveDev.data?.operacao?.estado, "CONCLUÍDA");

    // Validação do teste administrativo SMTP (/api/faci/admin/test-email) apenas para treorianova@gmail.com
    const testEmailRes = await apiJson("/api/faci/admin/test-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ targetEmail: ADMIN_TEST_EMAIL }),
    });
    assert.equal(testEmailRes.status, 200);
    assert.equal(testEmailRes.data?.smtpConfigured, true);
    assert.equal(testEmailRes.data?.connectionEstablished, true);
    assert.equal(testEmailRes.data?.allDelivered, true);

    console.log(
      "[ADMIN_TEST_EMAIL_RESULT]",
      JSON.stringify({
        fromAddress: testEmailRes.data?.fromAddress,
        replyTo: testEmailRes.data?.replyTo,
        subject: testEmailRes.data?.subject,
        resultadosIndividuais: testEmailRes.data?.resultadosIndividuais,
      })
    );
  });
});
