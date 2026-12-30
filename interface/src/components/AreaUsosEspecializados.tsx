import React, { useEffect, useState, useMemo } from "react";
import {
  CONTEXTOS_ESPECIALIZADOS,
  ContextoEspecializado
} from "../contextosEspecializados.ts";
import { DOI_URL } from "../config/doiConfig";
import {
  Target,
  Search,
  Sliders,
  Bot,
  Copy,
  Check,
  ChevronRight,
  Layers,
  Activity,
  ArrowRight,
  Info,
  CheckCircle2,
  Workflow
} from "lucide-react";
import { motion } from "motion/react";
import { HelpButton } from "./HelpModal";
import { MarchaSymbol } from "./MarchaSymbol";

interface AreaUsosEspecializadosProps {
  initialContextId?: string;
  onNavigateToStep?: (stepIndex: number) => void;
  onApplyContextPreset?: (contexto: ContextoEspecializado) => void;
  onOpenInSophira?: (conceptTitle: string, conceptSummary?: string) => void;
  onOpenPainelVivo?: () => void;
}

export const AreaUsosEspecializados: React.FC<AreaUsosEspecializadosProps> = ({
  initialContextId,
  onNavigateToStep,
  onApplyContextPreset,
  onOpenInSophira,
  onOpenPainelVivo
}) => {
  const [selectedContextId, setSelectedContextId] = useState<string>(
    initialContextId && CONTEXTOS_ESPECIALIZADOS.some((c) => c.id === initialContextId)
      ? initialContextId
      : "analise_projetos"
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("todos");
  const [copiedContext, setCopiedContext] = useState<boolean>(false);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean[]>>({});
  const [activeViewMode, setActiveViewMode] = useState<"card" | "matrix">("card");

  useEffect(() => {
    if (initialContextId && CONTEXTOS_ESPECIALIZADOS.some((c) => c.id === initialContextId)) {
      setSelectedContextId(initialContextId);
      setSelectedCategoryFilter("todos");
      setSearchQuery("");
      setActiveViewMode("card");
    }
  }, [initialContextId]);

  const categories = [
    { id: "todos", label: "Todos os 10 Usos" },
    { id: "projetos", label: "Projetos & Execução" },
    { id: "estrategia", label: "Estratégia & Decisão" },
    { id: "criacao", label: "Criação, Produto & Pesquisa" }
  ];

  const getContextCategory = (id: string): string => {
    if (["analise_projetos", "gestao_projetos_complexos", "planejamento_mudancas"].includes(id)) {
      return "projetos";
    }
    if (["estrategia_empresarial", "analise_decisoes", "arquitetura_sistemas"].includes(id)) {
      return "estrategia";
    }
    return "criacao";
  };

  const filteredContexts = useMemo(() => {
    return CONTEXTOS_ESPECIALIZADOS.filter((ctx) => {
      const matchesCat =
        selectedCategoryFilter === "todos" || getContextCategory(ctx.id) === selectedCategoryFilter;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCat;
      const matchesSearch =
        ctx.nome.toLowerCase().includes(q) ||
        ctx.descricao.toLowerCase().includes(q) ||
        ctx.focoOperacional.toLowerCase().includes(q) ||
        ctx.instrumentosSugeridos.lenteRecomendada.nome.toLowerCase().includes(q) ||
        ctx.instrumentosSugeridos.radarDeltaFoco.some((v) => v.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategoryFilter]);

  const activeContext = useMemo(() => {
    return (
      CONTEXTOS_ESPECIALIZADOS.find((c) => c.id === selectedContextId) ||
      filteredContexts[0] ||
      CONTEXTOS_ESPECIALIZADOS[0]
    );
  }, [selectedContextId, filteredContexts]);

  const toggleStepCompleted = (contextId: string, stepIdx: number) => {
    setCompletedSteps((prev) => {
      const current = prev[contextId] || [];
      const updated = [...current];
      updated[stepIdx] = !updated[stepIdx];
      return { ...prev, [contextId]: updated };
    });
  };

  const copyContextMarkdown = async (ctx: ContextoEspecializado) => {
    const md = `================================================================================
ROTEIRO OPERACIONAL DE USO ESPECIALIZADO: ${ctx.nome.toUpperCase()}
Ecossistema Teoria N.O.V.A. — Relatividade Reflexiva da Coerência
DOI Oficial: ${DOI_URL}
================================================================================

• DESCRIÇÃO:
${ctx.descricao}

• FOCO OPERACIONAL:
${ctx.focoOperacional}

• QUESTÕES-CHAVE DE CALIBRAÇÃO:
${ctx.questoesChave.map((q, i) => `${i + 1}. ${q}`).join("\n")}

• MAPEAMENTO DE INSTRUMENTOS NATIVOS N.O.V.A.:
- Vetores de Atrito Foco (Radar Δ): ${ctx.instrumentosSugeridos.radarDeltaFoco.join(", ").toUpperCase()}
- Lente Gravitacional: ${ctx.instrumentosSugeridos.lenteRecomendada.nome}
  Motivo: ${ctx.instrumentosSugeridos.lenteRecomendada.motivo}
- Marchas D8 Recomendadas:
${ctx.instrumentosSugeridos.marchasD8Recomendadas.map((m) => `  * [${m.id}] ${m.nome}: ${m.motivo}`).join("\n")}
- Pontos Críticos na Malha 12:
${ctx.instrumentosSugeridos.pontosChaveMalha.map((p) => `  * Nó ${p.numero} (${p.nome}): ${p.orientacao}`).join("\n")}
- Nível de Chassi: ${ctx.instrumentosSugeridos.nivelChassi.nome}
  Atenção: ${ctx.instrumentosSugeridos.nivelChassi.atencao}

• TRILHA DE AÇÃO SUGERIDA:
${ctx.instrumentosSugeridos.etapasSugeridas.map((e, i) => `[Passo ${i + 1}] ${e}`).join("\n")}

================================================================================
Gerado na Interface N.O.V.A. Mínima // Sophira Integrada Φ.λ
================================================================================`;

    try {
      await navigator.clipboard.writeText(md);
      setCopiedContext(true);
      setTimeout(() => setCopiedContext(false), 2200);
    } catch (err) {
      console.error("Falha ao copiar roteiro:", err);
    }
  };

  const handleOpenSophiraForContext = (ctx: ContextoEspecializado) => {
    if (onOpenInSophira) {
      const prompt = `Gostaria de realizar uma análise aprofundada aplicada ao contexto de **${ctx.nome}** sob os preceitos da Teoria N.O.V.A.\n\n` +
        `• **Foco**: ${ctx.focoOperacional}\n` +
        `• **Vetores de Atrito Alvo**: ${ctx.instrumentosSugeridos.radarDeltaFoco.join(", ")}\n` +
        `• **Lente Indicada**: ${ctx.instrumentosSugeridos.lenteRecomendada.nome}\n` +
        `• **Questões de Entrada**:\n${ctx.questoesChave.map((q) => `  - ${q}`).join("\n")}\n\n` +
        `Sophira Integrada, por favor estruture um diagnóstico reflexivo para este caso, sugerindo os valores ideais para o Radar de Δ, a Marcha D8 e a blindagem de Chassi.`;
      onOpenInSophira(ctx.nome, prompt);
    }
  };

  return (
    <motion.div
      key="specialized-contexts-area"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto space-y-6 text-left font-sans"
    >
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-nova-surface via-black/80 to-nova-surface border border-nova-border rounded-xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-nova-cyan/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-nova-cyan/15 border border-nova-cyan/30 text-nova-cyan text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-3 h-3 text-nova-cyan" />
                Área de Aplicação Prática
              </span>
              <span className="px-2 py-0.5 rounded-full bg-nova-purple/15 border border-nova-purple/30 text-nova-purple text-[10px] font-mono font-bold uppercase tracking-wider">
                10 Usos Especializados
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                Amoralidade & Autonomia λ &gt; 0
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <h2 className="text-xl md:text-2xl font-bold font-display text-white tracking-wide">
                Usos Especializados da Teoria N.O.V.A.
              </h2>
              <HelpButton 
                topicKey="usosEspecializados" 
                title="O que são os 10 Usos Especializados e como usá-los?"
                size="md"
              />
            </div>

            <p className="text-xs md:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Mapeamento estruturado dos 10 contextos práticos de aplicação da arquitetura N.O.V.A. Cada uso orienta a seleção exata dos instrumentos nativos (Radar de Δ, Lentes Gravitacionais, Marchas D8, Malha dos 12 Pontos e Chassi) sem prescrever decisões rígidas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-black/60 border border-nova-border rounded-lg p-1 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveViewMode("card")}
                className={`px-3 py-1.5 rounded text-[10px] font-mono font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeViewMode === "card"
                    ? "bg-nova-neon/20 border border-nova-neon/50 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Workflow className="w-3.5 h-3.5" />
                Painel Detalhado
              </button>
              <button
                type="button"
                onClick={() => setActiveViewMode("matrix")}
                className={`px-3 py-1.5 rounded text-[10px] font-mono font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeViewMode === "matrix"
                    ? "bg-nova-neon/20 border border-nova-neon/50 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Matriz Comparativa
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* View Mode: Card / Detailed Workspace */}
      {activeViewMode === "card" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left / Sidebar Column: List of 10 Contexts (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            {/* Search & Category Filter */}
            <div className="bg-nova-surface border border-nova-border rounded-xl p-4 space-y-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar contexto ou instrumento..."
                  className="w-full pl-9 pr-3 py-2 bg-black/50 border border-nova-border rounded-lg text-xs text-white placeholder:text-slate-500 font-mono focus:outline-none focus:border-nova-cyan transition-colors"
                />
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategoryFilter(cat.id)}
                    className={`px-2.5 py-1 rounded-md text-[9.5px] font-mono font-bold uppercase transition-all cursor-pointer ${
                      selectedCategoryFilter === cat.id
                        ? "bg-nova-cyan/20 border border-nova-cyan/60 text-white shadow-sm"
                        : "bg-black/30 border border-nova-border/40 text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Context Cards List */}
            <div className="space-y-2 max-h-[700px] overflow-y-auto pr-1">
              {filteredContexts.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 font-mono bg-nova-surface/40 rounded-lg border border-nova-border">
                  Nenhum contexto encontrado para os critérios de busca.
                </div>
              ) : (
                filteredContexts.map((ctx) => {
                  const isSelected = ctx.id === activeContext.id;
                  return (
                    <div
                      key={ctx.id}
                      onClick={() => setSelectedContextId(ctx.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left space-y-2 ${
                        isSelected
                          ? "bg-gradient-to-r from-nova-cyan/15 via-black/60 to-black/40 border-nova-cyan/60 shadow-[0_0_15px_rgba(6,182,212,0.15)] ring-1 ring-nova-cyan/30"
                          : "bg-nova-surface/70 border-nova-border/50 hover:border-nova-border hover:bg-nova-surface text-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold font-display uppercase tracking-wide flex items-center gap-1.5 ${
                            isSelected ? "text-white" : "text-slate-300"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isSelected ? "bg-nova-cyan animate-pulse" : "bg-slate-600"
                            }`}
                          />
                          {ctx.nome}
                        </span>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 border border-white/5 text-slate-400 font-bold">
                          {ctx.instrumentosSugeridos.nivelChassi.nivel.toUpperCase()}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-sans">
                        {ctx.descricao}
                      </p>

                      <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-white/5 text-[9px] font-mono">
                        <span className="text-slate-500">Δ Foco:</span>
                        {ctx.instrumentosSugeridos.radarDeltaFoco.map((v) => (
                          <span
                            key={v}
                            className="px-1.5 py-0.2 rounded bg-black/40 text-nova-cyan font-bold uppercase"
                          >
                            {v}
                          </span>
                        ))}
                        <span className="ml-auto text-nova-purple font-semibold">
                          {ctx.instrumentosSugeridos.marchasD8Recomendadas.map((m) => m.id).join(", ")}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right / Main Inspection Column (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-nova-surface border border-nova-border rounded-xl p-6 space-y-6 relative overflow-hidden shadow-lg">
              {/* Header of Active Context */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-4 border-b border-nova-border/40 gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-nova-cyan font-bold uppercase tracking-widest px-2 py-0.5 bg-nova-cyan/10 border border-nova-cyan/30 rounded">
                      Contexto #{activeContext.id.toUpperCase()}
                    </span>
                    <span className="text-[10px] font-mono text-pink-400 font-bold uppercase tracking-wider px-2 py-0.5 bg-pink-500/10 border border-pink-500/30 rounded">
                      {activeContext.instrumentosSugeridos.nivelChassi.nome}
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold font-display text-white tracking-tight">
                    {activeContext.nome}
                  </h3>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {activeContext.descricao}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyContextMarkdown(activeContext)}
                    className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                      copiedContext
                        ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                        : "bg-black/50 border-nova-border text-nova-cyan hover:bg-nova-cyan/15 hover:text-white"
                    }`}
                    title="Copiar roteiro estruturado completo deste contexto em Markdown"
                  >
                    {copiedContext ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-nova-cyan" />
                        <span>Copiar Roteiro</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenSophiraForContext(activeContext)}
                    className="px-3 py-1.5 rounded-lg border font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 bg-gradient-to-r from-nova-purple/30 to-nova-cyan/30 border-nova-purple/60 hover:border-nova-cyan text-white shadow-sm transition-all cursor-pointer"
                    title="Abrir no Chat com a Sophira Integrada"
                  >
                    <Bot className="w-3.5 h-3.5 text-nova-cyan" />
                    <span>Analisar na Sophira Integrada</span>
                  </button>

                  {onOpenPainelVivo && (
                    <button
                      type="button"
                      onClick={onOpenPainelVivo}
                      className="px-3 py-1.5 rounded-lg border border-slate-700 hover:border-nova-cyan/60 bg-black/50 hover:bg-slate-900 font-mono text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                      title="Abrir Painel Vivo (Indicadores · Análise · Sophira) sem sair deste roteiro"
                    >
                      <Activity className="w-3.5 h-3.5 text-nova-cyan" />
                      <span>Painel Vivo</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Foco Operacional Callout */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-nova-cyan/10 via-black/40 to-black/20 border border-nova-cyan/30 text-left space-y-1">
                <span className="text-[10px] font-mono text-nova-cyan font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-nova-cyan" />
                  Foco Operacional Central
                </span>
                <p className="text-xs text-white font-medium leading-relaxed font-sans">
                  {activeContext.focoOperacional}
                </p>
              </div>

              {/* 3 Questões-Chave de Calibração */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider flex items-center gap-2">
                  <Info className="w-3.5 h-3.5 text-amber-400" />
                  Questões-Chave de Calibração Reflexiva
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {activeContext.questoesChave.map((q, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-black/40 border border-white/5 rounded-xl space-y-1.5 hover:border-amber-400/30 transition-colors"
                    >
                      <span className="text-[9px] font-mono text-amber-400 font-bold uppercase">
                        Pergunta #{idx + 1}
                      </span>
                      <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                        "{q}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mapeamento Detalhado dos Instrumentos N.O.V.A. */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono text-nova-cyan font-bold uppercase tracking-wider flex items-center gap-2">
                  <Sliders className="w-3.5 h-3.5 text-nova-cyan" />
                  Instrumentos Nativos N.O.V.A. Mapeados
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 font-sans">
                  {/* Radar de Δ */}
                  <div className="p-3.5 bg-black/45 border border-nova-border/50 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-nova-cyan font-bold uppercase tracking-wider flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        Radar de Δ (Vetores Prioritários)
                      </span>
                      {onNavigateToStep && (
                        <button
                          type="button"
                          onClick={() => onNavigateToStep(0)}
                          className="text-[9px] font-mono text-nova-cyan hover:underline cursor-pointer flex items-center gap-0.5 font-bold"
                        >
                          Ir ao Radar <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeContext.instrumentosSugeridos.radarDeltaFoco.map((v) => (
                        <span
                          key={v}
                          className="px-2.5 py-1 rounded bg-nova-cyan/15 border border-nova-cyan/40 text-nova-cyan text-xs font-mono font-bold uppercase"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Monitore e calibre os atritos prioritariamente nesses 3 eixos para evitar dissipação de energia livre.
                    </p>
                  </div>

                  {/* Lente Gravitacional */}
                  <div className="p-3.5 bg-black/45 border border-nova-border/50 rounded-xl space-y-1.5">
                    <span className="text-[10px] font-mono text-pink-400 font-bold uppercase tracking-wider block">
                      Lente Gravitacional Indicada
                    </span>
                    <span className="text-xs font-mono font-bold text-white block">
                      {activeContext.instrumentosSugeridos.lenteRecomendada.nome}
                    </span>
                    <p className="text-[10.5px] text-slate-300 font-sans leading-relaxed">
                      {activeContext.instrumentosSugeridos.lenteRecomendada.motivo}
                    </p>
                  </div>

                  {/* Marchas D8 */}
                  <div className="p-3.5 bg-black/45 border border-nova-border/50 rounded-xl space-y-2">
                    <span className="text-[10px] font-mono text-nova-purple font-bold uppercase tracking-wider block">
                      Marchas D8 Recomendadas
                    </span>
                    <div className="space-y-2">
                      {activeContext.instrumentosSugeridos.marchasD8Recomendadas.map((m) => (
                        <div key={m.id} className="flex items-start gap-2.5 text-[11px]">
                          <MarchaSymbol id={m.id} size="sm" className="mt-0.5" />
                          <div className="space-y-0.5 min-w-0">
                            <span className="font-mono font-bold text-nova-purple block">{m.nome}</span>
                            <p className="text-[10px] text-slate-400">{m.motivo}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chassi & Salvaguarda */}
                  <div className="p-3.5 bg-black/45 border border-nova-border/50 rounded-xl space-y-1.5">
                    <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
                      Nível de Chassi & Salvaguarda
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-300 block">
                      {activeContext.instrumentosSugeridos.nivelChassi.nome}
                    </span>
                    <p className="text-[10.5px] text-slate-300 font-sans leading-relaxed">
                      {activeContext.instrumentosSugeridos.nivelChassi.atencao}
                    </p>
                  </div>
                </div>

                {/* Pontos Críticos na Malha dos 12 Pontos */}
                <div className="p-4 bg-black/45 border border-nova-border/50 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-mono text-nova-cyan font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Workflow className="w-3.5 h-3.5" />
                      Nós Críticos da Malha dos 12 Pontos
                    </span>
                    {onNavigateToStep && (
                      <button
                        type="button"
                        onClick={() => onNavigateToStep(3)}
                        className="text-[9px] font-mono text-nova-cyan hover:underline cursor-pointer flex items-center gap-0.5 font-bold"
                      >
                        Abrir Malha 12 <ChevronRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {activeContext.instrumentosSugeridos.pontosChaveMalha.map((p) => (
                      <div
                        key={p.numero}
                        className="p-2.5 bg-black/50 border border-white/5 rounded-lg space-y-1"
                      >
                        <span className="text-[10px] font-mono font-bold text-emerald-400 block">
                          Nó #{p.numero} — {p.nome}
                        </span>
                        <p className="text-[9.5px] text-slate-400 leading-normal">
                          {p.orientacao}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Trilha de Ação Prática (Checklist Interativo) */}
              <div className="space-y-3 pt-2 border-t border-nova-border/40">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Trilha de Ação Recomendada (Checklist de Navegação)
                  </h4>
                  <span className="text-[9px] font-mono text-slate-500">
                    Clique nos passos para marcar conclusão
                  </span>
                </div>

                <div className="space-y-2">
                  {activeContext.instrumentosSugeridos.etapasSugeridas.map((step, idx) => {
                    const isDone = completedSteps[activeContext.id]?.[idx] || false;
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleStepCompleted(activeContext.id, idx)}
                        className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-3 text-left ${
                          isDone
                            ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300"
                            : "bg-black/30 border-white/5 text-slate-300 hover:bg-black/50 hover:border-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center font-mono text-[10px] font-bold border ${
                              isDone
                                ? "bg-emerald-500 text-black border-emerald-400"
                                : "bg-black/50 border-slate-600 text-slate-400"
                            }`}
                          >
                            {isDone ? "✓" : idx + 1}
                          </div>
                          <span className={`text-xs font-medium ${isDone ? "line-through opacity-80" : ""}`}>
                            {step}
                          </span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider shrink-0">
                          {isDone ? "Concluído" : "Pendente"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Action Footer */}
              <div className="pt-4 border-t border-nova-border/40 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono">
                <span className="text-[10px] text-slate-500">
                  Operador: {activeContext.nome} calibrado para preservação de λ &gt; 0.
                </span>

                <div className="flex items-center gap-2">
                  {onNavigateToStep && (
                    <button
                      type="button"
                      onClick={() => {
                        if (onApplyContextPreset) {
                          onApplyContextPreset(activeContext);
                        }
                        onNavigateToStep(activeContext.instrumentosSugeridos.passosFormularioRelevantes[0] || 0);
                      }}
                      className="px-4 py-2 rounded-lg bg-nova-neon hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(6,182,212,0.3)] cursor-pointer"
                    >
                      <span>Operar nos Módulos</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* View Mode: Comparative Matrix of all 10 Contexts */
        <div className="bg-nova-surface border border-nova-border rounded-xl p-6 space-y-6 shadow-xl text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-nova-border/40 gap-3">
            <div>
              <h3 className="text-base font-bold font-display text-white tracking-wide uppercase">
                Matriz Comparativa dos 10 Contextos Especializados
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Visão panorâmica dos eixos de atrito, lentes gravitacionais, marchas D8 e nós de malha de cada contexto.
              </p>
            </div>
            <span className="text-[10px] font-mono text-nova-cyan px-2.5 py-1 bg-black/40 border border-nova-cyan/30 rounded font-bold">
              10 ESPECIFICAÇÕES ATIVAS
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-sans text-xs">
              <thead>
                <tr className="border-b border-nova-border/60 text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-black/40">
                  <th className="p-3 font-bold">Contexto Especializado</th>
                  <th className="p-3 font-bold">Foco Operacional</th>
                  <th className="p-3 font-bold">Vetores Radar Δ</th>
                  <th className="p-3 font-bold">Lente Indicada</th>
                  <th className="p-3 font-bold">Marchas D8</th>
                  <th className="p-3 font-bold">Chassi</th>
                  <th className="p-3 font-bold text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans">
                {CONTEXTOS_ESPECIALIZADOS.map((ctx) => (
                  <tr
                    key={ctx.id}
                    className="hover:bg-nova-cyan/5 transition-colors group cursor-pointer"
                    onClick={() => {
                      setSelectedContextId(ctx.id);
                      setActiveViewMode("card");
                    }}
                  >
                    <td className="p-3 font-bold text-white font-display whitespace-nowrap">
                      {ctx.nome}
                    </td>
                    <td className="p-3 text-slate-300 max-w-xs truncate text-[11px]">
                      {ctx.focoOperacional}
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <div className="flex gap-1">
                        {ctx.instrumentosSugeridos.radarDeltaFoco.map((v) => (
                          <span
                            key={v}
                            className="px-1.5 py-0.5 rounded bg-black/40 border border-nova-cyan/30 text-nova-cyan font-mono text-[9px] uppercase font-bold"
                          >
                            {v}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 text-pink-400 font-mono text-[10px] whitespace-nowrap">
                      {ctx.instrumentosSugeridos.lenteRecomendada.id.toUpperCase()}
                    </td>
                    <td className="p-3 text-nova-purple font-mono text-[10px] font-bold whitespace-nowrap">
                      {ctx.instrumentosSugeridos.marchasD8Recomendadas.map((m) => m.id).join(", ")}
                    </td>
                    <td className="p-3 font-mono text-[10px] font-bold text-amber-300 whitespace-nowrap">
                      {ctx.instrumentosSugeridos.nivelChassi.nivel.toUpperCase()}
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedContextId(ctx.id);
                          setActiveViewMode("card");
                        }}
                        className="px-2.5 py-1 rounded bg-nova-cyan/15 hover:bg-nova-cyan text-nova-cyan hover:text-black border border-nova-cyan/40 font-mono text-[9px] font-bold uppercase transition-all cursor-pointer"
                      >
                        Inspecionar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </motion.div>
  );
};
