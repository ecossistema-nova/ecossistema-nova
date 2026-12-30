import React, { useState, useRef, useEffect } from 'react';
import { FileText, RefreshCw, AlertTriangle, ExternalLink, X } from 'lucide-react';
import { DynamicMetricCard, DynamicSectionView, ApiOperationalState } from './dynamic';

interface FormGeneratorViewProps {
  onSendToChat: (promptText: string) => void;
}

export const FormGeneratorView: React.FC<FormGeneratorViewProps> = ({ onSendToChat }) => {
  const [projectName, setProjectName] = useState('');
  const [objective, setObjective] = useState('');
  const [knownFriction, setKnownFriction] = useState('');
  const [complexity, setComplexity] = useState<'Baixa' | 'Média' | 'Alta (MPW)'>('Média');

  const [loading, setLoading] = useState(false);
  const [formOutput, setFormOutput] = useState<string | null>(null);
  const [apiState, setApiState] = useState<ApiOperationalState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const userCanceledRef = useRef(false);

  useEffect(() => {
    if (!loading) {
      setElapsedSeconds(0);
      return;
    }
    setElapsedSeconds(0);
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleCancelForm = () => {
    userCanceledRef.current = true;
    abortControllerRef.current?.abort();
  };

  const handleGenerateForm = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if ((!projectName.trim() && !objective.trim()) || loading) return;

    setLoading(true);
    setApiState('loading');
    setFormOutput(null);
    setErrorMessage(undefined);
    userCanceledRef.current = false;

    const promptText = `gerar formulário com os seguintes parâmetros:
- Nome do Projeto/Ideia: ${projectName || 'Não especificado'}
- Objetivo Principal: ${objective || 'Não especificado'}
- Atrito Δ Conhecido: ${knownFriction || 'Nenhum atrito inicial relatado'}
- Nível de Complexidade: ${complexity}

Por favor, elabore o Perfil Operacional Reflexivo completo formatado em Markdown com seções claras.`;

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 42000);

    try {
      const res = await fetch('/api/sophira/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptText,
          marcha: complexity === 'Alta (MPW)' ? 'M8' : 'M2',
          regime: 'LDC-II',
          surface: 'integrated'
        }),
        signal: controller.signal
      });

      const rawText = await res.text();
      let data: any = null;
      try {
        data = rawText ? JSON.parse(rawText) : null;
      } catch {
        data = null;
      }

      if (!res.ok) {
        throw new Error(data?.error || `Não foi possível gerar o perfil (código ${res.status}).`);
      }

      const reply = typeof data?.reply === 'string' ? data.reply.trim() : '';
      if (!reply) {
        setApiState('empty');
        setErrorMessage('Nenhum perfil foi retornado. Nenhuma suposição foi criada sobre dados vazios.');
        setFormOutput(null);
      } else {
        setApiState('success');
        setFormOutput(reply);
      }
    } catch (err: any) {
      console.error(err);
      if (err?.name === 'AbortError') {
        setApiState('timeout');
        setErrorMessage(
          userCanceledRef.current
            ? 'Geração cancelada por você.'
            : 'Tempo seguro de resposta excedido (42s). Tente novamente.'
        );
      } else {
        setApiState('error');
        setErrorMessage(err?.message || 'Falha de comunicação ao gerar o perfil.');
      }
      setFormOutput(null);
    } finally {
      clearTimeout(timeoutId);
      abortControllerRef.current = null;
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 sm:space-y-5 py-1 sm:py-2 w-full font-sans">
      {/* Header */}
      <div className="rounded-2xl bg-slate-900/80 p-4 sm:p-5 border border-slate-800/80 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-mono font-black text-lg shrink-0">
            📋
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold font-mono text-slate-100">Gerador de Perfil Operacional</h2>
            <p className="text-xs text-slate-400">
              Crie o diagnóstico reflexivo completo para a gestão causal do seu projeto
            </p>
          </div>
        </div>

        <a
          href="https://forms.gle/vhhzLTRmc7g5uP938"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5 text-amber-400" />
          <span>Forms de Entrada N.O.V.A.</span>
          <ExternalLink className="w-3 h-3 text-amber-400/80" />
        </a>
      </div>

      {/* Form Input Container */}
      <form onSubmit={handleGenerateForm} className="rounded-2xl bg-slate-900/80 p-4 sm:p-5 border border-slate-800/80 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span>Nome do Projeto ou Ideia *</span>
              <span className="text-[10px] text-amber-400 font-normal normal-case">ex: Algoritmo / Sistema (?)</span>
            </label>
            <input
              type="text"
              required
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Ex: Sistema de Gestão Interna / Algoritmo Causal"
              className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 text-xs sm:text-sm font-mono rounded-xl px-4 py-3 border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span>Complexidade Estrutural</span>
              <span className="text-[10px] text-amber-300 font-normal normal-case">Preset inicial: Média</span>
            </label>
            <select
              value={complexity}
              onChange={(e) => setComplexity(e.target.value as any)}
              className="w-full bg-slate-900 text-slate-100 text-xs sm:text-sm font-mono rounded-xl px-4 py-3 border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
            >
              <option value="Baixa">Baixa (LDC I: R = C · mc² ± ∆ = E² — Estático / Inércia basal)</option>
              <option value="Média">Média (LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc²·mc² — Dinâmico)</option>
              <option value="Alta (MPW)">Alta (LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴ — Fechamento / Vácuo)</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Objetivo Principal</span>
            <span className="text-[10px] text-slate-400 font-normal normal-case">Qual o resultado almejado? (?)</span>
          </label>
          <input
            type="text"
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            placeholder="Ex: Eliminar redundâncias e acelerar a entrega do MVP em 30 dias"
            className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 text-xs sm:text-sm font-mono rounded-xl px-4 py-3 border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Atrito Δ Conhecido ou Gargalo</span>
            <span className="text-[10px] text-amber-400 font-normal normal-case">Estrutural, Instrumental ou Dissipativo? (?)</span>
          </label>
          <textarea
            value={knownFriction}
            onChange={(e) => setKnownFriction(e.target.value)}
            rows={3}
            placeholder="Descreva o gargalo atual, incerteza técnica ou dilema de decisão..."
            className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 text-xs sm:text-sm font-mono rounded-xl p-3.5 sm:p-4 border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors resize-y"
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={loading || (!projectName.trim() && !objective.trim())}
              className="flex-1 py-3.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-black font-mono text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-amber-500/20 min-h-[44px]"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                  <span>Elaborando Perfil Operacional... ({elapsedSeconds}s)</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Gerar Formulário Reflexivo</span>
                </>
              )}
            </button>

            {loading && (
              <button
                type="button"
                onClick={handleCancelForm}
                aria-label="Cancelar geração em andamento"
                className="px-4 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <X className="w-4 h-4" />
                <span>Cancelar</span>
              </button>
            )}
          </div>
          {loading && elapsedSeconds >= 7 && (
            <div role="status" aria-live="polite" className="text-[11px] font-sans text-amber-300/90 px-1">
              {elapsedSeconds >= 20
                ? `Espera estendida (${elapsedSeconds}s): gerando perfil operacional. Você pode aguardar ou clicar em Cancelar.`
                : `Processamento prolongado (${elapsedSeconds}s): preparando seu perfil com segurança.`}
            </div>
          )}
        </div>
      </form>

      {(apiState === 'error' || apiState === 'timeout' || apiState === 'empty') && (
        <div className="rounded-xl bg-rose-950/35 border border-rose-500/40 p-4 flex flex-wrap items-center justify-between gap-3 text-xs font-sans text-rose-100">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMessage || 'Não foi possível gerar o perfil neste momento.'}</span>
          </div>
          <button
            type="button"
            onClick={() => handleGenerateForm()}
            className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs cursor-pointer shrink-0"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Generated Form Result */}
      {formOutput && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <DynamicMetricCard
              label="Projeto Informado"
              value={projectName || 'Diagnóstico Causal'}
              badge="ENTRADA"
              tone="amber"
            />
            <DynamicMetricCard
              label="Complexidade (Preset)"
              value={complexity}
              subValue={`${complexity === 'Alta (MPW)' ? 'Marcha M8 (Vácuo)' : 'Marcha M2 (Sustentação)'} — preset de referência`}
              badge="PRESET INICIAL"
              tone={complexity === 'Alta (MPW)' ? 'rose' : 'emerald'}
            />
            <DynamicMetricCard
              label="Atrito Informado"
              value={knownFriction ? 'Δ Presente' : 'Não Declarado'}
              badge={knownFriction ? 'INFORMADO' : 'NÃO INFORMADO'}
              tone={knownFriction ? 'rose' : 'slate'}
            />
            <DynamicMetricCard
              label="Soberania"
              value="Decisão Humana"
              subValue="Referência operacional: λ > 0"
              badge="REFERÊNCIA"
              tone="cyan"
            />
          </div>

          <DynamicSectionView
            rawText={formOutput}
            title={`Perfil Operacional — ${projectName || 'Diagnóstico Causal'}`}
            accentColor="amber"
            defaultMode="modular"
            onSendToChat={(text) => onSendToChat(`Envio do Perfil Operacional Gerado:\n\n${text}`)}
          />
        </div>
      )}
    </div>
  );
};
