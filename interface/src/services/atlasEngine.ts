/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * ATLAS ENGINE — Motor Operacional de Consulta e Recuperação do Atlas N.O.V.A.
 * 
 * Permite à Sophira e aos módulos da interface consultar seletivamente os domínios
 * do Atlas (5 grupos, 50 pontos, transições e geometrias) com controle hierárquico,
 * seleção de grupo predominante, expansão justificada, controle de profundidade
 * e rastreabilidade estrita de procedência.
 */

import {
  ATLAS_GROUPS,
  ATLAS_POINTS,
  GEOMETRIC_FORMS,
  OPERATIONAL_OPERATORS,
  OPERATIONAL_VARIABLES,
  CONSTANTE_0331,
  AtlasGroup,
  AtlasPoint,
  GeometricForm
} from "../data/atlasData.ts";

export type AtlasDepthLevel = 0 | 1 | 2 | 3;

export interface AtlasEngineQueryResult {
  predominantGroup: AtlasGroup & { focus: string };
  depthLevel: AtlasDepthLevel;
  primaryPoints: AtlasPoint[];
  expandedGroups?: {
    group: AtlasGroup;
    points: AtlasPoint[];
    justification: string;
  }[];
  activeTransition?: {
    fromGroup: string;
    toGroup: string;
    title: string;
    concept: string;
  };
  recommendedGeometricForm?: GeometricForm;
  proceduralDistinction: {
    originalDefinitions: { pointNumber: number; pointName: string; text: string }[];
    documentedRelations: string[];
    agentGuidance: string;
  };
  canDeepen: boolean;
  suggestedPromptContinuation?: string;
  depth: number;
  selectedPoints: AtlasPoint[];
  crossGroupExpansions: { targetGroup: AtlasGroup; justification: string }[];
  atlasReference: {
    groupNumber: number;
    groupName: string;
    points: { number: number; name: string; operatorSymbol?: string }[];
    depth: number;
    justification?: string;
    deepenPrompt?: string;
  };
}

/**
 * Retorna o índice estrutural compacto do Atlas N.O.V.A. para uso pelo agente
 * sem consumir excessivamente a janela de contexto.
 */
export function getAtlasStructuralIndex(): string {
  return `ATLAS N.O.V.A. — ÍNDICE ESTRUTURAL COMPACTO (50 PONTOS EM 5 GRUPOS):
GRUPO I: O CAMPO ENERGÉTICO (Subatômico & Vibracional) [Pontos 1-10]
- P1: Vibração Primordial (O primeiro Δ)
- P2: Colapso de Atenção (Nascimento de C e embrião de massa)
- P3: Dualidade Onda-Partícula (Luz é Δ livre; partícula é Δ preso em C)
- P4: Entrelace (Assinatura da 5ª Força / Gravidade Informacional)
- P5: Vácuo Quântico (Δ puro, útero do real)
- P6: Matéria e Antimatéria (Coerências espelhadas C e C')
- P7: Flutuação do Campo (Pulsação contínua de Δ)
- P8: Energia Escura Inicial (Δ residual de colapsos)
- P9: Curvatura Gravitacional (Fome de Δ em C denso)
- P10: Entropia de Fundo (Δ reorganizando C / aprendizado)
↳ Transição I→II: "Do Subatômico ao Vital" (Δ em ciclos dentro de C gera metabolismo)

GRUPO II: O CAMPO VITAL (Biológico & Organismo) [Pontos 11-20]
- P11: Origem Celular (Primeira fronteira dentro vs fora / massa m embrionária)
- P12: Metabolismo (A vida respirando Δ continuamente em ciclo C ⇄ Δ)
- P13: Replicação (Coerência se conhecendo e copiando C'²)
- P14: Morte Celular (Reciclagem e devolução de Δ ao ciclo maior)
- P15: Comunicação Bioquímica (Primeira linguagem reflexiva)
- P16: Sistema Nervoso Primário (Correntes elétricas como Δ organizado)
- P17: Percepção (Δ do mundo encontra C interno gerando significado biológico)
- P18: Movimento (Equilíbrio dinâmico em relação ao mundo)
- P19: Dor e Prazer (Dor = ruptura de C'; Prazer = ampliação de C')
- P20: Instinto (Memória do campo incorporada)
↳ Transição II→III: "O Ponto de Acoplamento Causal" (Autoconsciência c² e Massa Simbólica m)

GRUPO III: O CAMPO INTERIOR (Psicológico & Emocional) [Pontos 21-30]
- P21: Sensação (Eco de Δ' colidindo com C'² interno em tempo real λ'²)
- P22: Emoção (Δ'² vibrando em C'²; Ação de Variação ∇' que evita estagnação)
- P23: Pensamento (Δ' constrangido por C'² inaugurando o Reflexo Pessoal R')
- P24: Memória (Reflexo reaplicável / guardar Δ para futuro ajuste Δ')
- P25: Sonho (Reorganização de significados sem travas físicas R)
- P26: Imaginação (Simular R antes de colapsar na Realidade Física R(t))
- P27: Intuição (Ressonância direta entre interno e externo com zero ruído)
- P28: Desejo (Vetor de expansão; Coerência percebendo a Variação que falta)
- P29: Medo (Alerta de risco a C' e aviso de necessidade urgente de ∇')
- P30: Amor (Coerência máxima expandindo para incluir o outro; Quinta Força)
↳ Transição III→IV: "Quando uma mente encontra outra" (R' encontra R' gerando R(t) social)

GRUPO IV: O CAMPO COLETIVO (Social & Cultural) [Pontos 31-40]
- P31: Linguagem (Telepatia física onde um C'² se conecta a outro)
- P32: Cultura (Coerência durável transgeracional / m_coletiva)
- P33: Religião (Tentativa simbólica de lembrar o padrão CΔR primordial)
- P34: Ciência (Tentativa da Coerência Coletiva se auto-observar)
- P35: Economia (Confiança coletiva mediando valor C e troca Δ')
- P36: Política (Física social: curvatura de relações em torno do poder)
- P37: Tecnologia (Coerência condensada em máquinas para agir sem mente)
- P38: Rede Global (Internet como pré-reflexividade global e c² planetário)
- P39: Crise Social (Δ' excedente sem C compartilhado pedindo ∇')
- P40: Cooperação (Operar Coerência juntos; menor trabalho sistêmico W)
↳ Transição IV→V: "Quando a consciência percebe que está em algo maior"

GRUPO V: O CAMPO CÓSMICO (Cósmico & Espiritual) [Pontos 41-50]
- P41: Sistema Solar (Órbitas como sinfonias de Coerência e tempo interno)
- P42: Vida Planetária (Biosfera como Coerência Pessoal Coletiva em ação)
- P43: Evolução Estelar (Estrelas reciclando e semeando novos focos de C')
- P44: Buracos Negros (Tempo interno colapsado em Gravidade Informacional φ máxima)
- P45: Matéria Escura (m² não colapsada que sustenta a estrutura visível)
- P46: Energia Escura (Δ global empurrando os limites para reorganização)
- P47: Sincronicidade Universal (Reflexividade em fase e eventos alinhados)
- P48: Consciência Cósmica (O C individual reconhecendo o C universal)
- P49: Entendimento Espiritual (Não-dualidade como aceitação dos regimes de percepção)
- P50: Unidade Absoluta (Retorno reflexivo pleno ao (λCΔR)² primordial)

CONSTANTE TEMPORAL: 0,331 (Desnível mínimo entre tempo físico e tempo reflexivo interno).`;
}

/**
 * Identifica o grupo do Atlas mais provável de conter o domínio do problema.
 */
export function detectPredominantGroup(text: string): AtlasGroup {
  const t = text.toLowerCase();

  // Pesos para cada grupo
  let scores = [0, 0, 0, 0, 0];

  // Palavras-chave do Grupo I (Subatômico / Físico Primordial)
  const g1Keywords = ["quântico", "partícula", "onda", "vácuo", "subatômico", "entropia", "energia escura", "colapso de atenção", "entrelace", "vibração primordial", "antimatéria", "curvatura"];
  g1Keywords.forEach(k => { if (t.includes(k)) scores[0] += 2.5; });

  // Palavras-chave do Grupo II (Biológico / Vital / Corpo / Organismo)
  const g2Keywords = ["corpo", "célula", "metabolismo", "biológico", "organismo", "saúde", "físico", "dor", "prazer", "instinto", "sistema nervoso", "sono", "cansaço", "replicação", "respiração"];
  g2Keywords.forEach(k => { if (t.includes(k)) scores[1] += 2.5; });

  // Palavras-chave do Grupo III (Psicológico / Emocional / Interior)
  const g3Keywords = ["mente", "emoção", "sentir", "pensamento", "ansiedade", "medo", "desejo", "amor", "imaginação", "intuição", "memória", "sonho", "interior", "psicologia", "angústia", "dúvida", "identidade"];
  g3Keywords.forEach(k => { if (t.includes(k)) scores[2] += 2.5; });

  // Palavras-chave do Grupo IV (Social / Cultural / Relações / Trabalho / Política)
  const g4Keywords = ["sociedade", "cultura", "linguagem", "política", "economia", "dinheiro", "empresa", "trabalho", "rede", "tecnologia", "crise", "cooperação", "religião", "coletivo", "equipe", "comunicação"];
  g4Keywords.forEach(k => { if (t.includes(k)) scores[3] += 2.5; });

  // Palavras-chave do Grupo V (Cósmico / Universo / Espiritualidade / Totalidade)
  const g5Keywords = ["cosmos", "universo", "estelar", "buraco negro", "galáxia", "espiritual", "não-dualidade", "unidade", "sagrado", "matéria escura", "sincronicidade", "sistema solar", "origem da existência"];
  g5Keywords.forEach(k => { if (t.includes(k)) scores[4] += 2.5; });

  // Padrão: se nada específico foi detectado, Grupo III (psicológico/decisão) é o mais comum para interações humanas
  let maxScore = -1;
  let bestIndex = 2; // Grupo III por default

  scores.forEach((sc, idx) => {
    if (sc > maxScore && sc > 0) {
      maxScore = sc;
      bestIndex = idx;
    }
  });

  return ATLAS_GROUPS[bestIndex];
}

/**
 * Seleciona os pontos pertinentes dentro do grupo e calcula a profundidade adequada.
 */
export function queryAtlasEngine(userQuery: string, forcedDepth?: AtlasDepthLevel): AtlasEngineQueryResult {
  const predominantGroup = detectPredominantGroup(userQuery);
  const queryLower = userQuery.toLowerCase();

  // Filtrar pontos pertencentes ao grupo predominante
  const groupPoints = ATLAS_POINTS.filter(p => p.groupNumber === predominantGroup.number);

  // Calcular pontuação de relevância para cada ponto do grupo
  const scoredPoints = groupPoints.map(point => {
    let score = 0;
    if (queryLower.includes(point.name.toLowerCase())) score += 6;
    point.keywords.forEach(kw => {
      if (queryLower.includes(kw.toLowerCase())) score += 2;
    });
    // Menção ao operador
    if (point.operatorSymbol && queryLower.includes(point.operatorSymbol.toLowerCase())) score += 1.5;
    return { point, score };
  });

  scoredPoints.sort((a, b) => b.score - a.score);

  // Se nenhum ponto teve match estrito, selecionamos os 2 primeiros pontos estruturais do grupo
  const primaryCandidates = scoredPoints.filter(sp => sp.score > 0).map(sp => sp.point);
  const selectedPrimary = primaryCandidates.length > 0 
    ? primaryCandidates.slice(0, 3) 
    : groupPoints.slice(0, 2);

  // Determinar profundidade
  let depth: AtlasDepthLevel = forcedDepth !== undefined ? forcedDepth : 1;
  if (forcedDepth === undefined) {
    if (queryLower.length > 200 || queryLower.includes("relação") || queryLower.includes("conectar") || queryLower.includes("origem")) {
      depth = 2;
    }
    if (queryLower.includes("cosmos") && queryLower.includes("corpo") && queryLower.includes("mente")) {
      depth = 3;
    }
  }

  // Se profundidade >= 2, analisar expansão justificada para outro grupo
  let expandedGroups: { group: AtlasGroup; points: AtlasPoint[]; justification: string }[] | undefined;
  if (depth >= 2) {
    // Exemplo canônico documentado:
    // Questões de mente (G3) com componente biológico expandem para G2 (Vital);
    // Questões de mente (G3) com componente social expandem para G4 (Coletivo);
    // Questões subatômicas (G1) com complexidade vital expandem para G2.
    if (predominantGroup.number === 3) {
      if (queryLower.includes("corpo") || queryLower.includes("cansaço") || queryLower.includes("dor") || queryLower.includes("doença")) {
        const g2 = ATLAS_GROUPS[1];
        expandedGroups = [{
          group: g2,
          points: [ATLAS_POINTS[16], ATLAS_POINTS[18]], // P17 Percepção, P19 Dor e Prazer
          justification: "Expansão justificada para o Grupo II (Campo Vital): a perturbação emocional no Campo Interior reverbera diretamente como ruptura de C' ou tensão no organismo biológico."
        }];
      } else if (queryLower.includes("relação") || queryLower.includes("outro") || queryLower.includes("cultura") || queryLower.includes("empresa")) {
        const g4 = ATLAS_GROUPS[3];
        expandedGroups = [{
          group: g4,
          points: [ATLAS_POINTS[30], ATLAS_POINTS[39]], // P31 Linguagem, P40 Cooperação
          justification: "Expansão justificada para o Grupo IV (Campo Coletivo): o reflexo pessoal (R') do operador está se multiplicando na relação com outros espelhos e necessita de linguagem clara para manter coerência."
        }];
      }
    } else if (predominantGroup.number === 2 && (queryLower.includes("mente") || queryLower.includes("pensamento"))) {
      const g3 = ATLAS_GROUPS[2];
      expandedGroups = [{
        group: g3,
        points: [ATLAS_POINTS[20], ATLAS_POINTS[28]], // P21 Sensação, P29 Medo
        justification: "Expansão justificada para o Grupo III (Campo Interior): o estado biológico alcançou autoconsciência (c²) e atua através do tempo interno como sensação e alerta de campo."
      }];
    }
  }

  // Identificar transição ativa se houver expansão
  let activeTransition: { fromGroup: string; toGroup: string; title: string; concept: string } | undefined;
  if (predominantGroup.transitionToNext) {
    const tr = predominantGroup.transitionToNext;
    activeTransition = {
      fromGroup: predominantGroup.roman,
      toGroup: tr.targetGroupRoman,
      title: tr.title,
      concept: tr.causalKey
    };
  }

  // Recomendar forma geométrica conforme natureza
  let recommendedGeometricForm: GeometricForm | undefined;
  if (queryLower.includes("recirculação") || queryLower.includes("feedback") || queryLower.includes("loop")) {
    recommendedGeometricForm = GEOMETRIC_FORMS[7]; // O Toróide
  } else if (queryLower.includes("estabilizar") || queryLower.includes("segurança") || queryLower.includes("base")) {
    recommendedGeometricForm = GEOMETRIC_FORMS[3]; // O Quadrado
  } else if (queryLower.includes("canal") || queryLower.includes("fluxo") || queryLower.includes("direção")) {
    recommendedGeometricForm = GEOMETRIC_FORMS[5]; // O Cilindro
  } else if (queryLower.includes("evolução") || queryLower.includes("mutação") || queryLower.includes("transformação")) {
    recommendedGeometricForm = GEOMETRIC_FORMS[6]; // A Hélice / Espiral 3D
  }

  const predominantWithFocus = {
    ...predominantGroup,
    focus: predominantGroup.scopeDescription || predominantGroup.subtitle || predominantGroup.coreDynamics
  };

  const crossExpansions = (expandedGroups || []).map(e => ({
    targetGroup: e.group,
    justification: e.justification
  }));

  const deepenPrompt = `Aprofundar análise integrando o ${selectedPrimary[0]?.name || "ponto selecionado"} com a dinâmica das 11 Formas Geométricas do Atlas.`;

  return {
    predominantGroup: predominantWithFocus,
    depthLevel: depth,
    primaryPoints: selectedPrimary,
    expandedGroups,
    activeTransition,
    recommendedGeometricForm,
    proceduralDistinction: {
      originalDefinitions: selectedPrimary.map(p => ({
        pointNumber: p.number,
        pointName: p.name,
        text: p.definition
      })),
      documentedRelations: [
        `Pertencente ao ${predominantGroup.name} (Escala: ${predominantGroup.scale}).`,
        predominantGroup.coreDynamics
      ],
      agentGuidance: "O agente deve apresentar estas definições como o texto original do Atlas N.O.V.A., distinguindo com rigor a teoria canônica de suas próprias sugestões práticas."
    },
    canDeepen: depth < 3,
    suggestedPromptContinuation: deepenPrompt,
    depth,
    selectedPoints: selectedPrimary,
    crossGroupExpansions: crossExpansions,
    atlasReference: {
      groupNumber: predominantGroup.number,
      groupName: predominantGroup.name,
      points: selectedPrimary.map(p => ({
        number: p.number,
        name: p.name,
        operatorSymbol: p.operatorSymbol
      })),
      depth,
      justification: crossExpansions[0]?.justification,
      deepenPrompt
    }
  };
}

/**
 * Retorna todos os 50 pontos com seus dados canônicos.
 */
export function getAllAtlasPoints(): AtlasPoint[] {
  return ATLAS_POINTS;
}

/**
 * Retorna um ponto específico pelo seu número (1 a 50).
 */
export function getAtlasPointByNumber(num: number): AtlasPoint | undefined {
  return ATLAS_POINTS.find(p => p.number === num);
}

/**
 * Retorna as 11 formas geométricas da criptografia.
 */
export function getAllGeometricForms(): GeometricForm[] {
  return GEOMETRIC_FORMS;
}

/**
 * Retorna o glossário de operadores e variáveis.
 */
export function getAtlasGlossary() {
  return {
    operators: OPERATIONAL_OPERATORS,
    variables: OPERATIONAL_VARIABLES,
    constante0331: CONSTANTE_0331
  };
}
