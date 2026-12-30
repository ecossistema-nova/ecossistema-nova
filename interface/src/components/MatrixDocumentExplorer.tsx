import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Layers,
  Search,
  Sliders,
} from "lucide-react";
import {
  MATRIX_DOCUMENT_META,
  MATRIX_SECTIONS,
  MatrixConnectionTarget,
  MatrixSectionItem,
} from "../data/matrixDocumentData";
import { StructureSealsStrip } from "./StructureSeal";
import { LENS_SEALS, LENS_SEALS_BANNER } from "../data/lensSealsCatalog";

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

interface MatrixDocumentExplorerProps {
  onNavigateToTab: (tab: AppTab) => void;
  onNavigateToStep: (step: number) => void;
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
  onOpenSophiraConcept?: (title: string, summary: string) => void;
  onPushReturnPoint?: (originLabel: string) => void;
  defaultExpanded?: boolean;
  controlledExpanded?: boolean;
  onToggleExpanded?: () => void;
  variant?: "home" | "doi";
}

type FilterCategory = "all" | "fundamento" | "arquitetura" | "operacao";

export const MatrixDocumentExplorer: React.FC<MatrixDocumentExplorerProps> = ({
  onNavigateToTab,
  onNavigateToStep,
  onOpenWikiArticle,
  onExpandAndScroll,
  onOpenSophiraConcept,
  onPushReturnPoint,
  defaultExpanded = false,
  controlledExpanded,
  onToggleExpanded,
  variant = "home",
}) => {
  const [localExpanded, setLocalExpanded] = useState<boolean>(defaultExpanded);
  const isExpanded =
    controlledExpanded !== undefined ? controlledExpanded : localExpanded;

  const handleToggle = () => {
    if (onToggleExpanded) {
      onToggleExpanded();
    } else {
      setLocalExpanded((prev) => !prev);
    }
  };

  const [categoryFilter, setCategoryFilter] = useState<FilterCategory>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    MATRIX_SECTIONS[0].id
  );

  const filteredSections = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return MATRIX_SECTIONS.filter((sec) => {
      if (categoryFilter !== "all" && sec.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        sec.title.toLowerCase().includes(q) ||
        sec.summary.toLowerCase().includes(q) ||
        sec.categoryLabel.toLowerCase().includes(q) ||
        sec.keyItems.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, searchTerm]);

  const activeSection: MatrixSectionItem | undefined =
    filteredSections.find((s) => s.id === selectedSectionId) ||
    filteredSections[0];

  const handleConnectionClick = (target: MatrixConnectionTarget) => {
    onPushReturnPoint?.(
      variant === "doi"
        ? "Documento Matriz (DOI)"
        : `Documento Matriz (Seção ${activeSection?.number || "1"})`
    );
    if (target.kind === "tab") {
      onNavigateToTab(target.tab);
    } else if (target.kind === "moduleStep") {
      onNavigateToStep(target.step);
    } else if (target.kind === "wiki") {
      onOpenWikiArticle(target.layer, target.pageId);
    } else if (target.kind === "homeBlock") {
      onExpandAndScroll(target.elementId, target.expandKind);
    } else if (target.kind === "sophira" && onOpenSophiraConcept) {
      onOpenSophiraConcept(
        target.promptTitle || MATRIX_DOCUMENT_META.title,
        target.promptSummary || MATRIX_DOCUMENT_META.subtitle
      );
    }
  };

  return (
    <div
      id={variant === "home" ? "home-matrix-explorer" : "doi-matrix-explorer"}
      className={`scroll-mt-24 rounded-xl text-left ${
        variant === "home"
          ? "bg-[#0a1420]/75 border border-cyan-500/25 p-3 sm:p-3.5 space-y-2"
          : "bg-black/50 border border-nova-cyan/35 p-4 sm:p-5 space-y-3"
      }`}
    >
      {/* Top Bar: Reference Identity + Direct PDF + Structured Section Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div className="space-y-0.5 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-mono uppercase tracking-wider">
            <span className="text-nova-cyan font-bold">
              Documento Matriz de Referência
            </span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-400">
              Fora da numeração 1–12 · {MATRIX_DOCUMENT_META.totalPages} páginas
            </span>
          </div>
          <h3 className="text-xs sm:text-sm font-display font-bold text-white leading-snug">
            {MATRIX_DOCUMENT_META.title} — {MATRIX_DOCUMENT_META.subtitle}
          </h3>
          <p className="text-[11px] text-slate-300 leading-snug font-sans">
            Referência estrutural central para compreender os fundamentos, navegar pelas quatro dimensões e acessar os instrumentos da interface sem perder o documento original.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 shrink-0">
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={`${variant}-matrix-sections-panel`}
            onClick={handleToggle}
            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-950/60 hover:bg-violet-950/35 border border-violet-400/35 hover:border-violet-400/70 text-slate-100 hover:text-white text-[11px] font-mono font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5 text-nova-purple shrink-0" />
            <span>
              {isExpanded
                ? "Recolher Seções (1–10 + Mapa)"
                : "Consultar Seções (1–10 + Mapa)"}
            </span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            )}
          </button>

          <a
            href={MATRIX_DOCUMENT_META.pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-3.5 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/45 hover:border-nova-cyan text-white text-xs font-mono font-bold transition-colors flex items-center justify-center gap-2 shrink-0 whitespace-nowrap"
          >
            <FileText className="w-4 h-4 text-nova-cyan shrink-0" />
            <span>Abrir PDF Original</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-300 shrink-0" />
          </a>
        </div>
      </div>

      {/* Expandable Structured Navigation & Cross-Connections */}
      {isExpanded && (
        <div
          id={`${variant}-matrix-sections-panel`}
          className="pt-3 border-t border-white/10 space-y-3"
        >
          {/* Search & Category Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
            <div
              role="tablist"
              aria-label="Filtrar seções do Documento Matriz"
              className="flex flex-wrap gap-1 p-1 rounded-lg bg-black/60 border border-nova-border/70"
            >
              {(
                [
                  { id: "all", label: `Todas (${MATRIX_SECTIONS.length})` },
                  { id: "fundamento", label: "Fundamentos & Limites" },
                  { id: "arquitetura", label: "Dimensões & Caminhos" },
                  { id: "operacao", label: "Entrada, Marchas & 5 Estruturas" },
                ] as const
              ).map((tab) => {
                const isSelected = categoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`min-h-[34px] px-2.5 py-1 rounded text-[10.5px] font-mono font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-nova-cyan/20 text-white border border-nova-cyan/50"
                        : "text-slate-400 hover:text-white border border-transparent"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar no Documento Matriz..."
                aria-label="Buscar seções no Documento Matriz"
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-black/60 border border-nova-border text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-nova-cyan transition-colors"
              />
            </div>
          </div>

          {/* 2-Column Split: Section Index + Active Detail & Bridge Links */}
          {filteredSections.length === 0 ? (
            <div className="p-6 text-center rounded-lg bg-black/40 border border-nova-border/60 text-xs font-mono text-slate-400">
              Nenhuma seção corresponde ao termo pesquisado.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
              {/* Left Index */}
              <div className="lg:col-span-5 space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
                {filteredSections.map((sec) => {
                  const isActive = activeSection?.id === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setSelectedSectionId(sec.id)}
                      className={`w-full text-left p-2.5 rounded-lg border transition-colors cursor-pointer flex items-start justify-between gap-2.5 ${
                        isActive
                          ? "bg-nova-cyan/15 border-nova-cyan/70 text-white"
                          : "bg-black/35 border-nova-border/60 text-slate-300 hover:bg-white/5 hover:border-white/20"
                      }`}
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="text-[10px] font-mono text-nova-cyan/90 flex items-center gap-1.5">
                          <span className="font-bold tabular-nums">
                            Seção {sec.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-400">{sec.categoryLabel}</span>
                        </div>
                        <div className="text-xs font-semibold leading-snug text-white">
                          {sec.title}
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 tabular-nums shrink-0 pt-0.5">
                        {sec.pageRange}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Detail & Connections */}
              {activeSection && (
                <div className="lg:col-span-7 rounded-lg bg-[#090e1a] border border-nova-border/80 p-4 space-y-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2.5">
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-[10px] font-mono text-nova-cyan uppercase tracking-wider font-bold">
                        Seção {activeSection.number} · {activeSection.categoryLabel}
                      </div>
                      <h4 className="text-sm font-display font-bold text-white leading-snug">
                        {activeSection.title}
                      </h4>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 tabular-nums shrink-0">
                      PDF original: {activeSection.pageRange}
                    </span>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed font-sans">
                    {activeSection.summary}
                  </p>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                      Estrutura verificada no documento
                    </span>
                    <ul className="space-y-1.5">
                      {activeSection.keyItems.map((item) => (
                        <li
                          key={item}
                          className="text-[11.5px] text-slate-300 leading-relaxed flex items-start gap-2"
                        >
                          <span className="text-nova-cyan font-mono shrink-0 mt-0.5">
                            ›
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Official 3 Gravitational Lenses Seals Strip inside Section 3 */}
                  {activeSection.id === "matriz-sec-3" && (
                    <div className="pt-2 border-t border-white/10 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
                          Selos oficiais das 3 Lentes Gravitacionais Informacionais ({LENS_SEALS_BANNER.pageRef})
                        </span>
                        <a
                          href={LENS_SEALS_BANNER.imageRef}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-mono text-nova-cyan hover:underline flex items-center gap-1"
                        >
                          <span>Abrir faixa completa (2048×683)</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {LENS_SEALS.map((seal) => (
                          <button
                            key={seal.id}
                            type="button"
                            onClick={() => {
                              onPushReturnPoint?.("Documento Matriz (Seção 3)");
                              onOpenWikiArticle("lenses", seal.wikiPageId);
                            }}
                            className="group rounded-lg bg-[#040d21] border border-amber-400/25 hover:border-amber-300/70 overflow-hidden text-left transition-colors cursor-pointer"
                            title={`${seal.name} — ${seal.question}`}
                          >
                            <div className="aspect-square w-full overflow-hidden bg-[#040d21]">
                              <img
                                src={seal.imageRef}
                                alt={`Selo oficial: ${seal.name} — ${seal.axisLabel}`}
                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform"
                                loading="lazy"
                              />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Official 5 Structure Seals Strip inside Section 10 */}
                  {activeSection.id === "matriz-sec-10" && (
                    <div className="pt-2 border-t border-white/10 space-y-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                        Selos oficiais das 5 estruturas operacionais (clique para abrir a sala)
                      </span>
                      <StructureSealsStrip
                        compact
                        onSelectStep={(step) => {
                          onPushReturnPoint?.("Documento Matriz (Seção 10)");
                          onNavigateToStep(step);
                        }}
                      />
                    </div>
                  )}

                  {/* Direct Connections to Ecosystem Tools & Reading */}
                  <div className="pt-2.5 border-t border-white/10 space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-nova-cyan block">
                      Do fundamento à exploração e aplicação na interface
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeSection.connections.map((conn) => {
                        const ConnIcon =
                          conn.kind === "wiki"
                            ? BookOpen
                            : conn.kind === "sophira"
                            ? Bot
                            : conn.kind === "moduleStep"
                            ? Sliders
                            : ArrowRight;
                        return (
                          <button
                            key={conn.label}
                            type="button"
                            onClick={() => handleConnectionClick(conn)}
                            className="min-h-[36px] px-3 py-1.5 rounded-md bg-nova-cyan/10 hover:bg-nova-cyan/20 border border-nova-cyan/35 hover:border-nova-cyan text-[11px] font-mono font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <ConnIcon className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                            <span>{conn.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Canonical Note */}
          <div className="pt-2 border-t border-white/10">
            <p className="text-[10.5px] font-sans text-slate-400 leading-relaxed">
              {MATRIX_DOCUMENT_META.canonicalNote}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
