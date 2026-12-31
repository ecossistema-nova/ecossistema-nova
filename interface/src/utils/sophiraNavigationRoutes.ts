import { NavTabTarget, NavWikiLayer, NavExpandKind } from "../data/ecosystemNavigationData";

export interface SophiraRouteSuggestion {
  id: string;
  label: string;
  description: string;
  target:
    | { kind: "tab"; tab: NavTabTarget }
    | { kind: "moduleStep"; step: number }
    | { kind: "wiki"; layer: NavWikiLayer; pageId?: string }
    | { kind: "homeBlock"; elementId: string; expandKind: NavExpandKind }
    | { kind: "telemetry" };
}

interface RouteRule {
  id: string;
  label: string;
  description: string;
  patterns: RegExp[];
  target: SophiraRouteSuggestion["target"];
}

const ROUTE_RULES: RouteRule[] = [
  {
    id: "route-matrix",
    label: "Documento Matriz (Seções 1–10 + Mapa)",
    description: "Mapa estrutural central do ecossistema (23 páginas · versão 31c97da4)",
    patterns: [/documento\s+matriz/i, /se[cç][aã]o\s+(?:10|[1-9])/i, /por\s+onde\s+come[cç]ar/i, /ecossistema\s+n\.o\.v\.a/i],
    target: {
      kind: "homeBlock",
      elementId: "home-matrix-explorer",
      expandKind: "none",
    },
  },
  {
    id: "route-modules",
    label: "Módulos de Operação (Radar Δ → Fosso)",
    description: "Fluxo de triagem PATI e Travessia SDF",
    patterns: [/radar\s*[Δdelta]/i, /sala\s+circular/i, /compress[aã]o/i, /malha\s*(dos\s*)?12/i, /\bfosso\b/i, /\bpati\b/i, /\btravessia\b/i],
    target: {
      kind: "moduleStep",
      step: 0,
    },
  },
  {
    id: "route-simulator",
    label: "Simulador de Chassi (c¹–c⁴)",
    description: "Testar λ, Δ, carga térmica e amortecedores",
    patterns: [/simulador/i, /\bamortecedor/i, /carga\s+t[eé]rmica/i, /\bc[¹1]\b|\bc[⁴4]\b/i, /p_?carga|\bpac\b/i, /chassi/i],
    target: {
      kind: "homeBlock",
      elementId: "home_simulator",
      expandKind: "simulator",
    },
  },
  {
    id: "route-lenses",
    label: "Lentes Gravitacionais",
    description: "Pedra de Prometheus, CMR e Três Corpos",
    patterns: [/prometheus/i, /\bcmr\b/i, /tr[eê]s\s+corpos/i, /lentes?\s+gravitaciona/i],
    target: {
      kind: "wiki",
      layer: "lenses",
      pageId: "lentes-intro",
    },
  },
  {
    id: "route-atlas",
    label: "Atlas N.O.V.A. (50 Pontos)",
    description: "Cartografia em 5 Grupos e 11 Geometrias",
    patterns: [/\batlas\b/i, /50\s+pontos/i, /campo\s+(energ[eé]tico|vital|interior|coletivo|c[oó]smico)/i],
    target: {
      kind: "tab",
      tab: "atlas",
    },
  },
  {
    id: "route-marchas",
    label: "8 Portas de Entrada (M1–M8)",
    description: "Regimes operacionais normalizados (D8)",
    patterns: [/marcha\s*[m1-8]|marchas\s+d8|oito\s+marchas|m1\s*[-–—]\s*blindagem|m8\s*[-–—]\s*v[aá]cuo/i],
    target: {
      kind: "homeBlock",
      elementId: "home-eight-doors",
      expandKind: "none",
    },
  },
  {
    id: "route-specialized",
    label: "10 Usos Especializados (incl. F.A.C.I.)",
    description: "Roteiros práticos para aplicação em campo",
    patterns: [/10\s+usos/i, /f\.?a\.?c\.?i/i, /usos\s+especializados/i],
    target: {
      kind: "tab",
      tab: "specialized",
    },
  },
  {
    id: "route-protocols",
    label: "Protocolos na Wiki (F.A.S.E. & Saída)",
    description: "Procedimentos operacionais documentados",
    patterns: [/f\.?a\.?s\.?e/i, /protocolo\s+de\s+sa[ií]da/i, /protocolos\s+de\s+campo/i],
    target: {
      kind: "wiki",
      layer: "protocols",
    },
  },
  {
    id: "route-theory",
    label: "Teoria RRC & LDC I–III",
    description: "Formalização R ≈ E² na Home",
    patterns: [/\bldc\s*[i123]+\b/i, /\brrc\b/i, /relatividade\s+reflexiva/i, /r\s*[≈→]\s*e²/i],
    target: {
      kind: "homeBlock",
      elementId: "bloco_teoria",
      expandKind: "theory",
    },
  },
  {
    id: "route-doi",
    label: "Catálogo DOI (1–12)",
    description: "Acervo formal e publicações OSF",
    patterns: [/cat[aá]logo\s+doi|10\.17605|osf\.io|12\s+documentos/i],
    target: {
      kind: "tab",
      tab: "doi",
    },
  },
  {
    id: "route-interop",
    label: "Utilizar com sua IA & Guia Público",
    description: "Contextos prontos, /llms.txt e API REST",
    patterns: [/guia\s+p[uú]blico|api\s+p[uú]blica|openapi|interoperabilidade|ia\s+externa/i],
    target: {
      kind: "tab",
      tab: "interop",
    },
  },
];

export function identifySuggestedInterfaceRoutes(
  assistantText: string,
  maxRoutes = 3
): SophiraRouteSuggestion[] {
  if (!assistantText || !assistantText.trim()) return [];
  const matches: SophiraRouteSuggestion[] = [];
  for (const rule of ROUTE_RULES) {
    if (rule.patterns.some((rx) => rx.test(assistantText))) {
      matches.push({
        id: rule.id,
        label: rule.label,
        description: rule.description,
        target: rule.target,
      });
      if (matches.length >= maxRoutes) break;
    }
  }
  return matches;
}
