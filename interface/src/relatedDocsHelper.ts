/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { OSF_PROJETO_URL, getOsfDocumentUrl } from "./config/doiConfig.ts";

export interface RelatedDocument {
  id: string;
  docNumber: number;
  title: string;
  relation: string;
  url: string;
  wikiId?: string;
}

export const CANONICAL_12_DOCS: Array<{
  id: string;
  docNumber: number;
  title: string;
  url: string;
  wikiId: string;
  defaultRelation: string;
  keywords: string[];
  patterns: RegExp[];
}> = [
  {
    id: "doc-abstract",
    docNumber: 1,
    title: "1. Abstract Estendido — Mapa Estrutural do Ecossistema N.O.V.A.",
    url: getOsfDocumentUrl(1),
    wikiId: "doc-abstract",
    defaultRelation: "Apresenta a macro-arquitetura unificada do ecossistema, a singularidade portátil da coerência e o mapa que conecta manifestos, equações e ferramentas.",
    keywords: ["singularidade portatil", "freio regenerativo", "mapa do metro", "macro-arquitetura", "mapa estrutural", "indice de conexoes", "visao panoramica", "ecossistema unificado", "navegacao"],
    patterns: [
      /singularidade\s+port[aá]til/i,
      /freio\s+regenerativo/i,
      /mapa\s+(do\s+)?(metr[oô]|estrutural)/i,
      /macro[- ]?arquitetura/i,
      /ecossistema\s+(completo|unificado|n\.?o\.?v\.?a)/i,
      /\b(7h5sz|10\.17605)\b/i,
      /vis[aã]o\s+panor[aâ]mica/i
    ]
  },
  {
    id: "doc-guia-rapido",
    docNumber: 2,
    title: "2. Protocolo de Saída N.O.V.A. (Guia de Início Rápido)",
    url: getOsfDocumentUrl(2),
    wikiId: "doc-guia-rapido",
    defaultRelation: "Fornece os procedimentos mínimos para iniciar e encerrar ciclos de forma coerente e limpa, priorizando a ação prática e a soberania do operador.",
    keywords: ["protocolo de saida", "inicio rapido", "primeiros passos", "documento operacional minimo", "checklist de partida", "operar ciclos", "acao pragmatica", "m1/m2 inicial"],
    patterns: [
      /protocolo\s+de\s+sa[ií]da/i,
      /in[ií]cio\s+r[aá]pido/i,
      /documento\s+operacional\s+m[ií]nimo/i,
      /procedimentos?\s+m[ií]nimos?/i,
      /checklist/i,
      /primeira\s+interface\s+pr[aá]tica/i,
      /come[cç]ar\s+a\s+(operar|agir|praticar)/i
    ]
  },
  {
    id: "doc-guia-leitura",
    docNumber: 3,
    title: "3. Guia de Leitura Operacional — Caminho Mínimo e Admissão Linear",
    url: getOsfDocumentUrl(3),
    wikiId: "doc-guia-leitura",
    defaultRelation: "Estrutura a trilha sequencial e linear de admissão para assimilação progressiva dos conceitos com menor atrito cognitivo.",
    keywords: ["guia de leitura", "por onde comecar", "caminho minimo", "admissao linear", "rampa de aprendizado", "sequencia de leitura"],
    patterns: [
      /guia\s+de\s+leitura/i,
      /por\s+onde\s+(come[cç]o|come[cç]ar)/i,
      /admiss[aã]o\s+linear/i,
      /caminho\s+m[ií]nimo\s+de\s+leitura/i,
      /ordem\s+de\s+leitura/i,
      /rampa\s+de\s+aprendizado/i
    ]
  },
  {
    id: "doc-manifesto-01",
    docNumber: 4,
    title: "4. Manifesto N.O.V.A. 01 — 'Deus não joga, nós jogamos'",
    url: getOsfDocumentUrl(4),
    wikiId: "doc-manifesto-01",
    defaultRelation: "Fundamenta a postura ética, a soberania decisória do operador (λ > 0) e a jurisprudência de ação sob contingência e incerteza.",
    keywords: ["deus nao joga", "jurisprudencia", "postura operacional", "soberania", "tomada de risco", "vitimismo", "combate", "decisao"],
    patterns: [
      /deus\s+n[aã]o\s+joga/i,
      /jurisprud[eê]ncia/i,
      /postura\s+(operacional|[eé]tica|combativa)/i,
      /soberan(ia|o)\s+(decis[oó]ri[ao]|humana|do\s+operador)/i,
      /\b\u03bb\s*>\s*0\b/i,
      /quem\s+decide\s+qual\s+pergunta/i,
      /rejei[cç][aã]o\s+a(o)?\s+vitimismo/i,
      /tomada\s+de\s+risco/i
    ]
  },
  {
    id: "doc-manifesto-02",
    docNumber: 5,
    title: "5. Manifesto N.O.V.A. 02 — 'O reflexo é o primeiro ato divino, refletir é o segundo'",
    url: getOsfDocumentUrl(5),
    wikiId: "doc-manifesto-02",
    defaultRelation: "Desenvolve a fundamentação ontológica do reflexo como estrutura anterior à substância e instrumento para transcender a automação passiva.",
    keywords: ["primeiro ato divino", "refletir e o segundo", "ontologia", "metafisica", "espelho", "reflexo primordial", "mecanizacao existencial", "consciencia reflexiva"],
    patterns: [
      /primeiro\s+ato\s+divino/i,
      /refletir\s+[eé]\s+o\s+segundo/i,
      /o\s+reflexo\s+[eé]\s+o\s+primeiro/i,
      /fechamento\s+ontol[oó]gico/i,
      /espelho\s+(causal|da\s+consci[eê]ncia)/i,
      /mecaniza[cç][aã]o\s+existencial/i,
      /anterior\s+[aà]\s+pr[oó]pria\s+subst[aâ]ncia/i
    ]
  },
  {
    id: "doc-relatividade",
    docNumber: 6,
    title: "6. A Relatividade Reflexiva da Coerência (RRC) (R ≈ E²)",
    url: getOsfDocumentUrl(6),
    wikiId: "doc-relatividade",
    defaultRelation: "Consolida a formalização matemática das Leis da Dinâmica Causal (LDC I, II e III) e o cálculo do custo estrutural do reflexo.",
    keywords: ["rrc", "relatividade reflexiva da coerencia", "r ≈ e2", "r ≈ e²", "r -> e2", "r = e2", "ldc i", "ldc ii", "ldc iii", "mc2.mc2", "m2c4", "leis da dinamica causal", "custo estrutural", "auto-interacao"],
    patterns: [
      /\brrc\b/i,
      /relatividade\s+reflexiva\s+da\s+coer[eê]ncia/i,
      /ldc\s*(i|ii|iii)\b/i,
      /r\s*(=|→|->|≈|~)\s*e[²2]/i,
      /r\(t\)\s*=\s*mc[²2]/i,
      /r\(t\)[²2]\s*=\s*m[²2]c[⁴4]/i,
      /e[²2]\s*(equivale|≡|=)\s*m[²2]c[⁴4]/i,
      /leis?\s+da\s+din[aâ]mica\s+(da\s+coer[eê]ncia|causal)/i,
      /custo\s+estrutural/i,
      /axioma\s+do\s+reflexo/i,
      /eixo\s+causal/i
    ]
  },
  {
    id: "doc-kernel-bruto",
    docNumber: 7,
    title: "7. N.O.V.A. I, II, III, IV e Curso",
    url: getOsfDocumentUrl(7),
    wikiId: "doc-kernel-bruto",
    defaultRelation: "Reúne a massa bruta de registros históricos, transcrições e debates que deram origem ao arcabouço conceitual da arquitetura.",
    keywords: ["kernel bruto", "historico integral", "nova i, ii, iii, iv", "acervo original", "transcricoes", "anotacoes originais"],
    patterns: [
      /kernel\s+(documental|bruto)/i,
      /n\.?o\.?v\.?a\.?\s+(i,\s*ii,\s*iii|1,\s*2,\s*3)/i,
      /massa\s+bruta\s+de\s+dados/i,
      /hist[oó]rico\s+integral/i,
      /acervo\s+documental/i
    ]
  },
  {
    id: "doc-atlas",
    docNumber: 8,
    title: "8. Atlas N.O.V.A. — Relatividade Reflexiva",
    url: getOsfDocumentUrl(8),
    wikiId: "doc-atlas",
    defaultRelation: "Detalha a engenharia operacional da teoria, mapeando escalas de tempo, curvatura causal e calibragem dinâmica de campo.",
    keywords: ["atlas nova", "engenharia operacional", "escalas de tempo", "curvatura causal", "constante de atencao", "regimes dinamicos"],
    patterns: [
      /atlas\s+n\.?o\.?v\.?a/i,
      /engenharia\s+(operacional|pr[aá]tica)\s+da\s+teoria/i,
      /escalas?\s+de\s+tempo/i,
      /curvatura\s+causal/i,
      /constantes?\s+de\s+aten[cç][aã]o/i
    ]
  },
  {
    id: "doc-lentes-ldcs",
    docNumber: 9,
    title: "9. Lentes Gravitacionais e LDCs",
    url: getOsfDocumentUrl(9),
    wikiId: "doc-lentes-ldcs",
    defaultRelation: "Instrumenta a observação de sistemas complexos através das três lentes centrais (Prometheus, CMR, Três Corpos) e da triagem do atrito (Δ).",
    keywords: ["lentes gravitacionais", "pedra de prometheus", "cmr", "tres corpos", "atrito estrutural", "atrito instrumental", "atrito dissipativo", "radar delta"],
    patterns: [
      /lentes?\s+(gravitaciona(is|l)|informaciona(is|l))/i,
      /pedra\s+de\s+prometheus/i,
      /\bcmr\b|compatibilidade\s+m[eé]trica\s+ressonante/i,
      /tr[eê]s\s+corpos/i,
      /atrito\s+(estrutural|instrumental|dissipativo)/i,
      /\bdelta\b|\u0394\s*(estrutural|instrumental|dissipativo)/i,
      /radar\s+delta/i,
      /o\s+que\s+permanece\s+quando\s+a\s+forma\s+muda/i
    ]
  },
  {
    id: "doc-habilidades-amortecedores",
    docNumber: 10,
    title: "10. Habilidades Condicionadas e Amortecedores de Reflexividade",
    url: getOsfDocumentUrl(10),
    wikiId: "doc-habilidades-amortecedores",
    defaultRelation: "Aprofunda os protocolos de biosegurança cognitiva, regulação térmica de esforço (fórmula PAC) e proteção do chassi biológico (c¹).",
    keywords: ["amortecedores", "bioseguranca", "pac", "chassi", "c1", "estafa", "fadiga", "sobrecarga termica", "queima termica", "espontaneidade"],
    patterns: [
      /\bpac\b|p_\{?carga\}?/i,
      /chassi(\s+existencial|\s+biol[oó]gico)?/i,
      /bioseguran[cç]a\s+cognitiva/i,
      /amortecedores?\s+de\s+reflexividade/i,
      /sobrecarga\s+t[eé]rmica/i,
      /dissipa[cç][aã]o\s+t[eé]rmica/i,
      /hardware\s+c[¹1]/i,
      /estafa|fadiga\s+(cognitiva|de\s+material|existencial)/i,
      /queima\s+t[eé]rmica/i
    ]
  },
  {
    id: "doc-projeto-sdf",
    docNumber: 11,
    title: "11. Projeto SDF + Calculadora (CAC) — Sincronizador de Fase",
    url: getOsfDocumentUrl(11),
    wikiId: "doc-projeto-sdf",
    defaultRelation: "Descreve a materialização computacional da teoria, integrando o Sincronizador de Fase (SDF) e a telemetria da Calculadora CAC.",
    keywords: ["sdf", "sincronizador de fase", "cac", "calculadora de alta-reflexividade", "materializacao computacional", "telemetria", "acoplamento de fase"],
    patterns: [
      /\bsdf\b|sincronizador\s+de\s+fase/i,
      /\bcac\b|calculadora\s+de\s+alta[- ]reflexividade/i,
      /materializa[cç][aã]o\s+computacional/i,
      /acoplamento\s+de\s+fase/i,
      /telemetria(\s+de\s+campo)?/i,
      /fases?\s+\u03b8i/i
    ]
  },
  {
    id: "doc-sintese-regimes",
    docNumber: 12,
    title: "12. Síntese de Regimes Físicos no Modelo λCΔR",
    url: getOsfDocumentUrl(12),
    wikiId: "doc-sintese-regimes",
    defaultRelation: "Sintetiza os regimes operacionais das oito Marchas (D8) e as matrizes de acoplamento do modelo λCΔR em alta densidade informacional.",
    keywords: ["sintese de regimes", "modelo \u03bbcdr", "marchas d8", "m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "blindagem", "sustentabilidade", "regua"],
    patterns: [
      /s[ií]ntese\s+de\s+regimes/i,
      /modelo\s+[\u03bb\\lambda]c[\u0394\\delta]r/i,
      /marchas?\s+(d8|operaciona(is|l))/i,
      /\bm[1-8]\s*[-—]\s*(blindagem|sustentabilidade|r[eé]gua|estrutura[cç][aã]o|interven[cç][aã]o|fluxo|compress[aã]o|v[aá]cuo)/i,
      /motores\s+(normalizados|\u2248\s*r)/i,
      /coeficientes?\s+de\s+perda/i,
      /alta\s+densidade\s+informacional/i
    ]
  }
];

/**
 * Evaluates the content of SophiRa's produced response and returns 1 to 3 relevant documents
 * with custom, natural explanations based on what SophiRa actually answered.
 */
export function identifyRelatedDocuments(responseText: string): RelatedDocument[] {
  if (!responseText || typeof responseText !== "string" || responseText.trim().length < 15) {
    return [];
  }

  const text = responseText.toLowerCase();

  const scoredDocs = CANONICAL_12_DOCS.map(doc => {
    let score = 0;
    const matches: string[] = [];

    // 1. Regex patterns matching
    doc.patterns.forEach(regex => {
      if (regex.test(responseText)) {
        score += 35;
        matches.push(regex.source);
      }
    });

    // 2. Keyword exact matching
    doc.keywords.forEach(kw => {
      if (text.includes(kw.toLowerCase())) {
        score += 15;
      }
    });

    // Contextual scoring boosters based on specific high-signal concepts
    if (doc.id === "doc-relatividade") {
      if (text.includes("ldc") || text.includes("e²") || text.includes("e2") || text.includes("m²c⁴") || text.includes("mc²")) score += 25;
      if (text.includes("custo estrutural") || text.includes("inércia basal")) score += 20;
    }

    if (doc.id === "doc-habilidades-amortecedores") {
      if (text.includes("pac") || text.includes("chassi") || text.includes("fadiga") || text.includes("térmic") || text.includes("termic") || text.includes("estafa")) score += 30;
      if (text.includes("amortecedor") || text.includes("sobrecarga")) score += 20;
    }

    if (doc.id === "doc-lentes-ldcs") {
      if (text.includes("prometheus") || text.includes("cmr") || text.includes("três corpos") || text.includes("tres corpos")) score += 40;
      if (text.includes("atrito estrutural") || text.includes("atrito dissipativo") || text.includes("atrito instrumental")) score += 30;
      if (text.includes("radar delta") || text.includes("lente")) score += 15;
    }

    if (doc.id === "doc-sintese-regimes") {
      if (text.includes("marcha") || text.includes("d8") || text.includes("m1") || text.includes("m2") || text.includes("m3") || text.includes("m4") || text.includes("m5") || text.includes("m6") || text.includes("m7") || text.includes("m8")) score += 20;
      if (text.includes("blindagem") || text.includes("sustentabilidade")) score += 15;
    }

    if (doc.id === "doc-manifesto-01") {
      if (text.includes("soberania") || text.includes("jurisprudência") || text.includes("jurisprudencia") || text.includes("quem decide") || text.includes("vitimismo")) score += 30;
      if (text.includes("operador") && text.includes("decis")) score += 20;
    }

    if (doc.id === "doc-manifesto-02") {
      if (text.includes("ato divino") || text.includes("espelho") || text.includes("mecanização") || text.includes("mecanizacao") || text.includes("ontolog")) score += 30;
    }

    if (doc.id === "doc-projeto-sdf") {
      if (text.includes("sdf") || text.includes("sincronizador de fase") || text.includes("cac") || text.includes("calculadora")) score += 35;
    }

    if (doc.id === "doc-guia-rapido") {
      if (text.includes("início rápido") || text.includes("inicio rapido") || text.includes("primeiros passos") || text.includes("procedimentos mínimos") || text.includes("procedimento operacional")) score += 30;
    }

    if (doc.id === "doc-guia-leitura") {
      if (text.includes("guia de leitura") || text.includes("por onde começar") || text.includes("por onde comecar") || text.includes("admissão linear") || text.includes("trilha de leitura")) score += 30;
    }

    if (doc.id === "doc-abstract") {
      if (text.includes("macro-arquitetura") || text.includes("mapa estrutural") || text.includes("mapa do metrô") || text.includes("mapa do metro") || text.includes("ecossistema")) score += 20;
    }

    // Dynamic tailored explanation based on the response content
    let customizedRelation = doc.defaultRelation;
    if (doc.id === "doc-relatividade" && (text.includes("ldc") || text.includes("e²") || text.includes("e2") || text.includes("m²c⁴"))) {
      customizedRelation = "Fundamenta a dedução formal das Leis da Dinâmica Causal (LDC I–III) e o cálculo do custo estrutural abordados na resposta.";
    } else if (doc.id === "doc-habilidades-amortecedores" && (text.includes("pac") || text.includes("térmic") || text.includes("estafa") || text.includes("chassi"))) {
      customizedRelation = "Aprofunda a biosegurança cognitiva, regulação térmica de esforço (métrica PAC) e amortecedores para proteger o chassi biológico.";
    } else if (doc.id === "doc-lentes-ldcs" && (text.includes("prometheus") || text.includes("cmr") || text.includes("três corpos") || text.includes("atrito"))) {
      customizedRelation = "Detalha a instrumentação prática das lentes analíticas (Prometheus, CMR, Três Corpos) e a tipologia de atrito (Δ) destacada na análise.";
    } else if (doc.id === "doc-sintese-regimes" && (text.includes("marcha") || text.includes("d8") || text.includes("blindagem"))) {
      customizedRelation = "Apresenta a síntese dos regimes operacionais das oito Marchas (D8) e a calibração de parâmetros λCΔR recomendada.";
    } else if (doc.id === "doc-manifesto-01" && (text.includes("soberania") || text.includes("decisão") || text.includes("decisao") || text.includes("pergunta"))) {
      customizedRelation = "Fundamenta a postura ética, soberania decisória do operador e jurisprudência existencial diante da contingência de campo.";
    } else if (doc.id === "doc-projeto-sdf" && (text.includes("sdf") || text.includes("calculadora") || text.includes("sincronizador"))) {
      customizedRelation = "Descreve a materialização computacional do Sincronizador de Fase (SDF) e a telemetria da Calculadora CAC explorada na resposta.";
    }

    return {
      id: doc.id,
      docNumber: doc.docNumber,
      title: doc.title,
      relation: customizedRelation,
      url: doc.url,
      wikiId: doc.wikiId,
      score
    };
  });

  // Filter those with meaningful relevance score (threshold = 25)
  const relevant = scoredDocs
    .filter(d => d.score >= 25)
    .sort((a, b) => b.score - a.score);

  // Return top 1 to 2 (max 3 if very close high scores)
  if (relevant.length === 0) {
    // If the response is substantial but didn't trigger specific heavy terms, check if it's general ecosystem guidance
    if (text.includes("n.o.v.a") || text.includes("sophira") || text.includes("coerência") || text.includes("coerencia") || text.includes("regime")) {
      return [
        {
          id: "doc-guia-rapido",
          docNumber: 2,
          title: "2. Guia de Início Rápido — Documento Operacional Mínimo",
          relation: "Orienta a primeira interface limpa de atuação prática sem a necessidade de domínio prévio de todas as equações de campo.",
          url: getOsfDocumentUrl(2),
          wikiId: "doc-guia-rapido"
        },
        {
          id: "doc-abstract",
          docNumber: 1,
          title: "1. Abstract Estendido — Mapa Estrutural do Ecossistema",
          relation: "Fornece a visão panorâmica e o mapa de conexões entre os módulos e ferramentas do ecossistema.",
          url: getOsfDocumentUrl(1),
          wikiId: "doc-abstract"
        }
      ];
    }
    return [];
  }

  const topDocs = relevant.slice(0, relevant[0].score > 60 && relevant.length > 2 && relevant[2].score > 50 ? 3 : 2);
  
  return topDocs.map(d => ({
    id: d.id,
    docNumber: d.docNumber,
    title: d.title,
    relation: d.relation,
    url: d.url,
    wikiId: d.wikiId
  }));
}

/**
 * Helper to build the text string in the exact desired format:
 * [Resposta da SophiRa Beta]
 * 
 * Documentos relacionados:
 * [Documento] — [relação com a resposta]
 * [Ler documento]
 */
export function formatResponseWithRelatedDocs(responseText: string, docs: RelatedDocument[]): string {
  if (!docs || docs.length === 0) return responseText;

  const docsBlock = docs
    .map(d => `${d.title} — ${d.relation}\n[Ler documento]: ${d.url || OSF_PROJETO_URL}`)
    .join("\n\n");

  return `${responseText}\n\nDocumentos relacionados:\n${docsBlock}`;
}
