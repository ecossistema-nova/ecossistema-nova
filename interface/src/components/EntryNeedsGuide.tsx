import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  Layers,
  Shield,
  Sliders,
  Target,
} from "lucide-react";
import { HelpButton, HelpTopic } from "./HelpModal";
import {
  ENTRY_NEEDS,
  EntryNeedItem,
  NavExpandKind,
  NavTabTarget,
  NavWikiLayer,
  ResourceAction,
} from "../data/ecosystemNavigationData";

interface EntryNeedsGuideProps {
  onNavigateToTab: (tab: NavTabTarget) => void;
  onNavigateToStep: (step: number) => void;
  onOpenWikiArticle: (layer: NavWikiLayer, pageId?: string) => void;
  onExpandAndScroll: (elementId: string, expandKind: NavExpandKind) => void;
  onOpenTelemetry?: () => void;
  onStartTour?: () => void;
  onOpenSophiraChat?: () => void;
  onOpenSophiraConcept?: (title: string, summary: string) => void;
  onOpenHelpTopic?: (topic: HelpTopic) => void;
  onPushReturnPoint?: (originLabel: string) => void;
  footerSlot?: React.ReactNode;
  isMorePathsExpanded?: boolean;
  onToggleMorePathsExpanded?: () => void;
}

export const EntryNeedsGuide: React.FC<EntryNeedsGuideProps> = ({
  onNavigateToTab,
  onNavigateToStep,
  onOpenWikiArticle,
  onExpandAndScroll,
  onOpenTelemetry,
  onStartTour,
  onOpenSophiraChat,
  onOpenSophiraConcept,
  onOpenHelpTopic,
  onPushReturnPoint,
  footerSlot,
  isMorePathsExpanded: controlledMorePathsExpanded,
  onToggleMorePathsExpanded,
}) => {
  const [selectedNeedId, setSelectedNeedId] = useState<string>(ENTRY_NEEDS[0].id);
  const [localMorePathsExpanded, setLocalMorePathsExpanded] = useState<boolean>(false);

  const isMorePathsExpanded =
    controlledMorePathsExpanded !== undefined
      ? controlledMorePathsExpanded
      : localMorePathsExpanded;
  const toggleMorePathsExpanded = () => {
    if (onToggleMorePathsExpanded) {
      onToggleMorePathsExpanded();
    } else {
      setLocalMorePathsExpanded((prev) => !prev);
    }
  };

  const activeNeed: EntryNeedItem =
    ENTRY_NEEDS.find((n) => n.id === selectedNeedId) || ENTRY_NEEDS[0];

  const executeAction = (action: ResourceAction, originLabel: string) => {
    if (action.kind !== "pdf") {
      onPushReturnPoint?.(originLabel);
    }
    if (action.kind === "tab") {
      onNavigateToTab(action.tab);
    } else if (action.kind === "moduleStep") {
      onNavigateToStep(action.step);
    } else if (action.kind === "wiki") {
      onOpenWikiArticle(action.layer, action.pageId);
    } else if (action.kind === "homeBlock") {
      onExpandAndScroll(action.elementId, action.expandKind);
    } else if (action.kind === "telemetry") {
      onOpenTelemetry?.();
    } else if (action.kind === "tour") {
      onStartTour?.();
    } else if (action.kind === "pdf") {
      window.open(action.href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="home-three-paths"
      className="scroll-mt-24 bg-gradient-to-b from-[#0d0c1b] via-[#0a0a16] to-[#070810] border border-violet-500/25 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-xl text-left"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-b border-white/10 pb-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-slate-400">
            <span className="text-purple-300 font-bold uppercase tracking-wider">
              Estágio 02 · Explorar
            </span>
            <span aria-hidden="true">·</span>
            <span>Por Onde Começar e Mapa do Ecossistema</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-300">~2 min</span>
          </div>
          <h3 className="text-base sm:text-lg font-display font-bold text-white tracking-tight leading-snug">
            Qual caminho combina com o que você busca agora?
          </h3>
          <p className="text-xs text-slate-300 leading-snug max-w-3xl">
            <strong className="text-white">O que faz aqui:</strong> escolhe a porta de entrada certa (sem ler tudo). <strong className="text-slate-200">Objeto / Regime / Limite:</strong> Interface · Navegação por necessidade · aponta para teoria, lentes ou prática sem substituir avaliação própria (λ &gt; 0). <strong className="text-purple-300">Próxima etapa:</strong> 03 Experimentar.
          </p>
        </div>
      </div>

      {/* Etapa 1: Três rotas da ajuda promovidas para posição visível no início do Estágio 02 */}
      <div
        id="stage2-help-three-routes"
        className="rounded-xl bg-black/35 border border-nova-cyan/25 p-3 sm:p-3.5 space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-nova-cyan">
              Três rotas rápidas (resumo da ajuda)
            </span>
            {onOpenHelpTopic && (
              <HelpButton
                topicKey="interface_overview"
                onOpenTopic={onOpenHelpTopic}
                title="O que é esta interface e como usá-la?"
              />
            )}
          </div>
          <span className="text-[10.5px] font-sans text-slate-400">
            Sem abrir a ajuda — escolha uma ação direta
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => {
              onPushReturnPoint?.("Estágio 02 (Rota 1 — Triagem PATI)");
              onNavigateToStep(0);
            }}
            className="text-left p-2.5 rounded-lg bg-slate-950/60 hover:bg-cyan-950/30 border border-white/10 hover:border-nova-cyan/50 transition-colors cursor-pointer flex items-start gap-2.5 group"
          >
            <Target className="w-4 h-4 text-nova-cyan shrink-0 mt-0.5" />
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs font-bold text-white group-hover:text-nova-cyan transition-colors">
                1. Fazer Triagem (PATI)
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                Se estiver enfrentando um problema ou impasse, clique em “Fazer Triagem (PATI)”.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              onPushReturnPoint?.("Estágio 02 (Rota 2 — Simulador de Chassi)");
              onExpandAndScroll("home_simulator", "simulator");
            }}
            className="text-left p-2.5 rounded-lg bg-slate-950/60 hover:bg-emerald-950/30 border border-white/10 hover:border-emerald-400/50 transition-colors cursor-pointer flex items-start gap-2.5 group"
          >
            <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                2. Simulador de Chassi
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                Se estiver sentindo cansaço físico ou mental, use o “Simulador de Chassi” para testar amortecedores.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              onPushReturnPoint?.("Estágio 02 (Rota 3 — Sophira integrada)");
              if (onOpenSophiraChat) {
                onOpenSophiraChat();
              } else if (onOpenSophiraConcept) {
                onOpenSophiraConcept(
                  "Sophira integrada",
                  "Quero debater um caso específico mantendo minha decisão soberana (λ > 0)."
                );
              }
            }}
            className="text-left p-2.5 rounded-lg bg-slate-950/60 hover:bg-violet-950/30 border border-white/10 hover:border-violet-400/50 transition-colors cursor-pointer flex items-start gap-2.5 group"
          >
            <Bot className="w-4 h-4 text-nova-purple shrink-0 mt-0.5" />
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs font-bold text-white group-hover:text-purple-200 transition-colors">
                3. Sophira integrada
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                Se quiser debater um caso específico, abra a “Sophira integrada” para obter sugestões sem abrir mão da sua decisão.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Etapa 2: Botão previsível para aprofundar caminhos sem abrir 10+ decisões de uma vez */}
      <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="text-[11px] font-sans text-slate-400">
          Precisa de outro recorte? Veja as 6 necessidades guiadas, Mapa 10, 4 Dimensões &amp; Instrumentos e 7 Percursos.
        </span>
        <button
          id="stage2-btn-toggle-more-paths"
          type="button"
          aria-expanded={isMorePathsExpanded}
          aria-controls="stage2-more-paths-panel"
          onClick={toggleMorePathsExpanded}
          className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-950/60 hover:bg-violet-950/40 border border-violet-400/40 hover:border-violet-300/70 text-violet-100 hover:text-white text-[11px] font-mono font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-purple"
        >
          <span>
            {isMorePathsExpanded
              ? "Recolher mais caminhos"
              : "Explorar mais caminhos"}
          </span>
          {isMorePathsExpanded ? (
            <ChevronUp className="w-4 h-4 text-nova-purple shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-nova-purple shrink-0" />
          )}
        </button>
      </div>

      {isMorePathsExpanded && (
      <div id="stage2-more-paths-panel" className="space-y-3.5">
      {/* Interactive Split: 6 Entry Needs + Active Direct Route Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Left: 6 Concrete Entry Needs */}
        <div
          role="listbox"
          aria-label="Selecione sua necessidade de entrada na N.O.V.A."
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {ENTRY_NEEDS.map((need, idx) => {
            const isSelected = need.id === activeNeed.id;
            return (
              <button
                key={need.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedNeedId(need.id)}
                className={`min-h-[64px] p-2.5 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-1 ${
                  isSelected
                    ? `${need.accentBg} ${need.accentBorder} text-white`
                    : "bg-slate-950/45 hover:bg-violet-950/20 border-white/10 hover:border-violet-400/35 text-slate-200"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                  <span className={`font-bold tabular-nums ${isSelected ? need.accentText : "text-slate-400"}`}>
                    0{idx + 1} · {need.dimensionTag}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                      isSelected ? `${need.accentText} translate-x-0.5` : "text-slate-500"
                    }`}
                  />
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-display font-bold text-white leading-snug">
                    {need.needLabel}
                  </div>
                  <p className="text-[11px] text-slate-300/90 leading-snug font-sans line-clamp-2">
                    {need.shortHint}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Guided Route & Direct Resources */}
        <div className="lg:col-span-5 rounded-xl bg-[#101022]/90 border border-violet-400/30 p-3.5 sm:p-4 flex flex-col justify-between gap-2.5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className={`text-[10.5px] font-mono font-bold uppercase tracking-wider ${activeNeed.accentText}`}>
                {activeNeed.dimensionTag}
              </span>
              <span className="text-[10.5px] font-mono text-slate-400">
                Percurso recomendado
              </span>
            </div>

            <div className="space-y-1">
              <h4 className="text-sm font-display font-bold text-white leading-snug">
                {activeNeed.needLabel}
              </h4>
              <p className="text-xs text-slate-200 leading-snug font-sans">
                {activeNeed.explanation}
              </p>
            </div>

            <div className="p-2.5 rounded-lg bg-black/25 border border-white/10 space-y-0.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                Recursos reais vinculados a este caminho
              </span>
              <p className="text-[11px] text-slate-300 leading-snug">
                {activeNeed.whatYouFind}
              </p>
            </div>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={() => executeAction(activeNeed.primaryAction, `Percurso: ${activeNeed.needLabel}`)}
              className="w-full min-h-[40px] px-3.5 py-2 rounded-lg bg-nova-neon hover:bg-nova-cyan text-slate-950 font-mono font-extrabold text-xs uppercase tracking-wider flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Compass className="w-4 h-4 text-slate-950 shrink-0" />
                <span className="truncate">{activeNeed.primaryAction.label}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-slate-950 shrink-0" />
            </button>

            {/* Secondary Cross-Links */}
            <div className="space-y-1 pt-0.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                Acessos complementares deste percurso
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-1.5">
                {activeNeed.secondaryActions.map((act) => {
                  const Icon =
                    act.kind === "wiki" || act.kind === "pdf"
                      ? BookOpen
                      : act.kind === "moduleStep" || act.kind === "telemetry"
                      ? Sliders
                      : Layers;
                  return (
                    <button
                      key={act.label}
                      type="button"
                      onClick={() => executeAction(act, `Percurso: ${activeNeed.needLabel}`)}
                      className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-violet-400/45 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono font-semibold text-white group-hover:text-purple-200 truncate">
                            {act.label}
                          </div>
                          {act.note && (
                            <div className="text-[9.5px] text-slate-400 truncate">
                              {act.note}
                            </div>
                          )}
                        </div>
                      </div>
                      {act.kind === "pdf" ? (
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-300 shrink-0" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-300 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sophira Contextual Support Action */}
          {onOpenSophiraConcept && (
            <div className="pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() =>
                  onOpenSophiraConcept(activeNeed.sophiraPromptTitle, activeNeed.sophiraPrompt)
                }
                className="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-violet-500/15 hover:bg-violet-500/25 border border-violet-400/40 hover:border-violet-400 text-purple-100 hover:text-white text-xs font-mono font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Bot className="w-4 h-4 text-nova-purple shrink-0" />
                  <span className="truncate">Orientar este percurso com a Sophira</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-nova-purple shrink-0" />
              </button>
            </div>
          )}
        </div>
      </div>

      {footerSlot}
      </div>
      )}
    </section>
  );
};
