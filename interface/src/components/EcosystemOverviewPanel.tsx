import React, { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Bot,
  ChevronDown,
  ChevronUp,
  Compass,
  Cpu,
  ExternalLink,
  Eye,
  Heart,
  Layers,
  Play,
  Scale,
  ShoppingBag,
  Sliders,
  Target,
} from "lucide-react";
import { MatrixDocumentExplorer } from "./MatrixDocumentExplorer";
import { EntryNeedsGuide } from "./EntryNeedsGuide";
import { EcosystemMapPanel } from "./EcosystemMapPanel";
import { HERO_FOUR_MODES } from "../data/ecosystemNavigationData";
import { COMMERCIAL_CATALOG_META, COMMERCIAL_OFFERS } from "../data/commercialCatalog";
import { DOI_CANONICO } from "../config/doiConfig";
import { BRAND_ASSETS } from "../config/brandAssets";
import { HelpTopic } from "./HelpModal";

type AppTab =
  | "home"
  | "modules"
  | "specialized"
  | "wiki"
  | "doi"
  | "criador"
  | "interop"
  | "atlas"
  | "apoiar";

type WikiLayer = "camada1" | "camada2" | "camada3" | "protocols" | "catalog" | "lenses";

export type HomeExplorePanel = "none" | "map" | "dimensions" | "intents";
export type HomeDeepPanel04 = "none" | "theory" | "epistemic" | "acronym";
export type HomeDeepPanel05 = "none" | "five-modules" | "rules";
export type HomeDeepPanel = "none" | "theory" | "epistemic" | "five-modules" | "acronym" | "rules";

interface EcosystemOverviewPanelProps {
  onNavigateToTab: (tab: AppTab) => void;
  onNavigateToStep: (step: number) => void;
  onOpenSpecializedContext: (contextId: string) => void;
  onOpenWikiArticle: (layer: WikiLayer, pageId?: string) => void;
  onExpandAndScroll: (
    elementId: string,
    expandKind:
      | "theory"
      | "simulator"
      | "prometheus"
      | "acronym"
      | "five-modules"
      | "quick-actions"
      | "permanent-rules"
      | "intent-paths"
      | "none"
  ) => void;
  onOpenSophiraChat: () => void;
  onOpenSophiraDoor?: () => void;
  onOpenSophiraConcept?: (title: string, summary: string) => void;
  onOpenHelpTopic?: (topic: HelpTopic) => void;
  onStartTour?: () => void;
  onOpenVideoModal?: () => void;
  isMatrixExpanded?: boolean;
  onToggleMatrixExpanded?: () => void;
  activeExplorePanel?: HomeExplorePanel;
  onChangeExplorePanel?: (panel: HomeExplorePanel) => void;
  highlightedIntentPathId?: string | null;
  onClearHighlightedIntent?: () => void;
  onPushReturnPoint?: (originLabel: string) => void;
  onOpenTelemetry?: () => void;
  onOpenProdutosServicos?: () => void;
  onOpenUseWithAi?: () => void;
  isHeroBaseExpanded?: boolean;
  onToggleHeroBaseExpanded?: () => void;
  isExploreMoreExpanded?: boolean;
  onToggleExploreMoreExpanded?: () => void;
}

type InstrumentGroup = "fundamentacao" | "observacao" | "operacionalizacao";

export const EcosystemOverviewPanel: React.FC<EcosystemOverviewPanelProps> = ({
  onNavigateToTab,
  onNavigateToStep,
  onOpenWikiArticle,
  onExpandAndScroll,
  onOpenSophiraChat,
  onOpenSophiraDoor,
  onOpenSophiraConcept,
  onOpenHelpTopic,
  onStartTour,
  onOpenVideoModal,
  isMatrixExpanded,
  onToggleMatrixExpanded,
  activeExplorePanel: controlledExplorePanel,
  onChangeExplorePanel,
  highlightedIntentPathId,
  onClearHighlightedIntent,
  onPushReturnPoint,
  onOpenTelemetry,
  onOpenProdutosServicos,
  onOpenUseWithAi,
  isHeroBaseExpanded: controlledHeroBaseExpanded,
  onToggleHeroBaseExpanded,
  isExploreMoreExpanded: controlledExploreMoreExpanded,
  onToggleExploreMoreExpanded,
}) => {
  const [activeInstrumentGroup, setActiveInstrumentGroup] =
    useState<InstrumentGroup>("fundamentacao");
  const [localExplorePanel, setLocalExplorePanel] = useState<HomeExplorePanel>("none");
  const [localHeroBaseExpanded, setLocalHeroBaseExpanded] = useState<boolean>(false);

  const isHeroBaseExpanded =
    controlledHeroBaseExpanded !== undefined ? controlledHeroBaseExpanded : localHeroBaseExpanded;
  const toggleHeroBaseExpanded = () => {
    if (onToggleHeroBaseExpanded) {
      onToggleHeroBaseExpanded();
    } else {
      setLocalHeroBaseExpanded((prev) => !prev);
    }
  };

  const activeExplorePanel: HomeExplorePanel =
    controlledExplorePanel !== undefined ? controlledExplorePanel : localExplorePanel;

  const setExplorePanel = (next: HomeExplorePanel) => {
    if (next !== "intents") {
      onClearHighlightedIntent?.();
    }
    if (onChangeExplorePanel) {
      onChangeExplorePanel(next);
    } else {
      setLocalExplorePanel(next);
    }
  };

  const toggleExplorePanel = (target: Exclude<HomeExplorePanel, "none">) => {
    const next = activeExplorePanel === target ? "none" : target;
    setExplorePanel(next);
  };

  const jumpToInstrumentGroup = (group: InstrumentGroup) => {
    setExplorePanel("dimensions");
    setActiveInstrumentGroup(group);
    setTimeout(() => {
      const el = document.getElementById("home-instruments-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  };

  const executeHeroMode = (item: (typeof HERO_FOUR_MODES)[number]) => {
    onPushReturnPoint?.(`Apresentação (${item.mode})`);
    const act = item.action;
    if (act.kind === "tab") {
      onNavigateToTab(act.tab);
      return;
    }
    if (act.kind === "moduleStep") {
      onNavigateToTab("modules");
      onNavigateToStep(act.step);
      return;
    }
    if (act.kind === "wiki") {
      onOpenWikiArticle(act.layer, act.pageId);
      return;
    }
    if (act.kind === "homeBlock") {
      onExpandAndScroll(act.elementId, act.expandKind);
    }
  };

  // 4 Dimensões Complementares com vínculo explícito aos instrumentos correspondentes
  const dimensions: Array<{
    num: string;
    title: string;
    subtitle: string;
    categoryLabel: string;
    accent: string;
    description: string;
    linkedInstrumentsHint: string;
    instrumentGroupId?: InstrumentGroup;
    actionLabel: string;
    onClick: () => void;
  }> = [
    {
      num: "01",
      title: "Fundamentação",
      subtitle: "RRC e Leis da Dinâmica Causal (LDC I–III)",
      categoryLabel: "Teoria",
      accent: "text-nova-cyan border-nova-cyan/30 hover:border-nova-cyan/70",
      description:
        "Núcleo conceitual e matemático baseado na Relatividade Reflexiva da Coerência (R ≈ E²), descrevendo três resoluções sucessivas da mesma estrutura causal: Estática (LDC I), Dinâmica (LDC II) e Aceleração Causal (LDC III).",
      linkedInstrumentsHint: "Instrumentos ligados: RRC, LDC I, LDC II, LDC III",
      instrumentGroupId: "fundamentacao",
      actionLabel: "Explorar Fundamentos",
      onClick: () => onOpenWikiArticle("catalog", "doc-relatividade"),
    },
    {
      num: "02",
      title: "Observação",
      subtitle: "Lentes Gravitacionais Informacionais",
      categoryLabel: "Lentes",
      accent: "text-nova-purple border-nova-purple/30 hover:border-nova-purple/70",
      description:
        "Reorganiza a observação para revelar padrões ocultos sem pretender totalidade isolada: Pedra de Prometheus (continuidade na transformação), CMR (atrito e diferença) e Lente dos Três Corpos (múltiplos polos).",
      linkedInstrumentsHint: "Instrumentos ligados: Prometheus, CMR, Três Corpos",
      instrumentGroupId: "observacao",
      actionLabel: "Abrir Lentes",
      onClick: () => onOpenWikiArticle("lenses", "lentes-intro"),
    },
    {
      num: "03",
      title: "Operacionalização",
      subtitle: "Protocolos, Atlas N.O.V.A. e Instrumentos",
      categoryLabel: "Protocolo & Ferramenta",
      accent: "text-emerald-400 border-emerald-500/30 hover:border-emerald-500/70",
      description:
        "Converte observações em procedimentos aplicáveis através do PATI, do Atlas N.O.V.A. (50 pontos em 5 grupos), Protocolo de Saída, Habilidades Condicionadas, Amortecedores de Reflexividade e Calculadoras SDF/CAC.",
      linkedInstrumentsHint: "Instrumentos ligados: PATI, Atlas 50 Pontos, Saída, Amortecedores, SDF/CAC",
      instrumentGroupId: "operacionalizacao",
      actionLabel: "Ir para Módulos",
      onClick: () => {
        onNavigateToTab("modules");
        onNavigateToStep(0);
      },
    },
    {
      num: "04",
      title: "Aplicação",
      subtitle: "Interfaces, Experiências e Operação Assistida",
      categoryLabel: "Aplicação & Implementação",
      accent: "text-amber-300 border-amber-500/30 hover:border-amber-500/70",
      description:
        "Exploração prática em contextos individuais, organizacionais e tecnológicos pela Interface N.O.V.A. Mínima (com Sophira integrada), pelos 10 Usos Especializados e pela aplicação independente Sophira β (processamento simulado λ → 0 sob autonomia humana λ > 0).",
      linkedInstrumentsHint: "Saídas práticas: 10 Usos Especializados, Campo & Sophira β",
      actionLabel: "Ver Usos Práticos",
      onClick: () => onNavigateToTab("specialized"),
    },
  ];

  // 7 Caminhos por Intenção organizados visualmente em 3 Grupos sem perda de conteúdo
  const intentPathGroups = [
    {
      groupId: "compreender",
      groupTitle: "I. Compreender",
      groupSubtitle: "Base conceitual, fundamentos formais e acervo documental",
      accentBorder: "border-nova-cyan/30",
      accentText: "text-nova-cyan",
      items: [
        {
          id: "compreender",
          label: "Compreender o ecossistema",
          detail: "Visão geral, mapa estrutural e Abstract Estendido",
          icon: Compass,
          onClick: () => onOpenWikiArticle("catalog", "doc-abstract"),
        },
        {
          id: "fundamentos",
          label: "Conhecer os fundamentos",
          detail: "RRC (R ≈ E²), Axiomas e Leis LDC I–III",
          icon: Layers,
          onClick: () => onExpandAndScroll("bloco_teoria", "theory"),
        },
        {
          id: "documentos",
          label: "Aprofundar documentos",
          detail: "Catálogo DOI/OSF (12 documentos) e Documento Matriz",
          icon: BookOpen,
          onClick: () => onNavigateToTab("doi"),
        },
      ],
    },
    {
      groupId: "observar",
      groupTitle: "II. Observar e Analisar",
      groupSubtitle: "Lentes focais, triagem de atrito e cartografia de sistemas",
      accentBorder: "border-nova-purple/30",
      accentText: "text-nova-purple",
      items: [
        {
          id: "observar",
          label: "Observar sistemas",
          detail: "Pedra de Prometheus, CMR e Lente dos Três Corpos",
          icon: Eye,
          onClick: () => onExpandAndScroll("bloco_prometheus", "prometheus"),
        },
        {
          id: "analises",
          label: "Realizar análises",
          detail: "Triagem em 5 módulos (PATI), Matriz 5x5 e 10 Usos",
          icon: Target,
          onClick: () => {
            onNavigateToTab("modules");
            onNavigateToStep(0);
          },
        },
      ],
    },
    {
      groupId: "operar",
      groupTitle: "III. Operar e Aplicar",
      groupSubtitle: "Simulação de chassi, interoperabilidade e APIs públicas",
      accentBorder: "border-emerald-500/30",
      accentText: "text-emerald-400",
      items: [
        {
          id: "instrumentos",
          label: "Utilizar instrumentos",
          detail: "Simulador de Chassi, Atlas (50 Pontos) e Sophira na Interface",
          icon: Sliders,
          onClick: () => onExpandAndScroll("home_simulator", "simulator"),
        },
        {
          id: "computacional",
          label: "Conhecer as aplicações computacionais",
          detail: "Projeto SDF + CAC, Endpoints Públicos e Interoperabilidade IA",
          icon: Cpu,
          onClick: () => onNavigateToTab("interop"),
        },
      ],
    },
  ];

  const instrumentGroups: Record<
    InstrumentGroup,
    {
      title: string;
      epistemicNote: string;
      items: Array<{
        name: string;
        kind: string;
        modeVerb: "Consultar" | "Explorar" | "Experimentar" | "Aprofundar";
        funcao: string;
        exemplo: string;
        limite: string;
        targetLabel: string;
        onClick: () => void;
      }>;
    }
  > = {
    fundamentacao: {
      title: "Fundamentação — Núcleo Teórico e Resoluções Causais",
      epistemicNote:
        "Camada de Teoria: formaliza relações estruturais em resoluções progressivas sem substituir ciências estabelecidas nem impor crença.",
      items: [
        {
          name: "Relatividade Reflexiva da Coerência (RRC)",
          kind: "Teoria Nuclear",
          modeVerb: "Consultar",
          funcao:
            "Organiza como toda interação gera retorno (Reflexo R) com custo estrutural (E²), sob o princípio de que todo processamento cria um campo local de coerência.",
          exemplo:
            "Ao tentar resolver um projeto urgente sem pausa, o custo de manter a rotina aparece em cansaço ou falha.",
          limite:
            "Formalização teórica em aberto quanto ao estatuto físico; não é teoria científica validada empiricamente.",
          targetLabel: "Aprofundar no Documento RRC",
          onClick: () => onOpenWikiArticle("catalog", "doc-relatividade"),
        },
        {
          name: "LDC I — Estática Causal (Lei da Dinâmica Causal I)",
          kind: "Resolução I",
          modeVerb: "Consultar",
          funcao:
            "Descreve o equilíbrio basal de um sistema em repouso ou inércia (R = C · mc² ± Δ = E²), onde Δ indica a margem de atrito ou diferença mínima.",
          exemplo:
            "Mapear quanto custa apenas manter uma equipe ou rotina estável antes de iniciar qualquer mudança.",
          limite:
            "Retrato estático de custo basal; não modela escolhas em movimento ao longo do tempo.",
          targetLabel: "Aprofundar na Wiki (LDC I)",
          onClick: () => onOpenWikiArticle("camada3"),
        },
        {
          name: "LDC II — Dinâmica Causal (Lei da Dinâmica Causal II)",
          kind: "Resolução II",
          modeVerb: "Aprofundar",
          funcao:
            "Introduz tempo, escolha e acoplamento (λ — grau de vínculo e continuidade entre partes) junto ao atrito (Δ) e à direção (∇).",
          exemplo:
            "Comparar o esforço de insistir em um vínculo desgastado versus redirecionar a rota com novo acordo.",
          limite:
            "Modelo interpretativo de dinâmica; requer leitura humana (λ > 0) para julgar contexto real.",
          targetLabel: "Aprofundar no Bloco Teórico",
          onClick: () => onExpandAndScroll("bloco_teoria", "theory"),
        },
        {
          name: "LDC III — Aceleração Causal (Lei da Dinâmica Causal III)",
          kind: "Resolução III",
          modeVerb: "Aprofundar",
          funcao:
            "Modela alta reflexividade com fechamento de segunda ordem (λ′ — capacidade de o sistema revisar sua própria dinâmica) e a função operatória do Sintetista.",
          exemplo:
            "Revisar regras de trabalho quando o crescimento de demandas exige reorganizar o próprio método, não apenas acelerar.",
          limite:
            "Não autoriza acelerar além da capacidade do chassi; o Sintetista é função operatória matemática, não perfil pessoal.",
          targetLabel: "Aprofundar no Catálogo DOI",
          onClick: () => onNavigateToTab("doi"),
        },
      ],
    },
    observacao: {
      title: "Observação — Lentes Gravitacionais Informacionais",
      epistemicNote:
        "Camada de Lente: nenhuma lente observa a totalidade de um fenômeno. Cada uma evidencia certas relações e oculta outras.",
      items: [
        {
          name: "Pedra de Prometheus (Lente de Continuidade)",
          kind: "Lente L₁",
          modeVerb: "Explorar",
          funcao:
            "Observa o que permanece estruturalmente intacto quando a forma externa muda ao longo do tempo.",
          exemplo:
            "Distinguir se mudar o formato de um projeto preserva sua finalidade essencial ou descaracteriza o propósito.",
          limite:
            "Foca permanência e pode subestimar a necessidade de ruptura quando uma estrutura já perdeu utilidade.",
          targetLabel: "Aprofundar na Lente Prometheus",
          onClick: () => onOpenWikiArticle("lenses", "lente-prometheus"),
        },
        {
          name: "Compatibilidade Métrica Ressonante (CMR · Lente de Atrito Δ)",
          kind: "Lente L₂",
          modeVerb: "Explorar",
          funcao:
            "Classifica o atrito (Δ — diferença ou resistência) em Estrutural (limite real), Instrumental (ajuste de método) ou Dissipativo (desperdício).",
          exemplo:
            "Separar se o atraso de uma entrega vem de falta de ferramenta (Instrumental) ou de excesso de tarefas simultâneas (Estrutural).",
          limite:
            "Diagnostica o tipo de atrito, mas não decide sozinha qual prioridade deve ser cortada.",
          targetLabel: "Aprofundar na Lente CMR",
          onClick: () => onOpenWikiArticle("lenses", "lente-cmr"),
        },
        {
          name: "Lente dos Três Corpos (Lente Multipolar)",
          kind: "Lente L₃",
          modeVerb: "Explorar",
          funcao:
            "Observa como múltiplos polos de atração coexistem considerando peso, coerência (C) e acoplamento (λ — vínculo mútuo).",
          exemplo:
            "Equilibrar trabalho principal, estudo e saúde sem deixar que um polo sufoque os outros dois.",
          limite:
            "Ajuda a visualizar tensões entre polos, sem eliminar escolhas difíceis de alocação.",
          targetLabel: "Aprofundar em Três Corpos",
          onClick: () => onOpenWikiArticle("lenses", "lente-tres-corpos"),
        },
      ],
    },
    operacionalizacao: {
      title: "Operacionalização — Protocolos, Atlas e Instrumentos",
      epistemicNote:
        "Camada de Protocolo & Ferramenta: organiza observações em passos verificáveis sem se confundir com a aplicação comercial nem com decisão automática.",
      items: [
        {
          name: "PATI (Protocolo de Análise Topológica Informacional)",
          kind: "Protocolo",
          modeVerb: "Experimentar",
          funcao:
            "Conduz uma triagem sequencial em 5 módulos (Radar de atrito Δ → Sala Circular → Compressão → Malha dos 12 Pontos → Fosso) para separar ruído de estrutura.",
          exemplo:
            "Entrar com um problema confuso e sair com os 2 ou 3 gargalos principais ordenados para ação.",
          limite:
            "É um roteiro de organização; resultados dependem da honestidade dos dados inseridos pelo operador.",
          targetLabel: "Experimentar Triagem PATI",
          onClick: () => {
            onNavigateToTab("modules");
            onNavigateToStep(0);
          },
        },
        {
          name: "Atlas N.O.V.A. — Relatividade Reflexiva (50 Pontos)",
          kind: "Cartografia",
          modeVerb: "Explorar",
          funcao:
            "Mapeia 50 pontos distribuídos em 5 grupos (Energético, Vital, Interior, Coletivo e Cósmico) para localizar onde um fenômeno atua.",
          exemplo:
            "Verificar se um desgaste sentido como ‘falta de foco’ nasce no campo Vital (sono/rotina) ou Coletivo (acordos).",
          limite:
            "Mapa descritivo de escalas; não é diagnóstico clínico, psicológico nem mapa prescritivo.",
          targetLabel: "Explorar os 50 Pontos",
          onClick: () => onNavigateToTab("atlas"),
        },
        {
          name: "Protocolo de Saída N.O.V.A.",
          kind: "Protocolo de Borda",
          modeVerb: "Consultar",
          funcao:
            "Define critérios mínimos para iniciar e encerrar um ciclo de análise sem permanecer preso em reflexão infinita.",
          exemplo:
            "Encerrar uma sessão de análise definindo um único próximo passo concreto ou pausa explícita.",
          limite:
            "Exige disciplina do operador humano (λ > 0) para interromper quando o limite é atingido.",
          targetLabel: "Aprofundar no Protocolo na Wiki",
          onClick: () => onOpenWikiArticle("catalog", "doc-guia-rapido"),
        },
        {
          name: "Quatro Potências (C¹–C⁴ / c¹–c⁴) & Amortecedores de Reflexividade",
          kind: "Ergonomia de Chassi",
          modeVerb: "Experimentar",
          funcao:
            "Modela a mesma estrutura das quatro potências (Operacional, Simbólica, Reflexiva, Estrutural) com pesos heurísticos 1, 4, 9 e 16 e 6 amortecedores táticos.",
          exemplo:
            "Testar se aumentar a complexidade (C³/C⁴) sem Descanso Ativo ou Limites Claros leva à saturação térmica no Simulador.",
          limite:
            "Heurística educativa de carga; valores 1–16 são pesos do simulador, não medições médicas.",
          targetLabel: "Experimentar no Simulador C¹–C⁴",
          onClick: () => onExpandAndScroll("home_simulator", "simulator"),
        },
        {
          name: "Sincronizador de Fase (SDF) & Calculadora Causal (CAC)",
          kind: "Implementação Computacional",
          modeVerb: "Aprofundar",
          funcao:
            "Executa cálculos de coerência de fase, Matriz 5x5 e expõe endpoints públicos (API JSON e Markdown) para interoperabilidade com outras IAs.",
          exemplo:
            "Exportar um contexto estruturado da N.O.V.A. para analisar um projeto com seu assistente de preferência.",
          limite:
            "Ferramenta computacional auxiliar; cálculos numéricos refletem premissas do modelo, não verdades absolutas.",
          targetLabel: "Aprofundar Interoperabilidade & API",
          onClick: () => onNavigateToTab("interop"),
        },
      ],
    },
  };

  const currentInstruments = instrumentGroups[activeInstrumentGroup];

  return (
    <div id="ecosystem-overview-panel" className="space-y-4 sm:space-y-5 text-left">
      {/* ESTÁGIO 01 — COMPREENDER: APRESENTAÇÃO + DOCUMENTO MATRIZ + PRINCÍPIOS ESSENCIAIS */}
      <section
        id="home-hero-section"
        className="scroll-mt-24 bg-gradient-to-b from-[#08121e] via-[#070d16] to-[#06090f] border border-cyan-500/25 rounded-2xl p-4 sm:p-5 shadow-xl relative overflow-hidden space-y-3.5"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-nova-cyan/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-sky-500/6 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-3 sm:gap-4">
          <div className="space-y-1.5 max-w-3xl min-w-0">
            <div className="flex items-start gap-3 sm:gap-4">
              <img
                id="hero-interface-logo"
                src={BRAND_ASSETS.interfaceLogo}
                alt="Logo oficial da Interface N.O.V.A. mínima"
                width={80}
                height={80}
                className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 aspect-square rounded-full object-contain bg-[#040712] ring-1 ring-cyan-400/35 shadow-[0_0_24px_rgba(34,211,238,0.16)] shrink-0 select-none mt-0.5"
              />
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-slate-400">
                  <span className="text-slate-300 font-semibold tracking-wider">
                    N.O.V.A. · INTERFACE / ARQUITETURA DE LEITURA · CIRCULAÇÃO
                  </span>
                  <span className="hidden sm:inline" aria-hidden="true">·</span>
                  <span className="text-nova-cyan font-bold uppercase tracking-wider">
                    Estágio 01 · Compreender
                  </span>
                </div>

                <h1 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-white tracking-tight leading-tight">
                  N.O.V.A. — Núcleo de Observação Vibracional e Ação
                </h1>
              </div>
            </div>

            <p className="text-sm sm:text-base font-sans font-medium text-white leading-snug">
              Um lugar para organizar uma situação complexa, testar lentes de leitura e decidir o próximo passo — sem precisar conhecer a teoria antes.
            </p>

            <p className="text-xs text-nova-cyan font-mono">
              Camada pública gratuita · 2 a 5 min de leitura inicial · Modelo conceitual em desenvolvimento (não substitui ciência validada nem decisão humana, λ &gt; 0)
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Ecossistema fundamentado na <strong className="text-white">Relatividade Reflexiva da Coerência (RRC)</strong> (<em>R ≈ E²</em>): toda interação envolve retorno (<em>Reflexo</em>), relação entre partes e <strong className="text-nova-cyan">custo estrutural</strong>. Aqui você entende a base, escolhe uma entrada, experimenta ferramentas e acessa materiais ou serviços opcionais.
            </p>
          </div>

          {/* Etapa 2: Exatamente duas chamadas principais (Começar + Sophira) + links discretos de apoio */}
          <div className="flex flex-col gap-2 shrink-0 lg:w-64">
            <button
              id="hero-cta-eight-doors"
              type="button"
              onClick={() => {
                onPushReturnPoint?.("Apresentação (Topo)");
                onExpandAndScroll("home-three-paths", "none");
              }}
              className="min-h-[42px] px-4 py-2 rounded-lg bg-nova-neon hover:bg-nova-cyan text-slate-950 font-mono font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Target className="w-4 h-4 text-slate-950 shrink-0" />
              <span>Começar</span>
            </button>

            <button
              id="hero-btn-sophira-door"
              type="button"
              onClick={() => {
                if (onOpenSophiraDoor) {
                  onOpenSophiraDoor();
                } else {
                  onOpenSophiraChat();
                }
              }}
              title="Abrir a porta única da Sophira para escolher entre Sophira integrada e Sophira Beta externa"
              className="min-h-[42px] px-4 py-2 rounded-lg bg-violet-950/45 hover:bg-violet-950/70 border border-violet-500/50 hover:border-violet-400 text-violet-100 hover:text-white font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Bot className="w-4 h-4 text-nova-purple shrink-0" />
              <span>Sophira</span>
            </button>

            <button
              id="hero-btn-use-with-ai"
              type="button"
              onClick={() => {
                if (onOpenUseWithAi) {
                  onOpenUseWithAi();
                } else {
                  onPushReturnPoint?.("Apresentação (Topo)");
                  onNavigateToTab("interop");
                }
              }}
              title="Copiar contextos prontos para usar o ecossistema N.O.V.A. no ChatGPT, Claude, Gemini ou NotebookLM"
              className="min-h-[40px] px-4 py-2 rounded-lg bg-cyan-950/40 hover:bg-cyan-950/70 border border-cyan-500/45 hover:border-nova-cyan text-cyan-100 hover:text-white font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Cpu className="w-4 h-4 text-nova-cyan shrink-0" />
              <span>Use com sua IA</span>
            </button>

            <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-3 gap-y-1 pt-0.5 text-[10.5px] font-mono text-slate-400">
              {onStartTour && (
                <button
                  id="hero-cta-tour"
                  type="button"
                  onClick={onStartTour}
                  className="inline-flex items-center gap-1 hover:text-nova-cyan hover:underline underline-offset-4 cursor-pointer"
                >
                  <Compass className="w-3 h-3 shrink-0" />
                  <span>Tour</span>
                </button>
              )}
              {onOpenVideoModal && (
                <button
                  id="hero-cta-video"
                  type="button"
                  onClick={onOpenVideoModal}
                  className="inline-flex items-center gap-1 hover:text-violet-300 hover:underline underline-offset-4 cursor-pointer"
                >
                  <Play className="w-2.5 h-2.5 fill-current shrink-0" />
                  <span>Vídeo</span>
                </button>
              )}
              <button
                id="hero-btn-produtos-servicos"
                type="button"
                onClick={() => {
                  if (onOpenProdutosServicos) {
                    onOpenProdutosServicos();
                  } else {
                    window.open("https://loja.infinitepay.io/teoria-nova", "_blank", "noopener,noreferrer");
                  }
                }}
                title="Abrir opções comerciais e loja oficial InfinitePay"
                className="inline-flex items-center gap-1 hover:text-emerald-300 hover:underline underline-offset-4 cursor-pointer"
              >
                <ShoppingBag className="w-3 h-3 shrink-0" />
                <span>Produtos</span>
              </button>
              <button
                id="hero-btn-apoiar"
                type="button"
                onClick={() => {
                  onPushReturnPoint?.("Apresentação (Topo)");
                  onNavigateToTab("apoiar");
                }}
                title="Apoiar o ecossistema N.O.V.A. via Pix"
                className="inline-flex items-center gap-1 hover:text-amber-300 hover:underline underline-offset-4 cursor-pointer"
              >
                <Heart className="w-3 h-3 shrink-0" />
                <span>Apoiar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tira fina de 1 linha com os 5 estágios (entrada) + botão prever expansão da base */}
        <nav
          aria-label="Percurso em 5 estágios na página inicial"
          className="relative z-10 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] pt-1"
        >
          {[
            { num: "01", label: "Compreender", target: "home-hero-section", tone: "text-nova-cyan border-cyan-500/35 bg-cyan-950/25" },
            { num: "02", label: "Explorar", target: "home-three-paths", tone: "text-purple-300 border-violet-500/30 bg-violet-950/20" },
            { num: "03", label: "Experimentar", target: "home-stage-experimentar", tone: "text-emerald-300 border-emerald-500/30 bg-emerald-950/20" },
            { num: "04", label: "Aprofundar", target: "home-stage-deepen", tone: "text-sky-300 border-sky-500/30 bg-sky-950/20" },
            { num: "05", label: "Aplicar", target: "home-stage-apply", tone: "text-amber-300 border-amber-500/30 bg-amber-950/20" },
          ].map((st) => (
            <button
              key={st.num}
              type="button"
              onClick={() => onExpandAndScroll(st.target, "none")}
              className={`min-h-[30px] px-2.5 py-1 rounded-md border transition-colors hover:border-white/40 cursor-pointer whitespace-nowrap ${st.tone}`}
            >
              <span className="font-bold">{st.num}</span> {st.label}
            </button>
          ))}
        </nav>

        <div className="relative z-10 pt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[11px] font-sans text-slate-400">
            Quer ver a base antes de escolher? 4 modos, 3 princípios essenciais e acesso ao Documento Matriz.
          </span>
          <button
            id="hero-btn-toggle-base"
            type="button"
            aria-expanded={isHeroBaseExpanded}
            aria-controls="home-hero-base-panel"
            onClick={toggleHeroBaseExpanded}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-950/60 hover:bg-cyan-950/35 border border-cyan-500/35 hover:border-nova-cyan/60 text-cyan-100 hover:text-white text-[11px] font-mono font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-cyan"
          >
            <span>
              {isHeroBaseExpanded
                ? "Recolher visão geral e base"
                : "Expandir visão geral e base"}
            </span>
            {isHeroBaseExpanded ? (
              <ChevronUp className="w-4 h-4 text-nova-cyan shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-nova-cyan shrink-0" />
            )}
          </button>
        </div>

        {isHeroBaseExpanded && (
          <div id="home-hero-base-panel" className="relative z-10 space-y-3.5 pt-2 border-t border-white/10">
            {/* Faixa detalhada da espinha dorsal dos 5 estágios + atalho de salto */}
            <div className="rounded-xl bg-black/40 border border-white/10 p-2.5 space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] font-mono">
                <span className="text-slate-300 font-semibold">
                  Espinha dorsal em 5 estágios · Pergunta aqui: <em className="not-italic text-nova-cyan">“O que é isto e para que serve?”</em>
                </span>
                <span className="text-slate-400">
                  Já conhece? Pule direto para{" "}
                  <button
                    type="button"
                    onClick={() => onExpandAndScroll("home-stage-deepen", "none")}
                    className="text-nova-cyan hover:underline cursor-pointer"
                  >
                    04 Aprofundar
                  </button>{" "}
                  ou{" "}
                  <button
                    type="button"
                    onClick={() => onExpandAndScroll("home-stage-apply", "none")}
                    className="text-emerald-300 hover:underline cursor-pointer"
                  >
                    05 Aplicar
                  </button>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 font-mono text-[11px]">
                {[
                  { num: "01", label: "Compreender", sub: "Visão geral", target: "home-hero-section", tone: "text-nova-cyan border-cyan-500/35 bg-cyan-950/25" },
                  { num: "02", label: "Explorar", sub: "Sua necessidade", target: "home-three-paths", tone: "text-purple-300 border-violet-500/30 bg-violet-950/20" },
                  { num: "03", label: "Experimentar", sub: "Marchas & Simulador", target: "home-stage-experimentar", tone: "text-emerald-300 border-emerald-500/30 bg-emerald-950/20" },
                  { num: "04", label: "Aprofundar", sub: "Metade 1 de 04–05", target: "home-stage-deepen", tone: "text-sky-300 border-sky-500/30 bg-sky-950/20" },
                  { num: "05", label: "Aplicar", sub: "Metade 2 de 04–05", target: "home-stage-apply", tone: "text-amber-300 border-amber-500/30 bg-amber-950/20" },
                ].map((st) => (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => onExpandAndScroll(st.target, "none")}
                    className={`min-h-[38px] px-2 py-1 rounded-lg border text-left transition-colors hover:border-white/40 cursor-pointer flex flex-col justify-center ${st.tone}`}
                  >
                    <span className="font-bold leading-tight truncate">
                      {st.num} · {st.label}
                    </span>
                    <span className="text-[10px] text-slate-400 truncate">{st.sub}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">
                <strong className="text-slate-200">Estágio 01 (Objeto / Regime / Limite):</strong> Interface de leitura e circulação · apresenta a arquitetura e orienta rotas sem substituir decisão humana (<span className="font-mono">λ &gt; 0</span>). <strong className="text-nova-cyan">Próxima etapa:</strong> 02 Explorar ↓
              </p>
            </div>

            {/* Diferenciação de entrada: Ler a base · Ver por lentes · Operar o fluxo · Usar em campo */}
            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                  Manual Interativo · Quatro Modos de Relação com o Ecossistema
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Ler a base · Ver por lentes · Operar o fluxo · Usar em campo
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
                {HERO_FOUR_MODES.map((item) => {
                  const hoverClass =
                    item.accentText === "text-nova-cyan"
                      ? "hover:border-cyan-400/45 hover:bg-cyan-950/20"
                      : item.accentText === "text-nova-purple"
                        ? "hover:border-violet-400/45 hover:bg-violet-950/20"
                        : item.accentText === "text-emerald-400"
                          ? "hover:border-emerald-400/45 hover:bg-emerald-950/20"
                          : "hover:border-amber-400/45 hover:bg-amber-950/20";

                  return (
                    <button
                      key={item.mode}
                      id={`hero-mode-${item.mode.toLowerCase()}`}
                      type="button"
                      onClick={() => executeHeroMode(item)}
                      className={`text-left p-2.5 rounded-xl bg-slate-950/45 border border-white/10 transition-colors cursor-pointer flex flex-col justify-between gap-1.5 min-w-0 group ${hoverClass}`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-xs font-display font-bold uppercase tracking-wide ${item.accentText}`}>
                            {item.mode}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 tabular-nums shrink-0">
                            {item.layerLabel}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-snug font-sans line-clamp-2">
                          {item.summary}
                        </p>
                      </div>
                      <div className="pt-1 border-t border-white/10 flex items-center justify-between gap-2 text-[10.5px] font-mono font-semibold text-slate-200 group-hover:text-white">
                        <span className="truncate">{item.action.label}</span>
                        <ArrowRight className="w-3 h-3 shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Documento Matriz Estruturado (Seções 1–10 + Mapa + PDF Original) */}
            <div>
              <MatrixDocumentExplorer
                variant="home"
                controlledExpanded={isMatrixExpanded}
                onToggleExpanded={onToggleMatrixExpanded}
                onNavigateToTab={onNavigateToTab}
                onNavigateToStep={onNavigateToStep}
                onOpenWikiArticle={onOpenWikiArticle}
                onExpandAndScroll={onExpandAndScroll}
                onOpenSophiraConcept={onOpenSophiraConcept}
                onPushReturnPoint={onPushReturnPoint}
              />
            </div>

            {/* Princípios Essenciais compactados */}
            <div
              id="home-essential-principles"
              className="scroll-mt-24 pt-2 border-t border-white/10 space-y-1.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider">
                  Princípios Essenciais da Arquitetura · Núcleo Invariante
                </h3>
                <span className="text-[11px] font-mono text-slate-400">
                  Base da Relatividade Reflexiva da Coerência
                </span>
              </div>

              <div
                id="home-institutional-identity-link"
                className="flex flex-wrap items-center justify-between gap-2.5 px-3 py-2 rounded-lg bg-[#050a14]/90 border border-white/10"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <img
                      src={BRAND_ASSETS.novaInstitutionalSeal}
                      alt="Selo institucional do Ecossistema N.O.V.A."
                      width={40}
                      height={40}
                      className="w-9 h-9 sm:w-10 sm:h-10 aspect-square rounded-full object-contain bg-[#040712] ring-1 ring-amber-400/35 select-none"
                    />
                    <span className="text-slate-500 font-mono text-xs" aria-hidden="true">·</span>
                    <img
                      src={BRAND_ASSETS.interfaceLogo}
                      alt="Logo oficial da Interface N.O.V.A. mínima"
                      width={40}
                      height={40}
                      className="w-9 h-9 sm:w-10 sm:h-10 aspect-square rounded-full object-contain bg-[#040712] ring-1 ring-cyan-400/35 select-none"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono font-semibold text-slate-200 leading-snug">
                      Aplicação integrante do Ecossistema N.O.V.A. institucional
                    </div>
                    <div className="text-[10.5px] font-sans text-slate-400 leading-snug">
                      Identidade própria da Interface N.O.V.A. mínima em continuidade com a matriz institucional
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <div className="p-2.5 rounded-lg bg-white/[0.025] border border-white/10 flex items-center gap-3">
                  <img
                    src={BRAND_ASSETS.interfaceRrc}
                    alt="Assinatura visual oficial R≈E² da Interface N.O.V.A."
                    width={56}
                    height={56}
                    className="w-12 h-12 sm:w-14 sm:h-14 aspect-square rounded-md object-contain bg-[#040712] ring-1 ring-cyan-400/25 shrink-0 select-none"
                  />
                  <div className="space-y-0.5 min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-nova-cyan block">
                      Relação Fundamental
                    </span>
                    <p className="text-sm font-mono font-bold text-white tabular-nums">
                      R ≈ E² <span className="text-[10.5px] font-sans font-normal text-slate-400">· escalas LDC I–III</span>
                    </p>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-white/[0.025] border border-white/10 space-y-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-nova-neon block">
                    Axioma Central
                  </span>
                  <p className="text-[11.5px] font-serif italic text-slate-100 leading-snug">
                    “Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.”
                  </p>
                </div>

                <div className="p-2.5 rounded-lg bg-white/[0.025] border border-white/10 space-y-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-nova-purple block">
                    Campo Local de Coerência
                  </span>
                  <p className="text-[11.5px] font-serif italic text-slate-100 leading-snug">
                    “Onde há processamento, há um campo local de relações de coerência.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ESTÁGIO 02 — EXPLORAR: POR ONDE COMEÇAR + GAVETA ESTRUTURAL EXPANSÍVEL SOB DEMANDA */}
      <EntryNeedsGuide
        onNavigateToTab={onNavigateToTab}
        onNavigateToStep={onNavigateToStep}
        onOpenWikiArticle={onOpenWikiArticle}
        onExpandAndScroll={onExpandAndScroll}
        onOpenTelemetry={onOpenTelemetry}
        onStartTour={onStartTour}
        onOpenSophiraChat={onOpenSophiraChat}
        onOpenSophiraConcept={onOpenSophiraConcept}
        onOpenHelpTopic={onOpenHelpTopic}
        onPushReturnPoint={onPushReturnPoint}
        isMorePathsExpanded={controlledExploreMoreExpanded}
        onToggleMorePathsExpanded={onToggleExploreMoreExpanded}
        footerSlot={
          <div className="pt-2.5 border-t border-white/10 space-y-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
              <div className="space-y-0.5 min-w-0">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-300 block">
                  Exploração Estrutural do Ecossistema (Sob Demanda)
                </span>
                <span className="text-[11px] font-sans text-slate-400">
                  Expanda o mapa de relações, as 4 dimensões com seus instrumentos ou os 7 percursos por intenção sem alongar a página inicial.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-black/30 border border-white/10 shrink-0">
                <button
                  type="button"
                  aria-expanded={activeExplorePanel === "map"}
                  onClick={() => toggleExplorePanel("map")}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-[11px] font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    activeExplorePanel === "map"
                      ? "bg-violet-500/20 border-violet-400/60 text-white"
                      : "bg-transparent hover:bg-white/[0.04] border-transparent text-slate-300 hover:text-white"
                  }`}
                >
                  <span>Mapa do Ecossistema (10)</span>
                  {activeExplorePanel === "map" ? (
                    <ChevronUp className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  )}
                </button>

                <button
                  type="button"
                  aria-expanded={activeExplorePanel === "dimensions"}
                  onClick={() => toggleExplorePanel("dimensions")}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-[11px] font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    activeExplorePanel === "dimensions"
                      ? "bg-violet-500/20 border-violet-400/60 text-white"
                      : "bg-transparent hover:bg-white/[0.04] border-transparent text-slate-300 hover:text-white"
                  }`}
                >
                  <span>4 Dimensões &amp; Instrumentos</span>
                  {activeExplorePanel === "dimensions" ? (
                    <ChevronUp className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  )}
                </button>

                <button
                  type="button"
                  aria-expanded={activeExplorePanel === "intents"}
                  onClick={() => toggleExplorePanel("intents")}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-[11px] font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    activeExplorePanel === "intents"
                      ? "bg-violet-500/20 border-violet-400/60 text-white"
                      : "bg-transparent hover:bg-white/[0.04] border-transparent text-slate-400 hover:text-white"
                  }`}
                >
                  <span>Outra forma de ver (7 Percursos)</span>
                  {activeExplorePanel === "intents" ? (
                    <ChevronUp className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  )}
                </button>
              </div>
            </div>

            {activeExplorePanel === "map" && (
              <div className="space-y-2.5 pt-1">
                <EcosystemMapPanel
                  onNavigateToTab={onNavigateToTab}
                  onNavigateToStep={onNavigateToStep}
                  onOpenWikiArticle={onOpenWikiArticle}
                  onExpandAndScroll={onExpandAndScroll}
                  onOpenSophiraChat={onOpenSophiraChat}
                  onOpenSophiraConcept={onOpenSophiraConcept}
                  onPushReturnPoint={onPushReturnPoint}
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setExplorePanel("none")}
                    className="min-h-[36px] px-3 py-1 rounded-lg bg-black/45 hover:bg-white/10 border border-nova-border text-[11px] font-mono text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronUp className="w-3.5 h-3.5 text-nova-cyan" />
                    <span>Recolher Mapa do Ecossistema</span>
                  </button>
                </div>
              </div>
            )}

            {activeExplorePanel === "dimensions" && (
              <div className="space-y-5 pt-3 rounded-xl bg-[#090b16]/85 border border-violet-500/20 p-4 sm:p-5">
                {/* 4 Dimensões Complementares conectadas diretamente aos Instrumentos */}
                <div id="home-dimensions-section" className="scroll-mt-24 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider">
                      Arquitetura em Quatro Dimensões Complementares
                    </h4>
                    <span className="text-[11px] font-mono text-slate-400">
                      Teoria · Lente · Protocolo/Ferramenta · Aplicação/Implementação
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                    {dimensions.map((dim) => (
                      <div
                        key={dim.num}
                        className={`bg-black/40 border rounded-lg p-3.5 flex flex-col justify-between gap-2.5 transition-colors ${dim.accent}`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] font-mono">
                            <span className="font-bold tabular-nums">
                              {dim.num}. {dim.title}
                            </span>
                            <span className="text-slate-400">{dim.categoryLabel}</span>
                          </div>
                          <p className="text-xs font-semibold text-white leading-snug">{dim.subtitle}</p>
                          <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                            {dim.description}
                          </p>
                          <p className="text-[10px] font-mono text-nova-cyan/90 pt-1 border-t border-white/10 leading-snug">
                            {dim.linkedInstrumentsHint}
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          {dim.instrumentGroupId && (
                            <button
                              type="button"
                              onClick={() => jumpToInstrumentGroup(dim.instrumentGroupId!)}
                              className="w-full min-h-[34px] py-1 px-2.5 rounded bg-nova-cyan/10 hover:bg-nova-cyan/20 border border-nova-cyan/35 text-[10.5px] font-mono font-semibold text-nova-cyan hover:text-white flex items-center justify-between transition-colors cursor-pointer"
                            >
                              <span>Ver instrumentos</span>
                              <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              onPushReturnPoint?.("Quatro Dimensões");
                              dim.onClick();
                            }}
                            className="w-full min-h-[36px] py-1.5 px-2.5 rounded bg-white/[0.04] hover:bg-white/10 border border-white/10 text-[11px] font-mono font-semibold text-slate-200 hover:text-white flex items-center justify-between transition-colors cursor-pointer"
                          >
                            <span>{dim.actionLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instrumentos Documentados por Função */}
                <div
                  id="home-instruments-section"
                  className="scroll-mt-24 space-y-3 pt-4 border-t border-nova-border/40"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider">
                        Instrumentos Documentados por Função
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Consultar, Explorar, Experimentar e Aprofundar com distinção clara entre teoria, lentes e operação.
                      </p>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Categorias de instrumentos N.O.V.A."
                      className="flex flex-wrap gap-1 p-1 rounded-lg bg-black/50 border border-nova-border/70"
                    >
                      {(
                        [
                          { id: "fundamentacao", label: "01. Fundamentação" },
                          { id: "observacao", label: "02. Observação (Lentes)" },
                          { id: "operacionalizacao", label: "03. Operacionalização" },
                        ] as const
                      ).map((tab) => {
                        const isActive = activeInstrumentGroup === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveInstrumentGroup(tab.id)}
                            className={`min-h-[36px] px-3 py-1 rounded text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                              isActive
                                ? "bg-nova-cyan/20 text-white border border-nova-cyan/50"
                                : "text-slate-400 hover:text-white border border-transparent"
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-black/40 border border-nova-border/60 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-white/10 pb-2">
                      <span className="text-xs font-mono font-bold text-nova-cyan">
                        {currentInstruments.title}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        Consultar · Explorar · Experimentar · Aprofundar
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {currentInstruments.epistemicNote}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {currentInstruments.items.map((item) => (
                        <div
                          key={item.name}
                          className="p-3.5 rounded-lg bg-black/45 border border-white/10 flex flex-col justify-between gap-2.5 min-w-0"
                        >
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-1.5">
                              <h5 className="text-xs font-bold text-white leading-snug">{item.name}</h5>
                              <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                {item.kind} · {item.modeVerb}
                              </span>
                            </div>

                            <dl className="space-y-1.5 text-[11.5px] leading-relaxed">
                              <div>
                                <dt className="inline font-mono font-bold text-nova-cyan">Função: </dt>
                                <dd className="inline text-slate-200">{item.funcao}</dd>
                              </div>
                              <div>
                                <dt className="inline font-mono font-bold text-emerald-300">Exemplo: </dt>
                                <dd className="inline text-slate-300">{item.exemplo}</dd>
                              </div>
                              <div>
                                <dt className="inline font-mono font-bold text-amber-300">Limite: </dt>
                                <dd className="inline text-slate-400">{item.limite}</dd>
                              </div>
                            </dl>
                          </div>

                          <div className="pt-1 border-t border-white/5">
                            <button
                              type="button"
                              onClick={() => {
                                onPushReturnPoint?.("Instrumentos por Função");
                                item.onClick();
                              }}
                              className="min-h-[44px] w-full justify-between px-2.5 rounded-md bg-white/[0.03] hover:bg-nova-cyan/10 text-[11px] font-mono font-bold text-nova-cyan hover:text-white flex items-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <span className="truncate">{item.targetLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setExplorePanel("none")}
                    className="min-h-[36px] px-3 py-1 rounded-lg bg-black/45 hover:bg-white/10 border border-nova-border text-[11px] font-mono text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronUp className="w-3.5 h-3.5 text-nova-purple" />
                    <span>Recolher Dimensões &amp; Instrumentos</span>
                  </button>
                </div>
              </div>
            )}

            {activeExplorePanel === "intents" && (
              <div
                id="home-intent-paths"
                className="scroll-mt-24 space-y-3 pt-3 rounded-xl bg-[#090b16]/85 border border-violet-500/20 p-4 sm:p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider">
                      Outra forma de ver · 7 Percursos por Intenção (3 Grupos)
                    </h4>
                    <p className="text-[11px] font-mono text-slate-400">
                      Visão secundária complementar por objetivo de pesquisa e operação (independente dos 5 estágios e das 8 Marchas).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExplorePanel("none")}
                    className="self-start sm:self-auto min-h-[36px] px-3 py-1 rounded-lg bg-black/45 hover:bg-white/10 border border-nova-border text-[11px] font-mono text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <ChevronUp className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Recolher</span>
                  </button>
                </div>

                <div id="home-intent-paths-content" className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                  {intentPathGroups.map((grp) => (
                    <div
                      key={grp.groupId}
                      className={`p-3.5 rounded-xl bg-black/40 border ${grp.accentBorder} space-y-2.5`}
                    >
                      <div className="border-b border-white/10 pb-2">
                        <div className={`text-xs font-mono font-bold uppercase tracking-wider ${grp.accentText}`}>
                          {grp.groupTitle}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                          {grp.groupSubtitle}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {grp.items.map((path) => {
                          const Icon = path.icon;
                          const isHighlighted = highlightedIntentPathId === path.id;
                          return (
                            <button
                              key={path.id}
                              id={`intent-path-${path.id}`}
                              type="button"
                              onClick={() => {
                                onPushReturnPoint?.("Explorar por Intenção");
                                path.onClick();
                              }}
                              className={`scroll-mt-28 w-full min-h-[50px] text-left p-2.5 rounded-lg border transition-all flex items-start gap-2.5 cursor-pointer group ${
                                isHighlighted
                                  ? "bg-nova-cyan/15 border-nova-cyan ring-2 ring-nova-cyan shadow-[0_0_16px_rgba(6,182,212,0.2)]"
                                  : "bg-black/45 hover:bg-black/70 border-nova-border/70 hover:border-nova-cyan/70"
                              }`}
                            >
                              <div className="p-1.5 rounded bg-nova-cyan/10 border border-nova-cyan/20 text-nova-cyan shrink-0 mt-0.5">
                                <Icon className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0 flex-1 space-y-0.5">
                                <div className="text-xs font-bold text-white group-hover:text-nova-cyan transition-colors flex items-start justify-between gap-2">
                                  <span className="leading-snug">
                                    {path.label}
                                    {isHighlighted && (
                                      <span className="ml-2 text-[10px] font-mono text-nova-cyan uppercase tracking-wider">
                                        · indicado
                                      </span>
                                    )}
                                  </span>
                                  <ArrowRight className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                                </div>
                                <p className="text-[10.5px] text-slate-400 leading-snug">
                                  {path.detail}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        }
      />
    </div>
  );
};

interface EpistemicFoundationsSectionProps {
  onNavigateToTab: (tab: AppTab) => void;
  onPushReturnPoint?: (originLabel: string) => void;
  defaultOpenBoth?: boolean;
}

export const EpistemicFoundationsSection: React.FC<EpistemicFoundationsSectionProps> = ({
  onNavigateToTab,
  onPushReturnPoint,
  defaultOpenBoth = false,
}) => {
  const [showPropositions, setShowPropositions] = useState(defaultOpenBoth);
  const [showEpistemicDistinction, setShowEpistemicDistinction] = useState(defaultOpenBoth);

  const sixPropositions = [
    {
      num: "1",
      title: "Toda interação possui um custo estrutural.",
      detail:
        "Processar informação, estabelecer relações, modificar uma configuração ou interagir com outro sistema implica alterações e custos para a estrutura envolvida.",
    },
    {
      num: "2",
      title: "Onde há processamento, há um campo local de relações de coerência.",
      detail:
        "A coerência não é considerada uma propriedade absoluta e independente. Ela é relativa ao sistema observado e ao referencial utilizado.",
    },
    {
      num: "3",
      title: "A diferença não precisa representar uma ruptura.",
      detail:
        "Sistemas podem entrar em contato com informações, estruturas e perspectivas diferentes sem necessariamente perder sua identidade. O atrito pode produzir aprendizagem, reorganização e aumento de resolução.",
    },
    {
      num: "4",
      title: "A continuidade pode coexistir com a transformação.",
      detail:
        "Uma estrutura pode modificar sua forma, seus componentes e seus métodos sem necessariamente perder aquilo que caracteriza sua identidade.",
    },
    {
      num: "5",
      title: "Sistemas complexos dependem de múltiplas relações simultâneas.",
      detail:
        "A estabilidade não depende necessariamente de um único centro de organização. Diferentes estruturas podem coexistir, influenciar-se e reorganizar o mesmo campo.",
    },
    {
      num: "6",
      title: "A capacidade de reorganização também pode ser observada como propriedade estrutural.",
      detail:
        "A investigação das Leis da Dinâmica Causal (LDC I–III) procura descrever expansões sucessivas da mesma estrutura causal fundamental até regimes de maior integração e fechamento auto-reflexivo.",
    },
  ];

  const epistemicTiers = [
    {
      label: "Fundamentos documentados",
      text: `Princípios centrais da RRC, axiomas operacionais e catalogação pública depositada no OSF (DOI: ${DOI_CANONICO}).`,
    },
    {
      label: "Formulações matemáticas",
      text: "Expressões formais R ≈ E² e resoluções LDC I–III (com parâmetros λ, C, M, P, R, Δ, ∇, λ') estruturadas como modelo teórico e descritivo de dinâmica informacional.",
    },
    {
      label: "Instrumentos operacionais",
      text: "Lentes Gravitacionais Informacionais (Prometheus, CMR, Três Corpos), protocolos (PATI, Saída, F.A.S.E., Sala Circular), Atlas N.O.V.A. e Matriz de Densidade 5x5.",
    },
    {
      label: "Hipóteses e especulações",
      text: "Aproximações ontológicas e interpretações físicas de amplo alcance permanecem abertas à crítica, revisão e confronto conceitual.",
    },
    {
      label: "Resultados de aplicação",
      text: "Leituras de atrito (Δ), calibrações de marcha (M1–M8) e relatórios gerados em cenários humanos ou organizacionais dependem sempre do referencial e da soberania do operador.",
    },
    {
      label: "Validações externas",
      text: "A N.O.V.A. foi desenvolvida sem infraestrutura laboratorial clássica. A existência desta implementação computacional materializa procedimentos, mas não constitui, isoladamente, validação experimental das hipóteses físicas da teoria.",
    },
  ];

  return (
    <div id="home-epistemic-foundations" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-3.5">
      {/* Bloco A: 6 Proposições Fundamentais */}
      <div className="rounded-xl bg-[#0a0d18]/90 border border-violet-500/25 p-4 space-y-3">
        <button
          type="button"
          aria-expanded={showPropositions}
          onClick={() => setShowPropositions((prev) => !prev)}
          className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left cursor-pointer group"
        >
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-nova-purple font-bold block">
              O que o Ecossistema investiga
            </span>
            <span className="text-xs sm:text-sm font-bold text-white group-hover:text-nova-cyan transition-colors block">
              As 6 Proposições Fundamentais da Investigação N.O.V.A.
            </span>
          </div>
          {showPropositions ? (
            <ChevronUp className="w-4 h-4 text-nova-purple shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-nova-purple shrink-0" />
          )}
        </button>

        {showPropositions && (
          <div className="space-y-2 pt-2 border-t border-white/10">
            {sixPropositions.map((prop) => (
              <div key={prop.num} className="p-3 rounded-lg bg-slate-950/50 border border-white/10 space-y-1">
                <div className="text-xs font-bold text-white">
                  <span className="font-mono text-nova-purple mr-1.5 tabular-nums">{prop.num}.</span>
                  {prop.title}
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{prop.detail}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bloco B: Distinção entre Conhecimento, Instrumento e Validação */}
      <div className="rounded-xl bg-[#110f0a]/90 border border-amber-500/25 p-4 space-y-3">
        <button
          type="button"
          aria-expanded={showEpistemicDistinction}
          onClick={() => setShowEpistemicDistinction((prev) => !prev)}
          className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left cursor-pointer group"
        >
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
              <Scale className="w-3 h-3 shrink-0" />
              <span>Limites e Abertura Científica</span>
            </span>
            <span className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-200 transition-colors block">
              Distinção entre Conhecimento, Operação e Validação Externa
            </span>
          </div>
          {showEpistemicDistinction ? (
            <ChevronUp className="w-4 h-4 text-amber-300 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-amber-300 shrink-0" />
          )}
        </button>

        {showEpistemicDistinction && (
          <div className="space-y-2 pt-2 border-t border-white/10">
            {epistemicTiers.map((tier) => (
              <div key={tier.label} className="p-3 rounded-lg bg-black/30 border border-amber-500/15 space-y-1">
                <span className="text-[11px] font-mono font-bold text-amber-300 block">
                  {tier.label}
                </span>
                <p className="text-[11px] text-slate-300 leading-relaxed">{tier.text}</p>
              </div>
            ))}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
              <span>DOI de Referência: {DOI_CANONICO}</span>
              <button
                type="button"
                onClick={() => {
                  onPushReturnPoint?.("Limites e Abertura Científica");
                  onNavigateToTab("doi");
                }}
                className="text-amber-300 hover:text-white underline cursor-pointer"
              >
                Ver Catálogo & Limites Metodológicos →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface DeepenAndApplyHubProps {
  activeDeepPanel04: HomeDeepPanel04;
  onChangeDeepPanel04: (panel: HomeDeepPanel04) => void;
  activeDeepPanel05: HomeDeepPanel05;
  onChangeDeepPanel05: (panel: HomeDeepPanel05) => void;
  onNavigateToTab: (tab: AppTab) => void;
  onOpenWikiArticle: (layer: WikiLayer, pageId?: string) => void;
  onOpenSophiraChat: () => void;
  onPushReturnPoint?: (originLabel: string) => void;
  onOpenProdutosServicos?: () => void;
  onOpenUseWithAi?: () => void;
  expandedContent04?: React.ReactNode;
  expandedContent05?: React.ReactNode;
  isDeepenExpanded?: boolean;
  onToggleDeepenExpanded?: () => void;
  isApplyExpanded?: boolean;
  onToggleApplyExpanded?: () => void;
}

export const DeepenAndApplyHub: React.FC<DeepenAndApplyHubProps> = ({
  activeDeepPanel04,
  onChangeDeepPanel04,
  activeDeepPanel05,
  onChangeDeepPanel05,
  onNavigateToTab,
  onOpenWikiArticle,
  onOpenSophiraChat,
  onPushReturnPoint,
  onOpenProdutosServicos,
  onOpenUseWithAi,
  expandedContent04,
  expandedContent05,
  isDeepenExpanded: controlledDeepenExpanded,
  onToggleDeepenExpanded,
  isApplyExpanded: controlledApplyExpanded,
  onToggleApplyExpanded,
}) => {
  const [localDeepenExpanded, setLocalDeepenExpanded] = useState<boolean>(false);
  const [localApplyExpanded, setLocalApplyExpanded] = useState<boolean>(false);

  const isDeepenExpanded =
    controlledDeepenExpanded !== undefined ? controlledDeepenExpanded : localDeepenExpanded;
  const isApplyExpanded =
    controlledApplyExpanded !== undefined ? controlledApplyExpanded : localApplyExpanded;

  const toggleDeepen = () => {
    if (onToggleDeepenExpanded) {
      onToggleDeepenExpanded();
    } else {
      setLocalDeepenExpanded((prev) => !prev);
    }
  };
  const toggleApply = () => {
    if (onToggleApplyExpanded) {
      onToggleApplyExpanded();
    } else {
      setLocalApplyExpanded((prev) => !prev);
    }
  };

  const scrollIfOutsideViewport = (id: string) => {
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < 16 || rect.top > window.innerHeight * 0.78) {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }, 60);
  };

  const toggleDeepPanel04 = (target: Exclude<HomeDeepPanel04, "none">) => {
    const next = activeDeepPanel04 === target ? "none" : target;
    onChangeDeepPanel04(next);
    if (next !== "none") scrollIfOutsideViewport("home-deep-reader-04");
  };

  const toggleDeepPanel05 = (target: Exclude<HomeDeepPanel05, "none">) => {
    const next = activeDeepPanel05 === target ? "none" : target;
    onChangeDeepPanel05(next);
    if (next !== "none") scrollIfOutsideViewport("home-deep-reader-05");
  };

  return (
    <section
      id="home-complementary-access"
      className="scroll-mt-24 bg-[#080c13] border border-slate-700/50 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl text-left"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-white/10 pb-3.5">
        <div className="space-y-0.5">
          <span className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider block">
            04–05 — Aprofundar e Aplicar
          </span>
          <h3 className="text-base sm:text-lg font-display font-bold text-white tracking-tight">
            Acervo Formal, Instrumentos e Caminhos de Aplicação (duas metades)
          </h3>
        </div>
        <span className="text-[11px] font-sans text-slate-400">
          Bloco único dividido em 04 — Aprofundar e 05 — Aplicar
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* METADE 04 — APROFUNDAR */}
        <div
          id="home-stage-deepen"
          className="scroll-mt-24 rounded-xl bg-[#07111c]/80 border border-cyan-500/25 p-4 space-y-3"
        >
          <div className="space-y-1 border-b border-cyan-500/15 pb-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-nova-cyan">
                04 — Aprofundar (Teoria &amp; Acervo)
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                ~5 a 20 min · N.O.V.A. · TEORIA / ACERVO · CIRCULAÇÃO
              </span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              <strong className="text-white">Pergunta:</strong> “Quais são os fundamentos formais e limites?” · Expande equações, Wiki, Atlas (50 Pontos) e DOI. Não substitui evidência empírica independente. <strong className="text-nova-cyan">Outra metade:</strong> 05 — Aplicar →
            </p>
            <button
              id="stage4-btn-toggle-deepen"
              type="button"
              aria-expanded={isDeepenExpanded}
              aria-controls="home-stage-deepen-panel"
              onClick={toggleDeepen}
              className="w-full min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-950/65 hover:bg-cyan-950/35 border border-cyan-500/35 hover:border-nova-cyan/60 text-cyan-100 hover:text-white text-[11px] font-mono font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-cyan"
            >
              <span>
                {isDeepenExpanded
                  ? "Recolher 04 — Aprofundar"
                  : "Expandir 04 — Aprofundar"}
              </span>
              {isDeepenExpanded ? (
                <ChevronUp className="w-4 h-4 text-nova-cyan shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-nova-cyan shrink-0" />
              )}
            </button>
          </div>

          {isDeepenExpanded && (
          <div id="home-stage-deepen-panel" className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              aria-expanded={activeDeepPanel04 === "theory"}
              aria-controls="home-deep-reader-04"
              onClick={() => toggleDeepPanel04("theory")}
              className={`min-h-[56px] p-2.5 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-cyan ${
                activeDeepPanel04 === "theory"
                  ? "bg-cyan-500/15 border-nova-cyan text-white"
                  : "bg-slate-950/45 hover:bg-cyan-950/25 border-white/10 hover:border-cyan-400/45 text-slate-200"
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white leading-snug">Teoria RRC &amp; LDC I–III</div>
                <div className="text-[10.5px] text-slate-400 leading-snug">R ≈ E², axiomas e equações</div>
              </div>
              {activeDeepPanel04 === "theory" ? (
                <ChevronUp className="w-4 h-4 text-nova-cyan shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-nova-cyan shrink-0" />
              )}
            </button>

            <button
              type="button"
              aria-expanded={activeDeepPanel04 === "epistemic"}
              aria-controls="home-deep-reader-04"
              onClick={() => toggleDeepPanel04("epistemic")}
              className={`min-h-[56px] p-2.5 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                activeDeepPanel04 === "epistemic"
                  ? "bg-amber-500/15 border-amber-400 text-white"
                  : "bg-slate-950/45 hover:bg-amber-950/20 border-white/10 hover:border-amber-400/45 text-slate-200"
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white leading-snug">6 Proposições &amp; Limites</div>
                <div className="text-[10.5px] text-slate-400 leading-snug">Estatuto e abertura científica</div>
              </div>
              {activeDeepPanel04 === "epistemic" ? (
                <ChevronUp className="w-4 h-4 text-amber-300 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-amber-300 shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onPushReturnPoint?.("Estágio 04 · Aprofundar");
                onNavigateToTab("wiki");
              }}
              className="min-h-[56px] p-2.5 rounded-lg bg-slate-950/45 hover:bg-cyan-950/25 border border-white/10 hover:border-cyan-400/45 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer group"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white group-hover:text-nova-cyan leading-snug">
                  Wiki Teórica (6 Camadas)
                </div>
                <div className="text-[10.5px] text-slate-400 leading-snug">Glossário, Lentes e Protocolos</div>
              </div>
              <ArrowRight className="w-4 h-4 text-nova-cyan/80 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => {
                onPushReturnPoint?.("Estágio 04 · Aprofundar");
                onNavigateToTab("atlas");
              }}
              className="min-h-[56px] p-2.5 rounded-lg bg-slate-950/45 hover:bg-cyan-950/25 border border-white/10 hover:border-cyan-400/45 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer group"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white group-hover:text-nova-cyan leading-snug">
                  Atlas N.O.V.A. (50 Pontos)
                </div>
                <div className="text-[10.5px] text-slate-400 leading-snug">5 Grupos · 11 Geometrias</div>
              </div>
              <ArrowRight className="w-4 h-4 text-nova-cyan/80 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => {
                onPushReturnPoint?.("Estágio 04 · Aprofundar");
                onNavigateToTab("doi");
              }}
              className="min-h-[56px] p-2.5 rounded-lg bg-slate-950/45 hover:bg-cyan-950/25 border border-white/10 hover:border-cyan-400/45 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer group"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white group-hover:text-nova-cyan leading-snug">
                  Catálogo DOI (1–12)
                </div>
                <div className="text-[10.5px] text-slate-400 leading-snug">Documentos formais OSF</div>
              </div>
              <ArrowRight className="w-4 h-4 text-nova-cyan/80 shrink-0" />
            </button>

            <button
              type="button"
              aria-expanded={activeDeepPanel04 === "acronym"}
              aria-controls="home-deep-reader-04"
              onClick={() => toggleDeepPanel04("acronym")}
              className={`min-h-[56px] p-2.5 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-cyan ${
                activeDeepPanel04 === "acronym"
                  ? "bg-cyan-500/15 border-nova-cyan text-white"
                  : "bg-slate-950/45 hover:bg-cyan-950/25 border-white/10 hover:border-cyan-400/45 text-slate-200"
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white leading-snug">Acrônimo N.O.V.A.</div>
                <div className="text-[10.5px] text-slate-400 leading-snug">Núcleo · Observação · Vibracional · Ação</div>
              </div>
              {activeDeepPanel04 === "acronym" ? (
                <ChevronUp className="w-4 h-4 text-nova-cyan shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-nova-cyan shrink-0" />
              )}
            </button>
          </div>

          {activeDeepPanel04 !== "none" && expandedContent04 && (
            <div
              id="home-deep-reader-04"
              className="scroll-mt-24 pt-3 border-t border-cyan-500/25 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-nova-cyan">
                  Leitura aberta em 04 — Aprofundar
                </span>
                <button
                  type="button"
                  onClick={() => onChangeDeepPanel04("none")}
                  className="min-h-[34px] px-3 py-1 rounded-lg bg-black/45 hover:bg-white/10 border border-nova-border text-[11px] font-mono text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-cyan"
                >
                  <ChevronUp className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                  <span>Recolher leitura</span>
                </button>
              </div>
              {expandedContent04}
            </div>
          )}
          </div>
          )}
        </div>

        {/* METADE 05 — APLICAR */}
        <div
          id="home-stage-apply"
          className="scroll-mt-24 rounded-xl bg-[#071412]/80 border border-emerald-500/25 p-4 space-y-3"
        >
          <div className="space-y-1 border-b border-emerald-500/15 pb-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
                05 — Aplicar (Campo, IAs &amp; Ofertas)
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {COMMERCIAL_CATALOG_META.regimeDeclaration} · λ &gt; 0
              </span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              <strong className="text-white">Pergunta:</strong> “Como levo isto para a prática ou apoio externo?” · Reúne usos gratuitos, IA e acesso à loja oficial InfinitePay (<strong className="text-slate-200">F.A.C.I. — Faça Algo Com Isso</strong>; preços e prazos verificados na loja). Não substitui decisão humana.
            </p>
            <button
              id="stage5-btn-toggle-apply"
              type="button"
              aria-expanded={isApplyExpanded}
              aria-controls="home-stage-apply-panel"
              onClick={toggleApply}
              className="w-full min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-950/65 hover:bg-emerald-950/35 border border-emerald-500/35 hover:border-emerald-400/60 text-emerald-100 hover:text-white text-[11px] font-mono font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>
                {isApplyExpanded
                  ? "Recolher 05 — Aplicar"
                  : "Expandir 05 — Aplicar"}
              </span>
              {isApplyExpanded ? (
                <ChevronUp className="w-4 h-4 text-emerald-300 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-emerald-300 shrink-0" />
              )}
            </button>
          </div>

          {isApplyExpanded && (
          <div id="home-stage-apply-panel" className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onPushReturnPoint?.("Estágio 05 · Aplicar");
                onNavigateToTab("specialized");
              }}
              className="min-h-[56px] p-2.5 rounded-lg bg-slate-950/45 hover:bg-emerald-950/25 border border-white/10 hover:border-emerald-400/45 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer group"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white group-hover:text-emerald-300 leading-snug">
                  10 Usos Especializados
                </div>
                <div className="text-[10.5px] text-slate-400 leading-snug">Aplicações em campo e projetos</div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-400/80 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => {
                onPushReturnPoint?.("Estágio 05 · Aplicar");
                onOpenWikiArticle("protocols");
              }}
              className="min-h-[56px] p-2.5 rounded-lg bg-slate-950/45 hover:bg-emerald-950/25 border border-white/10 hover:border-emerald-400/45 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer group"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white group-hover:text-emerald-300 leading-snug">
                  Protocolos na Wiki
                </div>
                <div className="text-[10.5px] text-slate-400 leading-snug">PATI, Saída e Sala Circular</div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-400/80 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (onOpenUseWithAi) {
                  onOpenUseWithAi();
                } else {
                  onPushReturnPoint?.("Estágio 05 · Aplicar");
                  onNavigateToTab("interop");
                }
              }}
              className="min-h-[56px] p-2.5 rounded-lg bg-slate-950/45 hover:bg-emerald-950/25 border border-white/10 hover:border-emerald-400/45 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer group"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white group-hover:text-emerald-300 leading-snug">
                  Use com sua IA &amp; API
                </div>
                <div className="text-[10.5px] text-slate-400 leading-snug">Contextos prontos e endpoints SDF/CAC</div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-400/80 shrink-0" />
            </button>

            <div className="min-h-[56px] p-2.5 rounded-lg bg-slate-950/45 border border-white/10 flex flex-col justify-between gap-1.5">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5 leading-snug">
                <Bot className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                <span>Sophira (escolha a superfície)</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-1.5">
                <button
                  type="button"
                  onClick={onOpenSophiraChat}
                  className="flex-1 min-h-[34px] px-2 py-1 rounded bg-violet-500/20 hover:bg-violet-500/35 border border-violet-400/40 text-purple-100 hover:text-white text-[10.5px] font-mono font-bold transition-colors cursor-pointer text-center leading-tight"
                >
                  Sophira integrada
                </button>
                <a
                  id="stage5-btn-explorar-sophira-beta"
                  href="https://ecossistema-n-o-v-a.ai.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[34px] px-2 py-1 rounded bg-black/40 hover:bg-cyan-500/15 border border-white/15 hover:border-cyan-400/45 text-slate-200 hover:text-white text-[10.5px] font-mono font-bold transition-colors flex items-center justify-center gap-1 text-center leading-tight"
                  title="Abrir Sophira Beta externa em aplicação independente (nova aba)"
                >
                  <span>Sophira Beta externa</span>
                  <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                </a>
              </div>
            </div>

            <button
              type="button"
              aria-expanded={activeDeepPanel05 === "five-modules"}
              aria-controls="home-deep-reader-05"
              onClick={() => toggleDeepPanel05("five-modules")}
              className={`min-h-[56px] p-2.5 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                activeDeepPanel05 === "five-modules"
                  ? "bg-emerald-500/15 border-emerald-400 text-white"
                  : "bg-slate-950/45 hover:bg-emerald-950/25 border-white/10 hover:border-emerald-400/45 text-slate-200"
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white leading-snug">5 Módulos da Triagem</div>
                <div className="text-[10.5px] text-slate-400 leading-snug">Radar Δ → Sala → Malha → Fosso</div>
              </div>
              {activeDeepPanel05 === "five-modules" ? (
                <ChevronUp className="w-4 h-4 text-emerald-300 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-emerald-300 shrink-0" />
              )}
            </button>

            <div className="min-h-[56px] grid grid-cols-2 gap-1.5">
              <button
                type="button"
                aria-expanded={activeDeepPanel05 === "rules"}
                aria-controls="home-deep-reader-05"
                onClick={() => toggleDeepPanel05("rules")}
                className={`p-2 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-cyan ${
                  activeDeepPanel05 === "rules"
                    ? "bg-cyan-500/15 border-nova-cyan text-white"
                    : "bg-slate-950/45 hover:bg-white/[0.05] border-white/10 hover:border-white/25 text-slate-200"
                }`}
                title="Regras Permanentes (λ-Protocol)"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-white leading-tight">λ-Protocol</div>
                  <div className="text-[9.5px] text-slate-400 leading-tight">9 Regras</div>
                </div>
                {activeDeepPanel05 === "rules" ? (
                  <ChevronUp className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onPushReturnPoint?.("Estágio 05 · Aplicar");
                  onNavigateToTab("apoiar");
                }}
                className="p-2 rounded-lg bg-slate-950/45 hover:bg-amber-950/25 border border-white/10 hover:border-amber-400/45 text-left flex items-center justify-between gap-1 transition-colors cursor-pointer group"
                title="Apoiar N.O.V.A. (Pix Voluntário)"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-amber-200 group-hover:text-white leading-tight">
                    Apoiar
                  </div>
                  <div className="text-[9.5px] text-slate-400 leading-tight">Pix</div>
                </div>
                <Heart className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              </button>
            </div>

            {activeDeepPanel05 !== "none" && expandedContent05 && (
              <div
                id="home-deep-reader-05"
                className="sm:col-span-2 scroll-mt-24 pt-3 border-t border-emerald-500/25 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-emerald-300">
                    Leitura aberta em 05 — Aplicar
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeDeepPanel05("none")}
                    className="min-h-[34px] px-3 py-1 rounded-lg bg-black/45 hover:bg-white/10 border border-nova-border text-[11px] font-mono text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <ChevronUp className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    <span>Recolher leitura</span>
                  </button>
                </div>
                {expandedContent05}
              </div>
            )}

            <div className="sm:col-span-2 p-3 rounded-lg bg-slate-950/60 border border-emerald-500/30 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start gap-2 min-w-0">
                  <ShoppingBag className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white leading-snug">
                      Produtos, Serviços &amp; Loja Oficial InfinitePay
                    </div>
                    <div className="text-[10.5px] text-slate-300 leading-snug">
                      F.A.C.I. (Faça Algo Com Isso) e {COMMERCIAL_CATALOG_META.faseAcronym} ({COMMERCIAL_CATALOG_META.faseMeaning}) · Verificado na loja em {COMMERCIAL_CATALOG_META.verifiedDate}
                    </div>
                  </div>
                </div>
                <button
                  id="stage5-btn-produtos-servicos"
                  type="button"
                  onClick={() => {
                    if (onOpenProdutosServicos) {
                      onOpenProdutosServicos();
                    } else {
                      window.open(COMMERCIAL_CATALOG_META.storeUrl, "_blank", "noopener,noreferrer");
                    }
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-100 hover:text-white text-[11px] font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition-colors"
                >
                  <span>Ver catálogo e condições</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10.5px]">
                {COMMERCIAL_OFFERS.map((offer) => (
                  <a
                    key={offer.id}
                    href={offer.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${offer.nomeLojaOficial} — ${offer.preco} (${offer.prazo})`}
                    className="px-2.5 py-2 rounded bg-black/40 hover:bg-emerald-950/35 border border-white/10 hover:border-emerald-400/45 flex items-start justify-between gap-2 min-w-0 transition-colors"
                  >
                    <span className="text-slate-200 leading-snug">
                      {offer.nome.replace(" (Faça Algo Com Isso)", "")}
                    </span>
                    <span className="font-mono text-emerald-300 shrink-0 whitespace-nowrap pt-0.5">
                      {offer.preco.replace(" (pagamento único)", "")}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          </div>
          )}
        </div>
      </div>
    </section>
  );
};

interface ComplementaryAccessSectionProps {
  onNavigateToTab: (tab: AppTab) => void;
  onOpenSophiraChat: () => void;
  onPushReturnPoint?: (originLabel: string) => void;
}

export const ComplementaryAccessSection: React.FC<ComplementaryAccessSectionProps> = ({
  onNavigateToTab,
  onOpenSophiraChat,
  onPushReturnPoint,
}) => (
  <DeepenAndApplyHub
    activeDeepPanel04="none"
    onChangeDeepPanel04={() => {}}
    activeDeepPanel05="none"
    onChangeDeepPanel05={() => {}}
    onNavigateToTab={onNavigateToTab}
    onOpenWikiArticle={() => onNavigateToTab("wiki")}
    onOpenSophiraChat={onOpenSophiraChat}
    onPushReturnPoint={onPushReturnPoint}
  />
);
