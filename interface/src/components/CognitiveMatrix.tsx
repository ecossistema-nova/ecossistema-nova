/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Re-engineered Cognitive Density Matrix for the N.O.V.A. system.
 * Emphasizes structural tension, processing concentration, and active coupling paths.
 */

import React, { useState, useMemo, useEffect, useRef } from "react";
import { HelpCircle, Info, Activity, TrendingUp, ArrowRight, Zap, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MarchaSymbol } from "./MarchaSymbol";

interface CognitiveMatrixProps {
  matrix?: number[][];
  identificadores?: {
    ruidos: number;
    inconsistencias: number;
    custosOcultos: number;
    fragilidades: number;
    saturacao: number;
  };
  currentMarchaId?: string;
  analysisOrigin?: "initial-demo" | "sophira-live" | "local-fallback";
}

export function CognitiveMatrix({
  matrix,
  identificadores,
  currentMarchaId,
  analysisOrigin = "initial-demo"
}: CognitiveMatrixProps) {
  const [showHelp, setShowHelp] = useState(true);
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number } | null>(null);
  const [hoveredCell, setHoveredCell] = useState<{ r: number; c: number } | null>(null);
  const [hoveredVariable, setHoveredVariable] = useState<number | null>(null);
  const [selectedMarchaMode, setSelectedMarchaMode] = useState<string>("auto");
  const [dataSource, setDataSource] = useState<"sliders" | "analysis">(
    analysisOrigin !== "initial-demo" && Array.isArray(matrix) && matrix.length === 5 ? "analysis" : "sliders"
  );
  const lastApiMatrixRef = useRef<number[][] | undefined>(matrix);

  // Static fallback matrix if none is generated yet by the server
  const defaultMatrix = [
    [85.1, 12.5, 43.1, 95.0, 31.0],
    [22.4, 56.7, 14.2, 77.1, 88.0],
    [9.1, 4.3, 91.2, 85.0, 23.3],
    [68.5, 79.1, 62.0, 11.2, 5.0],
    [93.0, 41.5, 20.1, 35.5, 87.4]
  ];

  // Determine active Marcha ID to calculate or visualize
  const activeMarchaId = selectedMarchaMode === "auto" ? (currentMarchaId || "M4") : selectedMarchaMode;

  const hasValidApiMatrix =
    Array.isArray(matrix) &&
    matrix.length === 5 &&
    matrix.every((row) => Array.isArray(row) && row.length === 5);

  useEffect(() => {
    if (hasValidApiMatrix && analysisOrigin !== "initial-demo" && matrix !== lastApiMatrixRef.current) {
      lastApiMatrixRef.current = matrix;
      setDataSource("analysis");
    } else if (analysisOrigin === "initial-demo") {
      lastApiMatrixRef.current = matrix;
    }
  }, [matrix, analysisOrigin, hasValidApiMatrix]);

  const effectiveSource: "sliders" | "analysis" =
    dataSource === "analysis" && hasValidApiMatrix
      ? "analysis"
      : identificadores
        ? "sliders"
        : "analysis";

  // Dynamically compute matrix based on live sliders & selected Marcha OR explicit Sophira/API matrix
  const gridData = useMemo(() => {
    if (effectiveSource === "sliders" && identificadores) {
      const vars = [
        identificadores.ruidos,
        identificadores.inconsistencias,
        identificadores.custosOcultos,
        identificadores.fragilidades,
        identificadores.saturacao
      ];

      // Base topological coupling structure of the cognitive system
      const baseCoupling = [
        [0.85, 0.15, 0.40, 0.90, 0.35], // R
        [0.20, 0.60, 0.15, 0.80, 0.90], // I
        [0.10, 0.05, 0.95, 0.85, 0.25], // CO
        [0.70, 0.80, 0.60, 0.15, 0.10], // F
        [0.95, 0.45, 0.20, 0.35, 0.90]  // S
      ];

      let marchaMultiplier = 1.0;
      let rowModifiers = [1.0, 1.0, 1.0, 1.0, 1.0];
      let colModifiers = [1.0, 1.0, 1.0, 1.0, 1.0];

      switch (activeMarchaId) {
        case "M1": // Blindagem - High suppression of Ruídos and Saturação
          marchaMultiplier = 0.55;
          rowModifiers = [0.4, 0.65, 0.6, 0.75, 0.45];
          colModifiers = [0.4, 0.7, 0.6, 0.65, 0.4];
          break;
        case "M2": // Sustentação
          marchaMultiplier = 0.72;
          rowModifiers = [0.7, 0.8, 0.8, 0.8, 0.7];
          colModifiers = [0.7, 0.8, 0.8, 0.8, 0.7];
          break;
        case "M3": // Régua
          marchaMultiplier = 0.82;
          rowModifiers = [0.65, 0.55, 0.85, 0.72, 0.8];
          colModifiers = [0.6, 0.5, 0.8, 0.65, 0.85];
          break;
        case "M4": // Estrutura
          marchaMultiplier = 1.0;
          rowModifiers = [1.0, 0.95, 1.0, 1.0, 0.95];
          colModifiers = [1.0, 0.95, 1.0, 1.0, 0.95];
          break;
        case "M5": // Intervenção
          marchaMultiplier = 1.22;
          rowModifiers = [1.1, 1.15, 0.85, 1.2, 1.15];
          colModifiers = [1.15, 1.1, 0.75, 1.15, 1.2];
          break;
        case "M6": // Fluxo
          marchaMultiplier = 1.12;
          rowModifiers = [1.2, 0.8, 1.1, 0.9, 1.0];
          colModifiers = [1.1, 0.75, 1.1, 0.85, 1.0];
          break;
        case "M7": // Compressão
          marchaMultiplier = 0.88;
          rowModifiers = [0.55, 0.6, 0.8, 1.05, 0.8];
          colModifiers = [0.55, 0.6, 0.75, 1.0, 0.75];
          break;
        case "M8": // Vácuo
          marchaMultiplier = 0.28;
          rowModifiers = [0.25, 0.35, 0.3, 0.45, 0.25];
          colModifiers = [0.25, 0.35, 0.3, 0.4, 0.25];
          break;
      }

      const calculated: number[][] = [];
      for (let r = 0; r < 5; r++) {
        const rowArr: number[] = [];
        const causeVal = vars[r];
        for (let c = 0; c < 5; c++) {
          const effectVal = vars[c];

          const causeFactor = 0.2 + 0.8 * (causeVal / 10);
          const effectFactor = 0.2 + 0.8 * (effectVal / 10);

          let val = baseCoupling[r][c] * 100;
          val = val * causeFactor * effectFactor * marchaMultiplier * rowModifiers[r] * colModifiers[c];

          // Organic deterministic variance based on row/column indexes
          const variance = Math.sin(r * 2.3 + c * 4.7 + causeVal) * 3.5;
          val = val + variance;

          const finalVal = Math.max(1, Math.min(100, Math.round(val * 10) / 10));
          rowArr.push(finalVal);
        }
        calculated.push(rowArr);
      }
      return calculated;
    }

    // Analysis / Sophira matrix (with optional simulated Marcha scaling when not in Auto Sinc)
    const baseMatrix = hasValidApiMatrix ? matrix! : defaultMatrix;
    if (selectedMarchaMode === "auto") {
      return baseMatrix;
    }

    const mult = getMarchaMultiplier(activeMarchaId);
    return baseMatrix.map(row =>
      row.map(cell => Math.max(1, Math.min(100, Math.round(cell * mult * 10) / 10)))
    );
  }, [matrix, hasValidApiMatrix, effectiveSource, identificadores, activeMarchaId, selectedMarchaMode]);

  function getMarchaMultiplier(marchaId: string): number {
    switch (marchaId) {
      case "M1": return 0.5;
      case "M2": return 0.7;
      case "M3": return 0.8;
      case "M4": return 1.0;
      case "M5": return 1.25;
      case "M6": return 1.15;
      case "M7": return 0.9;
      case "M8": return 0.25;
      default: return 1.0;
    }
  }

  const isApiMatrixLocallyModulated = effectiveSource === "analysis" && selectedMarchaMode !== "auto";
  const appliedModulationFactor = getMarchaMultiplier(activeMarchaId);

  // The 5 input dimensions corresponding to rows & columns in the matrix
  const variables = [
    { code: "R", name: "Ruídos", short: "R (Distrações)", desc: "Desvios de foco, interrupções reativas e barulho de notificações ou demandas secundárias." },
    { code: "I", name: "Inconsistências", short: "I (Falhas)", desc: "Contradições lógicas de agenda, retrabalho e desalinhamento de processos." },
    { code: "CO", name: "Custos Ocultos", short: "C (Gargalos)", desc: "Drenos invisíveis de tempo e energia que prolongam o esforço sem entregar valor." },
    { code: "F", name: "Fragilidades", short: "F (Vulnerabilidades)", desc: "Falta de processos claros, dependências externas arriscadas ou fragilidade estrutural." },
    { code: "S", name: "Saturação", short: "S (Esgotamento)", desc: "Fadiga biológica acumulada, cansaço cognitivo e saturação operacional limite." }
  ];

  // Helper to color cells based on density values and states
  const getCellBg = (val: number, isSelected: boolean, isHovered: boolean) => {
    let style = "";
    if (val >= 80) {
      style = "bg-red-500/20 text-red-400 border-red-500/40 hover:bg-red-500/35 shadow-[inset_0_0_10px_rgba(239,68,68,0.2)]";
    } else if (val >= 50) {
      style = "bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/25";
    } else if (val >= 25) {
      style = "bg-cyan-500/5 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/15";
    } else {
      style = "bg-slate-950/40 text-slate-500 border-nova-border/15 hover:bg-slate-900/45";
    }

    if (isSelected) {
      return `${style} ring-1 ring-nova-neon ring-offset-1 ring-offset-black scale-[1.05] z-10`;
    }
    if (isHovered) {
      return `${style} border-white/40 scale-[1.03] z-10`;
    }
    return style;
  };

  // Compute all non-diagonal couplings and sort them to extract "Critical Bridges"
  const topCouplings = useMemo(() => {
    const list: { r: number; c: number; val: number }[] = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        // Also include diagonals but flag them differently, or focus on crossed interactions
        list.push({ r, c, val: gridData[r][c] });
      }
    }
    return list
      .filter(item => item.val >= 60) // High-friction thresholds
      .sort((a, b) => b.val - a.val)
      .slice(0, 3);
  }, [gridData]);

  const highestCell = useMemo(() => {
    let maxVal = -1;
    let maxR = 0;
    let maxC = 0;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (gridData[r][c] > maxVal) {
          maxVal = gridData[r][c];
          maxR = r;
          maxC = c;
        }
      }
    }
    return { r: maxR, c: maxC, val: maxVal };
  }, [gridData]);

  // Active cell definition (hovered takes priority, then selected, then highest)
  const activeR = hoveredCell ? hoveredCell.r : (selectedCell ? selectedCell.r : highestCell.r);
  const activeC = hoveredCell ? hoveredCell.c : (selectedCell ? selectedCell.c : highestCell.c);
  const activeVal = gridData[activeR][activeC];

  // Helper text describing the coupling
  const getCouplingDescription = (r: number, c: number, val: number) => {
    const rowVar = variables[r];
    const colVar = variables[c];
    
    if (r === c) {
      return `**Autoconsumo de ${rowVar.name}**: o indicador está gerando desgaste interno contínuo de **${val.toFixed(1)}%**. A atividade nessa área está se retroalimentando sem fluxo de saída, agindo como um sumidouro de energia livre.`;
    }
    
    let effectText = "";
    if (val >= 80) {
      effectText = `⚠️ **Forte Acoplamento Estrutural**. A presença de **${rowVar.name}** causa um impacto severo de arrasto, amplificando diretamente as taxas de **${colVar.name}**. Trata-se de uma ponte de vazamento ativo de energia.`;
    } else if (val >= 50) {
      effectText = `⚡ **Atrito em Expansão**. O atrito acumulado em **${rowVar.name}** está forçando os canais normativos e ameaçando degradar o indicador de **${colVar.name}**.`;
    } else {
      effectText = `🟢 **Acoplamento Sob Controle**. O cruzamento indica ressonância estável de **${val.toFixed(1)}%**. A influência entre as duas variáveis está absorvida dentro do limite de tolerância do sistema.`;
    }

    return effectText;
  };

  return (
    <div id="cognitive-matrix-widget" className="bg-black/40 border border-nova-border rounded-lg p-4 flex flex-col space-y-3 font-sans">
      
      {/* Header section with explicit question & semantics */}
      <div className="flex items-start justify-between border-b border-nova-border/30 pb-2">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-mono font-bold text-nova-cyan tracking-wider uppercase flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              Matriz de Densidade & Acoplamento
            </h3>
            <button
              type="button"
              onClick={() => setShowHelp(!showHelp)}
              className="text-gray-500 hover:text-nova-cyan transition-colors"
              title="Como interpretar esta matriz"
            >
              <HelpCircle className="w-3.5 h-3.5 cursor-pointer" />
            </button>
          </div>
          <p className="text-[10px] text-slate-300 font-sans mt-0.5 font-semibold">
            Pergunta Central: <span className="text-white italic">"Como minhas tensões se cruzam e se amplificam?"</span>
          </p>
        </div>
        <div className="text-right">
          <span className="text-[8px] font-mono text-gray-500 block">COUPLING GRID</span>
          <span className="text-[10px] font-mono text-nova-purple font-bold">5x5 RESONANCE</span>
        </div>
      </div>

      {/* Show Help Card when toggled */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="p-3 bg-nova-surface/80 border border-nova-border/85 rounded text-[10px] text-gray-300 leading-relaxed space-y-1.5 overflow-hidden font-sans"
          >
            <div className="flex items-center gap-1.5 font-bold text-white font-mono uppercase text-[9px] text-nova-cyan">
              <Info className="w-3 h-3" />
              Compreendendo o Acoplamento Estrutural
            </div>
            <p>
              Em sistemas complexos, as tensões não atuam sozinhas. A **Matriz de Densidade** revela como uma variável da linha (**CAUSA**) se choca com uma variável da coluna (**EFEITO**).
            </p>
            <p>
              <strong>Como ler:</strong> Localize um cruzamento. Se o valor estiver alto (roxo/vermelho), significa que a causa atua como um forte catalisador do efeito. Tratar o sintoma final sem mitigar a causa é inútil — use o cruzamento para quebrar o ciclo!
            </p>
            
            <div className="mt-2.5 border-t border-nova-border/30 pt-2.5">
              <span className="font-mono font-bold text-slate-200 text-[8.5px] uppercase tracking-wider block mb-1.5">Significado das Siglas (Dimensões de Tensão):</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-sans text-[9px]">
                <div className="bg-black/25 p-1.5 rounded border border-nova-border/20">
                  <span className="font-mono font-bold text-red-400">R</span> — <strong className="text-white">Ruídos:</strong> Desvios de foco, interrupções reativas e barulho de notificações ou demandas secundárias.
                </div>
                <div className="bg-black/25 p-1.5 rounded border border-nova-border/20">
                  <span className="font-mono font-bold text-amber-400">I</span> — <strong className="text-white">Inconsistências:</strong> Contradições lógicas de agenda, retrabalho e desalinhamento de processos.
                </div>
                <div className="bg-black/25 p-1.5 rounded border border-nova-border/20">
                  <span className="font-mono font-bold text-cyan-400">CO</span> — <strong className="text-white">Custos Ocultos:</strong> Drenos invisíveis de tempo/energia que prolongam o esforço desnecessariamente.
                </div>
                <div className="bg-black/25 p-1.5 rounded border border-nova-border/20">
                  <span className="font-mono font-bold text-purple-400">F</span> — <strong className="text-white">Fragilidades:</strong> Falta de processos claros, vulnerabilidades e dependências externas arriscadas.
                </div>
                <div className="bg-black/25 p-1.5 rounded border border-nova-border/20 sm:col-span-2">
                  <span className="font-mono font-bold text-pink-400">S</span> — <strong className="text-white">Saturação:</strong> Fadiga cognitiva profunda, cansaço biológico acumulado e esgotamento operacional.
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-5">
        {/* Explicit Source Selector: Live Deterministic Sliders vs Sophira/API Matrix */}
        <div className="bg-black/35 p-2.5 rounded-lg border border-nova-border/40 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-slate-300">
              Fonte da Matriz 5×5:
            </span>
            <span
              id="matrix-source-badge"
              className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${
                effectiveSource === "sliders"
                  ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35"
                  : isApiMatrixLocallyModulated
                    ? "bg-amber-500/20 text-amber-200 border-amber-400/55"
                    : analysisOrigin === "sophira-live"
                      ? "bg-nova-cyan/15 text-nova-cyan border-nova-cyan/40"
                      : "bg-amber-500/15 text-amber-300 border-amber-500/35"
              }`}
            >
              {effectiveSource === "sliders"
                ? "Leitura Determinística Local (Sliders)"
                : isApiMatrixLocallyModulated
                  ? `Simulação Local Modulada (${activeMarchaId} · ${appliedModulationFactor}x) sobre ${
                      analysisOrigin === "sophira-live"
                        ? "Matriz Sophira"
                        : analysisOrigin === "local-fallback"
                          ? "Fallback"
                          : "Exemplo Inicial"
                    }`
                  : analysisOrigin === "sophira-live"
                    ? "Matriz Original Sophira (Análise IA)"
                    : analysisOrigin === "local-fallback"
                      ? "Matriz Original Fallback da Análise"
                      : "Matriz Exemplo Inicial (Sem IA)"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 font-mono text-[9.5px]">
            <button
              id="matrix-source-sliders"
              type="button"
              onClick={() => setDataSource("sliders")}
              className={`py-1.5 px-2 rounded border text-center transition-all cursor-pointer font-bold ${
                effectiveSource === "sliders"
                  ? "bg-emerald-500/20 border-emerald-400 text-white"
                  : "bg-black/45 border-nova-border/40 text-slate-400 hover:text-white"
              }`}
            >
              Sliders Locais (Tempo Real)
            </button>
            <button
              id="matrix-source-analysis"
              type="button"
              disabled={!hasValidApiMatrix}
              onClick={() => setDataSource("analysis")}
              className={`py-1.5 px-2 rounded border text-center transition-all cursor-pointer font-bold disabled:opacity-40 ${
                effectiveSource === "analysis"
                  ? "bg-nova-cyan/20 border-nova-cyan text-white"
                  : "bg-black/45 border-nova-border/40 text-slate-400 hover:text-white"
              }`}
            >
              {analysisOrigin === "sophira-live"
                ? "Matriz Sophira (/api/analyze)"
                : analysisOrigin === "local-fallback"
                  ? "Matriz Fallback (/api/analyze)"
                  : "Matriz Exemplo Inicial"}
            </button>
          </div>

          <p className="text-[9.5px] text-slate-400 leading-snug font-sans">
            {effectiveSource === "sliders"
              ? "Calculada determinística e instantaneamente a partir dos 5 indicadores atuais e da Marcha selecionada."
              : isApiMatrixLocallyModulated
                ? `Os valores abaixo exibem uma simulação visual local (matriz base multiplicada por ${appliedModulationFactor}x na Marcha ${activeMarchaId}). Os números originais retornados por /api/analyze permanecem preservados em Auto Sinc.`
                : analysisOrigin === "sophira-live"
                  ? "Exibindo exatamente a matriz 5×5 original retornada pela última execução real da Sophira em /api/analyze (sem modulação local)."
                  : analysisOrigin === "local-fallback"
                    ? "Exibindo exatamente a matriz 5×5 original gerada pelo fallback local em /api/analyze (sem modulação local)."
                    : "Exibindo apenas a matriz ilustrativa original do cenário inicial pré-carregado (ainda não houve execução da Sophira)."}
          </p>

          {isApiMatrixLocallyModulated && (
            <div
              id="matrix-modulation-notice"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2 rounded bg-amber-500/10 border border-amber-500/40 text-[10px] text-amber-200 font-sans"
            >
              <span>
                <strong className="font-mono uppercase text-amber-300">Modulação local ativa ({activeMarchaId}):</strong>{" "}
                visualização diferente da matriz original da API.
              </span>
              <button
                id="matrix-reset-auto-sinc"
                type="button"
                onClick={() => setSelectedMarchaMode("auto")}
                className="px-2.5 py-1 rounded bg-nova-cyan/20 hover:bg-nova-cyan/35 border border-nova-cyan/60 text-white font-mono text-[9.5px] font-bold uppercase tracking-wide shrink-0 cursor-pointer transition-colors"
              >
                Voltar para Auto Sinc (Matriz Original)
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Marcha / Regime Simulator Control Bar */}
        <div className="bg-black/25 p-2.5 rounded-lg border border-nova-border/20 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5 font-mono text-[9.5px]">
              <Layers className="w-3.5 h-3.5 text-nova-purple shrink-0" />
              <span className="text-gray-400 font-bold uppercase tracking-wider">Sintonizador do Regime da Matriz:</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[9px] font-mono text-nova-cyan bg-nova-cyan/10 border border-nova-cyan/20 px-1.5 py-0.5 rounded font-bold uppercase animate-pulse">
              <MarchaSymbol id={activeMarchaId} size="xs" showFrame={false} className="!w-4 !h-4" />
              <span>
                Regime Ativo:{" "}
                {selectedMarchaMode === "auto"
                  ? `Auto Sinc (${activeMarchaId})`
                  : isApiMatrixLocallyModulated
                    ? `Modulação Local (${activeMarchaId} · ${appliedModulationFactor}x)`
                    : `Simulador (${activeMarchaId})`}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-9 gap-1 font-mono text-[9px]">
            <button
              type="button"
              onClick={() => setSelectedMarchaMode("auto")}
              className={`py-1 px-1.5 rounded border text-center transition-all cursor-pointer font-bold ${
                selectedMarchaMode === "auto"
                  ? "bg-nova-cyan/25 border-nova-cyan text-white shadow-[0_0_8px_rgba(6,182,212,0.2)]"
                  : "bg-black/35 border-nova-border/30 text-gray-400 hover:bg-black/50"
              }`}
            >
              ● Auto Sinc
            </button>
            {["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"].map((m) => {
              const isSelected = selectedMarchaMode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedMarchaMode(m)}
                  className={`py-1 px-1 rounded border text-center transition-all cursor-pointer font-bold flex items-center justify-center gap-1 ${
                    isSelected
                      ? "bg-nova-purple/25 border-nova-purple text-white shadow-[0_0_8px_rgba(168,85,247,0.2)]"
                      : "bg-black/35 border-nova-border/30 text-gray-400 hover:bg-black/50 hover:text-slate-200"
                  }`}
                  title={`Simular Marcha ${m}`}
                >
                  <MarchaSymbol id={m} size="xs" showFrame={false} className="!w-4 !h-4" />
                  <span>{m}</span>
                </button>
              );
            })}
          </div>

          {/* Informational micro-description of simulated Marcha's impact */}
          <div className="text-[9px] text-slate-400 leading-normal font-sans pt-1.5 border-t border-nova-border/10 flex items-start gap-1">
            <Info className="w-3 h-3 text-nova-cyan shrink-0 mt-0.5" />
            <span>
              {activeMarchaId === "M1" && "Regime M1 (Blindagem): Filtros operacionais ativos severos. Reduz drasticamente o impacto de Ruídos e Saturação para blindar o chassi."}
              {activeMarchaId === "M2" && "Regime M2 (Sustentação): baseline equilibrado de continuidade. Fluxo de acoplamentos estável sob ressonância controlada."}
              {activeMarchaId === "M3" && "Regime M3 (Régua): Foco em alta precisão operacional e lógica cirúrgica, reduzindo o impacto de inconsistências."}
              {activeMarchaId === "M4" && "Regime M4 (Estrutura): Coordenação ativa de sistemas e organização de campo com acoplamento de média densidade."}
              {activeMarchaId === "M5" && "Regime M5 (Intervenção): Alta densidade executiva. Eleva temporariamente a propagação de atrito e stress estrutural."}
              {activeMarchaId === "M6" && "Regime M6 (Fluxo): Expansão controlada e associativa; admite variação em troca de plasticidade adaptativa."}
              {activeMarchaId === "M7" && "Regime M7 (Compressão): Alta taxa de síntese e colapso de complexidade estrutural sob forte coerência ativa."}
              {activeMarchaId === "M8" && "Regime M8 (Vácuo): Integração sistêmica ampliada e redução máxima de atrito interno redundante (pertinente para sincronizar processos já estruturados, sem superioridade sobre M1–M7)."}
            </span>
          </div>
        </div>

        {/* HEATMAP GRID: Stacks vertically for comfortable reading */}
        <div className="w-full flex flex-col items-center justify-center p-2 bg-black/15 rounded-lg border border-nova-border/10 relative">
          
          {/* Axis Labels and Description */}
          <div className="w-full text-center text-[8.5px] font-mono text-gray-500 mb-2 font-bold tracking-wider flex items-center justify-center gap-1.5 uppercase">
            <span>Efeito Ampliado (Colunas)</span>
            <ArrowRight className="w-2.5 h-2.5 rotate-90 lg:rotate-0" />
          </div>

          <div className="flex w-full items-stretch min-w-0">
            
            {/* Vertical Row Axis Title (Causes) - Using absolute positioning to prevent layout width expansion */}
            <div className="relative w-5 sm:w-6 shrink-0 select-none flex items-center justify-center">
              <span className="absolute transform -rotate-90 whitespace-nowrap uppercase tracking-widest font-extrabold text-[8px] text-gray-500">
                Causa Primária (Linhas) →
              </span>
            </div>

            <div className="flex-1 w-full mx-auto min-w-0">
              
              {/* Column Codes Header */}
              <div className="grid grid-cols-[26px_repeat(5,_1fr)] sm:grid-cols-[32px_repeat(5,_1fr)] gap-1 sm:gap-1.5 mb-1.5 text-center text-[9.5px] sm:text-[10px] font-mono font-bold">
                <div></div> {/* Corner spacing */}
                {variables.map((v, i) => (
                  <div 
                    key={`col-hdr-${i}`} 
                    onMouseEnter={() => setHoveredVariable(i)}
                    onMouseLeave={() => setHoveredVariable(null)}
                    className={`p-1 rounded uppercase tracking-wider transition-all duration-150 cursor-help border ${
                      hoveredVariable === i || activeC === i
                        ? "text-nova-cyan bg-nova-cyan/15 border-nova-cyan/35" 
                        : "text-slate-400 border-transparent"
                    }`}
                    title={v.desc}
                  >
                    {v.code}
                  </div>
                ))}
              </div>

              {/* Matrix Rows */}
              <div className="space-y-1.5">
                {gridData.map((row, rIdx) => (
                  <div key={`matrix-row-${rIdx}`} className="grid grid-cols-[26px_repeat(5,_1fr)] sm:grid-cols-[32px_repeat(5,_1fr)] gap-1 sm:gap-1.5 items-center">
                    
                    {/* Row Label */}
                    <div 
                      onMouseEnter={() => setHoveredVariable(rIdx)}
                      onMouseLeave={() => setHoveredVariable(null)}
                      className={`text-center text-[10px] font-mono font-bold uppercase transition-all duration-150 cursor-help py-1 rounded border ${
                        hoveredVariable === rIdx || activeR === rIdx
                          ? "text-nova-purple bg-nova-purple/15 border-nova-purple/35" 
                          : "text-slate-400 border-transparent"
                      }`}
                      title={variables[rIdx].desc}
                    >
                      {variables[rIdx].code}
                    </div>

                    {/* Matrix Cells */}
                    {row.map((cell, cIdx) => {
                      const isSelected = selectedCell?.r === rIdx && selectedCell?.c === cIdx;
                      const isHovered = hoveredCell?.r === rIdx && hoveredCell?.c === cIdx;
                      return (
                        <button
                          key={`cell-${rIdx}-${cIdx}`}
                          type="button"
                          onClick={() => setSelectedCell({ r: rIdx, c: cIdx })}
                          onMouseEnter={() => setHoveredCell({ r: rIdx, c: cIdx })}
                          onMouseLeave={() => setHoveredCell(null)}
                          className={`py-3 h-11 sm:h-13 rounded-md border text-xs sm:text-sm font-mono font-bold flex flex-col items-center justify-center transition-all duration-150 cursor-pointer relative ${getCellBg(
                            cell,
                            isSelected,
                            isHovered
                          )}`}
                        >
                          <span className="tracking-tight">{cell.toFixed(0)}%</span>
                          
                          {/* Pulsing indicator for severe friction (>80%) */}
                          {cell >= 80 && (
                            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-400 rounded-full animate-ping" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Color Scale Legend */}
          <div className="w-full flex justify-between items-center px-2 mt-3.5 pt-2 border-t border-nova-border/20 text-[8px] font-mono text-gray-500">
            <div className="flex gap-1.5 items-center">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
              <span>Crítico (&ge;80%)</span>
            </div>
            <div className="flex gap-1.5 items-center">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
              <span>Moderado (50-80%)</span>
            </div>
            <div className="flex gap-1.5 items-center">
              <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
              <span>Leve (25-50%)</span>
            </div>
            <div className="flex gap-1.5 items-center">
              <span className="w-1.5 h-1.5 bg-slate-700 rounded-full"></span>
              <span>Sem Efeito (&lt;25%)</span>
            </div>
          </div>

        </div>

        {/* SIDE BAR / SEMANTIC DETAIL PANEL: Full width in vertical stack */}
        <div className="w-full flex flex-col justify-between space-y-3">
          
          {/* Active Cell Focus Diagnostics */}
          <div className="p-3 bg-black/35 border border-nova-border rounded-lg text-left flex-1 flex flex-col justify-between">
            
            <div>
              {/* Crossed Label */}
              <div className="flex items-center justify-between border-b border-nova-border/30 pb-1.5 mb-2">
                <span className="text-[9px] font-mono font-bold text-nova-cyan uppercase tracking-wider flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  Cruzamento Ativo: {variables[activeR].code} ⇄ {variables[activeC].code}
                </span>
                <span className={`text-[10.5px] font-mono font-bold px-1.5 rounded-sm border ${
                  activeVal >= 80 
                    ? "bg-red-500/10 text-red-400 border-red-500/30 font-extrabold animate-pulse" 
                    : activeVal >= 50 
                      ? "bg-amber-500/10 text-amber-400 border-amber-500/30 font-bold" 
                      : "bg-cyan-500/10 text-cyan-300 border-cyan-500/30"
                }`}>
                  {activeVal.toFixed(1)}%
                </span>
              </div>

              {/* Dynamic explanations */}
              <div className="space-y-2 text-[10.5px] leading-relaxed text-slate-300">
                <div className="p-1.5 rounded bg-black/40 border border-nova-border/40 font-mono text-[9.5px]">
                  <p className="text-gray-500 uppercase font-bold text-[8.5px] tracking-wide leading-none mb-1">Causa ({variables[activeR].code}):</p>
                  <p className="text-gray-300 leading-normal">{variables[activeR].desc}</p>
                </div>
                <div className="p-1.5 rounded bg-black/40 border border-nova-border/40 font-mono text-[9.5px]">
                  <p className="text-gray-500 uppercase font-bold text-[8.5px] tracking-wide leading-none mb-1">Efeito ({variables[activeC].code}):</p>
                  <p className="text-gray-300 leading-normal">{variables[activeC].desc}</p>
                </div>
              </div>
            </div>

            {/* Diagnostic analysis readout text */}
            <div className="mt-3 pt-2 border-t border-nova-border/30 text-[10px] text-gray-400 font-sans leading-relaxed italic bg-nova-neon/5 p-2 rounded border border-nova-neon/10">
              {getCouplingDescription(activeR, activeC, activeVal)}
            </div>

          </div>

          {/* Active Top Couplings Summary List (Top Bridges) */}
          <div className="p-2.5 bg-black/40 border border-nova-border rounded-lg text-left">
            <span className="text-[8.5px] font-mono text-gray-400 uppercase tracking-widest block font-bold mb-2 flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" />
              Pontes de Acoplamento Críticas
            </span>
            <div className="space-y-1.5">
              {topCouplings.map((item, idx) => {
                const rVar = variables[item.r];
                const cVar = variables[item.c];
                return (
                  <div 
                    key={`top-c-${idx}`}
                    onMouseEnter={() => setHoveredCell({ r: item.r, c: item.c })}
                    onMouseLeave={() => setHoveredCell(null)}
                    onClick={() => setSelectedCell({ r: item.r, c: item.c })}
                    className={`p-1.5 border rounded flex items-center justify-between text-[9px] font-mono cursor-pointer transition-all ${
                      (selectedCell?.r === item.r && selectedCell?.c === item.c) || (hoveredCell?.r === item.r && hoveredCell?.c === item.c)
                        ? "border-nova-cyan bg-nova-cyan/5 text-white scale-[1.02]"
                        : "border-nova-border/40 bg-black/30 text-gray-400 hover:border-gray-500"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="text-red-400 font-bold">⚠️</span>
                      <span className="font-bold text-slate-300 uppercase truncate">
                        {rVar.name} &rarr; {cVar.name}
                      </span>
                    </div>
                    <span className="text-red-400 font-bold ml-1 flex-shrink-0">{item.val.toFixed(0)}%</span>
                  </div>
                );
              })}
              {topCouplings.length === 0 && (
                <div className="text-center text-[8.5px] text-gray-500 italic py-1">
                  Nenhuma ponte crítica acima de 60% detectada.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
