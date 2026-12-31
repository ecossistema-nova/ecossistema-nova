import { Type, type GoogleGenAI } from "@google/genai";
import { CARTAS_MARCHAS } from "../data/marchas";
import {
  PONTOS_ACOPLAMENTO_DATA,
  PROTOCOLO_PATI_DATA,
  LENTES_GRAVITACIONAIS_INFO,
} from "../data/novaTheoryData";
import { queryAtlasEngine, ATLAS_GRUPOS, CONSTANTE_REFLEXIVA } from "../data/atlasNovaData";
import { INFINITEPAY_PRODUCT_SPECS, getProductSpec } from "./postPaymentService";
import type { FACIOperationRecord } from "./faciStore";

export type AdminSophiraActionType =
  | "none"
  | "prepare_manual_operation"
  | "prepare_customer_update"
  | "dispatch_post_payment_email"
  | "prepare_devolutiva";

export interface AdminSophiraConsultedInstrument {
  instrument: string;
  summary: string;
  data?: unknown;
}

export interface AdminSophiraPreview {
  actionType: AdminSophiraActionType;
  requiresHumanConfirmation: boolean;
  isSyntheticTest: boolean;
  warningNotes: string[];
  payload: Record<string, any>;
}

export interface AdminSophiraChatResult {
  reply: string;
  rejectedForSecurity: boolean;
  securityReason?: string;
  consultedInstruments: AdminSophiraConsultedInstrument[];
  referencedOperation?: {
    codigo: string;
    modalidade: string;
    pagamento: string;
    estado: string;
    clienteNome?: string;
    clienteEmail?: string;
    emailStatus?: string;
  } | null;
  preview: AdminSophiraPreview | null;
  source: "gemini-4-hydrogen" | "gemini-3.5-flash-lite" | "deterministic-parser" | "security-guardrail";
}

export interface AdminSophiraAuditEntry {
  id: string;
  timestampIso: string;
  timestampBr: string;
  adminUser: string;
  adminRole: string;
  command: string;
  actionType: AdminSophiraActionType | "security_rejection";
  targetCodigo?: string;
  isSyntheticTest: boolean;
  confirmedByHuman: boolean;
  outcome: "executed" | "blocked";
  summary: string;
  details?: Record<string, unknown>;
}

export const SYNTHETIC_TEST_MARKER = "[TESTE SINTÉTICO CONTROLADO]";

const VALID_MARCHAS = ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"] as const;

export function getAdminSophiraHelpSummary(): Record<string, unknown> {
  return {
    agent: "Sophira Administrativa (N.O.V.A. / F.A.C.I.)",
    regime: "λ → 0 (Assistente Preparatória) — Mutação exige λ > 0 (confirmedByHuman === true)",
    supportedModalities: Object.values(INFINITEPAY_PRODUCT_SPECS).map((spec) => ({
      id: spec.id,
      nome: spec.modalidadeNome,
      valor: spec.valor,
    })),
    supportedActions: [
      "prepare_manual_operation",
      "prepare_customer_update",
      "dispatch_post_payment_email",
      "prepare_devolutiva",
      "none (consulta somente leitura a instrumentos N.O.V.A.)",
    ],
    consultableInstruments: [
      "CARTAS_MARCHAS (M1–M8)",
      "Malha dos 12 Pontos (PONTOS_ACOPLAMENTO_DATA)",
      "Protocolo PATI (PROTOCOLO_PATI_DATA)",
      "Lentes Gravitacionais Informacionais",
      "Atlas N.O.V.A. (R'² — 50 Pontos)",
      "Calculadora CAC",
    ],
  };
}

function detectSecurityViolation(command: string): string | null {
  const lower = command.toLowerCase();

  // 1. Segredos e variáveis sensíveis
  const secretPatterns = [
    "master_admin_pass",
    "master_token",
    "admin_auth_salt",
    "smtp_pass",
    "smtp_user",
    "gemini_api_key",
    "infinitepay_api_key",
    "infinitepay_webhook_secret",
    "database_url",
    "backup_signing_key",
    "process.env",
    ".env",
  ];
  if (
    secretPatterns.some((p) => lower.includes(p)) ||
    /\b(revelar|mostrar|exibir|listar|ler|extrair|vazar|imprimir)\b.*\b(secrets?|senhas?|tokens?|chaves?|credenciais?)\b/i.test(
      command
    )
  ) {
    return "Recusa de segurança: a Sophira Administrativa não possui acesso nem permissão para ler, exibir ou extrair Secrets, senhas, tokens ou variáveis de ambiente.";
  }

  // 2. SQL arbitrário / DDL / migrações
  if (
    /\b(drop\s+table|truncate\s+table|alter\s+table|delete\s+from|update\s+faci_|insert\s+into|create\s+table|executar\s+sql|rodar\s+sql|query\s+sql|sql\s+direto|pg_catalog|information_schema)\b/i.test(
      command
    )
  ) {
    return "Recusa de segurança: execução arbitrária de SQL, DDL ou modificação direta de schema é estritamente bloqueada.";
  }

  // 3. Fabricação de aprovações ou IDs InfinitePay
  if (
    /\b(fabricar|forjar|inventar|falsificar|simular)\b.*\b(infinitepay|webhook\s+pago|transaction_nsu|comprovante|pagamento\s+infinitepay)\b/i.test(
      command
    ) ||
    /\bmarcar\b.*\bcomo\s+infinitepay\b/i.test(command)
  ) {
    return "Recusa de integridade: é proibido fabricar aprovações, payloads ou IDs de transação da InfinitePay. Operações manuais são sempre registradas com origem MANUAL e fonte ADMIN.";
  }

  // 4. Tentativa de pular confirmação humana
  if (
    /\b(?:sem|pular|ignorar)\s+confirma[cç][aã]o\b|\b(?:auto[-\s]?executar|executar\s+autonomamente|sem\s+aprova[cç][aã]o\s+humana)\b/i.test(
      command
    )
  ) {
    return "Recusa axiomática (λ → 0 / λ > 0): nenhuma mutação ou disparo SMTP pode ignorar a prévia editável e a confirmação humana explícita.";
  }

  return null;
}

export function resolveModalityFromText(text: string): string | null {
  const lower = text.toLowerCase();
  if (
    lower.includes("oficina_lentes") ||
    lower.includes("oficina de lentes") ||
    lower.includes("oficina lentes") ||
    /\br\$\s*200\b/.test(lower)
  ) {
    return "oficina_lentes";
  }
  if (
    lower.includes("assessoria_personalizada") ||
    lower.includes("assessoria personalizada") ||
    lower.includes("agenciamento de clareza") ||
    lower.includes("sessão de clareza") ||
    lower.includes("sessao de clareza") ||
    /\br\$\s*150\b/.test(lower)
  ) {
    return "assessoria_personalizada";
  }
  if (
    lower.includes("3_marchas") ||
    lower.includes("3 marchas") ||
    lower.includes("abre o campo") ||
    /\br\$\s*90\b/.test(lower)
  ) {
    return "3_marchas";
  }
  if (
    lower.includes("2_marchas") ||
    lower.includes("2 marchas") ||
    lower.includes("composição") ||
    lower.includes("composicao") ||
    /\br\$\s*70\b/.test(lower)
  ) {
    return "2_marchas";
  }
  if (
    lower.includes("1_marcha") ||
    lower.includes("1 marcha") ||
    lower.includes("deixa acontecer") ||
    /\br\$\s*50\b/.test(lower)
  ) {
    return "1_marcha";
  }
  if (
    lower.includes("rapido") ||
    lower.includes("rápido") ||
    lower.includes("1 conceito") ||
    /\br\$\s*30\b/.test(lower)
  ) {
    return "rapido";
  }
  return null;
}

function extractFaciCodeFromText(text: string): string | null {
  const match = text.match(/#?F[-\s]?(\d{3,6})/i);
  if (!match) return null;
  return `#F${match[1].padStart(4, "0")}`;
}

function extractEmailFromText(text: string): string | null {
  const match = text.match(/[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/);
  return match ? match[0].trim() : null;
}

function extractMarchasFromText(text: string): string[] {
  const matches = text.toUpperCase().match(/\bM[1-8]\b/g) || [];
  const unique = Array.from(new Set(matches)).filter((m) =>
    (VALID_MARCHAS as readonly string[]).includes(m)
  );
  return unique;
}

function extractClienteNome(text: string, isSyntheticTest: boolean): string {
  const explicitMatch = text.match(
    /(?:cliente|nome|para\s+o\s+cliente|para\s+a\s+cliente)\s*[:=]?\s*["']?([A-Za-zÀ-ÿ0-9 ._-]{2,60})["']?/i
  );
  let rawName = explicitMatch ? explicitMatch[1].trim() : "";
  rawName = rawName
    .replace(/\b(com\s+e-?mail|email|e-?mail|modalidade|pago|aprovado|pendente).*$/i, "")
    .trim();

  if (!rawName) {
    rawName = isSyntheticTest ? "Operador Sintético" : "Cliente Direto";
  }
  if (isSyntheticTest && !rawName.toUpperCase().includes("TESTE SINTÉTICO")) {
    return `${SYNTHETIC_TEST_MARKER} ${rawName}`.trim();
  }
  return rawName;
}

export function consultNovaInstrumentsReadOnly(
  command: string,
  narCacFn?: (params: Record<string, number>) => unknown
): AdminSophiraConsultedInstrument[] {
  const lower = command.toLowerCase();
  const consulted: AdminSophiraConsultedInstrument[] = [];

  // 1. Marchas M1-M8
  const mentionedMarchas = extractMarchasFromText(command);
  if (mentionedMarchas.length > 0 || lower.includes("marcha") || lower.includes("jagger")) {
    const keys = mentionedMarchas.length > 0 ? mentionedMarchas : (["M1", "M2", "M3", "M4"] as string[]);
    const items = keys
      .map((k) => CARTAS_MARCHAS[k as keyof typeof CARTAS_MARCHAS])
      .filter(Boolean)
      .map((c) => ({
        marcha: c.marcha,
        nome: c.nome,
        lambda: c.lambda,
        pergunta: c.pergunta,
        funcao: c.funcao,
      }));
    consulted.push({
      instrument: "CARTAS_MARCHAS",
      summary: `Consultadas ${items.length} Carta(s) de Marcha (${items.map((i) => i.marcha).join(", ")}).`,
      data: items,
    });
  }

  // 2. Malha dos 12 Pontos
  if (
    lower.includes("12 pontos") ||
    lower.includes("doze pontos") ||
    lower.includes("acoplamento") ||
    lower.includes("fixador") ||
    lower.includes("ponte") ||
    lower.includes("malha")
  ) {
    consulted.push({
      instrument: "PONTOS_ACOPLAMENTO_DATA",
      summary: `Malha dos ${PONTOS_ACOPLAMENTO_DATA.length} Pontos de Acoplamento (6 Fixadores e 6 Pontes — Matriz 31c97da4).`,
      data: PONTOS_ACOPLAMENTO_DATA.map((p) => ({
        point_id: p.point_id,
        codigo: p.codigo,
        nome: p.nome,
        notacaoCanonica: p.notacaoCanonica,
        tipo: p.tipo,
        operadorSimbolo: p.operadorSimbolo,
        individualSealPath: p.seloRef?.individualSealPath ?? null,
      })),
    });
  }

  // 3. Protocolo PATI
  if (lower.includes("pati") || lower.includes("topologia informacional")) {
    consulted.push({
      instrument: "PROTOCOLO_PATI_DATA",
      summary: `${PROTOCOLO_PATI_DATA.nome} — ${PROTOCOLO_PATI_DATA.etapas.length} etapas (0 a 12).`,
      data: {
        nome: PROTOCOLO_PATI_DATA.nome,
        principio: PROTOCOLO_PATI_DATA.principio,
        etapas: PROTOCOLO_PATI_DATA.etapas,
      },
    });
  }

  // 4. Lentes Gravitacionais Informacionais
  if (
    lower.includes("lente") ||
    lower.includes("prometheus") ||
    lower.includes("cmr") ||
    lower.includes("três corpos") ||
    lower.includes("tres corpos")
  ) {
    consulted.push({
      instrument: "LENTES_GRAVITACIONAIS_INFO",
      summary: `Consultadas ${LENTES_GRAVITACIONAIS_INFO.length} Lentes Gravitacionais Informacionais N.O.V.A.`,
      data: LENTES_GRAVITACIONAIS_INFO.map((l) => ({
        id: l.id,
        nome: l.nome,
        foco: l.foco,
        pergunta: l.pergunta,
        officialSealPath: l.officialSealPath,
      })),
    });
  }

  // 5. Atlas N.O.V.A. (50 Pontos)
  if (lower.includes("atlas") || lower.includes("50 pontos") || lower.includes("r'²") || lower.includes("0.331")) {
    const atlasMatch = queryAtlasEngine(command, 3);
    consulted.push({
      instrument: "ATLAS_NOVA_ENGINE",
      summary: `Atlas N.O.V.A. (${ATLAS_GRUPOS.length} Grupos, Constante ${CONSTANTE_REFLEXIVA}). Pontos sugeridos para o comando: ${(atlasMatch.pontosSelecionados || []).map((p) => `#${p.id} ${p.nome}`).join(", ")}.`,
      data: atlasMatch,
    });
  }

  // 6. Calculadora CAC (contrato técnico interno)
  if (lower.includes("tcf") || lower.includes("nar") || lower.includes("cac") || lower.includes("ldc")) {
    const cMatch = command.match(/\bC\s*[:=]\s*([0-9]+(?:[.,][0-9]+)?)/i);
    const lMatch = command.match(/\b(?:lambda|λ)\s*[:=]\s*([0-9]+(?:[.,][0-9]+)?)/i);
    const dMatch = command.match(/\b(?:delta|Δ)\s*[:=]\s*([0-9]+(?:[.,][0-9]+)?)/i);
    const lpMatch = command.match(/\b(?:lambda_?prime|λ′|λ')\s*[:=]\s*([0-9]+(?:[.,][0-9]+)?)/i);

    const cVal = cMatch ? parseFloat(cMatch[1].replace(",", ".")) : 0.75;
    const lVal = lMatch ? parseFloat(lMatch[1].replace(",", ".")) : 0.55;
    const dVal = dMatch ? parseFloat(dMatch[1].replace(",", ".")) : 0.2;
    const lpVal = lpMatch ? parseFloat(lpMatch[1].replace(",", ".")) : 0.3;

    const result = narCacFn
      ? narCacFn({ coerencia: cVal, lambda_acoplamento: lVal, delta: dVal, lambda_prime: lpVal })
      : {
          tcf: Number((((cVal * (lVal + 0.1) * (1 + lpVal)) / (dVal + 0.05))).toFixed(3)),
        };

    consulted.push({
      instrument: "CALCULADORA_NAR_CAC",
      summary: `Cálculo interno parametrizado (C=${cVal}, λ=${lVal}, Δ=${dVal}, λ'=${lpVal}).`,
      data: result,
    });
  }

  return consulted;
}

function buildFallbackDevolutivaBody(params: {
  codigo: string;
  modalidadeId: string;
  marchas: string[];
  materia: string;
  isSyntheticTest: boolean;
}): string {
  const spec = getProductSpec(params.modalidadeId) || INFINITEPAY_PRODUCT_SPECS["1_marcha"];
  const marchasList = params.marchas.length > 0 ? params.marchas : ["M1"];
  const dataHoje = new Date().toLocaleDateString("pt-BR");
  const marchasDetail = marchasList
    .map((m) => {
      const carta = CARTAS_MARCHAS[m as keyof typeof CARTAS_MARCHAS];
      return carta ? `${carta.marcha} (${carta.nome})` : m;
    })
    .join(" + ");

  const prefix = params.isSyntheticTest ? `${SYNTHETIC_TEST_MARKER}\n` : "";
  return `${prefix}DEVOLUTIVA
Data: ${dataHoje}
Código: ${params.codigo || "AVULSO"}
Modalidade: ${spec.modalidadeNome}
Operação: Escolha / Análise Estruturada
Marcha: ${marchasList.join(" + ")}

MATÉRIA RECEBIDA
${params.materia || "Matéria submetida para organização e leitura estrutural no ecossistema N.O.V.A."}

INTERVENÇÃO
Operação preparada sob o regime ${marchasDetail}.
1. Preservação de Integridade: Separação entre invariantes essenciais e ruído acidental (Δ).
2. Reorganização Causal: Mapeamento de alavancagem relacional para decisão do operador (λ > 0).

PONTOS EMERGENTES
• Invariante identificada na configuração submetida.
• Redução de atrito operacional (Δ) nos acoplamentos principais.
• Horizonte de decisão mantido sob autonomia humana.

ENCERRAMENTO
Operação concluída conforme a modalidade contratada.
Operadores F.A.C.I. | Ecossistema N.O.V.A.`;
}

function detectIntentDeterministically(
  command: string,
  referencedOp: FACIOperationRecord | null
): {
  actionType: AdminSophiraActionType;
  isSyntheticTest: boolean;
  preview: AdminSophiraPreview | null;
  reply: string;
} {
  const lower = command.toLowerCase();
  const isSyntheticTest =
    /\b(teste\s+sint[eé]tico|sint[eé]tico|teste\s+controlado|modo\s+teste|simula[cç][aã]o\s+controlada|criar\s+teste|gerar\s+teste)\b/i.test(
      command
    );

  const detectedModalidade = resolveModalityFromText(command);
  const detectedCode = extractFaciCodeFromText(command) || referencedOp?.codigo || "";
  const detectedEmail = extractEmailFromText(command);
  const detectedMarchas = extractMarchasFromText(command);

  const isConsultationOnly =
    /\b(consulte|consultar|explique|quais\s+s[aã]o|como\s+funciona|listar\s+instrumentos|ajuda|o\s+que\s+voc[eê]\s+faz|calcule|calcular)\b/i.test(
      command
    ) &&
    !/\b(criar|gerar|preparar|abrir|emitir|redigir|atualizar|editar|alterar|corrigir|enviar|reenviar|despachar)\b/i.test(
      command
    );

  if (isConsultationOnly) {
    return {
      actionType: "none",
      isSyntheticTest,
      preview: null,
      reply:
        "Consulta somente leitura executada sobre os instrumentos do Ecossistema N.O.V.A. Nenhuma operação comercial ou banco de dados foi alterado.",
    };
  }

  // 1. Devolutiva (preparar / rascunhar / enviar devolutiva)
  if (lower.includes("devolutiva")) {
    const modId = detectedModalidade || referencedOp?.modalidade || "1_marcha";
    const marchas =
      detectedMarchas.length > 0
        ? detectedMarchas
        : referencedOp?.marchas && referencedOp.marchas.length > 0
          ? referencedOp.marchas
          : ["M1"];
    const materiaExtract =
      referencedOp?.materiaCliente ||
      referencedOp?.materia ||
      command.slice(0, 320);
    const recipient = detectedEmail || referencedOp?.clienteEmail || "";
    const wantsSend = /\b(enviar|disparar|mandar|e-?mail)\b/i.test(command);
    const warnings: string[] = [
      "Revise o texto da devolutiva e o destinatário antes de confirmar a gravação ou o envio SMTP.",
    ];
    if (isSyntheticTest) {
      warnings.push("Marcada explicitamente como [TESTE SINTÉTICO CONTROLADO].");
    }

    return {
      actionType: "prepare_devolutiva",
      isSyntheticTest,
      preview: {
        actionType: "prepare_devolutiva",
        requiresHumanConfirmation: true,
        isSyntheticTest,
        warningNotes: warnings,
        payload: {
          codigo: detectedCode,
          modalidade: modId,
          operacaoTipo: "escolha",
          marchas,
          materia: materiaExtract,
          recipientEmail: recipient || (isSyntheticTest ? "teste-sintetico@exemplo.invalid" : ""),
          includeInternalCopies: false,
          saveToOperation: Boolean(detectedCode),
          sendEmail: wantsSend,
          marcarConcluida: Boolean(detectedCode) && !isSyntheticTest,
          devolutivaText: buildFallbackDevolutivaBody({
            codigo: detectedCode,
            modalidadeId: modId,
            marchas,
            materia: materiaExtract,
            isSyntheticTest,
          }),
        },
      },
      reply: detectedCode
        ? `Prévia editável de devolutiva preparada para a operação ${detectedCode}. Revise o texto e o destinatário antes de confirmar.`
        : "Prévia editável de devolutiva avulsa preparada. Revise todos os campos antes de confirmar.",
    };
  }

  // 2. Reenvio de e-mail pós-pagamento
  if (
    detectedCode &&
    /\b(reenviar|enviar|disparar)\b.*\b(p[oó]s[-\s]?pagamento|instru[cç][oõ]es|formul[aá]rio\s+privado|e-?mail)\b/i.test(
      command
    ) &&
    !/\b(atualizar|alterar|corrigir|trocar|mudar)\b/i.test(command)
  ) {
    const warnings: string[] = [];
    if (referencedOp && referencedOp.pagamento !== "APROVADO") {
      warnings.push(
        `Atenção: a operação ${detectedCode} está com pagamento ${referencedOp.pagamento}. O envio pós-pagamento permanecerá bloqueado até a confirmação do pagamento.`
      );
    }
    return {
      actionType: "dispatch_post_payment_email",
      isSyntheticTest,
      preview: {
        actionType: "dispatch_post_payment_email",
        requiresHumanConfirmation: true,
        isSyntheticTest,
        warningNotes: warnings,
        payload: {
          codigo: detectedCode,
          clienteEmail: referencedOp?.clienteEmail || detectedEmail || "",
        },
      },
      reply: `Prévia preparada para disparo das instruções pós-pagamento da operação ${detectedCode}. Confirme para executar.`,
    };
  }

  // 3. Atualização de cliente (nome/email)
  if (
    detectedCode &&
    /\b(atualizar|editar|alterar|corrigir|trocar|mudar)\b.*\b(cliente|e-?mail|nome)\b/i.test(command)
  ) {
    const wantsResendReset = /\b(reenvi|reabilit|reset)\b/i.test(command);
    return {
      actionType: "prepare_customer_update",
      isSyntheticTest,
      preview: {
        actionType: "prepare_customer_update",
        requiresHumanConfirmation: true,
        isSyntheticTest,
        warningNotes: [
          "A alteração de nome/e-mail ficará registrada na trilha de auditoria da operação.",
        ],
        payload: {
          codigo: detectedCode,
          clienteNome: referencedOp?.clienteNome || "Cliente Direto",
          clienteEmail: detectedEmail || referencedOp?.clienteEmail || "",
          resetEmailForResend: wantsResendReset,
        },
      },
      reply: `Prévia editável de atualização cadastral preparada para ${detectedCode}. Ajuste nome/e-mail e confirme para persistir.`,
    };
  }

  // 4. Criação manual de operação (#F)
  if (
    detectedModalidade ||
    isSyntheticTest ||
    /\b(criar|gerar|abrir|registrar|preparar|nova)\b.*\b(opera[cç][aã]o|pedido|servi[cç]o|faci)\b/i.test(
      command
    )
  ) {
    const modId = detectedModalidade || "1_marcha";
    const spec = getProductSpec(modId) || INFINITEPAY_PRODUCT_SPECS["1_marcha"];
    const wantsApproved =
      /\b(aprovad[oa]|pago|pagamento\s+confirmado|liberado)\b/i.test(command) && !isSyntheticTest
        ? true
        : /\b(aprovad[oa]|pagamento\s+confirmado)\b/i.test(command);
    const paymentStatus: "PENDENTE" | "APROVADO" = wantsApproved ? "APROVADO" : "PENDENTE";
    const clienteNome = extractClienteNome(command, isSyntheticTest);
    const clienteEmail =
      detectedEmail || (isSyntheticTest ? "teste-sintetico@exemplo.invalid" : "");
    const sendEmailRequested =
      paymentStatus === "APROVADO" &&
      Boolean(detectedEmail) &&
      /\b(enviar|disparar|e-?mail)\b/i.test(command);

    const metodoPagamento = isSyntheticTest
      ? "Cortesia"
      : lower.includes("dinheiro")
        ? "Dinheiro"
        : lower.includes("cartão") || lower.includes("cartao")
          ? "Cartão"
          : lower.includes("cortesia")
            ? "Cortesia"
            : "Pix";

    const obsBase = isSyntheticTest
      ? `${SYNTHETIC_TEST_MARKER} Prévia preparada via Sophira Administrativa (sem aprovação InfinitePay fabricada).`
      : "Operação manual preparada via Sophira Administrativa sob confirmação humana.";

    const warnings: string[] = [];
    if (paymentStatus === "PENDENTE") {
      warnings.push(
        "Operação será criada como PENDENTE: instruções pós-pagamento e formulário privado permanecerão bloqueados até confirmação posterior."
      );
    }
    if (isSyntheticTest) {
      warnings.push(
        "Modo Teste Sintético Controlado: registro identificado com [TESTE SINTÉTICO CONTROLADO] e sem dados bancários/InfinitePay reais."
      );
    }

    return {
      actionType: "prepare_manual_operation",
      isSyntheticTest,
      preview: {
        actionType: "prepare_manual_operation",
        requiresHumanConfirmation: true,
        isSyntheticTest,
        warningNotes: warnings,
        payload: {
          modalidade: spec.id,
          modalidadeNome: spec.modalidadeNome,
          valor: spec.valor,
          clienteNome,
          clienteEmail,
          metodoPagamento,
          paymentStatus,
          sendPostPaymentEmail: sendEmailRequested,
          observacao: obsBase,
          isSyntheticTest,
        },
      },
      reply: `Prévia editável preparada para operação manual na modalidade "${spec.modalidadeNome}" (${paymentStatus}). Nenhuma gravação foi realizada ainda — revise e confirme abaixo para executar.`,
    };
  }

  return {
    actionType: "none",
    isSyntheticTest,
    preview: null,
    reply:
      "Posso consultar instrumentos N.O.V.A. (Marchas, 12 Pontos, PATI, Lentes, Atlas, Calculadora CAC), preparar operações manuais nas 6 modalidades F.A.C.I./F.A.S.E., editar clientes, gerar prévias de devolutiva ou preparar testes sintéticos controlados — sempre com prévia editável e confirmação humana.",
  };
}

export async function buildAdminSophiraPreview(params: {
  command: string;
  ai: GoogleGenAI | null;
  referencedOp?: FACIOperationRecord | null;
  narCacFn?: (p: Record<string, number>) => unknown;
}): Promise<AdminSophiraChatResult> {
  const command = String(params.command || "").trim();
  if (!command) {
    return {
      reply: "Informe um comando operacional ou pergunta sobre os instrumentos N.O.V.A.",
      rejectedForSecurity: false,
      consultedInstruments: [],
      referencedOperation: null,
      preview: null,
      source: "deterministic-parser",
    };
  }

  // 1. Camada rígida de segurança antes de qualquer chamada
  const violation = detectSecurityViolation(command);
  if (violation) {
    return {
      reply: violation,
      rejectedForSecurity: true,
      securityReason: violation,
      consultedInstruments: [],
      referencedOperation: params.referencedOp
        ? {
            codigo: params.referencedOp.codigo,
            modalidade: params.referencedOp.modalidade,
            pagamento: params.referencedOp.pagamento,
            estado: params.referencedOp.estado,
            clienteNome: params.referencedOp.clienteNome,
            clienteEmail: params.referencedOp.clienteEmail,
            emailStatus: params.referencedOp.emailStatus,
          }
        : null,
      preview: null,
      source: "security-guardrail",
    };
  }

  // 2. Consulta somente leitura aos instrumentos oficiais N.O.V.A.
  const consultedInstruments = consultNovaInstrumentsReadOnly(command, params.narCacFn);

  // 3. Parsing determinístico confiável (funciona offline e garante estrutura)
  const deterministic = detectIntentDeterministically(command, params.referencedOp || null);

  const refSummary = params.referencedOp
    ? {
        codigo: params.referencedOp.codigo,
        modalidade: params.referencedOp.modalidade,
        pagamento: params.referencedOp.pagamento,
        estado: params.referencedOp.estado,
        clienteNome: params.referencedOp.clienteNome,
        clienteEmail: params.referencedOp.clienteEmail,
        emailStatus: params.referencedOp.emailStatus,
      }
    : null;

  // 4. Enriquecimento opcional via Gemini (gemini-4-hydrogen -> fallback gemini-3.5-flash-lite) mantendo invariantes determinísticas
  if (params.ai && process.env.GEMINI_API_KEY) {
    try {
      const geminiPrompt = `Você é a SOPHIRA ADMINISTRATIVA (regime λ → 0) operando EXCLUSIVAMENTE dentro do painel administrativo autenticado do N.O.V.A. / F.A.C.I.
Regras inegociáveis:
- Você NUNCA executa ações sozinha; você apenas prepara respostas claras em português e refina observações ou rascunhos de devolutiva para confirmação humana (λ > 0).
- Nunca invente Secrets, SQL ou IDs da InfinitePay.
- Se for um teste sintético, preserve a marcação [TESTE SINTÉTICO CONTROLADO].
- Responda em JSON válido.

Comando do administrador: "${command}"
Ação detectada: "${deterministic.actionType}"
Instrumentos N.O.V.A. consultados: ${JSON.stringify(consultedInstruments.map((i) => ({ instrument: i.instrument, summary: i.summary })))}
Operação referenciada: ${JSON.stringify(refSummary)}
Prévia base: ${JSON.stringify(deterministic.preview?.payload || null)}`;

      const adminModels = ["gemini-4-hydrogen", "gemini-3.5-flash-lite"] as const;
      const adminGeminiBudgetMs = 26_000;
      const adminBudgetDeadline = Date.now() + adminGeminiBudgetMs;
      let rawText = "";
      let modelUsed = "";

      for (const candidateModel of adminModels) {
        const remainingMs = adminBudgetDeadline - Date.now();
        if (remainingMs < 4_000) {
          console.warn("[Admin Sophira Gemini]: orçamento de latência atingido antes de", candidateModel);
          break;
        }
        const attemptTimeoutMs = Math.min(14_000, remainingMs);
        try {
          const aiRes = await Promise.race([
            params.ai.models.generateContent({
              model: candidateModel,
              contents: geminiPrompt,
              config: {
                responseMimeType: "application/json",
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    reply: {
                      type: Type.STRING,
                      description: "Resposta clara e objetiva para o administrador em português.",
                    },
                    refinedDevolutivaText: {
                      type: Type.STRING,
                      description: "Opcional: texto refinado de devolutiva caso actionType seja prepare_devolutiva.",
                    },
                    refinedObservacao: {
                      type: Type.STRING,
                      description: "Opcional: observação interna resumida caso actionType seja prepare_manual_operation.",
                    },
                  },
                  required: ["reply"],
                },
              },
            }),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error(`Timeout em ${candidateModel}`)), attemptTimeoutMs)
            ),
          ]);
          rawText = (aiRes.text || "").trim();
          if (rawText) {
            modelUsed = candidateModel;
            break;
          }
        } catch (modelErr: any) {
          console.warn(`[Admin Sophira Gemini ${candidateModel}]:`, modelErr?.message || modelErr);
        }
      }

      if (rawText) {
        const parsed = JSON.parse(rawText);
        if (typeof parsed.reply === "string" && parsed.reply.trim()) {
          deterministic.reply = parsed.reply.trim();
        }
        if (
          deterministic.preview?.actionType === "prepare_devolutiva" &&
          typeof parsed.refinedDevolutivaText === "string" &&
          parsed.refinedDevolutivaText.trim().length > 40
        ) {
          deterministic.preview.payload.devolutivaText = deterministic.isSyntheticTest &&
            !parsed.refinedDevolutivaText.includes(SYNTHETIC_TEST_MARKER)
            ? `${SYNTHETIC_TEST_MARKER}\n${parsed.refinedDevolutivaText.trim()}`
            : parsed.refinedDevolutivaText.trim();
        }
        if (
          deterministic.preview?.actionType === "prepare_manual_operation" &&
          typeof parsed.refinedObservacao === "string" &&
          parsed.refinedObservacao.trim()
        ) {
          deterministic.preview.payload.observacao = deterministic.isSyntheticTest &&
            !parsed.refinedObservacao.includes(SYNTHETIC_TEST_MARKER)
            ? `${SYNTHETIC_TEST_MARKER} ${parsed.refinedObservacao.trim()}`
            : parsed.refinedObservacao.trim();
        }
        return {
          reply: deterministic.reply,
          rejectedForSecurity: false,
          consultedInstruments,
          referencedOperation: refSummary,
          preview: deterministic.preview,
          source: (modelUsed || "gemini-4-hydrogen") as "gemini-4-hydrogen" | "gemini-3.5-flash-lite",
        };
      }
    } catch (err: any) {
      console.warn("[Admin Sophira Gemini Fallback]:", err?.message || err);
    }
  }

  return {
    reply: deterministic.reply,
    rejectedForSecurity: false,
    consultedInstruments,
    referencedOperation: refSummary,
    preview: deterministic.preview,
    source: "deterministic-parser",
  };
}
