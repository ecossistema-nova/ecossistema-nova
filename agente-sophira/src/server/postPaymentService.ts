import type { Transporter } from "nodemailer";

export type PostPaymentProductId =
  | "rapido"
  | "1_marcha"
  | "2_marchas"
  | "3_marchas"
  | "oficina_lentes"
  | "assessoria_personalizada";

export type EmailDeliveryStatus =
  | "pending_payment"
  | "email_pending"
  | "email_sending"
  | "email_sent"
  | "email_failed";

export interface PostPaymentProductSpec {
  id: PostPaymentProductId;
  nomeComercial: string;
  modalidadeNome: string;
  valor: number;
  expectedAmountCentavos: number;
  trocasDisponiveis: number;
  requiresClientForm: boolean;
  templateKey: string;
}

export interface PostPaymentOperationLike {
  codigo: string;
  modalidade: string;
  modalidadeNome: string;
  valor: number;
  pagamento: "PENDENTE" | "APROVADO" | "RECUSADO" | "CANCELADO";
  estado: string;
  origem?: string;
  metodoPagamento?: string;
  order_nsu: string;
  transaction_nsu?: string;
  slug?: string;
  expectedAmountCentavos?: number;
  paidAmountCentavos?: number;
  paymentVerifiedAt?: string;
  paymentVerificationSource?: string;
  receipt_url?: string;
  checkoutUrl?: string;
  createdAt: string;
  paidAt?: string;
  clienteNome?: string;
  clienteEmail?: string;
  observacao?: string;
  emailStatus?: EmailDeliveryStatus;
  emailAttempts?: number;
  emailLastAttemptAt?: string;
  emailSentAt?: string;
  emailLastError?: string;
  emailMessageId?: string;
  emailRecipient?: string;
  emailTemplateUsed?: string;
}

export interface RenderedClientEmail {
  templateKey: string;
  subject: string;
  text: string;
  html: string;
}

export interface PaymentCheckVerificationResult {
  verified: boolean;
  paid: boolean;
  statusCategory: "paid" | "pending" | "canceled" | "amount_mismatch" | "unverifiable";
  amountCentavos?: number;
  paidAmountCentavos?: number;
  currency?: string;
  captureMethod?: string;
  transactionNsu?: string;
  slug?: string;
  receiptUrl?: string;
  reason?: string;
  rawStatus?: string;
  buyerEmailMismatch?: boolean;
}

// URL privada do formulário de clientes F.A.C.I. e Oficina de Lentes.
// ISOLAMENTO ESTRITO: Mantida exclusivamente no backend. Nunca expor no frontend, catálogo ou endpoints públicos.
const PRIVATE_CLIENT_FORM_URL = (
  process.env.FACI_CLIENT_FORM_URL || "https://forms.gle/gci1pAMAMTLTL5fd9"
).trim();

const SUPPORT_EMAIL = "treorianova@gmail.com";
const SUPPORT_INSTAGRAM_TEXT = "@eu.wolvo / @teorianova";

export const INFINITEPAY_PRODUCT_SPECS: Record<PostPaymentProductId, PostPaymentProductSpec> = {
  rapido: {
    id: "rapido",
    nomeComercial: "F.A.C.I. Rápido",
    modalidadeNome: "R$30 — F.A.C.I. Rápido (1 Conceito)",
    valor: 30,
    expectedAmountCentavos: 3000,
    trocasDisponiveis: 1,
    requiresClientForm: true,
    templateKey: "faci_rapido",
  },
  "1_marcha": {
    id: "1_marcha",
    nomeComercial: "F.A.C.I. 1 Marcha",
    modalidadeNome: "R$50 — Deixa Acontecer (1 Marcha)",
    valor: 50,
    expectedAmountCentavos: 5000,
    trocasDisponiveis: 1,
    requiresClientForm: true,
    templateKey: "faci_1_marcha",
  },
  "2_marchas": {
    id: "2_marchas",
    nomeComercial: "F.A.C.I. 2 Marchas",
    modalidadeNome: "R$70 — Participa da Composição (até 2 Marchas)",
    valor: 70,
    expectedAmountCentavos: 7000,
    trocasDisponiveis: 2,
    requiresClientForm: true,
    templateKey: "faci_2_marchas",
  },
  "3_marchas": {
    id: "3_marchas",
    nomeComercial: "F.A.C.I. 3 Marchas",
    modalidadeNome: "R$90 — Abre o Campo (até 3 Marchas)",
    valor: 90,
    expectedAmountCentavos: 9000,
    trocasDisponiveis: 3,
    requiresClientForm: true,
    templateKey: "faci_3_marchas",
  },
  oficina_lentes: {
    id: "oficina_lentes",
    nomeComercial: "Oficina de Lentes Informacionais N.O.V.A.",
    modalidadeNome: "A partir de R$200 — Oficina de Lentes Informacionais N.O.V.A.",
    valor: 200,
    expectedAmountCentavos: 20000,
    trocasDisponiveis: 1,
    requiresClientForm: true,
    templateKey: "oficina_lentes",
  },
  assessoria_personalizada: {
    id: "assessoria_personalizada",
    nomeComercial: "Agenciamento de Clareza / Assessoria personalizada",
    modalidadeNome: "R$150 — Agenciamento de Clareza (Sessão Individual)",
    valor: 150,
    expectedAmountCentavos: 15000,
    trocasDisponiveis: 1,
    requiresClientForm: false,
    templateKey: "assessoria_personalizada",
  },
};

export function getProductSpec(modalidade: unknown): PostPaymentProductSpec | null {
  if (typeof modalidade !== "string") return null;
  const key = modalidade.trim() as PostPaymentProductId;
  return Object.prototype.hasOwnProperty.call(INFINITEPAY_PRODUCT_SPECS, key)
    ? INFINITEPAY_PRODUCT_SPECS[key]
    : null;
}

export function resolveInfinitePayTag(): string {
  const raw = (process.env.INFINITEPAY_TAG || process.env.INFINITEPAY_HANDLE || "teoria-nova").trim();
  return raw.replace(/^@/, "").replace(/^\$/, "").trim() || "teoria-nova";
}

export function resolveInfinitePayHttpTimeoutMs(): number {
  const raw = Number(
    process.env.INFINITEPAY_HTTP_TIMEOUT_MS || process.env.INFINITEPAY_CHECK_TIMEOUT_MS
  );
  if (!Number.isFinite(raw) || raw <= 0) return 15000;
  return Math.max(5000, Math.min(20000, Math.floor(raw)));
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderText(value: unknown): string {
  return String(value ?? "").replace(/[\r\n\0]/g, " ").trim();
}

function formatGreeting(clienteNome?: string): string {
  const cleaned = typeof clienteNome === "string" ? clienteNome.trim() : "";
  if (!cleaned || cleaned.toLowerCase() === "cliente direto" || cleaned.toLowerCase() === "cliente f.a.c.i.") {
    return "Olá,";
  }
  return `Olá, ${cleaned},`;
}

function buildHtmlEmailShell(params: {
  title: string;
  greeting: string;
  paragraphsHtml: string[];
  ctaLabel?: string;
  ctaUrl?: string;
}): string {
  const paragraphsBlock = params.paragraphsHtml
    .map((p) => `<p style="margin: 0 0 14px 0; color: #e2e8f0; font-size: 14px; line-height: 1.65;">${p}</p>`)
    .join("");

  const ctaBlock =
    params.ctaUrl && params.ctaLabel
      ? `
      <div style="margin: 22px 0; text-align: center;">
        <a href="${escapeHtml(params.ctaUrl)}" target="_blank" rel="noreferrer"
           style="display: inline-block; background: #f59e0b; color: #090d16; font-weight: 700; font-size: 14px; text-decoration: none; padding: 13px 24px; border-radius: 10px;">
          ${escapeHtml(params.ctaLabel)}
        </a>
        <p style="margin: 10px 0 0 0; font-size: 12px; color: #94a3b8; word-break: break-all;">
          Caso o botão não abra automaticamente, acesse: <a href="${escapeHtml(params.ctaUrl)}" style="color: #fbbf24;">${escapeHtml(params.ctaUrl)}</a>
        </p>
      </div>`
      : "";

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0f18; color: #e2e8f0; border: 1px solid #d97706; border-radius: 12px; padding: 28px;">
      <div style="border-bottom: 1px solid #1e293b; padding-bottom: 14px; margin-bottom: 20px;">
        <div style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #fbbf24; font-weight: 700;">
          Ecossistema N.O.V.A.
        </div>
        <h2 style="margin: 6px 0 0 0; font-size: 19px; color: #f8fafc;">
          ${escapeHtml(params.title)}
        </h2>
      </div>

      <p style="margin: 0 0 14px 0; color: #f8fafc; font-size: 15px; font-weight: 600;">
        ${escapeHtml(params.greeting)}
      </p>

      ${paragraphsBlock}
      ${ctaBlock}

      <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #1e293b; font-size: 12px; color: #94a3b8; line-height: 1.6;">
        <p style="margin: 0 0 6px 0;">
          <strong style="color: #cbd5e1;">Suporte e atendimento:</strong> ${escapeHtml(SUPPORT_EMAIL)} &bull; Instagram: ${escapeHtml(SUPPORT_INSTAGRAM_TEXT)}
        </p>
        <p style="margin: 0; color: #64748b;">
          Teoria N.O.V.A. — Núcleo de Observação Vibracional e Ação
        </p>
      </div>
    </div>
  `.trim();
}

export function buildPostPaymentClientEmail(operacao: PostPaymentOperationLike): RenderedClientEmail {
  const spec = getProductSpec(operacao.modalidade);
  const greeting = formatGreeting(operacao.clienteNome);

  if (spec?.id === "rapido") {
    const subject = sanitizeHeaderText("Pagamento confirmado — F.A.C.I. Rápido | N.O.V.A.");
    const text = [
      greeting,
      "",
      "Confirmamos o recebimento do seu pagamento referente ao serviço F.A.C.I. Rápido (N.O.V.A.).",
      "",
      "O próximo passo para iniciar a operação é preencher o formulário de entrada de clientes com a matéria que você deseja trabalhar:",
      PRIVATE_CLIENT_FORM_URL,
      "",
      "As respostas enviadas permitirão iniciar o processamento do seu F.A.C.I. Rápido.",
      "Após o envio do formulário completo, seu F.A.C.I. Rápido será processado e entregue em até 24 horas.",
      "",
      `Em caso de dúvidas ou necessidade de suporte, entre em contato pelo e-mail ${SUPPORT_EMAIL} ou pelo Instagram (${SUPPORT_INSTAGRAM_TEXT}).`,
      "",
      "Atenciosamente,",
      "Equipe N.O.V.A.",
    ].join("\n");

    const html = buildHtmlEmailShell({
      title: "Pagamento confirmado — F.A.C.I. Rápido",
      greeting,
      paragraphsHtml: [
        `Confirmamos o recebimento do seu pagamento referente ao serviço <strong>F.A.C.I. Rápido</strong>.`,
        `O próximo passo é preencher o formulário de entrada de clientes abaixo com a matéria que você deseja colocar em operação. Suas respostas permitirão iniciar o processamento do <strong>F.A.C.I. Rápido</strong>.`,
        `Após o envio do formulário completo, seu <strong>F.A.C.I. Rápido</strong> será processado e entregue em <strong>até 24 horas</strong>.`,
      ],
      ctaLabel: "Acessar Formulário — F.A.C.I. Rápido",
      ctaUrl: PRIVATE_CLIENT_FORM_URL,
    });

    return { templateKey: spec.templateKey, subject, text, html };
  }

  if (spec?.id === "1_marcha") {
    const subject = sanitizeHeaderText("Pagamento confirmado — F.A.C.I. 1 Marcha | N.O.V.A.");
    const text = [
      greeting,
      "",
      "Confirmamos o recebimento do seu pagamento referente ao serviço F.A.C.I. 1 Marcha (N.O.V.A.).",
      "",
      "Para iniciar a etapa de entrada e processamento do F.A.C.I. 1 Marcha, preencha o formulário de clientes no link abaixo:",
      PRIVATE_CLIENT_FORM_URL,
      "",
      "Informe no formulário o material e o contexto da sua demanda. Conforme as condições do serviço, o prazo para processamento e entrega é de até 48 horas após o envio das informações.",
      "",
      `Em caso de dúvidas ou necessidade de suporte, entre em contato pelo e-mail ${SUPPORT_EMAIL} ou pelo Instagram (${SUPPORT_INSTAGRAM_TEXT}).`,
      "",
      "Atenciosamente,",
      "Equipe N.O.V.A.",
    ].join("\n");

    const html = buildHtmlEmailShell({
      title: "Pagamento confirmado — F.A.C.I. 1 Marcha",
      greeting,
      paragraphsHtml: [
        `Confirmamos o recebimento do seu pagamento referente ao serviço <strong>F.A.C.I. 1 Marcha</strong>.`,
        `Para enviar sua matéria e iniciar o processamento do <strong>F.A.C.I. 1 Marcha</strong>, preencha o formulário de entrada de clientes no botão abaixo.`,
        `Conforme as condições do serviço, o prazo para processamento e entrega é de <strong>até 48 horas</strong> após o envio das informações.`,
      ],
      ctaLabel: "Acessar Formulário — F.A.C.I. 1 Marcha",
      ctaUrl: PRIVATE_CLIENT_FORM_URL,
    });

    return { templateKey: spec.templateKey, subject, text, html };
  }

  if (spec?.id === "2_marchas") {
    const subject = sanitizeHeaderText("Pagamento confirmado — F.A.C.I. 2 Marchas | N.O.V.A.");
    const text = [
      greeting,
      "",
      "Confirmamos o recebimento do seu pagamento referente ao serviço F.A.C.I. 2 Marchas (N.O.V.A.).",
      "",
      "Para iniciar o atendimento e enviar a matéria do seu F.A.C.I. 2 Marchas, preencha o formulário de entrada de clientes no link abaixo:",
      PRIVATE_CLIENT_FORM_URL,
      "",
      "Conforme as condições do serviço, o prazo para processamento e entrega é de até 48 horas após o envio das informações pelo formulário.",
      "",
      `Em caso de dúvidas ou necessidade de suporte, entre em contato pelo e-mail ${SUPPORT_EMAIL} ou pelo Instagram (${SUPPORT_INSTAGRAM_TEXT}).`,
      "",
      "Atenciosamente,",
      "Equipe N.O.V.A.",
    ].join("\n");

    const html = buildHtmlEmailShell({
      title: "Pagamento confirmado — F.A.C.I. 2 Marchas",
      greeting,
      paragraphsHtml: [
        `Confirmamos o recebimento do seu pagamento referente ao serviço <strong>F.A.C.I. 2 Marchas</strong>.`,
        `O próximo passo é preencher o formulário de entrada de clientes com sua matéria para iniciarmos o processamento do <strong>F.A.C.I. 2 Marchas</strong>.`,
        `Conforme as condições do serviço, o prazo para processamento e entrega é de <strong>até 48 horas</strong> após o envio das informações.`,
      ],
      ctaLabel: "Acessar Formulário — F.A.C.I. 2 Marchas",
      ctaUrl: PRIVATE_CLIENT_FORM_URL,
    });

    return { templateKey: spec.templateKey, subject, text, html };
  }

  if (spec?.id === "3_marchas") {
    const subject = sanitizeHeaderText("Pagamento confirmado — F.A.C.I. 3 Marchas | N.O.V.A.");
    const text = [
      greeting,
      "",
      "Confirmamos o recebimento do seu pagamento referente ao serviço F.A.C.I. 3 Marchas (N.O.V.A.).",
      "",
      "Para iniciar o atendimento e enviar a matéria do seu F.A.C.I. 3 Marchas, preencha o formulário de entrada de clientes no link abaixo:",
      PRIVATE_CLIENT_FORM_URL,
      "",
      "Conforme as condições do serviço, o prazo para processamento e entrega é de até 48 horas após o envio das informações pelo formulário.",
      "",
      `Em caso de dúvidas ou necessidade de suporte, entre em contato pelo e-mail ${SUPPORT_EMAIL} ou pelo Instagram (${SUPPORT_INSTAGRAM_TEXT}).`,
      "",
      "Atenciosamente,",
      "Equipe N.O.V.A.",
    ].join("\n");

    const html = buildHtmlEmailShell({
      title: "Pagamento confirmado — F.A.C.I. 3 Marchas",
      greeting,
      paragraphsHtml: [
        `Confirmamos o recebimento do seu pagamento referente ao serviço <strong>F.A.C.I. 3 Marchas</strong>.`,
        `Para enviar sua matéria e iniciar o processamento do <strong>F.A.C.I. 3 Marchas</strong>, acesse e preencha o formulário de entrada de clientes abaixo.`,
        `Conforme as condições do serviço, o prazo para processamento e entrega é de <strong>até 48 horas</strong> após o envio das informações.`,
      ],
      ctaLabel: "Acessar Formulário — F.A.C.I. 3 Marchas",
      ctaUrl: PRIVATE_CLIENT_FORM_URL,
    });

    return { templateKey: spec.templateKey, subject, text, html };
  }

  if (spec?.id === "oficina_lentes") {
    const subject = sanitizeHeaderText("Pagamento confirmado — Oficina de Lentes Informacionais N.O.V.A.");
    const text = [
      greeting,
      "",
      "Confirmamos o recebimento do seu pagamento referente à Oficina de Lentes Informacionais N.O.V.A.",
      "",
      "O próximo passo é preencher o formulário de entrada de clientes no link abaixo:",
      PRIVATE_CLIENT_FORM_URL,
      "",
      "As informações enviadas por você serão utilizadas para iniciar a etapa de entrada e alinhamento da Oficina de Lentes Informacionais N.O.V.A.",
      "Após o preenchimento, daremos sequência ao alinhamento pelos canais oficiais de atendimento.",
      "",
      `Em caso de dúvidas ou necessidade de suporte, entre em contato pelo e-mail ${SUPPORT_EMAIL} ou pelo Instagram (${SUPPORT_INSTAGRAM_TEXT}).`,
      "",
      "Atenciosamente,",
      "Equipe N.O.V.A.",
    ].join("\n");

    const html = buildHtmlEmailShell({
      title: "Pagamento confirmado — Oficina de Lentes Informacionais N.O.V.A.",
      greeting,
      paragraphsHtml: [
        `Confirmamos o recebimento do seu pagamento referente à <strong>Oficina de Lentes Informacionais N.O.V.A.</strong>`,
        `Para iniciar a etapa de entrada e alinhamento da Oficina, preencha o formulário de entrada de clientes no botão abaixo.`,
        `As informações enviadas serão utilizadas para estruturar o alinhamento inicial da sua Oficina junto ao atendimento oficial.`,
      ],
      ctaLabel: "Acessar Formulário — Oficina de Lentes",
      ctaUrl: PRIVATE_CLIENT_FORM_URL,
    });

    return { templateKey: spec.templateKey, subject, text, html };
  }

  // Agenciamento de Clareza / Assessoria personalizada (não envia formulário privado F.A.C.I.)
  const subject = sanitizeHeaderText("Pagamento confirmado — Agenciamento de Clareza | N.O.V.A.");
  const text = [
    greeting,
    "",
    "Confirmamos o recebimento do seu pagamento referente ao serviço Agenciamento de Clareza / Assessoria personalizada (N.O.V.A.).",
    "",
    "O próximo passo é combinar o agendamento da sua sessão individual.",
    `Para iniciar esse alinhamento, responda diretamente a este e-mail (${SUPPORT_EMAIL}) ou entre em contato pelos canais oficiais (${SUPPORT_INSTAGRAM_TEXT}).`,
    "",
    "O horário da sessão será definido diretamente em comum acordo após o seu contato.",
    "",
    "Atenciosamente,",
    "Equipe N.O.V.A.",
  ].join("\n");

  const html = buildHtmlEmailShell({
    title: "Pagamento confirmado — Agenciamento de Clareza",
    greeting,
    paragraphsHtml: [
      `Confirmamos o recebimento do seu pagamento referente ao serviço <strong>Agenciamento de Clareza / Assessoria personalizada</strong>.`,
      `O próximo passo é combinar o agendamento da sua sessão individual. Para iniciar esse alinhamento, responda diretamente a este e-mail ou entre em contato pelo endereço <a href="mailto:${escapeHtml(SUPPORT_EMAIL)}" style="color: #fbbf24;">${escapeHtml(SUPPORT_EMAIL)}</a> ou pelo Instagram <strong>${escapeHtml(SUPPORT_INSTAGRAM_TEXT)}</strong>.`,
      `A definição de data e horário será combinada diretamente após o contato.`,
    ],
  });

  return {
    templateKey: "assessoria_personalizada",
    subject,
    text,
    html,
  };
}

export async function verifyInfinitePayPayment(params: {
  operacao: PostPaymentOperationLike;
  transactionNsu?: string;
  slug?: string;
  receiptUrl?: string;
  fetchImpl?: typeof fetch;
}): Promise<PaymentCheckVerificationResult> {
  const fetchFn = params.fetchImpl || fetch;
  const handle = resolveInfinitePayTag();
  const txNsu = params.transactionNsu || params.operacao.transaction_nsu;
  const slug = params.slug || params.operacao.slug;

  const requestBody: Record<string, string> = {
    handle,
    order_nsu: params.operacao.order_nsu,
  };
  if (txNsu) requestBody.transaction_nsu = txNsu;
  if (slug) requestBody.slug = slug;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const apiKey = (process.env.INFINITEPAY_API_KEY || "").trim();
  if (apiKey) {
    headers["X-Api-Key"] = apiKey;
    headers["Authorization"] = `Bearer ${apiKey}`;
  }

  const timeoutMs = resolveInfinitePayHttpTimeoutMs();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let res: Response;
  try {
    res = await fetchFn("https://api.checkout.infinitepay.io/payment_check", {
      method: "POST",
      headers,
      body: JSON.stringify(requestBody),
      signal: controller.signal,
    });
  } catch (err: any) {
    const reason =
      err?.name === "AbortError"
        ? `Timeout ao consultar payment_check (${timeoutMs}ms)`
        : `Falha de comunicação ao consultar payment_check: ${err?.message || String(err)}`;
    return {
      verified: false,
      paid: false,
      statusCategory: "unverifiable",
      reason,
    };
  } finally {
    clearTimeout(timer);
  }

  const rawText = await res.text();
  let data: any = null;
  try {
    data = JSON.parse(rawText);
  } catch {
    data = null;
  }

  if (!res.ok || !data || typeof data !== "object" || data.success === false) {
    return {
      verified: false,
      paid: false,
      statusCategory: "unverifiable",
      reason: `Resposta inválida ou malsucedida de payment_check (HTTP ${res.status}).`,
    };
  }

  const rawStatus = String(data.status || data.data?.status || "").toLowerCase();
  const isCanceled =
    rawStatus.includes("cancel") ||
    rawStatus.includes("refused") ||
    rawStatus.includes("failed") ||
    rawStatus.includes("recusado") ||
    rawStatus.includes("rejeitado");

  // Documentação oficial InfinitePay: `paid` booleano (`true` / `false`)
  const paidFlag = data.paid === true;
  if (!paidFlag) {
    if (isCanceled) {
      return {
        verified: true,
        paid: false,
        statusCategory: "canceled",
        rawStatus,
        reason: `Pagamento não aprovado/cancelado segundo payment_check (${rawStatus || "paid=false"}).`,
      };
    }
    return {
      verified: true,
      paid: false,
      statusCategory: "pending",
      rawStatus: rawStatus || "pending",
      reason: "Pagamento ainda não consta como pago (paid !== true) no provedor.",
    };
  }

  // Conferência estrita de identificadores do pedido quando retornados pelo provedor
  if (data.order_nsu && String(data.order_nsu).trim() !== params.operacao.order_nsu) {
    return {
      verified: false,
      paid: false,
      statusCategory: "unverifiable",
      reason: "order_nsu retornado por payment_check diverge do pedido registrado.",
    };
  }
  if (txNsu && data.transaction_nsu && String(data.transaction_nsu).trim() !== txNsu) {
    return {
      verified: false,
      paid: false,
      statusCategory: "unverifiable",
      reason: "transaction_nsu retornado por payment_check diverge da transação informada.",
    };
  }
  const providerSlug =
    typeof data.slug === "string" && data.slug.trim()
      ? data.slug.trim()
      : typeof data.invoice_slug === "string" && data.invoice_slug.trim()
        ? data.invoice_slug.trim()
        : undefined;

  if (slug && providerSlug && providerSlug !== slug) {
    return {
      verified: false,
      paid: false,
      statusCategory: "unverifiable",
      reason: "slug/invoice_slug retornado por payment_check diverge da fatura associada ao pedido.",
    };
  }

  // Conferência de moeda (quando informada)
  const currency = typeof data.currency === "string" ? data.currency.trim().toUpperCase() : undefined;
  if (currency && currency !== "BRL") {
    return {
      verified: false,
      paid: false,
      statusCategory: "amount_mismatch",
      currency,
      reason: `Moeda divergente retornada por payment_check (${currency}).`,
    };
  }

  // Conferência obrigatória segundo documentação InfinitePay:
  // `amount` = valor original da cobrança (deve bater exatamente com o produto em centavos).
  // `paid_amount` = valor efetivamente pago pelo cliente (pode ser superior a `amount` em caso de juros/taxas de parcelamento).
  const spec = getProductSpec(params.operacao.modalidade);
  const expectedCentavos =
    params.operacao.expectedAmountCentavos ||
    spec?.expectedAmountCentavos ||
    Math.round(Number(params.operacao.valor || 0) * 100);

  const parseCentavos = (val: unknown): number | undefined => {
    if (typeof val === "number" && Number.isFinite(val)) return Math.round(val);
    if (typeof val === "string" && /^\d+$/.test(val.trim())) return Number(val.trim());
    return undefined;
  };

  const amountCentavos = parseCentavos(data.amount);
  const paidAmountCentavos = parseCentavos(data.paid_amount);

  if (expectedCentavos <= 0 || amountCentavos === undefined) {
    return {
      verified: false,
      paid: false,
      statusCategory: "unverifiable",
      reason: "payment_check não retornou o valor original (amount) verificável para comparação com o produto.",
    };
  }

  if (amountCentavos !== expectedCentavos) {
    return {
      verified: false,
      paid: false,
      statusCategory: "amount_mismatch",
      amountCentavos,
      paidAmountCentavos,
      reason: `Valor original da cobrança na InfinitePay (${amountCentavos} centavos) diverge do esperado (${expectedCentavos} centavos).`,
    };
  }

  if (paidAmountCentavos !== undefined && paidAmountCentavos < expectedCentavos) {
    return {
      verified: false,
      paid: false,
      statusCategory: "amount_mismatch",
      amountCentavos,
      paidAmountCentavos,
      reason: `Valor efetivamente pago (${paidAmountCentavos} centavos) é inferior ao valor esperado (${expectedCentavos} centavos).`,
    };
  }

  // Conferência opcional de correspondência com comprador registrado se retornado pelo provedor
  const providerEmail =
    typeof data.customer?.email === "string" ? data.customer.email.trim().toLowerCase() : "";
  const registeredEmail =
    typeof params.operacao.clienteEmail === "string"
      ? params.operacao.clienteEmail.trim().toLowerCase()
      : "";
  const buyerEmailMismatch = Boolean(providerEmail && registeredEmail && providerEmail !== registeredEmail);

  return {
    verified: true,
    paid: true,
    statusCategory: "paid",
    amountCentavos,
    paidAmountCentavos: paidAmountCentavos ?? amountCentavos,
    currency: currency || "BRL",
    captureMethod: typeof data.capture_method === "string" ? data.capture_method : undefined,
    transactionNsu:
      typeof data.transaction_nsu === "string" && data.transaction_nsu
        ? data.transaction_nsu
        : txNsu,
    slug: providerSlug || slug,
    receiptUrl:
      typeof data.receipt_url === "string" && data.receipt_url
        ? data.receipt_url
        : params.receiptUrl,
    buyerEmailMismatch,
  };
}

export interface PostPaymentLeaseStore {
  claimPostPaymentEmailLease(params: {
    codigo: string;
    isValidEmail: (email: unknown) => boolean;
    templateKey: string;
    leaseMs?: number;
  }): Promise<{
    status: "claimed" | "already_sent" | "in_flight" | "not_approved" | "not_found" | "invalid_email";
    operacao?: PostPaymentOperationLike;
    error?: string;
  }>;
  completePostPaymentEmailLease(params: {
    codigo: string;
    success: boolean;
    messageId?: string;
    error?: string;
  }): Promise<PostPaymentOperationLike | null>;
}

export class PostPaymentCoordinator {
  private readonly inFlightEmailLocks = new Set<string>();
  private readonly inFlightVerifications = new Map<string, Promise<any>>();

  runSerializedVerification<T>(orderNsu: string, fn: () => Promise<T>): Promise<T> {
    const existing = this.inFlightVerifications.get(orderNsu);
    if (existing) {
      return existing as Promise<T>;
    }
    const p = fn().finally(() => {
      this.inFlightVerifications.delete(orderNsu);
    });
    this.inFlightVerifications.set(orderNsu, p);
    return p;
  }

  /**
   * Envio transacional com lease distribuído no store (PostgreSQL / Dev JSON).
   * - Revalida `pagamento === 'APROVADO'` dentro da transação antes do disparo.
   * - Adquire lock exclusivo `email_lock_until` para evitar corrida entre instâncias Cloud Run.
   * - Recupera automaticamente leases expirados (`email_sending` cujo `email_lock_until < NOW()`).
   * - Nunca marca `email_sent` antes do aceite SMTP.
   * - Caso haja queda abrupta (SIGKILL) entre o aceite SMTP e o commit final no PostgreSQL,
   *   a entrega segue semântica at-least-once após expiração do lease.
   */
  async sendClientEmailWithStoreLease(params: {
    store: PostPaymentLeaseStore;
    operacao: PostPaymentOperationLike;
    transporter: Transporter | null;
    fromAddress: string;
    isValidEmail: (email: unknown) => boolean;
    onSuccessAlert?: (operacao: PostPaymentOperationLike, messageId: string | null) => void | Promise<void>;
    onFailureAlert?: (operacao: PostPaymentOperationLike, errMsg: string) => void | Promise<void>;
    leaseMs?: number;
  }): Promise<{
    sent: boolean;
    alreadySent?: boolean;
    inFlight?: boolean;
    messageId?: string | null;
    error?: string | null;
    operacao?: PostPaymentOperationLike | null;
  }> {
    const safeRunAlert = async (fn?: () => void | Promise<void>) => {
      if (!fn) return;
      try {
        await fn();
      } catch (cbErr: any) {
        console.error("[PostPaymentCoordinator] Erro no callback de alerta:", cbErr?.message || cbErr);
      }
    };

    const {
      store,
      operacao,
      transporter,
      fromAddress,
      isValidEmail,
      onSuccessAlert,
      onFailureAlert,
      leaseMs,
    } = params;
    const spec = getProductSpec(operacao.modalidade);
    const templateKey = spec?.templateKey || "assessoria_personalizada";

    const claimed = await store.claimPostPaymentEmailLease({
      codigo: operacao.codigo,
      isValidEmail,
      templateKey,
      leaseMs,
    });

    if (claimed.status === "not_found") {
      return { sent: false, error: "Operação não encontrada para envio de e-mail." };
    }
    if (claimed.status === "not_approved") {
      return {
        sent: false,
        error: claimed.error || "Pagamento ainda não confirmado para envio de e-mail.",
        operacao: claimed.operacao,
      };
    }
    if (claimed.status === "already_sent") {
      return {
        sent: true,
        alreadySent: true,
        messageId: claimed.operacao?.emailMessageId || null,
        operacao: claimed.operacao,
      };
    }
    if (claimed.status === "in_flight") {
      return {
        sent: false,
        inFlight: true,
        error: claimed.error || "Envio já em andamento para esta operação.",
        operacao: claimed.operacao,
      };
    }
    if (claimed.status === "invalid_email") {
      const errMsg = claimed.error || "E-mail do comprador ausente ou inválido na operação.";
      if (claimed.operacao) {
        await safeRunAlert(() => onFailureAlert?.(claimed.operacao!, errMsg));
      }
      return { sent: false, error: errMsg, operacao: claimed.operacao };
    }

    const leasedOp = claimed.operacao || operacao;
    const recipient = typeof leasedOp.clienteEmail === "string" ? leasedOp.clienteEmail.trim() : "";

    if (!transporter) {
      const errMsg = "Transporte SMTP não configurado no ambiente.";
      const failedOp = await store.completePostPaymentEmailLease({
        codigo: leasedOp.codigo,
        success: false,
        error: errMsg,
      });
      await safeRunAlert(() => onFailureAlert?.(failedOp || leasedOp, errMsg));
      return { sent: false, error: errMsg, operacao: failedOp || leasedOp };
    }

    const rendered = buildPostPaymentClientEmail(leasedOp);

    try {
      const info = await transporter.sendMail({
        from: fromAddress,
        to: recipient,
        replyTo: SUPPORT_EMAIL,
        subject: rendered.subject,
        text: rendered.text,
        html: rendered.html,
      });

      const deliveredMessageId = info?.messageId || null;
      const completedOp = await store.completePostPaymentEmailLease({
        codigo: leasedOp.codigo,
        success: true,
        messageId: deliveredMessageId || undefined,
      });

      const finalOp = completedOp || leasedOp;
      await safeRunAlert(() => onSuccessAlert?.(finalOp, deliveredMessageId));

      return {
        sent: true,
        alreadySent: false,
        messageId: deliveredMessageId,
        operacao: finalOp,
      };
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      const failedOp = await store.completePostPaymentEmailLease({
        codigo: leasedOp.codigo,
        success: false,
        error: errMsg,
      });
      await safeRunAlert(() => onFailureAlert?.(failedOp || leasedOp, errMsg));
      return {
        sent: false,
        error: errMsg,
        operacao: failedOp || leasedOp,
      };
    }
  }

  async sendClientEmailIdempotently(params: {
    operacao: PostPaymentOperationLike;
    transporter: Transporter | null;
    fromAddress: string;
    isValidEmail: (email: unknown) => boolean;
    saveOperations: () => void;
    onFailureAlert?: (operacao: PostPaymentOperationLike, errMsg: string) => void;
    isRetry?: boolean;
  }): Promise<{
    sent: boolean;
    alreadySent?: boolean;
    inFlight?: boolean;
    messageId?: string | null;
    error?: string | null;
  }> {
    const { operacao, transporter, fromAddress, isValidEmail, saveOperations, onFailureAlert } = params;

    if (operacao.pagamento !== "APROVADO") {
      return { sent: false, error: "Pagamento ainda não confirmado para envio de e-mail." };
    }

    if (operacao.emailStatus === "email_sent" && operacao.emailSentAt) {
      return {
        sent: true,
        alreadySent: true,
        messageId: operacao.emailMessageId || null,
      };
    }

    if (this.inFlightEmailLocks.has(operacao.codigo)) {
      return { sent: false, inFlight: true, error: "Envio já em andamento para esta operação." };
    }

    const recipient = typeof operacao.clienteEmail === "string" ? operacao.clienteEmail.trim() : "";
    if (!isValidEmail(recipient)) {
      operacao.emailStatus = "email_failed";
      operacao.emailAttempts = (operacao.emailAttempts || 0) + 1;
      operacao.emailLastAttemptAt = new Date().toISOString();
      operacao.emailLastError = "E-mail do comprador ausente ou inválido na operação.";
      saveOperations();
      onFailureAlert?.(operacao, operacao.emailLastError);
      return { sent: false, error: operacao.emailLastError };
    }

    const rendered = buildPostPaymentClientEmail(operacao);
    operacao.emailTemplateUsed = rendered.templateKey;
    operacao.emailRecipient = recipient;
    operacao.emailAttempts = (operacao.emailAttempts || 0) + 1;
    operacao.emailLastAttemptAt = new Date().toISOString();

    if (!transporter) {
      operacao.emailStatus = "email_failed";
      operacao.emailLastError = "Transporte SMTP não configurado no ambiente.";
      saveOperations();
      onFailureAlert?.(operacao, operacao.emailLastError);
      return { sent: false, error: operacao.emailLastError };
    }

    this.inFlightEmailLocks.add(operacao.codigo);
    operacao.emailStatus = "email_sending";
    operacao.emailLastError = undefined;
    saveOperations();

    try {
      const info = await transporter.sendMail({
        from: fromAddress,
        to: recipient,
        replyTo: SUPPORT_EMAIL,
        subject: rendered.subject,
        text: rendered.text,
        html: rendered.html,
      });

      operacao.emailStatus = "email_sent";
      operacao.emailSentAt = new Date().toISOString();
      operacao.emailMessageId = info?.messageId || null || undefined;
      operacao.emailLastError = undefined;
      saveOperations();

      return {
        sent: true,
        alreadySent: false,
        messageId: info?.messageId || null,
      };
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      operacao.emailStatus = "email_failed";
      operacao.emailLastError = errMsg;
      saveOperations();
      onFailureAlert?.(operacao, errMsg);
      return {
        sent: false,
        error: errMsg,
      };
    } finally {
      this.inFlightEmailLocks.delete(operacao.codigo);
    }
  }
}
