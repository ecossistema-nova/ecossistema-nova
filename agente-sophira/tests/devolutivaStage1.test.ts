import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  executeDevolutivaEmailDispatch,
  resolveDevolutivaRecipients,
  type DevolutivaStoreLike,
} from "../src/server/devolutivaEmailService.ts";
import {
  createFaciStoreFromEnv,
  normalizeFaciCode,
  type FaciStore,
} from "../src/server/faciStore.ts";
import { INFINITEPAY_PRODUCT_SPECS } from "../src/server/postPaymentService.ts";

const BASE_URL = (process.env.TEST_BASE_URL || "http://127.0.0.1:3000").replace(/\/+$/, "");
const ADMIN_TEST_EMAIL = "treorianova@gmail.com";

const isValidEmail = (email: unknown): boolean => {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254 || /[\r\n\0<>]/.test(trimmed)) return false;
  return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(trimmed);
};

const escapeHtml = (value: unknown): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

class InMemoryDevolutivaStore implements DevolutivaStoreLike {
  public ops = new Map<string, any>();

  seed(op: any) {
    this.ops.set(op.codigo, { ...op });
  }

  async getOperationByCode(codigo: string): Promise<any | null> {
    const norm = normalizeFaciCode(codigo);
    return this.ops.get(norm) ? { ...this.ops.get(norm) } : null;
  }

  async updateOperation(codigo: string, patch: Record<string, any>): Promise<any | null> {
    const norm = normalizeFaciCode(codigo);
    const existing = this.ops.get(norm);
    if (!existing) return null;
    const updated = { ...existing, ...patch };
    this.ops.set(norm, updated);
    return { ...updated };
  }
}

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

describe("Etapa 1 — Testes Unitários da Área de Devolutivas", () => {
  it("Cenário 1: Envio avulso para endereço editado + validação explícita de inválidos e deduplicação", async () => {
    const store = new InMemoryDevolutivaStore();
    const dispatchedCalls: any[] = [];

    // 1a. Endereço inválido deve retornar HTTP 400 sem tentar envio SMTP
    const invalidRes = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: "DEVOLUTIVA\nTexto de teste.",
        recipientEmail: "email-invalido-sem-arroba",
        includeInternalCopies: false,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async (opts) => {
        dispatchedCalls.push(opts);
        return { allDelivered: true, anyDelivered: true, smtpConfigured: true, results: [] };
      },
    });
    assert.equal(invalidRes.httpStatus, 400);
    assert.equal(invalidRes.body.success, false);
    assert.deepEqual(invalidRes.body.invalidRecipients, ["email-invalido-sem-arroba"]);
    assert.equal(dispatchedCalls.length, 0);

    // 1b. Destinatário vazio + sem cópia interna -> HTTP 400 explícito
    const emptyRes = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: "DEVOLUTIVA\nTexto de teste.",
        recipientEmail: "",
        includeInternalCopies: false,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async () => {
        throw new Error("Não deveria despachar sem destinatário");
      },
    });
    assert.equal(emptyRes.httpStatus, 400);
    assert.equal(emptyRes.body.success, false);

    // 1c. Envio avulso válido sem cópias internas envia apenas ao destinatário editado
    const avulsoRes = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: "DEVOLUTIVA\nConteúdo preservado\nLinha 2 & <tag>",
        codigo: "",
        modalidade: "assessoria_personalizada",
        recipientEmail: "destinatario.avulso@exemplo.com, Destinatario.Avulso@exemplo.com",
        includeInternalCopies: false,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async (opts) => {
        dispatchedCalls.push(opts);
        return {
          allDelivered: true,
          anyDelivered: true,
          smtpConfigured: true,
          results: (opts.recipients || []).map((email) => ({
            email,
            accepted: true,
            messageId: "<avulso-123@smtp.test>",
            error: null,
          })),
        };
      },
    });

    assert.equal(avulsoRes.httpStatus, 200);
    assert.equal(avulsoRes.body.success, true);
    assert.equal(avulsoRes.body.linkedOperation, false);
    assert.deepEqual(avulsoRes.body.destinatarios, ["destinatario.avulso@exemplo.com"]);
    assert.equal(avulsoRes.body.entregues, 1);
    assert.equal(dispatchedCalls.length, 1);
    assert.ok(String(dispatchedCalls[0].html).includes("&lt;tag&gt;"), "HTML deve escapar caracteres especiais");

    // 1d. Cópia interna ativada adiciona destinatários internos sem duplicar
    const withCopy = resolveDevolutivaRecipients({
      recipientEmail: ADMIN_TEST_EMAIL,
      includeInternalCopies: true,
      internalRecipients: [ADMIN_TEST_EMAIL, "equipe@exemplo.com"],
      isValidEmail,
    });
    assert.equal(withCopy.ok, true);
    assert.deepEqual(withCopy.recipients, [ADMIN_TEST_EMAIL, "equipe@exemplo.com"]);
  });

  it("Cenário 2: Envio vinculado a operação #F preserva associação, clienteEmail e histórico auditável", async () => {
    const store = new InMemoryDevolutivaStore();
    store.seed({
      codigo: "#F1201",
      modalidade: "oficina_lentes",
      modalidadeNome: INFINITEPAY_PRODUCT_SPECS.oficina_lentes.modalidadeNome,
      pagamento: "APROVADO",
      estado: "DISPONÍVEL",
      origem: "MANUAL",
      clienteNome: "Cliente Vinculado Teste",
      clienteEmail: "cliente.original@exemplo.com",
      observacao: "Operação criada para auditoria.",
      marchas: ["M3"],
      devolutiva: null,
    });

    // Primeiro envio mantendo marcarConcluida: false (não deve concluir ainda)
    const firstSend = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: "DEVOLUTIVA\nPrimeiro envio sem concluir ainda.",
        codigo: "#F1201",
        modalidade: "oficina_lentes",
        marchas: ["M3", "M6"],
        recipientEmail: "destino.alternativo@exemplo.com",
        includeInternalCopies: true,
        marcarConcluida: false,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async (opts) => ({
        allDelivered: true,
        anyDelivered: true,
        smtpConfigured: true,
        results: (opts.recipients || []).map((email, idx) => ({
          email,
          accepted: true,
          messageId: `<linked-1-${idx}@smtp.test>`,
          error: null,
        })),
      }),
    });

    assert.equal(firstSend.httpStatus, 200);
    assert.equal(firstSend.body.linkedOperation, true);
    assert.equal(firstSend.body.codigo, "#F1201");
    assert.deepEqual(firstSend.body.destinatarios, ["destino.alternativo@exemplo.com", ADMIN_TEST_EMAIL]);

    const afterFirst = await store.getOperationByCode("#F1201");
    assert.equal(afterFirst.estado, "DISPONÍVEL", "Respeita marcarConcluida=false");
    assert.equal(afterFirst.clienteEmail, "cliente.original@exemplo.com", "Preserva clienteEmail original da operação");
    assert.ok(afterFirst.observacao.includes("Operação criada para auditoria."));
    assert.ok(afterFirst.observacao.includes("ENVIO DEVOLUTIVA (ENTREGUE)"));
    assert.equal(afterFirst.devolutiva.enviosEmail.length, 1);

    // Segundo envio com conclusão habilitada conclui e preserva histórico anterior
    const secondSend = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: "DEVOLUTIVA\nEnvio final oficial.",
        codigo: "#F1201",
        modalidade: "oficina_lentes",
        recipientEmail: "cliente.original@exemplo.com",
        includeInternalCopies: false,
        marcarConcluida: true,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async (opts) => ({
        allDelivered: true,
        anyDelivered: true,
        smtpConfigured: true,
        results: (opts.recipients || []).map((email) => ({
          email,
          accepted: true,
          messageId: "<linked-2@smtp.test>",
          error: null,
        })),
      }),
    });

    assert.equal(secondSend.httpStatus, 200);
    const afterSecond = await store.getOperationByCode("#F1201");
    assert.equal(afterSecond.estado, "CONCLUÍDA");
    assert.equal(afterSecond.devolutiva.enviosEmail.length, 2);
    assert.equal(afterSecond.devolutiva.ultimoEnvioEmail.messageIds[0], "<linked-2@smtp.test>");
  });

  it("Cenário 3: Falha SMTP simulada (535/ausência SMTP) NÃO retorna sucesso e NÃO conclui operação", async () => {
    const store = new InMemoryDevolutivaStore();
    store.seed({
      codigo: "#F1301",
      modalidade: "assessoria_personalizada",
      modalidadeNome: INFINITEPAY_PRODUCT_SPECS.assessoria_personalizada.modalidadeNome,
      pagamento: "APROVADO",
      estado: "DISPONÍVEL",
      origem: "ONLINE_INFINITEPAY",
      clienteNome: "Cliente Falha SMTP",
      clienteEmail: "cliente.falha@exemplo.com",
      observacao: "Pagamento aprovado.",
      devolutiva: null,
    });

    // 3a. Falha SMTP 535 BadCredentials
    const smtpErrorRes = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: "DEVOLUTIVA\nTentativa que falhará no SMTP.",
        codigo: "#F1301",
        recipientEmail: "cliente.falha@exemplo.com",
        includeInternalCopies: false,
        marcarConcluida: true,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async (opts) => ({
        allDelivered: false,
        anyDelivered: false,
        smtpConfigured: true,
        results: (opts.recipients || []).map((email) => ({
          email,
          accepted: false,
          messageId: null,
          error: "Invalid login: 535-5.7.8 Username and Password not accepted",
        })),
      }),
    });

    assert.equal(smtpErrorRes.httpStatus, 502);
    assert.equal(smtpErrorRes.body.success, false);
    assert.equal(smtpErrorRes.body.anyDelivered, false);
    assert.ok(String(smtpErrorRes.body.error).includes("535-5.7.8"));

    const opAfterFail = await store.getOperationByCode("#F1301");
    assert.equal(opAfterFail.estado, "DISPONÍVEL", "Falha SMTP jamais pode marcar operação como CONCLUÍDA");
    assert.equal(opAfterFail.devolutiva, null, "Não deve gravar devolutiva concluída se não existia");
    assert.ok(opAfterFail.observacao.includes("ENVIO DEVOLUTIVA (FALHA NO ENVIO)"));
    assert.ok(opAfterFail.observacao.includes("535-5.7.8"));

    // 3b. SMTP não configurado -> HTTP 503 e sem conclusão
    const noSmtpRes = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: "DEVOLUTIVA\nSem SMTP.",
        codigo: "#F1301",
        recipientEmail: "cliente.falha@exemplo.com",
        includeInternalCopies: false,
        marcarConcluida: true,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async (opts) => ({
        allDelivered: false,
        anyDelivered: false,
        smtpConfigured: false,
        results: (opts.recipients || []).map((email) => ({
          email,
          accepted: false,
          messageId: null,
          error: "SMTP não configurado (credenciais ausentes)",
        })),
      }),
    });

    assert.equal(noSmtpRes.httpStatus, 503);
    assert.equal(noSmtpRes.body.success, false);
    const opAfterNoSmtp = await store.getOperationByCode("#F1301");
    assert.equal(opAfterNoSmtp.estado, "DISPONÍVEL");

    // 3c. Entrega parcial retorna real por destinatário
    const partialRes = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: "DEVOLUTIVA\nEntrega parcial.",
        codigo: "#F1301",
        recipientEmail: "ok@exemplo.com, falha@exemplo.com",
        includeInternalCopies: false,
        marcarConcluida: false,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async () => ({
        allDelivered: false,
        anyDelivered: true,
        smtpConfigured: true,
        results: [
          { email: "ok@exemplo.com", accepted: true, messageId: "<ok-1@smtp>", error: null },
          { email: "falha@exemplo.com", accepted: false, messageId: null, error: "550 Mailbox unavailable" },
        ],
      }),
    });

    assert.equal(partialRes.httpStatus, 200);
    assert.equal(partialRes.body.partialDelivery, true);
    assert.equal(partialRes.body.entregues, 1);
    assert.deepEqual(partialRes.body.entreguesEmails, ["ok@exemplo.com"]);
    assert.deepEqual(partialRes.body.falhasEmails, ["falha@exemplo.com"]);
  });
});

describe("Etapa 1 — Testes de Integração com PostgreSQL Real & Servidor HTTP", () => {
  let store: FaciStore;
  let adminToken: string | null = null;
  const createdOperationCodes: string[] = [];
  let initialSeqLastValue: number | null = null;
  let initialSeqIsCalled: boolean | null = null;

  before(async () => {
    store = createFaciStoreFromEnv();
    await store.init();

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
    if (store?.mode === "postgres") {
      const pool = (store as any).pool;
      if (pool) {
        for (const codigo of createdOperationCodes) {
          await pool.query("DELETE FROM faci_operations WHERE codigo = $1", [codigo]).catch(() => {});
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

  it("Integração PG + HTTP: Segurança (401/403), persistência #F real, falha SMTP sem concluir e isolamento público de PII", async () => {
    assert.equal(store.mode, "postgres", "Banco PostgreSQL deve estar ativo para auditoria da Etapa 1");

    // 1. Autenticação obrigatória e bloqueio de agente autônomo na rota HTTP real
    const unauth = await apiJson("/api/faci/send-devolutiva-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ devolutivaText: "Teste", recipientEmail: ADMIN_TEST_EMAIL }),
    });
    assert.equal(unauth.status, 401);

    const sophiraBlocked = await apiJson("/api/faci/send-devolutiva-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-sophira-agent": "true",
      },
      body: JSON.stringify({ devolutivaText: "Teste", recipientEmail: ADMIN_TEST_EMAIL }),
    });
    assert.equal(sophiraBlocked.status, 403);

    // 2. Cria operação #F real temporária no PostgreSQL
    const tempOp = await store.createOperation({
      modalidade: "oficina_lentes",
      modalidadeNome: INFINITEPAY_PRODUCT_SPECS.oficina_lentes.modalidadeNome,
      valor: 200,
      expectedAmountCentavos: 20000,
      pagamento: "APROVADO",
      estado: "DISPONÍVEL",
      origem: "MANUAL",
      order_nsu: `NSU-STAGE1-PG-${Date.now()}`,
      createdAt: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
      clienteNome: "Auditoria PG Etapa 1",
      clienteEmail: "cliente.pg@exemplo.com",
      observacao: "Registro inicial PG.",
      trocasDisponiveis: 1,
      trocasUtilizadas: 0,
      operador: "HUMANO",
      emailStatus: "email_sent",
      emailAttempts: 1,
      emailTemplateUsed: "oficina_lentes",
    });
    createdOperationCodes.push(tempOp.codigo);

    // 3. Simula falha SMTP contra o PostgreSQL real -> estado permanece DISPONÍVEL e erro fica auditado
    const pgFail = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: "DEVOLUTIVA\nTentativa com erro SMTP.",
        codigo: tempOp.codigo,
        recipientEmail: "editado.pg@exemplo.com",
        includeInternalCopies: false,
        marcarConcluida: true,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async (opts) => ({
        allDelivered: false,
        anyDelivered: false,
        smtpConfigured: true,
        results: (opts.recipients || []).map((email) => ({
          email,
          accepted: false,
          messageId: null,
          error: "535-5.7.8 Simulated SMTP failure",
        })),
      }),
    });
    assert.equal(pgFail.httpStatus, 502);
    assert.equal(pgFail.body.success, false);

    const reloadedAfterFail = await store.getOperationByCode(tempOp.codigo);
    assert.equal(reloadedAfterFail?.estado, "DISPONÍVEL");
    assert.ok(reloadedAfterFail?.observacao?.includes("ENVIO DEVOLUTIVA (FALHA NO ENVIO)"));

    // 4. Simula envio bem-sucedido contra o PostgreSQL real -> conclui operação e grava histórico
    const pgSuccess = await executeDevolutivaEmailDispatch({
      input: {
        devolutivaText: `DEVOLUTIVA OFICIAL (${tempOp.codigo})\nEntrega auditada no PostgreSQL.`,
        codigo: tempOp.codigo,
        modalidade: "oficina_lentes",
        marchas: ["M2", "M5"],
        recipientEmail: "editado.pg@exemplo.com",
        includeInternalCopies: true,
        marcarConcluida: true,
      },
      store,
      internalRecipients: [ADMIN_TEST_EMAIL],
      isValidEmail,
      normalizeFaciCode,
      escapeHtml,
      dispatchEmail: async (opts) => ({
        allDelivered: true,
        anyDelivered: true,
        smtpConfigured: true,
        results: (opts.recipients || []).map((email, idx) => ({
          email,
          accepted: true,
          messageId: `<pg-stage1-${idx}@smtp.test>`,
          error: null,
        })),
      }),
    });
    assert.equal(pgSuccess.httpStatus, 200);
    assert.equal(pgSuccess.body.success, true);

    const reloadedAfterSuccess = await store.getOperationByCode(tempOp.codigo);
    assert.equal(reloadedAfterSuccess?.estado, "CONCLUÍDA");
    assert.equal(reloadedAfterSuccess?.clienteEmail, "cliente.pg@exemplo.com");
    assert.equal(reloadedAfterSuccess?.devolutiva?.enviosEmail?.length, 1);
    assert.ok(reloadedAfterSuccess?.observacao?.includes("ENVIO DEVOLUTIVA (ENTREGUE)"));

    // 5. Endpoint público /api/faci/validate/:code contra o servidor HTTP vivo NÃO pode vazar histórico de e-mails
    const publicValidate = await apiJson(`/api/faci/validate/${encodeURIComponent(tempOp.codigo)}`);
    assert.equal(publicValidate.status, 200);
    assert.equal(publicValidate.data?.exists, true);
    assert.equal(publicValidate.data?.operacao?.estado, "CONCLUÍDA");
    assert.equal(publicValidate.data?.operacao?.devolutiva?.enviosEmail, undefined);
    assert.equal(publicValidate.data?.operacao?.devolutiva?.ultimoEnvioEmail, undefined);
    assert.equal(publicValidate.data?.operacao?.clienteEmail, undefined);

    // 6. Se token admin estiver presente no ambiente, também valida envio SMTP real ao vivo
    if (adminToken) {
      const badEmailLive = await apiJson("/api/faci/send-devolutiva-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          devolutivaText: "Teste inválido",
          recipientEmail: "invalido@@",
          includeInternalCopies: false,
        }),
      });
      assert.equal(badEmailLive.status, 400);
    }
  });
});
