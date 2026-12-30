import React from "react";

export type MarchaSymbolId = "M1" | "M2" | "M3" | "M4" | "M5" | "M6" | "M7" | "M8";

export interface MarchaSymbolMeta {
  id: MarchaSymbolId;
  name: string;
  motor: string;
  src: string;
  ringClass: string;
}

export const MARCHA_SYMBOL_META: Record<MarchaSymbolId, MarchaSymbolMeta> = {
  M1: {
    id: "M1",
    name: "Blindagem",
    motor: "0,49",
    src: "/assets/marchas/m1.png",
    ringClass: "border-cyan-400/35 bg-[#090d11]",
  },
  M2: {
    id: "M2",
    name: "Sustentação",
    motor: "0,56",
    src: "/assets/marchas/m2.png",
    ringClass: "border-emerald-400/35 bg-[#080e0b]",
  },
  M3: {
    id: "M3",
    name: "Régua",
    motor: "0,66",
    src: "/assets/marchas/m3.png",
    ringClass: "border-teal-300/35 bg-[#090e10]",
  },
  M4: {
    id: "M4",
    name: "Estrutura",
    motor: "0,75",
    src: "/assets/marchas/m4.png",
    ringClass: "border-amber-400/35 bg-[#100c07]",
  },
  M5: {
    id: "M5",
    name: "Intervenção",
    motor: "1,81",
    src: "/assets/marchas/m5.png",
    ringClass: "border-purple-400/35 bg-[#0e0914]",
  },
  M6: {
    id: "M6",
    name: "Fluxo",
    motor: "2,42",
    src: "/assets/marchas/m6.png",
    ringClass: "border-sky-400/35 bg-[#080e12]",
  },
  M7: {
    id: "M7",
    name: "Compressão",
    motor: "2,57",
    src: "/assets/marchas/m7.png",
    ringClass: "border-orange-400/35 bg-[#110a08]",
  },
  M8: {
    id: "M8",
    name: "Vácuo",
    motor: "3,45",
    src: "/assets/marchas/m8.png",
    ringClass: "border-yellow-200/35 bg-[#0d0c09]",
  },
};

export function normalizeMarchaId(raw?: string | null): MarchaSymbolId | null {
  if (!raw) return null;
  const match = String(raw).toUpperCase().match(/\bM([1-8])\b/);
  if (match) {
    return `M${match[1]}` as MarchaSymbolId;
  }
  return null;
}

interface MarchaSymbolProps {
  id?: string | null;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  showFrame?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<MarchaSymbolProps["size"]>, string> = {
  xs: "w-6 h-6 p-0.5 rounded-md",
  sm: "w-9 h-9 p-0.5 rounded-lg",
  md: "w-12 h-12 p-1 rounded-xl",
  lg: "w-16 h-16 p-1 rounded-xl",
};

export const MarchaSymbol: React.FC<MarchaSymbolProps> = ({
  id,
  size = "sm",
  className = "",
  showFrame = true,
}) => {
  const normalized = normalizeMarchaId(id);
  if (!normalized) return null;

  const meta = MARCHA_SYMBOL_META[normalized];
  const sizeCls = SIZE_CLASSES[size];

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden select-none ${sizeCls} ${
        showFrame ? `border ${meta.ringClass} shadow-inner` : ""
      } ${className}`}
      title={`${meta.id} — ${meta.name} (motor normalizado ~${meta.motor}, distinto de λ e λ′)`}
    >
      <img
        src={meta.src}
        alt={`Símbolo oficial ${meta.id} — ${meta.name} (motor normalizado ${meta.motor})`}
        className="w-full h-full object-contain block"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
      />
    </span>
  );
};

export default MarchaSymbol;
