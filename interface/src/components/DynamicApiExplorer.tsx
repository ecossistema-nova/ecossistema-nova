/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * DynamicApiExplorer — Console Operacional e Hub de Apresentação Dinâmica de APIs
 * 
 * Permite ao operador e aos avaliadores interagir e inspecionar em tempo real
 * todas as integrações de API do ecossistema N.O.V.A., validando como o layout
 * dinâmico se adapta a diferentes estruturas, métricas e complexidades de resposta.
 */

import React, { useState } from "react";
import {
  Flame,
  Play,
  RefreshCw
} from "lucide-react";
import { DynamicApiResponseLayout, ApiOperationalStatus } from "./DynamicApiResponseLayout.tsx";
import { NovaInputState } from "../types.ts";

interface ApiPreset {
  id: string;
  name: string;
  endpoint: string;
  method: "GET" | "POST";
  description: string;
  category: "Núcleo" | "Ferramentas" | "Auditoria";
  executionMode: "ai" | "deterministic" | "demonstration";
  samplePayload?: any;
}

const EXECUTION_MODE_META: Record<
  ApiPreset["executionMode"],
  { label: string; badgeClass: string }
> = {
  ai: {
    label: "IA Sophira + Fallback",
    badgeClass: "bg-nova-cyan/15 text-nova-cyan border-nova-cyan/40"
  },
  deterministic: {
    label: "Cálculo Determinístico",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
  },
  demonstration: {
    label: "Demonstração Estrutural",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/40"
  }
};

const API_PRESETS: ApiPreset[] = [
  {
    id: "analyze",
    name: "Diagnóstico Analítico do Operador",
    endpoint: "/api/analyze",
    method: "POST",
    category: "Núcleo",
    executionMode: "ai",
    description: "Análise profunda com AHD, identificação de atrito, câmara de compressão e orientação de marchas D8.",
    samplePayload: {
      radarDelta: { energia: 8, tempo: 9, dinheiro: 5, relacionamentos: 6, projeto: 7, saude: 8 },
      identificadores: { ruidos: 7, inconsistencias: 6, custosOcultos: 7, fragilidades: 8, saturacao: 8 },
      salaCircular: { valeProcessamento: 7, coerenciaEstrutural: true, custoEnergetico: false, recorrencia: true, valorProcessamento: true },
      compressao: "Sobrecarga de frentes simultâneas dissipando a potência intencional do operador.",
      malha: {
        fixadores: "Contratos corporativos ativos e clientes legados prioritários.",
        pontes: "Desenvolvimento de novos módulos e delegação de suporte.",
        dependencias: "Centralização de decisões no fundador.",
        tensoes: "Prazos comprimidos versus capacidade biológica finita.",
        rPrevio: "Backlog acumulado de entregas legadas sem revisão.",
        lambdaLinha: "Revisão semanal delegada com critério explícito."
      },
      fosso: {
        massaNaoRecorrente: "Consultorias pontuais sem renovação planejada.",
        redundancia: "Controle duplo em planilhas e software externo.",
        ruidoResidual: "Notificações paralelas durante horário de foco criativo.",
        analiseSemRetorno: "Leituras exploratórias de mercado sem critérios imediatos."
      },
      estadoReflexivoAtual: 0.74,
      marchaAtivaOverride: "M4"
    }
  },
  {
    id: "metrics",
    name: "Indicadores de Coerência, Atrito & PAC (Cálculo)",
    endpoint: "/api/tools/calculate-metrics",
    method: "POST",
    category: "Ferramentas",
    executionMode: "deterministic",
    description: "Calcula atrito médio (Δ), coerência (C), sincronia SDF, marcha ativa e carga térmica PAC (exemplo com estadoReflexivoAtual = 1,5 em M5).",
    samplePayload: {
      radarDelta: { energia: 7, tempo: 6, dinheiro: 4, relacionamentos: 5, projeto: 8, saude: 6 },
      identificadores: { ruidos: 5, inconsistencias: 3, custosOcultos: 4, fragilidades: 4, saturacao: 5 },
      estadoReflexivoAtual: 1.5
    }
  },
  {
    id: "marcha",
    name: "Sintonizador de Marcha D8",
    endpoint: "/api/tools/calculate-marcha",
    method: "POST",
    category: "Ferramentas",
    executionMode: "deterministic",
    description: "Identifica a marcha operacional D8 (M1 Blindagem a M8 Vácuo) para o parâmetro numérico informado.",
    samplePayload: {
      lambdaValue: 0.74
    }
  },
  {
    id: "chassis",
    name: "Auditoria de Risco Térmico de Chassi (LDC I–III)",
    endpoint: "/api/tools/calculate-chassis-risk",
    method: "POST",
    category: "Ferramentas",
    executionMode: "deterministic",
    description: "Calcula equações LDC I–III, capacidade de dissipação, risco térmico (%) e travas de segurança.",
    samplePayload: {
      massaBase: "media",
      habilidade: "c3",
      espontaneidade: 6,
      lambdaCoerencia: 7,
      lambdaAncoragem: 6,
      erro: 3,
      amortecedores: ["descanso", "regras_claras"],
      urgenciaMoral: false,
      responsabilidadeDifusa: false
    }
  },
  {
    id: "ldc",
    name: "Verificação das Leis da Dinâmica Causal (LDC)",
    endpoint: "/api/tools/eval-ldc",
    method: "POST",
    category: "Auditoria",
    executionMode: "deterministic",
    description: "Avalia a consistência das equações fundamentais: LDC I, LDC II e LDC III.",
    samplePayload: {
      cValue: 0.72,
      mValue: 1.0,
      deltaValue: 0.45,
      lambdaValue: 0.74
    }
  },
  {
    id: "pati",
    name: "PATI — Demonstração Estrutural de Contrato",
    endpoint: "/api/tools/pati-screen",
    method: "POST",
    category: "Auditoria",
    executionMode: "demonstration",
    description: "Demonstra o formato contratual de triagem PATI para todos os candidatos enviados (sem inferência semântica/topológica real).",
    samplePayload: {
      situacaoTexto: "O operador tenta expandir três frentes simultâneas com equipe reduzida e atrito térmico elevado.",
      candidatosInvariantes: [
        "A perícia técnica do arquiteto central",
        "A rotina de reuniões diárias sem pauta",
        "A necessidade de descanso biológico regenerativo"
      ]
    }
  },
  {
    id: "mesh12",
    name: "Síntese dos 12 Pontos de Acoplamento",
    endpoint: "/api/tools/mesh12-summary",
    method: "GET",
    category: "Ferramentas",
    executionMode: "deterministic",
    description: "Retorna a estrutura topológica completa dos 6 Fixadores e 6 Pontes da Malha."
  }
];

interface DynamicApiExplorerProps {
  currentFormState?: NovaInputState;
}

export const DynamicApiExplorer: React.FC<DynamicApiExplorerProps> = ({ currentFormState }) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>("analyze");
  const [status, setStatus] = useState<ApiOperationalStatus>("idle");
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | undefined>(undefined);
  const [showPayloadEditor, setShowPayloadEditor] = useState<boolean>(false);
  const [customPayloadText, setCustomPayloadText] = useState<string>("");

  const selectedPreset = API_PRESETS.find(p => p.id === selectedPresetId) || API_PRESETS[0];

  const getDefaultPayloadForPreset = (preset: ApiPreset) => {
    if (preset.id === "analyze" && currentFormState) {
      return currentFormState;
    }
    return preset.samplePayload;
  };

  const handleSelectPreset = (preset: ApiPreset) => {
    setSelectedPresetId(preset.id);
    if (preset.method === "POST") {
      setCustomPayloadText(JSON.stringify(getDefaultPayloadForPreset(preset), null, 2));
    } else {
      setCustomPayloadText("");
    }
    if (status === "idle") {
      handleExecuteApi(preset);
    }
  };

  const handleExecuteApi = async (presetOverride?: ApiPreset) => {
    const preset = presetOverride || selectedPreset;
    setStatus("loading");
    setErrorMessage(null);
    setApiResponse(null);

    const startTime = performance.now();

    // Cria AbortController para timeout inteligente de 10s
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const options: RequestInit = {
        method: preset.method,
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        signal: controller.signal
      };

      if (preset.method === "POST") {
        let payload = getDefaultPayloadForPreset(preset);
        if (!presetOverride && showPayloadEditor && customPayloadText.trim()) {
          payload = JSON.parse(customPayloadText);
        }
        options.body = JSON.stringify(payload);
      }

      const res = await fetch(preset.endpoint, options);
      clearTimeout(timeoutId);

      const endTime = performance.now();
      setLatencyMs(Math.round(endTime - startTime));

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || `Erro de resposta HTTP ${res.status}`);
      }

      const json = await res.json();
      setApiResponse(json);
      setStatus("success");
    } catch (err: any) {
      clearTimeout(timeoutId);
      const endTime = performance.now();
      setLatencyMs(Math.round(endTime - startTime));

      if (err.name === "AbortError") {
        setStatus("timeout");
        setErrorMessage("Tempo de resposta excedeu o limite de 10s.");
      } else {
        setStatus("error");
        setErrorMessage(err.message || "Falha na comunicação de rede com o endpoint.");
      }
    }
  };

  return (
    <div className="space-y-6 text-left font-sans">
      
      {/* 1. SELETOR DE PRESETS DE APIS COM DESTAQUE LARANJA */}
      <div className="bg-gradient-to-r from-black via-[#0d1424] to-black border border-nova-border/80 rounded-xl p-4 sm:p-5 shadow-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded bg-orange-500/10 border border-orange-500/30">
              <Flame className="w-4 h-4 text-orange-400" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xs sm:text-sm text-white uppercase tracking-wider">
                Console Dinâmico de Integrações & APIs N.O.V.A.
              </h3>
              <p className="text-[11px] text-slate-400 font-sans">
                Selecione uma operação para testar a adaptabilidade do layout e distinguir cálculo determinístico, IA e contrato demonstrativo.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedPreset.method === "POST" && (
              <button
                type="button"
                onClick={() => {
                  const next = !showPayloadEditor;
                  if (next && !customPayloadText.trim()) {
                    setCustomPayloadText(JSON.stringify(getDefaultPayloadForPreset(selectedPreset), null, 2));
                  }
                  setShowPayloadEditor(next);
                }}
                className="py-2 px-3 bg-black/60 hover:bg-white/10 border border-nova-border text-slate-200 rounded-lg font-mono font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer"
              >
                {showPayloadEditor ? "Ocultar Payload" : "Editar Payload JSON"}
              </button>
            )}

            <button
              type="button"
              onClick={() => handleExecuteApi()}
              disabled={status === "loading"}
              className="py-2 px-4 bg-orange-600 hover:bg-orange-500 active:scale-[0.98] text-white rounded-lg font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(249,115,22,0.35)] cursor-pointer disabled:opacity-50"
            >
              {status === "loading" ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Processando...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Executar Chamada Real</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Grade de Presets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 pt-1">
          {API_PRESETS.map(preset => {
            const isSelected = preset.id === selectedPresetId;
            const modeMeta = EXECUTION_MODE_META[preset.executionMode];
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between space-y-1.5 ${
                  isSelected
                    ? "bg-orange-500/10 border-orange-500/80 shadow-[0_0_12px_rgba(249,115,22,0.25)]"
                    : "bg-black/40 border-nova-border/60 hover:border-gray-500 hover:bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                    isSelected ? "bg-orange-500 text-white" : "bg-black/60 text-slate-400 border border-nova-border/40"
                  }`}>
                    {preset.method}
                  </span>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border truncate ${modeMeta.badgeClass}`}>
                    {modeMeta.label}
                  </span>
                </div>

                <div className="font-display font-semibold text-xs text-white">
                  {preset.name}
                </div>

                <p className="text-[10px] text-slate-400 line-clamp-2 font-sans leading-tight">
                  {preset.description}
                </p>

                <span className="text-[9px] font-mono text-slate-500 truncate block pt-0.5">
                  {preset.endpoint}
                </span>
              </button>
            );
          })}
        </div>

        {showPayloadEditor && selectedPreset.method === "POST" && (
          <div className="pt-2 border-t border-nova-border/50 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-300">
                Payload JSON da Requisição ({selectedPreset.endpoint})
              </span>
              <button
                type="button"
                onClick={() =>
                  setCustomPayloadText(JSON.stringify(getDefaultPayloadForPreset(selectedPreset), null, 2))
                }
                className="text-[10px] font-mono text-nova-cyan hover:underline cursor-pointer"
              >
                Restaurar exemplo
              </button>
            </div>
            <textarea
              value={customPayloadText}
              onChange={(e) => setCustomPayloadText(e.target.value)}
              rows={7}
              spellCheck={false}
              className="w-full p-3 rounded-lg bg-black/80 border border-nova-border text-[11px] font-mono text-emerald-200 focus:outline-none focus:border-orange-500"
            />
          </div>
        )}
      </div>

      {/* 2. COMPONENTE DE APRESENTAÇÃO DINÂMICA (LAYOUT ADAPTATIVO) */}
      <DynamicApiResponseLayout
        data={apiResponse}
        status={status}
        error={errorMessage}
        title={selectedPreset.name}
        subtitle={selectedPreset.description}
        endpoint={selectedPreset.endpoint}
        executionMode={selectedPreset.executionMode}
        executionTimeMs={latencyMs}
        onRetry={() => handleExecuteApi()}
        onTrigger={() => handleExecuteApi()}
      />

    </div>
  );
};
