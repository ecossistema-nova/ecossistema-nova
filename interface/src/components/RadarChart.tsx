/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Re-engineered Radar Delta (Δ) Chart for the N.O.V.A. system.
 * Answers clearly: "Como estou agora?" through visual threshold boundaries,
 * interactive descriptions, and unambiguous calibration guides.
 */

import React, { useState } from "react";
import { RadarDeltaInputs } from "../types";
import { HelpCircle, AlertTriangle, CheckCircle2, Info, Activity, ShieldAlert, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface RadarChartProps {
  data: RadarDeltaInputs;
  labels: { key: keyof RadarDeltaInputs; label: string }[];
}

export function RadarChart({ data, labels }: RadarChartProps) {
  const [showHelp, setShowHelp] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<keyof RadarDeltaInputs | null>(null);

  // SVG Canvas Configuration
  const size = 320;
  const center = size / 2;
  const radius = center - 50; // Dynamic spacing for text labels around chart

  // Translates polar coordinates (axis angle + scale 0-10) to cartesian coordinates (X & Y)
  const getCoordinates = (index: number, value: number) => {
    // 6 axes total, each 60 degrees. Start at -90 degrees (pointing straight up)
    const angle = (index * Math.PI) / 3 - Math.PI / 2;
    const valRadius = (value / 10) * radius;
    const x = center + valRadius * Math.cos(angle);
    const y = center + valRadius * Math.sin(angle);
    return { x, y };
  };

  // Concentric radial guidelines (threshold values for bounds)
  const rings = [3, 6, 9, 10];

  // Map input values to the SVG polygon points
  const points = labels.map((lbl, idx) => {
    const val = data[lbl.key] ?? 5;
    const { x, y } = getCoordinates(idx, val);
    return `${x},${y}`;
  }).join(" ");

  // Custom text alignments and offsets for the labels around the radar to prevent overlapping
  const labelPositions = [
    { x: center, y: center - radius - 15, textAnchor: "middle" },      // Top (Energia)
    { x: center + radius + 15, y: center - radius / 2, textAnchor: "start" }, // Top-Right (Tempo)
    { x: center + radius + 15, y: center + radius / 2 + 10, textAnchor: "start" }, // Bottom-Right (Dinheiro)
    { x: center, y: center + radius + 22, textAnchor: "middle" },      // Bottom (Relacionamentos)
    { x: center - radius - 15, y: center + radius / 2 + 10, textAnchor: "end" },   // Bottom-Left (Projeto)
    { x: center - radius - 15, y: center - radius / 2, textAnchor: "end" },   // Top-Left (Saúde)
  ];

  // Explicit, human-oriented nomenclature & calibration metrics to prevent any operator doubt
  const dimensionDetails: Record<keyof RadarDeltaInputs, { title: string; desc: string; triggerMsg: string; scaleHelp: string }> = {
    energia: {
      title: "Energia Vital",
      desc: "Mede o nível de esgotamento, fadiga mental e cansaço físico acumulado.",
      scaleHelp: "0 = Revigorado, 5 = Cansaço comum, 10 = Exaustão mental total (Burnout)",
      triggerMsg: "Sobrecarga de Energia. Sua bateria cognitiva está operando sem reserva."
    },
    tempo: {
      title: "Escassez de Tempo",
      desc: "Avalia o sufocamento de agenda e falta de tempo livre para respirar ou repensar.",
      scaleHelp: "0 = Tempo de sobra, 5 = Agenda cheia, 10 = Estrangulamento total de rotina",
      triggerMsg: "Sufocamento Temporal. Você não tem tempo nem para emergências básicas."
    },
    dinheiro: {
      title: "Pressão Financeira",
      desc: "Mapeia desvios de orçamento, contas em atraso ou gargalos financeiros gerando ruído.",
      scaleHelp: "0 = Orçamento blindado, 5 = Alerta de gastos, 10 = Crise ou vazamento crítico",
      triggerMsg: "Tensão de Caixa. Gargalos financeiros exigem contenção imediata."
    },
    relacionamentos: {
      title: "Atritos Sociais",
      desc: "Avalia desavenças, discussões, ruído de comunicação ou falta de cooperação.",
      scaleHelp: "0 = Harmonia total, 5 = Distanciamento sutil, 10 = Conflito direto ou solidão",
      triggerMsg: "Fricção Social. Relações conflitantes estão sabotando o seu foco."
    },
    projeto: {
      title: "Saturação de Projetos",
      desc: "Gargalos de entrega, prazos vencendo ou excesso de demandas técnicas no trabalho.",
      scaleHelp: "0 = Fluxo leve, 5 = Prazos justos, 10 = Caos de entregas e backlog explodindo",
      triggerMsg: "Paralisia de Escopo. Projetos estagnados acumulam atrito de execução."
    },
    saude: {
      title: "Atrito Físico (Saúde)",
      desc: "Mede negligência corporal, dores de estresse, sono corrompido ou falta de exercícios.",
      scaleHelp: "0 = Corpo perfeito, 5 = Dores esporádicas, 10 = Doença ou esgotamento somático grave",
      triggerMsg: "Sinal de Alerta Físico. Seu corpo está somatizando o atrito da rotina."
    }
  };

  // Find the highest friction score across all axes
  const highestFriction = () => {
    let maxVal = -1;
    let maxKey: keyof RadarDeltaInputs = "energia";
    labels.forEach(lbl => {
      const val = data[lbl.key] ?? 0;
      if (val > maxVal) {
        maxVal = val;
        maxKey = lbl.key;
      }
    });
    return { key: maxKey, val: maxVal, details: dimensionDetails[maxKey] };
  };

  const criticalInfo = highestFriction();

  // Highlight color coding based on threshold
  const getValueColorClass = (val: number) => {
    if (val >= 8) return "text-red-400 border-red-500/30 bg-red-500/5";
    if (val >= 5) return "text-amber-400 border-amber-500/30 bg-amber-500/5";
    return "text-nova-cyan border-nova-cyan/20 bg-nova-cyan/5";
  };

  const getNodeFillClass = (val: number) => {
    if (val >= 8) return "fill-red-500 stroke-red-400";
    if (val >= 5) return "fill-amber-500 stroke-amber-400";
    return "fill-nova-cyan stroke-nova-cyan";
  };

  return (
    <div id="radar-widget" className="bg-black/40 border border-nova-border rounded-lg p-4 flex flex-col space-y-3 font-sans">
      
      {/* Header section focusing on answering: "Como estou agora?" */}
      <div className="flex items-start justify-between border-b border-nova-border/30 pb-2">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-mono font-bold text-nova-cyan tracking-wider uppercase flex items-center gap-1">
              <Activity className="w-3.5 h-3.5" />
              Radar de Atrito (Δ)
            </h3>
            <button
              type="button"
              onClick={() => setShowHelp(!showHelp)}
              className="text-gray-500 hover:text-nova-cyan transition-colors"
              title="Como interpretar o Radar"
            >
              <HelpCircle className="w-3.5 h-3.5 cursor-pointer" />
            </button>
          </div>
          <p className="text-[10px] text-slate-300 font-sans mt-0.5 font-semibold">
            Resposta Imediata: <span className="text-white italic">"Como estou agora? (Nível de Desgaste)"</span>
          </p>
        </div>
        <div className="text-right">
          <span className="text-[8px] font-mono text-gray-500 block">CURRENT STATE</span>
          <span className="text-[10px] font-mono text-nova-neon font-bold">Δ-DIAGNOSIS</span>
        </div>
      </div>

      {/* Interactive help panel */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="p-3 bg-nova-surface/85 border border-nova-border/85 rounded text-[10px] text-gray-300 leading-relaxed space-y-1.5 font-sans overflow-hidden"
          >
            <div className="flex items-center gap-1.5 font-bold text-white font-mono uppercase text-[9px] text-nova-cyan">
              <Info className="w-3 h-3" />
              Entendendo a Calibração de Desgaste
            </div>
            <p>
              O Radar de Atrito quantifica o peso e o estrangulamento sofrido em tempo real. Diferente de outras avaliações, **valores maiores representam mais desgaste e saturação**.
            </p>
            <div className="grid grid-cols-3 gap-1.5 pt-1 font-mono text-[8px] font-bold">
              <div className="p-1.5 border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 rounded">
                🟢 0 - 4: FLUIDO
                <span className="block font-normal text-[7.5px] text-gray-400 mt-0.5">Operando com folga e reserva.</span>
              </div>
              <div className="p-1.5 border border-amber-500/20 bg-amber-500/5 text-amber-400 rounded">
                🟡 5 - 7: ALERTA
                <span className="block font-normal text-[7.5px] text-gray-400 mt-0.5">Sobrecarga leve, exige atenção.</span>
              </div>
              <div className="p-1.5 border border-red-500/20 bg-red-500/5 text-red-400 rounded">
                🔴 8 - 10: SATURADO
                <span className="block font-normal text-[7.5px] text-gray-400 mt-0.5">Ponto de ruptura iminente.</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center gap-4">
        
        {/* SVG RADAR CONTAINER: visual shading and concentric rings */}
        <div className="relative flex-shrink-0 flex items-center justify-center bg-black/20 rounded-lg p-3 border border-nova-border/10">
          
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label="Gráfico radar de atrito e desgaste em 6 eixos (escala 0 a 10)"
            className="max-w-[250px] select-none"
          >
            
            {/* Concentric Threshold Zones Shading */}
            {/* Red Area (8-10 Friction) */}
            <polygon
              points={labels.map((_, i) => {
                const { x, y } = getCoordinates(i, 10);
                return `${x},${y}`;
              }).join(" ")}
              className="fill-red-500/[0.02] stroke-none"
            />

            {/* Amber Area (5-7 Friction) */}
            <polygon
              points={labels.map((_, i) => {
                const { x, y } = getCoordinates(i, 7.5);
                return `${x},${y}`;
              }).join(" ")}
              className="fill-amber-500/[0.02] stroke-none"
            />

            {/* Green Area (0-4 Friction) */}
            <polygon
              points={labels.map((_, i) => {
                const { x, y } = getCoordinates(i, 4.5);
                return `${x},${y}`;
              }).join(" ")}
              className="fill-emerald-500/[0.015] stroke-none"
            />

            {/* Radial Webs Grid Lines */}
            {rings.map((ringVal, ringIdx) => {
              const ringPoints = labels.map((_, i) => {
                const { x, y } = getCoordinates(i, ringVal);
                return `${x},${y}`;
              }).join(" ");

              return (
                <g key={`ring-g-${ringIdx}`}>
                  <polygon
                    points={ringPoints}
                    className="fill-none stroke-nova-border/30 stroke-[0.75]"
                    style={{ strokeDasharray: "2 2" }}
                  />
                  {/* concentric markings */}
                  <text
                    x={center}
                    y={center - (ringVal / 10) * radius + 3}
                    className="fill-gray-600 font-mono text-[7px] text-center"
                    textAnchor="middle"
                  >
                    {ringVal}
                  </text>
                </g>
              );
            })}

            {/* Spokes (conecta centro ao limite externo) */}
            {labels.map((_, i) => {
              const end = getCoordinates(i, 10);
              return (
                <line
                  key={`spoke-${i}`}
                  x1={center}
                  y1={center}
                  x2={end.x}
                  y2={end.y}
                  className="stroke-nova-border/20 stroke-[0.75]"
                />
              );
            })}

            {/* Filled Active Data Shape */}
            <polygon
              points={points}
              className="fill-nova-neon/[0.12] stroke-nova-neon stroke-[2] transition-all duration-300"
            />

            {/* Interactive Nodes */}
            {labels.map((lbl, idx) => {
              const val = data[lbl.key] ?? 5;
              const { x, y } = getCoordinates(idx, val);
              const isHovered = hoveredLabel === lbl.key;

              return (
                <g
                  key={`node-${idx}`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredLabel(lbl.key)}
                  onMouseLeave={() => setHoveredLabel(null)}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={isHovered ? "7" : "4.5"}
                    className={`${getNodeFillClass(val)} stroke-black stroke-[1.5] transition-all duration-150`}
                  />
                </g>
              );
            })}

            {/* Dynamic Interactive Text Labels */}
            {labels.map((lbl, idx) => {
              const pos = labelPositions[idx];
              const val = data[lbl.key] ?? 5;
              const isHovered = hoveredLabel === lbl.key;

              return (
                <text
                  key={`label-text-${idx}`}
                  x={pos.x}
                  y={pos.y}
                  onMouseEnter={() => setHoveredLabel(lbl.key)}
                  onMouseLeave={() => setHoveredLabel(null)}
                  className={`font-mono text-[9.5px] font-bold select-none cursor-pointer transition-all ${
                    isHovered 
                      ? "fill-white scale-110 shadow-glow" 
                      : val >= 8 
                        ? "fill-red-400" 
                        : val >= 5 
                          ? "fill-amber-400" 
                          : "fill-slate-400"
                  }`}
                  textAnchor={pos.textAnchor}
                >
                  {lbl.label.toUpperCase()} ({val})
                </text>
              );
            })}

          </svg>

          {/* Central Alert Badge Overlay */}
          {criticalInfo.val >= 8 && (
            <div className="absolute bottom-2.5 bg-red-950/90 border border-red-500/40 text-red-400 px-2 py-0.5 rounded text-[8.5px] font-mono flex items-center gap-1 shadow-md">
              <ShieldAlert className="w-3 h-3 text-red-400 animate-pulse" />
              ALERTA DE SOBRECARGA (Δ &ge; 8)
            </div>
          )}
        </div>

        {/* METRICS SIDEBAR AND READING COGNITIVE ANALYSIS */}
        <div className="flex-1 w-full space-y-3">
          
          {/* Diagnostic Status Box */}
          <div className="p-3 rounded-lg border border-nova-border bg-black/20 text-left">
            <span className="text-[8.5px] font-mono text-gray-500 uppercase block tracking-wider font-bold">Diagnóstico Geral das Tensões</span>
            
            {criticalInfo.val >= 8 ? (
              <div className="flex items-start gap-2 mt-2">
                <div className="p-1 rounded bg-red-500/10 text-red-400 border border-red-500/20 shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-white block leading-tight">
                    Desequilíbrio Crítico: {criticalInfo.details.title}
                  </span>
                  <span className="text-[9.5px] text-red-300 block mt-1 leading-normal">
                    {criticalInfo.details.triggerMsg}
                  </span>
                </div>
              </div>
            ) : criticalInfo.val >= 5 ? (
              <div className="flex items-start gap-2 mt-2">
                <div className="p-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-white block leading-tight">
                    Tensão em Alerta: {criticalInfo.details.title}
                  </span>
                  <span className="text-[9.5px] text-amber-300 block mt-1 leading-normal">
                    Seu principal atrito está na faixa moderada ({criticalInfo.val}/10). Planeje desacelerar essa frente.
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2 mt-2">
                <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-white block leading-tight">
                    Regime Operacional Estável
                  </span>
                  <span className="text-[9.5px] text-gray-400 block mt-1 leading-normal">
                    Seus atritos vitais estão abaixo da linha de alerta. As energias estão equilibradas e sob controle.
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Calibration descriptions */}
          <div className="p-3 rounded-lg border border-nova-border bg-black/10 min-h-[90px] flex flex-col justify-center text-left">
            {hoveredLabel ? (
              <div className="animate-fadeIn">
                <div className="flex items-center justify-between border-b border-nova-border/25 pb-1">
                  <span className="text-[10px] font-mono font-bold text-white uppercase flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full bg-current ${getValueColorClass(data[hoveredLabel] ?? 0).split(" ")[0]}`}></span>
                    {dimensionDetails[hoveredLabel].title}
                  </span>
                  <span className={`text-[9.5px] font-mono font-bold px-1.5 rounded-sm border ${getValueColorClass(data[hoveredLabel] ?? 0)}`}>
                    Δ: {data[hoveredLabel]}/10
                  </span>
                </div>
                <p className="text-[10px] text-gray-300 mt-1.5 leading-normal">
                  {dimensionDetails[hoveredLabel].desc}
                </p>
                <div className="text-[8.5px] text-nova-cyan font-mono mt-1 flex items-center gap-1">
                  <ArrowRight className="w-2.5 h-2.5 shrink-0" />
                  <span>{dimensionDetails[hoveredLabel].scaleHelp}</span>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 text-[10px] italic leading-normal py-2 px-1">
                Passe o mouse sobre os eixos ou indicadores no rodapé para ler o impacto existencial e a calibragem de cada dimensão.
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Footer list highlighting each parameter with quick color zones */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 border-t border-nova-border/20 pt-2 text-center font-mono">
        {labels.map((lbl) => {
          const val = data[lbl.key];
          return (
            <div
              key={lbl.key}
              onMouseEnter={() => setHoveredLabel(lbl.key)}
              onMouseLeave={() => setHoveredLabel(null)}
              className={`p-1 border rounded transition-all duration-200 cursor-pointer ${
                hoveredLabel === lbl.key
                  ? "border-nova-cyan bg-nova-cyan/5 text-white scale-[1.03]"
                  : "border-nova-border/30 bg-black/10 text-gray-400 hover:border-nova-border/65"
              }`}
            >
              <div className="text-[8px] tracking-tight uppercase block leading-none">{lbl.label}</div>
              <div className={`text-xs font-bold mt-1 ${getValueColorClass(val).split(" ")[0]}`}>{val}/10</div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
