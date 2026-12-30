/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * DynamicApiResponseLayout — Arquitetura de Apresentação Dinâmica para APIs N.O.V.A.
 * 
 * Adapta dinamicamente a apresentação visual conforme:
 * - Quantidade e tipo de dados (quantitativos, textuais, relacionais, matrizes).
 * - Complexidade e completude da resposta (campos parciais, ausentes ou aninhados).
 * - Estados operacionais (loading, sucesso, erro, vazio, timeout, indisponibilidade).
 * - Responsividade (mobile 1-col, tablet 2-cols, desktop multi-grid adaptativo).
 * - Identidade visual N.O.V.A.: Fundo escuro tecnológico, contraste AA, e
 *   LARANJA (#f97316 / #ea580c) como elemento principal de destaque e ignição.
 */

import React, { useState, useMemo } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Download,
  Flame,
  Gauge,
  Layers,
  RefreshCw,
  ShieldAlert,
  Zap
} from "lucide-react";
import { NovaAnalysisResponse } from "../types.ts";
import { MarchaSymbol, normalizeMarchaId } from "./MarchaSymbol";

export type ApiOperationalStatus =
  | "idle"
  | "loading"
  | "success"
  | "empty"
  | "error"
  | "timeout"
  | "partial"
  | "unavailable";

export type ApiViewMode = "executive" | "detailed" | "raw";

export interface ApiErrorDetails {
  message: string;
  code?: number | string;
  details?: string;
  endpoint?: string;
  timestamp?: string;
}

export interface DynamicApiResponseLayoutProps {
  /** Dados brutos retornados pela API (qualquer formato) */
  data: any;
  /** Estado operacional da integração */
  status: ApiOperationalStatus;
  /** Informações de erro quando aplicável */
  error?: ApiErrorDetails | string | null;
  /** Título do painel ou contexto da requisição */
  title?: string;
  /** Subtítulo ou descrição contextual */
  subtitle?: string;
  /** Endpoint de origem da chamada (ex: /api/analyze) */
  endpoint?: string;
  /** Modo de execução do endpoint para transparência operacional */
  executionMode?: "ai" | "deterministic" | "demonstration";
  /** Origem textual opcional (ex: exemplo inicial, execução Sophira ou fallback local) */
  originBadge?: { label: string; tone?: "cyan" | "amber" | "emerald" };
  /** Tempo de resposta em ms */
  executionTimeMs?: number;
  /** Segundos decorridos durante carregamento */
  elapsedSeconds?: number;
  /** Motivo técnico quando em modo local/degradado */
  degradedReason?: string;
  /** Modo inicial de visualização */
  defaultMode?: ApiViewMode;
  /** Ação de recarregar / tentar novamente */
  onRetry?: () => void;
  /** Cancelar requisição em andamento */
  onCancel?: () => void;
  /** Ação para disparar cálculo quando vazio */
  onTrigger?: () => void;
  /** Ações customizadas no cabeçalho */
  customActions?: React.ReactNode;
  /** Se deve ser compacto (embutido em modais estreitos) */
  compact?: boolean;
}

export const DynamicApiResponseLayout: React.FC<DynamicApiResponseLayoutProps> = ({
  data,
  status,
  error,
  title = "Relatório de Inteligência da API",
  endpoint,
  executionMode,
  originBadge,
  executionTimeMs,
  elapsedSeconds = 0,
  degradedReason,
  defaultMode = "executive",
  onRetry,
  onCancel,
  onTrigger,
  customActions
}) => {
  const [viewMode, setViewMode] = useState<ApiViewMode>(defaultMode);
  const [copiedRaw, setCopiedRaw] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    ahd: true,
    compressao: true,
    atrito: true,
    metrics: true,
    drenagem: false,
    malha: false,
    generic: true
  });

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // 1. ANÁLISE DINÂMICA DA ESTRUTURA DOS DADOS
  const detectedShape = useMemo(() => {
    if (!data || typeof data !== "object") {
      return {
        isNovaAnalysis: false,
        isMarchaResult: false,
        isChassisRisk: false,
        isLdcEval: false,
        isMeshSummary: false,
        isGenericArray: Array.isArray(data),
        isGenericObject: typeof data === "object" && data !== null,
        isEmpty: !data || (typeof data === "object" && Object.keys(data).length === 0)
      };
    }

    const hasAhd = "ahd" in data && typeof data.ahd === "object";
    const hasMarcha = "orientacaoMarcha" in data || ("marcha" in data && "lambdaInput" in data);
    const hasChassisRisk = "pCargaPAC" in data || "incurredThermalCost" in data || "riskLevel" in data;
    const hasLdc = "ldc1" in data && "ldc2" in data;
    const hasMesh = "fixadores" in data && "pontes" in data;
    const hasPatiScreen = "screenedInvariants" in data && "filteredNoise" in data;

    return {
      isNovaAnalysis: hasAhd && "compressao" in data,
      isMarchaResult: !hasAhd && hasMarcha,
      isChassisRisk: hasChassisRisk,
      isLdcEval: hasLdc,
      isMeshSummary: hasMesh,
      isPatiScreen: hasPatiScreen,
      isGenericArray: Array.isArray(data),
      isGenericObject: true,
      isEmpty: Object.keys(data).length === 0
    };
  }, [data]);

  const resolvedExecutionMode =
    data?.executionMode === "demonstration" || data?.isDemonstration === true
      ? "demonstration"
      : executionMode;

  // Detecção de completude dos dados (dados parciais)
  const isPartial = useMemo(() => {
    if (status === "partial") return true;
    if (detectedShape.isNovaAnalysis) {
      const d = data as NovaAnalysisResponse;
      return !d.ahd?.assume || !d.orientacaoMarcha?.marchaSugerida || !d.compressao?.regraOperacional;
    }
    return false;
  }, [data, detectedShape, status]);

  // Cópia de JSON
  const handleCopyRaw = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopiedRaw(true);
    setTimeout(() => setCopiedRaw(false), 2000);
  };

  // Cópia de Resumo Executivo
  const handleCopySummary = () => {
    let summaryText = `[N.O.V.A. RELATÓRIO OPERACIONAL DINÂMICO]\nEndpoint: ${endpoint || "N.O.V.A. Core"}\n`;
    if (detectedShape.isNovaAnalysis) {
      const d = data as NovaAnalysisResponse;
      summaryText += `Marcha Recomendada: ${d.orientacaoMarcha?.marchaSugerida} (${d.orientacaoMarcha?.nomeMarcha})\n`;
      summaryText += `Axioma: "${d.compressao?.axioma}"\n`;
      summaryText += `Regra Operativa: ${d.compressao?.regraOperacional}\n`;
      summaryText += `Atrito Crítico: ${d.maiorAtritoArea}\n`;
    } else {
      summaryText += JSON.stringify(data, null, 2);
    }
    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  // Download como arquivo TXT/JSON
  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nova_api_export_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // =========================================================================
  // RENDERIZAÇÃO DE ESTADOS OPERACIONAIS
  // =========================================================================

  // A. ESTADO DE CARREGAMENTO (SKELETON / RADAR PULSE COM LARANJA + PROGRESSO PERCEPTÍVEL)
  if (status === "loading") {
    const phaseNote =
      elapsedSeconds >= 35
        ? "Quase no limite operacional (48s) — você pode aguardar ou cancelar agora."
        : elapsedSeconds >= 15
          ? "Processamento remoto estendido — aguardando resposta dentro da janela limite (48s)."
          : "Colapsando atrito (Δ), sincronizando fases e calculando regimes estruturais via barramento dinâmico.";

    return (
      <div className="bg-nova-surface border border-nova-border rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center min-h-[360px] text-center font-sans space-y-5 relative overflow-hidden">
        {/* Glow de fundo */}
        <div className="absolute w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        
        {/* Radar scanning loader com realce Laranja */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-orange-500/30 animate-ping opacity-40" />
          <div className="absolute inset-2 rounded-full border border-orange-400/50 animate-pulse" />
          <div className="w-12 h-12 rounded-full bg-orange-500/10 border-2 border-orange-500 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.4)]">
            <RefreshCw className="w-6 h-6 text-orange-400 animate-spin" />
          </div>
        </div>

        <div className="space-y-1.5 z-10 max-w-md">
          <div className="flex items-center justify-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-orange-400">
            <Flame className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
            <span>Processando Requisição · {elapsedSeconds}s</span>
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-wide">
            {title}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            {phaseNote}
          </p>
        </div>

        {/* Console line animado */}
        <div className="w-full max-w-md bg-black/70 border border-nova-border/70 rounded-lg p-3 text-left font-mono text-[10px] text-slate-400 space-y-1 z-10">
          <div className="flex items-center justify-between gap-2 text-orange-400/90">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
              <span>Conectando ao barramento ({endpoint || "/api/analyze"})...</span>
            </span>
            <span className="tabular-nums text-amber-300 font-bold">{elapsedSeconds}s / 48s</span>
          </div>
          <div className="text-slate-500 pl-3">● Aplicando filtros reflexivos (AHD / LDC I-III)</div>
          <div className="text-slate-500 pl-3">● Sintonizando matriz de densidade e marchas D8</div>
        </div>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="z-10 py-2 px-4 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/50 text-rose-200 font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            Cancelar Consulta
          </button>
        )}
      </div>
    );
  }

  // B. ESTADO DE ERRO OU INDISPONIBILIDADE
  if (status === "error" || status === "unavailable") {
    const errorMsg = typeof error === "string" 
      ? error 
      : error?.message || "Falha na comunicação com o servidor de dados.";
    const errorCode = typeof error === "object" ? error?.code : null;

    return (
      <div className="bg-nova-surface border border-rose-500/50 rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center min-h-[340px] text-center font-sans space-y-4 relative overflow-hidden">
        <div className="absolute w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-14 h-14 rounded-full bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.3)]">
          <ShieldAlert className="w-7 h-7" />
        </div>

        <div className="space-y-1 max-w-md z-10">
          <span className="text-[10px] font-mono font-bold text-rose-400 uppercase tracking-widest block">
            {errorCode ? `ERRO HTTP ${errorCode}` : "INTERRUPÇÃO DE FLUXO"}
          </span>
          <h3 className="font-display text-base sm:text-lg font-bold text-white">
            Falha na Resposta da API
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed font-sans bg-black/50 p-3 rounded border border-rose-500/30 text-left font-mono">
            {errorMsg}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 z-10">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="py-2.5 px-4 bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(249,115,22,0.35)] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Tentar Novamente</span>
            </button>
          )}
          {endpoint && (
            <span className="text-[10px] font-mono text-slate-500">
              Origem: <code>{endpoint}</code>
            </span>
          )}
        </div>
      </div>
    );
  }

  // C. ESTADO DE TEMPO EXCEDIDO (TIMEOUT)
  if (status === "timeout") {
    return (
      <div className="bg-nova-surface border border-orange-500/50 rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center min-h-[340px] text-center font-sans space-y-4">
        <div className="w-14 h-14 rounded-full bg-orange-500/15 border border-orange-500/40 flex items-center justify-center text-orange-400">
          <Clock className="w-7 h-7" />
        </div>
        <div className="space-y-1 max-w-md">
          <span className="text-[10px] font-mono font-bold text-orange-400 uppercase tracking-widest block">
            TEMPO DE RESPOSTA EXCEDIDO
          </span>
          <h3 className="font-display text-base sm:text-lg font-bold text-white">
            A API demorou mais que o esperado
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            A requisição foi suspensa para proteger a largura de banda. Você pode tentar novamente ou rodar o cálculo através da contingência local imediata.
          </p>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="py-2.5 px-4 bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(249,115,22,0.35)] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Executar com Contingência Rápida</span>
          </button>
        )}
      </div>
    );
  }

  // D. ESTADO VAZIO (EMPTY STATE COM GUIA DE AÇÃO)
  if (status === "empty" || detectedShape.isEmpty) {
    return (
      <div className="bg-nova-surface border border-nova-border rounded-xl p-6 sm:p-10 flex flex-col items-center justify-center min-h-[340px] text-center font-sans space-y-4">
        <div className="w-14 h-14 rounded-full bg-black/60 border border-nova-border flex items-center justify-center text-slate-500">
          <Layers className="w-7 h-7" />
        </div>
        <div className="space-y-1 max-w-md">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
            NENHUM DADO DISPONÍVEL
          </span>
          <h3 className="font-display text-base sm:text-lg font-bold text-white">
            Nenhum diagnóstico gerado ainda
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Preencha os parâmetros do operador e execute a análise para receber a síntese estrutural adaptativa.
          </p>
        </div>
        {onTrigger && (
          <button
            type="button"
            onClick={onTrigger}
            className="py-2.5 px-5 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 hover:brightness-110 text-white rounded-lg font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(249,115,22,0.35)] cursor-pointer"
          >
            <Zap className="w-4 h-4 text-white" />
            <span>Disparar Análise Agora</span>
          </button>
        )}
      </div>
    );
  }

  // =========================================================================
  // RENDERIZAÇÃO DE DADOS BEM-SUCEDIDOS (ADAPTATIVA E INTELIGENTE)
  // =========================================================================

  return (
    <div className="bg-nova-surface border border-nova-border rounded-xl overflow-hidden font-sans text-slate-200 shadow-2xl flex flex-col text-left transition-all">
      
      {/* 1. CABEÇALHO DINÂMICO DA RESPOSTA COM CONTROLES */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-black/90 via-[#0d1424] to-black border-b border-nova-border/70 flex flex-wrap items-center justify-between gap-3 select-none">
        
        {/* Título & Metadados do Endpoint */}
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-orange-400">
              API Dinâmica
            </span>
            {endpoint && (
              <span className="font-mono text-[9px] text-slate-400 bg-black/40 px-2 py-0.5 rounded border border-nova-border/40">
                {endpoint}
              </span>
            )}
            {resolvedExecutionMode === "demonstration" && (
              <span className="font-mono text-[9px] text-amber-300 bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 rounded font-bold uppercase">
                Demonstração Estrutural
              </span>
            )}
            {resolvedExecutionMode === "deterministic" && (
              <span className="font-mono text-[9px] text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 px-2 py-0.5 rounded font-bold uppercase">
                Determinístico
              </span>
            )}
            {originBadge && (
              <span
                className={`font-mono text-[9px] px-2 py-0.5 rounded border font-bold uppercase ${
                  originBadge.tone === "amber"
                    ? "text-amber-300 bg-amber-500/15 border-amber-500/40"
                    : originBadge.tone === "emerald"
                    ? "text-emerald-300 bg-emerald-500/15 border-emerald-500/40"
                    : "text-nova-cyan bg-nova-cyan/15 border-nova-cyan/40"
                }`}
              >
                {originBadge.label}
              </span>
            )}
            {executionTimeMs !== undefined && (
              <span className="font-mono text-[9px] text-slate-500">
                · {executionTimeMs}ms
              </span>
            )}
            {isPartial && (
              <span className="font-mono text-[9px] text-amber-400 bg-amber-500/10 border border-amber-500/30 px-1.5 py-0.2 rounded font-bold">
                Parcial
              </span>
            )}
          </div>
          <h3 className="font-display font-extrabold text-sm sm:text-base text-white tracking-wide">
            {title}
          </h3>
        </div>

        {/* Barra de Ações & Alternador de Modos */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Segmented Control para Modos de Apresentação */}
          <div className="flex bg-black/60 p-1 rounded-lg border border-nova-border/50 text-[10px] font-mono font-bold">
            <button
              type="button"
              onClick={() => setViewMode("executive")}
              className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                viewMode === "executive"
                  ? "bg-orange-500 text-white shadow-[0_0_10px_rgba(249,115,22,0.4)]"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Apresentação executiva: destaques e diretrizes prioritárias"
            >
              Síntese
            </button>
            <button
              type="button"
              onClick={() => setViewMode("detailed")}
              className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                viewMode === "detailed"
                  ? "bg-orange-500 text-white shadow-[0_0_10px_rgba(249,115,22,0.4)]"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Apresentação detalhada: todos os campos e relações"
            >
              Detalhes
            </button>
            <button
              type="button"
              onClick={() => setViewMode("raw")}
              className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                viewMode === "raw"
                  ? "bg-orange-500 text-white shadow-[0_0_10px_rgba(249,115,22,0.4)]"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Inspecionar JSON bruto da resposta"
            >
              JSON
            </button>
          </div>

          {/* Botões de Ação Rápida */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopySummary}
              className="p-1.5 px-2 rounded bg-black/40 hover:bg-black text-slate-300 hover:text-white border border-nova-border/50 text-[9px] font-mono flex items-center gap-1 transition-all cursor-pointer"
              title="Copiar resumo para a área de transferência"
            >
              {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-orange-400" />}
              <span className="hidden sm:inline">{copiedSummary ? "COPIADO" : "RESUMO"}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="p-1.5 px-2 rounded bg-black/40 hover:bg-black text-slate-300 hover:text-white border border-nova-border/50 text-[9px] font-mono flex items-center gap-1 transition-all cursor-pointer"
              title="Exportar JSON da resposta"
            >
              <Download className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">EXPORTAR</span>
            </button>

            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="min-h-[34px] py-1.5 px-2.5 rounded bg-orange-500/15 hover:bg-orange-500/25 text-orange-300 border border-orange-500/50 text-[10px] sm:text-[9px] font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                title="Repetir consulta completa"
              >
                <RefreshCw className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                <span>{originBadge?.tone === "amber" || data?.degradedMode ? "TENTAR NOVAMENTE" : "RECALCULAR"}</span>
              </button>
            )}

            {customActions}
          </div>

        </div>

      </div>

      {/* 2. AVISO DE MODO DEMONSTRATIVO (QUANDO APLICÁVEL) */}
      {resolvedExecutionMode === "demonstration" && (
        <div className="bg-amber-500/12 border-b border-amber-500/35 px-4 py-2.5 flex items-start gap-2.5 text-xs text-amber-200 font-sans">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-mono font-bold uppercase text-[10px] tracking-wider text-amber-300 block">
              Modo Demonstração Estrutural de Contrato (Sem Inferência Topológica Real)
            </span>
            <p className="text-[11px] text-amber-100/90 leading-relaxed">
              {data?.executionNote ||
                "Esta resposta demonstra o contrato JSON estrutural do protocolo PATI, processando integralmente os candidatos recebidos sem executar análise semântica ou IA."}
            </p>
          </div>
        </div>
      )}

      {/* 2A. AVISO DE MODO LOCAL / DEGRADADO (QUANDO HOUVER FALLBACK SEM IA) */}
      {(originBadge?.tone === "amber" || data?.degradedMode === true || data?.executionMode === "local-fallback") && (
        <div className="bg-amber-500/12 border-b border-amber-500/40 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-amber-200 font-sans">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-mono font-bold uppercase text-[10px] tracking-wider text-amber-300 block">
                Modo Local / Degradado Ativo — Contingência Determinística sem IA
              </span>
              <p className="text-[11px] text-amber-100/90 leading-relaxed">
                {degradedReason || data?.degradedReason
                  ? `Motivo: ${degradedReason || data?.degradedReason}. `
                  : ""}
                Esta leitura preserva seus parâmetros locais, mas <strong>não representa a consulta remota completa</strong>.
              </p>
            </div>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/50 text-amber-100 font-mono font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Tentar novamente</span>
            </button>
          )}
        </div>
      )}

      {/* 2B. ALERTA DE DADOS PARCIAIS (QUANDO DETECTADO) */}
      {isPartial && (
        <div className="bg-amber-500/10 border-b border-amber-500/30 px-4 py-2 flex items-center gap-2 text-xs text-amber-300 font-sans">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Dados Parciais Detectados:</strong> A API retornou campos incompletos. A interface adaptou a visualização para os nós disponíveis sem interromper a operação.
          </span>
        </div>
      )}

      {/* 3. CORPO DINÂMICO CONFORME O MODO SELECIONADO */}
      <div className="p-4 sm:p-6 space-y-5 flex-1 overflow-y-auto">
        
        {/* ================================================================= */}
        {/* MODO A: JSON BRUTO / INSPEÇÃO TÉCNICA */}
        {/* ================================================================= */}
        {viewMode === "raw" && (
          <div className="space-y-3 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                Payload JSON estruturado da API ({typeof data === "object" ? Object.keys(data).length : 0} nós raiz)
              </span>
              <button
                type="button"
                onClick={handleCopyRaw}
                className="text-[10px] font-mono text-orange-400 hover:text-orange-300 flex items-center gap-1 cursor-pointer"
              >
                {copiedRaw ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedRaw ? "Copiado!" : "Copiar JSON"}</span>
              </button>
            </div>
            <pre className="p-4 bg-black/80 border border-nova-border/70 rounded-lg font-mono text-[11px] text-emerald-300 leading-relaxed overflow-x-auto max-h-[500px] select-all shadow-inner">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}

        {/* ================================================================= */}
        {/* MODO B: VISÃO EXECUTIVA (SÍNTESE INTELIGENTE DE ALTO NÍVEL) */}
        {/* ================================================================= */}
        {viewMode === "executive" && (
          <div className="space-y-5 animate-in fade-in duration-150">
            
            {/* Se for NovaAnalysisResponse: Cartão Herói com Marcha e Axioma */}
            {detectedShape.isNovaAnalysis && (
              <>
                {/* HERO CARD: MARCHA RECOMENDADA COM REALCE LARANJA */}
                {data.orientacaoMarcha && (
                  <div className="p-4 sm:p-5 bg-gradient-to-r from-orange-950/40 via-black to-[#0d1424] border-l-4 border-orange-500 border border-nova-border/60 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
                    <div className="flex items-center gap-3.5">
                      {normalizeMarchaId(data.orientacaoMarcha.marchaSugerida) ? (
                        <div className="flex flex-col items-center gap-1 shrink-0">
                          <MarchaSymbol id={data.orientacaoMarcha.marchaSugerida} size="lg" />
                          <span className="text-[10px] font-mono font-extrabold text-orange-300 tracking-wider">
                            {normalizeMarchaId(data.orientacaoMarcha.marchaSugerida)}
                          </span>
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center font-mono font-extrabold text-2xl text-white shadow-[0_0_20px_rgba(249,115,22,0.4)] shrink-0">
                          {data.orientacaoMarcha.marchaSugerida || "D8"}
                        </div>
                      )}
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono text-orange-400 font-bold uppercase tracking-wider block">
                          Regime Operacional Sintonizado ({data.orientacaoMarcha.faixaMarcha || "Faixa Nominal"})
                        </span>
                        <h4 className="font-display text-base font-bold text-white">
                          {data.orientacaoMarcha.marchaSugerida} — {data.orientacaoMarcha.nomeMarcha}
                        </h4>
                        <p className="text-[11px] text-slate-300 leading-tight">
                          {data.orientacaoMarcha.adequacaoOperacional}
                        </p>
                      </div>
                    </div>
                    {data.orientacaoMarcha.recomendacaoCritica && (
                      <div className="sm:max-w-xs bg-black/60 p-2.5 rounded-lg border border-orange-500/30 text-[10px] font-mono text-amber-300 leading-relaxed shrink-0">
                        <strong className="text-orange-400 block mb-0.5">DIRETRIZ DE PROTEÇÃO:</strong>
                        {data.orientacaoMarcha.recomendacaoCritica}
                      </div>
                    )}
                  </div>
                )}

                {/* REGRA OPERATIVA CRÍTICA (COMPRESSÃO) */}
                {data.compressao && (
                  <div className="p-4 bg-black/40 border border-nova-border/70 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-400 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-orange-500" />
                        Regra Operativa Crítica
                      </span>
                      <span className="text-[9px] font-mono text-slate-500">
                        Câmara de Compressão
                      </span>
                    </div>

                    <div className="p-3 bg-gradient-to-r from-orange-500/10 via-black/60 to-transparent border-l-2 border-orange-500 rounded font-mono text-xs sm:text-sm font-bold text-white flex items-center gap-2.5">
                      <ArrowRight className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>{data.compressao.regraOperacional}</span>
                    </div>

                    {data.compressao.axioma && (
                      <p className="text-[11px] text-slate-400 italic pt-1 pl-1">
                        "{data.compressao.axioma}"
                      </p>
                    )}
                  </div>
                )}

                {/* SÍNTESE AHD — 4 DIMENSÕES EM GRID ADAPTATIVO */}
                {data.ahd && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 bg-black/30 border border-nova-border/60 rounded-lg space-y-1">
                      <span className="text-[9px] font-mono font-bold text-nova-cyan uppercase tracking-wider block">
                        [ASSUME] Hipótese de Campo
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans italic">
                        "{data.ahd.assume}"
                      </p>
                    </div>

                    <div className="p-3.5 bg-black/30 border border-nova-border/60 rounded-lg space-y-1">
                      <span className="text-[9px] font-mono font-bold text-orange-400 uppercase tracking-wider block">
                        [HABITA] Núcleo do Conflito
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans">
                        {data.ahd.habita}
                      </p>
                    </div>

                    <div className="p-3.5 bg-black/30 border border-nova-border/60 rounded-lg space-y-1">
                      <span className="text-[9px] font-mono font-bold text-rose-400 uppercase tracking-wider block">
                        [DERIVA] Tendência Estatística
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans">
                        {data.ahd.deriva}
                      </p>
                    </div>

                    <div className="p-3.5 bg-black/30 border border-nova-border/60 rounded-lg space-y-1">
                      <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                        [INVARIANTE] O que não se altera
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans font-mono bg-black/40 p-2 rounded">
                        {data.ahd.invariante}
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Se for Resposta de Marcha / Ferramenta Específica */}
            {detectedShape.isMarchaResult && (
              <div className="p-5 bg-black/40 border border-orange-500/40 rounded-xl space-y-4">
                <div className="flex items-center gap-4">
                  {normalizeMarchaId(data.marcha?.id) ? (
                    <div className="flex flex-col items-center gap-1 shrink-0">
                      <MarchaSymbol id={data.marcha?.id} size="lg" />
                      <span className="text-[10px] font-mono font-extrabold text-orange-300 tracking-wider">
                        {normalizeMarchaId(data.marcha?.id)}
                      </span>
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-orange-600 flex items-center justify-center font-mono font-extrabold text-2xl text-white shadow-[0_0_20px_rgba(249,115,22,0.4)] shrink-0">
                      {data.marcha?.id || "M?"}
                    </div>
                  )}
                  <div>
                    <span className="text-xs font-mono text-orange-400 font-bold uppercase tracking-wider block">
                      Marcha D8 Identificada (motor normalizado ≠ λ, λ′)
                    </span>
                    <h4 className="text-lg font-bold text-white">
                      {data.marcha?.id} — {data.marcha?.name} ({data.marcha?.min} – {data.marcha?.max})
                    </h4>
                    <span className="text-xs text-slate-400 font-mono">
                      Valor numérico de entrada (motor): <strong>{data.lambdaInput}</strong>
                    </span>
                  </div>
                </div>

                {data.marcha?.characteristics && Array.isArray(data.marcha.characteristics) && (
                  <div className="pt-2">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1.5">
                      Características do Regime:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {data.marcha.characteristics.map((c: string, idx: number) => (
                        <span key={idx} className="text-xs font-mono bg-orange-500/10 border border-orange-500/30 text-orange-300 px-2 py-0.5 rounded">
                          • {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Se for Risco de Chassi */}
            {detectedShape.isChassisRisk && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono">
                <div className="p-3 bg-black/40 border border-nova-border/60 rounded-lg text-center">
                  <span className="text-[9px] text-slate-400 uppercase block font-bold">Risco de Chassi</span>
                  <span className={`text-base font-extrabold block mt-1 ${
                    data.riskLevel === "ALTO" || data.riskLevel === "CRÍTICO" ? "text-rose-400" : "text-orange-400"
                  }`}>
                    {data.riskLevel || "NOMINAL"}
                  </span>
                </div>
                <div className="p-3 bg-black/40 border border-nova-border/60 rounded-lg text-center">
                  <span className="text-[9px] text-slate-400 uppercase block font-bold">Auditoria PAC</span>
                  <span className="text-base font-extrabold text-white block mt-1">
                    {data.pCargaPAC ?? data.pCarga ?? "N/A"}
                  </span>
                </div>
                <div className="p-3 bg-black/40 border border-nova-border/60 rounded-lg text-center">
                  <span className="text-[9px] text-slate-400 uppercase block font-bold">Custo Térmico</span>
                  <span className="text-base font-extrabold text-orange-400 block mt-1">
                    {data.incurredThermalCost ?? "0.0"}
                  </span>
                </div>
                <div className="p-3 bg-black/40 border border-nova-border/60 rounded-lg text-center">
                  <span className="text-[9px] text-slate-400 uppercase block font-bold">Canal Seguro</span>
                  <span className="text-base font-extrabold text-emerald-400 block mt-1">
                    {data.recommendedChannel ?? "c¹"}
                  </span>
                </div>
              </div>
            )}

            {/* Se for Resposta PATI Screen */}
            {detectedShape.isPatiScreen && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono">
                  <div className="p-3 bg-black/40 border border-nova-border/60 rounded-lg">
                    <span className="text-[9px] text-slate-400 uppercase block font-bold">Modo de Execução</span>
                    <span className="text-xs font-bold text-amber-300 block mt-1">
                      {data.executionLabel || "Demonstração Estrutural"}
                    </span>
                  </div>
                  <div className="p-3 bg-black/40 border border-nova-border/60 rounded-lg">
                    <span className="text-[9px] text-slate-400 uppercase block font-bold">Candidatos Processados</span>
                    <span className="text-base font-extrabold text-white block mt-0.5 tabular-nums">
                      {data.totalCandidatesProcessed ??
                        ((Array.isArray(data.screenedInvariants) ? data.screenedInvariants.length : 0) +
                          (Array.isArray(data.filteredNoise) ? data.filteredNoise.length : 0))}
                    </span>
                  </div>
                  <div className="p-3 bg-black/40 border border-nova-border/60 rounded-lg">
                    <span className="text-[9px] text-slate-400 uppercase block font-bold">Contexto Recebido</span>
                    <span className="text-[11px] text-slate-200 block mt-1 truncate">
                      {data.context}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3.5 bg-black/35 border border-emerald-500/30 rounded-lg space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300 block">
                      Invariantes Triados ({Array.isArray(data.screenedInvariants) ? data.screenedInvariants.length : 0})
                    </span>
                    <div className="space-y-2">
                      {Array.isArray(data.screenedInvariants) && data.screenedInvariants.map((item: any, idx: number) => (
                        <div key={idx} className="p-2.5 rounded bg-black/45 border border-white/10 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white">{item.invariante}</span>
                            <span className="text-[10px] font-mono text-emerald-300 shrink-0">{item.estabilidade}</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400 block">{item.categoria}</span>
                          <p className="text-[11px] text-slate-300">{item.veredicto}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 bg-black/35 border border-rose-500/30 rounded-lg space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-300 block">
                      Ruídos Filtrados ({Array.isArray(data.filteredNoise) ? data.filteredNoise.length : 0})
                    </span>
                    {Array.isArray(data.filteredNoise) && data.filteredNoise.length > 0 ? (
                      <div className="space-y-2">
                        {data.filteredNoise.map((item: any, idx: number) => (
                          <div key={idx} className="p-2.5 rounded bg-black/45 border border-white/10 space-y-1">
                            <span className="text-xs font-bold text-white block">{item.elemento}</span>
                            <span className="text-[10px] font-mono text-rose-300 block">{item.categoria}</span>
                            <p className="text-[11px] text-slate-300">{item.sugestao}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[11px] text-slate-400 italic">
                        Nenhum item alocado em ruído para este conjunto de entrada.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Se for Objeto Genérico: Auto-gerar Grid de Destaques */}
            {!detectedShape.isNovaAnalysis && !detectedShape.isMarchaResult && !detectedShape.isChassisRisk && !detectedShape.isPatiScreen && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.entries(data).slice(0, 6).map(([key, value]) => {
                    if (typeof value === "object" && value !== null) return null;
                    return (
                      <div key={key} className="p-3 bg-black/40 border border-nova-border/60 rounded-lg text-left">
                        <span className="text-[9px] font-mono text-orange-400 font-bold uppercase tracking-wider block truncate">
                          {key}
                        </span>
                        <span className="text-sm font-bold text-white block mt-0.5 truncate">
                          {String(value)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        )}

        {/* ================================================================= */}
        {/* MODO C: VISÃO DETALHADA (TODOS OS CAMPOS, RELAÇÕES E LISTAS) */}
        {/* ================================================================= */}
        {viewMode === "detailed" && (
          <div className="space-y-5 animate-in fade-in duration-150">
            
            {/* 1. SEÇÃO DE INDICADORES DE ATRITO (SE DISPONÍVEL) */}
            {data.atritoAnalise && Array.isArray(data.atritoAnalise) && (
              <div className="border border-nova-border/60 rounded-xl overflow-hidden bg-black/20">
                <button
                  type="button"
                  onClick={() => toggleSection("atrito")}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-orange-500" />
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                      Vetores de Atrito por Área (Δ) — {data.atritoAnalise.length} Dimensões
                    </span>
                  </div>
                  {expandedSections.atrito ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                </button>

                {expandedSections.atrito && (
                  <div className="p-4 border-t border-nova-border/40 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {data.atritoAnalise.map((item: any, idx: number) => {
                      const isHigh = item.valor >= 7;
                      return (
                        <div key={idx} className={`p-3 rounded-lg border ${
                          isHigh ? "bg-orange-950/20 border-orange-500/40" : "bg-black/30 border-nova-border/50"
                        } space-y-1.5`}>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-white uppercase">{item.area}</span>
                            <span className={`text-xs font-mono font-extrabold ${isHigh ? "text-orange-400" : "text-slate-300"}`}>
                              {item.valor}/10
                            </span>
                          </div>
                          {/* Barra de progresso proporcional */}
                          <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${isHigh ? "bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]" : "bg-slate-400"}`}
                              style={{ width: `${(item.valor / 10) * 100}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-slate-400 leading-tight font-sans">{item.analise}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 2. SEÇÃO DE DRENAGEM DO FOSSO E MASSA DISPENSÁVEL */}
            {data.drenagemFosso && (
              <div className="border border-nova-border/60 rounded-xl overflow-hidden bg-black/20">
                <button
                  type="button"
                  onClick={() => toggleSection("drenagem")}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                      Fosso de Drenagem (Purificação & Descarte)
                    </span>
                  </div>
                  {expandedSections.drenagem ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                </button>

                {expandedSections.drenagem && (
                  <div className="p-4 border-t border-nova-border/40 space-y-3 font-sans text-xs">
                    {data.drenagemFosso.massaRemovivel && Array.isArray(data.drenagemFosso.massaRemovivel) && (
                      <div>
                        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                          Massa Removível Imediata (Drenos):
                        </span>
                        <ul className="space-y-1">
                          {data.drenagemFosso.massaRemovivel.map((m: string, i: number) => (
                            <li key={i} className="flex items-start gap-1.5 text-slate-300">
                              <span className="text-orange-500 font-bold shrink-0">•</span>
                              <span>{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {data.drenagemFosso.ruidoEliminado && (
                      <div className="p-2.5 bg-black/40 rounded border border-nova-border/40 font-mono text-[11px] text-slate-300">
                        <strong className="text-orange-400 block mb-0.5">Ruído a Eliminar:</strong>
                        {data.drenagemFosso.ruidoEliminado}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 3. SEÇÃO DA MALHA E CONEXÕES RELACIONAIS E² */}
            {data.mapeamentoMalha && (
              <div className="border border-nova-border/60 rounded-xl overflow-hidden bg-black/20">
                <button
                  type="button"
                  onClick={() => toggleSection("malha")}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-nova-cyan" />
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                      Mapeamento de Malha & Conexões E²
                    </span>
                  </div>
                  {expandedSections.malha ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                </button>

                {expandedSections.malha && (
                  <div className="p-4 border-t border-nova-border/40 space-y-3 text-xs">
                    {data.mapeamentoMalha.conexaoE2 && (
                      <div className="p-3 bg-black/40 rounded border border-nova-cyan/30 text-slate-300 font-mono text-[11px]">
                        <strong className="text-nova-cyan block mb-1">RELAÇÃO E² DE CAMPO:</strong>
                        {data.mapeamentoMalha.conexaoE2}
                      </div>
                    )}
                    {data.mapeamentoMalha.dependenciasCriticas && Array.isArray(data.mapeamentoMalha.dependenciasCriticas) && (
                      <div>
                        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                          Dependências Críticas:
                        </span>
                        <ul className="space-y-1">
                          {data.mapeamentoMalha.dependenciasCriticas.map((dep: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-1.5 text-slate-300">
                              <span className="text-nova-cyan font-bold">•</span>
                              <span>{dep}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 4. INTROSPECÇÃO DE CAMPOS GENÉRICOS (PARA OUTRAS APIS) */}
            {!detectedShape.isNovaAnalysis && (
              <div className="space-y-3">
                {Object.entries(data).map(([key, val]) => {
                  if (typeof val === "object" && val !== null) {
                    return (
                      <div key={key} className="p-3 bg-black/40 border border-nova-border/60 rounded-lg">
                        <span className="font-mono text-[10px] font-bold text-orange-400 uppercase block mb-1">
                          {key}
                        </span>
                        <pre className="font-mono text-[10px] text-slate-300 whitespace-pre-wrap overflow-x-auto">
                          {JSON.stringify(val, null, 2)}
                        </pre>
                      </div>
                    );
                  }
                  return (
                    <div key={key} className="flex items-center justify-between p-2.5 bg-black/30 border border-nova-border/40 rounded">
                      <span className="font-mono text-[10px] text-slate-400 uppercase font-bold">{key}</span>
                      <span className="font-mono text-xs text-white font-semibold">{String(val)}</span>
                    </div>
                  );
                })}
              </div>
            )}

          </div>
        )}

      </div>

      {/* 4. BARRA DE STATUS INFORMATIVA DO RODAPÉ */}
      <div className="p-3 bg-black/80 border-t border-nova-border/50 text-[10px] font-mono text-slate-400 flex flex-wrap items-center justify-between gap-2 select-none">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Status: Integrado & Operante</span>
          <span className="text-slate-600">|</span>
          <span className="text-orange-400 font-bold">RRC R ≈ E²</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <span>Modo Atual: <strong className="text-slate-300 uppercase">{viewMode}</strong></span>
          <span>·</span>
          <span>Layout Dinâmico N.O.V.A.</span>
        </div>
      </div>

    </div>
  );
};
