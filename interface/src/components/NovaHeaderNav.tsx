import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Bot,
  ChevronDown,
  Compass,
  ExternalLink,
  Eye,
  FileText,
  Heart,
  Layers,
  MapPin,
  Menu,
  Play,
  Shield,
  ShoppingBag,
  Sliders,
  Sparkles,
  Target,
  User,
  X,
} from "lucide-react";
import { HelpButton, HELP_TOPICS, HelpTopic } from "./HelpModal";
import { BRAND_ASSETS } from "../config/brandAssets";

export type AppTab =
  | "home"
  | "modules"
  | "specialized"
  | "wiki"
  | "doi"
  | "criador"
  | "interop"
  | "atlas"
  | "apoiar";

export type WikiLayer = "camada1" | "camada2" | "camada3" | "protocols" | "catalog" | "lenses";

export type HomeBlockTarget =
  | "home-hero-section"
  | "home-matrix-explorer"
  | "home-essential-principles"
  | "home-three-paths"
  | "home-ecosystem-map"
  | "home-eight-doors"
  | "home-intent-paths"
  | "home-dimensions-section"
  | "home-instruments-section"
  | "home-epistemic-foundations"
  | "home-acronym-block"
  | "home-five-modules"
  | "home-stage-experimentar"
  | "home-stage-deepen"
  | "home-stage-apply"
  | "home-complementary-access"
  | "bloco_teoria"
  | "home_simulator"
  | "bloco_prometheus"
  | "home-quick-actions"
  | "home-permanent-rules";

interface NovaHeaderNavProps {
  activeTab: AppTab;
  activeWikiLayer?: WikiLayer;
  activeHomeBlock?: HomeBlockTarget | string | null;
  locationDetail?: string;
  modoLambdaLivre: boolean;
  tourStep: number | null;
  onSelectTab: (tab: AppTab) => void;
  onSelectModuleStep?: (step: number) => void;
  onOpenHomeBlock: (blockId: HomeBlockTarget) => void;
  onOpenWikiLayer: (layer: WikiLayer, pageId?: string) => void;
  onStartTour: () => void;
  onOpenVideoModal?: () => void;
  onOpenHelpTopic: (topic: HelpTopic) => void;
  onOpenSophiraChat: () => void;
  onOpenSophiraDoor?: () => void;
  onOpenPainelVivo?: () => void;
  onOpenProdutosServicos?: () => void;
  onOpenUseWithAi?: () => void;
}

type GroupKey = "percurso" | "ferramentas" | "acervo" | "sophira" | "aplicar" | "comecar";

const TAB_TITLES: Record<AppTab, string> = {
  home: "Início · Visão Progressiva do Ecossistema",
  modules: "Ferramentas · Módulos de Operação (PATI & SDF)",
  specialized: "Ferramentas · 10 Usos Especializados",
  wiki: "Acervo · Wiki Teórica",
  doi: "Acervo · Catálogo DOI (1–12)",
  criador: "Aplicar · Matheus P. Wolvo (Criador)",
  interop: "Ferramentas · Use com sua IA & API",
  atlas: "Atlas · Cartografia N.O.V.A. (50 Pontos)",
  apoiar: "Aplicar · Apoiar N.O.V.A.",
};

interface MenuItemDef {
  id?: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick?: () => void;
  href?: string;
}

interface MenuGroupDef {
  key: Exclude<GroupKey, "comecar">;
  shortLabel: string;
  fullLabel: string;
  isActive: boolean;
  icon: React.ComponentType<{ className?: string }>;
  items: MenuItemDef[];
}

export const NovaHeaderNav: React.FC<NovaHeaderNavProps> = ({
  activeTab,
  activeWikiLayer,
  activeHomeBlock,
  locationDetail,
  modoLambdaLivre,
  tourStep,
  onSelectTab,
  onOpenHomeBlock,
  onOpenWikiLayer,
  onStartTour,
  onOpenVideoModal,
  onOpenHelpTopic,
  onOpenSophiraChat,
  onOpenSophiraDoor,
  onOpenPainelVivo,
  onOpenProdutosServicos,
  onOpenUseWithAi,
}) => {
  const [openDropdown, setOpenDropdown] = useState<GroupKey | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<GroupKey | null>("percurso");
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const comecarButtonRef = useRef<HTMLButtonElement | null>(null);
  const [comecarMobilePos, setComecarMobilePos] = useState<{ isMobile: boolean; top: number }>({
    isMobile: false,
    top: 64,
  });

  useEffect(() => {
    const updateComecarPosition = () => {
      const isMobile = window.innerWidth <= 640;
      const rect = comecarButtonRef.current?.getBoundingClientRect();
      const top = rect ? Math.max(8, Math.round(rect.bottom + 8)) : 64;
      setComecarMobilePos({ isMobile, top });
    };

    if (openDropdown === "comecar") {
      updateComecarPosition();
      window.addEventListener("resize", updateComecarPosition);
      window.addEventListener("scroll", updateComecarPosition, true);
    }

    const handleOutsideClick = (event: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("resize", updateComecarPosition);
      window.removeEventListener("scroll", updateComecarPosition, true);
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openDropdown]);

  const closeAllMenus = () => {
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
  };

  const isPercursoActive =
    activeTab === "home" &&
    (activeHomeBlock === "home-hero-section" ||
      activeHomeBlock === "home-three-paths" ||
      activeHomeBlock === "home-stage-experimentar" ||
      activeHomeBlock === "home-stage-deepen" ||
      activeHomeBlock === "home-stage-apply" ||
      activeHomeBlock === "home-complementary-access");

  const isFerramentasActive =
    activeTab === "modules" ||
    activeTab === "specialized" ||
    activeTab === "interop" ||
    activeTab === "atlas" ||
    (activeTab === "wiki" && activeWikiLayer === "protocols") ||
    (activeTab === "home" &&
      (activeHomeBlock === "home_simulator" ||
        activeHomeBlock === "home-instruments-section" ||
        activeHomeBlock === "home-permanent-rules" ||
        activeHomeBlock === "home-eight-doors" ||
        activeHomeBlock === "home-quick-actions"));

  const isAcervoActive =
    activeTab === "doi" ||
    (activeTab === "wiki" && activeWikiLayer !== "protocols") ||
    (activeTab === "home" &&
      (activeHomeBlock === "home-matrix-explorer" ||
        activeHomeBlock === "home-essential-principles" ||
        activeHomeBlock === "bloco_teoria" ||
        activeHomeBlock === "home-ecosystem-map" ||
        activeHomeBlock === "home-dimensions-section" ||
        activeHomeBlock === "home-epistemic-foundations" ||
        activeHomeBlock === "bloco_prometheus" ||
        activeHomeBlock === "home-acronym-block" ||
        activeHomeBlock === "home-intent-paths"));

  const isAplicarActive = activeTab === "criador" || activeTab === "apoiar";
  const isComecarActive = tourStep !== null;

  const comecarAquiItems: MenuItemDef[] = [
    {
      id: "nav-btn-como-usar",
      label: "Como Usar (Ajuda)",
      description: "Entenda as 3 rotas rápidas e como usar a interface em 1 minuto",
      icon: Sparkles,
      onClick: () => {
        onOpenHelpTopic(HELP_TOPICS.interface_overview);
        closeAllMenus();
      },
    },
    {
      id: "nav-btn-tour-switcher",
      label: "Tour Guiado",
      description: "Percurso passo a passo pelos blocos e módulos da interface",
      icon: Compass,
      onClick: () => {
        onStartTour();
        closeAllMenus();
      },
    },
    ...(onOpenVideoModal
      ? [
          {
            id: "nav-btn-video",
            label: "Vídeo de apresentação (1 min 20 s)",
            description: "Visão rápida do propósito e uso do ecossistema N.O.V.A.",
            icon: Play,
            onClick: () => {
              onOpenVideoModal();
              closeAllMenus();
            },
          },
        ]
      : []),
    {
      label: "Guia de Ações Rápidas",
      description: "Atalhos objetivos para escolher por onde começar em segundos",
      icon: Target,
      onClick: () => {
        onOpenHomeBlock("home-quick-actions");
        closeAllMenus();
      },
    },
  ];

  // Etapa 7: Menu assumido como mapa completo da Interface em 5 grupos estáveis
  const dropdownGroups: MenuGroupDef[] = [
    {
      key: "percurso",
      shortLabel: "Percurso",
      fullLabel: "Percurso · Os 5 estágios da Interface",
      isActive: isPercursoActive,
      icon: Compass,
      items: [
        {
          label: "01 — Compreender",
          description: "Apresentação, Documento Matriz e princípios essenciais",
          icon: Compass,
          onClick: () => {
            onOpenHomeBlock("home-hero-section");
            closeAllMenus();
          },
        },
        {
          label: "02 — Explorar",
          description: "Três rotas da ajuda, 6 necessidades e mapa sob demanda",
          icon: Eye,
          onClick: () => {
            onOpenHomeBlock("home-three-paths");
            closeAllMenus();
          },
        },
        {
          label: "03 — Experimentar",
          description: "Marchas M1–M8, Simulador de Chassi e bancada interativa",
          icon: Sliders,
          onClick: () => {
            onOpenHomeBlock("home-stage-experimentar");
            closeAllMenus();
          },
        },
        {
          label: "04–05 — Aprofundar e Aplicar",
          description: "Bloco único com duas metades: 04 (Teoria/Acervo) e 05 (Campo/Ofertas)",
          icon: Layers,
          onClick: () => {
            onOpenHomeBlock("home-complementary-access");
            closeAllMenus();
          },
        },
      ],
    },
    {
      key: "ferramentas",
      shortLabel: "Ferramentas",
      fullLabel: "Ferramentas · Operação, Atlas & APIs",
      isActive: isFerramentasActive,
      icon: Sliders,
      items: [
        {
          id: "nav-btn-modules",
          label: "Módulos de Operação (PATI & SDF)",
          description: "Radar Δ, Sala Circular, Compressão, Malha 12 Pontos, Fosso e Travessia",
          icon: Target,
          onClick: () => {
            onSelectTab("modules");
            closeAllMenus();
          },
        },
        {
          id: "nav-menu-atlas",
          label: "Atlas N.O.V.A. (50 Pontos)",
          description: "Cartografia em 5 grupos e 11 geometrias",
          icon: Compass,
          onClick: () => {
            onSelectTab("atlas");
            closeAllMenus();
          },
        },
        {
          label: "Simulador de Chassi (C¹–C⁴)",
          description: "Calibragem interativa de massa M₀, acoplamento λ e atrito Δ",
          icon: Sliders,
          onClick: () => {
            onOpenHomeBlock("home_simulator");
            closeAllMenus();
          },
        },
        ...(onOpenPainelVivo
          ? [
              {
                label: "Painel Vivo",
                description: "Indicadores locais (preset/operador), análise e Sophira integrada",
                icon: Activity,
                onClick: () => {
                  onOpenPainelVivo();
                  closeAllMenus();
                },
              },
            ]
          : []),
        {
          label: "Instrumentos Documentados por Função",
          description: "Consulta por Fundamentação, Observação e Procedimentos",
          icon: Layers,
          onClick: () => {
            onOpenHomeBlock("home-instruments-section");
            closeAllMenus();
          },
        },
        {
          label: "8 Portas de Entrada (M1–M8)",
          description: "Oito Marchas operacionais (distintas da cartografia de 50 pontos)",
          icon: Target,
          onClick: () => {
            onOpenHomeBlock("home-eight-doors");
            closeAllMenus();
          },
        },
        {
          id: "nav-btn-specialized",
          label: "10 Usos Especializados",
          description: "Roteiros práticos de aplicação em campo e projetos",
          icon: Compass,
          onClick: () => {
            onSelectTab("specialized");
            closeAllMenus();
          },
        },
        {
          id: "nav-btn-interop",
          label: "Use com sua IA & API Pública",
          description: "Contextos prontos e contratos REST sem login obrigatório",
          icon: Bot,
          onClick: () => {
            if (onOpenUseWithAi) onOpenUseWithAi();
            else onSelectTab("interop");
            closeAllMenus();
          },
        },
        {
          label: "Protocolos Operacionais",
          description: "PATI, Protocolo de Saída e Sala Circular documentados",
          icon: BookOpen,
          onClick: () => {
            onOpenWikiLayer("protocols");
            closeAllMenus();
          },
        },
        {
          label: "λ-Protocol (9 Regras Permanentes)",
          description: "Salvaguardas invioláveis sob soberania humana (λ > 0)",
          icon: Shield,
          onClick: () => {
            onOpenHomeBlock("home-permanent-rules");
            closeAllMenus();
          },
        },
        {
          label: "Guia de Ações Rápidas",
          description: "Atalhos objetivos para escolher por onde começar em segundos",
          icon: Sparkles,
          onClick: () => {
            onOpenHomeBlock("home-quick-actions");
            closeAllMenus();
          },
        },
      ],
    },
    {
      key: "acervo",
      shortLabel: "Acervo",
      fullLabel: "Acervo · Matriz, Teoria, Wiki & DOI",
      isActive: isAcervoActive,
      icon: FileText,
      items: [
        {
          label: "Documento Matriz (Seções 1–10 + Mapa)",
          description: "Explorador estruturado conectado aos instrumentos da interface",
          icon: Layers,
          onClick: () => {
            onOpenHomeBlock("home-matrix-explorer");
            closeAllMenus();
          },
        },
        {
          label: "Abrir PDF Original do Documento Matriz",
          description: "ECOSSISTEMA N.O.V.A. (matriz) · 23 páginas na íntegra",
          icon: ExternalLink,
          href: "/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf",
        },
        {
          id: "nav-btn-doi",
          label: "Catálogo DOI (1–12)",
          description: "Publicação OSF e 12 documentos indexados",
          icon: BookOpen,
          onClick: () => {
            onSelectTab("doi");
            closeAllMenus();
          },
        },
        {
          id: "nav-btn-wiki",
          label: "Wiki Teórica (Compêndio Canônico)",
          description: "Termos, Lentes, Protocolos e Catálogo em profundidade",
          icon: BookOpen,
          onClick: () => {
            onSelectTab("wiki");
            closeAllMenus();
          },
        },
        {
          label: "Princípios Essenciais (R ≈ E²)",
          description: "Axioma Central do Reflexo e Campo Local de Coerência",
          icon: Sparkles,
          onClick: () => {
            onOpenHomeBlock("home-essential-principles");
            closeAllMenus();
          },
        },
        {
          label: "Teoria RRC & Resoluções LDC I–III",
          description: "A mesma estrutura causal observada em resoluções sucessivas",
          icon: Layers,
          onClick: () => {
            onOpenHomeBlock("bloco_teoria");
            closeAllMenus();
          },
        },
        {
          label: "Lentes Gravitacionais (Prometheus, CMR, 3 Corpos)",
          description: "Observação focal complementar sem pretensão de totalidade isolada",
          icon: Eye,
          onClick: () => {
            onOpenHomeBlock("bloco_prometheus");
            closeAllMenus();
          },
        },
        {
          label: "Mapa do Ecossistema (10 Estruturas)",
          description: "Relações entre Matriz, RRC, Módulos, PATI, Marchas, Atlas e Sophira",
          icon: Layers,
          onClick: () => {
            onOpenHomeBlock("home-ecosystem-map");
            closeAllMenus();
          },
        },
        {
          label: "Arquitetura em 4 Dimensões",
          description: "Fundamentação, Observação, Operacionalização e Aplicação",
          icon: Layers,
          onClick: () => {
            onOpenHomeBlock("home-dimensions-section");
            closeAllMenus();
          },
        },
        {
          label: "6 Proposições & Limites Epistêmicos",
          description: "O que se investiga e distinção entre teoria, instrumento e validação",
          icon: Shield,
          onClick: () => {
            onOpenHomeBlock("home-epistemic-foundations");
            closeAllMenus();
          },
        },
        {
          label: "Significado do Acrônimo N.O.V.A.",
          description: "Núcleo, Observação, Vibracional e Ação",
          icon: FileText,
          onClick: () => {
            onOpenHomeBlock("home-acronym-block");
            closeAllMenus();
          },
        },
        {
          label: "Abstract Estendido (Fase 2+)",
          description: "Leitura do Abstract na Wiki",
          icon: BookOpen,
          onClick: () => {
            onOpenWikiLayer("catalog", "doc-abstract");
            closeAllMenus();
          },
        },
        {
          label: "Guia de Leitura & D8 (Fase 2+)",
          description: "Roteiro documental atual",
          icon: Compass,
          onClick: () => {
            onOpenWikiLayer("catalog", "doc-guia-leitura");
            closeAllMenus();
          },
        },
        {
          label: "Outra forma de ver (7 Percursos)",
          description: "Visão alternativa organizada por objetivo de estudo ou análise",
          icon: Eye,
          onClick: () => {
            onOpenHomeBlock("home-intent-paths");
            closeAllMenus();
          },
        },
      ],
    },
    {
      key: "sophira",
      shortLabel: "Sophira",
      fullLabel: "Sophira · Escolha a superfície (λ → 0)",
      isActive: false,
      icon: Bot,
      items: [
        ...(onOpenSophiraDoor
          ? [
              {
                id: "nav-btn-sophira-door",
                label: "Comparar as duas superfícies",
                description: "Abrir a porta única explicando a diferença entre integrada e externa",
                icon: Shield,
                onClick: () => {
                  onOpenSophiraDoor();
                  closeAllMenus();
                },
              },
            ]
          : []),
        {
          id: "nav-btn-sophira",
          label: "Sophira integrada",
          description: "Conversa dentro da Interface N.O.V.A., conectada ao painel local",
          icon: Bot,
          onClick: () => {
            onOpenSophiraChat();
            closeAllMenus();
          },
        },
        {
          id: "nav-btn-explorar-sophira-beta",
          label: "Sophira β externa",
          description: "Aplicação externa independente (ecossistema-n-o-v-a.ai.studio, nova aba)",
          icon: ExternalLink,
          href: "https://ecossistema-n-o-v-a.ai.studio/",
        },
      ],
    },
    {
      key: "aplicar",
      shortLabel: "Aplicar",
      fullLabel: "Aplicar · Produtos, Apoio & Institucional",
      isActive: isAplicarActive,
      icon: ShoppingBag,
      items: [
        {
          id: "nav-btn-produtos-servicos",
          label: "Produtos e serviços",
          description: "Kits, produtos digitais, F.A.C.I., F.A.S.E. e loja oficial InfinitePay",
          icon: ShoppingBag,
          onClick: () => {
            if (onOpenProdutosServicos) {
              onOpenProdutosServicos();
            } else {
              window.open("https://loja.infinitepay.io/teoria-nova", "_blank", "noopener,noreferrer");
            }
            closeAllMenus();
          },
        },
        {
          id: "nav-btn-apoiar",
          label: "Apoiar N.O.V.A. (Pix)",
          description: "Contribuição voluntária para manutenção e evolução do ecossistema",
          icon: Heart,
          onClick: () => {
            onSelectTab("apoiar");
            closeAllMenus();
          },
        },
        {
          id: "nav-btn-forms-entrada",
          label: "Forms de Entrada N.O.V.A.",
          description: "Formulário externo de entrada e encaminhamento",
          icon: ExternalLink,
          href: "https://forms.gle/vhhzLTRmc7g5uP938",
        },
        {
          id: "nav-btn-criador",
          label: "Criador (Matheus P. Wolvo)",
          description: "Quem é Matheus Alexandre G. D. Silva e autoria da teoria",
          icon: User,
          onClick: () => {
            onSelectTab("criador");
            closeAllMenus();
          },
        },
      ],
    },
  ];

  const activeTitle = TAB_TITLES[activeTab] || "Interface N.O.V.A.";

  return (
    <div ref={navContainerRef} className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto mb-3 sm:mb-5 space-y-1.5">
      {/* Top Status & Identity Bar (enxuta: sem repetir o menu inteiro) */}
      <header
        id="ambient-top-status-header"
        className="w-full min-h-[44px] sm:min-h-[48px] border border-nova-border flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-1.5 sm:py-2 bg-nova-surface rounded-t-lg"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            id="header-interface-logo"
            src={BRAND_ASSETS.interfaceLogo}
            alt="Interface N.O.V.A."
            width={32}
            height={32}
            className="w-7 h-7 sm:w-8 sm:h-8 aspect-square rounded-full object-contain bg-[#040712] ring-1 ring-cyan-400/35 shrink-0 select-none"
          />
          <span className="text-xs sm:text-[13px] font-bold tracking-[0.12em] sm:tracking-[0.16em] text-white font-display truncate">
            Interface N.O.V.A. mínima
          </span>
          <HelpButton
            topicKey="interface_overview"
            onOpenTopic={onOpenHelpTopic}
            title="O que é esta interface e como usá-la?"
          />
          <span className="text-[11px] text-slate-400 font-mono hidden xl:inline-block ml-1 whitespace-nowrap">
            · RRC (R ≈ E²)
          </span>
          {modoLambdaLivre && (
            <span className="text-[10px] text-nova-neon font-mono font-bold uppercase tracking-wider px-2 py-0.5 border border-nova-neon/35 rounded bg-nova-neon/10 shrink-0 whitespace-nowrap">
              C⁴ (c⁴) ativa
            </span>
          )}
        </div>

        {/* Entrada secundária única: Começar aqui (Ajuda, Tour, Vídeo, Ações Rápidas) */}
        <div className="relative flex items-center gap-2 text-[10px] font-mono tracking-wider shrink-0">
          <button
            ref={comecarButtonRef}
            id="nav-btn-comecar-aqui"
            type="button"
            aria-expanded={openDropdown === "comecar"}
            aria-haspopup="menu"
            onClick={() => setOpenDropdown(openDropdown === "comecar" ? null : "comecar")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded transition-colors cursor-pointer font-bold uppercase tracking-wider text-[10px] whitespace-nowrap shrink-0 border ${
              isComecarActive || openDropdown === "comecar"
                ? "bg-nova-cyan/20 border-nova-cyan text-white"
                : "bg-nova-cyan/10 hover:bg-nova-cyan/20 border-nova-cyan/35 text-nova-cyan hover:text-white"
            }`}
            title="Ajuda, Tour Guiado, Vídeo e Guia de Ações Rápidas"
          >
            <Sparkles className="w-3 h-3 shrink-0" />
            <span>Começar aqui</span>
            <ChevronDown
              className={`w-3 h-3 transition-transform shrink-0 ${
                openDropdown === "comecar" ? "rotate-180" : ""
              }`}
            />
          </button>

          {openDropdown === "comecar" && (
            <div
              role="menu"
              aria-label="Começar aqui — Ajuda, Tour e Vídeo"
              style={comecarMobilePos.isMobile ? { top: `${comecarMobilePos.top}px` } : undefined}
              className="fixed left-2 right-2 w-auto max-w-[calc(100vw-16px)] min-[641px]:absolute min-[641px]:left-auto min-[641px]:right-0 min-[641px]:top-full min-[641px]:mt-2 min-[641px]:w-72 bg-[#0b1120] border border-nova-cyan/40 rounded-xl shadow-[0_18px_45px_rgba(0,0,0,0.85)] p-2 space-y-1 z-50 text-left"
            >
              <div className="px-2.5 py-1.5 text-[9.5px] uppercase tracking-wider text-nova-cyan font-bold border-b border-white/10">
                Começar aqui · Ajuda &amp; Orientação
              </div>
              {comecarAquiItems.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.label}
                    id={item.id}
                    type="button"
                    role="menuitem"
                    onClick={item.onClick}
                    className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
                  >
                    <ItemIcon className="w-4 h-4 text-nova-cyan shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-white group-hover:text-nova-cyan transition-colors">
                        {item.label}
                      </div>
                      <div className="text-[10px] font-sans text-slate-400 leading-snug">
                        {item.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Primary Navigation Bar — Mapa Completo Assumido */}
      <nav
        id="top-level-nav-switcher"
        aria-label="Mapa Completo de Navegação N.O.V.A."
        className="w-full bg-nova-surface border border-nova-border p-2 rounded-b-lg font-mono text-xs relative z-30 space-y-2"
      >
        {/* Desktop Bar */}
        <div className="hidden lg:flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1 xl:gap-1.5 min-w-0">
            <button
              id="nav-btn-home"
              type="button"
              onClick={() => {
                onSelectTab("home");
                closeAllMenus();
              }}
              className={`min-h-[40px] flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-md transition-all cursor-pointer select-none font-bold uppercase tracking-wider text-[10px] xl:text-[10.5px] whitespace-nowrap shrink-0 ${
                activeTab === "home"
                  ? "bg-nova-neon/15 border border-nova-neon text-white shadow-[0_0_8px_rgba(6,182,212,0.2)]"
                  : "bg-black/25 border border-transparent text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
              <span>Início</span>
            </button>

            <button
              id="nav-btn-atlas"
              type="button"
              onClick={() => {
                onSelectTab("atlas");
                closeAllMenus();
              }}
              className={`min-h-[40px] flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-md transition-all cursor-pointer select-none font-bold uppercase tracking-wider text-[10px] xl:text-[10.5px] whitespace-nowrap shrink-0 ${
                activeTab === "atlas"
                  ? "bg-amber-500/20 border border-amber-400 text-white shadow-[0_0_8px_rgba(245,158,11,0.2)]"
                  : "bg-black/25 border border-amber-500/35 text-amber-200 hover:text-white hover:border-amber-400/70 hover:bg-amber-500/10"
              }`}
              title="Atlas N.O.V.A. (50 Pontos · 5 Grupos)"
            >
              <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Atlas</span>
            </button>

            <span className="h-5 w-px bg-white/10 mx-0.5 hidden xl:inline-block" aria-hidden="true" />

            {/* 5 Grupos do Mapa Completo: Percurso · Ferramentas · Acervo · Sophira · Aplicar */}
            {dropdownGroups.map((group) => {
              const Icon = group.icon;
              const isOpen = openDropdown === group.key;
              const alignRight = group.key === "sophira" || group.key === "aplicar";
              return (
                <div key={group.key} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown(isOpen ? null : group.key)}
                    className={`min-h-[40px] flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-md transition-all cursor-pointer select-none font-bold uppercase tracking-wider text-[10px] xl:text-[10.5px] whitespace-nowrap shrink-0 ${
                      group.isActive || isOpen
                        ? "bg-nova-cyan/15 border border-nova-cyan/60 text-white"
                        : "bg-black/25 border border-transparent text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                    <span>{group.shortLabel}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform shrink-0 ${
                        isOpen ? "rotate-180 text-nova-cyan" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      aria-label={group.fullLabel}
                      className={`absolute ${alignRight ? "right-0" : "left-0"} top-full mt-2 w-80 max-h-[70vh] overflow-y-auto bg-[#0b1120] border border-nova-cyan/40 rounded-xl shadow-[0_18px_45px_rgba(0,0,0,0.85)] p-2 space-y-1 z-50 text-left`}
                    >
                      <div className="px-2.5 py-1.5 text-[9.5px] uppercase tracking-wider text-nova-cyan font-bold border-b border-white/10">
                        {group.fullLabel}
                      </div>
                      {group.items.map((item) => {
                        const ItemIcon = item.icon;
                        if (item.href) {
                          return (
                            <a
                              key={item.label}
                              id={item.id}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              role="menuitem"
                              onClick={() => closeAllMenus()}
                              className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-white/5 transition-colors group"
                            >
                              <ItemIcon className="w-4 h-4 text-nova-cyan shrink-0 mt-0.5" />
                              <div className="min-w-0">
                                <div className="text-[11px] font-bold text-white group-hover:text-nova-cyan transition-colors">
                                  {item.label}
                                </div>
                                <div className="text-[10px] font-sans text-slate-400 leading-snug">
                                  {item.description}
                                </div>
                              </div>
                            </a>
                          );
                        }
                        return (
                          <button
                            key={item.label}
                            id={item.id}
                            type="button"
                            role="menuitem"
                            onClick={item.onClick}
                            className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
                          >
                            <ItemIcon className="w-4 h-4 text-nova-cyan shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold text-white group-hover:text-nova-cyan transition-colors">
                                {item.label}
                              </div>
                              <div className="text-[10px] font-sans text-slate-400 leading-snug">
                                {item.description}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <span className="hidden xl:inline text-[10px] font-mono text-slate-500 whitespace-nowrap pr-1">
            Mapa completo da interface
          </span>
        </div>

        {/* Mobile Compact Bar (< lg) */}
        <div className="flex lg:hidden flex-wrap items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 min-w-0">
            <button
              type="button"
              onClick={() => {
                onSelectTab("home");
                closeAllMenus();
              }}
              className={`min-h-[44px] px-2.5 sm:px-3 py-2 rounded-md flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "home"
                  ? "bg-nova-neon/15 border border-nova-neon text-white"
                  : "bg-black/30 border border-nova-border/60 text-slate-300"
              }`}
            >
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-nova-cyan shrink-0" />
              <span>Início</span>
            </button>

            <button
              id="mobile-nav-btn-atlas"
              type="button"
              onClick={() => {
                onSelectTab("atlas");
                closeAllMenus();
              }}
              className={`min-h-[44px] px-2.5 sm:px-3 py-2 rounded-md flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "atlas"
                  ? "bg-amber-500/20 border border-amber-400 text-white"
                  : "bg-black/30 border border-amber-500/35 text-amber-200"
              }`}
              title="Atlas N.O.V.A. (50 Pontos · 5 Grupos)"
            >
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
              <span>Atlas</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (onOpenSophiraDoor) onOpenSophiraDoor();
                else onOpenSophiraChat();
                closeAllMenus();
              }}
              className="min-h-[44px] px-2.5 sm:px-3 py-2 rounded-md bg-nova-purple/15 border border-nova-purple/50 text-purple-100 flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider cursor-pointer whitespace-nowrap shrink-0"
              title="Abrir porta única da Sophira (integrada ou Beta externa)"
            >
              <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-nova-purple shrink-0" />
              <span>Sophira</span>
            </button>
          </div>

          <button
            id="mobile-nav-menu-toggle"
            type="button"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="min-h-[44px] px-3 sm:px-3.5 py-2 rounded-md bg-nova-cyan/15 hover:bg-nova-cyan/25 border border-nova-cyan/50 text-white font-bold uppercase tracking-wider text-[10.5px] sm:text-[11px] flex items-center gap-1.5 sm:gap-2 cursor-pointer shrink-0 whitespace-nowrap"
          >
            {isMobileMenuOpen ? (
              <>
                <X className="w-4 h-4 text-nova-cyan shrink-0" />
                <span>Fechar</span>
              </>
            ) : (
              <>
                <Menu className="w-4 h-4 text-nova-cyan shrink-0" />
                <span>Mapa</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Collapsible Drawer — Mapa Completo */}
        {isMobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden mt-2 pt-2 border-t border-nova-border/70 space-y-2 text-left"
          >
            <div className="rounded-lg bg-nova-cyan/5 border border-nova-cyan/30 overflow-hidden">
              <button
                type="button"
                aria-expanded={expandedMobileGroup === "comecar"}
                onClick={() =>
                  setExpandedMobileGroup(expandedMobileGroup === "comecar" ? null : "comecar")
                }
                className="w-full min-h-[44px] px-3 py-2.5 flex items-center justify-between gap-2 text-left text-[11px] font-bold text-nova-cyan cursor-pointer"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span className="leading-snug">Começar aqui · Ajuda, Tour &amp; Vídeo</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    expandedMobileGroup === "comecar" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {expandedMobileGroup === "comecar" && (
                <div className="px-2 pb-2 space-y-1 border-t border-white/10 pt-1.5">
                  {comecarAquiItems.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.onClick}
                        className="w-full min-h-[44px] text-left flex items-center gap-2.5 px-2.5 py-2 rounded-md hover:bg-white/5 text-slate-200 cursor-pointer"
                      >
                        <ItemIcon className="w-4 h-4 text-nova-cyan shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-white leading-snug">
                            {item.label}
                          </div>
                          <div className="text-[10px] font-sans text-slate-400 leading-snug">
                            {item.description}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {dropdownGroups.map((group) => {
              const Icon = group.icon;
              const isExpanded = expandedMobileGroup === group.key;
              return (
                <div
                  key={group.key}
                  className="rounded-lg bg-black/40 border border-nova-border/70 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedMobileGroup(isExpanded ? null : group.key)
                    }
                    className="w-full min-h-[44px] px-3 py-2.5 flex items-center justify-between gap-2 text-left text-[11px] font-bold text-white cursor-pointer"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon className="w-4 h-4 text-nova-cyan shrink-0" />
                      <span className="leading-snug">{group.fullLabel}</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        isExpanded ? "rotate-180 text-nova-cyan" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="px-2 pb-2 space-y-1 border-t border-white/10 pt-1.5">
                      {group.items.map((item) => {
                        const ItemIcon = item.icon;
                        if (item.href) {
                          return (
                            <a
                              key={item.label}
                              id={item.id ? `${item.id}-mobile` : undefined}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => closeAllMenus()}
                              className="min-h-[44px] flex items-center gap-2.5 px-2.5 py-2 rounded-md hover:bg-white/5 text-slate-200"
                            >
                              <ItemIcon className="w-4 h-4 text-nova-cyan shrink-0" />
                              <div className="min-w-0">
                                <div className="text-[11px] font-bold text-white leading-snug">
                                  {item.label}
                                </div>
                                <div className="text-[10px] font-sans text-slate-400 leading-snug">
                                  {item.description}
                                </div>
                              </div>
                            </a>
                          );
                        }
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={item.onClick}
                            className="w-full min-h-[44px] text-left flex items-center gap-2.5 px-2.5 py-2 rounded-md hover:bg-white/5 text-slate-200 cursor-pointer"
                          >
                            <ItemIcon className="w-4 h-4 text-nova-cyan shrink-0" />
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold text-white leading-snug">
                                {item.label}
                              </div>
                              <div className="text-[10px] font-sans text-slate-400 leading-snug">
                                {item.description}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Active Location Feedback Bar — Acesso único ao Painel Vivo */}
        <div
          id="nova-location-bar"
          className="pt-1.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 px-1 text-[10px] sm:text-[10.5px] font-mono"
        >
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0 text-slate-400 leading-snug">
            <MapPin className="w-3 h-3 text-nova-cyan shrink-0" />
            <span className="uppercase tracking-wider text-slate-400 shrink-0">
              <span className="sm:hidden">Local:</span>
              <span className="hidden sm:inline">Você está em:</span>
            </span>
            <span className="text-white font-semibold">{activeTitle}</span>
            {locationDetail && (
              <>
                <span className="text-slate-600 shrink-0" aria-hidden="true">
                  /
                </span>
                <span className="text-nova-cyan break-words">{locationDetail}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {onOpenPainelVivo && (
              <button
                id="location-bar-painel-vivo"
                type="button"
                onClick={() => {
                  onOpenPainelVivo();
                  closeAllMenus();
                }}
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-nova-cyan font-semibold transition-colors cursor-pointer whitespace-nowrap px-2 py-0.5 rounded border border-nova-cyan/35 hover:border-nova-cyan bg-nova-cyan/10"
                title="Abrir Painel Vivo (Indicadores de exemplo/preset · Análise · Sophira integrada)"
              >
                <Activity className="w-3 h-3 text-nova-cyan shrink-0" />
                <span>Painel Vivo</span>
              </button>
            )}

            {activeTab !== "home" && (
              <button
                id="location-bar-return-home"
                type="button"
                onClick={() => {
                  onSelectTab("home");
                  closeAllMenus();
                }}
                className="inline-flex items-center gap-1 text-nova-cyan hover:text-white font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <ArrowLeft className="w-3 h-3 shrink-0" />
                <span>Voltar ao Início</span>
              </button>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};
