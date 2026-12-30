import { DOI_CANONICO, DOI_URL } from "../config/doiConfig.ts";
import { LENS_SEALS, LENS_SEALS_BANNER } from "./lensSealsCatalog.ts";

export type Mesh12Category = "Fixador" | "Ponte";

export interface Mesh12PointRecord {
  /** Identificador único estável da arquitetura. */
  id: string;
  /** Ordem canônica na Malha (1 a 12). */
  order: number;
  /** Código operacional de nó (N01 a N12). */
  code: string;
  /** Chave de compatibilidade com os formulários e endpoints existentes. */
  formKey:
    | "rPrevio"
    | "massaM"
    | "rInteracao"
    | "rPosQuadrado"
    | "rE2"
    | "nablaEstabilizado"
    | "lambdaInicial"
    | "projecaoP"
    | "acoplamento"
    | "deltaVariacao"
    | "elevReflexiva"
    | "lambdaLinha";
  /** Nome canônico conforme o Documento Matriz. */
  name: string;
  /** Notação canônica exatamente como consta na Seção 10.5 (pp. 17–18). */
  notation: string;
  /** Divisão estrutural: Fixador (continuidade) ou Ponte (transmutação). */
  category: Mesh12Category;
  /** Subgrupo funcional conforme a Matriz. */
  categoryGroup: "Continuidade estrutural" | "Transmutação estrutural";
  /** Descrição funcional literal/fiel à Seção 10.5 do Documento Matriz. */
  description: string;
  /** Palavras-chave para recuperação semântica e lexical. */
  keywords: string[];
  /** Identificadores de pontos relacionados na Malha. */
  relations: string[];
  /** Legenda impressa na arte visual do selo (quando diferir em redação do texto da Seção 10.5). */
  sealImageLegend?: string;
  /** Referência visual do selo individual oficial (PNG extraído sem perdas da p. 16 da Matriz 40feae49). */
  sealVisualRef: string;
  /** Versão ou estado da referência visual do selo. */
  sealVisualVersion: string;
  /** Selo oficial da estrutura-mãe na qual o ponto está contido. */
  parentStructureSealId: "malha_12_pontos";
  /** Contextos de utilização operacional e documental. */
  contexts: string[];
  /** Origem documental rastreável. */
  sourceRef: string;
}

export const MATRIX_SOURCE_VERSION = {
  id: "matriz-3742a5b2-23p",
  title: "ECOSSISTEMA N.O.V.A.",
  subtitle: "O que tentamos demonstrar, como fazemos e onde aprofundar",
  pdfPath: "/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__3742a5b2.pdf",
  sha256Prefix: "3742a5b2",
  totalPages: 23,
  doi: DOI_CANONICO,
  doiUrl: DOI_URL,
  authorRef: "Silva, Matheus A. G. D. (2025). A Relatividade Reflexiva da Coerência. OSF.",
  previousPdfRef:
    "/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__570749e1.pdf (22p, versão anterior sem os 3 selos das Lentes Gravitacionais Informacionais na p. 4; substituído como fonte ativa)",
  lensSealsBanner: {
    status: LENS_SEALS_BANNER.status,
    imageRef: LENS_SEALS_BANNER.imageRef,
    imageVersion: LENS_SEALS_BANNER.imageVersion,
    dimensions: LENS_SEALS_BANNER.dimensions,
    pageRef: LENS_SEALS_BANNER.pageRef,
    individualRefs: LENS_SEALS.map((s) => ({
      id: s.id,
      name: s.name,
      wikiPageId: s.wikiPageId,
      imageRef: s.imageRef,
    })),
    note: LENS_SEALS_BANNER.note,
  },
  sealFamilyStatus: "official_image_available" as const,
  sealFamilyImageRef: "/assets/seals/malha-12-pontos-selos-40feae49.png",
  sealFamilyImageVersion: "matriz-3742a5b2-p17",
  sealFamilyImageDimensions: { width: 2048, height: 1536, grid: "4x3", tileSize: 512 },
  sealFamilyNote:
    "Imagem oficial consolidada dos 12 selos da Malha (idêntica byte a byte à p. 17 do Documento Matriz 3742a5b2, 2048×1536 PNG, grade 4×3). O selo da estrutura-mãe 'Malha dos 12 Pontos' permanece na faixa das 5 estruturas (p. 14). A faixa oficial dos 3 selos das Lentes Gravitacionais Informacionais foi incorporada na p. 4 (2048×683 PNG).",
  officialSources: [
    {
      role: "Documento Matriz (porta de entrada, 3 selos das Lentes na p. 4, 5 estruturas na p. 14 e 12 selos da Malha na p. 17)",
      ref: "/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__3742a5b2.pdf",
      pages: 23,
    },
    {
      role: "Imagem oficial consolidada dos 3 Selos das Lentes Gravitacionais Informacionais (grade 3×1)",
      ref: "/assets/seals/lentes-gravitacionais-selos-3742a5b2.png",
      pages: null,
    },
    {
      role: "Imagem oficial consolidada dos 12 Selos da Malha (grade 4×3)",
      ref: "/assets/seals/malha-12-pontos-selos-40feae49.png",
      pages: null,
    },
    {
      role: "Abstract Estendido (Doc. 1 — Macro-arquitetura e DOI oficial)",
      ref: DOI_URL,
      pages: null,
    },
    {
      role: "Abstract / Fundamentação RRC (Doc. 6 — R ≈ E² e LDC I–III)",
      ref: DOI_URL,
      pages: null,
    },
    {
      role: "Guia de Leitura Operacional (Doc. 3 — Caminho mínimo)",
      ref: DOI_URL,
      pages: null,
    },
  ],
} as const;

export const MESH12_CANONICAL_RULES = [
  "A Malha dos 12 Pontos é uma topologia funcional constituída por seis Fixadores (continuidade estrutural) e seis Pontes (transmutação estrutural); não representa doze etapas psicológicas, fases cronológicas ou escala de desenvolvimento pessoal.",
  "Conforme a Seção 9.2 da Matriz (pp. 10–11), λ e λ′ são notações referentes à mesma grandeza nesta formulação — 'λ inicial' e 'λ′' descrevem posições/papéis funcionais distintos na Malha sem criar duas grandezas independentes.",
  "As Oito Marchas (M1–M8, valores 0,49 a 3,45) são motores e portas de entrada distintos tanto de λ/λ′ quanto dos 12 Pontos da Malha e das 5 estruturas operacionais (Radar Δ, Sala Circular, Câmara de Compressão, Malha dos 12 Pontos, Fosso).",
  "Os Fixadores sustentam continuidade; as Pontes permitem transmutação. A avaliação considera sustentação em fixadores reais, excesso de pontes sem suporte, saturação dos fixadores, concentração de carga, conversão de Δ em ∇ e preservação de invariantes.",
  "As definições operacionais derivam do texto canônico da Matriz (Seção 10.5, pp. 17–19), nunca exclusivamente da aparência visual de símbolos ou selos.",
] as const;

const SOURCE_PP17_19 =
  "ECOSSISTEMA_N.O.V.A.__matriz__3742a5b2.pdf · Seção 10.5 (pp. 17–19)";

export const MESH12_CATALOG: readonly Mesh12PointRecord[] = [
  // FIXADORES — CONTINUIDADE ESTRUTURAL (1–6)
  {
    id: "malha_01_r_previo",
    order: 1,
    code: "N01",
    formKey: "rPrevio",
    name: "R prévio",
    notation: "R prévio",
    category: "Fixador",
    categoryGroup: "Continuidade estrutural",
    description: "configuração de realidade anterior à interação considerada.",
    keywords: ["r prévio", "r previo", "realidade anterior", "configuração prévia", "lastro", "n01", "fixador 1", "fixadores"],
    relations: ["malha_02_m", "malha_03_r_interacao", "malha_07_lambda_inicial"],
    sealImageLegend: "Configuração anterior à interação considerada.",
    sealVisualRef: "/assets/seals/pontos/01-r-previo.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Diagnóstico pré-interação", "Comparação antes/depois"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_02_m",
    order: 2,
    code: "N02",
    formKey: "massaM",
    name: "M",
    notation: "M",
    category: "Fixador",
    categoryGroup: "Continuidade estrutural",
    description: "massa estrutural persistente que participa da configuração.",
    keywords: ["m", "massa", "massa estrutural", "massa persistente", "inércia", "inercia", "n02", "fixador 2"],
    relations: ["malha_01_r_previo", "malha_03_r_interacao", "malha_08_p"],
    sealVisualRef: "/assets/seals/pontos/02-m.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Avaliação de lastro e capacidade de absorção", "Relação com Fosso (dissipação de massa não recorrente)"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_03_r_interacao",
    order: 3,
    code: "N03",
    formKey: "rInteracao",
    name: "R em interação",
    notation: "R em interação",
    category: "Fixador",
    categoryGroup: "Continuidade estrutural",
    description: "configuração resultante das relações e acoplamentos em operação.",
    keywords: ["r em interação", "r em interacao", "r interação", "r interacao", "relações em operação", "acoplamentos em operação", "n03", "fixador 3"],
    relations: ["malha_01_r_previo", "malha_02_m", "malha_09_troca", "malha_10_delta"],
    sealVisualRef: "/assets/seals/pontos/03-r-em-interacao.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Leitura de relações ativas", "Articulação com Radar Δ"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_04_r_pos_2",
    order: 4,
    code: "N04",
    formKey: "rPosQuadrado",
    name: "R pós-²",
    notation: "R pós-²",
    category: "Fixador",
    categoryGroup: "Continuidade estrutural",
    description: "configuração após o processamento reflexivo.",
    keywords: ["r pós-²", "r pos-2", "r pós 2", "r pos 2", "pós-reflexo", "pos-reflexo", "processamento reflexivo", "n04", "fixador 4"],
    relations: ["malha_03_r_interacao", "malha_11_quadrado", "malha_05_r_e2"],
    sealVisualRef: "/assets/seals/pontos/04-r-pos-2.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Síntese após operação de segunda ordem (²)"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_05_r_e2",
    order: 5,
    code: "N05",
    formKey: "rE2",
    name: "R → E²",
    notation: "R → E²",
    category: "Fixador",
    categoryGroup: "Continuidade estrutural",
    description: "relação entre realidade reorganizada e expansão cumulativa.",
    keywords: ["r → e²", "r -> e2", "r→e²", "r e2", "expansão cumulativa", "expansao cumulativa", "realidade reorganizada", "n05", "fixador 5"],
    relations: ["malha_04_r_pos_2", "malha_06_nabla_estabilizado", "malha_12_lambda_linha"],
    sealVisualRef: "/assets/seals/pontos/05-r-e2.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Acompanhamento de expansão e custo estrutural (RRC)"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_06_nabla_estabilizado",
    order: 6,
    code: "N06",
    formKey: "nablaEstabilizado",
    name: "∇ estabilizado",
    notation: "∇ estabilizado",
    category: "Fixador",
    categoryGroup: "Continuidade estrutural",
    description: "reorganização que alcançou estabilidade suficiente para sustentar continuidade.",
    keywords: ["∇ estabilizado", "nabla estabilizado", "nabla", "∇", "conversão de delta", "estabilidade suficiente", "sustentar continuidade", "n06", "fixador 6"],
    relations: ["malha_05_r_e2", "malha_10_delta", "malha_12_lambda_linha"],
    sealVisualRef: "/assets/seals/pontos/06-nabla-estabilizado.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Verificação de conversão Δ → ∇", "Consolidação de continuidade"],
    sourceRef: SOURCE_PP17_19,
  },

  // PONTES — TRANSMUTAÇÃO ESTRUTURAL (7–12)
  {
    id: "malha_07_lambda_inicial",
    order: 7,
    code: "N07",
    formKey: "lambdaInicial",
    name: "λ inicial",
    notation: "λ inicial",
    category: "Ponte",
    categoryGroup: "Transmutação estrutural",
    description: "condição inicial de acoplamento e ativação.",
    keywords: ["λ inicial", "lambda inicial", "acoplamento inicial", "ativação", "ativacao", "n07", "ponte 1", "pontes"],
    relations: ["malha_01_r_previo", "malha_08_p", "malha_12_lambda_linha"],
    sealVisualRef: "/assets/seals/pontos/07-lambda-inicial.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Início de acoplamento — mesma grandeza λ/λ′ (Seção 9.2 da Matriz)"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_08_p",
    order: 8,
    code: "N08",
    formKey: "projecaoP",
    name: "P",
    notation: "P",
    category: "Ponte",
    categoryGroup: "Transmutação estrutural",
    description: "projeção, tentativa (impulso).",
    keywords: ["p", "projeção", "projecao", "tentativa", "impulso", "projeção p", "projecao p", "n08", "ponte 2"],
    relations: ["malha_07_lambda_inicial", "malha_02_m", "malha_09_troca"],
    sealVisualRef: "/assets/seals/pontos/08-p.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Leitura de pressão e processamento na Sala Circular"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_09_troca",
    order: 9,
    code: "N09",
    formKey: "acoplamento",
    name: "⇄",
    notation: "⇄",
    category: "Ponte",
    categoryGroup: "Transmutação estrutural",
    description: "relação reflexiva entre percepção e reflexão.",
    keywords: ["⇄", "troca", "percepção e reflexão", "percepcao e reflexao", "relação reflexiva", "acoplamento", "n09", "ponte 3"],
    relations: ["malha_08_p", "malha_03_r_interacao", "malha_10_delta"],
    sealVisualRef: "/assets/seals/pontos/09-troca.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Articulação percepção ⇄ reflexão nas LDC II–III"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_10_delta",
    order: 10,
    code: "N10",
    formKey: "deltaVariacao",
    name: "Δ",
    notation: "Δ",
    category: "Ponte",
    categoryGroup: "Transmutação estrutural",
    description: "variação que coloca a configuração sob teste.",
    keywords: ["Δ", "∆", "delta", "variação", "variacao", "atrito", "sob teste", "n10", "ponte 4"],
    relations: ["malha_09_troca", "malha_03_r_interacao", "malha_11_quadrado", "malha_06_nabla_estabilizado"],
    sealVisualRef: "/assets/seals/pontos/10-delta.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Conexão com Radar Δ e Lente CMR"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_11_quadrado",
    order: 11,
    code: "N11",
    formKey: "elevReflexiva",
    name: "²",
    notation: "²",
    category: "Ponte",
    categoryGroup: "Transmutação estrutural",
    description: "operação reflexiva de segunda ordem.",
    keywords: ["²", "segunda ordem", "operação reflexiva", "operacao reflexiva", "elevação", "elevacao", "()²", "n11", "ponte 5"],
    relations: ["malha_10_delta", "malha_04_r_pos_2", "malha_12_lambda_linha"],
    sealVisualRef: "/assets/seals/pontos/11-quadrado.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Diferenciação entre processamento simples e reflexão de 2ª ordem"],
    sourceRef: SOURCE_PP17_19,
  },
  {
    id: "malha_12_lambda_linha",
    order: 12,
    code: "N12",
    formKey: "lambdaLinha",
    name: "λ′",
    notation: "λ′",
    category: "Ponte",
    categoryGroup: "Transmutação estrutural",
    description: "fechamento reflexivo, reorganização e seleção da configuração resultante.",
    keywords: ["λ′", "λ'", "lambda linha", "lambda prima", "fechamento reflexivo", "seleção da configuração", "n12", "ponte 6"],
    relations: ["malha_07_lambda_inicial", "malha_11_quadrado", "malha_05_r_e2", "malha_06_nabla_estabilizado"],
    sealVisualRef: "/assets/seals/pontos/12-lambda-linha.png",
    sealVisualVersion: "matriz-3742a5b2-p17",
    parentStructureSealId: "malha_12_pontos",
    contexts: ["Módulo 4 (Malha dos 12 Pontos)", "Fechamento reflexivo — mesma grandeza λ/λ′ (Seção 9.2 da Matriz)"],
    sourceRef: SOURCE_PP17_19,
  },
] as const;

export const MESH12_FIXADORES = MESH12_CATALOG.filter((p) => p.category === "Fixador");
export const MESH12_PONTES = MESH12_CATALOG.filter((p) => p.category === "Ponte");

export function getMesh12PointById(id: string): Mesh12PointRecord | undefined {
  return MESH12_CATALOG.find(
    (p) => p.id === id || p.formKey === id || p.code.toLowerCase() === id.toLowerCase()
  );
}

/**
 * Identifica um ou mais pontos da Malha dos 12 Pontos mencionados em uma consulta em linguagem natural.
 * Preserva cautela para não disparar falsos positivos em letras isoladas ("m", "p").
 */
export function findMesh12PointsInQuery(rawQuery: string): Mesh12PointRecord[] {
  const q = String(rawQuery || "").toLowerCase().replace(/λ'/g, "λ′");
  const matches: Mesh12PointRecord[] = [];
  const add = (p: Mesh12PointRecord) => {
    if (!matches.some((m) => m.id === p.id)) matches.push(p);
  };

  if (/r\s*pr[eé]vio|n01\b|fixador\s*1\b/i.test(q)) add(MESH12_CATALOG[0]);
  if (/\bmassa\s+m\b|\bmassa\s+estrutural\b|\bmassa\s+persistente\b|\bponto\s*2\b.*malha|malha.*\bm\b|n02\b|fixador\s*2\b/i.test(q)) add(MESH12_CATALOG[1]);
  if (/r\s*(?:em\s*)?intera[cç][aã]o|n03\b|fixador\s*3\b/i.test(q)) add(MESH12_CATALOG[2]);
  if (/r\s*p[oó]s[-\s]*[²2]|r\s*pos[-\s]*quadrado|n04\b|fixador\s*4\b/i.test(q)) add(MESH12_CATALOG[3]);
  if (/r\s*(?:→|->)\s*e[²2]|expans[aã]o\s+cumulativa|n05\b|fixador\s*5\b/i.test(q)) add(MESH12_CATALOG[4]);
  if (/(?:∇|nabla)\s*estabilizado|n06\b|fixador\s*6\b/i.test(q)) add(MESH12_CATALOG[5]);

  if (/(?:λ|lambda)\s*inicial|n07\b|ponte\s*1\b/i.test(q)) add(MESH12_CATALOG[6]);
  if (/proje[cç][aã]o\s*(?:p\b|\(tentativa)|tentativa\s*\(impulso\)|ponte\s+p\b|\bp\b(?=.*(?:malha|ponte|proje[cç][aã]o|impulso))|n08\b|ponte\s*2\b/i.test(q)) add(MESH12_CATALOG[7]);
  if (/⇄|percep[cç][aã]o\s+e\s+reflex[aã]o|n09\b|ponte\s*3\b/i.test(q)) add(MESH12_CATALOG[8]);
  if (/(?:[Δ∆]|delta)\s*(?:varia[cç][aã]o|na\s+malha|ponte|sob\s+teste)|n10\b|ponte\s*4\b/i.test(q)) add(MESH12_CATALOG[9]);
  if (/operação reflexiva de segunda ordem|operacao reflexiva de segunda ordem|segunda\s+ordem\s*\([²2]\)|ponte\s*(?:[²2]|5\b)|\(\s*\)[²2]|n11\b|eleva[cç][aã]o\s+reflexiva/i.test(q)) add(MESH12_CATALOG[10]);
  if (/(?:λ|lambda)\s*(?:′|linha|prima)|fechamento\s+reflexivo|n12\b|ponte\s*6\b/i.test(q)) add(MESH12_CATALOG[11]);

  return matches;
}

/**
 * Resumo estruturado para prompts e contexto operacional da Sophira Integrada.
 */
export const MESH12_PROMPT_CONTEXT = `
FONTE CANÔNICA ATIVA — DOCUMENTO MATRIZ (${MATRIX_SOURCE_VERSION.sha256Prefix}, ${MATRIX_SOURCE_VERSION.totalPages} páginas, DOI ${DOI_CANONICO}):
Malha dos 12 Pontos de Acoplamento Reflexivo (Seção 10.5, pp. 17–19) — topologia funcional de sustentação e transformação (NÃO são etapas psicológicas nem fases cronológicas):
- Fixadores (Continuidade estrutural — 6):
${MESH12_FIXADORES.map((p) => `  ${p.order}. ${p.notation}: ${p.description}`).join("\n")}
- Pontes (Transmutação estrutural — 6):
${MESH12_PONTES.map((p) => `  ${p.order}. ${p.notation}: ${p.description}${p.sealImageLegend ? ` [Legenda na arte visual do selo: "${p.sealImageLegend}"]` : ""}`).join("\n")}
REGRAS DE RIGOR (Seções 9 e 10.5 da Matriz):
- λ e λ′ são notações referentes à mesma grandeza nesta formulação: 'λ inicial' (ponte 7) e 'λ′' (ponte 12) não devem ser inventadas como grandezas independentes.
- Distinga rigorosamente Fixadores (continuidade), Pontes (transmutação), Oito Marchas M1–M8 (motores normalizados 0,49–3,45) e as 5 Estruturas Operacionais (Radar Δ, Sala Circular, Câmara de Compressão, Malha dos 12 Pontos, Fosso).
- Referências visuais oficiais disponíveis na Matriz 3742a5b2: 3 selos das Lentes Gravitacionais Informacionais (${LENS_SEALS_BANNER.imageRef}, p. 4 + 3 recortes em /assets/seals/lentes/), grade consolidada dos 12 selos da Malha (${MATRIX_SOURCE_VERSION.sealFamilyImageRef}, p. 17), e faixa das 5 estruturas operacionais (p. 14). Baseie toda definição no texto estruturado da Matriz, nunca em interpretação visual improvisada.
`.trim();
