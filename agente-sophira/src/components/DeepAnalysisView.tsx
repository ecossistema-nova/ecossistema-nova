import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, RefreshCw, AlertTriangle, Compass, ShieldAlert, Zap, Network, ChevronDown, ChevronUp, BookOpen, Layers, X } from 'lucide-react';
import { PROTOCOLO_PATI_DATA, SCRIPT_OPERACIONAL_SOPHIRA_BETA } from '../data/novaTheoryData';
import { DynamicMetricCard, DynamicSectionView, ApiOperationalState } from './dynamic';

interface DeepAnalysisViewProps {
  onSendToChat: (promptText: string) => void;
}

export const DeepAnalysisView: React.FC<DeepAnalysisViewProps> = ({ onSendToChat }) => {
  const [inputText, setInputText] = useState('');
  const [analysisType, setAnalysisType] = useState<'pati' | 'nos_fronteiras' | 'expanda' | 'atrito' | 'gradiente' | 'mpw'>('pati');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [showPatiGuide, setShowPatiGuide] = useState(false);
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

  const handleCancelAnalysis = () => {
    userCanceledRef.current = true;
    abortControllerRef.current?.abort();
  };

  const handleRunAnalysis = async () => {
    if (!inputText.trim() || loading) return;

    setLoading(true);
    setApiState('loading');
    setResult(null);
    setErrorMessage(undefined);
    const startTime = performance.now();

    let prefixPrompt = 'Execute o Protocolo de Análise Topológica Informacional (PATI / N.O.V.A.) completo no seguinte material:';
    if (analysisType === 'pati') {
      prefixPrompt = `Execute uma ANÁLISE ESTRUTURAL COMPLETA através do PROTOCOLO PATI (Topologia Informacional N.O.V.A. — Etapas 0 a 12).
Estruture o campo mapeando:
1. Captura rigorosa (Dado vs Inferência vs Hipótese vs Lacuna/Indeterminação — sem preencher lacunas artificialmente);
2. Elementos e Identificação dos Nós (agentes, estados, recursos, restrições, fronteiras);
3. Relações Topológicas (conecta, contém, separa, bloqueia, permite, atrai, repele, transforma, depende);
4. Estados e Fronteiras (aberta, fechada, permeável, instável);
5. Trajetórias (Lançar → Habitar → Fechar, bifurcações, ciclos);
6. Transformação e dinâmica do mapa;
7. Aplicação das Três Lentes (Pedra de Prometheus, CMR: Δ Estrutural/Instrumental/Dissipativo, Três Corpos);
8. Regime D8 / Marcha λ (M1 a M8) e ciclo;
9. Invariantes estruturais;
10. Compressão Estrutural (menor representação que preserva a estrutura);
11. Reconstrução & Auditoria (Fidelidade, Perda, Distorção, Lacunas);
12. Fechamento Causal & Decisão (Continuar / Trocar / Encerrar) com grau de confiança.

Material a analisar:`;
    } else if (analysisType === 'nos_fronteiras') {
      prefixPrompt = `Execute uma ANÁLISE DE NÓS E FRONTEIRAS utilizando internamente os 12 Pontos de acoplamento reflexivo e as Habilidades Condicionadas na equação R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ′:
1. NÓS DO CAMPO ⇄ 6 FIXADORES (ancoram e estabilizam a trajetória):
   - R prévio (memória já existente)
   - M (massa causal / inércia histórica)
   - R em interação (reflexo direto do campo em operação)
   - R pós-² (resultado aprendido após elevação reflexiva)
   - R → E² (fechamento causal / consequência estabilizada)
   - ∇ estabilizado (gradiente que virou estrutura)
2. FRONTEIRAS & TRAJETÓRIAS ⇄ 6 PONTES (permitem transmutação / aprendizado):
   - λ inicial (abertura de trajetória)
   - P (projeção: tentativa, impulso)
   - ⇄ (acoplamento projeção ↔ reflexo)
   - Δ (variação bruta: ruído, instabilidade)
   - ² (elevação reflexiva automática / aprendizado implícito)
   - λ′ (leitura/seleção de regime: reconstrução explícita)
3. HABILIDADES CONDICIONADAS & RISCO DE COLAPSO:
   - Identifique os padrões estáveis de navegação entre esses pontos para manter custo controlado.
   - Avalie o risco de colapso por hiper-pontes (muitas pontes ativas sem fixadores suficientes) ou hiper-fixação (fixadores saturados sem amortecimento).

Material a analisar:`;
    } else if (analysisType === 'atrito') {
      prefixPrompt = 'Analise detalhadamente os pontos de atrito Δ (Estrutural, Instrumental e Dissipativo) no seguinte texto:';
    } else if (analysisType === 'gradiente') {
      prefixPrompt = 'Mapeie o gradiente de sentido (∇) e a coerência lógica do seguinte texto:';
    } else if (analysisType === 'mpw') {
      prefixPrompt = 'Aplique a Marcha M8 (Vácuo Categórico MPW) para desconstruir e sintetizar sem vieses o seguinte texto:';
    } else if (analysisType === 'expanda') {
      prefixPrompt = 'Expanda categoricamente o seguinte texto desdobrando seu campo causal:';
    }

    const fullPrompt = `${prefixPrompt}\n\n"""\n${inputText}\n"""`;
    userCanceledRef.current = false;
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 42000);

    try {
      const res = await fetch('/api/sophira/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: fullPrompt,
          marcha: analysisType === 'mpw' ? 'M8' : 'M2',
          regime: 'LDC-II',
          mode: analysisType === 'pati' ? 'pati' : analysisType === 'mpw' ? 'mpw' : 'standard',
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
        throw new Error(data?.error || `Não foi possível concluir a análise (código ${res.status}).`);
      }

      const reply = typeof data?.reply === 'string' ? data.reply.trim() : '';
      if (!reply) {
        setApiState('empty');
        setErrorMessage('A análise retornou sem conteúdo. Nenhuma conclusão foi gerada sobre dados vazios.');
        setResult(null);
      } else {
        setApiState('success');
        setResult(reply);
      }
    } catch (err: any) {
      console.error(err);
      if (err?.name === 'AbortError') {
        setApiState('timeout');
        setErrorMessage(
          userCanceledRef.current
            ? 'Análise cancelada por você antes da conclusão.'
            : 'A análise excedeu o tempo seguro de espera (42s) e foi interrompida sem inventar resultado.'
        );
      } else {
        setApiState('error');
        setErrorMessage(err?.message || 'Falha de comunicação ao processar a análise.');
      }
      setResult(null);
    } finally {
      clearTimeout(timeoutId);
      abortControllerRef.current = null;
      setLoading(false);
    }
  };

  const handleApplyExample = (text: string) => {
    setInputText(text);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 sm:space-y-5 py-1 sm:py-2 w-full font-sans">
      {/* Header */}
      <div className="rounded-2xl bg-slate-900/80 p-4 sm:p-5 border border-slate-800/80 shadow-md space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-mono font-black text-lg shrink-0">
              🔬
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-mono text-slate-100">Espaço de Análise Estrutural</h2>
              <p className="text-xs text-slate-400">
                Protocolo PATI (Topologia Informacional), desdobramento categórico e síntese rigorosa
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowPatiGuide(!showPatiGuide)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guia PATI (0–12)</span>
            {showPatiGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Collapsible PATI Architecture Guide */}
      {showPatiGuide && (
        <div className="rounded-2xl bg-slate-900/80 p-4 sm:p-6 border border-cyan-500/30 shadow-xl space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-cyan-900/60 pb-3">
            <div className="flex items-center gap-2 text-cyan-300 font-bold">
              <Network className="w-4 h-4 text-cyan-400" />
              <span>{PROTOCOLO_PATI_DATA.nome}</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              N.O.V.A. OFICIAL
            </span>
          </div>

          <p className="font-sans text-slate-300 text-xs leading-relaxed">
            {PROTOCOLO_PATI_DATA.principio}
          </p>

          <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/40 text-[11px] text-cyan-200 leading-relaxed font-sans">
            <strong>Regra de Integridade:</strong> {PROTOCOLO_PATI_DATA.regraIntegridade}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
            {PROTOCOLO_PATI_DATA.etapas.map((etapa) => (
              <div key={etapa.numero} className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 space-y-1">
                <div className="text-cyan-400 font-bold text-[11px]">{etapa.codigo}: {etapa.titulo}</div>
                <p className="text-[10px] font-sans text-slate-300 leading-normal">{etapa.foco}</p>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1 text-[11px] font-sans text-slate-300">
            <div className="font-mono font-bold text-amber-400">Script Operacional — Agente Sophira (SophiRa Beta):</div>
            <p>"{SCRIPT_OPERACIONAL_SOPHIRA_BETA.principio}"</p>
            <p className="text-slate-400 text-[10px] font-mono">
              Fluxo: {SCRIPT_OPERACIONAL_SOPHIRA_BETA.fluxo}
            </p>
          </div>
        </div>
      )}

      {/* Form Input Section */}
      <div className="rounded-2xl bg-slate-900/80 p-4 sm:p-5 border border-slate-800/80 space-y-4">
        {/* Type Selector */}
        <div className="space-y-2">
          <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Foco da Análise Estrutural</span>
            <span className="text-[10px] text-amber-400 font-normal normal-case">Selecione o protocolo desejado</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            <button
              type="button"
              onClick={() => setAnalysisType('pati')}
              className={`p-3 rounded-xl border text-xs font-mono font-semibold text-left transition-all cursor-pointer min-h-[50px] ${
                analysisType === 'pati'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold shadow-md shadow-cyan-500/10'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Network className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>PATI (0–12)</span>
              </div>
              <span className="text-[10px] opacity-80 block font-normal">Topologia & lacunas</span>
            </button>

            <button
              type="button"
              onClick={() => setAnalysisType('nos_fronteiras')}
              className={`p-3 rounded-xl border text-xs font-mono font-semibold text-left transition-all cursor-pointer min-h-[50px] ${
                analysisType === 'nos_fronteiras'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span>Nós & Fronteiras</span>
              </div>
              <span className="text-[10px] opacity-80 block font-normal">Síntese 12P + Habilidades</span>
            </button>

            <button
              type="button"
              onClick={() => setAnalysisType('expanda')}
              className={`p-3 rounded-xl border text-xs font-mono font-semibold text-left transition-all cursor-pointer min-h-[50px] ${
                analysisType === 'expanda'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>Expansão</span>
              </div>
              <span className="text-[10px] opacity-80 block font-normal">Campo causal total</span>
            </button>

            <button
              type="button"
              onClick={() => setAnalysisType('atrito')}
              className={`p-3 rounded-xl border text-xs font-mono font-semibold text-left transition-all cursor-pointer min-h-[50px] ${
                analysisType === 'atrito'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>Atrito (Δ)</span>
              </div>
              <span className="text-[10px] opacity-80 block font-normal">Travas e atritos</span>
            </button>

            <button
              type="button"
              onClick={() => setAnalysisType('gradiente')}
              className={`p-3 rounded-xl border text-xs font-mono font-semibold text-left transition-all cursor-pointer min-h-[50px] ${
                analysisType === 'gradiente'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>Gradiente (∇)</span>
              </div>
              <span className="text-[10px] opacity-80 block font-normal">Vetor de sentido</span>
            </button>

            <button
              type="button"
              onClick={() => setAnalysisType('mpw')}
              className={`p-3 rounded-xl border text-xs font-mono font-semibold text-left transition-all cursor-pointer min-h-[50px] ${
                analysisType === 'mpw'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Vácuo MPW</span>
              </div>
              <span className="text-[10px] opacity-80 block font-normal">Síntese extrema M8</span>
            </button>
          </div>
        </div>

        {/* Text Input */}
        <div className="space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <label className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider block">
              Cole a tese, projeto, conflito, narrativa, IA ou sistema técnico:
            </label>
            <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
              <span>Exemplos rápidos:</span>
              <button
                type="button"
                onClick={() => handleApplyExample("Tenho uma equipe técnica construindo um novo produto de IA com pressa de lançar, mas a diretoria quer segurança e governança rigorosa antes de qualquer lançamento, gerando um impasse operacional.")}
                className="text-cyan-400 hover:underline cursor-pointer"
              >
                Conflito
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => handleApplyExample("Sistema de software com microsserviços legados que necessitam ser migrados para arquitetura orientada a eventos sem interrupção de serviço aos clientes ativos.")}
                className="text-cyan-400 hover:underline cursor-pointer"
              >
                Arquitetura
              </button>
            </div>
          </div>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={5}
            placeholder={
              analysisType === 'pati'
                ? "Cole aqui qualquer situação, projeto, relato, conflito ou arquitetura para extrair a topologia relacional completa (Dado vs Inferência vs Hipótese vs Lacunas, Nós, Fronteiras, Lentes, D8/λ)..."
                : "Cole aqui seu texto, dúvida ou projeto para ser submetido à análise reflexiva..."
            }
            className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 text-xs sm:text-sm font-mono rounded-xl p-3.5 sm:p-4 border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors resize-y"
          />
        </div>

        {/* Action & Cancel Buttons */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleRunAnalysis}
              disabled={loading || !inputText.trim()}
              className={`flex-1 py-3.5 px-4 rounded-xl font-black font-mono text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-lg min-h-[44px] disabled:opacity-50 ${
                analysisType === 'pati'
                  ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20'
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
              }`}
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                  <span>
                    {analysisType === 'pati'
                      ? `Organizando Análise Topológica (PATI)... (${elapsedSeconds}s)`
                      : `Processando Análise Estrutural... (${elapsedSeconds}s)`}
                  </span>
                </>
              ) : (
                <>
                  {analysisType === 'pati' ? <Network className="w-4 h-4 shrink-0" /> : <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>
                    {analysisType === 'pati'
                      ? 'Executar Análise Topológica Estrutural (PATI 0–12)'
                      : 'Executar Análise Profunda'}
                  </span>
                </>
              )}
            </button>

            {loading && (
              <button
                type="button"
                onClick={handleCancelAnalysis}
                aria-label="Cancelar análise em andamento"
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
                ? `Espera estendida (${elapsedSeconds}s): análise complexa em andamento. Você pode aguardar ou clicar em Cancelar.`
                : `Processamento prolongado (${elapsedSeconds}s): organizando a resposta com segurança.`}
            </div>
          )}
        </div>
      </div>

      {/* Recovery Banner shown only on error / timeout / empty */}
      {(apiState === 'error' || apiState === 'timeout' || apiState === 'empty') && (
        <div className="rounded-xl bg-rose-950/35 border border-rose-500/40 p-4 flex flex-wrap items-center justify-between gap-3 text-xs font-sans text-rose-100">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMessage || 'Não foi possível concluir a análise neste momento.'}</span>
          </div>
          <button
            type="button"
            onClick={handleRunAnalysis}
            className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs cursor-pointer shrink-0"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Dynamic Results Presentation */}
      {result && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <DynamicMetricCard
              label="Protocolo Selecionado"
              value={analysisType === 'pati' ? 'PATI 0–12' : analysisType === 'nos_fronteiras' ? '12 Pontos' : analysisType === 'mpw' ? 'Vácuo M8' : 'Análise Causal'}
              subValue="Configuração de entrada selecionada"
              badge="CONFIG. UI"
              tone={analysisType === 'pati' ? 'cyan' : 'amber'}
            />
            <DynamicMetricCard
              label="Preset Inicial de Referência"
              value={analysisType === 'mpw' ? 'M8 / Vácuo' : 'M2 / Sustentação'}
              subValue="LDC-II (referência inicial — não é medição do caso)"
              badge="PRESET INICIAL"
              tone="amber"
            />
            <DynamicMetricCard
              label="Natureza & Soberania"
              value="Leitura Assistida"
              subValue="Referência operacional: decisão humana (λ > 0)"
              badge="REFERÊNCIA"
              tone="emerald"
            />
          </div>

          <DynamicSectionView
            rawText={result}
            title={analysisType === 'pati' ? 'Protocolo PATI (Topologia Informacional 0–12)' : 'Resultado da Análise Causal'}
            accentColor={analysisType === 'pati' ? 'cyan' : 'amber'}
            defaultMode="modular"
            onSendToChat={onSendToChat}
          />
        </div>
      )}
    </div>
  );
};

