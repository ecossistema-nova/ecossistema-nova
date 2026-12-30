import { describe, it } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import type { Transporter } from "nodemailer";
import {
  INFINITEPAY_PRODUCT_SPECS,
  PostPaymentCoordinator,
  buildPostPaymentClientEmail,
  getProductSpec,
  verifyInfinitePayPayment,
  type PostPaymentLeaseStore,
  type PostPaymentOperationLike,
  type PostPaymentProductId,
} from "../src/server/postPaymentService.ts";
import {
  buildDeterministicWebhookTaskId,
  resolveCloudTasksConfig,
} from "../src/server/cloudTasksClient.ts";
import {
  buildSignedSnapshotEnvelope,
  verifySignedSnapshotEnvelope,
} from "../src/server/dbSnapshotRecovery.ts";
import { normalizeFaciCode, type FaciSnapshotPayload } from "../src/server/faciStore.ts";

const isValidEmail = (email: unknown): boolean => {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254 || /[\r\n\0<>]/.test(trimmed)) return false;
  return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(trimmed);
};

class InMemoryLeaseStore implements PostPaymentLeaseStore {
  public ops = new Map<string, PostPaymentOperationLike & { emailLockUntil?: string | null }>();

  seed(op: PostPaymentOperationLike & { emailLockUntil?: string | null }) {
    this.ops.set(op.codigo, { ...op });
  }

  async claimPostPaymentEmailLease(params: {
    codigo: string;
    isValidEmail: (email: unknown) => boolean;
    templateKey: string;
    leaseMs?: number;
  }) {
    const op = this.ops.get(params.codigo);
    if (!op) return { status: "not_found" as const };
    if (op.pagamento !== "APROVADO") {
      return {
        status: "not_approved" as const,
        operacao: { ...op },
        error: "Pagamento ainda não confirmado para envio de e-mail.",
      };
    }
    if (op.emailStatus === "email_sent" && op.emailSentAt) {
      return { status: "already_sent" as const, operacao: { ...op } };
    }
    if (
      op.emailStatus === "email_sending" &&
      op.emailLockUntil &&
      new Date(op.emailLockUntil).getTime() > Date.now()
    ) {
      return {
        status: "in_flight" as const,
        operacao: { ...op },
        error: "Envio já em andamento em outra execução/instância.",
      };
    }
    const recipient = typeof op.clienteEmail === "string" ? op.clienteEmail.trim() : "";
    if (!params.isValidEmail(recipient)) {
      op.emailStatus = "email_failed";
      op.emailLockUntil = null;
      op.emailAttempts = (op.emailAttempts || 0) + 1;
      op.emailLastAttemptAt = new Date().toISOString();
      op.emailLastError = "E-mail do comprador ausente ou inválido na operação.";
      return {
        status: "invalid_email" as const,
        operacao: { ...op },
        error: op.emailLastError,
      };
    }
    const leaseMs = Math.max(5000, Math.min(300000, Number(params.leaseMs) || 60000));
    op.emailStatus = "email_sending";
    op.emailLockUntil = new Date(Date.now() + leaseMs).toISOString();
    op.emailAttempts = (op.emailAttempts || 0) + 1;
    op.emailLastAttemptAt = new Date().toISOString();
    op.emailTemplateUsed = params.templateKey;
    op.emailRecipient = recipient;
    op.emailLastError = undefined;
    return { status: "claimed" as const, operacao: { ...op } };
  }

  async completePostPaymentEmailLease(params: {
    codigo: string;
    success: boolean;
    messageId?: string;
    error?: string;
  }) {
    const op = this.ops.get(params.codigo);
    if (!op) return null;
    if (params.success) {
      op.emailStatus = "email_sent";
      op.emailSentAt = new Date().toISOString();
      op.emailLockUntil = null;
      op.emailMessageId = params.messageId;
      op.emailLastError = undefined;
    } else {
      op.emailStatus = "email_failed";
      op.emailLockUntil = null;
      op.emailLastError = params.error || "Falha SMTP";
    }
    return { ...op };
  }
}

function makeOp(
  overrides: Partial<PostPaymentOperationLike & { emailLockUntil?: string | null }> = {}
): PostPaymentOperationLike & { emailLockUntil?: string | null } {
  return {
    codigo: "#F9001",
    modalidade: "1_marcha",
    modalidadeNome: INFINITEPAY_PRODUCT_SPECS["1_marcha"].modalidadeNome,
    valor: 50,
    expectedAmountCentavos: 5000,
    pagamento: "APROVADO",
    estado: "DISPONÍVEL",
    origem: "ONLINE_INFINITEPAY",
    order_nsu: "NSU-TEST-9001",
    createdAt: "04/12/2026, 12:00:00",
    clienteNome: "Cliente Auditoria",
    clienteEmail: "treorianova@gmail.com",
    emailStatus: "email_pending",
    emailAttempts: 0,
    ...overrides,
  };
}

describe("Catálogo de Produtos InfinitePay & Templates Pós-Pagamento", () => {
  const expectedProducts: Array<{
    id: PostPaymentProductId;
    valor: number;
    centavos: number;
    trocas: number;
    requiresForm: boolean;
    subjectIncludes: string;
  }> = [
    { id: "rapido", valor: 30, centavos: 3000, trocas: 1, requiresForm: true, subjectIncludes: "F.A.C.I. Rápido" },
    { id: "1_marcha", valor: 50, centavos: 5000, trocas: 1, requiresForm: true, subjectIncludes: "F.A.C.I. 1 Marcha" },
    { id: "2_marchas", valor: 70, centavos: 7000, trocas: 2, requiresForm: true, subjectIncludes: "F.A.C.I. 2 Marchas" },
    { id: "3_marchas", valor: 90, centavos: 9000, trocas: 3, requiresForm: true, subjectIncludes: "F.A.C.I. 3 Marchas" },
    { id: "oficina_lentes", valor: 200, centavos: 20000, trocas: 1, requiresForm: true, subjectIncludes: "Oficina de Lentes" },
    { id: "assessoria_personalizada", valor: 150, centavos: 15000, trocas: 1, requiresForm: false, subjectIncludes: "Agenciamento de Clareza" },
  ];

  it("valida especificações financeiras e operacionais dos 6 produtos InfinitePay", () => {
    for (const p of expectedProducts) {
      const spec = getProductSpec(p.id);
      assert.ok(spec, `Spec ausente para ${p.id}`);
      assert.equal(spec.valor, p.valor);
      assert.equal(spec.expectedAmountCentavos, p.centavos);
      assert.equal(spec.trocasDisponiveis, p.trocas);
      assert.equal(spec.requiresClientForm, p.requiresForm);
    }
    assert.equal(getProductSpec("produto_inexistente"), null);
    assert.equal(getProductSpec(null), null);
  });

  it("renderiza corretamente todos os 6 templates pós-pagamento com isolamento do formulário privado", () => {
    const privateFormUrl = (process.env.FACI_CLIENT_FORM_URL || "https://forms.gle/gci1pAMAMTLTL5fd9").trim();

    for (const p of expectedProducts) {
      const spec = INFINITEPAY_PRODUCT_SPECS[p.id];
      const rendered = buildPostPaymentClientEmail(
        makeOp({
          modalidade: p.id,
          modalidadeNome: spec.modalidadeNome,
          valor: spec.valor,
          expectedAmountCentavos: spec.expectedAmountCentavos,
          clienteNome: "Teste <Script>",
        })
      );

      assert.equal(rendered.templateKey, spec.templateKey);
      assert.ok(rendered.subject.includes(p.subjectIncludes), `Assunto inesperado: ${rendered.subject}`);
      assert.ok(!/[\r\n\0]/.test(rendered.subject), "Assunto não pode conter CRLF/null");
      assert.ok(rendered.text.includes("treorianova@gmail.com"));
      assert.ok(rendered.html.includes("treorianova@gmail.com"));
      assert.ok(!rendered.html.includes("<Script>"), "HTML precisa escapar nome do cliente contra XSS");
      assert.ok(rendered.html.includes("&lt;Script&gt;"));

      if (p.requiresForm) {
        assert.ok(rendered.text.includes(privateFormUrl), `${p.id} deve conter URL do formulário privado em texto`);
        assert.ok(rendered.html.includes(privateFormUrl), `${p.id} deve conter URL do formulário privado em HTML`);
      } else {
        assert.ok(!rendered.text.includes(privateFormUrl), "Assessoria NÃO pode expor formulário privado F.A.C.I.");
        assert.ok(!rendered.html.includes(privateFormUrl), "Assessoria NÃO pode expor formulário privado F.A.C.I.");
        assert.ok(rendered.text.includes("agendamento da sua sessão individual"));
      }
    }
  });

  it("normaliza códigos #F corretamente em múltiplas variantes", () => {
    assert.equal(normalizeFaciCode("12"), "#F0012");
    assert.equal(normalizeFaciCode("f5"), "#F0005");
    assert.equal(normalizeFaciCode("FACI-7"), "#F0007");
    assert.equal(normalizeFaciCode("#F0042"), "#F0042");
  });
});

describe("Verificação Server-to-Server InfinitePay (verifyInfinitePayPayment)", () => {
  const mkFetch = (status: number, body: unknown): typeof fetch =>
    (async () =>
      new Response(typeof body === "string" ? body : JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json" },
      })) as typeof fetch;

  it("aprova pagamento válido com valor e moeda exatos", async () => {
    const res = await verifyInfinitePayPayment({
      operacao: makeOp({ expectedAmountCentavos: 5000, slug: "slug-1" }),
      transactionNsu: "TX-OK-1",
      slug: "slug-1",
      fetchImpl: mkFetch(200, {
        success: true,
        paid: true,
        order_nsu: "NSU-TEST-9001",
        transaction_nsu: "TX-OK-1",
        slug: "slug-1",
        amount: 5000,
        paid_amount: 5000,
        currency: "BRL",
        capture_method: "pix",
        receipt_url: "https://recibo.infinitepay.io/1",
        customer: { email: "treorianova@gmail.com" },
      }),
    });

    assert.equal(res.verified, true);
    assert.equal(res.paid, true);
    assert.equal(res.statusCategory, "paid");
    assert.equal(res.amountCentavos, 5000);
    assert.equal(res.paidAmountCentavos, 5000);
    assert.equal(res.captureMethod, "pix");
    assert.equal(res.buyerEmailMismatch, false);
  });

  it("aceita parcelamento no cartão quando amount == expected e paid_amount > expected", async () => {
    const res = await verifyInfinitePayPayment({
      operacao: makeOp({ expectedAmountCentavos: 7000, modalidade: "2_marchas", valor: 70 }),
      fetchImpl: mkFetch(200, {
        success: true,
        paid: true,
        order_nsu: "NSU-TEST-9001",
        amount: 7000,
        paid_amount: 7350,
        currency: "BRL",
        capture_method: "credit_card",
      }),
    });

    assert.equal(res.verified, true);
    assert.equal(res.paid, true);
    assert.equal(res.statusCategory, "paid");
    assert.equal(res.paidAmountCentavos, 7350);
  });

  it("bloqueia pagamento com divergência de valor (amount != expected ou paid_amount < expected)", async () => {
    const resUnderAmount = await verifyInfinitePayPayment({
      operacao: makeOp({ expectedAmountCentavos: 9000, modalidade: "3_marchas", valor: 90 }),
      fetchImpl: mkFetch(200, {
        success: true,
        paid: true,
        order_nsu: "NSU-TEST-9001",
        amount: 3000,
        paid_amount: 3000,
        currency: "BRL",
      }),
    });
    assert.equal(resUnderAmount.verified, false);
    assert.equal(resUnderAmount.paid, false);
    assert.equal(resUnderAmount.statusCategory, "amount_mismatch");

    const resUnderPaid = await verifyInfinitePayPayment({
      operacao: makeOp({ expectedAmountCentavos: 9000, modalidade: "3_marchas", valor: 90 }),
      fetchImpl: mkFetch(200, {
        success: true,
        paid: true,
        order_nsu: "NSU-TEST-9001",
        amount: 9000,
        paid_amount: 4500,
        currency: "BRL",
      }),
    });
    assert.equal(resUnderPaid.statusCategory, "amount_mismatch");
  });

  it("bloqueia moeda diferente de BRL, divergência de NSU/slug e sinaliza divergência de e-mail", async () => {
    const usdRes = await verifyInfinitePayPayment({
      operacao: makeOp({ expectedAmountCentavos: 5000 }),
      fetchImpl: mkFetch(200, {
        success: true,
        paid: true,
        order_nsu: "NSU-TEST-9001",
        amount: 5000,
        paid_amount: 5000,
        currency: "USD",
      }),
    });
    assert.equal(usdRes.statusCategory, "amount_mismatch");

    const badNsuRes = await verifyInfinitePayPayment({
      operacao: makeOp(),
      fetchImpl: mkFetch(200, {
        success: true,
        paid: true,
        order_nsu: "NSU-OUTRO-PEDIDO",
        amount: 5000,
      }),
    });
    assert.equal(badNsuRes.statusCategory, "unverifiable");

    const emailMismatchRes = await verifyInfinitePayPayment({
      operacao: makeOp({ clienteEmail: "treorianova@gmail.com" }),
      fetchImpl: mkFetch(200, {
        success: true,
        paid: true,
        order_nsu: "NSU-TEST-9001",
        amount: 5000,
        paid_amount: 5000,
        currency: "BRL",
        customer: { email: "outro@exemplo.com" },
      }),
    });
    assert.equal(emailMismatchRes.paid, true);
    assert.equal(emailMismatchRes.buyerEmailMismatch, true);
  });

  it("classifica pagamento pendente, recusado/cancelado, HTTP 500 e timeout corretamente", async () => {
    const pendingRes = await verifyInfinitePayPayment({
      operacao: makeOp(),
      fetchImpl: mkFetch(200, { success: true, paid: false, status: "pending" }),
    });
    assert.equal(pendingRes.verified, true);
    assert.equal(pendingRes.paid, false);
    assert.equal(pendingRes.statusCategory, "pending");

    const canceledRes = await verifyInfinitePayPayment({
      operacao: makeOp(),
      fetchImpl: mkFetch(200, { success: true, paid: false, status: "refused" }),
    });
    assert.equal(canceledRes.verified, true);
    assert.equal(canceledRes.paid, false);
    assert.equal(canceledRes.statusCategory, "canceled");

    const httpErrRes = await verifyInfinitePayPayment({
      operacao: makeOp(),
      fetchImpl: mkFetch(502, { error: "bad gateway" }),
    });
    assert.equal(httpErrRes.verified, false);
    assert.equal(httpErrRes.statusCategory, "unverifiable");

    const abortErrRes = await verifyInfinitePayPayment({
      operacao: makeOp(),
      fetchImpl: (async () => {
        const err = new Error("aborted");
        err.name = "AbortError";
        throw err;
      }) as typeof fetch,
    });
    assert.equal(abortErrRes.verified, false);
    assert.equal(abortErrRes.statusCategory, "unverifiable");
    assert.ok((abortErrRes.reason || "").includes("Timeout"));
  });
});

describe("PostPaymentCoordinator — Idempotência, Concorrência e Resiliência SMTP", () => {
  it("dispara exatamente 1 e-mail com Reply-To correto e bloqueia reenvio duplicado", async () => {
    const coordinator = new PostPaymentCoordinator();
    const store = new InMemoryLeaseStore();
    const op = makeOp();
    store.seed(op);

    const sentPayloads: any[] = [];
    const mockTransporter = {
      sendMail: async (mail: any) => {
        sentPayloads.push(mail);
        return { messageId: "<unit-msg-001@nova.test>" };
      },
    } as unknown as Transporter;

    let successAlerts = 0;
    const first = await coordinator.sendClientEmailWithStoreLease({
      store,
      operacao: op,
      transporter: mockTransporter,
      fromAddress: '"N.O.V.A. | F.A.C.I." <treorianova@gmail.com>',
      isValidEmail,
      onSuccessAlert: () => {
        successAlerts += 1;
      },
    });

    assert.equal(first.sent, true);
    assert.equal(first.alreadySent, false);
    assert.equal(first.messageId, "<unit-msg-001@nova.test>");
    assert.equal(sentPayloads.length, 1);
    assert.equal(sentPayloads[0].to, "treorianova@gmail.com");
    assert.equal(sentPayloads[0].replyTo, "treorianova@gmail.com");
    assert.equal(successAlerts, 1);

    const second = await coordinator.sendClientEmailWithStoreLease({
      store,
      operacao: op,
      transporter: mockTransporter,
      fromAddress: '"N.O.V.A. | F.A.C.I." <treorianova@gmail.com>',
      isValidEmail,
    });

    assert.equal(second.sent, true);
    assert.equal(second.alreadySent, true);
    assert.equal(sentPayloads.length, 1, "Idempotência violada: enviou e-mail duplicado!");
  });

  it("impede envio duplicado sob concorrência simultânea (Promise.all)", async () => {
    const coordinator = new PostPaymentCoordinator();
    const store = new InMemoryLeaseStore();
    const op = makeOp({ codigo: "#F9002", order_nsu: "NSU-CONC-1" });
    store.seed(op);

    let sendCount = 0;
    const slowTransporter = {
      sendMail: async () => {
        await new Promise((r) => setTimeout(r, 25));
        sendCount += 1;
        return { messageId: `<conc-${sendCount}@nova.test>` };
      },
    } as unknown as Transporter;

    const results = await Promise.all(
      Array.from({ length: 5 }, () =>
        coordinator.sendClientEmailWithStoreLease({
          store,
          operacao: op,
          transporter: slowTransporter,
          fromAddress: "treorianova@gmail.com",
          isValidEmail,
        })
      )
    );

    assert.equal(sendCount, 1);
    assert.equal(results.filter((r) => r.sent).length, 1);
    assert.equal(results.filter((r) => r.inFlight).length, 4);
  });

  it("preserva pagamento APROVADO quando SMTP falha e recupera automaticamente na retentativa", async () => {
    const coordinator = new PostPaymentCoordinator();
    const store = new InMemoryLeaseStore();
    const op = makeOp({ codigo: "#F9003", order_nsu: "NSU-RETRY-1" });
    store.seed(op);

    let failNext = true;
    const flakyTransporter = {
      sendMail: async () => {
        if (failNext) throw new Error("421 4.4.2 Temporary SMTP failure");
        return { messageId: "<recovered-msg@nova.test>" };
      },
    } as unknown as Transporter;

    let failures = 0;
    const res1 = await coordinator.sendClientEmailWithStoreLease({
      store,
      operacao: op,
      transporter: flakyTransporter,
      fromAddress: "treorianova@gmail.com",
      isValidEmail,
      onFailureAlert: () => {
        failures += 1;
      },
    });

    assert.equal(res1.sent, false);
    assert.equal(failures, 1);
    const afterFail = store.ops.get("#F9003")!;
    assert.equal(afterFail.pagamento, "APROVADO", "Falha SMTP jamais pode reverter pagamento APROVADO");
    assert.equal(afterFail.emailStatus, "email_failed");

    failNext = false;
    const res2 = await coordinator.sendClientEmailWithStoreLease({
      store,
      operacao: afterFail,
      transporter: flakyTransporter,
      fromAddress: "treorianova@gmail.com",
      isValidEmail,
    });

    assert.equal(res2.sent, true);
    assert.equal(res2.messageId, "<recovered-msg@nova.test>");
    assert.equal(store.ops.get("#F9003")!.emailStatus, "email_sent");
  });

  it("recupera lease expirado após queda simulada no meio do envio e rejeita operação PENDENTE/e-mail inválido", async () => {
    const coordinator = new PostPaymentCoordinator();
    const store = new InMemoryLeaseStore();

    // 1. Lease expirado após queda
    store.seed(
      makeOp({
        codigo: "#F9004",
        emailStatus: "email_sending",
        emailLockUntil: new Date(Date.now() - 10_000).toISOString(),
      })
    );

    const mockTransporter = {
      sendMail: async () => ({ messageId: "<crash-recovered@nova.test>" }),
    } as unknown as Transporter;

    const rec = await coordinator.sendClientEmailWithStoreLease({
      store,
      operacao: store.ops.get("#F9004")!,
      transporter: mockTransporter,
      fromAddress: "treorianova@gmail.com",
      isValidEmail,
    });
    assert.equal(rec.sent, true);
    assert.equal(rec.messageId, "<crash-recovered@nova.test>");

    // 2. Bloqueia envio antes de aprovação financeira
    store.seed(makeOp({ codigo: "#F9005", pagamento: "PENDENTE", estado: "PENDENTE" }));
    const notApproved = await coordinator.sendClientEmailWithStoreLease({
      store,
      operacao: store.ops.get("#F9005")!,
      transporter: mockTransporter,
      fromAddress: "treorianova@gmail.com",
      isValidEmail,
    });
    assert.equal(notApproved.sent, false);

    // 3. E-mail inválido
    store.seed(makeOp({ codigo: "#F9006", clienteEmail: "email-invalido" }));
    const badEmail = await coordinator.sendClientEmailWithStoreLease({
      store,
      operacao: store.ops.get("#F9006")!,
      transporter: mockTransporter,
      fromAddress: "treorianova@gmail.com",
      isValidEmail,
    });
    assert.equal(badEmail.sent, false);
    assert.equal(store.ops.get("#F9006")!.emailStatus, "email_failed");
  });
});

describe("Cloud Tasks Determinism & Backup Snapshot HMAC Integrity", () => {
  it("gera IDs determinísticos únicos por geração e valida falha segura de config", () => {
    const id1 = buildDeterministicWebhookTaskId("NSU-1::TX-1::paid", 1);
    const id2 = buildDeterministicWebhookTaskId("NSU-1::TX-1::paid", 1);
    const idGen2 = buildDeterministicWebhookTaskId("NSU-1::TX-1::paid", 2);
    assert.equal(id1, id2);
    assert.notEqual(id1, idGen2);
    assert.match(id1, /^wh-[0-9a-f]{32}$/);

    const cfg = resolveCloudTasksConfig();
    assert.equal(typeof cfg.configured, "boolean");
  });

  it("assina e verifica snapshot HMAC-SHA256 e rejeita payload adulterado", () => {
    const key = crypto.randomBytes(32).toString("hex");
    const samplePayload: FaciSnapshotPayload = {
      operations: [],
      webhooks: [],
      studies: [],
      migrations: [{ version: "001_faci_post_payment" }],
      faciCodigoSeqLastValue: 1,
    };

    const envelope = buildSignedSnapshotEnvelope(samplePayload, key);
    assert.equal(verifySignedSnapshotEnvelope(envelope, key).valid, true);

    const tampered = structuredClone(envelope);
    tampered.data.faciCodigoSeqLastValue = 999;
    const tamperedCheck = verifySignedSnapshotEnvelope(tampered, key);
    assert.equal(tamperedCheck.valid, false);

    const wrongKeyCheck = verifySignedSnapshotEnvelope(envelope, "chave-incorreta");
    assert.equal(wrongKeyCheck.valid, false);
  });
});
