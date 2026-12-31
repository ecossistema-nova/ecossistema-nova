import React from "react";
import {
  Activity,
  AlertTriangle,
  Bot,
  Compass,
  Cpu,
  RefreshCw,
  Sliders,
  Trash2,
  X,
} from "lucide-react";
import { NovaAnalysisResponse } from "../types";
import { MarchaSymbol } from "./MarchaSymbol";

export type AnalysisOrigin = "initial-demo" | "sophira-live" | "local-fallback";
export type ChatOrigin = "initial" | "sophira-live" | "composite-degraded" | "local-fallback" | "client-contingency";
export type PanelDataOriginKind = "initial-default" | "preset" | "saved-session" | "operator";

export interface PainelVivoMetrics {
  atritoMedio: number;
  coerenciaEstrutural: number;
  eficienciaEnergetica: number;
  aceleracaoCausal: number;
  sintoniaFase: number;
  pCarga: number;
}

export interface PainelVivoProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
  hiddenByOverlay?: boolean;
  hideOnMobileDuringTour?: boolean;
  /** Contexto transversal atual (nunca alterado pelo painel) */
  locationLabel: string;
  locationDetail?: string;
  /** Origem explícita dos valores exibidos nos indicadores (preset/referência vs operador) */
  dataOrigin?: {
    kind: PanelDataOriginKind;
    label: string;
  };
  /** Origem do simulador de chassi */
  simulatorIsPreset?: boolean;
  /** Indicadores determinísticos locais (Módulos 1–5) */
  metrics: PainelVivoMetrics;
  scoreEquilibrio: number;
  systemStatusLabel: string;
  currentMarcha: {
    id: string;
    name: string;
    motorNormalized: string;
  };
  simHabilidade?: "c1" | "c2" | "c3" | "c4";
  simRiskPercent?: number;
  simCoerenciaChassi?: number;
  modoLambdaLivre: boolean;
  /** Estado da Análise (/api/analyze) */
  analysisResult: NovaAnalysisResponse | null;
  analysisOrigin: AnalysisOrigin;
  analysisIsDemo?: boolean;
  isAnalysisLoading: boolean;
  analysisElapsedSec?: number;
  analysisError: string | null;
  /** Estado da Sophira Integrada (/api/sophira-chat) */
  chatMessageCount: number;
  lastChatOrigin: ChatOrigin;
  isChatLoading: boolean;
  chatElapsedSec?: number;
  chatError: string | null;
  /** Ações para abrir os instrumentos existentes sem perder o contexto */
  onOpenTelemetry: (subTab?: "sintese" | "graficos" | "auditoria") => void;
  onOpenAnalysis: () => void;
  onRunAnalysis: () => void;
  onCancelAnalysis?: () => void;
  onClearAnalysis: () => void;
  onOpenSophira: (subTab?: "chat" | "modules" | "creator" | "atlas" | "interop") => void;
  onCancelChat?: () => void;
  onRetryLastChat?: () => void;
}

export const PainelVivo: React.FC<PainelVivoProps> = ({
  isOpen,
  onToggleOpen,
  onClose,
  hiddenByOverlay = false,
  hideOnMobileDuringTour = false,
  locationLabel,
  locationDetail,
  dataOrigin = { kind: "initial-default", label: "Preset Inicial · Referência" },
  simulatorIsPreset = true,
  metrics,
  scoreEquilibrio,
  systemStatusLabel,
  currentMarcha,
  simHabilidade,
  simRiskPercent,
  simCoerenciaChassi,
  modoLambdaLivre,
  analysisResult,
  analysisOrigin,
  analysisIsDemo = false,
  isAnalysisLoading,
  analysisElapsedSec = 0,
  analysisError,
  chatMessageCount,
  lastChatOrigin,
  isChatLoading,
  chatElapsedSec = 0,
  chatError,
  onOpenTelemetry,
  onOpenAnalysis,
  onRunAnalysis,
  onCancelAnalysis,
  onClearAnalysis,
  onOpenSophira,
  onCancelChat,
  onRetryLastChat,
}) => {
  if (hiddenByOverlay || !isOpen) return null;

  const isPresetOrDefault = dataOrigin.kind === "initial-default" || dataOrigin.kind === "preset";

  const analysisProvenance = isAnalysisLoading
    ? { glyph: "◌", label: `Consultando /api/analyze (${analysisElapsedSec}s)`, tone: "text-amber-300" }
    : !analysisResult
      ? { glyph: "○", label: "Sem análise carregada", tone: "text-slate-400" }
      : analysisIsDemo
        ? analysisOrigin === "sophira-live"
          ? { glyph: "▲", label: "Demonstração (IA sobre exemplo — não são seus dados)", tone: "text-amber-300" }
          : analysisOrigin === "local-fallback"
            ? { glyph: "▲", label: "Demonstração (Local sobre exemplo — não são seus dados)", tone: "text-amber-300" }
            : { glyph: "▲", label: "Demonstração (dados de exemplo — não são seus)", tone: "text-amber-300" }
        : analysisOrigin === "sophira-live"
          ? { glyph: "●", label: "Sophira integrada (IA)", tone: "text-emerald-400" }
          : analysisOrigin === "local-fallback"
            ? { glyph: "▲", label: "Modo Local / Degradado (Sem IA)", tone: "text-amber-300" }
            : { glyph: "○", label: "Preset Inicial Ilustrativo (Sem IA)", tone: "text-nova-cyan" };

  const chatProvenance = isChatLoading
    ? { glyph: "◌", label: `Sophira integrada processando (${chatElapsedSec}s)...`, tone: "text-amber-300" }
    : lastChatOrigin === "sophira-live"
      ? { glyph: "●", label: "Última resposta: Sophira integrada (IA)", tone: "text-emerald-400" }
      : lastChatOrigin === "composite-degraded"
        ? { glyph: "▲", label: "Consulta Composta Parcial (sincronização externa SDF indisponível)", tone: "text-amber-300" }
        : lastChatOrigin === "local-fallback"
          ? { glyph: "▲", label: "Modo Local / Degradado (Servidor sem IA)", tone: "text-amber-300" }
          : lastChatOrigin === "client-contingency"
            ? { glyph: "▲", label: "Modo Local / Degradado (Sem conexão)", tone: "text-amber-300" }
            : { glyph: "○", label: "Canal integrado pronto (saudação local)", tone: "text-slate-300" };

  return (
    <div
      id="painel-vivo-dock"
      className={`fixed top-16 right-4 sm:right-6 z-40 flex flex-col items-end gap-2 ${
        hideOnMobileDuringTour ? "max-sm:hidden" : ""
      }`}
    >
      <div
        className="fixed inset-0 z-30 bg-black/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <section
        id="painel-vivo-panel"
        role="dialog"
        aria-label="Painel Vivo — Indicadores Calculados, Análise e Sophira integrada"
        className="relative z-40 w-[min(92vw,420px)] max-h-[min(82vh,640px)] overflow-y-auto bg-[#0b1120] border border-slate-700/90 rounded-xl shadow-[0_18px_50px_rgba(0,0,0,0.85)] text-left font-sans text-slate-200 divide-y divide-white/10"
      >
            {/* Cabeçalho */}
            <header className="p-3.5 flex items-start justify-between gap-3 bg-slate-950/80">
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-nova-cyan shrink-0" />
                  <h2 className="font-display font-bold text-sm text-white tracking-wide">
                    PAINEL VIVO
                  </h2>
                </div>
                <p className="text-[11px] font-mono text-nova-cyan">
                  Indicadores Locais · Análise · Sophira
                </p>
                <div className="text-[10.5px] font-mono text-slate-400 truncate">
                  <span>{locationLabel}</span>
                  {locationDetail ? (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="text-slate-300">{locationDetail}</span>
                    </>
                  ) : null}
                </div>
              </div>

              <button
                id="painel-vivo-close"
                type="button"
                onClick={onClose}
                aria-label="Fechar Painel Vivo"
                className="min-h-[36px] min-w-[36px] p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            {/* Canal 1 — Indicadores Calculados dos Módulos 1–5 (Determinísticos) */}
            <div className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                  1. Indicadores dos Módulos 1–5
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  Cálculo no navegador · Sem IA
                </span>
              </div>

              <div
                className={`px-2.5 py-2 rounded-lg border text-[10.5px] font-mono flex flex-col gap-0.5 ${
                  isPresetOrDefault
                    ? "bg-amber-500/18 border-amber-400/60 text-amber-100"
                    : dataOrigin.kind === "saved-session"
                      ? "bg-nova-cyan/10 border-nova-cyan/35 text-nova-cyan"
                      : "bg-emerald-500/10 border-emerald-500/35 text-emerald-300"
                }`}
              >
                <span className="font-bold uppercase tracking-wide flex items-center gap-1.5">
                  {isPresetOrDefault && <AlertTriangle className="w-3.5 h-3.5 text-amber-300 shrink-0" />}
                  <span>
                    {isPresetOrDefault
                      ? "EXEMPLO / PRESET INICIAL — NÃO É MEDIÇÃO INDIVIDUAL"
                      : dataOrigin.kind === "saved-session"
                        ? "SESSÃO LOCAL RESTAURADA"
                        : "VALORES DO OPERADOR (λ > 0)"}
                  </span>
                </span>
                <span className="text-[10px] opacity-90 truncate" title={dataOrigin.label}>
                  Origem: {dataOrigin.label}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 py-1.5 px-2.5 rounded-lg bg-black/40 border border-white/10">
                <div className="flex items-center gap-2 min-w-0">
                  <MarchaSymbol id={currentMarcha.id} size="xs" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-slate-400">
                      Marcha configurada (Slider):
                    </div>
                    <div className="text-xs font-mono font-bold text-white tabular-nums truncate">
                      {currentMarcha.id} · {currentMarcha.name}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400 tabular-nums">
                      Motor {currentMarcha.motorNormalized} (distinto de λ/λ′)
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10px] font-mono text-slate-400">
                    Equilíbrio PATI
                  </div>
                  <div className="text-sm font-mono font-bold text-nova-cyan tabular-nums">
                    {scoreEquilibrio}%
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">
                    {systemStatusLabel}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-1.5 text-center font-mono tabular-nums">
                <div className="p-1.5 rounded bg-black/35 border border-white/5" title="Média das 6 esferas do Radar Δ (Módulo 1)">
                  <span className="text-[9.5px] text-slate-400 block">Δ Radar</span>
                  <span className="text-xs font-bold text-white">{metrics.atritoMedio}%</span>
                </div>
                <div className="p-1.5 rounded bg-black/35 border border-white/5" title="Coerência Estrutural (Sala Circular + Ruídos/Inconsistências)">
                  <span className="text-[9.5px] text-slate-400 block">C Módulos</span>
                  <span className="text-xs font-bold text-nova-cyan">{metrics.coerenciaEstrutural}%</span>
                </div>
                <div className="p-1.5 rounded bg-black/35 border border-white/5" title="Auditoria de Carga (PAC) calculada dos Módulos 1–5">
                  <span className="text-[9.5px] text-slate-400 block">PAC</span>
                  <span className="text-xs font-bold text-white">{metrics.pCarga}</span>
                </div>
                <div className="p-1.5 rounded bg-black/35 border border-white/5" title="Simulador de Chassi (C¹–C⁴): menor risco = menor sobrecarga">
                  <span className="text-[9.5px] text-slate-400 block">
                    {simulatorIsPreset ? "Risco (Preset)" : "Risco Chassi"}
                  </span>
                  <span className="text-xs font-bold text-emerald-300">
                    {simHabilidade ? `${simHabilidade.toUpperCase()}${simRiskPercent !== undefined ? ` · ${simRiskPercent}%` : ""}` : "—"}
                    {modoLambdaLivre ? " · λL" : ""}
                  </span>
                </div>
              </div>

              <p className="text-[10px] font-sans text-slate-400 leading-snug">
                <strong className="text-slate-300">Nota de leitura:</strong>{" "}
                <em>Equilíbrio PATI ({scoreEquilibrio}%)</em> lê os Módulos 1–5 (maior = mais equilibrado);{" "}
                <em>Risco Chassi ({simRiskPercent !== undefined ? `${simRiskPercent}%` : "Simulador"}{simulatorIsPreset ? " · preset de referência" : ""})</em> e{" "}
                <em>C Chassi ({simCoerenciaChassi !== undefined ? simCoerenciaChassi.toFixed(2) : "—"})</em> leem o Simulador {simHabilidade?.toUpperCase() ?? "C¹–C⁴"}.
              </p>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTelemetry("sintese");
                  }}
                  className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Activity className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                  <span>Abrir Indicadores</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTelemetry("graficos");
                  }}
                  className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono font-semibold text-slate-200 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Sliders className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  <span>Matriz 5×5</span>
                </button>
              </div>
            </div>

            {/* Canal 2 — Análise Estrutural (/api/analyze) */}
            <div className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                  2. Análise Estrutural
                </span>
                <span className={`text-[10px] font-mono font-semibold ${analysisProvenance.tone}`}>
                  {analysisProvenance.glyph} {analysisProvenance.label}
                </span>
              </div>

              {isAnalysisLoading ? (
                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0 text-amber-300" />
                      <span className="truncate">
                        {analysisElapsedSec >= 15
                          ? `Aguardando modelo remoto (${analysisElapsedSec}s · limite 48s)...`
                          : `Executando /api/analyze (${analysisElapsedSec}s)...`}
                      </span>
                    </div>
                    {onCancelAnalysis && (
                      <button
                        type="button"
                        onClick={onCancelAnalysis}
                        className="px-2 py-0.5 rounded bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-200 text-[10px] font-mono font-bold uppercase cursor-pointer shrink-0"
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                </div>
              ) : analysisResult ? (
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[10.5px] font-mono text-slate-400">
                    <span>
                      Marcha recomendada:{" "}
                      <strong className="text-white">
                        {analysisResult.orientacaoMarcha?.marchaSugerida || "—"}
                      </strong>
                      <span className="text-slate-500 ml-1">
                        (vs {currentMarcha.id} configurada)
                      </span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Maior Δ:{" "}
                      <strong className="text-white capitalize">
                        {analysisResult.maiorAtritoArea || "—"}
                      </strong>
                    </span>
                  </div>
                  {analysisResult.compressao?.axioma && (
                    <p className="text-[11px] text-slate-300 leading-snug line-clamp-2">
                      “{analysisResult.compressao.axioma}”
                    </p>
                  )}
                  {analysisOrigin === "initial-demo" && (
                    <p className="text-[10px] font-mono text-nova-cyan/90">
                      Estado inicial ilustrativo (sugere recuo {currentMarcha.id} → {analysisResult.orientacaoMarcha?.marchaSugerida || "M1"}). Clique em “Executar Análise” para recalcular.
                    </p>
                  )}
                  {analysisOrigin === "local-fallback" && (
                    <p className="text-[10px] font-mono text-amber-300/95">
                      Resposta em Modo Local / Degradado (contingência determinística sem IA). Não equivale à consulta remota completa.
                    </p>
                  )}
                  {analysisError && (
                    <div className="pt-1 text-[10.5px] text-amber-200 flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                      <span>{analysisError}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-2.5 rounded-lg bg-black/40 border border-dashed border-slate-700 text-[11px] text-slate-400 space-y-1">
                  <p>Nenhuma análise estrutural ativa no momento.</p>
                  {analysisError && (
                    <p className="text-rose-300 flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{analysisError}</span>
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                <button
                  id="floating-tool-telemetry"
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAnalysis();
                  }}
                  className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Cpu className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                  <span>Ver Relatório</span>
                </button>
                <button
                  id="painel-vivo-run-analysis"
                  type="button"
                  disabled={isAnalysisLoading}
                  onClick={() => {
                    onRunAnalysis();
                  }}
                  className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-nova-cyan/15 hover:bg-nova-cyan/25 border border-nova-cyan/50 text-[11px] font-mono font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-nova-cyan shrink-0 ${isAnalysisLoading ? "animate-spin" : ""}`} />
                  <span>
                    {isAnalysisLoading
                      ? `Calculando (${analysisElapsedSec}s)...`
                      : analysisOrigin === "local-fallback" || analysisError
                        ? "Tentar novamente"
                        : "Executar Análise"}
                  </span>
                </button>
                {analysisResult && !isAnalysisLoading && (
                  <button
                    id="painel-vivo-clear-analysis"
                    type="button"
                    onClick={onClearAnalysis}
                    title="Limpar leitura de análise para estado vazio"
                    aria-label="Limpar leitura de análise"
                    className="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-black/50 hover:bg-white/10 border border-slate-700 text-[11px] font-mono text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Canal 3 — Sophira Integrada na Interface (λ → 0) */}
            <div className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                  3. Sophira integrada
                </span>
                <span className="text-[10px] font-mono text-nova-purple font-semibold">
                  Nesta Interface · λ → 0
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                  <span className={chatProvenance.tone}>
                    {chatProvenance.glyph} {chatProvenance.label}
                  </span>
                  <span className="text-slate-400 tabular-nums">
                    {chatMessageCount} msg
                  </span>
                </div>
                {isChatLoading && (
                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
                    <span className="text-[10px] font-mono text-amber-200">
                      {chatElapsedSec >= 15
                        ? `Processamento estendido (${chatElapsedSec}s · limite 48s)`
                        : `Aguardando Sophira Integrada (${chatElapsedSec}s)`}
                    </span>
                    {onCancelChat && (
                      <button
                        type="button"
                        onClick={onCancelChat}
                        className="px-2 py-0.5 rounded bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-200 text-[10px] font-mono font-bold uppercase cursor-pointer shrink-0"
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                )}
                {chatError && (
                  <div className="text-[10.5px] text-amber-200 flex items-start gap-1.5 pt-0.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                    <span>{chatError}</span>
                  </div>
                )}
                {!isChatLoading &&
                  (lastChatOrigin === "local-fallback" ||
                    lastChatOrigin === "composite-degraded" ||
                    lastChatOrigin === "client-contingency") && (
                    <div className="pt-1 flex items-center justify-between gap-2 border-t border-amber-500/25">
                      <span className="text-[10px] font-mono text-amber-200/90">
                        Modo degradado ativo — consulta composta incompleta.
                      </span>
                      {onRetryLastChat && (
                        <button
                          type="button"
                          onClick={onRetryLastChat}
                          className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-100 text-[10px] font-mono font-bold cursor-pointer shrink-0 flex items-center gap-1"
                        >
                          <RefreshCw className="w-2.5 h-2.5" />
                          <span>Tentar novamente</span>
                        </button>
                      )}
                    </div>
                  )}
              </div>

              <p className="text-[10px] font-sans text-slate-400 leading-snug">
                O texto enviado no chat é processado por provedor de IA (Google Gemini API) para responder.
              </p>

              <div className="flex flex-wrap gap-1.5">
                <button
                  id="floating-tool-sophira"
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSophira("chat");
                  }}
                  className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-nova-purple/20 hover:bg-nova-purple/35 border border-nova-purple/50 text-[11px] font-mono font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Bot className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                  <span>Abrir Sophira integrada</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSophira("modules");
                  }}
                  className="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono font-semibold text-slate-200 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Compass className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                  <span>Módulos</span>
                </button>
              </div>
            </div>
      </section>
    </div>
  );
};
