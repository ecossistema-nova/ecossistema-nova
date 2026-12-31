export type NavTabTarget =
  | "home"
  | "modules"
  | "specialized"
  | "wiki"
  | "doi"
  | "criador"
  | "interop"
  | "atlas"
  | "apoiar";

export type NavWikiLayer =
  | "camada1"
  | "camada2"
  | "camada3"
  | "protocols"
  | "catalog"
  | "lenses";

export type NavExpandKind =
  | "theory"
  | "simulator"
  | "prometheus"
  | "acronym"
  | "five-modules"
  | "quick-actions"
  | "permanent-rules"
  | "intent-paths"
  | "none";

export type ResourceAction =
  | { kind: "tab"; label: string; note?: string; tab: NavTabTarget }
  | { kind: "moduleStep"; label: string; note?: string; step: number }
  | { kind: "wiki"; label: string; note?: string; layer: NavWikiLayer; pageId?: string }
  | {
      kind: "homeBlock";
      label: string;
      note?: string;
      elementId: string;
      expandKind: NavExpandKind;
    }
  | { kind: "telemetry"; label: string; note?: string }
  | { kind: "tour"; label: string; note?: string }
  | { kind: "pdf"; label: string; note?: string; href: string };

export interface EntryNeedItem {
  id: string;
  needLabel: string;
  dimensionTag: string;
  shortHint: string;
  explanation: string;
  whatYouFind: string;
  accentBorder: string;
  accentText: string;
  accentBg: string;
  primaryAction: ResourceAction;
  secondaryActions: ResourceAction[];
  sophiraPromptTitle: string;
  sophiraPrompt: string;
}

export const HERO_FOUR_MODES: Array<{
  mode: string;
  layerLabel: string;
  summary: string;
  accentText: string;
  action: ResourceAction;
}> = [
  {
    mode: "Ler a base",
    layerLabel: "Fundamentação",
    summary: "Base conceitual (RRC, R ≈ E², LDC I–III), Documento Matriz e os 12 documentos formais.",
    accentText: "text-nova-cyan",
    action: {
      kind: "homeBlock",
      label: "Abrir Documento Matriz",
      elementId: "home-matrix-explorer",
      expandKind: "none",
    },
  },
  {
    mode: "Ver por lentes",
    layerLabel: "Lentes & Cartografia",
    summary: "Lentes Gravitacionais (Prometheus, CMR, Três Corpos) e Atlas N.O.V.A. (5 Grupos · 50 Pontos).",
    accentText: "text-nova-purple",
    action: {
      kind: "wiki",
      label: "Explorar Lentes",
      layer: "lenses",
      pageId: "lentes-intro",
    },
  },
  {
    mode: "Operar o fluxo",
    layerLabel: "Procedimentos",
    summary: "Fluxo de triagem PATI (Radar Δ → Fosso), 8 Marchas (M1–M8) e Simulador C¹–C⁴ (c¹–c⁴).",
    accentText: "text-emerald-400",
    action: {
      kind: "moduleStep",
      label: "Abrir Módulos",
      step: 0,
    },
  },
  {
    mode: "Usar em campo",
    layerLabel: "Campo & IA",
    summary: "10 Usos Especializados, aplicação F.A.C.I. (Faça Algo Com Isso), API pública para IAs e apoio da Sophira integrada (λ → 0).",
    accentText: "text-amber-300",
    action: {
      kind: "tab",
      label: "Ver 10 Usos",
      tab: "specialized",
    },
  },
];

export const ENTRY_NEEDS: EntryNeedItem[] = [
  {
    id: "compreender-nova",
    needLabel: "Quero compreender a N.O.V.A.",
    dimensionTag: "Fundamentação · Visão Geral",
    shortHint: "Entenda o propósito, o núcleo RRC (R ≈ E²) e o mapa do ecossistema sem jargões.",
    explanation:
      "Ideal para o primeiro contato: apresenta o Documento Matriz de 23 páginas, o significado de Núcleo de Observação Vibracional e Ação e a estrutura que conecta teoria, lentes e prática.",
    whatYouFind:
      "Explorador do Documento Matriz (Seções 1–10 + Mapa Mental), Abstract Estendido (Doc. 1), Guia de Leitura Operacional (Doc. 3) e Teoria RRC (LDC I–III).",
    accentBorder: "border-nova-cyan/50",
    accentText: "text-nova-cyan",
    accentBg: "bg-nova-cyan/10",
    primaryAction: {
      kind: "homeBlock",
      label: "Consultar Documento Matriz (Seções 1–10 + Mapa)",
      elementId: "home-matrix-explorer",
      expandKind: "none",
    },
    secondaryActions: [
      {
        kind: "wiki",
        label: "Abstract Estendido (Doc. 1)",
        note: "Mapa estrutural completo",
        layer: "catalog",
        pageId: "doc-abstract",
      },
      {
        kind: "homeBlock",
        label: "Teoria RRC & LDC I–III",
        note: "Formalização resumida na Home",
        elementId: "bloco_teoria",
        expandKind: "theory",
      },
      {
        kind: "tour",
        label: "Fazer Tour Guiado",
        note: "Percurso passo a passo pela interface",
      },
    ],
    sophiraPromptTitle: "Orientação Inicial sobre a N.O.V.A.",
    sophiraPrompt:
      "Estou tendo meu primeiro contato com a N.O.V.A. Pode me explicar de forma clara como o Documento Matriz, a Teoria RRC (R ≈ E²), as Lentes e os Módulos se conectam e qual material devo ler primeiro?",
  },
  {
    id: "investigar-situacao",
    needLabel: "Quero investigar uma situação",
    dimensionTag: "Triagem · PATI & Radar Δ",
    shortHint: "Transforme um impasse concreto em diagnóstico estruturado de atrito e invariantes.",
    explanation:
      "Quando há sobrecarga, dúvida ou impasse real, o fluxo de triagem separa ruído circunstancial de invariantes estruturais usando o PATI e os 5 módulos operacionais.",
    whatYouFind:
      "Fluxo Radar Δ → Sala Circular → Câmara de Compressão → Malha dos 12 Pontos → Fosso de Drenagem, mais 8 Portas de Entrada (M1–M8).",
    accentBorder: "border-emerald-500/50",
    accentText: "text-emerald-400",
    accentBg: "bg-emerald-500/10",
    primaryAction: {
      kind: "moduleStep",
      label: "Iniciar Triagem (Passo 1: Radar Δ)",
      step: 0,
    },
    secondaryActions: [
      {
        kind: "homeBlock",
        label: "Escolher uma das 8 Portas (M1–M8)",
        note: "Regimes de entrada por situação",
        elementId: "home-eight-doors",
        expandKind: "none",
      },
      {
        kind: "wiki",
        label: "Entender o protocolo PATI",
        note: "Protocolo de Análise Topológica Informacional",
        layer: "protocols",
        pageId: "proto-pati",
      },
      {
        kind: "wiki",
        label: "Lente CMR (Diferença & Atrito Δ)",
        note: "Separar atrito estrutural de ruído",
        layer: "lenses",
        pageId: "lente-cmr",
      },
    ],
    sophiraPromptTitle: "Investigar uma Situação Real",
    sophiraPrompt:
      "Quero investigar uma situação prática atual usando o fluxo Radar Δ → Sala Circular → Compressão → Malha 12P → Fosso e o protocolo PATI. Quais perguntas iniciais devo observar primeiro?",
  },
  {
    id: "analisar-coerencia",
    needLabel: "Quero analisar coerência e relações",
    dimensionTag: "Observação · Lentes & Atlas",
    shortHint: "Observe múltiplos polos de tensão, permanência na mudança e escalas da realidade.",
    explanation:
      "Para enxergar o que permanece durante uma mudança, como diferentes centros de atração coexistem ou em que escala (energética a cósmica) um fenômeno se manifesta.",
    whatYouFind:
      "Três Lentes Gravitacionais (Pedra de Prometheus, CMR, Lente dos Três Corpos), Módulo Prometheus na Home e Cartografia Atlas (50 Pontos).",
    accentBorder: "border-nova-purple/50",
    accentText: "text-nova-purple",
    accentBg: "bg-nova-purple/10",
    primaryAction: {
      kind: "homeBlock",
      label: "Abrir Lentes Gravitacionais (Prometheus & CMR)",
      elementId: "bloco_prometheus",
      expandKind: "prometheus",
    },
    secondaryActions: [
      {
        kind: "tab",
        label: "Explorar Atlas N.O.V.A. (50 Pontos)",
        note: "5 Grupos, 4 Transições e 11 Geometrias",
        tab: "atlas",
      },
      {
        kind: "wiki",
        label: "Lente dos Três Corpos",
        note: "Equilíbrio entre múltiplos polos",
        layer: "lenses",
        pageId: "lente-tres-corpos",
      },
      {
        kind: "wiki",
        label: "Camada 1: Axiomas na Wiki",
        note: "Coerência (C), Reflexo (R) e λ",
        layer: "camada1",
      },
    ],
    sophiraPromptTitle: "Analisar Coerência, Lentes e Atlas",
    sophiraPrompt:
      "Como usar as Três Lentes (Prometheus, CMR e Três Corpos) junto com o Atlas de 50 Pontos para analisar coerência e relações sem confundir Lentes com teoria ou com as 8 Marchas?",
  },
  {
    id: "experimentar-instrumentos",
    needLabel: "Quero experimentar os instrumentos",
    dimensionTag: "Simulação · Calibragem & Indicadores",
    shortHint: "Manipule vetores λ, Δ, quatro potências (C¹–C⁴ / c¹–c⁴), Matriz 5x5 e regimes das 8 Marchas.",
    explanation:
      "Explore na prática como carga térmica, massa M₀, acoplamento e amortecedores interagem antes de tomar decisões em campo, preservando margem de erro biológica.",
    whatYouFind:
      "Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴), Painel de Indicadores Locais (Matriz 5x5 & Marchas D8) e Calculadoras SDF/CAC.",
    accentBorder: "border-cyan-400/50",
    accentText: "text-cyan-300",
    accentBg: "bg-cyan-500/10",
    primaryAction: {
      kind: "homeBlock",
      label: "Abrir Simulador de Chassi (C¹–C⁴)",
      elementId: "home_simulator",
      expandKind: "simulator",
    },
    secondaryActions: [
      {
        kind: "telemetry",
        label: "Abrir Indicadores & Marchas D8",
        note: "Matriz 5x5, PAC e diagnóstico",
      },
      {
        kind: "homeBlock",
        label: "Instrumentos por Função",
        note: "Consultar, Explorar, Experimentar e Aprofundar",
        elementId: "home-instruments-section",
        expandKind: "none",
      },
      {
        kind: "moduleStep",
        label: "Travessia & Sincronizador SDF (Passo 6)",
        note: "Síntese de fase e acoplamento",
        step: 5,
      },
    ],
    sophiraPromptTitle: "Experimentar Instrumentos e Simulador",
    sophiraPrompt:
      "Quais instrumentos interativos posso testar agora nesta interface (Simulador C¹–C⁴ / c¹–c⁴, Indicadores/Marchas D8, Módulos e Atlas Engine) e o que cada parâmetro observa?",
  },
  {
    id: "aplicar-protocolos",
    needLabel: "Quero aplicar os protocolos",
    dimensionTag: "Aplicação · Campo & API",
    shortHint: "Acesse roteiros práticos, protocolos de entrada/saída e integração com suas IAs.",
    explanation:
      "Camada voltada à aplicação prática em projetos, decisões e fluxos computacionais, mantendo clara a separação entre protocolo procedimental e autonomia humana.",
    whatYouFind:
      "10 Usos Especializados, Protocolos na Wiki (PATI, Saída, Sala Circular) e Contextos/API Pública para IAs externas.",
    accentBorder: "border-amber-400/50",
    accentText: "text-amber-300",
    accentBg: "bg-amber-500/10",
    primaryAction: {
      kind: "tab",
      label: "Explorar 10 Usos Especializados",
      tab: "specialized",
    },
    secondaryActions: [
      {
        kind: "wiki",
        label: "Protocolos na Wiki (PATI, Saída, Sala Circular)",
        note: "Procedimentos documentados na Wiki",
        layer: "protocols",
      },
      {
        kind: "tab",
        label: "Utilize com sua IA & API Pública",
        note: "Contextos prontos, /llms.txt e OpenAPI",
        tab: "interop",
      },
      {
        kind: "wiki",
        label: "Protocolo de Saída (Guia Rápido)",
        note: "Iniciar e encerrar ciclos com segurança",
        layer: "catalog",
        pageId: "doc-guia-rapido",
      },
    ],
    sophiraPromptTitle: "Aplicar Protocolos e Usos em Campo",
    sophiraPrompt:
      "Como escolher entre os 10 Usos Especializados, o Protocolo de Saída e os protocolos da Wiki (F.A.S.E., PATI, Sala Circular) para uma aplicação prática sem perder a distinção entre teoria, protocolo e aplicação?",
  },
  {
    id: "aprofundar-conhecimentos",
    needLabel: "Quero aprofundar meus conhecimentos",
    dimensionTag: "Acervo · DOI, Wiki & Guia Público",
    shortHint: "Consulte os 12 documentos numerados (OSF/DOI), equações LDC e corpus completo.",
    explanation:
      "Para estudo sistemático da formalização matemática, notas metodológicas, limites epistemológicos e referências completas para pesquisa.",
    whatYouFind:
      "Catálogo DOI (1–12), Wiki Teórica (6 camadas), Documento Matriz PDF (Guia Público de Referência) e Limites Epistêmicos.",
    accentBorder: "border-pink-400/50",
    accentText: "text-pink-300",
    accentBg: "bg-pink-500/10",
    primaryAction: {
      kind: "tab",
      label: "Abrir Catálogo DOI (1–12)",
      tab: "doi",
    },
    secondaryActions: [
      {
        kind: "tab",
        label: "Wiki Teórica Completa",
        note: "Camadas 1–3, Lentes, Protocolos e Catálogo",
        tab: "wiki",
      },
      {
        kind: "pdf",
        label: "Abrir Guia Público / Matriz (PDF)",
        note: "ECOSSISTEMA N.O.V.A. — 23 páginas originais",
        href: "/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf",
      },
      {
        kind: "homeBlock",
        label: "6 Proposições & Limites Epistêmicos",
        note: "O que a teoria demonstra e o que permanece aberto",
        elementId: "home-epistemic-foundations",
        expandKind: "none",
      },
    ],
    sophiraPromptTitle: "Aprofundar Estudos e Documentos (DOI 1–12)",
    sophiraPrompt:
      "Quero aprofundar meus estudos na Relatividade Reflexiva da Coerência (RRC). Qual ordem recomendada entre o Documento Matriz, o Guia de Leitura Operacional (Doc. 3), a RRC (Doc. 6) e as LDCs (Doc. 9)?",
  },
];

export interface EcosystemNodeItem {
  id: string;
  title: string;
  layerBadge: string;
  shortDesc: string;
  roleDescription: string;
  realRelations: Array<{ targetId: string; relationText: string }>;
  accentText: string;
  accentBorder: string;
  primaryAction: ResourceAction;
  secondaryAction?: ResourceAction;
}

export const ECOSYSTEM_RELATIONS_NODES: EcosystemNodeItem[] = [
  {
    id: "matriz",
    title: "Documento Matriz",
    layerBadge: "Referência Central (Fora 1–12)",
    shortDesc: "Mapa estrutural de 23 páginas que organiza fundamentos, dimensões, distinção λ/λ′ e entradas.",
    roleDescription:
      "Não substitui os 12 documentos do catálogo nem reduz a teoria: atua como índice arquitetônico central explicando o que o ecossistema investiga, como opera e onde aprofundar cada parte.",
    realRelations: [
      { targetId: "rrc", relationText: "Sintetiza o núcleo da RRC (R ≈ E²) e as 6 proposições iniciais." },
      { targetId: "guia-publico", relationText: "Conecta-se ao Guia de Leitura e ao Protocolo de Saída para entrada sem atrito." },
      { targetId: "dimensoes", relationText: "Estrutura as 4 dimensões (Fundamentação, Observação, Operacionalização, Aplicação)." },
    ],
    accentText: "text-nova-cyan",
    accentBorder: "border-nova-cyan/50",
    primaryAction: {
      kind: "homeBlock",
      label: "Abrir Explorador do Documento Matriz",
      elementId: "home-matrix-explorer",
      expandKind: "none",
    },
    secondaryAction: {
      kind: "pdf",
      label: "Abrir PDF Original (23 págs.)",
      href: "/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf",
    },
  },
  {
    id: "guia-publico",
    title: "Guia Público & Guias de Entrada",
    layerBadge: "Orientação & Acesso Público",
    shortDesc: "Documentos de entrada acessível: Guia Público PDF, Doc. #2 (Saída) e Doc. #3 (Leitura).",
    roleDescription:
      "Porta documental desenhada para quem chega pela primeira vez ou deseja levar o contexto N.O.V.A. para leitura externa e outras IAs, sem exigir domínio prévio do formalismo completo.",
    realRelations: [
      { targetId: "matriz", relationText: "O PDF Matriz atua como Guia Público portátil em contextos externos e IAs." },
      { targetId: "protocolos", relationText: "O Guia de Início Rápido (#2) materializa o Protocolo de Saída seguro." },
      { targetId: "sophira", relationText: "A Wiki e o painel de IA Externa compartilham o mesmo acervo rastreável." },
    ],
    accentText: "text-cyan-300",
    accentBorder: "border-cyan-400/50",
    primaryAction: {
      kind: "wiki",
      label: "Abrir Guia de Leitura (Doc. 3)",
      layer: "catalog",
      pageId: "doc-guia-leitura",
    },
    secondaryAction: {
      kind: "tab",
      label: "Ver Recursos Públicos & IA Externa",
      tab: "interop",
    },
  },
  {
    id: "rrc",
    title: "Teoria RRC & LDC I–III",
    layerBadge: "Teoria (Fundamentação)",
    shortDesc: "Relatividade Reflexiva da Coerência: R ≈ E² e três resoluções da mesma dinâmica.",
    roleDescription:
      "Núcleo teórico formal. Descreve a relação entre Reflexo (R), Custo Estrutural (E²), Coerência (C), Atrito (Δ), Gradiente (∇), Acoplamento (λ) e Fechamento Reflexivo (λ'). LDC I, II e III são a mesma estrutura causal em resoluções sucessivas.",
    realRelations: [
      { targetId: "dimensoes", relationText: "Fornece o formalismo base que as Lentes observam e os Módulos operacionalizam." },
      { targetId: "marchas", relationText: "Parametriza os estados do sistema sem confundir Marcha com λ ou λ'." },
      { targetId: "atlas", relationText: "Fundamenta a leitura reflexiva (R'²) em 5 escalas no Atlas." },
    ],
    accentText: "text-nova-neon",
    accentBorder: "border-nova-neon/50",
    primaryAction: {
      kind: "homeBlock",
      label: "Expandir Teoria RRC & LDC I–III",
      elementId: "bloco_teoria",
      expandKind: "theory",
    },
    secondaryAction: {
      kind: "tab",
      label: "Catálogo DOI (1–12)",
      tab: "doi",
    },
  },
  {
    id: "dimensoes",
    title: "4 Dimensões & Instrumentos",
    layerBadge: "Arquitetura Estrutural",
    shortDesc: "Fundamentação · Observação · Operacionalização · Aplicação.",
    roleDescription:
      "Distingue rigorosamente o estatuto de cada elemento: teoria não é lente; lente não é protocolo; protocolo não é código nem aplicação em campo. Cada dimensão aponta aos seus instrumentos próprios.",
    realRelations: [
      { targetId: "rrc", relationText: "Dimensão 1 (Fundamentação): RRC, Axiomas e LDC I–III." },
      { targetId: "fluxo-modulos", relationText: "Dimensão 3 (Operacionalização): 5 Módulos, PATI e Calculadoras." },
      { targetId: "protocolos", relationText: "Dimensão 4 (Aplicação): 10 Usos Especializados, F.A.C.I. (Faça Algo Com Isso) e Interface." },
    ],
    accentText: "text-purple-300",
    accentBorder: "border-purple-400/50",
    primaryAction: {
      kind: "homeBlock",
      label: "Ir para 4 Dimensões & Instrumentos",
      elementId: "home-dimensions-section",
      expandKind: "none",
    },
    secondaryAction: {
      kind: "homeBlock",
      label: "Consultar Instrumentos por Função",
      elementId: "home-instruments-section",
      expandKind: "none",
    },
  },
  {
    id: "fluxo-modulos",
    title: "Fluxo dos 5 Módulos + Travessia",
    layerBadge: "Operacionalização Procedimental",
    shortDesc: "Radar Δ → Sala Circular → Câmara de Compressão → Malha 12 Pontos → Fosso.",
    roleDescription:
      "Estruturas complementares de observação e regulação reflexiva descritas na Seção 9 do Documento Matriz. A sequência apoia o diagnóstico prático, mantendo uso não rígido conforme a necessidade do operador.",
    realRelations: [
      { targetId: "pati", relationText: "O PATI opera sobre esse fluxo para filtrar ruído e isolar invariantes." },
      { targetId: "marchas", relationText: "Os vetores do Radar Δ e da Malha alimentam a leitura de regime nas 8 Marchas." },
      { targetId: "sophira", relationText: "Na Travessia (Passo 6), SDF/CAC e Sophira auxiliam a síntese sob λ > 0." },
    ],
    accentText: "text-emerald-400",
    accentBorder: "border-emerald-500/50",
    primaryAction: {
      kind: "moduleStep",
      label: "Abrir Módulos (Radar Δ ao Fosso)",
      step: 0,
    },
    secondaryAction: {
      kind: "homeBlock",
      label: "Ver Resumo dos 5 Módulos",
      elementId: "home-five-modules",
      expandKind: "five-modules",
    },
  },
  {
    id: "pati",
    title: "PATI",
    layerBadge: "Protocolo de Análise Topológica Informacional",
    shortDesc: "Protocolo de Análise Topológica Informacional.",
    roleDescription:
      "Instrumento analítico de decantação estrutural: separa o que é invariante indispensável do sistema daquilo que é ruído transitório ou atrito dissipativo, orientando o encaminhamento operacional.",
    realRelations: [
      { targetId: "fluxo-modulos", relationText: "Percorre Radar Δ, Sala Circular, Compressão, Malha 12P e Fosso." },
      { targetId: "dimensoes", relationText: "Conecta a observação pelas Lentes (Prometheus/CMR) à ação regulada." },
      { targetId: "protocolos", relationText: "Encaminha decisões estáveis para protocolos de campo como F.A.S.E. e Saída." },
    ],
    accentText: "text-teal-300",
    accentBorder: "border-teal-400/50",
    primaryAction: {
      kind: "wiki",
      label: "Ler PATI na Wiki",
      layer: "protocols",
      pageId: "proto-pati",
    },
    secondaryAction: {
      kind: "moduleStep",
      label: "Executar Triagem nos Módulos",
      step: 0,
    },
  },
  {
    id: "marchas",
    title: "Oito Marchas (D8) & Simulador",
    layerBadge: "Regimes & Instrumentos",
    shortDesc: "M1 (0,49) a M8 (3,45) como motores normalizados + Simulador C¹–C⁴ e Lentes.",
    roleDescription:
      "As 8 Marchas (M1 Blindagem até M8 Vácuo) são regimes operacionais parametrizados — distintas de λ e λ' e distintas dos 50 pontos do Atlas. Junto ao Simulador de Chassi (quatro potências C¹–C⁴ / c¹–c⁴, com custos heurísticos 1–16 no chassi) e às Lentes, calibram ritmo e custo térmico.",
    realRelations: [
      { targetId: "rrc", relationText: "Refletem variações operacionais parametrizadas por λ, C, M e estado do sistema." },
      { targetId: "fluxo-modulos", relationText: "Ajustam a velocidade adequada conforme atrito (Δ) e margem do chassi." },
      { targetId: "atlas", relationText: "Não confundir: D8 mede regime operacional; o Atlas mapeia 50 pontos em 5 escalas." },
    ],
    accentText: "text-sky-300",
    accentBorder: "border-sky-400/50",
    primaryAction: {
      kind: "homeBlock",
      label: "Explorar 8 Portas de Entrada (M1–M8)",
      elementId: "home-eight-doors",
      expandKind: "none",
    },
    secondaryAction: {
      kind: "homeBlock",
      label: "Abrir Simulador de Chassi (C¹–C⁴)",
      elementId: "home_simulator",
      expandKind: "simulator",
    },
  },
  {
    id: "atlas",
    title: "Atlas N.O.V.A.",
    layerBadge: "Cartografia (5 Grupos · 50 Pontos)",
    shortDesc: "Escalas do Energético ao Cósmico, 4 Transições Causais e 11 Geometrias.",
    roleDescription:
      "Módulo cartográfico completo (Documento 8) que organiza 50 pontos canônicos em 5 Grupos (Energético, Vital, Interior, Coletivo, Cósmico), 4 transições e o Atlas Engine para triagem por escalas.",
    realRelations: [
      { targetId: "marchas", relationText: "Complementa as Marchas situando em que campo/escala o fenômeno ocorre." },
      { targetId: "rrc", relationText: "Aplica a perspectiva da Relatividade Reflexiva (R'²) e operadores λ, C, Δ." },
      { targetId: "sophira", relationText: "Integrado à Sophira para correlacionar consultas com pontos específicos (P1–P50)." },
    ],
    accentText: "text-amber-300",
    accentBorder: "border-amber-400/50",
    primaryAction: {
      kind: "tab",
      label: "Abrir Atlas N.O.V.A. (50 Pontos)",
      tab: "atlas",
    },
    secondaryAction: {
      kind: "wiki",
      label: "Doc. 8 — Atlas na Wiki",
      layer: "catalog",
      pageId: "doc-atlas",
    },
  },
  {
    id: "protocolos",
    title: "Protocolos & Aplicações em Campo",
    layerBadge: "Protocolo & Campo",
    shortDesc: "Protocolo de Saída, Sala Circular, PATI e 10 Usos Especializados.",
    roleDescription:
      "Transforma a leitura estrutural em prática contextualizada: protocolos procedimentais documentados na Wiki e roteiros de aplicação em campo sob decisão humana (λ > 0).",
    realRelations: [
      { targetId: "pati", relationText: "Recebe invariantes filtrados pelo PATI para execução segura em campo." },
      { targetId: "dimensoes", relationText: "Separa procedimento (protocolo) de exercício prático (aplicação)." },
      { targetId: "guia-publico", relationText: "O Protocolo de Saída (#2) garante encerramento limpo de ciclos." },
    ],
    accentText: "text-pink-300",
    accentBorder: "border-pink-400/50",
    primaryAction: {
      kind: "wiki",
      label: "Abrir Protocolos na Wiki",
      layer: "protocols",
    },
    secondaryAction: {
      kind: "tab",
      label: "Abrir 10 Usos Especializados",
      tab: "specialized",
    },
  },
  {
    id: "sophira",
    title: "Sophira (Apoio Contextual)",
    layerBadge: "Assistência Transversal (λ → 0)",
    shortDesc: "Auxilia leitura, relaciona documentos e orienta percursos sem decidir pelo operador.",
    roleDescription:
      "Na interface, a Sophira opera como instância assistida (λ → 0): orienta sobre os recursos disponíveis, relaciona perguntas aos instrumentos e identifica documentos do catálogo DOI. A decisão e a soberania permanecem humanas (λ > 0).",
    realRelations: [
      { targetId: "matriz", relationText: "Encaminha o usuário ao Documento Matriz, Wiki e 12 documentos conforme a dúvida." },
      { targetId: "fluxo-modulos", relationText: "Auxilia na leitura de Radar Δ, Malha 12P, Fosso e calibração da Travessia." },
      { targetId: "atlas", relationText: "Consulta o Atlas Engine para sugerir até 3 pontos e escalas correlatas." },
    ],
    accentText: "text-nova-purple",
    accentBorder: "border-nova-purple/50",
    primaryAction: {
      kind: "homeBlock",
      label: "Ver Regras de Soberania (λ-Protocol)",
      elementId: "home-permanent-rules",
      expandKind: "permanent-rules",
    },
    secondaryAction: {
      kind: "tab",
      label: "Interoperabilidade & Sophira β",
      tab: "interop",
    },
  },
];
