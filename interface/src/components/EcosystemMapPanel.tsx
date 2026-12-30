import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Compass,
  ExternalLink,
  Layers,
  Network,
} from "lucide-react";
import {
  ECOSYSTEM_RELATIONS_NODES,
  EcosystemNodeItem,
  NavExpandKind,
  NavTabTarget,
  NavWikiLayer,
  ResourceAction,
} from "../data/ecosystemNavigationData";

interface EcosystemMapPanelProps {
  onNavigateToTab: (tab: NavTabTarget) => void;
  onNavigateToStep: (step: number) => void;
  onOpenWikiArticle: (layer: NavWikiLayer, pageId?: string) => void;
  onExpandAndScroll: (elementId: string, expandKind: NavExpandKind) => void;
  onOpenSophiraChat?: () => void;
  onOpenSophiraConcept?: (title: string, summary: string) => void;
  onPushReturnPoint?: (originLabel: string) => void;
}

const NODE_GROUPS: Array<{
  groupLabel: string;
  groupHint: string;
  nodeIds: string[];
}> = [
  {
    groupLabel: "Referência & Entrada Pública",
    groupHint: "O que orienta a leitura e o acesso inicial",
    nodeIds: ["matriz", "guia-publico"],
  },
  {
    groupLabel: "Fundamento & Arquitetura",
    groupHint: "Base formal e separação entre camadas",
    nodeIds: ["rrc", "dimensoes", "atlas"],
  },
  {
    groupLabel: "Operação & Regimes",
    groupHint: "Fluxo de triagem, invariantes e calibração",
    nodeIds: ["fluxo-modulos", "pati", "marchas"],
  },
  {
    groupLabel: "Aplicação & Apoio Contextual",
    groupHint: "Exercício em campo e assistência sob λ > 0",
    nodeIds: ["protocolos", "sophira"],
  },
];

export const EcosystemMapPanel: React.FC<EcosystemMapPanelProps> = ({
  onNavigateToTab,
  onNavigateToStep,
  onOpenWikiArticle,
  onExpandAndScroll,
  onOpenSophiraChat,
  onOpenSophiraConcept,
  onPushReturnPoint,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("matriz");

  const activeNode: EcosystemNodeItem =
    ECOSYSTEM_RELATIONS_NODES.find((n) => n.id === selectedNodeId) ||
    ECOSYSTEM_RELATIONS_NODES[0];

  const executeAction = (action: ResourceAction) => {
    if (action.kind !== "pdf") {
      onPushReturnPoint?.(`Mapa do Ecossistema (${activeNode.title})`);
    }
    if (action.kind === "tab") {
      onNavigateToTab(action.tab);
    } else if (action.kind === "moduleStep") {
      onNavigateToStep(action.step);
    } else if (action.kind === "wiki") {
      onOpenWikiArticle(action.layer, action.pageId);
    } else if (action.kind === "homeBlock") {
      onExpandAndScroll(action.elementId, action.expandKind);
    } else if (action.kind === "pdf") {
      window.open(action.href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="home-ecosystem-map"
      className="scroll-mt-24 bg-[#0b0b1a]/85 border border-violet-500/25 rounded-xl p-5 sm:p-6 space-y-5 shadow-xl text-left"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-white/10 pb-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-slate-400">
            <span className="text-purple-300 font-bold uppercase tracking-wider">
              Estágio 02 · Ecossistema Navegável
            </span>
            <span aria-hidden="true">·</span>
            <span>Relações Reais entre Estruturas</span>
          </div>
          <h3 className="text-base sm:text-lg font-display font-bold text-white tracking-tight leading-snug">
            Como os componentes da N.O.V.A. se articulam entre si
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
            Cada estrutura cumpre uma função distinta — referência documental, teoria, observação, triagem, regime operacional, aplicação ou apoio assistido. Clique em qualquer bloco para inspecionar suas conexões reais e abrir a ferramenta correspondente.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 shrink-0">
          <Network className="w-4 h-4 text-purple-300 shrink-0" />
          <span>10 estruturas conectadas · sem sequência artificial</span>
        </div>
      </div>

      {/* Map Grid + Active Node Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Left: 4 Functional Groups containing the 10 real components */}
        <div className="xl:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-3">
          {NODE_GROUPS.map((group) => (
            <div
              key={group.groupLabel}
              className="rounded-xl bg-slate-950/45 border border-white/10 p-3.5 space-y-2.5"
            >
              <div className="border-b border-white/10 pb-2">
                <div className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                  {group.groupLabel}
                </div>
                <div className="text-[10.5px] text-slate-400 leading-snug">
                  {group.groupHint}
                </div>
              </div>

              <div className="space-y-2">
                {group.nodeIds.map((nodeId) => {
                  const node = ECOSYSTEM_RELATIONS_NODES.find((n) => n.id === nodeId);
                  if (!node) return null;
                  const isActive = node.id === activeNode.id;
                  const isRelated = activeNode.realRelations.some(
                    (rel) => rel.targetId === node.id
                  );

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`w-full min-h-[58px] p-2.5 rounded-lg border text-left transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                        isActive
                          ? `bg-white/[0.06] ${node.accentBorder} text-white`
                          : isRelated
                          ? "bg-violet-500/10 border-violet-400/30 text-slate-100 hover:bg-violet-500/15"
                          : "bg-black/30 hover:bg-white/[0.04] border-white/10 text-slate-300"
                      }`}
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                          <span className={`text-xs font-display font-bold ${isActive ? node.accentText : "text-white"}`}>
                            {node.title}
                          </span>
                          {isRelated && !isActive && (
                            <span className="text-[9.5px] font-mono text-purple-300">
                              · conectado
                            </span>
                          )}
                        </div>
                        <p className="text-[10.5px] text-slate-400 leading-snug font-sans">
                          {node.shortDesc}
                        </p>
                      </div>
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 mt-1 ${
                          isActive ? node.accentText : "text-slate-500"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Active Node Inspector */}
        <div className="xl:col-span-5 rounded-xl bg-[#101124]/90 border border-violet-400/30 p-4 sm:p-5 space-y-4">
          <div className="space-y-1.5 border-b border-white/10 pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono">
              <span className={`font-bold uppercase tracking-wider ${activeNode.accentText}`}>
                {activeNode.layerBadge}
              </span>
              <span className="text-slate-400">Responsabilidade na arquitetura</span>
            </div>
            <h4 className="text-base font-display font-bold text-white leading-snug">
              {activeNode.title}
            </h4>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              {activeNode.roleDescription}
            </p>
          </div>

          {/* Real Structural Connections */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
              Como se relaciona diretamente no ecossistema (clique para navegar no mapa)
            </span>
            <div className="space-y-1.5">
              {activeNode.realRelations.map((rel) => {
                const targetNode = ECOSYSTEM_RELATIONS_NODES.find(
                  (n) => n.id === rel.targetId
                );
                if (!targetNode) return null;
                return (
                  <button
                    key={rel.targetId}
                    type="button"
                    onClick={() => setSelectedNodeId(targetNode.id)}
                    className="w-full p-2.5 rounded-lg bg-black/45 hover:bg-white/5 border border-nova-border/70 hover:border-nova-cyan/50 text-left transition-colors cursor-pointer flex items-start justify-between gap-2 group"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <span className={`text-[11px] font-mono font-bold block ${targetNode.accentText} group-hover:underline`}>
                        ↔ {targetNode.title}
                      </span>
                      <span className="text-[11px] text-slate-300 leading-snug block font-sans">
                        {rel.relationText}
                      </span>
                    </div>
                    <Compass className="w-3.5 h-3.5 text-slate-400 group-hover:text-nova-cyan shrink-0 mt-0.5" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Actions */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <button
              type="button"
              onClick={() => executeAction(activeNode.primaryAction)}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-nova-cyan/15 hover:bg-nova-cyan/25 border border-nova-cyan/50 text-white text-xs font-mono font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Layers className="w-4 h-4 text-nova-cyan shrink-0" />
                <span className="truncate">{activeNode.primaryAction.label}</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
            </button>

            {activeNode.secondaryAction && (
              <button
                type="button"
                onClick={() => executeAction(activeNode.secondaryAction!)}
                className="w-full min-h-[40px] px-3.5 py-2 rounded-lg bg-black/45 hover:bg-white/5 border border-nova-border text-slate-200 hover:text-white text-xs font-mono font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <BookOpen className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                  <span className="truncate">{activeNode.secondaryAction.label}</span>
                </span>
                {activeNode.secondaryAction.kind === "pdf" ? (
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
              </button>
            )}

            {activeNode.id === "sophira" && onOpenSophiraChat && (
              <button
                type="button"
                onClick={onOpenSophiraChat}
                className="w-full min-h-[40px] px-3.5 py-2 rounded-lg bg-nova-purple/25 hover:bg-nova-purple/40 border border-nova-purple/60 text-white text-xs font-mono font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Bot className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  <span className="truncate">Abrir Chat da Sophira na Interface</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-nova-purple shrink-0" />
              </button>
            )}

            {onOpenSophiraConcept && (
              <button
                type="button"
                onClick={() =>
                  onOpenSophiraConcept(
                    `Estrutura do Ecossistema: ${activeNode.title}`,
                    `Explique qual é o papel específico de "${activeNode.title}" (${activeNode.layerBadge}) no ecossistema N.O.V.A., como ele se conecta às estruturas vizinhas sem confundir camadas e quais documentos ou ferramentas devo abrir a partir dele.`
                  )
                }
                className="w-full min-h-[40px] px-3.5 py-2 rounded-lg bg-nova-purple/15 hover:bg-nova-purple/30 border border-nova-purple/45 text-purple-100 hover:text-white text-[11px] font-mono font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Bot className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  <span className="truncate">Perguntar à Sophira sobre {activeNode.title}</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-nova-purple shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
