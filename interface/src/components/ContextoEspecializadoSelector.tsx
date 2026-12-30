import React, { useState } from "react";
import { 
  Briefcase, 
  TrendingUp, 
  Package, 
  Layers, 
  Palette, 
  GitBranch, 
  Search, 
  Shuffle, 
  GraduationCap, 
  Network, 
  Compass, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  Info, 
  Sliders,
  Target
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CONTEXTOS_ESPECIALIZADOS, ContextoEspecializado } from "../contextosEspecializados";

const CONTEXT_ICONS: Record<string, React.ReactNode> = {
  analise_projetos: <Briefcase className="w-4 h-4 text-cyan-400" />,
  estrategia_empresarial: <TrendingUp className="w-4 h-4 text-emerald-400" />,
  desenvolvimento_produtos: <Package className="w-4 h-4 text-purple-400" />,
  gestao_projetos_complexos: <Layers className="w-4 h-4 text-amber-400" />,
  processos_criativos: <Palette className="w-4 h-4 text-pink-400" />,
  analise_decisoes: <GitBranch className="w-4 h-4 text-blue-400" />,
  pesquisa_investigacao: <Search className="w-4 h-4 text-indigo-400" />,
  planejamento_mudancas: <Shuffle className="w-4 h-4 text-rose-400" />,
  educacao_formacao: <GraduationCap className="w-4 h-4 text-teal-400" />,
  arquitetura_sistemas: <Network className="w-4 h-4 text-violet-400" />
};

interface Props {
  onSelectStep?: (stepIndex: number) => void;
  onNavigateTab?: (tab: string) => void;
  onApplyContextoGuidance?: (contexto: ContextoEspecializado) => void;
}

export const ContextoEspecializadoSelector: React.FC<Props> = ({
  onSelectStep,
  onNavigateTab,
  onApplyContextoGuidance
}) => {
  const [selectedContextId, setSelectedContextId] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const activeContext = CONTEXTOS_ESPECIALIZADOS.find(c => c.id === selectedContextId) || null;

  const handleSelect = (contexto: ContextoEspecializado) => {
    if (selectedContextId === contexto.id) {
      setSelectedContextId(null);
    } else {
      setSelectedContextId(contexto.id);
      setIsExpanded(true);
      if (onApplyContextoGuidance) {
        onApplyContextoGuidance(contexto);
      }
    }
  };

  const handleClearContext = () => {
    setSelectedContextId(null);
    setIsExpanded(false);
  };

  return (
    <div className="bg-nova-surface border border-nova-border rounded-lg p-3.5 space-y-3 font-sans shadow-sm">
      {/* Header com toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-nova-border/50 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded bg-nova-neon/10 border border-nova-neon/30 text-nova-cyan">
            <Compass className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                Contexto de Aplicação Especializado
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                10 Modos Operacionais
              </span>
            </div>
            <p className="text-[10.5px] text-slate-400 leading-tight mt-0.5">
              Oriente os instrumentos N.O.V.A. existentes para o seu campo de problema sem alterar as regras matemáticas.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          {onNavigateTab && (
            <button
              type="button"
              onClick={() => onNavigateTab("specialized")}
              className="text-[10px] font-mono flex items-center gap-1 text-cyan-300 hover:text-white transition-all px-2.5 py-1 rounded bg-cyan-950/40 border border-cyan-500/40 hover:border-cyan-400 hover:bg-cyan-900/40 cursor-pointer"
              title="Abrir Área Dedicada de Usos Especializados"
            >
              <Target className="w-3 h-3 text-cyan-400" />
              <span>Abrir Área Dedicada</span>
            </button>
          )}
          {activeContext && (
            <button
              type="button"
              onClick={handleClearContext}
              className="text-[10px] font-mono text-slate-400 hover:text-rose-400 transition-colors px-2 py-1 rounded bg-black/30 border border-nova-border cursor-pointer"
            >
              Limpar Filtro
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[10px] font-mono flex items-center gap-1 text-nova-cyan hover:text-white transition-colors px-2.5 py-1 rounded bg-black/40 border border-nova-border/80 hover:border-nova-cyan cursor-pointer"
          >
            <span>{isExpanded ? "Ocultar Guia" : "Ver Contextos"}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Grid de 10 Contextos */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
        {CONTEXTOS_ESPECIALIZADOS.map((ctx) => {
          const isSelected = selectedContextId === ctx.id;
          return (
            <button
              key={ctx.id}
              type="button"
              onClick={() => handleSelect(ctx)}
              className={`p-2 rounded text-left transition-all border flex flex-col justify-between cursor-pointer min-h-[58px] ${
                isSelected
                  ? "bg-nova-neon/15 border-nova-neon text-white shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                  : "bg-black/30 border-nova-border/60 hover:border-nova-cyan/50 text-slate-300 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                {CONTEXT_ICONS[ctx.id] || <Target className="w-3.5 h-3.5 text-nova-cyan" />}
                <span className="text-[11px] font-bold truncate">{ctx.nome.replace(/^\d+\.\s*/, "")}</span>
              </div>
              <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
                <span className="truncate">{ctx.instrumentosSugeridos.marchasD8Recomendadas[0]?.id || "D8"}</span>
                {isSelected && <span className="text-nova-neon font-bold">ATIVO</span>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Painel Expansível de Orientação Operacional do Contexto */}
      <AnimatePresence>
        {isExpanded && activeContext && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden space-y-3 pt-2"
          >
            <div className="p-3.5 bg-black/40 border border-nova-cyan/30 rounded-lg space-y-3">
              {/* Top info */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-nova-border/40 pb-2.5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-nova-cyan">
                      ORIENTAÇÃO OPERACIONAL: {activeContext.nome.toUpperCase()}
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Nível de Chassi Alvo: {activeContext.instrumentosSugeridos.nivelChassi.nome}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    {activeContext.descricao}
                  </p>
                </div>
              </div>

              {/* Foco e Questões-chave */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded bg-black/30 border border-nova-border/50 space-y-1.5">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Target className="w-3 h-3" /> Foco Operacional
                  </span>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    {activeContext.focoOperacional}
                  </p>
                </div>

                <div className="p-2.5 rounded bg-black/30 border border-nova-border/50 space-y-1.5">
                  <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Info className="w-3 h-3" /> Perguntas de Calibração
                  </span>
                  <ul className="space-y-1 text-[11px] text-slate-300 list-disc list-inside">
                    {activeContext.questoesChave.map((q, idx) => (
                      <li key={idx} className="leading-tight">{q}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mapeamento dos Instrumentos Existentes */}
              <div className="p-3 rounded bg-nova-surface border border-nova-border/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-nova-cyan" />
                    Instrumentos Existentes Recomendados para este Contexto:
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                  {/* Radar de Delta */}
                  <div className="p-2 bg-black/40 border border-nova-border/60 rounded flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] text-cyan-400 font-bold block">1. Radar de Δ (Vetores Chave)</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {activeContext.instrumentosSugeridos.radarDeltaFoco.map(vetor => (
                          <span key={vetor} className="px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[9px] uppercase">
                            {vetor}
                          </span>
                        ))}
                      </div>
                    </div>
                    {onSelectStep && (
                      <button
                        type="button"
                        onClick={() => onSelectStep(0)}
                        className="mt-2 text-[9px] text-nova-cyan hover:text-white flex items-center gap-1 underline cursor-pointer"
                      >
                        Abrir Radar Δ <ArrowRight className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>

                  {/* Lente Gravitacional */}
                  <div className="p-2 bg-black/40 border border-nova-border/60 rounded flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] text-purple-400 font-bold block">2. Lente Gravitacional</span>
                      <p className="text-[10px] text-slate-300 font-sans mt-0.5 font-bold">
                        {activeContext.instrumentosSugeridos.lenteRecomendada.nome}
                      </p>
                      <p className="text-[9.5px] text-slate-400 font-sans mt-0.5 line-clamp-2">
                        {activeContext.instrumentosSugeridos.lenteRecomendada.motivo}
                      </p>
                    </div>
                    {onNavigateTab && (
                      <button
                        type="button"
                        onClick={() => onNavigateTab("wiki")}
                        className="mt-2 text-[9px] text-purple-400 hover:text-white flex items-center gap-1 underline cursor-pointer"
                      >
                        Ver Lentes na Wiki <ArrowRight className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>

                  {/* Marchas D8 */}
                  <div className="p-2 bg-black/40 border border-nova-border/60 rounded flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] text-emerald-400 font-bold block">3. Marchas D8 Indicadas</span>
                      <div className="space-y-1 mt-1 font-sans text-[10px]">
                        {activeContext.instrumentosSugeridos.marchasD8Recomendadas.map(m => (
                          <div key={m.id} className="text-slate-300">
                            <span className="font-mono font-bold text-emerald-400">{m.nome}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pontos Chave da Malha dos 12 */}
                <div className="p-2.5 bg-black/30 border border-nova-border/40 rounded space-y-1.5">
                  <span className="text-[9.5px] font-mono text-pink-400 font-bold uppercase tracking-wider block">
                    Nós Prioritários na Malha dos 12 Pontos:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {activeContext.instrumentosSugeridos.pontosChaveMalha.map(p => (
                      <div key={p.numero} className="p-1.5 bg-black/40 border border-nova-border/50 rounded text-xs font-sans">
                        <span className="font-mono text-[10px] font-bold text-nova-cyan block">
                          Nó #{p.numero}: {p.nome}
                        </span>
                        <p className="text-[10px] text-slate-400 mt-0.5">{p.orientacao}</p>
                      </div>
                    ))}
                  </div>
                  {onSelectStep && (
                    <div className="pt-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onSelectStep(3)}
                        className="text-[10px] font-mono text-pink-400 hover:text-white flex items-center gap-1 underline cursor-pointer"
                      >
                        Preencher Malha dos 12 Pontos <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Roteiro sugerido de etapas */}
                <div className="p-2 bg-black/20 rounded border border-dashed border-nova-border/60">
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                    Trilha de Ação Sugerida no Sistema:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10.5px] text-slate-300 font-sans">
                    {activeContext.instrumentosSugeridos.etapasSugeridas.map((etapa, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <span className="text-nova-cyan font-mono text-[10px]">›</span>
                        <span>{etapa}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
