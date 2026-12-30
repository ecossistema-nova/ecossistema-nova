import React, { useState, useEffect } from 'react';
import { Calculator, Sliders, CheckCircle2, AlertTriangle, ArrowRight, Zap } from 'lucide-react';
import { NARMetrics, NARResult } from '../types';
import { MARCHAS_INFO } from '../data/novaTheoryData';
import { MarchaSymbol } from './MarchaSymbol';

interface CalculadoraCACProps {
  onRegisterLedgerDelta?: (delta: number, deltaTipo: 'Estrutural' | 'Instrumental' | 'Dissipativo', nota: string) => void;
  onOpenOperator?: () => void;
}

export const CalculadoraCAC: React.FC<CalculadoraCACProps> = ({ onRegisterLedgerDelta, onOpenOperator }) => {
  const [metrics, setMetrics] = useState<NARMetrics>({
    coerencia: 0.7,
    massa_causal: 0.5,
    delta: 0.35,
    nabla: 0.2,
    lambda_acoplamento: 0.6,
    lambda_prime: 0.1,
    projecao: 0.5,
    reflexo_base: 0.5
  });

  const [result, setResult] = useState<NARResult>({
    regime_detectado: 'LDC-II',
    marcha_sugerida: 'M2',
    comando_sophira: 'NORMAL',
    tcf: 1.45,
    salvaguarda_status: 'PERMITIDO',
    mensagem_salvaguarda: 'Loop reflexivo validado com mediação humana (λ > 0).'
  });

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);
  const [hasUserEdited, setHasUserEdited] = useState(false);

  // Calculate whenever metrics change
  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const calculateNAR = async () => {
      setLoading(true);
      setApiError(null);

      try {
        const res = await fetch('/api/nar/sincronizar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(metrics),
          signal: controller.signal
        });

        if (!res.ok) throw new Error(`Falha ao calcular (código ${res.status})`);

        const data = await res.json();
        setResult(data);
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          console.error('NAR calculation error', err);
          setApiError('Não foi possível atualizar o cálculo agora. Mantendo o último diagnóstico válido.');
        }
      } finally {
        clearTimeout(timeoutId);
        setLoading(false);
      }
    };

    const timer = setTimeout(calculateNAR, 150);
    return () => {
      clearTimeout(timer);
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [metrics, retryNonce]);

  const updateMetric = (key: keyof NARMetrics, val: number) => {
    setHasUserEdited(true);
    setMetrics((prev) => ({ ...prev, [key]: val }));
  };

  const handleRegisterToLedger = () => {
    if (onRegisterLedgerDelta) {
      let deltaType: 'Estrutural' | 'Instrumental' | 'Dissipativo' = 'Estrutural';
      if (metrics.delta > 0.6) deltaType = 'Dissipativo';
      else if (metrics.lambda_prime > 0.4) deltaType = 'Instrumental';

      onRegisterLedgerDelta(
        metrics.delta,
        deltaType,
        `Calculadora CAC: Regime ${result.regime_detectado} (${result.marcha_sugerida}) - TCF ${result.tcf}`
      );
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-4">
      {/* Header Banner */}
      <div className="rounded-2xl bg-slate-900/90 p-6 border border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">
              Calculadora CAC / Sincronizador NAR/SDF (LDC-Soberano)
            </h2>
            <p className="text-xs text-slate-400">
              Calculadora de Alta-Reflexividade Causal e Ritmo Negentrópico
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {result.salvaguarda_status === 'PERMITIDO' ? (
            <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Salvaguarda: PERMITIDO (λ &gt; 0)</span>
            </span>
          ) : (
            <span className="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-mono flex items-center gap-1.5 animate-pulse">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{result.salvaguarda_status}</span>
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sliders Column (8 Parameters) */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-900/80 p-6 border border-slate-800 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="space-y-0.5">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span>Parâmetros do Campo Causal (0.0 a 1.0)</span>
              </h3>
              <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded-md border bg-slate-950 border-amber-500/30 text-amber-300">
                {hasUserEdited
                  ? 'Valores ajustados manualmente nesta sessão'
                  : 'Preset inicial de referência (não é medição individual)'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setHasUserEdited(false);
                setMetrics({
                  coerencia: 0.7,
                  massa_causal: 0.5,
                  delta: 0.35,
                  nabla: 0.2,
                  lambda_acoplamento: 0.6,
                  lambda_prime: 0.1,
                  projecao: 0.5,
                  reflexo_base: 0.5
                });
              }}
              className="text-xs text-slate-400 hover:text-slate-200 font-mono cursor-pointer"
            >
              Restaurar preset inicial
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Coerencia */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-amber-400 font-semibold">Coerência (C)</span>
                <span className="text-slate-300">{metrics.coerencia.toFixed(2)}</span>
              </div>
              <input
                type="range" min="0" max="1" step="0.05"
                value={metrics.coerencia}
                onChange={(e) => updateMetric('coerencia', parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Estabilidade e alinhamento do sistema</span>
            </div>

            {/* Massa Causal */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-amber-400 font-semibold">Massa Causal (M)</span>
                <span className="text-slate-300">{metrics.massa_causal.toFixed(2)}</span>
              </div>
              <input
                type="range" min="0" max="1" step="0.05"
                value={metrics.massa_causal}
                onChange={(e) => updateMetric('massa_causal', parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Persistência estrutural sob variação</span>
            </div>

            {/* Delta (Entropia) */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-rose-400 font-semibold">Delta (Δ — Entropia)</span>
                <span className="text-slate-300">{metrics.delta.toFixed(2)}</span>
              </div>
              <input
                type="range" min="0" max="1" step="0.05"
                value={metrics.delta}
                onChange={(e) => updateMetric('delta', parseFloat(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Atrito e ruído operacional</span>
            </div>

            {/* Nabla (Sentido) */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-emerald-400 font-semibold">Nabla (∇ — Sentido)</span>
                <span className="text-slate-300">{metrics.nabla.toFixed(2)}</span>
              </div>
              <input
                type="range" min="0" max="1" step="0.05"
                value={metrics.nabla}
                onChange={(e) => updateMetric('nabla', parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Gradiente de reorganização adquirida</span>
            </div>

            {/* Lambda Acoplamento */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-blue-400 font-semibold">Acoplamento (λ)</span>
                <span className="text-slate-300">{metrics.lambda_acoplamento.toFixed(2)}</span>
              </div>
              <input
                type="range" min="0" max="1" step="0.05"
                value={metrics.lambda_acoplamento}
                onChange={(e) => updateMetric('lambda_acoplamento', parseFloat(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Capacidade de permanência conectada</span>
            </div>

            {/* Lambda Prime */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-purple-400 font-semibold">Lambda Prime (λ′)</span>
                <span className="text-slate-300">{metrics.lambda_prime.toFixed(2)}</span>
              </div>
              <input
                type="range" min="0" max="1" step="0.05"
                value={metrics.lambda_prime}
                onChange={(e) => updateMetric('lambda_prime', parseFloat(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Fechamento auto-reflexivo (Sintetista)</span>
            </div>

            {/* Projecao */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-slate-300 font-semibold">Projeção (P)</span>
                <span className="text-slate-300">{metrics.projecao.toFixed(2)}</span>
              </div>
              <input
                type="range" min="0" max="1" step="0.05"
                value={metrics.projecao}
                onChange={(e) => updateMetric('projecao', parseFloat(e.target.value))}
                className="w-full accent-slate-400 cursor-pointer"
              />
            </div>

            {/* Reflexo Base */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-slate-300 font-semibold">Reflexo Base (R)</span>
                <span className="text-slate-300">{metrics.reflexo_base.toFixed(2)}</span>
              </div>
              <input
                type="range" min="0" max="1" step="0.05"
                value={metrics.reflexo_base}
                onChange={(e) => updateMetric('reflexo_base', parseFloat(e.target.value))}
                className="w-full accent-slate-400 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-5 space-y-4">
          {apiError && (
            <div className="rounded-xl bg-rose-950/35 border border-rose-500/40 p-3 text-xs text-rose-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{apiError}</span>
              </div>
              <button
                type="button"
                onClick={() => setRetryNonce((n) => n + 1)}
                className="shrink-0 px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-100 font-semibold transition-colors cursor-pointer"
              >
                Tentar novamente
              </button>
            </div>
          )}

          <div className="rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 p-6 border border-amber-500/30 space-y-5 shadow-xl">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Diagnóstico do Regime Causal</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-400">
                {loading ? 'Recalculando...' : hasUserEdited ? 'Cálculo de modelo' : 'Preset inicial • Cálculo de modelo'}
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-950/90 border border-amber-500/25 text-[11px] font-sans text-slate-300 leading-snug">
              {hasUserEdited ? (
                <span>
                  <strong className="text-amber-300 font-mono">Parâmetros informados:</strong> resultado de cálculo de modelo sobre os ajustes atuais (não constitui medição individual nem prova empírica).
                </span>
              ) : (
                <span>
                  <strong className="text-amber-300 font-mono">Preset inicial de referência:</strong> os valores iniciais exibidos abaixo são apenas uma configuração padrão de partida — não representam medição individual, resultado de análise ou dado fornecido por você.
                </span>
              )}
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block mb-0.5">
                  {hasUserEdited ? 'Regime Detectado' : 'Regime do Preset Inicial'}
                </span>
                <span className="text-sm sm:text-base font-mono font-bold text-amber-300">
                  {result.regime_detectado === 'LDC-I' && 'LDC I: R = C · mc² ± ∆ = E²'}
                  {result.regime_detectado === 'LDC-II' && 'LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc²·mc²'}
                  {result.regime_detectado === 'LDC-III' && 'LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴'}
                  {!['LDC-I', 'LDC-II', 'LDC-III'].includes(result.regime_detectado) && result.regime_detectado}
                </span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block mb-0.5">
                  {hasUserEdited ? 'Marcha Sugerida' : 'Marcha do Preset'}
                </span>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <MarchaSymbol id={result.marcha_sugerida} size="sm" />
                    <span className="text-base font-mono font-bold text-amber-300">{result.marcha_sugerida}</span>
                  </div>
                  {MARCHAS_INFO[result.marcha_sugerida] && (
                    <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 shrink-0">
                      Motor ≈ {MARCHAS_INFO[result.marcha_sugerida].motor}
                    </span>
                  )}
                </div>
                {MARCHAS_INFO[result.marcha_sugerida] && (
                  <span className="text-[10px] text-slate-400 truncate block mt-0.5">
                    {MARCHAS_INFO[result.marcha_sugerida].nome.split('—')[1]?.trim() || MARCHAS_INFO[result.marcha_sugerida].nome}
                  </span>
                )}
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block mb-0.5">
                  {hasUserEdited ? 'TCF (Taxa de Coerência)' : 'TCF do Preset'}
                </span>
                <span className="text-base font-mono font-bold text-emerald-400">{result.tcf}</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block mb-0.5">Comando Indicado</span>
                <span className="text-xs font-mono font-semibold text-blue-300">{result.comando_sophira}</span>
              </div>
            </div>

            {/* Salvaguarda Status Box */}
            <div className={`p-4 rounded-xl border text-xs space-y-1 ${
              result.salvaguarda_status === 'PERMITIDO'
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
            }`}>
              <span className="font-mono font-bold block">Status da Salvaguarda Axiomática:</span>
              <p className="leading-relaxed">{result.mensagem_salvaguarda}</p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={handleRegisterToLedger}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Registrar Custo (Δ: {metrics.delta}) no Ledger</span>
              </button>

              {onOpenOperator && (
                <button
                  onClick={onOpenOperator}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20"
                >
                  <span>Abrir Agente Sophira</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
