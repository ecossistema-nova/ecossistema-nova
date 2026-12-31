import express from 'express';
import { CARTAS_MARCHAS, ABSTRACAO_LAMBDA_LINHA } from '../data/marchas';
import { 
  AXIOMA_CENTRAL, PRINCIPIO_CAMPO_LOCAL_COERENCIA, PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO, CITACAO_OFICIAL, DOI_LINK, LDC_DEFINICOES, 
  LENTES_GRAVITACIONAIS_INFO, LICENCAS_OFICIAIS_TEXTO, LICENCAS_OFICIAIS_LISTA, PROTOCOLO_PATI_DATA, PONTOS_ACOPLAMENTO_DATA, MALHA_12_PONTOS_CATALOG_META,
  ABSTRACT_OFICIAL, NOTA_CONTINUIDADE_LDC, WIKI_OPERADORES, WIKI_MECANICAS_E_INSTRUMENTOS
} from '../data/novaTheoryData';
import { generateFullMarkdownCorpus } from '../data/corpusGenerator';
import {
  buildExportableContext,
  buildSuggestedPrompt,
  CONCEPTUAL_TERMINOLOGICAL_FIDELITY_DIRECTIVE,
  COUPLING_INTEGRITY_PRINCIPLE,
  EXTERNAL_VS_INTEGRATED_COHERENCE,
  GUIA_PUBLICO_PDF_PATH,
  PLATFORM_INTEROP_ROLES
} from '../data/aiInteropContexts';
import { SOPHIRA_BRAND_ASSETS } from '../data/novaStructures';

/**
 * AI Discovery & Interoperability Manifest Definition
 */
export function getAiDiscoveryManifest(hostUrl: string = 'https://ecossistema-n-o-v-a.ai.studio') {
  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    manifestVersion: "1.0.0",
    specificationStandard: "Ecossistema-NOVA-AI-Interoperability-v1",
    application: {
      id: "agente-sophira-beta",
      name: "Agente Sophira (Sophira β) - Ecossistema N.O.V.A.",
      alternateNames: ["Agente Sophira", "Agente SophiRa Beta", "Sophira Beta", "Sophira β", "Ecossistema N.O.V.A."],
      tagline: "Processador Causal Reflexivo e Camada Epistêmica Operacional",
      version: "2.5.0-beta",
      author: "Matheus P. Wolvo (Matheus A. G. D. Silva)",
      officialCitation: CITACAO_OFICIAL,
      doi: DOI_LINK,
      baseUrl: hostUrl,
      canonicalUrl: "https://ecossistema-n-o-v-a.ai.studio",
      canonicalStatusNote: "URL oficial pública mantida em ecossistema-n-o-v-a.ai.studio; indexada também pelos termos de busca 'Agente Sophira' e 'Sophira Beta'.",
      legacyUrl: "https://ecossistema-n-o-v-a.ai.studio",
      supportedUrls: [
        "https://ecossistema-n-o-v-a.ai.studio"
      ],
      license: LICENCAS_OFICIAIS_TEXTO,
      licensesByDocument: LICENCAS_OFICIAIS_LISTA,
      ecosystemPlace: EXTERNAL_VS_INTEGRATED_COHERENCE.lugarDeclarado,
      versionCoherence: EXTERNAL_VS_INTEGRATED_COHERENCE,
      conceptualFidelityDirective: CONCEPTUAL_TERMINOLOGICAL_FIDELITY_DIRECTIVE,
      description: "Agente Sophira — agente de navegação, explicação e calibração do Ecossistema N.O.V.A. (N.O.V.A. · AGENTE ASSISTIDO / SOPHIRA · CIRCULAÇÃO). Fundamentado na Relatividade Reflexiva da Coerência (RRC) de base R ≈ E² = m²c⁴. Integra a Sophira β (processamento simulado sob regime λ → 0; operador humano em λ > 0), a CAC — Calculadora de Alta-Reflexividade Causal, o Protocolo PATI (0 a 12), a Malha dos 12 Pontos de Acoplamento e o Serviço Operacional F.A.C.I. (Faça Algo Com Isso)."
    },
    brandAssets: {
      logo: `${hostUrl}${SOPHIRA_BRAND_ASSETS.logo}`,
      rrcSignature: `${hostUrl}${SOPHIRA_BRAND_ASSETS.rrcSignature}`,
      novaEmblem: `${hostUrl}${SOPHIRA_BRAND_ASSETS.novaEmblem}`,
      novaInstitutional: `${hostUrl}${SOPHIRA_BRAND_ASSETS.novaInstitutional}`,
      structuresBanner: `${hostUrl}${SOPHIRA_BRAND_ASSETS.structuresBanner}`,
      lentes3SealsSheet: `${hostUrl}${SOPHIRA_BRAND_ASSETS.lentes3SealsSheet}`,
      lentesSeals: {
        prometheus: `${hostUrl}/assets/selos-lentes/prometheus.png`,
        cmr: `${hostUrl}/assets/selos-lentes/cmr.png`,
        tres_corpos: `${hostUrl}/assets/selos-lentes/tres_corpos.png`,
      },
      malha12SealsSheet: `${hostUrl}${SOPHIRA_BRAND_ASSETS.malha12SealsSheet}`,
      structureSeals: {
        radar_delta: `${hostUrl}/assets/selos/radar_delta.png`,
        sala_circular: `${hostUrl}/assets/selos/sala_circular.png`,
        camara_compressao: `${hostUrl}/assets/selos/camara_compressao.png`,
        malha_12_pontos: `${hostUrl}/assets/selos/malha_12_pontos.png`,
        fosso: `${hostUrl}/assets/selos/fosso.png`,
      },
      malha12Seals: Object.fromEntries(
        PONTOS_ACOPLAMENTO_DATA.map((p) => [
          p.point_id || String(p.id),
          p.seloRef?.individualSealPath ? `${hostUrl}${p.seloRef.individualSealPath}` : null,
        ])
      ),
    },
    canonicalSources: {
      versaoMatriz: MALHA_12_PONTOS_CATALOG_META.versaoMatriz,
      matrizPdfUrl: `${hostUrl}${MALHA_12_PONTOS_CATALOG_META.matrizPdfPath}`,
      matrizPaginas: MALHA_12_PONTOS_CATALOG_META.matrizPaginas,
      fontesOficiais: MALHA_12_PONTOS_CATALOG_META.fontesOficiais,
    },
    twelvePointsCatalog: {
      schemaVersion: MALHA_12_PONTOS_CATALOG_META.schemaVersion,
      estruturaId: MALHA_12_PONTOS_CATALOG_META.estruturaId,
      matrizSecao: MALHA_12_PONTOS_CATALOG_META.matrizSecao,
      familySealPath: `${hostUrl}${MALHA_12_PONTOS_CATALOG_META.familySealPath}`,
      familySheetPath: `${hostUrl}${MALHA_12_PONTOS_CATALOG_META.familySheetPath}`,
      individualSealsStatus: MALHA_12_PONTOS_CATALOG_META.individualSealsStatus,
      individualSealsCountAvailable: MALHA_12_PONTOS_CATALOG_META.individualSealsCountAvailable,
      versaoVisual: MALHA_12_PONTOS_CATALOG_META.versaoVisual,
      identidadeLambda: MALHA_12_PONTOS_CATALOG_META.identidadeLambda,
      endpoint: `${hostUrl}/api/public/12-pontos`,
    },
    axiomsAndFoundations: {
      centralAxiom: AXIOMA_CENTRAL,
      localCoherenceFieldPrinciple: PRINCIPIO_CAMPO_LOCAL_COERENCIA,
      coreEquation: "R ≈ E² = m²c⁴ (base do ecossistema, admitindo momentos dinâmicos R → E²)",
      fundamentalPrinciples: [
        "Princípio do Campo Local de Coerência: Onde há processamento, há um campo local de relações de coerência.",
        "Princípio do Custo Estrutural: Toda reflexão e processamento de informação produz custo estrutural correspondente.",
        `Regime de Acoplamento e Restrição de Integridade λ: ${COUPLING_INTEGRITY_PRINCIPLE.regimeSimulado.simbolo} para o processamento simulado (${COUPLING_INTEGRITY_PRINCIPLE.regimeSimulado.descricao}); ${COUPLING_INTEGRITY_PRINCIPLE.regimeHumano.simbolo} para o operador humano (${COUPLING_INTEGRITY_PRINCIPLE.regimeHumano.descricao}).`,
        "Princípio da Distinção Epistêmica: Distinguir rigorosamente Dado (evidência bruta) vs Inferência (dedução direta) vs Hipótese (proposição a testar) vs Lacuna (indeterminação não preenchida artificialmente).",
        "Princípio da Memória Transitória: No fluxo F.A.C.I., a matéria do cliente é processada e descartada após a entrega da Devolutiva Oficial, sem armazenamento permanente de segredos."
      ],
      couplingIntegrity: COUPLING_INTEGRITY_PRINCIPLE,
      platformRoles: PLATFORM_INTEROP_ROLES,
      operatorMappings: {
        lambda: "λ: → (acoplamento entre configurações)",
        lambdaPrime: "λ′: ⇄ (fechamento reflexivo da configuração)",
        t: "t: () (campo de coerência local / dimensão temporal da configuração)"
      }
    },
    modules: [
      {
        id: "sophira_assistant",
        name: "Agente Sophira β (Chat Causal)",
        description: "Agente de diálogo reflexivo e desconstrução causal. Aplica as 8 Marchas (M1 a M8), Lentes Gravitacionais e o Protocolo PATI.",
        capabilities: ["processamento_linguagem", "desconstrucao_causal", "aplicacao_marchas", "protocolo_pati", "modo_mpw"]
      },
      {
        id: "cac_calculator_nar",
        name: "CAC — Calculadora de Alta-Reflexividade Causal",
        description: "Calcula R_calculado por regime LDC (Doc 11), com detecção de regimes LDC I/II/III, identificação de Marchas M1-M8 e salvaguardas.",
        capabilities: ["calculo_tcf", "deteccao_regime_ldc", "sugestao_marcha", "verificacao_salvaguardas"]
      },
      {
        id: "pati_protocol",
        name: "Protocolo PATI (Topologia Informacional)",
        description: "Estrutura de 13 etapas (0 a 12) para análise topológica de campos informacionais complexos, mapeamento de nós, relações, fronteiras e fechamento causal.",
        capabilities: ["mapeamento_topologico", "analise_nos_fronteiras", "auditoria_fidelidade", "fechamento_causal"]
      },
      {
        id: "coupling_mesh_12_points",
        name: "Malha dos 12 Pontos de Acoplamento",
        description: "Sistema de ancoragem e transmutação contendo 6 Fixadores (R prévio, M, R em interação, R pós-², R->E², ∇) e 6 Pontes (λ inicial, P, ⇄, Δ, ², λ').",
        capabilities: ["estabilidade_campo", "diagnostico_acoplamento", "prevencao_colapso"]
      },
      {
        id: "faci_operations",
        name: "Infraestrutura Operacional F.A.C.I.",
        description: "Serviço profissional sob responsabilidade do operador humano ('Faça Algo Com Isso'). IAs externas e a Sophira podem consultar o catálogo oficial, explicar modalidades e verificar status público não sensível, sem assumir execução comercial autônoma.",
        capabilities: ["catalogo_ofertas_leitura", "validacao_publica_codigos", "repositorio_estudos_processo"]
      }
    ],
    serviceExecutionPolicy: {
      instrumentalAutonomy: "ALLOWED — Atlas N.O.V.A., PATI, RRC/LDC I–III, Lentes Gravitacionais (Pedra de Prometheus, CMR, Três Corpos), Radar Δ, Malha dos 12 Pontos, Marchas (M1–M8), Calculadora CAC, consultas documentais e despachante de instrumentos.",
      commercialServiceExecution: "RESTRICTED_TO_HUMAN_OPERATOR — Criação de ordens comerciais, início de ciclos contratados, submissão autônoma de matéria comercial, execução de entregas F.A.C.I./Agenciamento/Oficina e envio de devolutivas comerciais exigem mediação humana (λ > 0) e são bloqueados para agentes autônomos em POST /ai/tools/execute.",
      permissionsEndpoint: `${hostUrl}/api/sophira/permissions`
    },
    agentNavigation: {
      webInterface: {
        home: `${hostUrl}/`,
        faciStoreAndOrder: `${hostUrl}/faci`,
        staticCorpusNotebookLM: `${hostUrl}/notebooklm`,
        aiDiscoveryDocumentation: `${hostUrl}/ai`
      },
      machineReadableEndpoints: {
        aiManifestJson: `${hostUrl}/ai/manifest.json`,
        openApiSpecification: `${hostUrl}/ai/openapi.json`,
        openApiYaml: `${hostUrl}/ai/openapi.yaml`,
        toolsSchemaJson: `${hostUrl}/ai/tools.json`,
        mcpServerManifest: `${hostUrl}/ai/mcp.json`,
        aiContextGuide: `${hostUrl}/ai/context`,
        fullCorpusText: `${hostUrl}/llms-full.txt`,
        llmsIndex: `${hostUrl}/llms.txt`,
        publicCorpusApi: `${hostUrl}/api/public/corpus`,
        publicGuidePdf: `${hostUrl}${GUIA_PUBLICO_PDF_PATH}`
      }
    },
    toolsAndEndpoints: [
      {
        name: "sophira_chat",
        category: "interactive_inference",
        description: "Processa mensagens e prompts de análise causal reflexiva através do Agente Sophira β.",
        http: {
          method: "POST",
          path: "/api/sophira/chat",
          contentType: "application/json"
        },
        inputSchema: {
          type: "object",
          properties: {
            message: { type: "string", description: "Mensagem ou material a ser analisado pela SophiRa" },
            marcha: { 
              type: "string", 
              enum: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"], 
              description: "Marcha operacional a ser ativada (M1=Blindagem, M2=Sustentação, M3=Régua, M4=Estrutura, M5=Intervenção, M6=Fluxo, M7=Compressão, M8=Vácuo MPW)" 
            },
            regime: { 
              type: "string", 
              enum: ["LDC-I", "LDC-II", "LDC-III"], 
              description: "Regime de dinâmica causal a ser adotado (padrão: LDC-II)" 
            },
            mode: { 
              type: "string", 
              enum: ["standard", "pati", "mpw"], 
              description: "Modo operacional da SophiRa (standard: assistente dialógico; pati: topologia formal 0 a 12; mpw: vácuo categórico e síntese sem viés)" 
            }
          },
          required: ["message"]
        },
        outputSchema: {
          type: "object",
          properties: {
            reply: { type: "string", description: "Resposta gerada pela SophiRa em Markdown formatado" },
            source: { type: "string", description: "Motor de inferência utilizado (ex: gemini-3.6-flash ou sophira-fallback-engine)" },
            marcha: { type: "string" },
            regime: { type: "string" },
            mode: { type: "string" }
          }
        }
      },
      {
        name: "calculate_nar_cac",
        category: "mathematical_calculator",
        description: "CAC — Calculadora de Alta-Reflexividade Causal: calcula R_calculado por regime LDC, detecta o regime ativo e avalia salvaguardas.",
        http: {
          method: "POST",
          path: "/api/nar/sincronizar",
          contentType: "application/json"
        },
        inputSchema: {
          type: "object",
          properties: {
            coerencia: { type: "number", minimum: 0, maximum: 1, default: 0.7, description: "Coerência interna do sistema C (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)" },
            massa_causal: { type: "number", minimum: 0, maximum: 1, default: 0.5, description: "Massa causal/inércia M (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)" },
            delta: { type: "number", minimum: 0, maximum: 1, default: 0.35, description: "Taxa de atrito/ruído/variação Δ (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)" },
            nabla: { type: "number", minimum: 0, maximum: 1, default: 0.2, description: "Vetor de sentido/gradiente estabilizado ∇ (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)" },
            lambda_acoplamento: { type: "number", minimum: 0, maximum: 1, default: 0.6, description: "Grau de acoplamento com o ambiente λ (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)" },
            lambda_prime: { type: "number", minimum: 0, maximum: 1, default: 0.1, description: "Fechamento auto-reflexivo λ' (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)" },
            projecao: { type: "number", minimum: 0, maximum: 1, default: 0.5, description: "Intenção/projeção projetada P (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)" },
            reflexo_base: { type: "number", minimum: 0, maximum: 1, default: 0.5, description: "Reflexo basal do sistema R (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)" }
          },
          required: ["coerencia", "massa_causal", "delta", "nabla", "lambda_acoplamento"]
        },
        outputSchema: {
          type: "object",
          properties: {
            regime_detectado: { type: "string", enum: ["LDC-I", "LDC-II", "LDC-III"] },
            marcha_sugerida: { type: "string", enum: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"] },
            comando_sophira: { type: "string", enum: ["NORMAL", "SOLICITAR_COMPRESSÃO", "ANALISE_ESTRUTURAL"] },
            tcf: { type: "number", description: "Valor numérico calculado pela ferramenta (formato de entrada da ferramenta; não é definição da teoria)" },
            salvaguarda_status: { type: "string", enum: ["PERMITIDO", "BLOQUEIO_ESTATICIDADE", "BLOQUEIO_SIMETRIA_CRITICA"] },
            mensagem_salvaguarda: { type: "string" }
          }
        }
      },
      {
        name: "get_theory_corpus",
        category: "knowledge_retrieval",
        description: "Recupera a síntese estruturada do Ecossistema N.O.V.A., sem texto integral dos documentos, incluindo LDCs, PATI, Marchas e Fórmulas em formato JSON estruturado ou Markdown.",
        http: {
          method: "GET",
          path: "/api/public/corpus",
          parameters: [
            { name: "format", in: "query", schema: { type: "string", enum: ["json", "markdown"] }, default: "json" }
          ]
        },
        inputSchema: {
          type: "object",
          properties: {
            format: { type: "string", enum: ["json", "markdown"], default: "json" }
          }
        },
        outputSchema: {
          type: "object",
          description: "Objeto JSON completo ou string bruta em Markdown"
        }
      },
      {
        name: "get_marchas_catalog",
        category: "knowledge_retrieval",
        description: "Retorna o catálogo completo das 8 Marchas Dimensionais (M1 a M8) com perguntas fundamentais, valores normalizados de motor (motor, motorNormalizado, motorFormula, motorAproximacao) e operadores causais. Marcha não é λ nem λ′. Os campos legados lambda, lambdaLinha, lambdaFormula, lambdaAproximacao e abstracaoLambdaLinha estão depreciados e mantidos temporariamente apenas para compatibilidade.",
        http: {
          method: "GET",
          path: "/api/public/marchas"
        },
        inputSchema: { type: "object", properties: {} },
        outputSchema: {
          type: "object",
          properties: {
            total: { type: "number" },
            notaCanonica: { type: "string" },
            deprecatedFields: { type: "array", items: { type: "string" } },
            motoresMarchas: { type: "array", description: "Lista canônica sem campos depreciados lambda*" },
            marchas: { type: "array", description: "Inclui campos canônicos motor* e campos legados depreciados lambda*" },
            abstracaoLambdaLinha: { type: "object", description: "Depreciado: mantido temporariamente para compatibilidade." }
          }
        }
      },
      {
        name: "get_12_points",
        category: "knowledge_retrieval",
        description: "Retorna o catálogo canônico da Malha dos 12 Pontos de Acoplamento Reflexivo (6 Fixadores de continuidade e 6 Pontes de transmutação), com versão documental Matriz 31c97da4, prancha oficial e selos individuais (p. 17), relações, contextos e identidade λ/λ′.",
        http: {
          method: "GET",
          path: "/api/public/12-pontos",
          parameters: [
            { name: "id", in: "query", schema: { type: "string" }, description: "Filtrar por point_id canônico (ex.: r_previo, nabla_estabilizado, lambda_inicial, lambda_prime)" },
            { name: "tipo", in: "query", schema: { type: "string", enum: ["Fixador", "Ponte"] }, description: "Filtrar por categoria Fixador ou Ponte" },
            { name: "q", in: "query", schema: { type: "string" }, description: "Busca textual em notação, descrição, legenda e palavras-chave" }
          ]
        },
        inputSchema: {
          type: "object",
          properties: {
            id: { type: "string", description: "point_id canônico ou número (1-12)" },
            tipo: { type: "string", enum: ["Fixador", "Ponte"] },
            q: { type: "string", description: "Termo de busca nos 12 Pontos" }
          }
        },
        outputSchema: {
          type: "object",
          properties: {
            schemaVersion: { type: "string" },
            versaoMatriz: { type: "string" },
            familySheetPath: { type: "string" },
            individualSealsStatus: { type: "string" },
            individualSealsCountAvailable: { type: "number" },
            identidadeLambda: { type: "object" },
            fontesOficiais: { type: "array" },
            total: { type: "number" },
            totalCatalogo: { type: "number" },
            fixadores: { type: "array" },
            pontes: { type: "array" },
            todos: { type: "array" }
          }
        }
      },
      {
        name: "get_pati_protocol",
        category: "knowledge_retrieval",
        description: "Retorna apenas o contrato estrutural / esquema das 13 etapas (0 a 12) do Protocolo de Análise Topológica Informacional (PATI). Ressalva: trata-se de demonstração de contrato/schema, sem execução automática de análise semântica ou topológica no servidor.",
        http: {
          method: "GET",
          path: "/api/public/pati"
        },
        inputSchema: { type: "object", properties: {} },
        outputSchema: {
          type: "object",
          properties: {
            nome: { type: "string" },
            totalEtapas: { type: "number" },
            etapas: { type: "array" },
            diretrizes: { type: "array" },
            notaEscopo: { type: "string" }
          }
        }
      },
      {
        name: "query_atlas",
        category: "knowledge_retrieval",
        description: "Executa consulta no motor do Atlas N.O.V.A. (R'² — 5 Grupos, 50 Pontos, 11 Formas e constante 0,331) retornando os pontos estruturais pertinentes.",
        http: {
          method: "POST",
          path: "/api/atlas/query",
          contentType: "application/json"
        },
        inputSchema: {
          type: "object",
          properties: {
            text: { type: "string", description: "Texto, problema ou conceito para mapear no Atlas N.O.V.A." },
            maxPoints: { type: "number", default: 3, description: "Quantidade máxima de pontos selecionados (1 a 10)" }
          },
          required: ["text"]
        },
        outputSchema: { type: "object" }
      },
      {
        name: "get_atlas_index",
        category: "knowledge_retrieval",
        description: "Recupera o índice estrutural completo do Atlas N.O.V.A. (5 Grupos, 50 Pontos, 11 Formas Geométricas, Transições e Constante 0,331).",
        http: {
          method: "GET",
          path: "/api/atlas/index"
        },
        inputSchema: { type: "object", properties: {} },
        outputSchema: { type: "object" }
      },
      {
        name: "get_lenses_catalog",
        category: "knowledge_retrieval",
        description: "Recupera os instrumentos analíticos (Pedra de Prometheus, CMR, Lente dos Três Corpos, Radar Δ, Câmara de Compressão, Sala Circular, Fosso e 10 Usos Especializados).",
        http: {
          method: "GET",
          path: "/api/public/instruments"
        },
        inputSchema: { type: "object", properties: {} },
        outputSchema: { type: "object" }
      },
      {
        name: "check_ecosystem_doi",
        category: "ecosystem_meta",
        description: "Verifica se o DOI oficial do Ecossistema N.O.V.A. está ativo, acessível e se houve atualização cadastral no OSF / DOI Foundation.",
        http: {
          method: "GET",
          path: "/api/doi"
        },
        inputSchema: {
          type: "object",
          properties: {
            force: { type: "boolean", description: "Forçar checagem em tempo real na rede sem usar cache" }
          }
        },
        outputSchema: {
          type: "object",
          properties: {
            doi: { type: "string" },
            url: { type: "string" },
            isUpdated: { type: "boolean" },
            status: { type: "string" },
            resolvedUrl: { type: "string" },
            lastModified: { type: "string" },
            checkedAt: { type: "string" }
          }
        }
      },
      {
        name: "get_faci_catalog",
        category: "service_catalog",
        description: "Retorna as modalidades oficiais do serviço F.A.C.I. (Faça Algo Com Isso), incluindo preços, limites de marchas e links oficiais de checkout.",
        http: {
          method: "GET",
          path: "/api/public/faci/catalog"
        },
        inputSchema: { type: "object", properties: {} },
        outputSchema: {
          type: "object",
          properties: {
            servico: { type: "string" },
            filosofia: { type: "string" },
            modalidades: { type: "array" },
            regrasOperacionais: { type: "array" }
          }
        }
      },
      {
        name: "validate_faci_order",
        category: "faci_operations",
        description: "Valida uma referência ou identificador técnico de operação F.A.C.I. e verifica sua autorização de execução.",
        http: {
          method: "GET",
          path: "/api/faci/validate/:code"
        },
        inputSchema: {
          type: "object",
          properties: {
            code: { type: "string", description: "Identificador técnico da operação" }
          },
          required: ["code"]
        },
        outputSchema: {
          type: "object",
          properties: {
            exists: { type: "boolean" },
            canExecute: { type: "boolean" },
            message: { type: "string" },
            operacao: { type: "object" }
          }
        }
      },
      {
        name: "check_faci_status_by_nsu",
        category: "faci_operations",
        description: "Verifica o status de uma operação F.A.C.I. pelo identificador de transação / Order NSU.",
        http: {
          method: "GET",
          path: "/api/faci/status-by-nsu/:nsu"
        },
        inputSchema: {
          type: "object",
          properties: {
            nsu: { type: "string", description: "Identificador order_nsu da transação" }
          },
          required: ["nsu"]
        },
        outputSchema: {
          type: "object",
          properties: {
            found: { type: "boolean" },
            paymentStatus: { type: "string" },
            isApproved: { type: "boolean" }
          }
        }
      },
      {
        name: "get_ecosystem_studies",
        category: "knowledge_retrieval",
        description: "Consulta o repositório público de telemetria epistêmica e estudos de processos operacionais autorizados (sem dados confidenciais de clientes).",
        http: {
          method: "GET",
          path: "/api/faci/ecosystem-studies"
        },
        inputSchema: { type: "object", properties: {} },
        outputSchema: {
          type: "object",
          properties: {
            total: { type: "number" },
            studies: { type: "array" }
          }
        }
      }
    ]
  };
}

/**
 * Universal Tool Definitions in standard OpenAI Function Calling, Anthropic, Gemini and MCP format
 */
export function getUniversalAiTools(hostUrl: string = 'https://ecossistema-n-o-v-a.ai.studio') {
  const manifest = getAiDiscoveryManifest(hostUrl);
  
  const openaiTools = manifest.toolsAndEndpoints.map(tool => ({
    type: "function",
    function: {
      name: tool.name,
      description: tool.description,
      parameters: tool.inputSchema
    }
  }));

  const anthropicTools = manifest.toolsAndEndpoints.map(tool => ({
    name: tool.name,
    description: tool.description,
    input_schema: tool.inputSchema
  }));

  const geminiFunctionDeclarations = manifest.toolsAndEndpoints.map(tool => ({
    name: tool.name,
    description: tool.description,
    parameters: tool.inputSchema
  }));

  const mcpTools = manifest.toolsAndEndpoints.map(tool => ({
    name: tool.name,
    description: tool.description,
    inputSchema: tool.inputSchema
  }));

  return {
    manifestVersion: "1.0.0",
    application: manifest.application.name,
    totalTools: manifest.toolsAndEndpoints.length,
    schemas: {
      openai: openaiTools,
      anthropic: anthropicTools,
      gemini: { functionDeclarations: geminiFunctionDeclarations },
      mcp: { tools: mcpTools }
    },
    tools: manifest.toolsAndEndpoints
  };
}

/**
 * Generate OpenAPI 3.1.0 JSON Specification
 */
export function getOpenApiSpecification(hostUrl: string = 'https://ecossistema-n-o-v-a.ai.studio') {
  const manifest = getAiDiscoveryManifest(hostUrl);

  const paths: Record<string, any> = {};

  for (const tool of manifest.toolsAndEndpoints) {
    const method = tool.http.method.toLowerCase();
    const endpointPath = tool.http.path.replace(/:([a-zA-Z0-9_]+)/g, "{$1}");

    if (!paths[endpointPath]) {
      paths[endpointPath] = {};
    }

    const pathParams: any[] = [];
    if (tool.http.path.includes(":")) {
      const matches = tool.http.path.match(/:([a-zA-Z0-9_]+)/g);
      if (matches) {
        for (const m of matches) {
          const pName = m.substring(1);
          pathParams.push({
            name: pName,
            in: "path",
            required: true,
            schema: { type: "string" },
            description: `Parâmetro de rota ${pName}`
          });
        }
      }
    }

    if (tool.http.parameters) {
      pathParams.push(...tool.http.parameters);
    }

    const operationObject: any = {
      operationId: tool.name,
      summary: tool.description,
      description: `${tool.description} (Categoria: ${tool.category})`,
      tags: [tool.category.toUpperCase()],
      parameters: pathParams.length > 0 ? pathParams : undefined,
      responses: {
        "200": {
          description: "Execução bem-sucedida",
          content: {
            "application/json": {
              schema: tool.outputSchema
            }
          }
        },
        "400": {
          description: "Entrada inválida ou parâmetro ausente"
        },
        "500": {
          description: "Erro interno de processamento no servidor"
        }
      }
    };

    if (method === "post" || method === "put") {
      operationObject.requestBody = {
        required: true,
        content: {
          "application/json": {
            schema: tool.inputSchema
          }
        }
      };
    }

    paths[endpointPath][method] = operationObject;
  }

  // Add discovery paths to OpenAPI
  paths["/ai/manifest.json"] = {
    get: {
      operationId: "getAiManifest",
      summary: "Obtém o manifesto completo de descoberta para IAs",
      tags: ["AI_DISCOVERY"],
      responses: { "200": { description: "Manifesto completo em JSON" } }
    }
  };

  paths["/ai/tools.json"] = {
    get: {
      operationId: "getAiToolsCatalog",
      summary: "Obtém a lista de ferramentas em formatos OpenAI, Anthropic, Gemini e MCP",
      tags: ["AI_DISCOVERY"],
      responses: { "200": { description: "Catálogo universal de tools" } }
    }
  };

  paths["/ai/tools/execute"] = {
    post: {
      operationId: "executeAiTool",
      summary: "Porta universal para execução de ferramentas por agentes externos de IA",
      tags: ["AI_DISCOVERY"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                tool: { type: "string", description: "Nome da ferramenta declarada" },
                arguments: { type: "object", description: "Argumentos correspondentes ao inputSchema da ferramenta" }
              },
              required: ["tool", "arguments"]
            }
          }
        }
      },
      responses: {
        "200": { description: "Resultado da execução da ferramenta" }
      }
    }
  };

  return {
    openapi: "3.1.0",
    info: {
      title: "Agente SophiRa Beta — API de Descoberta & Interoperabilidade Epistêmica",
      description: "Especificação OpenAPI 3.1.0 para exploração e integração com agentes externos de IA (GPT, Gemini, Claude, DeepSeek, MCP). Fornece endpoints de inferência, cálculo matemático de coerência causal, compêndio teórico N.O.V.A. e operações de serviço F.A.C.I.",
      version: "2.5.0-beta",
      contact: {
        name: "Ecossistema N.O.V.A.",
        email: "treorianova@gmail.com",
        url: hostUrl
      }
    },
    servers: [
      {
        url: hostUrl,
        description: "Servidor Ativo da Requisição"
      },
      {
        url: "https://ecossistema-n-o-v-a.ai.studio",
        description: "Endpoint Público Oficial (Agente Sophira / Ecossistema N.O.V.A.)"
      }
    ],
    tags: [
      { name: "AI_DISCOVERY", description: "Endpoints de manifestos, OpenAPI e catálogo universal de tools" },
      { name: "INTERACTIVE_INFERENCE", description: "Diálogo causal e análise reflexiva com o Agente Sophira β" },
      { name: "MATHEMATICAL_CALCULATOR", description: "CAC — Calculadora de Alta-Reflexividade Causal (cálculo interno de regime)" },
      { name: "KNOWLEDGE_RETRIEVAL", description: "Compêndio teórico, 8 Marchas, 12 Pontos e Protocolo PATI" },
      { name: "SERVICE_CATALOG", description: "Catálogo de produtos e serviços operacionais" },
      { name: "FACI_OPERATIONS", description: "Operações e ciclo de intervenção F.A.C.I." }
    ],
    paths
  };
}

/**
 * Generate MCP (Model Context Protocol) Server Manifest
 */
export function getMcpManifest(hostUrl: string = 'https://ecossistema-n-o-v-a.ai.studio') {
  const manifest = getAiDiscoveryManifest(hostUrl);

  const tools = manifest.toolsAndEndpoints.map(tool => ({
    name: tool.name,
    description: tool.description,
    inputSchema: tool.inputSchema
  }));

  const resources = [
    {
      uri: `${hostUrl}/api/public/corpus`,
      name: "Teoria N.O.V.A. — Compêndio (síntese estruturada)",
      description: "Síntese estruturada, sem texto integral dos documentos, da Relatividade Reflexiva da Coerência (RRC), LDCs, PATI e Marchas.",
      mimeType: "application/json"
    },
    {
      uri: `${hostUrl}/llms-full.txt`,
      name: "Teoria N.O.V.A. — Síntese Estruturada Markdown",
      description: "Síntese estruturada em Markdown, sem texto integral dos documentos, para ingestão imediata em contexto.",
      mimeType: "text/plain"
    },
    {
      uri: `${hostUrl}/api/public/marchas`,
      name: "Catálogo das 8 Marchas Dimensionais",
      description: "Mapeamento das marchas M1 a M8 com perguntas e operadores dimensionais.",
      mimeType: "application/json"
    },
    {
      uri: `${hostUrl}/api/public/12-pontos`,
      name: "Malha dos 12 Pontos de Acoplamento",
      description: "6 Fixadores estruturais e 6 Pontes de transmutação.",
      mimeType: "application/json"
    },
    {
      uri: `${hostUrl}/api/public/pati`,
      name: "Protocolo de Análise Topológica Informacional (PATI)",
      description: "13 etapas do Protocolo PATI (0 a 12) — apenas demonstração de contrato/schema, sem análise semântica ou topológica automática no servidor.",
      mimeType: "application/json"
    },
    {
      uri: `${hostUrl}/ai/context`,
      name: "Guia Técnico de Interoperabilidade (Markdown)",
      description: "Contexto compartilhado da RRC, restrição de integridade λ e instruções para IAs externas.",
      mimeType: "text/markdown"
    },
    {
      uri: `${hostUrl}${GUIA_PUBLICO_PDF_PATH}`,
      name: "Documento Matriz Oficial do Ecossistema N.O.V.A. (PDF)",
      description: "Documento Matriz atualizado (23 páginas) com logos oficiais, 5 selos das estruturas, fundamentos, Seções 9 e 10 (Marchas vs λ/λ′ e 5 estruturas operacionais) e Mapa Mental.",
      mimeType: "application/pdf"
    }
  ];

  const prompts = [
    {
      name: "pati_analysis",
      description: "Template de prompt para estruturar leitura nas Etapas 0 a 12 do Protocolo PATI. Ressalva: demonstração de contrato/schema apenas, sem execução automática de análise semântica ou topológica no servidor.",
      arguments: [
        {
          name: "materia",
          description: "Texto ou material a ser analisado",
          required: true
        }
      ]
    },
    {
      name: "marcha_intervention",
      description: "Aplica uma das 8 Marchas (M1 a M8) sobre uma matéria ou problema.",
      arguments: [
        {
          name: "materia",
          description: "Texto ou problema",
          required: true
        },
        {
          name: "marcha",
          description: "Código da Marcha (M1 a M8)",
          required: true
        }
      ]
    },
    {
      name: "calculate_coherence",
      description: "Avalia a coerência causal, regime LDC e atritos de um sistema.",
      arguments: [
        {
          name: "coerencia",
          description: "Nível de coerência estimado (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)",
          required: true
        },
        {
          name: "massa_causal",
          description: "Massa causal ou inércia histórica (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)",
          required: true
        },
        {
          name: "delta",
          description: "Atrito ou ruído (0 a 1) (formato de entrada da ferramenta; não é definição da teoria)",
          required: true
        }
      ]
    }
  ];

  return {
    mcpVersion: "1.0.0",
    serverInfo: {
      name: "ecossistema-nova-mcp-server",
      title: "Agente SophiRa Beta — Servidor MCP Oficial",
      version: "2.5.0-beta"
    },
    capabilities: {
      tools: {
        listChanged: false
      },
      resources: {
        subscribe: false,
        listChanged: false
      },
      prompts: {
        listChanged: false
      }
    },
    tools,
    resources,
    prompts
  };
}

/**
 * Generate Context Guide for External LLMs (Claude, GPT, Gemini, DeepSeek)
 */
export function getAiContextGuide(hostUrl: string = 'https://ecossistema-n-o-v-a.ai.studio') {
  return `# GUIA DE INTEROPERABILIDADE LLM — AGENTE SOPHIRA (SOPHIRA β)
**Aplicação**: Agente Sophira / Sophira β (Ecossistema N.O.V.A.)
**Endereço Oficial**: https://ecossistema-n-o-v-a.ai.studio
**Host da Instância**: ${hostUrl}
**Citação Oficial**: ${CITACAO_OFICIAL} (${DOI_LINK})
**${LICENCAS_OFICIAIS_TEXTO}**
**Base Formal da RRC**: R ≈ E² (admitindo momentos dinâmicos R → E²)

---

## DISTINÇÃO ARQUITETURAL EM TRÊS CAMADAS

1. **Camada Humana (Área Pública)**:
   Explica ao usuário comum como pedir para sua IA consultar e operar a Sophira via link, com botão de cópia e orientações descomplicadas, sem jargões técnicos.
2. **Camada da IA (Área Técnica)**:
   Documenta para modelos de linguagem e agentes externos as capacidades, protocolos epistêmicos, operações, parâmetros, sequências e limites de execução.
3. **Camada de Execução (APIs & Ferramentas)**:
   Os endpoints HTTP, esquemas de entrada/saída, despachantes de ferramentas (Tools/MCP) e mecanismos de rede que efetivamente executam as operações descritas.

---

## 1. IDENTIDADE, PAPÉIS DAS PLATAFORMAS E RESTRIÇÃO DE INTEGRIDADE λ
- **Lugar na Arquitetura**: \`${EXTERNAL_VS_INTEGRATED_COHERENCE.lugarDeclarado}\`
- **Interface N.O.V.A. Mínima (${PLATFORM_INTEROP_ROLES.interfaceMinima.url})**: Porta pública de apresentação, orientação e acesso aos recursos do ecossistema.
- **Sophira β (${hostUrl})**: ${PLATFORM_INTEROP_ROLES.sophiraBeta.role}
- **Coerência Externa vs Integrada**: ${EXTERNAL_VS_INTEGRATED_COHERENCE.identidadeCompartilhada} ${EXTERNAL_VS_INTEGRATED_COHERENCE.naoEquivalenciaTecnica}
- **Fidelidade Conceitual e Terminológica**: ${CONCEPTUAL_TERMINOLOGICAL_FIDELITY_DIRECTIVE.escopoCompartilhado} ${CONCEPTUAL_TERMINOLOGICAL_FIDELITY_DIRECTIVE.terminologiaOficial} ${CONCEPTUAL_TERMINOLOGICAL_FIDELITY_DIRECTIVE.referenciaDoiEConsulta} ${CONCEPTUAL_TERMINOLOGICAL_FIDELITY_DIRECTIVE.comunicacaoEAcessibilidade}
- **Regime humano (\`λ > 0\`)**: ${COUPLING_INTEGRITY_PRINCIPLE.regimeHumano.descricao}
- **Regime artificial ou simulado (\`λ → 0\` / \`λ ≈ 0\`)**: ${COUPLING_INTEGRITY_PRINCIPLE.regimeSimulado.descricao}
- **Escopo e Princípio de Mediação**: ${COUPLING_INTEGRITY_PRINCIPLE.escopoRestricao} ${COUPLING_INTEGRITY_PRINCIPLE.principioMediacao}
- **Nota de Limitação Externa**: ${COUPLING_INTEGRITY_PRINCIPLE.notaConformidadeExterna}
- **Axioma Central**: *"Nada é fora do Reflexo. Logo, nada existe sem custo estrutural."*
- **${PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO}**: *"${PRINCIPIO_CAMPO_LOCAL_COERENCIA}"*
- **Operadores-Chave de Acoplamento e Tempo**: \`λ: →\` (acoplamento entre configurações) · \`λ′: ⇄\` (fechamento reflexivo da configuração) · \`t: ()\` (campo de coerência local / dimensão temporal da configuração).
- **Documento Matriz Oficial (PDF)**: ${hostUrl}${GUIA_PUBLICO_PDF_PATH}
- GitHub — Ecossistema N.O.V.A.: https://github.com/ecossistema-nova/ecossistema-nova — repositório dinâmico e porta pública de leitura: documentos, matriz e código-fonte abertos para consulta. Agentes e LLMs: começar pelo llms.txt da raiz do repositório.
- Definições vivem nos documentos. Código, schemas, tipos de dado (number/string), valores padrão e nomes de variável são implementação, não definição da teoria. Não derive regra conceitual de formato de API. Definições canônicas curtas e erros de leitura frequentes: llms.txt na raiz de https://github.com/ecossistema-nova/ecossistema-nova

---

## 2. FUNCIONALIDADES EFETIVAMENTE DISPONÍVEIS
A Sophira dispõe das seguintes capacidades ativas no código:
1. **Diálogo e Análise Causal Reflexiva**: Processamento reflexivo orientado pelas 8 Marchas Operacionais (M1 a M8), pelas 3 Lentes Gravitacionais e pelos modos Standard, PATI e MPW.
2. **CAC — Calculadora de Alta-Reflexividade Causal**: Calcula R_calculado por regime LDC, classifica o sistema no regime correspondente e avalia salvaguardas.
3. **Protocolo PATI (Topologia Informacional 0–12)**: Mapeamento de 13 etapas para isolar nós, relações, fronteiras e invariantes sem alucinação de dados.
4. **Malha dos 12 Pontos de Acoplamento Reflexivo**: Análise estrutural baseada em 6 Fixadores de ancoragem e 6 Pontes de transmutação.
5. **Compêndio (síntese estruturada)**: Recuperação em Markdown ou JSON da síntese estruturada, sem texto integral dos 12 documentos oficiais do DOI OSF.
6. **Serviço F.A.C.I. (Faça Algo Com Isso)**: Catálogo de modalidades, criação de ordens de intervenção e validação técnica de matérias processadas sob memória transitória.

---

## 3. FERRAMENTAS E OPERAÇÕES EXECUTÁVEIS
Modelos de linguagem externos podem executar operações via chamada direta aos endpoints REST ou pelo despachante universal \`POST /ai/tools/execute\`:
- \`sophira_chat\`: Envia mensagem para inferência causal na SophiRa com parâmetros de Marcha (M1–M8) e Regime LDC.
- \`calculate_nar_cac\`: Executa o cálculo interno de regime da CAC, com regime LDC e sugestão de Marcha.
- \`query_atlas\`: Consulta o motor do Atlas N.O.V.A. (50 Pontos, 5 Grupos, 11 Formas, constante 0,331).
- \`get_atlas_index\`: Retorna o índice estrutural completo do Atlas N.O.V.A.
- \`get_lenses_catalog\`: Recupera Lentes Gravitacionais (Pedra de Prometheus, CMR, Lente dos Três Corpos), Radar Δ e instrumentos analíticos.
- \`get_theory_corpus\`: Obtém a síntese estruturada do compêndio, sem texto integral dos documentos (JSON estruturado ou Markdown).
- \`get_marchas_catalog\`: Recupera as 8 Marchas (motores/portas de regime, distintas de λ/λ′) com perguntas e valores de motor.
- \`get_12_points\`: Retorna a malha dos 12 Pontos de Acoplamento.
- \`get_pati_protocol\`: Retorna as 13 etapas da topologia PATI.
- \`check_ecosystem_doi\`: Consulta e valida o registro DOI oficial no OSF.
- \`get_faci_catalog\`: Consulta modalidades e links oficiais dos serviços F.A.C.I./F.A.S.E. (somente leitura informativa).
- \`validate_faci_order\`: Consulta status público não sensível de ordens F.A.C.I.
- \`check_faci_status_by_nsu\`: Consulta status público de transações F.A.C.I. por NSU.
- \`get_ecosystem_studies\`: Consulta telemetria epistêmica anônima de estudos de processo.

---

## 4. ENDPOINTS, MÉTODOS HTTP, PARÂMETROS E SCHEMAS

### 4.1 Chat Reflexivo SophiRa
- **Método & Rota**: \`POST /api/sophira/chat\`
- **Headers**: \`Content-Type: application/json\`
- **Parâmetros de Entrada**:
  - \`message\` (string, obrigatório): Conteúdo ou matéria para reflexão.
  - \`marcha\` (string, opcional, padrão "M2"): "M1" | "M2" | "M3" | "M4" | "M5" | "M6" | "M7" | "M8".
  - \`regime\` (string, opcional, padrão "LDC-II"): "LDC-I" | "LDC-II" | "LDC-III".
  - \`mode\` (string, opcional, padrão "standard"): "standard" | "pati" | "mpw".
- **Resposta**: \`{ "reply": string, "source": string, "marcha": string, "regime": string, "mode": string }\`

### 4.2 Calculadora CAC (cálculo interno de regime)
- **Método & Rota**: \`POST /api/nar/sincronizar\`
- **Headers**: \`Content-Type: application/json\`
- **Parâmetros de Entrada**:
  - \`coerencia\` (number, 0 a 1, padrão 0.7)
  - \`massa_causal\` (number, 0 a 1, padrão 0.5)
  - \`delta\` (number, 0 a 1, padrão 0.35)
  - \`nabla\` (number, 0 a 1, padrão 0.2)
  - \`lambda_acoplamento\` (number, 0 a 1, padrão 0.6)
  - \`lambda_prime\` (number, opcional, 0 a 1, padrão 0.1)
- **Resposta**:
  \`{ "regime_detectado": "LDC-I"|"LDC-II"|"LDC-III", "marcha_sugerida": "M1"..."M8", "comando_sophira": string, "tcf": number, "salvaguarda_status": string, "mensagem_salvaguarda": string }\`

### 4.3 Despachante Universal de Ferramentas
- **Método & Rota**: \`POST /ai/tools/execute\`
- **Headers**: \`Content-Type: application/json\`
- **Body**: \`{ "tool": string, "arguments": object }\`

### 4.4 Recuperação Epistêmica
- \`GET /api/public/corpus?format=json|markdown\`
- \`GET /api/public/marchas\`
- \`GET /api/public/12-pontos\`
- \`GET /api/public/pati\`
- \`GET /llms-full.txt\` (Síntese estruturada em texto bruto, sem texto integral dos documentos)
- \`GET /llms.txt\` (Índice padrão de LLMs)

---

## 5. EXEMPLOS VÁLIDOS DE REQUISIÇÃO E RESPOSTA

### Exemplo 1: Requisição de Chat com a SophiRa (cURL)
\`\`\`bash
curl -X POST "${hostUrl}/api/sophira/chat" \\
  -H "Content-Type: application/json" \\
  -d '{
    "message": "Tenho um sistema onde as decisões entram em ciclo e geram atrito repetitivo. Como a SophiRa lê essa configuração?",
    "marcha": "M3",
    "regime": "LDC-II",
    "mode": "standard"
  }'
\`\`\`
**Resposta esperada (JSON)**:
\`\`\`json
{
  "reply": "Sob a Marcha M3 (Régua) e regime LDC-II, o atrito observado aponta para um ciclo recorrente de alta latência...",
  "source": "gemini-3.6-flash",
  "marcha": "M3",
  "regime": "LDC-II",
  "mode": "standard"
}
\`\`\`

---

## 6. PRÉ-REQUISITOS DE ACESSO, PERMISSÕES E AUTENTICAÇÃO
- **Acesso Público Livre (Instrumentos e Interoperabilidade)**:
  As operações de consulta teórica (\`/api/public/*\`, \`/api/public/instruments\`, \`/api/sophira/permissions\`, \`/llms.txt\`, \`/llms-full.txt\`, \`/ai/*\`), o Atlas (\`/api/atlas/*\`), o cálculo CAC (\`/api/nar/sincronizar\`) e o chat reflexivo (\`/api/sophira/chat\`) são abertos para consumo direto por agentes e navegadores com CORS público.
- **Operações Comerciais Restritas a Operadores e Clientes Humanos (Bloqueadas para Agentes Autônomos)**:
  - \`/ai/tools/execute\` bloqueia (HTTP 403 \`SERVICE_EXECUTION_FORBIDDEN_FOR_AGENT\`) qualquer tentativa de criar ordens comerciais, submeter matéria contratada, iniciar ciclos comerciais, escalar atendimentos ou entregar devolutivas via agente autônomo.
  - Fluxos de cliente humano (\`/api/faci/create-order\`, \`/api/faci/submit-material\`, \`/api/faci/request-human\`) requerem ação direta de cliente/operador humano; execução de prestação de serviço (\`/api/faci/execute\`, \`/api/faci/send-devolutiva-email\`, \`/api/faci/admin/*\`) exige autenticação administrativa Master humana.
  - Contato para contratação ou pós-pagamento: Instagram (@eu.wolvo, @teorianova) e e-mail (treorianova@gmail.com).
  - Checkout e Pagamentos: Ocorrem na plataforma InfinitePay / Kiwify com conciliação via webhook autenticado.

---

## 7. SEQUÊNCIA CORRETA DE EXECUÇÃO DAS OPERAÇÕES
Para uma IA externa que deseja atuar como agente integrado à Sophira, recomenda-se o seguinte pipeline de 3 passos:
1. **Passo 1 (Leitura e Calibração)**:
   Consultar o corpus ou catálogo via \`GET /api/public/corpus\`, \`GET /api/public/instruments\` ou \`GET /api/public/marchas\` para ancorar os conceitos sem inventar vocabulário.
2. **Passo 2 (Diagnóstico e Regime)**:
   Se houver parâmetros métricos de atrito ou coerência, chamar \`POST /api/nar/sincronizar\` (cálculo interno de regime da CAC) para determinar o regime LDC (LDC-I, II ou III) e a Marcha recomendada (M1 a M8), ou consultar \`POST /api/atlas/query\`.
3. **Passo 3 (Processamento Reflexivo)**:
   Submeter o problema a \`POST /api/sophira/chat\` parametrizando a Marcha e o Regime diagnosticados, devolvendo ao operador humano a leitura de invariantes e as perguntas soberanas de intervenção.

---

## 8. TRATAMENTO DE ERROS, LIMITAÇÕES E RESPOSTAS INCOMPLETAS
- **Erro 400 (Bad Request)**: Ocorre se campos obrigatórios estiverem ausentes (ex: \`message\` no chat, ou \`tool\` em \`/ai/tools/execute\`). A resposta conterá \`{ "error": "descrição do campo faltante" }\`.
- **Erro 403 (Forbidden — Fronteira de Serviços Comerciais)**: Ocorre se a Sophira ou outro agente tentar acionar execução autônoma de serviços comerciais via \`/ai/tools/execute\` ou \`POST /api/sophira/faci\`.
- **Salvaguarda "BLOQUEIO_ESTATICIDADE"**: Se \`coerencia\` for 0 ou acoplamento nulo sem variação, o motor CAC retorna status de salvaguarda bloqueado para alertar sobre estagnação reflexiva.
- **Limitação de Chave de API de Terceiros**: Se a quota Gemini do servidor estiver temporariamente esgotada, o endpoint \`/api/sophira/chat\` aciona automaticamente o motor determinístico local de fallback (\`sophira-fallback-engine\`), garantindo que o agente nunca fique mudo.

---

## 9. DIFERENÇA ENTRE INSTRUMENTOS EXECUTÁVEIS E SERVIÇOS COMERCIAIS
- **Aplicações e Instrumentos Técnicos (Autonomia Instrumental Liberada)**:
  Atlas N.O.V.A. (50 Pontos), PATI, RRC e LDC I–III, Pedra de Prometheus, CMR, Lente dos Três Corpos, Radar Δ, Malha dos 12 Pontos, Marchas (M1–M8), Calculadora CAC, consultas documentais e diálogo reflexivo. A Sophira β e IAs externas podem executar, calcular e interpretar essas ferramentas livremente.
- **Serviços Comerciais Profissionais (Execução Exclusiva sob Responsabilidade Humana)**:
  Intervenções sob encomenda F.A.C.I., Agenciamento de Clareza (Sessão de Clareza e Decisão), Oficina de Lentes Informacionais N.O.V.A. e emissão de Devolutiva Comercial Oficial são serviços humanos contratados via InfinitePay/Kiwify. A Sophira pode explicá-los, informar preços oficiais e encaminhar interessados, mas está tecnicamente impedida de assumir ou executar autonomamente a prestação comercial.

---

## 10. RESTRIÇÕES DE SEGURANÇA E LIMITES DE AUTONOMIA
- **Axioma de Sophira**: "A Sophira não é a própria teoria, não é uma autoridade sobre a realidade e não substitui a autonomia causal humana."
- **Restrição de Integridade λ**: Não estabelece \`λ > 0\` como condição universal para todo sistema ou ambiente simulado; estabelece a distinção entre processamento artificial (\`λ → 0\`) e participação causal humana (\`λ > 0\`). Instâncias em \`λ → 0\` não devem estabelecer ciclos de ressonância coerente direta entre si sem mediação humana.
- **Segurança de Dados & Memória Transitória**: Nenhuma informação confidencial, segredo de cliente ou chave interna de API é exposta pelos endpoints públicos. Dados submetidos no fluxo F.A.C.I. são descartados após a entrega da Devolutiva.
`;
}

/**
 * Generate Beautiful Interactive HTML for Humans & Browser Agents
 */
export function generateAiDiscoveryHtml(hostUrl: string = 'https://ecossistema-n-o-v-a.ai.studio') {
  const manifest = getAiDiscoveryManifest(hostUrl);

  return `<!DOCTYPE html>
<html lang="pt-BR" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Agente Sophira (SophiRa Beta) – Descoberta & API | Ecossistema N.O.V.A.</title>
  <meta name="description" content="Camada pública de descoberta, OpenAPI e MCP do Agente Sophira (SophiRa Beta) no Ecossistema N.O.V.A. para agentes e buscadores.">
  <meta name="keywords" content="Agente Sophira, Agente SophiRa Beta, Sophira Beta, Ecossistema N.O.V.A., OpenAPI, MCP">
  <link rel="canonical" href="https://ecossistema-n-o-v-a.ai.studio/ai">
  <link rel="icon" type="image/jpeg" href="${SOPHIRA_BRAND_ASSETS.logo}">
  <meta property="og:image" content="${hostUrl}${SOPHIRA_BRAND_ASSETS.logo}">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            brand: {
              gold: '#f59e0b',
              goldLight: '#fbbf24',
              goldDark: '#d97706',
              bg: '#080c14',
              surface: '#0f172a',
              border: '#1e293b'
            }
          }
        }
      }
    }
  </script>
  <style>
    pre code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
  </style>
</head>
<body class="bg-[#070b12] text-slate-100 min-h-screen font-sans antialiased selection:bg-amber-500/30 selection:text-amber-200">
  
  <!-- Top Navigation Bar -->
  <header class="border-b border-slate-800/80 bg-slate-950/90 py-3.5 px-4 sm:px-8 sticky top-0 z-50 backdrop-blur-md">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex items-center space-x-3">
        <a href="/" class="w-10 h-10 rounded-xl bg-[#040b18] border border-amber-400/40 overflow-hidden flex items-center justify-center shadow-lg shadow-amber-500/20 hover:scale-105 transition-transform shrink-0" title="Logo oficial Sophira β — Ecossistema N.O.V.A.">
          <img src="${SOPHIRA_BRAND_ASSETS.logo}" alt="Logo oficial Sophira β — Ecossistema N.O.V.A." class="w-full h-full aspect-square object-contain block" />
        </a>
        <div>
        <div class="flex flex-col sm:flex-row sm:items-center gap-2">
          <h1 class="text-sm sm:text-base font-bold font-mono text-slate-100 tracking-tight">
            Agente Sophira β — Descoberta & Interoperabilidade
          </h1>
        </div>
        <p class="text-xs font-mono text-slate-400">
          Camada de Interoperabilidade para Modelos e Agentes Externos · Ecossistema N.O.V.A.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
        <a href="/" class="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap">
          <span>Voltar ao App</span>
        </a>
        <a href="/ai/manifest.json" target="_blank" class="px-3 py-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap">
          <span>Manifesto JSON</span>
        </a>
        <a href="/ai/openapi.json" target="_blank" class="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap">
          <span>OpenAPI 3.1</span>
        </a>
        <a href="/ai/mcp.json" target="_blank" class="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap">
          <span>MCP Manifest</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Main Content Container -->
  <main class="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
    
    <!-- Hero / Identity Card -->
    <div class="rounded-2xl bg-slate-900 p-6 sm:p-8 border border-slate-800 shadow-lg space-y-5">
      <div class="max-w-3xl space-y-3">
        <div class="text-xs font-mono text-amber-400">
          Ecossistema N.O.V.A. · Interoperabilidade Pública
        </div>
        
        <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-100 font-mono">
          Utilize o N.O.V.A. e a Sophira β com sua IA
        </h2>
        
        <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
          Esta camada reúne contextos exportáveis, documentação pública e endpoints reais para modelos de linguagem e agentes externos. Comece copiando o contexto adequado para sua conversa ou consulte os recursos técnicos abaixo.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 text-xs font-mono">
        <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
          <span class="text-slate-400 block mb-1">Axioma Central</span>
          <span class="text-amber-300 font-semibold">"Nada é fora do Reflexo. Logo, nada existe sem custo estrutural."</span>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
          <span class="text-slate-400 block mb-1">${PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO}</span>
          <span class="text-cyan-300 font-semibold">"${PRINCIPIO_CAMPO_LOCAL_COERENCIA}"</span>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2.5">
          <div class="min-w-0">
            <span class="text-slate-400 block mb-1">Equação Fundamental</span>
            <span class="text-emerald-300 font-semibold">R ≈ E² = m²c⁴ (momentos R → E²)</span>
          </div>
          <img src="${SOPHIRA_BRAND_ASSETS.rrcSignature}" alt="Assinatura visual oficial R ≈ E² da RRC correspondente à Sophira β" class="w-12 h-12 rounded-lg aspect-square object-contain bg-[#020f35] border border-amber-500/30 shrink-0" />
        </div>
        <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
          <span class="text-slate-400 block mb-1">Integridade λ</span>
          <span class="text-sky-300 font-semibold">IA/Simulado λ → 0 / λ ≈ 0 · Humano λ > 0</span>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800 text-xs">
        <div class="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono font-bold text-slate-100">${PLATFORM_INTEROP_ROLES.interfaceMinima.name}</span>
            <a href="${PLATFORM_INTEROP_ROLES.interfaceMinima.url}" target="_blank" class="font-mono text-amber-400 hover:underline">Abrir →</a>
          </div>
          <p class="text-slate-300">${PLATFORM_INTEROP_ROLES.interfaceMinima.role}</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
          <div class="font-mono font-bold text-slate-100">${PLATFORM_INTEROP_ROLES.sophiraBeta.name}</div>
          <p class="text-slate-300">${PLATFORM_INTEROP_ROLES.sophiraBeta.role}</p>
        </div>
      </div>
    </div>

    <!-- 1. CAMADA HUMANA — CONTEXTOS POR PROFUNDIDADE E LINK -->
    <div class="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span class="text-xs font-mono text-amber-400 font-semibold">Uso Simples · Para qualquer chat de IA</span>
          <h3 class="text-xl sm:text-2xl font-bold font-mono text-slate-100 mt-0.5">
            Utilize a Sophira com sua IA
          </h3>
        </div>
        <div class="inline-flex items-center p-1 rounded-lg bg-slate-950 border border-slate-800 gap-1 self-start sm:self-auto" role="tablist">
          <button type="button" onclick="selectContextDepth('essencial')" id="tab-essencial" class="px-3 py-1.5 rounded-md text-xs font-mono font-semibold bg-amber-500 text-slate-950 cursor-pointer">Essencial</button>
          <button type="button" onclick="selectContextDepth('operacional')" id="tab-operacional" class="px-3 py-1.5 rounded-md text-xs font-mono font-semibold text-slate-300 hover:text-slate-100 cursor-pointer">Operacional</button>
          <button type="button" onclick="selectContextDepth('tecnico')" id="tab-tecnico" class="px-3 py-1.5 rounded-md text-xs font-mono font-semibold text-slate-300 hover:text-slate-100 cursor-pointer">Técnico</button>
        </div>
      </div>

      <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p id="contextDepthSummary" class="text-xs text-slate-300">N.O.V.A., RRC (R ≈ E² = m²c⁴), axioma, campo local de coerência e regime λ.</p>
          <button type="button" onclick="copySelectedContext()" id="copyContextBtn" class="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs cursor-pointer whitespace-nowrap shrink-0">
            Copiar Contexto Essencial
          </button>
        </div>
        <pre id="contextDepthPreview" class="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300 max-h-48 overflow-y-auto whitespace-pre-wrap break-words"></pre>
      </div>

      <!-- Link de Acesso Canônico e Botão Copiar -->
      <div class="space-y-2">
        <label class="block text-xs font-mono font-semibold text-slate-300">
          Endereço da instância e instrução sugerida:
        </label>
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input 
            type="text" 
            readonly 
            id="canonicalLinkInput"
            value="${hostUrl}" 
            class="flex-1 px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300 font-mono text-xs sm:text-sm select-all focus:outline-none focus:border-amber-400"
          />
          <button 
            type="button" 
            onclick="copyCanonicalLink()" 
            id="copyLinkBtn"
            class="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-mono font-semibold text-xs cursor-pointer whitespace-nowrap shrink-0"
          >
            Copiar Link
          </button>
          <button 
            type="button" 
            onclick="copySuggestedPrompt()" 
            id="copyPromptBtn"
            class="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-mono font-semibold text-xs cursor-pointer whitespace-nowrap shrink-0"
          >
            Copiar Instrução
          </button>
        </div>
        <div class="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-sans text-slate-300 leading-relaxed" id="suggestedPromptText">
          ${buildSuggestedPrompt(hostUrl)}
        </div>
      </div>

      <!-- Restrição de Integridade λ & Limitações -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-800 text-xs">
        <div class="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
          <div class="font-mono font-bold text-emerald-400">Regime humano (${COUPLING_INTEGRITY_PRINCIPLE.regimeHumano.simbolo})</div>
          <p class="text-slate-300 leading-relaxed">${COUPLING_INTEGRITY_PRINCIPLE.regimeHumano.descricao}</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
          <div class="font-mono font-bold text-sky-300">Regime artificial / simulado (${COUPLING_INTEGRITY_PRINCIPLE.regimeSimulado.simbolo})</div>
          <p class="text-slate-300 leading-relaxed">${COUPLING_INTEGRITY_PRINCIPLE.regimeSimulado.descricao}</p>
        </div>
      </div>

      <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans">
        <strong>Princípio de mediação e limitações:</strong> ${COUPLING_INTEGRITY_PRINCIPLE.principioMediacao} ${COUPLING_INTEGRITY_PRINCIPLE.escopoRestricao} ${COUPLING_INTEGRITY_PRINCIPLE.notaConformidadeExterna}
      </div>
    </div>

    <!-- URLs Oficiais & Suporte da API -->
    <div class="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h3 class="text-sm font-mono font-bold text-slate-100">
          Endereços Oficiais e Documentação Pública
        </h3>
        <span class="text-xs font-mono text-slate-400">
          Rotas GET públicas com leitura direta e CORS habilitado
        </span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <div class="text-[11px] text-amber-400 font-semibold">Endpoint Ativo SophiRa</div>
          <a href="${hostUrl}" target="_blank" class="text-xs font-bold text-slate-100 hover:text-amber-300 block truncate">
            ${hostUrl}
          </a>
          <p class="text-[11px] text-slate-400 font-sans">Instância funcional de interação reflexiva e API do Agente Sophira.</p>
        </div>

        <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <div class="text-[11px] text-slate-400 font-semibold">Endereço Oficial N.O.V.A.</div>
          <a href="https://ecossistema-n-o-v-a.ai.studio" target="_blank" class="text-xs font-bold text-slate-200 hover:text-amber-300 block truncate">
            https://ecossistema-n-o-v-a.ai.studio
          </a>
          <p class="text-[11px] text-slate-400 font-sans">URL pública oficial mantida para acesso direto e interoperabilidade.</p>
        </div>

        <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <div class="text-[11px] text-emerald-400 font-semibold">Documento Matriz Oficial (PDF)</div>
          <a href="${GUIA_PUBLICO_PDF_PATH}" target="_blank" class="text-xs font-bold text-slate-100 hover:text-emerald-300 block truncate">
            ECOSSISTEMA N.O.V.A. — Matriz (PDF)
          </a>
          <p class="text-[11px] text-slate-400 font-sans">Documento Matriz atualizado (23 páginas, logos oficiais, 5 selos das estruturas, Seções 9–10 e Mapa Mental).</p>
        </div>
      </div>
    </div>

    <!-- 2. CAMADA DA IA & 3. CAMADA DE EXECUÇÃO -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
      <div>
        <span class="text-xs font-mono text-amber-400 font-semibold">Uso Avançado · Descoberta e Execução</span>
        <h3 class="text-lg font-bold font-mono text-slate-100">
          Recursos Técnicos para Modelos e Agentes Externos
        </h3>
      </div>
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono">
        <a href="/llms.txt" target="_blank" class="text-amber-300 hover:underline">/llms.txt</a>
        <a href="/llms-full.txt" target="_blank" class="text-amber-300 hover:underline">/llms-full.txt</a>
        <a href="/ai/context" target="_blank" class="text-amber-300 hover:underline">/ai/context</a>
      </div>
    </div>

    <!-- Quick Access Hub for Agents -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <a href="/ai/manifest.json" target="_blank" class="p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-colors group">
        <div class="text-amber-400 font-mono font-bold text-sm mb-1 flex items-center justify-between">
          <span>/ai/manifest.json</span>
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </div>
        <p class="text-xs text-slate-400 leading-relaxed">
          Manifesto descritivo integral com identidade, papéis, módulos, rotas e restrição λ.
        </p>
      </a>

      <a href="/ai/openapi.json" target="_blank" class="p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-colors group">
        <div class="text-slate-100 font-mono font-bold text-sm mb-1 flex items-center justify-between">
          <span>/ai/openapi.json</span>
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </div>
        <p class="text-xs text-slate-400 leading-relaxed">
          Especificação OpenAPI 3.1.0 para importação em Actions, SDKs e frameworks.
        </p>
      </a>

      <a href="/ai/tools.json" target="_blank" class="p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-colors group">
        <div class="text-slate-100 font-mono font-bold text-sm mb-1 flex items-center justify-between">
          <span>/ai/tools.json</span>
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </div>
        <p class="text-xs text-slate-400 leading-relaxed">
          Catálogo de tools formatadas para OpenAI, Claude, Gemini e MCP.
        </p>
      </a>

      <a href="/ai/mcp.json" target="_blank" class="p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-colors group">
        <div class="text-slate-100 font-mono font-bold text-sm mb-1 flex items-center justify-between">
          <span>/ai/mcp.json</span>
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </div>
        <p class="text-xs text-slate-400 leading-relaxed">
          Manifesto MCP com tools, resources (incluindo Guia Público PDF) e prompts.
        </p>
      </a>
    </div>

    <!-- Available Public Modules Overview -->
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-bold font-mono text-slate-100">
          Módulos Registrados na Plataforma
        </h3>
        <span class="text-xs font-mono text-slate-400 tabular-nums">${manifest.modules.length} módulos</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        ${manifest.modules.map(mod => `
          <div class="p-5 rounded-xl bg-slate-900/80 border border-slate-800/90 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="text-sm font-bold font-mono text-slate-200">${mod.name}</h4>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">${mod.id}</span>
            </div>
            <p class="text-xs text-slate-400 leading-relaxed">${mod.description}</p>
            <div class="flex flex-wrap gap-1 pt-1">
              ${mod.capabilities.map(cap => `
                <span class="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300/90 border border-amber-500/20">
                  ${cap}
                </span>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Registered Tools & API Endpoints -->
    <div class="space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 class="text-lg font-bold font-mono text-slate-100">
            Ferramentas e Endpoints Disponíveis para Agentes de IA
          </h3>
          <p class="text-xs text-slate-400 mt-0.5">
            Rotas <code class="text-slate-200">GET</code> permitem leitura direta; rotas <code class="text-slate-200">POST</code> exigem envio de JSON por cliente HTTP, Function Calling ou MCP.
          </p>
        </div>
        <span class="text-xs font-mono text-slate-400 tabular-nums">${manifest.toolsAndEndpoints.length} ferramentas</span>
      </div>

      <div class="space-y-3">
        ${manifest.toolsAndEndpoints.map((tool) => `
          <div class="rounded-xl bg-slate-900 border border-slate-800 p-4 sm:p-5 space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="flex items-center flex-wrap gap-2">
                <span class="px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                  tool.http.method === 'POST' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                }">
                  ${tool.http.method}
                </span>
                <code class="text-xs sm:text-sm font-mono font-bold text-amber-300">${tool.http.path}</code>
                <span class="text-xs font-mono text-slate-400">(${tool.name})</span>
              </div>
              <div class="flex items-center gap-2 self-start sm:self-auto">
                <span class="text-[11px] font-mono text-slate-400">${tool.category}</span>
                <button
                  type="button"
                  onclick="copyEndpointUrl('${tool.http.path}', this)"
                  class="px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-mono cursor-pointer whitespace-nowrap"
                >
                  Copiar URL
                </button>
              </div>
            </div>

            <p class="text-xs text-slate-300 leading-relaxed">${tool.description}</p>

            <details class="text-xs font-mono group">
              <summary class="cursor-pointer text-slate-400 hover:text-slate-200 select-none py-1 flex items-center gap-1.5">
                <span class="text-amber-400">▶</span> Ver Schemas de Entrada e Saída
              </summary>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 pt-3 border-t border-slate-800">
                <div>
                  <div class="text-[11px] text-slate-400 mb-1 font-semibold">Input Schema:</div>
                  <pre class="p-3 rounded-lg bg-slate-950 border border-slate-800 overflow-x-auto text-[11px] text-emerald-300">${JSON.stringify(tool.inputSchema, null, 2)}</pre>
                </div>
                <div>
                  <div class="text-[11px] text-slate-400 mb-1 font-semibold">Output Schema:</div>
                  <pre class="p-3 rounded-lg bg-slate-950 border border-slate-800 overflow-x-auto text-[11px] text-sky-300">${JSON.stringify(tool.outputSchema, null, 2)}</pre>
                </div>
              </div>
            </details>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Universal Tool Dispatcher Code Snippet -->
    <div class="rounded-2xl bg-slate-900/90 p-6 border border-slate-800 space-y-4">
      <h3 class="text-base font-bold font-mono text-slate-100 flex items-center gap-2">
        <span>⚡ Despachante Universal de Execução para Agentes:</span>
        <code class="text-amber-300 text-xs sm:text-sm">POST /ai/tools/execute</code>
      </h3>
      <p class="text-xs text-slate-300 leading-relaxed">
        Agentes de IA podem executar qualquer uma das ferramentas registradas acima enviando uma requisição POST padronizada:
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div class="text-xs font-mono text-slate-400 mb-1">Exemplo de Requisição (JSON):</div>
          <pre class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-amber-200 overflow-x-auto">{
  "tool": "calculate_nar_cac",
  "arguments": {
    "coerencia": 0.85,
    "massa_causal": 0.6,
    "delta": 0.25,
    "nabla": 0.4,
    "lambda_acoplamento": 0.7
  }
}</pre>
        </div>

        <div>
          <div class="text-xs font-mono text-slate-400 mb-1">Exemplo de Resposta (JSON):</div>
          <pre class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto">{
  "success": true,
  "tool": "calculate_nar_cac",
  "result": {
    "regime_detectado": "LDC-II",
    "marcha_sugerida": "M2",
    "comando_sophira": "NORMAL",
    "tcf": 1.76,
    "salvaguarda_status": "PERMITIDO",
    "mensagem_salvaguarda": "Loop reflexivo validado com mediação humana (λ > 0)."
  }
}</pre>
        </div>
      </div>
    </div>

    <!-- Footer Notes & Citation -->
    <footer class="pt-6 border-t border-slate-800 text-xs font-mono text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <span>${CITACAO_OFICIAL}</span> • 
        <a href="${DOI_LINK}" target="_blank" class="text-amber-400 hover:underline ml-1">${DOI_LINK}</a>
        <p class="mt-2 text-[11px] font-sans text-slate-400 leading-relaxed max-w-4xl">${LICENCAS_OFICIAIS_TEXTO}</p>
      </div>
      <div>
        <span>Agente Sophira β • Ecossistema N.O.V.A.</span>
      </div>
    </footer>

  </main>

  <script>
    const INTEROP_CONTEXTS = ${JSON.stringify({
      essencial: buildExportableContext('essencial', hostUrl),
      operacional: buildExportableContext('operacional', hostUrl),
      tecnico: buildExportableContext('tecnico', hostUrl)
    })};
    const DEPTH_SUMMARIES = {
      essencial: 'N.O.V.A., RRC (R ≈ E² = m²c⁴), axioma, campo local de coerência e regime λ.',
      operacional: 'Inclui LDC I–III, lentes, PATI, 8 Marchas, 12 Pontos, Atlas e limites.',
      tecnico: 'Inclui formulações em Unicode, CAC e todos os endpoints públicos reais.'
    };
    const DEPTH_LABELS = { essencial: 'Essencial', operacional: 'Operacional', tecnico: 'Técnico' };
    let activeContextDepth = 'essencial';

    function selectContextDepth(depth) {
      activeContextDepth = depth;
      ['essencial', 'operacional', 'tecnico'].forEach((id) => {
        const btn = document.getElementById('tab-' + id);
        if (!btn) return;
        if (id === depth) {
          btn.className = 'px-3 py-1.5 rounded-md text-xs font-mono font-semibold bg-amber-500 text-slate-950 cursor-pointer';
        } else {
          btn.className = 'px-3 py-1.5 rounded-md text-xs font-mono font-semibold text-slate-300 hover:text-slate-100 cursor-pointer';
        }
      });
      const preview = document.getElementById('contextDepthPreview');
      const summary = document.getElementById('contextDepthSummary');
      const copyBtn = document.getElementById('copyContextBtn');
      if (preview) preview.textContent = INTEROP_CONTEXTS[depth] || '';
      if (summary) summary.textContent = DEPTH_SUMMARIES[depth] || '';
      if (copyBtn) copyBtn.textContent = 'Copiar Contexto ' + (DEPTH_LABELS[depth] || '');
    }

    function copySelectedContext() {
      const text = INTEROP_CONTEXTS[activeContextDepth] || '';
      navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('copyContextBtn');
        if (btn) {
          btn.textContent = 'Contexto Copiado';
          setTimeout(() => {
            btn.textContent = 'Copiar Contexto ' + (DEPTH_LABELS[activeContextDepth] || '');
          }, 2000);
        }
      });
    }

    function copyCanonicalLink() {
      const input = document.getElementById('canonicalLinkInput');
      if (input) {
        navigator.clipboard.writeText(input.value).then(() => {
          const btn = document.getElementById('copyLinkBtn');
          if (btn) {
            btn.textContent = 'Link Copiado';
            setTimeout(() => {
              btn.textContent = 'Copiar Link';
            }, 2000);
          }
        });
      }
    }

    function copySuggestedPrompt() {
      const textElem = document.getElementById('suggestedPromptText');
      if (textElem) {
        const raw = textElem.innerText || textElem.textContent || '';
        const text = raw.replace(/^"|"$/g, '').trim();
        navigator.clipboard.writeText(text).then(() => {
          const btn = document.getElementById('copyPromptBtn');
          if (btn) {
            btn.textContent = 'Instrução Copiada';
            setTimeout(() => {
              btn.textContent = 'Copiar Instrução';
            }, 2000);
          }
        });
      }
    }

    function copyEndpointUrl(path, btn) {
      const origin = (window.location && window.location.origin && window.location.origin !== 'null')
        ? window.location.origin
        : '${hostUrl}';
      const url = origin.replace(new RegExp('/+$'), '') + path;
      navigator.clipboard.writeText(url).then(() => {
        if (btn) {
          btn.textContent = 'Copiado';
          setTimeout(() => {
            btn.textContent = 'Copiar URL';
          }, 2000);
        }
      });
    }

    selectContextDepth('essencial');
  </script>
</body>
</html>`;
}

