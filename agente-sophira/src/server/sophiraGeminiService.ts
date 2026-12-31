import { GoogleGenAI, Type, type FunctionDeclaration } from '@google/genai';

export const SOPHIRA_PRIMARY_GEMINI_MODEL = 'gemini-4-hydrogen';
export const SOPHIRA_SECONDARY_GEMINI_MODEL = 'gemini-3.5-flash-lite';

export const SOPHIRA_TOTAL_CHAT_BUDGET_MS = 26_000;
const PRIMARY_TIMEOUT_MS = 13_500;
const SECONDARY_TIMEOUT_MS = 10_500;
const MIN_ROUND_BUDGET_MS = 3_500;

export const SOPHIRA_GEMINI_TOOL_DECLARATIONS: FunctionDeclaration[] = [
  {
    name: 'calculate_nar_cac',
    description:
      'CAC — Calculadora de Alta-Reflexividade Causal: calcula R_calculado por regime LDC (regime LDC I-III detectado, Marcha sugerida e salvaguardas) apenas quando o operador fornecer parametros numericos reais.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        coerencia: { type: Type.NUMBER, description: 'Coerencia sistemica C (ex: 0.1 a 1.0) (formato de entrada da ferramenta; não é definição da teoria)' },
        massa_causal: { type: Type.NUMBER, description: 'Massa causal M (ex: 0.1 a 1.0) (formato de entrada da ferramenta; não é definição da teoria)' },
        delta: { type: Type.NUMBER, description: 'Atrito/variacao Delta (ex: >= 0) (formato de entrada da ferramenta; não é definição da teoria)' },
        nabla: { type: Type.NUMBER, description: 'Gradiente de estabilizacao Nabla (formato de entrada da ferramenta; não é definição da teoria)' },
        lambda_acoplamento: { type: Type.NUMBER, description: 'Acoplamento lambda (formato de entrada da ferramenta; não é definição da teoria)' },
        lambda_prime: { type: Type.NUMBER, description: 'Fechamento reflexivo lambda linha (formato de entrada da ferramenta; não é definição da teoria)' },
      },
    },
  },
  {
    name: 'query_atlas',
    description:
      'Consulta seletivamente o motor oficial do Atlas N.O.V.A. (5 Grupos, 50 Pontos, 11 Formas, Constante 0,331) retornando de 1 a 5 pontos pertinentes a uma pergunta ou tema.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING, description: 'Tema, pergunta ou conceito a localizar no Atlas N.O.V.A.' },
        maxPoints: { type: Type.NUMBER, description: 'Quantidade maxima de pontos (1 a 5) (formato de entrada da ferramenta; não é definição da teoria)' },
      },
      required: ['text'],
    },
  },
  {
    name: 'get_atlas_index',
    description: 'Retorna o indice compacto dos 5 grupos e totais estruturais do Atlas N.O.V.A.',
    parameters: { type: Type.OBJECT, properties: {} },
  },
  {
    name: 'get_marchas_catalog',
    description: 'Retorna o catalogo das 8 Marchas Operacionais (M1 a M8) e a abstracao canonica de lambda, lambda linha e Motores.',
    parameters: { type: Type.OBJECT, properties: {} },
  },
  {
    name: 'get_12_points',
    description: 'Retorna a Malha dos 12 Pontos de Acoplamento Reflexivo (6 Fixadores e 6 Pontes).',
    parameters: { type: Type.OBJECT, properties: {} },
  },
  {
    name: 'get_pati_protocol',
    description: 'Retorna as 13 etapas (0 a 12) e diretrizes do Protocolo PATI.',
    parameters: { type: Type.OBJECT, properties: {} },
  },
  {
    name: 'get_lenses_catalog',
    description: 'Retorna as Lentes Gravitacionais Informacionais (Pedra de Prometheus, CMR, Tres Corpos) e instrumentos mecanicos.',
    parameters: { type: Type.OBJECT, properties: {} },
  },
  {
    name: 'check_ecosystem_doi',
    description: 'Consulta em tempo real o DOI oficial do Ecossistema N.O.V.A. no OSF (10.17605/OSF.IO/7H5SZ), retornando status, Abstract oficial e links diretos dos materiais públicos disponíveis.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        force: { type: Type.BOOLEAN, description: 'Se true, ignora cache e consulta agora na rede' },
      },
    },
  },
  {
    name: 'get_faci_catalog',
    description: 'Consulta somente leitura do catalogo oficial de modalidades e precos F.A.C.I. e F.A.S.E. para informacao transparente ao usuario.',
    parameters: { type: Type.OBJECT, properties: {} },
  },
];

async function withPromiseTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error(`TIMEOUT:${label} excedeu ${timeoutMs}ms`));
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export interface FailedToolRecord {
  tool: string;
  reason: string;
}

export interface RunSophiraGeminiResult {
  ok: boolean;
  text?: string;
  modelUsed?: string;
  consultedTools: string[];
  failedTools: FailedToolRecord[];
  errorReason?: string;
}

export async function runGeminiSimpleWithFallback(params: {
  ai: GoogleGenAI;
  contents: any;
  systemInstruction?: string;
  responseMimeType?: string;
  responseSchema?: any;
  totalBudgetMs?: number;
}): Promise<{ ok: boolean; text?: string; modelUsed?: string; errorReason?: string }> {
  const models: Array<{ name: string; timeoutMs: number }> = [
    { name: SOPHIRA_PRIMARY_GEMINI_MODEL, timeoutMs: PRIMARY_TIMEOUT_MS },
    { name: SOPHIRA_SECONDARY_GEMINI_MODEL, timeoutMs: SECONDARY_TIMEOUT_MS },
  ];

  const budgetDeadline = Date.now() + (params.totalBudgetMs ?? SOPHIRA_TOTAL_CHAT_BUDGET_MS);
  let lastError = 'Gemini indisponível.';

  for (const m of models) {
    const remainingMs = budgetDeadline - Date.now();
    if (remainingMs < MIN_ROUND_BUDGET_MS) {
      lastError = 'Orçamento de tempo excedido antes do modelo secundário.';
      break;
    }

    try {
      const config: Record<string, any> = {};
      if (params.systemInstruction) config.systemInstruction = params.systemInstruction;
      if (params.responseMimeType) config.responseMimeType = params.responseMimeType;
      if (params.responseSchema) config.responseSchema = params.responseSchema;

      // Nota @google/genai + gemini-4-hydrogen: NÃO enviar temperature/topP/topK
      const attemptTimeout = Math.min(m.timeoutMs, remainingMs);
      const response = await withPromiseTimeout(
        params.ai.models.generateContent({
          model: m.name,
          contents: params.contents,
          ...(Object.keys(config).length > 0 ? { config } : {}),
        }),
        attemptTimeout,
        m.name
      );

      const text = (response?.text || '').trim();
      if (text) {
        return { ok: true, text, modelUsed: m.name };
      }
      lastError = `Resposta vazia de ${m.name}`;
    } catch (err: any) {
      lastError = err?.message ? String(err.message).slice(0, 220) : String(err);
      console.warn(`[Gemini Runner] Falha em ${m.name}:`, lastError);
    }
  }

  return { ok: false, errorReason: lastError };
}

export async function runSophiraGeminiWithTools(params: {
  ai: GoogleGenAI;
  contents: Array<{ role: 'user' | 'model'; parts: any[] }>;
  systemInstruction: string;
  enableTools: boolean;
  disabledTools?: string[];
  totalBudgetMs?: number;
  executeTool: (toolName: string, args: Record<string, any>) => Promise<any>;
}): Promise<RunSophiraGeminiResult> {
  const {
    ai,
    contents,
    systemInstruction,
    enableTools,
    disabledTools = [],
    totalBudgetMs = SOPHIRA_TOTAL_CHAT_BUDGET_MS,
    executeTool,
  } = params;

  const models: Array<{ name: string; timeoutMs: number }> = [
    { name: SOPHIRA_PRIMARY_GEMINI_MODEL, timeoutMs: PRIMARY_TIMEOUT_MS },
    { name: SOPHIRA_SECONDARY_GEMINI_MODEL, timeoutMs: SECONDARY_TIMEOUT_MS },
  ];

  const activeDeclarations = SOPHIRA_GEMINI_TOOL_DECLARATIONS.filter(
    (d) => d.name && !disabledTools.includes(d.name)
  );
  const toolsEnabledForModel = enableTools && activeDeclarations.length > 0;

  const budgetDeadline = Date.now() + totalBudgetMs;
  const allConsultedTools: string[] = [];
  const allFailedTools: FailedToolRecord[] = [];
  let lastError = 'Gemini indisponível.';

  for (const m of models) {
    const remainingBeforeModel = budgetDeadline - Date.now();
    if (remainingBeforeModel < MIN_ROUND_BUDGET_MS) {
      lastError = `Orçamento de latência (${totalBudgetMs}ms) atingido.`;
      break;
    }

    try {
      const workingContents: any[] = contents.map((c) => ({
        role: c.role,
        parts: [...c.parts],
      }));

      const maxToolRounds = toolsEnabledForModel ? 2 : 0;

      for (let round = 0; round <= maxToolRounds; round++) {
        const remainingForRound = budgetDeadline - Date.now();
        if (remainingForRound < MIN_ROUND_BUDGET_MS) {
          lastError = `Tempo insuficiente para concluir ${m.name} dentro do limite operacional.`;
          break;
        }

        const allowToolsThisRound =
          toolsEnabledForModel &&
          round < maxToolRounds &&
          remainingForRound > MIN_ROUND_BUDGET_MS + 2_500;

        const attemptTimeout = Math.min(m.timeoutMs, remainingForRound);
        const response = await withPromiseTimeout(
          ai.models.generateContent({
            model: m.name,
            contents: workingContents,
            config: {
              systemInstruction,
              ...(allowToolsThisRound
                ? { tools: [{ functionDeclarations: activeDeclarations }] }
                : {}),
            },
          }),
          attemptTimeout,
          `${m.name}:round-${round}`
        );

        const functionCalls = (response as any)?.functionCalls;
        if (Array.isArray(functionCalls) && functionCalls.length > 0 && allowToolsThisRound) {
          const candidateParts = (response as any)?.candidates?.[0]?.content?.parts;
          workingContents.push({
            role: 'model',
            parts: Array.isArray(candidateParts) && candidateParts.length > 0
              ? candidateParts
              : functionCalls.map((fc: any) => ({ functionCall: fc })),
          });

          const responseParts: any[] = [];
          for (const fc of functionCalls.slice(0, 4)) {
            const toolName = String(fc?.name || '').trim();
            const toolArgs = (fc?.args && typeof fc.args === 'object') ? fc.args : {};
            let toolResult: any;
            try {
              toolResult = await executeTool(toolName, toolArgs);
              const isStructuredFailure =
                toolResult &&
                typeof toolResult === 'object' &&
                (toolResult.success === false ||
                  toolResult.available === false ||
                  (typeof toolResult.error === 'string' && toolResult.error.trim().length > 0));

              if (isStructuredFailure) {
                const reason = String(
                  toolResult.error || toolResult.message || 'Recurso temporariamente indisponível.'
                );
                if (!allFailedTools.some((f) => f.tool === toolName)) {
                  allFailedTools.push({ tool: toolName, reason });
                }
                toolResult = {
                  ...toolResult,
                  available: false,
                  instrucaoIntegridade:
                    'Ferramenta indisponível ou retornou dado incompleto. Declare explicitamente a indisponibilidade/lacuna ao usuário e NÃO invente números, conclusões ou valores.',
                };
              } else if (!allConsultedTools.includes(toolName)) {
                allConsultedTools.push(toolName);
              }
            } catch (toolErr: any) {
              const reason = toolErr?.message || String(toolErr);
              if (!allFailedTools.some((f) => f.tool === toolName)) {
                allFailedTools.push({ tool: toolName, reason });
              }
              toolResult = {
                success: false,
                available: false,
                error: reason,
                instrucaoIntegridade:
                  'A execução desta ferramenta falhou. Informe ao usuário claramente que esta consulta falhou ou está indisponível e NÃO invente dados nem feche conclusão artificial.',
              };
            }
            responseParts.push({
              functionResponse: {
                name: toolName,
                response: { result: toolResult },
              },
            });
          }

          workingContents.push({
            role: 'user',
            parts: responseParts,
          });
          continue;
        }

        const text = (response?.text || '').trim();
        if (text) {
          return {
            ok: true,
            text,
            modelUsed: m.name,
            consultedTools: allConsultedTools,
            failedTools: allFailedTools,
          };
        }
        lastError = `Resposta vazia de ${m.name}`;
        break;
      }
    } catch (err: any) {
      lastError = err?.message ? String(err.message).slice(0, 220) : String(err);
      console.warn(`[Sophira Gemini] Falha em ${m.name}:`, lastError);
    }
  }

  return {
    ok: false,
    consultedTools: allConsultedTools,
    failedTools: allFailedTools,
    errorReason: lastError,
  };
}
