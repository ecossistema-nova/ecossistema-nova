export interface DevolutivaRecipientResolution {
  ok: boolean;
  recipients: string[];
  invalidRecipients: string[];
  includeInternalCopies: boolean;
  error?: string;
}

export interface DevolutivaRecipientResult {
  email: string;
  accepted: boolean;
  messageId?: string | null;
  error?: string | null;
}

export interface DevolutivaDispatchAuditEntry {
  id: string;
  timestampIso: string;
  timestampBr: string;
  recipients: string[];
  deliveredRecipients: string[];
  failedRecipients: Array<{ email: string; error: string | null }>;
  includeInternalCopies: boolean;
  smtpConfigured: boolean;
  status: "delivered" | "partial" | "failed";
  messageIds: string[];
  firstError: string | null;
}

export interface DevolutivaEmailExecutionInput {
  devolutivaText?: unknown;
  codigo?: unknown;
  modalidade?: unknown;
  operacaoTipo?: unknown;
  marchas?: unknown;
  recipientEmail?: unknown;
  clienteEmail?: unknown;
  customRecipients?: unknown;
  includeInternalCopies?: unknown;
  marcarConcluida?: unknown;
}

export interface DevolutivaStoreLike {
  getOperationByCode(codigo: string): Promise<any | null>;
  updateOperation(codigo: string, patch: Record<string, any>): Promise<any | null>;
}

export function splitEmailTokens(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw
      .flatMap((item) => (typeof item === "string" ? item.split(/[,;]/) : []))
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(/[,;]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export function isFaciOperationReferenceCode(rawCode: string): boolean {
  const cleaned = (rawCode || "").trim().toUpperCase();
  if (!cleaned) return false;
  if (cleaned === "AVULSO" || cleaned === "F.A.C.I." || cleaned === "FACI" || cleaned === "SEM_VINCULO") {
    return false;
  }
  return true;
}

export function resolveDevolutivaRecipients(params: {
  recipientEmail?: unknown;
  clienteEmail?: unknown;
  customRecipients?: unknown;
  includeInternalCopies?: unknown;
  internalRecipients: string[];
  isValidEmail: (email: unknown) => boolean;
}): DevolutivaRecipientResolution {
  const hasExplicitRecipientParam =
    params.recipientEmail !== undefined ||
    params.customRecipients !== undefined ||
    (typeof params.clienteEmail === "string" && params.clienteEmail.trim().length > 0);

  const explicitTokens = [
    ...splitEmailTokens(params.recipientEmail),
    ...splitEmailTokens(params.clienteEmail),
    ...splitEmailTokens(params.customRecipients),
  ];

  const invalidRecipients: string[] = [];
  const validExplicit: string[] = [];

  for (const token of explicitTokens) {
    if (!params.isValidEmail(token)) {
      invalidRecipients.push(token);
    } else {
      validExplicit.push(token);
    }
  }

  if (invalidRecipients.length > 0) {
    return {
      ok: false,
      recipients: [],
      invalidRecipients,
      includeInternalCopies: Boolean(params.includeInternalCopies),
      error: `Endereço(s) de e-mail destinatário inválido(s): ${invalidRecipients.join(", ")}`,
    };
  }

  // Preserva compatibilidade com chamadas legadas (ex.: FACICycleWizard) que não passam
  // recipientEmail nem customRecipients e não informam includeInternalCopies.
  const shouldIncludeInternal =
    typeof params.includeInternalCopies === "boolean"
      ? params.includeInternalCopies
      : !hasExplicitRecipientParam;

  const combinedRaw = [
    ...validExplicit,
    ...(shouldIncludeInternal ? params.internalRecipients.filter((e) => params.isValidEmail(e)) : []),
  ];

  const seenLower = new Set<string>();
  const dedupedRecipients: string[] = [];
  for (const email of combinedRaw) {
    const trimmed = email.trim();
    const key = trimmed.toLowerCase();
    if (!seenLower.has(key)) {
      seenLower.add(key);
      dedupedRecipients.push(trimmed);
    }
  }

  if (dedupedRecipients.length === 0) {
    return {
      ok: false,
      recipients: [],
      invalidRecipients: [],
      includeInternalCopies: shouldIncludeInternal,
      error: "Informe ao menos um e-mail destinatário válido ou ative a cópia para os e-mails internos.",
    };
  }

  return {
    ok: true,
    recipients: dedupedRecipients,
    invalidRecipients: [],
    includeInternalCopies: shouldIncludeInternal,
  };
}

export function buildDevolutivaAuditEntry(params: {
  recipients: string[];
  includeInternalCopies: boolean;
  smtpConfigured: boolean;
  allDelivered: boolean;
  anyDelivered: boolean;
  results: DevolutivaRecipientResult[];
}): DevolutivaDispatchAuditEntry {
  const now = new Date();
  const deliveredRecipients = params.results.filter((r) => r.accepted).map((r) => r.email);
  const failedRecipients = params.results
    .filter((r) => !r.accepted)
    .map((r) => ({ email: r.email, error: r.error || null }));
  const messageIds = params.results
    .filter((r) => r.accepted && r.messageId)
    .map((r) => r.messageId as string);
  const firstError = failedRecipients.find((r) => r.error)?.error || null;

  return {
    id: `DEVMAIL-${now.getTime()}-${Math.floor(100 + Math.random() * 900)}`,
    timestampIso: now.toISOString(),
    timestampBr: now.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
    recipients: params.recipients,
    deliveredRecipients,
    failedRecipients,
    includeInternalCopies: params.includeInternalCopies,
    smtpConfigured: params.smtpConfigured,
    status: params.allDelivered ? "delivered" : params.anyDelivered ? "partial" : "failed",
    messageIds,
    firstError,
  };
}

export function appendDevolutivaAuditObservacao(
  existingObservacao: string | undefined,
  entry: DevolutivaDispatchAuditEntry
): string {
  const statusLabel =
    entry.status === "delivered"
      ? "ENTREGUE"
      : entry.status === "partial"
        ? "ENTREGA PARCIAL"
        : "FALHA NO ENVIO";
  const msgPart = entry.messageIds.length > 0 ? ` | msgId=${entry.messageIds[0]}` : "";
  const errPart = entry.firstError ? ` | erro=${entry.firstError.slice(0, 180)}` : "";
  const line = `[${entry.timestampBr}] ENVIO DEVOLUTIVA (${statusLabel}): destinatários=${entry.recipients.join(", ")}${msgPart}${errPart}`;
  const base = (existingObservacao || "").trim();
  const combined = base ? `${base}\n${line}` : line;
  if (combined.length <= 4000) return combined;
  return combined.slice(combined.length - 4000);
}

export function buildDevolutivaDispatchHttpResponse(params: {
  auditEntry: DevolutivaDispatchAuditEntry;
  emailResult: {
    allDelivered: boolean;
    anyDelivered: boolean;
    smtpConfigured: boolean;
    results: DevolutivaRecipientResult[];
  };
  linkedCodigo: string | null;
  operacao?: any;
}) {
  const { auditEntry, emailResult, linkedCodigo, operacao } = params;
  const totalDestinatarios = auditEntry.recipients.length;
  const acceptedCount = auditEntry.deliveredRecipients.length;
  const failedEmails = auditEntry.failedRecipients.map((f) => f.email);
  const firstError =
    auditEntry.firstError ||
    (!emailResult.smtpConfigured
      ? "Credenciais SMTP não configuradas no ambiente para envio real."
      : "Falha ao despachar e-mail via SMTP.");

  const basePayload = {
    linkedOperation: Boolean(linkedCodigo),
    codigo: linkedCodigo,
    allDelivered: emailResult.allDelivered,
    anyDelivered: emailResult.anyDelivered,
    partialDelivery: emailResult.anyDelivered && !emailResult.allDelivered,
    smtpConfigured: emailResult.smtpConfigured,
    totalDestinatarios,
    destinatarios: auditEntry.recipients,
    entregues: acceptedCount,
    entreguesEmails: auditEntry.deliveredRecipients,
    falhasEmails: failedEmails,
    resultadosIndividuais: emailResult.results,
    auditEntry,
    ...(operacao ? { operacao } : {}),
  };

  if (!emailResult.smtpConfigured) {
    return {
      httpStatus: 503,
      body: {
        ...basePayload,
        success: false,
        error: "SMTP não configurado no ambiente. A operação não foi concluída e nenhum e-mail foi enviado.",
        message: "SMTP não configurado no ambiente. A operação não foi concluída e nenhum e-mail foi enviado.",
      },
    };
  }

  if (!emailResult.anyDelivered) {
    return {
      httpStatus: 502,
      body: {
        ...basePayload,
        success: false,
        error: `Falha no envio SMTP para ${auditEntry.recipients.join(", ")}: ${firstError}`,
        message: `Falha no envio SMTP: ${firstError}`,
      },
    };
  }

  if (!emailResult.allDelivered) {
    return {
      httpStatus: 200,
      body: {
        ...basePayload,
        success: true,
        error: firstError,
        message: `Devolutiva entregue parcialmente (${acceptedCount}/${totalDestinatarios}): entregue para ${auditEntry.deliveredRecipients.join(", ")}; falha em ${failedEmails.join(", ")}.`,
      },
    };
  }

  return {
    httpStatus: 200,
    body: {
      ...basePayload,
      success: true,
      message: `Devolutiva enviada com sucesso para ${auditEntry.recipients.join(", ")}.`,
    },
  };
}

export async function executeDevolutivaEmailDispatch(params: {
  input: DevolutivaEmailExecutionInput;
  store: DevolutivaStoreLike;
  internalRecipients: string[];
  isValidEmail: (email: unknown) => boolean;
  normalizeFaciCode: (code: string) => string;
  escapeHtml: (value: unknown) => string;
  dispatchEmail: (options: {
    recipients?: string[];
    subject: string;
    text: string;
    html?: string;
  }) => Promise<{
    allDelivered: boolean;
    anyDelivered: boolean;
    smtpConfigured: boolean;
    results: DevolutivaRecipientResult[];
  }>;
}): Promise<{ httpStatus: number; body: Record<string, any> }> {
  const {
    devolutivaText,
    codigo = "",
    modalidade = "",
    operacaoTipo = "",
    marchas = [],
    recipientEmail,
    clienteEmail,
    customRecipients,
    includeInternalCopies,
    marcarConcluida = true,
  } = params.input || {};

  if (!devolutivaText || typeof devolutivaText !== "string" || !devolutivaText.trim()) {
    return {
      httpStatus: 400,
      body: {
        success: false,
        error: "O texto da devolutiva é obrigatório para envio por e-mail.",
      },
    };
  }

  const recipientResolution = resolveDevolutivaRecipients({
    recipientEmail,
    clienteEmail,
    customRecipients,
    includeInternalCopies,
    internalRecipients: params.internalRecipients,
    isValidEmail: params.isValidEmail,
  });

  if (!recipientResolution.ok) {
    return {
      httpStatus: 400,
      body: {
        success: false,
        error: recipientResolution.error,
        invalidRecipients: recipientResolution.invalidRecipients,
      },
    };
  }

  const allRecipients = recipientResolution.recipients;
  const dataFormatada = new Date().toLocaleDateString("pt-BR");
  const nowBr = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
  const safeCodigo =
    typeof codigo === "string" ? codigo.replace(/[\r\n\0]/g, " ").trim().slice(0, 64) : "";
  const safeModalidade =
    typeof modalidade === "string" ? modalidade.replace(/[\r\n\0]/g, " ").trim().slice(0, 120) : "";

  let linkedOp: any | null = null;
  if (isFaciOperationReferenceCode(safeCodigo)) {
    const norm = params.normalizeFaciCode(safeCodigo);
    linkedOp = await params.store.getOperationByCode(norm);
  }

  const displayCode = linkedOp?.codigo || (isFaciOperationReferenceCode(safeCodigo) ? safeCodigo : "");
  const subject = `[F.A.C.I. DEVOLUTIVA] ${displayCode ? `${displayCode} — ` : ""}${safeModalidade || "Intervenção Causal"} (${dataFormatada})`;

  const htmlBody = `
      <div style="font-family: 'SF Pro Text', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 660px; margin: 0 auto; background: #070c14; color: #f1f5f9; border-radius: 12px; border: 1px solid #d97706; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
        <div style="border-bottom: 2px solid #d97706; padding-bottom: 12px; margin-bottom: 20px;">
          <div style="font-size: 11px; font-weight: 700; color: #d97706; letter-spacing: 0.1em; text-transform: uppercase; font-family: monospace;">
            SISTEMA F.A.C.I. — ECOSSISTEMA N.O.V.A.
          </div>
          <h1 style="color: #fbbf24; margin: 4px 0 0 0; font-size: 20px; font-weight: 700; letter-spacing: -0.02em;">
            DEVOLUTIVA OFICIAL
          </h1>
          <p style="color: #94a3b8; font-size: 12px; margin: 4px 0 0 0;">
            Data de Emissão: <strong style="color: #e2e8f0;">${params.escapeHtml(dataFormatada)}</strong> ${displayCode ? `| Código Operacional: <strong style="color: #fbbf24; font-family: monospace;">${params.escapeHtml(displayCode)}</strong>` : ""}
          </p>
        </div>

        <div style="background: #0d1522; border: 1px solid #1e293b; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
          <div style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 13px; line-height: 1.65; color: #e2e8f0; white-space: pre-wrap; word-break: break-word;">
${params.escapeHtml(devolutivaText.trim())}
          </div>
        </div>

        <div style="background: #09101d; border-top: 1px solid #1e293b; border-radius: 0 0 8px 8px; padding: 14px 16px; margin-top: 16px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 12px; color: #94a3b8;">
            <tr>
              <td style="padding: 3px 0;"><strong>Destinatários:</strong></td>
              <td style="color: #38bdf8; padding: 3px 0; text-align: right;">${params.escapeHtml(allRecipients.join(", "))}</td>
            </tr>
            <tr>
              <td style="padding: 3px 0;"><strong>Canal Oficial (Sophira):</strong></td>
              <td style="color: #cbd5e1; padding: 3px 0; text-align: right;"><a href="https://ecossistema-n-o-v-a.ai.studio" style="color: #fbbf24; text-decoration: underline;">https://ecossistema-n-o-v-a.ai.studio</a></td>
            </tr>
          </table>
        </div>
      </div>
    `;

  const emailResult = await params.dispatchEmail({
    recipients: allRecipients,
    subject,
    text: devolutivaText,
    html: htmlBody,
  });

  const auditEntry = buildDevolutivaAuditEntry({
    recipients: allRecipients,
    includeInternalCopies: recipientResolution.includeInternalCopies,
    smtpConfigured: emailResult.smtpConfigured,
    allDelivered: emailResult.allDelivered,
    anyDelivered: emailResult.anyDelivered,
    results: emailResult.results,
  });

  let updatedOp: any | null = linkedOp;
  if (linkedOp) {
    const existingDevolutiva =
      linkedOp.devolutiva && typeof linkedOp.devolutiva === "object"
        ? linkedOp.devolutiva
        : null;
    const prevEnvios: DevolutivaDispatchAuditEntry[] = Array.isArray(existingDevolutiva?.enviosEmail)
      ? existingDevolutiva.enviosEmail
      : [];
    const nextEnvios = [...prevEnvios, auditEntry].slice(-25);
    const nextObservacao = appendDevolutivaAuditObservacao(linkedOp.observacao, auditEntry);

    if (emailResult.anyDelivered) {
      const marchasResolvidas =
        Array.isArray(marchas) && marchas.length > 0
          ? marchas
          : Array.isArray(linkedOp.marchas) && linkedOp.marchas.length > 0
            ? linkedOp.marchas
            : [linkedOp.modalidade];
      const patch: Record<string, any> = {
        devolutiva: {
          ...(existingDevolutiva || {}),
          codigoFaci: linkedOp.codigo,
          rawResponse: devolutivaText.trim(),
          data: dataFormatada,
          modalidade: safeModalidade || linkedOp.modalidadeNome || linkedOp.modalidade,
          operacao:
            (typeof operacaoTipo === "string" && operacaoTipo.trim()) ||
            linkedOp.operacaoTipo ||
            linkedOp.origem ||
            "D8",
          marchas: marchasResolvidas,
          enviosEmail: nextEnvios,
          ultimoEnvioEmail: auditEntry,
        },
        devolutivaOficial: devolutivaText.trim(),
        observacao: nextObservacao,
      };

      const shouldConclude =
        marcarConcluida !== false &&
        linkedOp.estado !== "CANCELADA";
      if (shouldConclude) {
        patch.estado = "CONCLUÍDA";
        patch.dataConclusao = linkedOp.dataConclusao || nowBr;
      }

      updatedOp = (await params.store.updateOperation(linkedOp.codigo, patch)) || linkedOp;
    } else {
      // Falha SMTP ou SMTP ausente: preserva integralmente o estado atual da operação (sem conclusão indevida),
      // registra a falha de envio na observação e, se já houver devolutiva registrada, preserva no histórico.
      const patch: Record<string, any> = {
        observacao: nextObservacao,
      };
      if (existingDevolutiva) {
        patch.devolutiva = {
          ...existingDevolutiva,
          enviosEmail: nextEnvios,
          ultimoEnvioEmail: auditEntry,
        };
      }
      updatedOp = (await params.store.updateOperation(linkedOp.codigo, patch)) || linkedOp;
    }
  }

  return buildDevolutivaDispatchHttpResponse({
    auditEntry,
    emailResult,
    linkedCodigo: linkedOp?.codigo || null,
    operacao: updatedOp || undefined,
  });
}
