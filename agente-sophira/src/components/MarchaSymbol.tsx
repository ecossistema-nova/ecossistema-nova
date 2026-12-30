import React from 'react';
import { MARCHA_SYMBOLS } from '../data/novaStructures';
import { MarchaType } from '../types';

interface MarchaSymbolProps {
  id?: string | null;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  showFrame?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<MarchaSymbolProps['size']>, string> = {
  xs: 'w-6 h-6 p-0.5 rounded-md',
  sm: 'w-9 h-9 p-0.5 rounded-lg',
  md: 'w-12 h-12 p-1 rounded-xl',
  lg: 'w-16 h-16 p-1 rounded-xl',
};

function normalizeMarchaId(raw?: string | null): MarchaType | null {
  if (!raw) return null;
  const match = String(raw).toUpperCase().match(/\bM([1-8])\b/);
  return match ? (`M${match[1]}` as MarchaType) : null;
}

export const MarchaSymbol: React.FC<MarchaSymbolProps> = ({
  id,
  size = 'sm',
  className = '',
  showFrame = true,
}) => {
  const normalized = normalizeMarchaId(id);
  if (!normalized) return null;
  const spec = MARCHA_SYMBOLS[normalized];

  return (
    <span
      data-marcha-symbol={spec.id}
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden select-none ${SIZE_CLASSES[size]} ${
        showFrame ? `border ${spec.ringClass} shadow-inner` : ''
      } ${className}`}
      title={`${spec.id} — ${spec.name} (motor normalizado ~${spec.motor}, distinto de λ e λ′)`}
    >
      <img
        src={spec.src}
        alt={`Símbolo oficial ${spec.id} — ${spec.name} (motor normalizado ${spec.motor})`}
        className="w-full h-full object-contain block"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
};
