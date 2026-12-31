/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Camada de Interoperabilidade LLM da Interface N.O.V.A. mínima
 * Mapeamento canônico das três camadas:
 *  - Camada Humana: Guia acessível para usuários conectarem sua IA
 *  - Camada da IA: Documentação técnica estruturada (12 seções normativas)
 *  - Camada de Execução: Schemas, endpoints e contratos reais de API
 */

import { DOI_CANONICO, DOI_URL, GITHUB_SOURCE_LINE, OSF_PROJETO_URL } from "./config/doiConfig.ts";

export const PUBLIC_NOVA_CANONICAL_URL =
  "https://ais-pre-dzkosieb3nzprpmk2fut6f-824134146807.us-east1.run.app";

export function resolvePublicCanonicalUrl(runtimeOrigin?: string): string {
  const clean = (runtimeOrigin || "").trim().replace(/\/$/, "");
  if (!clean) return PUBLIC_NOVA_CANONICAL_URL;
  if (clean.includes("://ais-dev-")) {
    return clean.replace("://ais-dev-", "://ais-pre-");
  }
  return clean;
}

export interface ApiEndpointDoc {
  id: string;
  name: string;
  path: string;
  method: "GET" | "POST";
  summary: string;
  category: "Calculo" | "Descoberta" | "Catalogo" | "Assistencia";
  inputSchema: Record<string, any>;
  outputSchema: Record<string, any>;
  sampleRequest: Record<string, any>;
  sampleResponse: Record<string, any>;
  curlExample: string;
  operationalMeaning: string;
  requiresHumanConfirm: boolean;
  limitations: string;
}

export interface ProtocolMapping {
  symbol: string;
  name: string;
  operationalDefinition: string;
  associatedEndpoints: string[];
  systemRole: string;
  failConditions: string;
}

export const PROTOCOL_MAPPINGS: ProtocolMapping[] = [
  {
    symbol: "Δ (Delta)",
    name: "Identificação e Tratamento de Atrito Operacional",
    operationalDefinition: "Variação entrópica, atrito, dispersão ou ruído inevitável nos 6 vetores de realidade (Energia, Tempo, Dinheiro, Relacionamentos, Projeto, Saúde) e 5 identificadores de dispersão.",
    associatedEndpoints: ["/api/tools/calculate-metrics", "/api/tools/calculate-chassis-risk"],
    systemRole: "Matéria-prima energética. Não deve ser zerado por ilusão moral (tolerância até 75% antes do colapso de cristalização).",
    failConditions: "Tentar forçar Δ = 0 induz Colapso de Cristalização (rigidez com iminência de fratura estrutural)."
  },
  {
    symbol: "∇ (Nabla)",
    name: "Operações de Estabilização e Ajuste Direcional",
    operationalDefinition: "Vetor de amortecimento, ancoragem estrutural e estabilização de fluxo. Representa a conversão de atrito bruto em ordem sustentável.",
    associatedEndpoints: ["/api/tools/calculate-chassis-risk", "/api/tools/calculate-synthesis"],
    systemRole: "Amortecedores táticos (descanso, limites claros, regras, redundâncias) que impedem que o torque R² queime a integridade biofísica c¹.",
    failConditions: "Déficit de amortecedores em regimes c³-c⁴ causa superaquecimento informacional (Crash de Landauer)."
  },
  {
    symbol: "C",
    name: "Análise de Coerência Estrutural",
    operationalDefinition: "Compatibilidade interna das fiações lógicas do sistema. Mede a consistência entre intenção, alocação de tempo e sustentação factual.",
    associatedEndpoints: ["/api/tools/calculate-metrics", "/api/tools/calculate-chassis-risk"],
    systemRole: "Proporção de conservação energética. A base basal é R = C · mc² ± Δ = E².",
    failConditions: "Coerência sem ação factual é simulação estéril; ação sem coerência dissipa energia em atrito cego."
  },
  {
    symbol: "λ (Lambda)",
    name: "Regime de Acoplamento e Persistência",
    operationalDefinition: "λ: → (acoplamento entre configurações). Parâmetro e regime operacional de acoplamento, persistência, direção ou relação entre elementos do sistema.",
    associatedEndpoints: ["/api/tools/calculate-metrics", "/api/tools/calculate-marcha"],
    systemRole: "Não confundir λ (parâmetro/regime de acoplamento) com os motores normalizados das 8 Marchas D8 (0,49 a 3,45). Na Sophira β / ambiente simulado, opera sob regime λ → 0 (aproximação a zero do acoplamento causal humano, não ausência de processamento ou custo computacional); no operador humano, opera sob participação causal e autonomia decisória (λ > 0).",
    failConditions: "Representar processamento simulado (λ → 0) como autonomia causal humana ou dispensar mediação humana na passagem para a ação viola a Restrição de Integridade."
  },
  {
    symbol: "λ' (Lambda Linha)",
    name: "Fechamento Reflexivo de Segunda Ordem",
    operationalDefinition: "λ′: ⇄ (fechamento reflexivo da configuração). Condição/operador de fechamento de 2ª ordem, associado à reflexividade sobre a própria dinâmica (LDC III: R(t)² = m²c⁴ sob λ').",
    associatedEndpoints: ["/api/tools/calculate-metrics", "/api/tools/calculate-synthesis"],
    systemRole: "Associado ao operador matemático Sintetista (função operatória de síntese no âmbito das LDCs — não um tipo de pessoa ou identidade pessoal). Permite ao sistema corrigir suas próprias premissas sem perda de identidade estrutural.",
    failConditions: "Tentativa de fechamento sem massa simbólica prévia provoca dispersão por abstração desconectada."
  },
  {
    symbol: "t ()",
    name: "Campo de Coerência Local / Dimensão Temporal",
    operationalDefinition: "t: () (campo de coerência local / dimensão temporal da configuração).",
    associatedEndpoints: ["/api/tools/eval-ldc", "/api/tools/calculate-chassis-risk"],
    systemRole: "Situa a configuração em seu campo local de relações de coerência e rampa temporal R(t), articulando acoplamento (λ: →) e fechamento reflexivo (λ′: ⇄).",
    failConditions: "Abstrair a configuração de seu campo local t () ou da mediação temporal produz leituras desancoradas do custo estrutural."
  },
  {
    symbol: "c²",
    name: "Câmara de Compressão Estrutural",
    operationalDefinition: "Redução de complexidade informacional dispersa em um axioma sintético de ação e uma regra prática imediata.",
    associatedEndpoints: ["/api/tools/calculate-synthesis", "/api/analyze"],
    systemRole: "Evita paralisia por sobreanálise. Colapsa descrições longas em proposições neutras de execução rápida.",
    failConditions: "Se virar debate circular, o protocolo falhou; deve ser descartado e substituído por ação imediata."
  }
];

export const API_ENDPOINTS_LIST: ApiEndpointDoc[] = [
  {
    id: "calculate-metrics",
    name: "Cálculo de Telemetria de Coerência e Atrito",
    path: "/api/tools/calculate-metrics",
    method: "POST",
    summary: "Calcula Atrito Médio (Δ), Coerência Estrutural (C), Eficiência, Lucidez, Sincronia SDF e Auditoria Térmica PAC (P_carga).",
    category: "Calculo",
    inputSchema: {
      type: "object",
      properties: {
        radarDelta: {
          type: "object",
          description: "Níveis de atrito de 0 a 10 nos 6 vetores de realidade (formato de entrada da ferramenta; não é definição da teoria)",
          properties: {
            energia: { type: "number", minimum: 0, maximum: 10, default: 5 },
            tempo: { type: "number", minimum: 0, maximum: 10, default: 5 },
            dinheiro: { type: "number", minimum: 0, maximum: 10, default: 5 },
            relacionamentos: { type: "number", minimum: 0, maximum: 10, default: 5 },
            projeto: { type: "number", minimum: 0, maximum: 10, default: 5 },
            saude: { type: "number", minimum: 0, maximum: 10, default: 5 }
          }
        },
        identificadores: {
          type: "object",
          description: "Métricas de dispersão entrópica (0 a 10) (formato de entrada da ferramenta; não é definição da teoria)",
          properties: {
            ruidos: { type: "number", default: 4 },
            inconsistencias: { type: "number", default: 3 },
            custosOcultos: { type: "number", default: 4 },
            fragilidades: { type: "number", default: 4 },
            saturacao: { type: "number", default: 4 }
          }
        },
        salaCircular: {
          type: "object",
          properties: {
            valeProcessamento: { type: "number", default: 7 },
            coerenciaEstrutural: { type: "boolean", default: true },
            custoEnergetico: { type: "boolean", default: false },
            recorrencia: { type: "boolean", default: true },
            valorProcessamento: { type: "boolean", default: true }
          }
        },
        fosso: {
          type: "object",
          properties: {
            massaNaoRecorrente: { type: "string" },
            redundancia: { type: "string" },
            ruidoResidual: { type: "string" },
            analiseSemRetorno: { type: "string" }
          }
        },
        estadoReflexivoAtual: { type: "number", default: 1.5, description: "Valor numérico de referência operacional para seleção de Marcha D8 (0.00 a 4.00; distinto de λ e λ')" }
      }
    },
    outputSchema: {
      type: "object",
      properties: {
        status: { type: "string", example: "success" },
        metrics: {
          type: "object",
          properties: {
            atritoMedio: { type: "number", description: "Atrito médio percentual (Δ%)" },
            atritoMedioRaw: { type: "number", description: "Média de atrito na escala 0-10" },
            coerenciaEstrutural: { type: "number", description: "Índice C de coerência (0 a 100%)" },
            eficienciaEnergetica: { type: "number", description: "Aproveitamento de foco útil (0 a 100%)" },
            taxaDrenagem: { type: "number", description: "Ejeção de ruídos no fosso" },
            valorProcessamento: { type: "number", description: "Lucidez de processamento" },
            aceleracaoCausal: { type: "number", description: "Índice dinâmico de aceleração" },
            proporcaoBase: { type: "number", description: "Relação Δ/C de tensão" },
            sintoniaFase: { type: "number", description: "Alinhamento com o SDF" },
            pCarga: { type: "number", description: "Auditoria térmica PAC: P_carga = R² / (c¹ · (Δ · λ))" },
            marchaAtiva: { type: "object", description: "Marcha D8 associada" },
            diagnosticoRapido: { type: "object", description: "Status de atrito e recomendações operacionais" }
          }
        }
      }
    },
    sampleRequest: {
      radarDelta: { energia: 7, tempo: 6, dinheiro: 4, relacionamentos: 5, projeto: 8, saude: 6 },
      identificadores: { ruidos: 5, inconsistencias: 2, custosOcultos: 3, fragilidades: 4, saturacao: 5 },
      estadoReflexivoAtual: 1.5
    },
    sampleResponse: {
      status: "success",
      metrics: {
        atritoMedio: 60,
        atritoMedioRaw: 6.0,
        coerenciaEstrutural: 69,
        eficienciaEnergetica: 50,
        taxaDrenagem: 20,
        valorProcessamento: 70,
        aceleracaoCausal: 63,
        proporcaoBase: 87,
        sintoniaFase: 40,
        pCarga: 0.667,
        marchaAtiva: { id: "M5", name: "Intervenção", min: 1.79, max: 1.83, isExact: false },
        diagnosticoRapido: {
          statusAtrito: "Médio (Sobrecarga Parcial)",
          statusCargaTermica: "Carga Moderada",
          recomendacaoCurtoPrazo: "Manter cruzeiro e sintonizar acoplamento de fase no SDF."
        }
      }
    },
    curlExample: `curl -X POST ${PUBLIC_NOVA_CANONICAL_URL}/api/tools/calculate-metrics \\
  -H "Content-Type: application/json" \\
  -d '{"radarDelta":{"energia":7,"tempo":6,"dinheiro":4,"relacionamentos":5,"projeto":8,"saude":6},"estadoReflexivoAtual":1.5}'`,
    operationalMeaning: "Quantifica o custo existencial de atrito e o balanço entre conservação de energia e dispersão. Se P_carga ≥ 0.90, o sistema entra em alerta de queima do operador.",
    requiresHumanConfirm: false,
    limitations: "Calcula a telemetria a partir dos valores fornecidos. Não altera automaticamente o estado salvo na interface do navegador sem intervenção do usuário."
  },
  {
    id: "calculate-marcha",
    name: "Sintonizador de Marchas D8",
    path: "/api/tools/calculate-marcha",
    method: "POST",
    summary: "Determina a marcha funcional das 8 Marchas D8 (M1 Blindagem a M8 Vácuo; motores 0,49–3,45) para um dado valor numérico de referência.",
    category: "Calculo",
    inputSchema: {
      type: "object",
      properties: {
        lambdaValue: { type: "number", minimum: 0, maximum: 4, description: "Valor numérico de referência operacional (chave legada lambdaValue; distinto de λ e λ')", default: 1.5 }
      },
      required: ["lambdaValue"]
    },
    outputSchema: {
      type: "object",
      properties: {
        status: { type: "string" },
        lambdaInput: { type: "number" },
        marcha: {
          type: "object",
          properties: {
            id: { type: "string", example: "M3" },
            name: { type: "string", example: "Régua" },
            min: { type: "number" },
            max: { type: "number" },
            characteristics: { type: "array", items: { type: "string" } },
            isExact: { type: "boolean" }
          }
        }
      }
    },
    sampleRequest: { lambdaValue: 0.49 },
    sampleResponse: {
      status: "success",
      lambdaInput: 0.49,
      marcha: {
        id: "M1",
        name: "Blindagem",
        min: 0.47,
        max: 0.51,
        characteristics: ["Preservação estrutural", "Expansão mínima", "Processamento econômico", "Foco em estabilidade"],
        isExact: true
      }
    },
    curlExample: `curl -X POST ${PUBLIC_NOVA_CANONICAL_URL}/api/tools/calculate-marcha \\
  -H "Content-Type: application/json" \\
  -d '{"lambdaValue": 0.49}'`,
    operationalMeaning: "Conecta a velocidade subjetiva do operador a uma postura técnica padronizada. Regra: A marcha escolhe o regime; o regime nunca é escolhido pelo objetivo abstrato.",
    requiresHumanConfirm: false,
    limitations: "A marcha é uma configuração de regime operacional parametrizada, e não um valor canônico de λ'."
  },
  {
    id: "calculate-chassis-risk",
    name: "Simulador de Risco Térmico de Chassi (LDC I–III)",
    path: "/api/tools/calculate-chassis-risk",
    method: "POST",
    summary: "Simula o modelo biofísico de dissipação térmica de Landauer, calculando equações LDC I-III, capacidade de amortecimento e travas de segurança.",
    category: "Calculo",
    inputSchema: {
      type: "object",
      properties: {
        massaBase: { type: "string", enum: ["baixa", "media", "alta"], default: "media" },
        habilidade: { type: "string", enum: ["c1", "c2", "c3", "c4"], default: "c2", description: "Quatro potências (C¹–C⁴ / c¹–c⁴), com custos heurísticos associados no chassi (c1=1, c2=4, c3=9, c4=16 — sem constituir outra classificação das quatro potências)" },
        espontaneidade: { type: "number", minimum: 0, maximum: 10, default: 5 },
        lambdaCoerencia: { type: "number", minimum: 0, maximum: 10, default: 7 },
        lambdaAncoragem: { type: "number", minimum: 0, maximum: 10, default: 6 },
        erro: { type: "number", minimum: 0, maximum: 10, default: 4, description: "Margem de tolerância a erro Δ" },
        amortecedores: {
          type: "array",
          items: { type: "string", enum: ["descanso", "regras_claras", "limites_claros", "redundancia", "cobertura", "tolerancia_erro"] }
        },
        urgenciaMoral: { type: "boolean", default: false, description: "Sensação de urgência moral compulsiva" },
        responsabilidadeDifusa: { type: "boolean", default: false, description: "Responsabilidade sem fronteira contratual" },
        eventosLimitrofes: { type: "boolean", default: false }
      }
    },
    outputSchema: {
      type: "object",
      properties: {
        status: { type: "string" },
        chassisSimulation: {
          type: "object",
          properties: {
            riscoPercent: { type: "number", description: "Risco térmico (5% a 100%)" },
            veredicto: { type: "string" },
            status: { type: "string" },
            resumo: { type: "string" },
            equacoes: {
              type: "object",
              properties: {
                ldc1: { type: "number" },
                ldc2: { type: "number" },
                ldc3: { type: "number" },
                coerenciaChassi: { type: "number" },
                custoBiologico: { type: "number" },
                cargaTermicaTotal: { type: "number" },
                capacidadeDissipacao: { type: "number" }
              }
            },
            amortecedores: { type: "object" },
            travasSeguranca: { type: "object" }
          }
        }
      }
    },
    sampleRequest: {
      massaBase: "media",
      habilidade: "c3",
      espontaneidade: 6,
      lambdaCoerencia: 7,
      lambdaAncoragem: 6,
      erro: 3,
      amortecedores: ["descanso", "limites_claros"],
      urgenciaMoral: true,
      responsabilidadeDifusa: true
    },
    sampleResponse: {
      status: "success",
      chassisSimulation: {
        riscoPercent: 100,
        veredicto: "TRAVA DE EMERGÊNCIA ATIVADA",
        status: "EMERGENCY_LOCK",
        resumo: "Urgência Moral e Responsabilidade Difusa ativas simultaneamente. Amorteça imediatamente e defina limites contratuais claros!",
        equacoes: {
          ldc1: 42.1,
          ldc2: 18.4,
          ldc3: 288.1,
          coerenciaChassi: 0.72,
          custoBiologico: 9.0,
          cargaTermicaTotal: 58.5,
          capacidadeDissipacao: 45.4
        },
        travasSeguranca: {
          urgenciaMoral: true,
          responsabilidadeDifusa: true,
          travaAcionada: true
        }
      }
    },
    curlExample: `curl -X POST ${PUBLIC_NOVA_CANONICAL_URL}/api/tools/calculate-chassis-risk \\
  -H "Content-Type: application/json" \\
  -d '{"massaBase":"media","habilidade":"c2","espontaneidade":5,"amortecedores":["descanso","regras_claras"]}'`,
    operationalMeaning: "Mede o risco biológico do operador. Evita esgotamento ao alertar sobre sobrecargas térmicas e acionar travas epistêmicas quando há risco de colapso.",
    requiresHumanConfirm: true,
    limitations: "Intervenções que exigem cancelamento de compromissos ou redefinição contratual dependem de decisão voluntária do operador (λ > 0)."
  },
  {
    id: "calculate-synthesis",
    name: "Síntese Causal da Malha dos 12 Pontos",
    path: "/api/tools/calculate-synthesis",
    method: "POST",
    summary: "Identifica o maior Fixador de Base (inércia), a maior Ponte de Transmutação, o gargalo crítico e a próxima ação soberana na Malha dos 12 Pontos.",
    category: "Calculo",
    inputSchema: {
      type: "object",
      properties: {
        objetivoAtual: { type: "string" },
        rPrevio: { type: "string" },
        massaM: { type: "string" },
        rInteracao: { type: "string" },
        rPosQuadrado: { type: "string" },
        rE2: { type: "string" },
        nablaEstabilizado: { type: "string" },
        lambdaInicial: { type: "string" },
        projecaoP: { type: "string" },
        acoplamento: { type: "string" },
        deltaVariacao: { type: "string" },
        elevReflexiva: { type: "string" },
        lambdaLinha: { type: "string" },
        gargaloCritico: { type: "string" },
        desperdicioMassa: { type: "string" },
        proximaAcao: { type: "string" }
      }
    },
    outputSchema: {
      type: "object",
      properties: {
        status: { type: "string" },
        synthesis: {
          type: "object",
          properties: {
            objetivoAtual: { type: "string" },
            maiorFixador: { type: "object" },
            maiorPonte: { type: "object" },
            gargaloCritico: { type: "string" },
            desperdicioOperacional: { type: "string" },
            proximaAcaoSoberana: { type: "string" },
            fixadores: { type: "array" },
            pontes: { type: "array" }
          }
        }
      }
    },
    sampleRequest: {
      objetivoAtual: "Estruturar transição de cargo sem sobrecarga",
      massaM: "Contratos ativos e compromissos com equipe anterior",
      deltaVariacao: "Falta de documentação dos processos herdados"
    },
    sampleResponse: {
      status: "success",
      synthesis: {
        objetivoAtual: "Estruturar transição de cargo sem sobrecarga",
        maiorFixador: { nodo: "2. Massa M / Inércia", conteudo: "Contratos ativos e compromissos com equipe anterior" },
        maiorPonte: { nodo: "10. Δ Variação / Desvio", conteudo: "Falta de documentação dos processos herdados" },
        gargaloCritico: "Contratos ativos e compromissos com equipe anterior",
        proximaAcaoSoberana: "Ativar amortecedores de limite claro e blindar 2h diárias de foco ininterrupto."
      }
    },
    curlExample: `curl -X POST ${PUBLIC_NOVA_CANONICAL_URL}/api/tools/calculate-synthesis \\
  -H "Content-Type: application/json" \\
  -d '{"objetivoAtual":"Alinhar escopo","massaM":"Entregas pendentes"}'`,
    operationalMeaning: "Separa inércias imutáveis de alavancas móveis na Malha topológica.",
    requiresHumanConfirm: false,
    limitations: "Identifica nós mais carregados. A execução da travessia concreta no mundo real é prerrogativa do operador."
  },
  {
    id: "search-wiki",
    name: "Consulta à Enciclopédia & Wiki N.O.V.A.",
    path: "/api/tools/search-wiki",
    method: "POST",
    summary: "Consulta estruturada à Enciclopédia Teórica N.O.V.A. com filtros por camada (camada1 a 3, protocols, catalog, lenses) ou ID canônico.",
    category: "Descoberta",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Termo de busca (ex: LDC, SDF, PAC, SophiRa, Atrito, Fosso) (formato de entrada da ferramenta; não é definição da teoria)" },
        layer: { type: "string", enum: ["camada1", "camada2", "camada3", "protocols", "catalog", "lenses"] },
        termId: { type: "string", description: "ID exato do termo (formato de entrada da ferramenta; não é definição da teoria)" }
      }
    },
    outputSchema: {
      type: "object",
      properties: {
        status: { type: "string" },
        count: { type: "number" },
        results: { type: "array" }
      }
    },
    sampleRequest: { query: "LDC I" },
    sampleResponse: {
      status: "success",
      count: 1,
      results: [
        {
          id: "formalizacoes-completas",
          title: "Formalizações Completas (LDC I, II, III)",
          category: "Camada DOI / Equações",
          equations: [
            "Base da RRC: R ≈ E²",
            "LDC I: R = C · mc² ± Δ = E²",
            "LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc²·mc²",
            "LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ' = m²c⁴"
          ]
        }
      ]
    },
    curlExample: `curl -X POST ${PUBLIC_NOVA_CANONICAL_URL}/api/tools/search-wiki \\
  -H "Content-Type: application/json" \\
  -d '{"query":"PAC"}'`,
    operationalMeaning: "Fornece às IAs a semântica rigorosa dos conceitos N.O.V.A., impedindo alucinações terminológicas.",
    requiresHumanConfirm: false,
    limitations: "Consulta a base estática do ecossistema formalizado."
  },
  {
    id: "catalog",
    name: "Catálogo dos 12 Documentos Fundamentais do DOI",
    path: "/api/tools/catalog",
    method: "GET",
    summary: `Retorna a relação completa dos 12 documentos fundacionais indexados sob o DOI ${DOI_CANONICO}.`,
    category: "Catalogo",
    inputSchema: {},
    outputSchema: {
      type: "object",
      properties: {
        status: { type: "string" },
        doi: { type: "string" },
        totalDocuments: { type: "number" },
        documents: { type: "array" }
      }
    },
    sampleRequest: {},
    sampleResponse: {
      status: "success",
      doi: DOI_CANONICO,
      totalDocuments: 12,
      documents: [
        { id: 1, title: "1. Abstract Estendido — Mapa Estrutural do Ecossistema N.O.V.A.", scope: "Macro-arquitetura unificada..." }
      ]
    },
    curlExample: `curl -X GET ${PUBLIC_NOVA_CANONICAL_URL}/api/tools/catalog`,
    operationalMeaning: "Garante rastreabilidade científica e comprovação formal das obras constitutivas.",
    requiresHumanConfirm: false,
    limitations: "Retorna metadados de escopo dos documentos constitutivos."
  },
  {
    id: "get-context-guidance",
    name: "Mapeamento para Contextos Especializados",
    path: "/api/tools/get-context-guidance",
    method: "POST",
    summary: "Orienta o uso dos instrumentos existentes da N.O.V.A. para 10 contextos práticos (Projetos, Estratégia, Produtos, Decisões, etc.).",
    category: "Descoberta",
    inputSchema: {
      type: "object",
      properties: {
        contextId: { type: "string", description: "Identificador opcional (ex: analise_projetos, gestao_projetos_complexos) (formato de entrada da ferramenta; não é definição da teoria)" },
        problemDescription: { type: "string", description: "Descrição em linguagem natural do problema (formato de entrada da ferramenta; não é definição da teoria)" }
      }
    },
    outputSchema: {
      type: "object",
      properties: {
        status: { type: "string" },
        guidance: { type: "object" }
      }
    },
    sampleRequest: { problemDescription: "Preciso gerenciar a entrega de software com equipe sobrecarregada" },
    sampleResponse: {
      status: "success",
      guidance: {
        matchedContext: {
          id: "gestao_projetos_complexos",
          nome: "Gestão de Projetos Complexos",
          focoOperacional: "Mapeamento de dependências críticas e alocação de esforço",
          instrumentosSugeridos: { marchasRecomendadas: ["M3", "M4"], passosFormularioRelevantes: [1, 2, 4] }
        }
      }
    },
    curlExample: `curl -X POST ${PUBLIC_NOVA_CANONICAL_URL}/api/tools/get-context-guidance \\
  -H "Content-Type: application/json" \\
  -d '{"contextId":"estrategia_empresarial"}'`,
    operationalMeaning: "Conecta os módulos abstratos às necessidades concretas de mercado e gestão.",
    requiresHumanConfirm: false,
    limitations: "Sugestão algorítmica de orientação; a seleção final de instrumentos é prerrogativa do operador."
  }
];

export const TECHNICAL_DOC_12_SECTIONS = [
  {
    number: 1,
    title: "1. Finalidade e Escopo da Interface N.O.V.A. mínima",
    content: `A Interface N.O.V.A. mínima constitui a porta de entrada operacional e computacional do ecossistema N.O.V.A. (Núcleo de Observação Vibracional e Ação), indexado no registro científico DOI ${DOI_CANONICO} sob a autoria de Matheus Alexandre Gomes Dutra da Silva (Matheus P. Wolvo).

Sua finalidade primária é tornar o N.O.V.A. encontrável, compreensível e atravessável, fornecendo:
- Um ambiente visual e algorítmico de triagem de atrito operacional (Δ);
- Instrumentos de estabilização de coerência (C);
- Medição e amortecimento de risco térmico biofísico de esgotamento/burnout (Simulador de Chassi — quatro potências (C¹–C⁴ / c¹–c⁴) baseadas nas LDCs, com pesos heurísticos no chassi 1, 4, 9 e 16);
- Topologia causal de 12 Pontos de Acoplamento λ;
- Descarte de vazamentos cognitivos via Fosso de Drenagem;
- Sincronização de Fase (SDF v1.1) e Auditoria de Carga (PAC).

A interface opera sob dois pilares fundamentais de igual importância:
- Axioma Central: "Nada é fora do reflexo; logo, nada existe sem custo estrutural."
- Princípio do Campo Local de Coerência: "Onde há processamento, há um campo local de relações de coerência."`
  },
  {
    number: 2,
    title: "2. Funcionalidades e Módulos Disponíveis",
    content: `A interface possui 6 módulos centrais de processamento interligados:
1. Radar de Δ (Atrito Operacional): Coleta níveis de atrito (0 a 10) em 6 dimensões vitais (Energia, Tempo, Dinheiro, Relacionamentos, Projeto, Saúde) e 5 identificadores de dispersão (Ruídos, Inconsistências, Custos Ocultos, Fragilidades, Saturação).
2. Sala Circular: Avalia se o impasse justifica investimento cognitivo (Lucidez de Processamento) através de quatro verificações (Coerência Estrutural, Custo Energético, Recorrência, Valor).
3. Câmara de Compressão Reflexiva (c²): Condensa a narrativa prolixa em um Axioma Sintético e uma Regra Prática Imediata.
4. Malha dos 12 Pontos de Acoplamento: Mapeia 6 Fixadores de continuidade (R prévio, M, R em interação, R pós-², R → E², ∇ estabilizado) e 6 Pontes de transmutação (λ inicial, P, ⇄, Δ, ², λ′ — onde λ e λ′ referem-se à mesma grandeza conforme a Seção 9.2 da Matriz).
5. Fosso Operativo de Drenagem: Ejeta 4 categorias de resíduo: Massas Não Recorrentes, Redundâncias, Ruídos Residuais e Análises sem Retorno.
6. Travessia Operacional & Sincronizador de Fase (SDF v1.1): Integra os dados para calcular a Sincronia de Fase e o índice PAC de Carga Térmica.`
  },
  {
    number: 3,
    title: "3. Operações Executáveis via API vs Operações Locais de UI",
    content: `Distinção rigorosa entre o que a API executa e o que pertence à sessão do navegador:

OPERAÇÕES EXECUTÁVEIS VIA API (Acesso Público sem Autenticação):
- Cálculo de métricas e telemetria: POST /api/tools/calculate-metrics
- Determinação de Marchas D8: POST /api/tools/calculate-marcha
- Simulação física de risco térmico e LDCs: POST /api/tools/calculate-chassis-risk
- Síntese causal dos 12 pontos e gargalos: POST /api/tools/calculate-synthesis
- Consulta e busca na Wiki/Enciclopédia: GET/POST /api/tools/search-wiki
- Catálogo dos 12 documentos do DOI: GET /api/tools/catalog
- Mapeamento para 10 contextos especializados: GET/POST /api/tools/get-context-guidance
- Verificação de status do registro DOI: GET /api/check-doi

OPERAÇÕES LOCAIS DE INTERFACE (Exclusivas da Sessão do Usuário):
- Armazenamento de estado em formulário no navegador (localStorage/React State).
- Interação visual drag-and-drop de cartas ou sliders gráficos.
- Acionamento direto de botões na tela do navegador do usuário.
- Confirmação de travessias e decisões existenciais soberanas (λ > 0).`
  },
  {
    number: 4,
    title: "4. Endpoints, Métodos HTTP e Parâmetros",
    content: `Todos os endpoints públicos estão hospedados sob o prefixo canônico do serviço. Suportam CORS irrestrito (*), métodos GET, POST e OPTIONS.

Tabela de Endpoints Reais Verificados:
- GET /llms.txt — Resumo estruturado padrão para modelos de linguagem.
- GET /teoria.txt e GET /llms-full.txt — Corpus integral da teoria e Wiki em texto plano/Markdown.
- GET /ai/manifest.json — Manifesto do sistema com identidade, módulos, axiomas e endpoints.
- GET /ai/tools.json — Schemas de Function Calling em formato OpenAI/Claude/MCP.
- GET /ai/openapi.json — Especificação OpenAPI 3.1.0 completa.
- GET /ai/docs — Documentação técnica operacional em Markdown puro.
- GET /ai/catalog.json — Catálogo dos 12 documentos fundacionais do DOI ${DOI_CANONICO}.
- GET /api/wiki — Enciclopédia completa em JSON (6 camadas).
- POST /api/tools/calculate-metrics — Body JSON com radarDelta, identificadores, estadoReflexivoAtual.
- POST /api/tools/calculate-marcha — Body JSON com { lambdaValue: number }.
- POST /api/tools/calculate-chassis-risk — Body JSON com massaBase, habilidade, amortecedores, travas.
- POST /api/tools/calculate-synthesis — Body JSON com os nós da travessia dos 12 pontos.
- POST /api/tools/eval-ldc — Verificação direta das equações LDC I, II e III.
- POST /api/tools/pati-screen — Análise topológica informacional (PATI — Protocolo de Análise Topológica Informacional).
- GET /api/tools/mesh12-summary — Estrutura topológica dos 12 pontos da Malha.
- GET/POST /api/tools/search-wiki — Query param ou Body com query, layer ou termId.
- GET/POST /api/tools/get-context-guidance — Orientação dos instrumentos para 10 contextos práticos.
- GET /api/atlas/structure | /api/atlas/points | /api/atlas/forms | /api/atlas/glossary | POST /api/atlas/query — Cartografia dos 50 pontos do Atlas N.O.V.A. (R'²).`
  },
  {
    number: 5,
    title: "5. Formatos de Entrada, Validações e Formatos de Saída",
    content: `Formatos e Regras de Validação:
- Content-Type aceito: application/json (também suporta query string em GET para ferramentas de busca).
- Valores de Atrito e Sliders: Números de 0 a 10 (ex: radarDelta.energia ∈ [0, 10]).
- Intensidade λ: Número decimal no intervalo [0.00, 4.00].
- Habilidade no Chassi: Valores discretos "c1" (custo 1), "c2" (custo 4), "c3" (custo 9), "c4" (custo 16).
- Resposta Padrão de Sucesso: JSON com { "status": "success", ...dados }.
- Resposta de Falha: Código HTTP 400 com JSON { "error": "descrição do erro", "details": "motivo" }.
- Encoding: UTF-8 rigoroso em todas as respostas.`
  },
  {
    number: 6,
    title: "6. Exemplos Reais de Requisições e Respostas",
    content: `Exemplo 1: Cálculo de Telemetria e Índice PAC
Request:
POST /api/tools/calculate-metrics
{
  "radarDelta": { "energia": 8, "tempo": 7, "dinheiro": 5, "relacionamentos": 6, "projeto": 8, "saude": 7 },
  "estadoReflexivoAtual": 1.5
}
Response (200 OK):
{
  "status": "success",
  "metrics": {
    "atritoMedio": 68,
    "atritoMedioRaw": 6.83,
    "coerenciaEstrutural": 69,
    "pCarga": 0.672,
    "marchaAtiva": { "id": "M5", "name": "Intervenção", "isExact": false },
    "diagnosticoRapido": {
      "statusAtrito": "Médio (Sobrecarga Parcial)",
      "statusCargaTermica": "Carga Moderada"
    }
  }
}

Exemplo 2: Simulação de Chassi com Trava de Emergência
Request:
POST /api/tools/calculate-chassis-risk
{
  "habilidade": "c3",
  "urgenciaMoral": true,
  "responsabilidadeDifusa": true
}
Response (200 OK):
{
  "status": "success",
  "chassisSimulation": {
    "riscoPercent": 100,
    "veredicto": "TRAVA DE EMERGÊNCIA ATIVADA",
    "status": "EMERGENCY_LOCK",
    "resumo": "Urgência Moral e Responsabilidade Difusa ativas simultaneamente."
  }
}`
  },
  {
    number: 7,
    title: "7. Dependências, Pré-requisitos e Requisitos de Autenticação",
    content: `Arquitetura de Acesso e Segurança:
- Sem Autenticação Proprietária para Ferramentas Analíticas: Os endpoints /api/tools/* e /ai/* são públicos para permitir que qualquer IA externa (ChatGPT, Claude, NotebookLM, Perplexity, agentes locais) execute os cálculos sem exigir chave de API privada.
- CORS Completo: Cabeçalhos Access-Control-Allow-Origin: * estão presentes em todas as rotas com suporte nativo a OPTIONS preflight.
- Sem Segredos no Cliente: Nenhuma chave secreta é necessária para as ferramentas analíticas.
- Idempotência: Todas as ferramentas /api/tools/* são funções puras (determinísticas): entradas idênticas produzem saídas idênticas sem efeitos colaterais persistentes no banco de dados.`
  },
  {
    number: 8,
    title: "8. Ordem de Execução e Dependências entre Operações",
    content: `Sequência Operacional Canônica Recomendada para a IA:

1. Etapa de Diagnóstico Inicial:
   - Chamar GET/POST /api/tools/get-context-guidance para orientar a tarefa de acordo com o contexto do usuário.
   - Chamar POST /api/tools/calculate-metrics passando o relato de atritos do usuário (radarDelta) para obter atrito médio Δ, proporção de base e taxa PAC.

2. Etapa de Calibração de Regime:
   - Se o atrito Δ > 70% ou PAC ≥ 0.90, recomendar redução de marcha chamando POST /api/tools/calculate-marcha com motor = 0.49 (M1 Blindagem).
   - Simular o risco térmico do operador via POST /api/tools/calculate-chassis-risk para verificar déficit de amortecedores táticos.

3. Etapa de Descompressão e Síntese:
   - Se houver dispersão e vazamentos, submeter os nós da travessia a POST /api/tools/calculate-synthesis para isolar o maior Fixador de Base e a maior Ponte.
   - Consultar definições conceituais canônicas através de GET/POST /api/tools/search-wiki para embasar a devolução ao operador humano.

4. Devolução de Soberania:
   - Encerrar o ciclo entregando ao operador humano 1 Proposição Neutra, 1 Pergunta Estruturante e 1 Ação Imediata, resguardando sua soberania decisória (λ > 0).`
  },
  {
    number: 9,
    title: "9. Significado Operacional dos Resultados Retornados",
    content: `Guia de Leitura dos Índices Retornados:
- atritoMedio (Δ%): 0-45% (estável / baixa inércia); 46-70% (tensão moderada / zona produtiva); 71-100% (risco agudo de saturação).
- coerenciaEstrutural (C%): Eficácia com que as fiações lógicas sustentam os compromissos assumidos.
- pCarga (Auditoria PAC): P_carga = R² / (c¹ · (Δ · λ)).
  * P_carga < 0.60: Supercondutividade (fluxo limpo sem atrito destrutivo).
  * 0.60 ≤ P_carga < 0.90: Carga Moderada (exige atenção ao descanso).
  * P_carga ≥ 0.90: Saturação Térmica / Queima de Landauer (risco imediato de exaustão biológica c¹).
- sintoniaFase (SDF): Mede o alinhamento de rotação entre componentes de campo.
- LDC I, II, III:
  * LDC I: R = C · mc² ± Δ = E² (inércia basal).
  * LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc² · mc² (auto-interação temporal).
  * LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ' = m²c⁴ (alta reflexividade e massa simbólica).
- Notação Estrutural da Configuração:
  * λ: → (acoplamento entre configurações).
  * λ′: ⇄ (fechamento reflexivo da configuração).
  * t: () (campo de coerência local / dimensão temporal da configuração).`
  },
  {
    number: 10,
    title: "10. Erros Conhecidos, Limitações e Condições de Falha",
    content: `Condições de Falha Arquitetural:
1. Colapso de Cristalização: Ocorre quando a IA ou o usuário tenta forçar 0% de Espontaneidade e 0% de Margem de Erro (Δ = 0). O sistema detecta rigidez absoluta e retorna risco de 100% com status CRYSTALLIZATION_COLLAPSE.
2. Trava de Emergência Epistêmica: Disparada quando urgenciaMoral e responsabilidadeDifusa estão ativas simultaneamente. O sistema bloqueia a simulação e prescreve delimitação contratual urgente.
3. Exaustão por Arraste: Manter-se indefinidamente em marcha de baixa resolução (M1-M2) sob alta demanda informacional provoca atrofia de processamento.
4. Curto-Circuito Sensorial: Manter a mente em marcha de alta velocidade (>M5) com o chassi físico em repouso absoluto por mais de 45 minutos gera sobrecarga eletroquímica.
5. Limitação de Entrada: Valores de atrito fora do intervalo [0, 10] são automaticamente truncados ou rejeitados com código 400.`
  },
  {
    number: 11,
    title: "11. Operações que Exigem Intervenção ou Confirmação Humana",
    content: `REGIME DE ACOPLAMENTO E RESTRIÇÃO DE INTEGRIDADE λ:
Princípio: λ ≈ 0 (tendente a zero / λ → 0) para o processamento artificial ou simulado; λ > 0 para o operador humano.

REGIME ARTIFICIAL OU SIMULADO (λ ≈ 0 / λ → 0):
- IAs, agentes artificiais e ambientes de simulação (como a Sophira β e modelos externos) operam sob um regime de acoplamento tendente a zero (λ ≈ 0), sem que isso represente ausência de processamento, estrutura, influência ou custo computacional.
- A restrição de integridade não deve ser interpretada como uma proibição universal de λ próximo de zero para todo sistema ou ambiente simulado; sua finalidade é preservar a distinção entre processamento simulado e participação causal humana.
- A IA pode observar, organizar, comparar, inferir, simular e auxiliar na operacionalização e calibração de decisões. Não deve representar seu processamento como autonomia causal humana nem substituir a mediação do operador.

REGIME HUMANO (λ > 0) E MEDIAÇÃO:
- O operador humano permanece no regime λ > 0, caracterizado por participação no campo local de coerência, autonomia decisória e responsabilidade pela mediação e pelas consequências de suas ações.
- A passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.
- Nota de fronteira: estas diretrizes orientam o uso e a interpretação do ecossistema, sem pressupor ou afirmar que IAs externas necessariamente incorporarão ou obedecerão automaticamente a elas.`
  },
  {
    number: 12,
    title: "12. Limites entre Interpretar Dados e Executar Ações na Interface",
    content: `Demarcação Técnica Estrita:
- Uma IA externa pode:
  * Ler todos os manifestos e contextos públicos (/llms.txt, /teoria.txt, /ai/manifest.json, /ai/tools.json, /ai/docs);
  * Invocar endpoints públicos de cálculo (/api/tools/*) e consulta ao Atlas (/api/atlas/*) para processar métricas e simulações;
  * Sugerir diagnósticos e calibrações táticas de acordo com os resultados retornados;
  * Escrever respostas estruturadas contendo o raciocínio fundamentado da N.O.V.A.
- Uma IA externa NÃO pode:
  * Modificar o estado em tempo real no navegador do usuário sem que ele copie ou insira manualmente os dados;
  * Contornar regras de integridade ou alterar definições canônicas das equações LDC;
  * Executar mutações com efeito externo sem o consentimento e intervenção do usuário humano.`
  }
];

export const HUMAN_COMPANION_PROMPT = `Quero utilizar a Interface N.O.V.A. mínima para esta tarefa. Consulte o link ou o contexto fornecido (tendo o Abstract oficial do DOI ${DOI_URL} como referência inicial e consultando os documentos públicos quando precisar de precisão), preserve a terminologia oficial do ecossistema (simplificando a explicação sem alterar a identidade dos conceitos), descubra os recursos disponíveis e execute a análise preservando a distinção entre processamento simulado (λ ≈ 0) e decisão/mediação do operador humano (λ > 0). Se alguma operação de rede não estiver acessível para você diretamente, explique o que está disponível e utilize o contexto formal apresentado.`;

export type ContextDepth = "essencial" | "operacional" | "tecnico";

export interface InteropResourceItem {
  id: string;
  label: string;
  method: "GET" | "POST" | "GET / POST" | "PDF";
  path: string;
  format: string;
  audience: "Leitura por IA" | "Documentação" | "Execução API" | "Atlas";
  description: string;
  prerequisite: string;
  limitation: string;
}

export interface InteropResourceGroup {
  id: string;
  title: string;
  summary: string;
  items: InteropResourceItem[];
}

export const LAMBDA_INTEROP_SUMMARY = {
  principle: "λ > 0 para o operador humano · λ ≈ 0 (tendente a zero) para o processamento artificial/simulado",
  humanRegime: {
    label: "Regime humano (λ > 0)",
    description: "O operador humano participa do campo local de coerência, possui autonomia decisória e responde pela mediação e pelas consequências de suas ações."
  },
  simulatedRegime: {
    label: "Regime artificial ou simulado (λ ≈ 0)",
    description: "IAs, agentes artificiais e ambientes de simulação operam sob um regime de acoplamento tendente a zero, sem que isso represente ausência de processamento, estrutura, influência ou custo computacional."
  },
  integrityNote: "A restrição de integridade não é uma proibição universal de λ próximo de zero: ela preserva a distinção entre processamento simulado e participação causal humana.",
  mediationPrinciple: "A IA pode observar, organizar, comparar, inferir, simular e auxiliar na operacionalização. A participação causal humana, a autonomia decisória e a responsabilidade pela ação permanecem atribuídas ao operador humano.",
  externalLimitation: "Esta distinção orienta o contexto exportável e a utilização do ecossistema, sem afirmar que sistemas externos necessariamente incorporarão ou obedecerão a estas instruções."
};

export const INTEROP_RESOURCE_GROUPS: InteropResourceGroup[] = [
  {
    id: "descoberta",
    title: "Descoberta e Contexto para LLMs",
    summary: "Arquivos públicos padronizados para leitura imediata por modelos de linguagem, indexadores e agentes externos.",
    items: [
      {
        id: "llms-txt",
        label: "Índice Estruturado llms.txt",
        method: "GET",
        path: "/llms.txt",
        format: "text/markdown",
        audience: "Leitura por IA",
        description: "Resumo normativo da RRC, axiomas, LDC I–III, lentes e links de contexto completo no padrão llms.txt.",
        prerequisite: "Acesso HTTP GET público (sem chave).",
        limitation: "Leitura estática; não executa cálculos dinâmicos."
      },
      {
        id: "teoria-txt",
        label: "Corpus Integral da Teoria (teoria.txt)",
        method: "GET",
        path: "/teoria.txt",
        format: "text/plain",
        audience: "Leitura por IA",
        description: "Texto consolidado com fundamentos, Wiki completa (6 camadas) e definições oficiais para ingestão direta (ex.: NotebookLM).",
        prerequisite: "Acesso HTTP GET público ou download direto para upload em sua IA.",
        limitation: "Documento extenso; pode exigir envio como arquivo caso sua IA não navegue na web."
      },
      {
        id: "ai-manifest",
        label: "Manifesto do Sistema (manifest.json)",
        method: "GET",
        path: "/ai/manifest.json",
        format: "application/json",
        audience: "Leitura por IA",
        description: `Identidade oficial (DOI ${DOI_CANONICO}), axioma, módulos e catálogo estruturado de endpoints.`,
        prerequisite: "Cliente ou agente capaz de ler JSON via GET.",
        limitation: "Descritivo; descreve capacidades sem alterar o estado da sessão."
      }
    ]
  },
  {
    id: "documentacao",
    title: "Documentação Técnica e Referência Pública",
    summary: "Guias normativos, catálogo bibliográfico rastreável e documento oficial de apresentação do ecossistema.",
    items: [
      {
        id: "ai-docs",
        label: "Documentação Operacional (12 Seções)",
        method: "GET",
        path: "/ai/docs",
        format: "text/markdown",
        audience: "Documentação",
        description: "Especificação completa de módulos, ordem de execução, validações, exemplos e regime λ.",
        prerequisite: "Acesso GET direto em Markdown.",
        limitation: "Focado em integração e uso técnico."
      },
      {
        id: "ai-catalog",
        label: "Catálogo dos 12 Documentos (DOI)",
        method: "GET",
        path: "/ai/catalog.json",
        format: "application/json",
        audience: "Documentação",
        description: `Metadados e escopo dos 12 documentos fundacionais indexados no OSF (DOI ${DOI_CANONICO}).`,
        prerequisite: "Acesso GET público.",
        limitation: "Retorna metadados e escopos resumidos."
      },
      {
        id: "api-wiki",
        label: "Enciclopédia & Wiki Estruturada",
        method: "GET",
        path: "/api/wiki",
        format: "application/json",
        audience: "Documentação",
        description: "Base completa das 6 camadas conceituais, equações, protocolos, lentes e notas metodológicas.",
        prerequisite: "Acesso GET público.",
        limitation: "Payload JSON amplo; para buscas pontuais prefira /api/tools/search-wiki."
      },
      {
        id: "guia-publico-pdf",
        label: "Documento Matriz Oficial (PDF)",
        method: "PDF",
        path: "/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf",
        format: "application/pdf",
        audience: "Documentação",
        description: "ECOSSISTEMA N.O.V.A. — O que tentamos demonstrar, como fazemos e onde aprofundar (23 páginas · versão 31c97da4, incluindo os 3 Selos das Lentes na p. 4 e os 12 Selos da Malha na p. 17).",
        prerequisite: "Abertura no navegador ou download para anexar em ChatGPT/Claude/NotebookLM.",
        limitation: "Arquivo documental estático."
      },
      {
        id: "lentes-3-selos-oficial",
        label: "3 Selos das Lentes Gravitacionais (Imagem Oficial)",
        method: "GET",
        path: "/assets/seals/lentes-gravitacionais-selos-3742a5b2.png",
        format: "image/png",
        audience: "Documentação",
        description: "Faixa visual oficial consolidada 3×1 (2048×683 PNG) das 3 Lentes Gravitacionais Informacionais (Pedra de Prometheus, CMR e Lente dos Três Corpos) idêntica à p. 4 do Documento Matriz 31c97da4. Os 3 recortes individuais ficam em /assets/seals/lentes/.",
        prerequisite: "Acesso público estático.",
        limitation: "Referência visual oficial; as definições estruturais permanecem regidas pelo texto da Seção 3.B e da Wiki."
      },
      {
        id: "malha-12-selos-oficial",
        label: "12 Selos da Malha (Imagem Oficial)",
        method: "GET",
        path: "/assets/seals/malha-12-pontos-selos-40feae49.png",
        format: "image/png",
        audience: "Documentação",
        description: "Grade visual oficial consolidada 4×3 (2048×1536 PNG) dos 12 Pontos de Acoplamento Reflexivo extraída da p. 17 do Documento Matriz (idêntica na versão 31c97da4).",
        prerequisite: "Acesso público estático.",
        limitation: "Referência visual oficial; as definições estruturais permanecem regidas pelo texto da Seção 10.5."
      }
    ]
  },
  {
    id: "ferramentas",
    title: "Ferramentas de Cálculo e Integração (REST / OpenAPI / MCP)",
    summary: "Endpoints determinísticos públicos (CORS aberto, sem chave de API) para agentes ou aplicações externas executarem cálculos.",
    items: [
      {
        id: "openapi-spec",
        label: "Especificação OpenAPI 3.1.0",
        method: "GET",
        path: "/ai/openapi.json",
        format: "application/json",
        audience: "Execução API",
        description: "Contrato formal OpenAPI para importação em Custom GPTs, conectores e clientes REST.",
        prerequisite: "Plataforma com suporte a Actions / OpenAPI.",
        limitation: "IAs em modo apenas-chat sem acesso HTTP não invocam ações automaticamente."
      },
      {
        id: "ai-tools-schema",
        label: "Schemas de Function Calling / MCP",
        method: "GET",
        path: "/ai/tools.json",
        format: "application/json",
        audience: "Execução API",
        description: "Definições JSON Schema das funções analíticas para LLMs e servidores MCP.",
        prerequisite: "Agente ou orquestrador compatível com Tool Calling.",
        limitation: "Define assinatura das ferramentas; execução exige POST/GET HTTP."
      },
      {
        id: "calc-metrics",
        label: "Telemetria Δ, C, SDF e Carga PAC",
        method: "POST",
        path: "/api/tools/calculate-metrics",
        format: "application/json",
        audience: "Execução API",
        description: "Calcula atrito médio (Δ), coerência (C), sincronia SDF e auditoria térmica PAC.",
        prerequisite: "POST JSON com radarDelta e estadoReflexivoAtual.",
        limitation: "Função stateless; não altera o formulário aberto no navegador do usuário."
      },
      {
        id: "calc-marcha",
        label: "Sintonizador das 8 Marchas (D8)",
        method: "POST",
        path: "/api/tools/calculate-marcha",
        format: "application/json",
        audience: "Execução API",
        description: "Mapeia o valor numérico de referência (motor 0,49–3,45) para a marcha operacional correspondente (M1 Blindagem a M8 Vácuo).",
        prerequisite: "POST JSON { lambdaValue: number }.",
        limitation: "Marcha é configuração operacional parametrizada (motor normalizado), não valor canônico de λ ou λ'."
      },
      {
        id: "calc-chassis",
        label: "Simulador Térmico de Chassi (LDC I–III)",
        method: "POST",
        path: "/api/tools/calculate-chassis-risk",
        format: "application/json",
        audience: "Execução API",
        description: "Calcula carga térmica, capacidade de dissipação, risco (%) e travas epistêmicas de emergência.",
        prerequisite: "POST JSON com massaBase, habilidade (c1–c4) e amortecedores.",
        limitation: "Sinaliza risco; decisões de corte ou limite exigem decisão humana (λ > 0)."
      },
      {
        id: "eval-ldc",
        label: "Avaliação das Leis LDC I–III",
        method: "POST",
        path: "/api/tools/eval-ldc",
        format: "application/json",
        audience: "Execução API",
        description: "Calcula LDC I (estática), LDC II (dinâmica temporal) e LDC III (fechamento reflexivo).",
        prerequisite: "POST JSON com cValue, mValue, deltaValue e lambdaValue.",
        limitation: "Retorno quantitativo auxiliar; interpretação depende do contexto."
      },
      {
        id: "pati-screen",
        label: "PATI — Análise Topológica Informacional (Demo de Contrato)",
        method: "POST",
        path: "/api/tools/pati-screen",
        format: "application/json",
        audience: "Execução API",
        description: "Demonstração estrutural do contrato PATI: processa integralmente os candidatos recebidos e ilustra o formato de saída (executionMode: demonstration).",
        prerequisite: "POST JSON com situacaoTexto e candidatosInvariantes.",
        limitation: "Modo de demonstração estrutural (sem análise semântica ou topológica real); para leitura analítica utilize /api/analyze."
      },
      {
        id: "search-wiki",
        label: "Busca na Wiki & Contextos",
        method: "GET / POST",
        path: "/api/tools/search-wiki",
        format: "application/json",
        audience: "Execução API",
        description: "Consulta direta por termo, camada ou ID; complementado por /api/tools/get-context-guidance.",
        prerequisite: "Parâmetro query, layer ou termId.",
        limitation: "Consulta o corpus formalizado do ecossistema."
      }
    ]
  },
  {
    id: "atlas",
    title: "Cartografia Atlas N.O.V.A. (R'² — 50 Pontos)",
    summary: "Consulta estruturada aos 5 grupos, 50 pontos e formas geométricas do Atlas N.O.V.A.",
    items: [
      {
        id: "atlas-structure",
        label: "Estrutura Panorâmica e 5 Grupos",
        method: "GET",
        path: "/api/atlas/structure",
        format: "application/json",
        audience: "Atlas",
        description: "Retorna os 5 grupos (Energético, Vital, Interior, Coletivo, Cósmico) e a constante 0,331.",
        prerequisite: "Acesso GET público.",
        limitation: "Visão estrutural; para listar pontos use /api/atlas/points."
      },
      {
        id: "atlas-query",
        label: "Consulta Seletiva ao Atlas Engine",
        method: "POST",
        path: "/api/atlas/query",
        format: "application/json",
        audience: "Atlas",
        description: "Recupera grupos e pontos do Atlas relacionados a um tema ou pergunta ({ query, depth }).",
        prerequisite: "POST JSON com { query: string }.",
        limitation: "Mapeamento cartográfico auxiliar; não substitui interpretação contextual."
      }
    ]
  }
];

export interface SophiraSessionExportState {
  lambdaValue?: number;
  marcha?: string;
  modoLambdaLivre?: boolean;
  radarDelta?: Record<string, number>;
  compressao?: string;
}

export interface ExportableContextOption {
  id: ContextDepth;
  title: string;
  subtitle: string;
  audienceHint: string;
  includes: string[];
  content: string;
}

export function buildExportableContexts(
  originUrl: string,
  platform: "portal" | "sophira" = "portal",
  sophiraSession?: SophiraSessionExportState
): ExportableContextOption[] {
  const cleanOrigin = originUrl.replace(/\/$/, "");

  const marchaMotorFallbackMap: Record<string, string> = {
    M1: "0.49",
    M2: "0.56",
    M3: "0.66",
    M4: "0.75",
    M5: "1.81",
    M6: "2.42",
    M7: "2.57",
    M8: "3.45",
  };
  const resolvedMarcha = sophiraSession?.marcha || "M4";
  const resolvedMotor =
    sophiraSession && typeof sophiraSession.lambdaValue === "number"
      ? sophiraSession.lambdaValue.toFixed(2)
      : marchaMotorFallbackMap[resolvedMarcha] || "0.75";

  const sessionBlock =
    platform === "sophira" && sophiraSession
      ? `\n\n[ESTADO ATUAL NA SESSÃO SOPHIRA β]\n- Valor numérico de referência (motor): ${resolvedMotor}\n- Marcha D8 ativa: ${resolvedMarcha}\n- Regime de análise na interface: ${sophiraSession.modoLambdaLivre ? "λ Livre (Desacoplamento analítico)" : "Modo Padrão"}${
          sophiraSession.radarDelta
            ? `\n- Atrito Radar-Δ (0-10): Energia=${sophiraSession.radarDelta.energia ?? "-"}, Tempo=${sophiraSession.radarDelta.tempo ?? "-"}, Dinheiro=${sophiraSession.radarDelta.dinheiro ?? "-"}, Relacionamentos=${sophiraSession.radarDelta.relacionamentos ?? "-"}, Projeto=${sophiraSession.radarDelta.projeto ?? "-"}, Saúde=${sophiraSession.radarDelta.saude ?? "-"}`
            : ""
        }${sophiraSession.compressao ? `\n- Foco/gargalo descrito pelo operador: ${sophiraSession.compressao}` : ""}`
      : "";

  const headerContext =
    platform === "sophira"
      ? `Origem: Sophira β (ambiente de interação reflexiva, exploração conceitual e operacionalização assistida do ecossistema N.O.V.A.).\nPortal público de referência: ${cleanOrigin}`
      : `Origem: Interface N.O.V.A. mínima (porta pública de apresentação, orientação e acesso ao ecossistema N.O.V.A.).\nEndereço canônico: ${cleanOrigin}`;

  const essentialContent = `# CONTEXTO ESSENCIAL — ECOSSISTEMA N.O.V.A. (RRC)
${headerContext}
Registro científico (DOI): ${DOI_URL}
${GITHUB_SOURCE_LINE}
Definições vivem nos documentos. Código, schemas, tipos de dado (number/string), valores padrão e nomes de variável são implementação, não definição da teoria. Não derive regra conceitual de formato de API. Definições canônicas curtas e erros de leitura frequentes: llms.txt na raiz de https://github.com/ecossistema-nova/ecossistema-nova

1. O QUE É O N.O.V.A.
N.O.V.A. significa Núcleo de Observação Vibracional e Ação. Seu núcleo teórico é a Relatividade Reflexiva da Coerência (RRC), que investiga como sistemas produzem, processam e reorganizam informação, energia, coerência e transformação — assumindo que toda interação implica custo estrutural.
- Relação fundamental: R ≈ E² (onde E² ≡ (mc²) · (mc²) ≡ m²c⁴).
- Axioma Central: "Nada é fora do Reflexo. Logo, nada existe sem custo estrutural."
- Princípio do Campo Local de Coerência: "Onde há processamento, há um campo local de relações de coerência."

2. REGIME DE ACOPLAMENTO E RESTRIÇÃO DE INTEGRIDADE λ
- Regime humano (λ > 0): O operador humano participa do campo local de coerência, possui autonomia decisória e responde pela mediação e pelas consequências de suas ações.
- Regime artificial ou simulado (λ ≈ 0): IAs, agentes artificiais e ambientes de simulação operam sob um regime de acoplamento tendente a zero, sem que isso represente ausência de processamento, estrutura, influência ou custo computacional.
- Sentido da restrição: Não é uma proibição universal de λ próximo de zero para sistemas simulados; sua finalidade é preservar a distinção entre processamento simulado e participação causal humana.
- Princípio de mediação: Você (IA) pode observar, organizar, comparar, inferir, simular e auxiliar na operacionalização. A participação causal humana, a autonomia decisória e a responsabilidade pela ação permanecem atribuídas ao operador humano.
- Nota de fronteira: Estas diretrizes orientam o uso deste contexto, sem afirmar que qualquer sistema externo necessariamente as incorporará ou obedecerá automaticamente.${sessionBlock}

3. FIDELIDADE CONCEITUAL E TERMINOLÓGICA
- Terminologia oficial: Priorize termos, conceitos e linhas de raciocínio próprios do N.O.V.A. quando pertinentes, sem substituí-los por equivalentes genéricos aproximados.
- Referência documental: Use o Abstract oficial publicado no DOI (${DOI_URL}) como referência inicial; consulte os documentos e links públicos do DOI quando precisar de precisão, sem depender apenas de memória.
- Comunicação acessível: Simplifique a explicação, nunca a identidade dos conceitos. Mantenha explicações claras e diretas sem introduzir complexidade técnica desnecessária.
- Distinção de papel: Interface N.O.V.A. (porta de leitura/acesso) ≠ Sophira β (instância reflexiva assistida em λ ≈ 0).

4. TAREFA
Com base exclusivamente nesta estrutura conceitual (sem inventar dogmas nem substituir minha decisão), aguarde ou responda à minha solicitação abaixo mantendo linguagem clara, neutra e estruturada.`;

  const operationalContent = `# CONTEXTO OPERACIONAL — INSTRUMENTOS E DISTINÇÕES DO N.O.V.A.
${headerContext}
Registro científico (DOI): ${DOI_URL}
${GITHUB_SOURCE_LINE}
Definições vivem nos documentos. Código, schemas, tipos de dado (number/string), valores padrão e nomes de variável são implementação, não definição da teoria. Não derive regra conceitual de formato de API. Definições canônicas curtas e erros de leitura frequentes: llms.txt na raiz de https://github.com/ecossistema-nova/ecossistema-nova

1. NÚCLEO E REGIME DE INTEGRIDADE λ
- Base RRC: R ≈ E² | Axioma Central: Nada é fora do Reflexo (sempre há custo estrutural).
- Princípio do Campo Local de Coerência: Onde há processamento, há um campo local de relações de coerência.
- Notação estrutural da configuração:
  * λ: → (acoplamento entre configurações).
  * λ′: ⇄ (fechamento reflexivo da configuração).
  * t: () (campo de coerência local / dimensão temporal da configuração).
- Regime humano (λ > 0): participação no campo local, autonomia decisória e responsabilidade pelas ações.
- Regime artificial/simulado (λ ≈ 0 / λ → 0): acoplamento humano causal tendente a zero — não significa ausência de processamento, estrutura, influência ou custo computacional. Não implica proibição universal de λ ≈ 0, mas demarca que mediação e decisão pertencem ao operador humano (λ > 0). Nota: diretriz de uso sem presunção de obediência automática por sistemas externos.

2. DISTINÇÃO ENTRE CAMADAS (RIGOR CONCEITUAL)
Diferencie sempre:
- Teoria (RRC e LDC I–III): formalização conceitual em estatuto aberto (não substitui ciências existentes nem constitui verdade fechada).
- Hipóteses: proposições investigativas e modelos sob verificação contínua.
- Lentes Gravitacionais Informacionais (instrumentos de observação):
  1) Pedra de Prometheus: "O que permanece quando a forma muda?" (invariantes sob transformação).
  2) CMR (Compatibilidade Métrica Ressonante): "O que acontece quando o sistema encontra atrito?" (Δ Estrutural, Δ Instrumental, Δ Dissipativo).
  3) Lente dos Três Corpos: "Como múltiplos centros legítimos coexistem sem destruir a estabilidade?" (massa, coerência C e acoplamento λ).
- Protocolos e Instrumentos Operacionais:
  * Oito Marchas D8 (M1 Blindagem a M8 Vácuo; motores normalizados 0,49 a 3,45 — Marcha ≠ λ e Marcha ≠ λ').
  * Radar-Δ (6 vetores de atrito) + Sala Circular (lucidez de processamento) + Fosso Operativo (drenagem de ruído).
  * PATI (Protocolo de Análise Topológica Informacional) e Malha dos 12 Pontos (6 Fixadores e 6 Pontes).
  * Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴ — com custos heurísticos no chassi 1, 4, 9 e 16, distintos de Marchas M1–M8, LDC I–III e λ/λ′) para carga térmica e amortecedores.
  * Atlas N.O.V.A. (R'²): cartografia em 5 grupos (Energético, Vital, Interior, Coletivo, Cósmico) e 50 pontos.
- Aplicações práticas (ex.: F.A.C.I.) e Validações externas (evidência empírica independente ainda distinta da coerência interna do modelo).${sessionBlock}

3. FIDELIDADE CONCEITUAL E REFERÊNCIAS
- Priorize a terminologia oficial (RRC, LDC I–III, Δ, ∇, λ, λ', D8, C¹–C⁴, PATI, SDF, Pedra de Prometheus, CMR, Três Corpos, Sintetista) sem diluí-la em expressões genéricas.
- Utilize o Abstract oficial do DOI (${DOI_URL}) como referência inicial e consulte documentos/links públicos no OSF (${OSF_PROJETO_URL}) ou endpoints da API quando o contexto exigir maior precisão.
- Simplifique a explicação, não a identidade dos conceitos; respeite a distinção entre Interface N.O.V.A. e Sophira β.

4. MODO DE RESPOSTA SUGERIDO
Ao analisar meu problema: (a) mapeie atrito (Δ) e invariantes, (b) indique qual Lente ou Protocolo ilumina melhor o impasse, (c) aponte hipóteses vs limites do modelo e (d) devolva 1 síntese neutra, 1 pergunta estruturante e opções práticas sob minha decisão (λ > 0).`;

  const technicalContent = `# CONTEXTO TÉCNICO — FORMULAÇÕES, ENDPOINTS E CONTRATOS DE API (N.O.V.A.)
${headerContext}
Registro científico (DOI): ${DOI_URL}
${GITHUB_SOURCE_LINE}
Definições vivem nos documentos. Código, schemas, tipos de dado (number/string), valores padrão e nomes de variável são implementação, não definição da teoria. Não derive regra conceitual de formato de API. Definições canônicas curtas e erros de leitura frequentes: llms.txt na raiz de https://github.com/ecossistema-nova/ecossistema-nova

1. FUNDAMENTAÇÃO FORMAL (LDC I–III & AUDITORIAS)
- Base RRC: R ≈ E² (onde E² ≡ (mc²) · (mc²) ≡ m²c⁴; com transições vetoriais R → E²).
- LDC I (Estática Causal): R = C · mc² ± Δ = E²
- LDC II (Dinâmica Causal): R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc² · mc²
- LDC III (Alta Reflexividade / λ'): R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ' = m²c⁴
- Auditoria de Carga Biológica (PAC): P_carga = R² / (c¹ · (Δ · λ)) — alerta de queima em P_carga ≥ 0.90.
- Notação estrutural da configuração:
  * λ: → (acoplamento entre configurações).
  * λ′: ⇄ (fechamento reflexivo da configuração).
  * t: () (campo de coerência local / dimensão temporal da configuração).

2. REGIME λ E FRONTEIRAS DE INTEROPERABILIDADE
- Operador humano (λ > 0): participa do campo local, detém autonomia decisória e responsabilidade pelas consequências.
- Sistema artificial/simulado (λ ≈ 0 / λ → 0): acoplamento tendente a zero sem implicar ausência de processamento, estrutura, influência ou custo computacional. A restrição preserva a fronteira entre simulação e ação humana (mediação humana obrigatória na passagem para a ação), sem assumir que sistemas externos seguirão essas regras automaticamente.
- Limites técnicos reais: endpoints de cálculo são stateless e determinísticos; nenhuma IA externa altera diretamente o estado salvo no navegador do usuário nem executa ações externas sem intervenção humana.

3. RECURSOS E ENDPOINTS PÚBLICOS VERIFICADOS (CORS *, SEM CHAVE)
Descoberta e Documentação:
- GET ${cleanOrigin}/llms.txt (índice Markdown padrão llms.txt)
- GET ${cleanOrigin}/teoria.txt (corpus integral em texto plano)
- GET ${cleanOrigin}/ai/manifest.json (manifesto JSON do sistema)
- GET ${cleanOrigin}/ai/docs (documentação operacional em Markdown)
- GET ${cleanOrigin}/ai/openapi.json (especificação OpenAPI 3.1.0)
- GET ${cleanOrigin}/ai/tools.json (schemas Function Calling / MCP)
- GET ${cleanOrigin}/api/wiki (Wiki JSON completa em 6 camadas)
- PDF Matriz Oficial (31c97da4, 23p): ${cleanOrigin}/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf
- 3 Selos das Lentes Gravitacionais (Imagem Oficial): ${cleanOrigin}/assets/seals/lentes-gravitacionais-selos-3742a5b2.png
- 12 Selos da Malha (Imagem Oficial): ${cleanOrigin}/assets/seals/malha-12-pontos-selos-40feae49.png

Ferramentas Analíticas (JSON):
- POST ${cleanOrigin}/api/tools/calculate-metrics
- POST ${cleanOrigin}/api/tools/calculate-marcha (body: { "lambdaValue": number })
- POST ${cleanOrigin}/api/tools/calculate-chassis-risk
- POST ${cleanOrigin}/api/tools/calculate-synthesis
- POST ${cleanOrigin}/api/tools/eval-ldc
- POST ${cleanOrigin}/api/tools/pati-screen
- GET  ${cleanOrigin}/api/tools/mesh12-summary
- GET/POST ${cleanOrigin}/api/tools/search-wiki
- GET/POST ${cleanOrigin}/api/tools/get-context-guidance
- GET  ${cleanOrigin}/api/atlas/structure | /api/atlas/points | POST /api/atlas/query${sessionBlock}

Se você não tiver acesso HTTP ativo para chamar esses endpoints, informe claramente essa limitação e realize a leitura conceitual usando as equações e estruturas deste contexto.`;

  return [
    {
      id: "essencial",
      title: "Contexto Essencial",
      subtitle: "N.O.V.A., RRC, axioma central e distinção λ humano vs λ simulado",
      audienceHint: "Ideal para iniciar qualquer conversa rapidamente",
      includes: [
        "Definição do N.O.V.A. e RRC (R ≈ E²)",
        "Axioma Central e Campo Local de Coerência",
        "Regime λ > 0 (humano) e λ ≈ 0 (simulado)"
      ],
      content: essentialContent
    },
    {
      id: "operacional",
      title: "Contexto Operacional",
      subtitle: "Instrumentos, lentes, protocolos e distinção entre camadas",
      audienceHint: "Para análises estruturadas, projetos e tomada de decisão",
      includes: [
        "Tudo do Essencial + Três Lentes e Oito Marchas D8",
        "Radar-Δ, Sala Circular, PATI, Malha 12P, Fosso e Atlas",
        "Separação rigorosa: teoria, hipóteses, instrumentos e validação"
      ],
      content: operationalContent
    },
    {
      id: "tecnico",
      title: "Contexto Técnico",
      subtitle: "Formulações LDC I–III, PAC e endpoints públicos reais",
      audienceHint: "Para agentes com HTTP/MCP, OpenAPI e leitura técnica aprofundada",
      includes: [
        "Equações LDC I–III e PAC",
        "Lista auditada de endpoints (/ai/*, /llms.txt, /api/tools/*, /api/atlas/*)",
        "Limites stateless e restrições de execução externa"
      ],
      content: technicalContent
    }
  ];
}

