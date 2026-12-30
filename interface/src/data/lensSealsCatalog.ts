export interface LensSealRecord {
  id: "pedra_prometheus" | "cmr" | "tres_corpos";
  order: 1 | 2 | 3;
  wikiPageId: "lente-prometheus" | "lente-cmr" | "lente-tres-corpos";
  name: string;
  shortName: string;
  subtitle?: string;
  axisLabel: string;
  question: string;
  imageRef: string;
  dimensions: { width: number; height: number };
  sourceRef: string;
}

export const LENS_SEALS_BANNER = {
  status: "official_image_available" as const,
  imageRef: "/assets/seals/lentes-gravitacionais-selos-3742a5b2.png",
  imageVersion: "matriz-3742a5b2-p4",
  dimensions: { width: 2048, height: 683, grid: "3x1" as const },
  pageRef: "p. 4",
  sourceRef:
    "ECOSSISTEMA_N.O.V.A.__matriz__3742a5b2.pdf · Seção 3.B (pp. 3–4, selos oficiais na p. 4)",
  note:
    "Faixa oficial consolidada dos 3 selos das Lentes Gravitacionais Informacionais (2048×683 PNG sem perdas, extraída da p. 4 da Matriz 3742a5b2) e 3 recortes individuais em /assets/seals/lentes/. As definições estruturais permanecem regidas pelo texto da Seção 3.B e da Wiki.",
} as const;

export const LENS_SEALS: readonly LensSealRecord[] = [
  {
    id: "pedra_prometheus",
    order: 1,
    wikiPageId: "lente-prometheus",
    name: "Pedra de Prometheus",
    shortName: "1 · Pedra de Prometheus",
    axisLabel: "CONTINUIDADE · TRANSFORMAÇÃO",
    question: "O que permanece quando a forma muda?",
    imageRef: "/assets/seals/lentes/01-pedra-de-prometheus.png",
    dimensions: { width: 683, height: 683 },
    sourceRef: LENS_SEALS_BANNER.sourceRef,
  },
  {
    id: "cmr",
    order: 2,
    wikiPageId: "lente-cmr",
    name: "CMR — Compatibilidade Métrica Ressonante",
    shortName: "2 · CMR",
    subtitle: "Compatibilidade Métrica Ressonante",
    axisLabel: "DIFERENÇA · REORGANIZAÇÃO",
    question: "O que acontece quando este sistema encontra atrito?",
    imageRef: "/assets/seals/lentes/02-cmr.png",
    dimensions: { width: 682, height: 683 },
    sourceRef: LENS_SEALS_BANNER.sourceRef,
  },
  {
    id: "tres_corpos",
    order: 3,
    wikiPageId: "lente-tres-corpos",
    name: "Lente dos Três Corpos",
    shortName: "3 · Três Corpos",
    axisLabel: "COEXISTÊNCIA · ESTABILIDADE",
    question: "Como diferentes forças legítimas coexistem?",
    imageRef: "/assets/seals/lentes/03-lente-dos-tres-corpos.png",
    dimensions: { width: 683, height: 683 },
    sourceRef: LENS_SEALS_BANNER.sourceRef,
  },
] as const;

export function getLensSealByWikiId(wikiPageId: string): LensSealRecord | undefined {
  return LENS_SEALS.find((seal) => seal.wikiPageId === wikiPageId);
}
