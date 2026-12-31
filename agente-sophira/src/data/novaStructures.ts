import { MarchaType } from '../types';

export type NovaStructureId =
  | 'radar_delta'
  | 'sala_circular'
  | 'camara_compressao'
  | 'malha_12_pontos'
  | 'fosso';

export interface NovaStructureSpec {
  structure_id: NovaStructureId;
  ordem: number;
  nome: string;
  subtitulo: string;
  perguntaCentral: string;
  funcao: string;
  sintese: string;
  officialSealPath: string;
  accentClass: string;
  borderClass: string;
  bgClass: string;
  detalhes: string[];
  sequencia?: string;
}

export const NOVA_MATRIZ_PDF_PATH = '/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf';

/**
 * Ativos visuais oficiais extraídos diretamente do Documento Matriz atualizado
 * (ECOSSISTEMA N.O.V.A. — 23 páginas, versão 31c97da4 com prancha dos 3 selos das Lentes Gravitacionais na p. 4,
 * 5 selos das estruturas na p. 14 e prancha dos 12 selos da Malha na p. 17).
 * Preservar cores, proporções e composição originais.
 */
export const SOPHIRA_BRAND_ASSETS = {
  logo: '/assets/branding/sophira_beta_logo.jpg',
  rrcSignature: '/assets/branding/sophira_beta_rre2.jpg',
  novaEmblem: '/assets/branding/nova_emblem.jpg',
  novaInstitutional: '/assets/branding/nova_institutional.jpg',
  lentes3SealsSheet: '/assets/selos-lentes/lentes_3_selos_oficial.png',
  structuresBanner: '/assets/branding/structures_banner.jpg',
  malha12SealsSheet: '/assets/selos-malha/malha_12_selos_oficial.png',
} as const;

/**
 * As 5 estruturas operacionais complementares conforme a Seção 10
 * do Documento Matriz oficial atualizado (ECOSSISTEMA N.O.V.A. — 23 páginas).
 * Os selos oficiais PNG estão publicados em /public/assets/selos/.
 */
export const NOVA_OPERATIONAL_STRUCTURES: NovaStructureSpec[] = [
  {
    structure_id: 'radar_delta',
    ordem: 1,
    nome: 'Radar Δ',
    subtitulo: 'Detecção de atrito',
    perguntaCentral: 'Onde está o atrito?',
    funcao:
      'Identificar diferenças, perturbações, ruídos, inconsistências, custos ocultos, fragilidades de regime e pontos de saturação antes de consolidar interpretação.',
    sintese: 'Detecta o atrito relevante.',
    officialSealPath: '/assets/selos/radar_delta.png',
    accentClass: 'text-amber-300',
    borderClass: 'border-amber-500/35',
    bgClass: 'bg-amber-500/10',
    detalhes: [
      'Ruídos e inconsistências',
      'Custos ocultos e fragilidades de regime',
      'Pontos de saturação e alterações de campo',
    ],
  },
  {
    structure_id: 'sala_circular',
    ordem: 2,
    nome: 'Sala Circular',
    subtitulo: 'Avaliação e regulação causal',
    perguntaCentral: 'Vale o processamento?',
    funcao:
      'Avaliar se determinado processamento possui coerência, recorrência e valor suficientes para justificar seu custo estrutural em cinco colunas simultâneas.',
    sintese: 'Regula o campo e a viabilidade.',
    officialSealPath: '/assets/selos/sala_circular.png',
    accentClass: 'text-cyan-300',
    borderClass: 'border-cyan-500/35',
    bgClass: 'bg-cyan-500/10',
    detalhes: [
      'Centro (Soberania)',
      'Malha (Distribuição)',
      'Fosso (Dissipação consciente)',
      'Câmara de Compressão (Redução de complexidade)',
      'Porta Externa (Meta executável)',
    ],
  },
  {
    structure_id: 'camara_compressao',
    ordem: 3,
    nome: 'Câmara de Compressão',
    subtitulo: 'Redução estrutural',
    perguntaCentral: 'Qual é a menor estrutura que explica a maior parte do campo?',
    funcao:
      'Converter complexidade em uma estrutura mínima capaz de explicar e orientar o campo observado sem eliminar relações essenciais.',
    sintese: 'Comprime complexidade em estrutura utilizável.',
    officialSealPath: '/assets/selos/camara_compressao.png',
    accentClass: 'text-purple-300',
    borderClass: 'border-purple-500/35',
    bgClass: 'bg-purple-500/10',
    sequencia: 'Complexidade → Estrutura → Axioma → Regra Operacional',
    detalhes: [
      'Conjunto de elementos envolvidos',
      'Relações que sustentam sua organização',
      'Princípio ou invariante que permanece',
      'Regra operacional extraída',
    ],
  },
  {
    structure_id: 'malha_12_pontos',
    ordem: 4,
    nome: 'Malha dos 12 Pontos',
    subtitulo: 'Topologia de sustentação e transformação',
    perguntaCentral: 'O que sustenta isso?',
    funcao:
      'Mapear as coordenadas causais que sustentam continuidade (6 fixadores) e permitem transmutação (6 pontes) sem tratar os pontos como etapas psicológicas ou cronológicas.',
    sintese: 'Sustenta continuidade e permite transmutar.',
    officialSealPath: '/assets/selos/malha_12_pontos.png',
    accentClass: 'text-emerald-300',
    borderClass: 'border-emerald-500/35',
    bgClass: 'bg-emerald-500/10',
    detalhes: [
      '6 Fixadores: R prévio, M, R em interação, R pós-², R → E², ∇ estabilizado',
      '6 Pontes: λ inicial, P, ⇄, Δ, ², λ′',
    ],
  },
  {
    structure_id: 'fosso',
    ordem: 5,
    nome: 'Fosso',
    subtitulo: 'Dissipação controlada',
    perguntaCentral: 'O que pode ser descartado sem perda estrutural?',
    funcao:
      'Impedir que elementos sem recorrência, sustentação ou retorno estrutural continuem acumulando massa desnecessariamente.',
    sintese: 'Dissipa o que não precisa acumular massa.',
    officialSealPath: '/assets/selos/fosso.png',
    accentClass: 'text-slate-200',
    borderClass: 'border-slate-500/40',
    bgClass: 'bg-slate-800/70',
    detalhes: [
      'Massa não recorrente e redundância',
      'Ruído residual e processos sem retorno',
      'Eventos que não precisam virar estrutura permanente',
    ],
  },
];

export const NOVA_OPERATIONAL_STRUCTURES_MAP: Record<NovaStructureId, NovaStructureSpec> = {
  radar_delta: NOVA_OPERATIONAL_STRUCTURES[0],
  sala_circular: NOVA_OPERATIONAL_STRUCTURES[1],
  camara_compressao: NOVA_OPERATIONAL_STRUCTURES[2],
  malha_12_pontos: NOVA_OPERATIONAL_STRUCTURES[3],
  fosso: NOVA_OPERATIONAL_STRUCTURES[4],
};

export const NOVA_STRUCTURES_SYNTHESIS =
  'Radar Δ detecta; Sala Circular regula; Câmara comprime; Malha sustenta e permite transmutar; Fosso dissipa.';

export const NOVA_MARCHAS_LAMBDA_DISTINCTION = {
  titulo: 'Distinção entre as Oito Marchas e a dinâmica de λ/λ′',
  oitoMarchas:
    'As Oito Marchas constituem oito motores e oito portas de entrada com valor normalizado próprio. Não são λ/λ′, nem subdivisões, potências ou equivalentes dessa grandeza.',
  identidadeLambda:
    'λ e λ′ são notações referentes à mesma grandeza na formulação da Matriz, exigindo distinguir co-presença no campo, acoplamento inerente de λ/λ′ e dinâmicas de 1ª, 2ª, 3ª e 4ª potência.',
} as const;

export interface MarchaSymbolSpec {
  id: MarchaType;
  name: string;
  motor: string;
  src: string;
  ringClass: string;
}

/**
 * Símbolos oficiais das 8 Marchas sincronizados da Interface N.O.V.A. Mínima
 * (https://interface-n-o-v-a-m-nima-486457405903.us-east1.run.app/assets/marchas/m1..m8.png).
 */
export const MARCHA_SYMBOLS: Record<MarchaType, MarchaSymbolSpec> = {
  M1: {
    id: 'M1',
    name: 'Blindagem',
    motor: '0,49',
    src: '/assets/marchas/m1.png',
    ringClass: 'border-cyan-400/35 bg-[#090d11]',
  },
  M2: {
    id: 'M2',
    name: 'Sustentação',
    motor: '0,56',
    src: '/assets/marchas/m2.png',
    ringClass: 'border-emerald-400/35 bg-[#080e0b]',
  },
  M3: {
    id: 'M3',
    name: 'Régua',
    motor: '0,66',
    src: '/assets/marchas/m3.png',
    ringClass: 'border-teal-300/35 bg-[#090e10]',
  },
  M4: {
    id: 'M4',
    name: 'Estrutura',
    motor: '0,75',
    src: '/assets/marchas/m4.png',
    ringClass: 'border-amber-400/35 bg-[#100c07]',
  },
  M5: {
    id: 'M5',
    name: 'Intervenção',
    motor: '1,81',
    src: '/assets/marchas/m5.png',
    ringClass: 'border-purple-400/35 bg-[#0e0914]',
  },
  M6: {
    id: 'M6',
    name: 'Fluxo',
    motor: '2,42',
    src: '/assets/marchas/m6.png',
    ringClass: 'border-sky-400/35 bg-[#080e12]',
  },
  M7: {
    id: 'M7',
    name: 'Compressão',
    motor: '2,57',
    src: '/assets/marchas/m7.png',
    ringClass: 'border-orange-400/35 bg-[#110a08]',
  },
  M8: {
    id: 'M8',
    name: 'Vácuo',
    motor: '3,45',
    src: '/assets/marchas/m8.png',
    ringClass: 'border-yellow-200/35 bg-[#0d0c09]',
  },
};
