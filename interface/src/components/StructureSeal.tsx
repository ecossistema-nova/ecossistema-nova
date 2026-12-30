import React, { useId } from "react";

export type StructureSealId =
  | "radar_delta"
  | "sala_circular"
  | "camara_compressao"
  | "malha_12_pontos"
  | "fosso";

export interface StructureSealMeta {
  id: StructureSealId;
  stepIndex: number;
  stepNumber: number;
  name: string;
  shortName: string;
  role: string;
  question: string;
  accentHex: string;
  accentSecondaryHex: string;
  accentTextClass: string;
  ringClass: string;
  bgTintClass: string;
}

export const STRUCTURE_SEALS_ORDER: StructureSealId[] = [
  "radar_delta",
  "sala_circular",
  "camara_compressao",
  "malha_12_pontos",
  "fosso",
];

export const STRUCTURE_SEAL_META: Record<StructureSealId, StructureSealMeta> = {
  radar_delta: {
    id: "radar_delta",
    stepIndex: 0,
    stepNumber: 1,
    name: "Radar Δ",
    shortName: "Radar Δ",
    role: "Detecção de atrito",
    question: "Onde está o atrito?",
    accentHex: "#fbbf24",
    accentSecondaryHex: "#22d3ee",
    accentTextClass: "text-amber-300",
    ringClass: "border-amber-400/45 bg-[#120e07]",
    bgTintClass: "bg-amber-500/10",
  },
  sala_circular: {
    id: "sala_circular",
    stepIndex: 1,
    stepNumber: 2,
    name: "Sala Circular",
    shortName: "Sala Circular",
    role: "Avaliação e regulação causal (5 colunas)",
    question: "Vale o processamento?",
    accentHex: "#22d3ee",
    accentSecondaryHex: "#34d399",
    accentTextClass: "text-cyan-300",
    ringClass: "border-cyan-400/45 bg-[#071114]",
    bgTintClass: "bg-cyan-500/10",
  },
  camara_compressao: {
    id: "camara_compressao",
    stepIndex: 2,
    stepNumber: 3,
    name: "Câmara de Compressão",
    shortName: "Compressão",
    role: "Redução estrutural",
    question: "Qual é a menor estrutura que explica a maior parte do campo?",
    accentHex: "#2dd4bf",
    accentSecondaryHex: "#38bdf8",
    accentTextClass: "text-teal-300",
    ringClass: "border-teal-400/45 bg-[#071211]",
    bgTintClass: "bg-teal-500/10",
  },
  malha_12_pontos: {
    id: "malha_12_pontos",
    stepIndex: 3,
    stepNumber: 4,
    name: "Malha dos 12 Pontos",
    shortName: "Malha 12",
    role: "Topologia de sustentação e transformação (6 fixadores + 6 pontes)",
    question: "O que sustenta isso?",
    accentHex: "#a78bfa",
    accentSecondaryHex: "#22d3ee",
    accentTextClass: "text-violet-300",
    ringClass: "border-violet-400/45 bg-[#0e0a16]",
    bgTintClass: "bg-violet-500/10",
  },
  fosso: {
    id: "fosso",
    stepIndex: 4,
    stepNumber: 5,
    name: "Fosso",
    shortName: "Fosso",
    role: "Dissipação controlada",
    question: "O que pode ser descartado sem perda estrutural?",
    accentHex: "#f472b6",
    accentSecondaryHex: "#a855f7",
    accentTextClass: "text-pink-300",
    ringClass: "border-pink-400/45 bg-[#140910]",
    bgTintClass: "bg-pink-500/10",
  },
};

export function normalizeStructureSealId(
  raw?: string | number | null
): StructureSealId | null {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === "number") {
    return STRUCTURE_SEALS_ORDER[raw] ?? null;
  }
  const key = raw.trim().toLowerCase();
  switch (key) {
    case "radar_delta":
    case "radar-delta":
    case "radar":
    case "0":
      return "radar_delta";
    case "sala_circular":
    case "sala-circular":
    case "sala":
    case "1":
      return "sala_circular";
    case "camara_compressao":
    case "camara-compressao":
    case "compressao":
    case "2":
      return "camara_compressao";
    case "malha_12_pontos":
    case "malha-12-pontos":
    case "malha12":
    case "malha":
    case "3":
      return "malha_12_pontos";
    case "fosso":
    case "fosso_operativo":
    case "4":
      return "fosso";
    default:
      return null;
  }
}

export type StructureSealSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_CLASSES: Record<StructureSealSize, string> = {
  xs: "w-5 h-5 p-[1px] rounded",
  sm: "w-8 h-8 p-0.5 rounded-lg",
  md: "w-11 h-11 p-1 rounded-xl",
  lg: "w-14 h-14 p-1 rounded-xl",
  xl: "w-20 h-20 p-1.5 rounded-2xl",
};

interface SealGlyphProps {
  id: StructureSealId;
  uid: string;
}

const SealGlyph: React.FC<SealGlyphProps> = ({ id, uid }) => {
  const gradBg = `${uid}-bg`;
  const gradStroke = `${uid}-stroke`;
  const gradCore = `${uid}-core`;

  if (id === "radar_delta") {
    return (
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full block"
        role="img"
        aria-label="Selo oficial Radar Δ (radar_delta)"
      >
        <defs>
          <radialGradient id={gradBg} cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#2c1f09" />
            <stop offset="70%" stopColor="#120d06" />
            <stop offset="100%" stopColor="#070503" />
          </radialGradient>
          <linearGradient id={gradStroke} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient id={gradCore} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill={`url(#${gradBg})`} stroke={`url(#${gradStroke})`} strokeWidth="1.8" />
        {/* Concentric radar rings */}
        <circle cx="32" cy="32" r="22" fill="none" stroke="#f59e0b" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 2.5" />
        <circle cx="32" cy="32" r="15" fill="none" stroke="#22d3ee" strokeOpacity="0.38" strokeWidth="1" />
        {/* Crosshair ticks */}
        <path d="M32 4v6M32 54v6M4 32h6M54 32h6" stroke="#fde68a" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
        {/* Sweep wedge */}
        <path d="M32 32 L32 10 A22 22 0 0 1 51 21 Z" fill="#22d3ee" fillOpacity="0.22" />
        <line x1="32" y1="32" x2="50.5" y2="21.5" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
        {/* Central Delta Triangle */}
        <polygon points="32,17 45,42 19,42" fill="#f59e0b" fillOpacity="0.16" stroke={`url(#${gradCore})`} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="32,26 37.5,37.5 26.5,37.5" fill="none" stroke="#fef08a" strokeOpacity="0.6" strokeWidth="1" strokeLinejoin="round" />
        {/* Detection blip */}
        <circle cx="44" cy="20" r="2.7" fill="#22d3ee" />
        <circle cx="44" cy="20" r="4.8" fill="none" stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="0.9" />
      </svg>
    );
  }

  if (id === "sala_circular") {
    // 5 structural columns around sovereign center
    const cols = 5;
    const angles = Array.from({ length: cols }, (_, i) => (-90 + i * (360 / cols)) * (Math.PI / 180));
    return (
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full block"
        role="img"
        aria-label="Selo oficial Sala Circular (sala_circular)"
      >
        <defs>
          <radialGradient id={gradBg} cx="50%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#0a292b" />
            <stop offset="68%" stopColor="#071316" />
            <stop offset="100%" stopColor="#04080a" />
          </radialGradient>
          <linearGradient id={gradStroke} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill={`url(#${gradBg})`} stroke={`url(#${gradStroke})`} strokeWidth="1.8" />
        {/* Outer circular arena ring */}
        <circle cx="32" cy="32" r="23" fill="none" stroke="#22d3ee" strokeOpacity="0.32" strokeWidth="1" />
        {/* 5 structural column nodes + radial spokes */}
        {angles.map((a, idx) => {
          const xOuter = 32 + Math.cos(a) * 20;
          const yOuter = 32 + Math.sin(a) * 20;
          const xInner = 32 + Math.cos(a) * 11;
          const yInner = 32 + Math.sin(a) * 11;
          return (
            <g key={idx}>
              <line x1={xInner} y1={yInner} x2={xOuter} y2={yOuter} stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx={xOuter} cy={yOuter} r="3.4" fill="#082428" stroke={idx === 0 ? "#67e8f9" : "#34d399"} strokeWidth="1.6" />
              <circle cx={xOuter} cy={yOuter} r="1.2" fill={idx === 0 ? "#cffafe" : "#6ee7b7"} />
            </g>
          );
        })}
        {/* Inner regulation pentagon */}
        <polygon
          points={angles.map((a) => `${(32 + Math.cos(a) * 20).toFixed(1)},${(32 + Math.sin(a) * 20).toFixed(1)}`).join(" ")}
          fill="none"
          stroke="#67e8f9"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        {/* Sovereign Center Ring & Core */}
        <circle cx="32" cy="32" r="9.5" fill="#082226" stroke={`url(#${gradStroke})`} strokeWidth="1.8" />
        <circle cx="32" cy="32" r="4" fill="#67e8f9" fillOpacity="0.9" />
      </svg>
    );
  }

  if (id === "camara_compressao") {
    return (
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full block"
        role="img"
        aria-label="Selo oficial Câmara de Compressão (camara_compressao)"
      >
        <defs>
          <radialGradient id={gradBg} cx="50%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#092d29" />
            <stop offset="68%" stopColor="#061412" />
            <stop offset="100%" stopColor="#030908" />
          </radialGradient>
          <linearGradient id={gradStroke} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#99f6e4" />
            <stop offset="50%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill={`url(#${gradBg})`} stroke={`url(#${gradStroke})`} strokeWidth="1.8" />
        {/* Outer octagonal chamber frame */}
        <polygon
          points="21,10 43,10 54,21 54,43 43,54 21,54 10,43 10,21"
          fill="none"
          stroke="#2dd4bf"
          strokeOpacity="0.38"
          strokeWidth="1.3"
        />
        {/* 4 Inward compression chevrons */}
        <path d="M26 14l6 6 6-6" fill="none" stroke="#99f6e4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 50l6-6 6 6" fill="none" stroke="#99f6e4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 26l6 6-6 6" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 26l-6 6 6 6" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Compressed Axiom Core Diamond */}
        <polygon points="32,21 43,32 32,43 21,32" fill="#0f3d38" stroke={`url(#${gradStroke})`} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="32,27 37,32 32,37 27,32" fill="#99f6e4" fillOpacity="0.92" />
      </svg>
    );
  }

  if (id === "malha_12_pontos") {
    // 6 Fixadores (solid hexagon anchors) + 6 Pontes (rotated luminous bridges)
    const fixers = Array.from({ length: 6 }, (_, i) => {
      const a = (-90 + i * 60) * (Math.PI / 180);
      return { x: 32 + Math.cos(a) * 21, y: 32 + Math.sin(a) * 21 };
    });
    const bridges = Array.from({ length: 6 }, (_, i) => {
      const a = (-60 + i * 60) * (Math.PI / 180);
      return { x: 32 + Math.cos(a) * 14.5, y: 32 + Math.sin(a) * 14.5 };
    });

    return (
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full block"
        role="img"
        aria-label="Selo oficial Malha dos 12 Pontos (malha_12_pontos)"
      >
        <defs>
          <radialGradient id={gradBg} cx="50%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#1e1336" />
            <stop offset="68%" stopColor="#0d0917" />
            <stop offset="100%" stopColor="#05030a" />
          </radialGradient>
          <linearGradient id={gradStroke} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill={`url(#${gradBg})`} stroke={`url(#${gradStroke})`} strokeWidth="1.8" />
        {/* Outer fixer ring */}
        <polygon
          points={fixers.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}
          fill="none"
          stroke="#a78bfa"
          strokeOpacity="0.48"
          strokeWidth="1.1"
        />
        {/* Inner bridge ring */}
        <polygon
          points={bridges.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}
          fill="none"
          stroke="#22d3ee"
          strokeOpacity="0.48"
          strokeWidth="1"
        />
        {/* Cross connections between fixers & adjacent bridges */}
        {fixers.map((f, i) => {
          const b1 = bridges[i];
          const b2 = bridges[(i + 5) % 6];
          return (
            <g key={i} stroke="#c4b5fd" strokeOpacity="0.34" strokeWidth="0.85">
              <line x1={f.x} y1={f.y} x2={b1.x} y2={b1.y} />
              <line x1={f.x} y1={f.y} x2={b2.x} y2={b2.y} />
            </g>
          );
        })}
        {/* 6 Bridge nodes (Pontes - cyan diamonds) */}
        {bridges.map((b, i) => (
          <polygon
            key={`b-${i}`}
            points={`${b.x},${(b.y - 2.4).toFixed(1)} ${(b.x + 2.4).toFixed(1)},${b.y} ${b.x},${(b.y + 2.4).toFixed(1)} ${(b.x - 2.4).toFixed(1)},${b.y}`}
            fill="#22d3ee"
            stroke="#083344"
            strokeWidth="0.6"
          />
        ))}
        {/* 6 Fixer nodes (Fixadores - solid violet anchors) */}
        {fixers.map((f, i) => (
          <circle key={`f-${i}`} cx={f.x} cy={f.y} r="3" fill="#ddd6fe" stroke="#6d28d9" strokeWidth="1.3" />
        ))}
        {/* Central equilibrium ring */}
        <circle cx="32" cy="32" r="5" fill="#0f0a1d" stroke={`url(#${gradStroke})`} strokeWidth="1.5" />
        <circle cx="32" cy="32" r="1.8" fill="#67e8f9" />
      </svg>
    );
  }

  // fosso — Controlled dissipation aperture
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-full h-full block"
      role="img"
      aria-label="Selo oficial Fosso (fosso)"
    >
      <defs>
        <radialGradient id={gradBg} cx="50%" cy="50%" r="54%">
          <stop offset="0%" stopColor="#040206" />
          <stop offset="48%" stopColor="#1b0a18" />
          <stop offset="100%" stopColor="#09040a" />
        </radialGradient>
        <linearGradient id={gradStroke} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f9a8d4" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill={`url(#${gradBg})`} stroke={`url(#${gradStroke})`} strokeWidth="1.8" />
      {/* Concentric descending funnel rings */}
      <circle cx="32" cy="32" r="22.5" fill="none" stroke="#f472b6" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="6 3" />
      <circle cx="32" cy="32" r="16.5" fill="none" stroke="#c084fc" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="4 2.5" />
      <circle cx="32" cy="32" r="11" fill="#050208" stroke="#ec4899" strokeOpacity="0.72" strokeWidth="1.3" />
      {/* Controlled dissipation spiral/drain arcs */}
      <path d="M32 10 A18 18 0 0 1 49 26" fill="none" stroke="#f9a8d4" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M54 32 A18 18 0 0 1 38 49" fill="none" stroke="#c084fc" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M32 54 A18 18 0 0 1 15 38" fill="none" stroke="#f472b6" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10 32 A18 18 0 0 1 26 15" fill="none" stroke="#a855f7" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
      {/* Void core + clean downward arrow hint */}
      <circle cx="32" cy="32" r="6" fill="#020103" stroke="#a855f7" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M29 30.5 L32 34 L35 30.5" fill="none" stroke="#f9a8d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

interface StructureSealProps {
  structureId: StructureSealId | string | number | null | undefined;
  size?: StructureSealSize;
  showFrame?: boolean;
  className?: string;
}

export const StructureSeal: React.FC<StructureSealProps> = ({
  structureId,
  size = "sm",
  showFrame = true,
  className = "",
}) => {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, "");
  const normalized = normalizeStructureSealId(structureId);
  if (!normalized) return null;

  const meta = STRUCTURE_SEAL_META[normalized];
  const sizeCls = SIZE_CLASSES[size];

  return (
    <span
      data-structure-id={meta.id}
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden select-none ${sizeCls} ${
        showFrame ? `border ${meta.ringClass} shadow-inner` : ""
      } ${className}`}
      title={`${meta.name} (${meta.id}) — ${meta.role} · "${meta.question}"`}
    >
      <SealGlyph id={meta.id} uid={uid} />
    </span>
  );
};

interface StructureSealsStripProps {
  onSelectStep?: (stepIndex: number) => void;
  activeStepIndex?: number;
  compact?: boolean;
}

export const StructureSealsStrip: React.FC<StructureSealsStripProps> = ({
  onSelectStep,
  activeStepIndex,
  compact = false,
}) => {
  return (
    <div className={`grid grid-cols-2 sm:grid-cols-5 ${compact ? "gap-2" : "gap-2.5"}`}>
      {STRUCTURE_SEALS_ORDER.map((id) => {
        const meta = STRUCTURE_SEAL_META[id];
        const isActive = activeStepIndex === meta.stepIndex;
        const inner = (
          <>
            <StructureSeal structureId={id} size={compact ? "sm" : "md"} />
            <div className="min-w-0 text-center space-y-0.5">
              <div className={`text-[10.5px] font-mono font-bold leading-tight ${meta.accentTextClass}`}>
                {meta.stepNumber}. {meta.shortName}
              </div>
              <div className="text-[9px] font-mono text-slate-400 leading-tight truncate max-w-full">
                {meta.id}
              </div>
            </div>
          </>
        );

        const baseCls = `flex flex-col items-center justify-center gap-1.5 rounded-lg border transition-colors ${
          compact ? "p-2" : "p-2.5"
        } ${
          isActive
            ? `${meta.bgTintClass} ${meta.ringClass}`
            : "bg-black/40 border-white/10 hover:border-white/25 hover:bg-white/5"
        }`;

        if (onSelectStep) {
          return (
            <button
              key={id}
              type="button"
              data-structure-id={meta.id}
              onClick={() => onSelectStep(meta.stepIndex)}
              className={`${baseCls} cursor-pointer`}
              title={`Abrir ${meta.name} (${meta.id}) — ${meta.question}`}
            >
              {inner}
            </button>
          );
        }

        return (
          <div key={id} data-structure-id={meta.id} className={baseCls}>
            {inner}
          </div>
        );
      })}
    </div>
  );
};

export default StructureSeal;
