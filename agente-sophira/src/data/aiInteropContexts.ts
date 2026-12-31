import {
  AGENTE_SOPHIRA_CANONICAL_LINK,
  AXIOMA_CENTRAL,
  CITACAO_OFICIAL,
  DOI_LINK,
  INTERFACE_MINIMA_LINK,
  LICENCAS_OFICIAIS_TEXTO,
  PRINCIPIO_CAMPO_LOCAL_COERENCIA,
  PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO
} from './novaTheoryData';

export type InteropContextDepth = 'essencial' | 'operacional' | 'tecnico';

export const GUIA_PUBLICO_PDF_PATH = '/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf';

export const PLATFORM_INTEROP_ROLES = {
  interfaceMinima: {
    name: 'Interface N.O.V.A. Mínima',
    url: INTERFACE_MINIMA_LINK,
    role: 'Porta pública de apresentação, orientação e acesso aos recursos do ecossistema.'
  },
  sophiraBeta: {
    name: 'Sophira β',
    ecosystemPlace: 'N.O.V.A. · AGENTE ASSISTIDO / SOPHIRA · CIRCULAÇÃO',
    url: AGENTE_SOPHIRA_CANONICAL_LINK,
    role: 'Agente de navegação, explicação, calibração reflexiva e operacionalização assistida (não é a teoria RRC, não é a Interface Mínima e não decide pelo operador).'
  }
} as const;

export const EXTERNAL_VS_INTEGRATED_COHERENCE = {
  lugarDeclarado: 'N.O.V.A. · AGENTE ASSISTIDO / SOPHIRA · CIRCULAÇÃO',
  identidadeCompartilhada:
    'Sophira externa (leitura/interoperabilidade via endpoints públicos /ai, /llms.txt, /api/public/* e /api/sophira/chat) e Sophira integrada (interface web interativa nesta aplicação) compartilham a mesma identidade conceitual, as mesmas regras epistêmicas, os mesmos limites científicos e a mesma fonte comercial única (VITRINE_PRODUTOS).',
  naoEquivalenciaTecnica:
    'Compartilhar identidade conceitual e endpoints não significa equivalência operacional automática: a estabilidade e o comportamento da versão integrada dependem também da camada cliente (timeouts, tratamento de erros e interface), devendo ser verificados de forma independente.'
} as const;

export const CONCEPTUAL_TERMINOLOGICAL_FIDELITY_DIRECTIVE = {
  titulo: 'Diretriz Compartilhada — Fidelidade Conceitual e Terminológica',
  escopoCompartilhado:
    'Aplicada de forma independente à Interface N.O.V.A. e à Sophira conforme a identidade, finalidade e contexto operacional de cada uma; seu compartilhamento não implica equivalência entre as aplicações.',
  terminologiaOficial:
    'Priorize os termos, conceitos, nomenclaturas e linhas de raciocínio próprios do ecossistema N.O.V.A. quando pertinentes à interação, sem substituí-los desnecessariamente por expressões genéricas ou aproximadas.',
  referenciaDoiEConsulta:
    `Utilize o Abstract oficial publicado no DOI (${DOI_LINK}) como referência inicial para fundamentos e terminologia, consultando diretamente os documentos, anexos e materiais públicos disponíveis no DOI quando o contexto exigir maior precisão, sem depender apenas de memória prévia.`,
  comunicacaoEAcessibilidade:
    'Simplifique a explicação, não a identidade dos conceitos: apresente explicações claras, diretas e acessíveis preservando a nomenclatura oficial e os caminhos públicos de aprofundamento.'
} as const;

export const COUPLING_INTEGRITY_PRINCIPLE = {
  titulo: 'Contexto Compartilhado da RRC e Restrição de Integridade λ',
  regimeHumano: {
    simbolo: 'λ > 0',
    titulo: 'Regime humano',
    descricao:
      'O operador humano participa do campo local de coerência, possui autonomia decisória e responde pela mediação e pelas consequências de suas ações.'
  },
  regimeSimulado: {
    simbolo: 'λ → 0 / λ ≈ 0',
    titulo: 'Regime artificial ou simulado',
    descricao:
      'IAs, agentes artificiais e ambientes de simulação operam sob um regime de acoplamento tendente a zero em relação ao acoplamento causal próprio do operador humano, sem que isso represente ausência de processamento, estrutura, influência ou custo computacional.'
  },
  escopoRestricao:
    'A restrição de integridade não estabelece proibição universal de λ próximo de zero nem impõe λ > 0 a todo sistema simulado; sua finalidade é preservar a distinção entre processamento simulado e participação causal humana.',
  principioMediacao:
    'A IA pode observar, organizar, comparar, inferir, simular e auxiliar na operacionalização. A participação causal humana, a autonomia decisória e a responsabilidade pela ação permanecem atribuídas ao operador humano (λ > 0).',
  notaConformidadeExterna:
    'Este contexto orienta a interpretação por IAs externas, mas não garante nem afirma que sistemas de terceiros obrigatoriamente incorporarão ou obedecerão a estas diretrizes.'
} as const;

export interface InteropDepthPreset {
  id: InteropContextDepth;
  label: string;
  resumo: string;
  indicadoPara: string;
}

export const INTEROP_DEPTH_PRESETS: InteropDepthPreset[] = [
  {
    id: 'essencial',
    label: 'Essencial',
    resumo: 'N.O.V.A., RRC (R ≈ E² = m²c⁴), axioma, campo local de coerência e regime λ.',
    indicadoPara: 'Apresentar o N.O.V.A. rapidamente a qualquer chat de IA'
  },
  {
    id: 'operacional',
    label: 'Operacional',
    resumo: 'Inclui LDC I–III, lentes, PATI, 8 Marchas, 12 Pontos, Atlas e limites.',
    indicadoPara: 'Analisar situações, textos ou projetos usando os instrumentos N.O.V.A.'
  },
  {
    id: 'tecnico',
    label: 'Técnico',
    resumo: 'Inclui formulações em Unicode, TCF/CAC e todos os endpoints públicos reais.',
    indicadoPara: 'Conectar agentes com acesso web, APIs REST, OpenAPI, Tools ou MCP'
  }
];

export function buildSuggestedPrompt(baseOrigin: string = AGENTE_SOPHIRA_CANONICAL_LINK): string {
  const cleanOrigin = baseOrigin.replace(/\/$/, '');
  return `Quero utilizar o Ecossistema N.O.V.A. e a Sophira β como referência nesta tarefa. Consulte os recursos públicos disponíveis a partir de ${cleanOrigin} (começando por ${cleanOrigin}/ai/context, ${cleanOrigin}/llms.txt ou ${cleanOrigin}/ai/manifest.json, conforme suas capacidades de acesso). Opere respeitando a distinção de integridade λ: o processamento simulado/IA atua em λ → 0 / λ ≈ 0 (sem substituir a mediação humana), enquanto a autonomia decisória e a responsabilidade causal permanecem com o operador humano (λ > 0). Se você não conseguir acessar links ou executar requisições diretamente, informe essa limitação com clareza e utilize o contexto fornecido nesta conversa.`;
}

export function buildExportableContext(
  depth: InteropContextDepth,
  baseOrigin: string = AGENTE_SOPHIRA_CANONICAL_LINK
): string {
  const cleanOrigin = baseOrigin.replace(/\/$/, '');

  const essencialBlock = `# CONTEXTO ESSENCIAL — ECOSSISTEMA N.O.V.A. & SOPHIRA β

## 1. Identidade e Papéis das Plataformas
- Lugar na arquitetura: ${EXTERNAL_VS_INTEGRATED_COHERENCE.lugarDeclarado}
- Interface N.O.V.A. Mínima (${INTERFACE_MINIMA_LINK}): porta pública de apresentação, orientação e acesso aos recursos do ecossistema.
- Sophira β (${cleanOrigin}): agente assistido de navegação, explicação, calibração e operacionalização (distinta da teoria RRC e da Interface Mínima).
- Coerência Externa vs Integrada: ${EXTERNAL_VS_INTEGRATED_COHERENCE.identidadeCompartilhada} ${EXTERNAL_VS_INTEGRATED_COHERENCE.naoEquivalenciaTecnica}
- Fidelidade Conceitual e Terminológica: ${CONCEPTUAL_TERMINOLOGICAL_FIDELITY_DIRECTIVE.escopoCompartilhado} ${CONCEPTUAL_TERMINOLOGICAL_FIDELITY_DIRECTIVE.comunicacaoEAcessibilidade} Consulte o Abstract oficial e os materiais públicos no DOI (${DOI_LINK}) sempre que exigir maior precisão.
- Repositório e Citação Oficial: ${CITACAO_OFICIAL} | ${DOI_LINK}
- ${LICENCAS_OFICIAIS_TEXTO}

## 2. Núcleo da Relatividade Reflexiva da Coerência (RRC)
- Base Nuclear de Equivalência: R ≈ E² = m²c⁴ (admitindo momentos dinâmicos de projeção/fechamento R → E²).
- Axioma Central: "${AXIOMA_CENTRAL}"
- ${PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO}: "${PRINCIPIO_CAMPO_LOCAL_COERENCIA}"

## 3. As 6 Proposições Fundamentais (Guia Público)
1. Toda existência e interação envolvem custo estrutural.
2. Onde há processamento, há um campo local de relações de coerência.
3. Diferença e tensão (Δ) participam da organização estrutural e não equivalem automaticamente a erro ou ruptura.
4. Continuidade de um sistema não exclui transformação: um núcleo invariante (M) pode permanecer quando a forma muda.
5. Múltiplos centros de atração podem coexistir sem exigir colapso ou dominação mútua.
6. Sistemas transitam entre regimes: estática basal (LDC I), dinâmica temporal com acoplamento e oscilação (LDC II) e fechamento reflexivo de segunda ordem (LDC III).

## 4. Restrição de Integridade λ e Princípio de Mediação
- Regime humano (λ > 0): O operador humano participa do campo local de coerência, possui autonomia decisória e responde pela mediação e pelas consequências de suas ações.
- Regime artificial ou simulado (λ → 0 / λ ≈ 0): IAs, agentes artificiais e ambientes de simulação operam sob acoplamento tendente a zero em relação ao acoplamento causal próprio do operador humano — sem que isso represente ausência de processamento, estrutura, influência ou custo computacional.
- Escopo da restrição: Não impõe proibição universal de λ próximo de zero; preserva a distinção entre processamento simulado e participação causal humana.
- Mediação: A IA pode observar, organizar, comparar, inferir, simular e auxiliar na operacionalização. A autonomia decisória e a responsabilidade pela ação permanecem com o operador humano (Nota: sistemas externos recebem estas diretrizes como orientação, sem garantia técnica de conformidade automática).

## 5. Distinção Epistêmica e Limites
- Separe rigorosamente Dado (explícito na matéria/documento), Inferência (dedução lógica), Hipótese (possibilidade não formalizada) e Lacuna (o que falta; não inventar valores).
- Não confunda semelhança conceitual com equivalência matemática.
- O N.O.V.A. não dispõe de infraestrutura laboratorial experimental própria; implementações computacionais demonstram viabilidade lógica e operacional, não validação científica externa.`;

  if (depth === 'essencial') {
    return `${essencialBlock}

## 6. Referências de Entrada Rápida
- Guia Público (PDF): ${cleanOrigin}${GUIA_PUBLICO_PDF_PATH}
- Índice para LLMs: ${cleanOrigin}/llms.txt
- Documentação Integral (DOI OSF): ${DOI_LINK}`;
  }

  const operacionalBlock = `${essencialBlock}

## 6. Leis da Dinâmica Causal (LDC I, II e III) e Operadores
- LDC I (Estática Causal / Inércia Basal): R = C · mc² ± Δ = E²
- LDC II (Dinâmica Temporal com Acoplamento e Oscilação): R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc² · mc²
- LDC III (Aceleração Reflexiva Auto-Quadrada / Fechamento 2ª Ordem): R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ′ = m²c⁴
- Operadores: C (Coerência relativa), M (Massa/inércia causal), P (Projeção), R (Reflexo), ⇄ (Acoplamento P↔R / fechamento reflexivo), Δ (Variação/atrito: Estrutural, Instrumental, Dissipativo), ∇ (Gradiente de sentido), λ: → (Acoplamento entre configurações), λ′: ⇄ (Fechamento reflexivo da configuração), t: () (Campo de coerência local / dimensão temporal da configuração).

## 7. Instrumentos e Protocolos Públicos
- Lentes Gravitacionais Informacionais (Doc 09):
  • Pedra de Prometheus: identifica continuidade e núcleo invariante (M).
  • CMR (Compatibilidade Métrica Ressonante): distingue Δ Estrutural, Instrumental e Dissipativo na relação Δ ⇄ ∇.
  • Lente dos Três Corpos: analisa coexistência entre múltiplos polos legítimos (M · C · λ).
- Protocolo PATI (0 a 12): 13 etapas de leitura topológica informacional (nós, relações, fronteiras, lacunas) sem alucinação de dados.
- Leitura Topológica (Geometria do Campo): Ciclo Recorrente, Bloqueio de Conexão, Fronteira Mal Definida, Gargalo e Trajetória de Alto Custo.
- 8 Marchas Operacionais (M1 a M8) e Motores Normalizados (0,49 a 3,45 — Marcha ≠ λ e Marcha ≠ λ′):
  M1 Blindagem (0,49) · M2 Sustentação (0,56) · M3 Régua (0,66) · M4 Estrutura (0,75) · M5 Intervenção (1,81) · M6 Fluxo (2,42) · M7 Compressão (2,57) · M8 Vácuo/Nóstos (3,45).
- Distinção λ/λ′ (Matriz §9): λ e λ′ são notações referentes à mesma grandeza; diferenciar co-presença no campo, acoplamento de λ/λ′ e dinâmicas de 1ª a 4ª potência.
- 5 Estruturas Operacionais (Matriz §10): Radar Δ (radar_delta) detecta; Sala Circular (sala_circular) regula; Câmara de Compressão (camara_compressao) comprime; Malha dos 12 Pontos (malha_12_pontos) sustenta e permite transmutar; Fosso (fosso) dissipa.
- Malha dos 12 Pontos (Doc 10): 6 Fixadores (R prévio, M, R em interação, R pós-², R → E², ∇) e 6 Pontes (λ inicial, P, ⇄, Δ, ², λ′), com Habilidades Condicionadas e Amortecedores.
- Atlas N.O.V.A. (Doc 08): 5 Grupos (Campo Energético, Vital, Interior, Coletivo, Cósmico), 50 Pontos, 11 Formas Geométricas e Constante Reflexiva 0,331.

## 8. Distinção Institucional e Pós-Pagamento
- A exploração teórica e o diálogo com a Sophira β são livres; não simule serviços comerciais pagos (F.A.C.I. / F.A.S.E.) dentro do chat.
- Apoio voluntário (Chave Pix treorianova@gmail.com, seção específica na Interface N.O.V.A. Mínima) é opcional, não condiciona acesso e não se confunde com F.A.C.I. ou F.A.S.E.`;

  if (depth === 'operacional') {
    return `${operacionalBlock}

## 9. Recursos Públicos de Consulta
- Guia Público (PDF): ${cleanOrigin}${GUIA_PUBLICO_PDF_PATH}
- Contexto Markdown Integral: ${cleanOrigin}/ai/context
- Corpus Completo (Markdown): ${cleanOrigin}/llms-full.txt`;
  }

  return `${operacionalBlock}

## 9. Camada Computacional e Métrica CAC (Doc 11 & Doc 12)
- Taxa de Coerência de Campo (TCF): TCF = (C · (λ + 0,1) · (1 + λ′)) / (Δ + 0,05)
- Regra de cálculo: Quando houver parâmetros numéricos fornecidos pelo operador, calcule explicitamente; quando ausentes, declare a análise como conceitual/estimativa e liste as lacunas sem inventar números.
- Salvaguarda CAC: C = 0 ou acoplamento nulo sem variação sinaliza estagnação reflexiva (BLOQUEIO_ESTATICIDADE).

## 10. Endpoints Reais de Interoperabilidade (Host: ${cleanOrigin})
### Descoberta, Especificação e Contexto (GET — acesso direto)
- Portal Interativo & Negociação JSON/HTML: ${cleanOrigin}/ai
- Manifesto Descritivo de IA: ${cleanOrigin}/ai/manifest.json
- Especificação OpenAPI 3.1.0: ${cleanOrigin}/ai/openapi.json
- Catálogo Universal de Tools (OpenAI / Anthropic / Gemini / MCP): ${cleanOrigin}/ai/tools.json
- Manifesto MCP (Model Context Protocol): ${cleanOrigin}/ai/mcp.json
- Guia Técnico Markdown para LLMs: ${cleanOrigin}/ai/context
- Índice Padrão LLMs: ${cleanOrigin}/llms.txt
- Corpus Teórico Completo (Markdown): ${cleanOrigin}/llms-full.txt
- Guia Público Oficial (PDF): ${cleanOrigin}${GUIA_PUBLICO_PDF_PATH}

### Consulta Estruturada (GET JSON — acesso direto)
- Corpus Estruturado: ${cleanOrigin}/api/public/corpus
- Catálogo das 8 Marchas: ${cleanOrigin}/api/public/marchas
- Malha dos 12 Pontos: ${cleanOrigin}/api/public/12-pontos
- Etapas PATI (0–12): ${cleanOrigin}/api/public/pati

### Execução e Processamento (POST JSON — requer cliente HTTP/Tools)
- Sincronizador NAR / Calculadora CAC: POST ${cleanOrigin}/api/nar/sincronizar
  Body JSON: { "coerencia": 0..1, "massa_causal": 0..1, "delta": 0..1, "nabla": 0..1, "lambda_acoplamento": 0..1, "lambda_prime": 0..1 }
- Chat Reflexivo Sophira β: POST ${cleanOrigin}/api/sophira/chat
  Body JSON: { "message": "string", "marcha": "M1..M8", "regime": "LDC-I|LDC-II|LDC-III", "mode": "standard|pati|mpw" }
- Despachante Universal de Tools: POST ${cleanOrigin}/ai/tools/execute
  Body JSON: { "tool": "sophira_chat|calculate_nar_cac|get_theory_corpus|get_marchas_catalog|get_12_points|get_pati_protocol|check_ecosystem_doi|get_faci_catalog|validate_faci_order|check_faci_status_by_nsu", "arguments": {} }

## 11. Pré-requisitos e Limitações de Integração
- Rotas GET públicas suportam leitura direta e CORS liberado (*).
- Rotas POST exigem que a IA externa possua suporte a requisições HTTP POST, Function Calling ou MCP; chats que apenas navegam links (sem POST) devem ler /llms.txt, /llms-full.txt ou /ai/context.
- Instâncias artificiais/simuladas operam em λ → 0 / λ ≈ 0 e não substituem a mediação humana (λ > 0).`;
}

export interface InteropResourceGroup {
  id: 'descoberta' | 'documentacao' | 'apis';
  titulo: string;
  diferenca: string;
  items: {
    label: string;
    path: string;
    method: 'GET' | 'POST' | 'PDF' | 'DOI';
    descricao: string;
    external?: boolean;
  }[];
}

export const INTEROP_RESOURCE_GROUPS: InteropResourceGroup[] = [
  {
    id: 'descoberta',
    titulo: 'Manifesto, Tools e Especificações (IA / Desenvolvedores)',
    diferenca: 'Endpoints GET padronizados para descoberta automática de capacidades por agentes e SDKs.',
    items: [
      {
        label: 'Portal de Descoberta (/ai)',
        path: '/ai',
        method: 'GET',
        descricao: 'Página técnica com visão consolidada de módulos, schemas e endpoints.'
      },
      {
        label: 'Manifesto de IA (/ai/manifest.json)',
        path: '/ai/manifest.json',
        method: 'GET',
        descricao: 'Metadados do ecossistema, axiomas, papéis das plataformas e catálogo completo.'
      },
      {
        label: 'OpenAPI 3.1.0 (/ai/openapi.json)',
        path: '/ai/openapi.json',
        method: 'GET',
        descricao: 'Contrato HTTP formal para importação em Actions, SDKs e agentes.'
      },
      {
        label: 'Catálogo Tools (/ai/tools.json)',
        path: '/ai/tools.json',
        method: 'GET',
        descricao: 'Definições de funções compatíveis com OpenAI, Claude, Gemini e MCP.'
      },
      {
        label: 'Manifesto MCP (/ai/mcp.json)',
        path: '/ai/mcp.json',
        method: 'GET',
        descricao: 'Declaração de tools, resources e prompts no padrão Model Context Protocol.'
      }
    ]
  },
  {
    id: 'documentacao',
    titulo: 'Documentação e Contextos para Modelos de Linguagem',
    diferenca: 'Arquivos de texto/PDF prontos para leitura direta por IAs sem necessidade de chamadas POST.',
    items: [
      {
        label: 'Índice llms.txt (/llms.txt)',
        path: '/llms.txt',
        method: 'GET',
        descricao: 'Mapa compacto de descoberta para indexadores e modelos de linguagem.'
      },
      {
        label: 'Corpus Completo (/llms-full.txt)',
        path: '/llms-full.txt',
        method: 'GET',
        descricao: 'Texto integral estruturado da RRC, LDC I–III, Marchas, PATI e 12 Pontos.'
      },
      {
        label: 'Guia Técnico de Contexto (/ai/context)',
        path: '/ai/context',
        method: 'GET',
        descricao: 'Instruções completas em Markdown com regras epistêmicas e de integridade λ.'
      },
      {
        label: 'Documento Matriz Oficial (PDF)',
        path: GUIA_PUBLICO_PDF_PATH,
        method: 'PDF',
        descricao: 'Documento Matriz oficial atualizado do Ecossistema N.O.V.A. (22 páginas, com logos oficiais, 5 selos das estruturas, Seções 9 e 10 e Mapa Mental).'
      },
      {
        label: 'Repositório Científico OSF (DOI)',
        path: DOI_LINK,
        method: 'DOI',
        descricao: 'Registro bibliográfico oficial (10.17605/OSF.IO/7H5SZ) com os manuscritos.',
        external: true
      }
    ]
  },
  {
    id: 'apis',
    titulo: 'Endpoints Públicos de Consulta e Execução',
    diferenca: 'Rotas GET retornam JSON diretamente; rotas POST exigem envio de payload JSON por cliente HTTP ou ferramenta.',
    items: [
      {
        label: 'Corpus JSON (/api/public/corpus)',
        path: '/api/public/corpus',
        method: 'GET',
        descricao: 'Retorna metadados oficiais, regime λ e Markdown completo em JSON.'
      },
      {
        label: 'Marchas / 12 Pontos / PATI (/api/public/marchas)',
        path: '/api/public/marchas',
        method: 'GET',
        descricao: 'Consulte também /api/public/12-pontos e /api/public/pati em JSON.'
      },
      {
        label: 'Calculadora CAC (POST /api/nar/sincronizar)',
        path: '/api/nar/sincronizar',
        method: 'POST',
        descricao: 'Calcula TCF, detecta regime LDC, sugere Marcha e verifica salvaguardas.'
      },
      {
        label: 'Chat Reflexivo (POST /api/sophira/chat)',
        path: '/api/sophira/chat',
        method: 'POST',
        descricao: 'Processa consulta sob Marcha M1–M8, regime LDC e modo Padrão, PATI ou MPW.'
      },
      {
        label: 'Despachante Universal (POST /ai/tools/execute)',
        path: '/ai/tools/execute',
        method: 'POST',
        descricao: 'Executa qualquer ferramenta declarada em /ai/tools.json via JSON { tool, arguments }.'
      }
    ]
  }
];
