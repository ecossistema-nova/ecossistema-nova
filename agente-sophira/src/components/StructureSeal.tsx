import React, { useState } from 'react';
import {
  NOVA_OPERATIONAL_STRUCTURES_MAP,
  NovaStructureId,
} from '../data/novaStructures';

interface StructureSealProps {
  structureId: NovaStructureId;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  showFrame?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<StructureSealProps['size']>, string> = {
  xs: 'w-6 h-6 p-0.5 rounded-md',
  sm: 'w-9 h-9 p-1 rounded-lg',
  md: 'w-12 h-12 p-1.5 rounded-xl',
  lg: 'w-16 h-16 p-2 rounded-xl',
};

const FallbackSealSvg: React.FC<{ structureId: NovaStructureId; className?: string }> = ({
  structureId,
  className = '',
}) => {
  switch (structureId) {
    case 'radar_delta':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.45" />
          <circle cx="16" cy="16" r="8" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" strokeOpacity="0.7" />
          <path d="M16 7.5 L23.5 21.5 H8.5 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="16" cy="17.5" r="1.8" fill="currentColor" />
        </svg>
      );
    case 'sala_circular':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.75" />
          <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="1.6" fill="currentColor" />
          <circle cx="16" cy="5.5" r="1.6" fill="currentColor" />
          <circle cx="25.9" cy="12.8" r="1.6" fill="currentColor" />
          <circle cx="22.1" cy="24.5" r="1.6" fill="currentColor" />
          <circle cx="9.9" cy="24.5" r="1.6" fill="currentColor" />
          <circle cx="6.1" cy="12.8" r="1.6" fill="currentColor" />
        </svg>
      );
    case 'camara_compressao':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect x="4.5" y="4.5" width="23" height="23" rx="3" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.45" />
          <rect x="9.5" y="9.5" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.8" />
          <path d="M5 5 L12 12 M27 5 L20 12 M5 27 L12 20 M27 27 L20 20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="14" y="14" width="4" height="4" fill="currentColor" transform="rotate(45 16 16)" />
        </svg>
      );
    case 'malha_12_pontos':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <polygon points="16,4 26.4,10 26.4,22 16,28 5.6,22 5.6,10" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.6" />
          <polygon points="16,9.5 21.6,12.7 21.6,19.3 16,22.5 10.4,19.3 10.4,12.7" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.85" />
          <line x1="16" y1="4" x2="16" y2="9.5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" />
          <line x1="26.4" y1="10" x2="21.6" y2="12.7" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" />
          <line x1="26.4" y1="22" x2="21.6" y2="19.3" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" />
          <line x1="16" y1="28" x2="16" y2="22.5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" />
          <line x1="5.6" y1="22" x2="10.4" y2="19.3" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" />
          <line x1="5.6" y1="10" x2="10.4" y2="12.7" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" />
          {[
            [16, 4], [26.4, 10], [26.4, 22], [16, 28], [5.6, 22], [5.6, 10],
            [16, 9.5], [21.6, 12.7], [21.6, 19.3], [16, 22.5], [10.4, 19.3], [10.4, 12.7],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx < 6 ? 1.6 : 1.35} fill="currentColor" />
          ))}
        </svg>
      );
    case 'fosso':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <path d="M5 10 H27" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.55" />
          <path d="M7.5 10 L11 23 H21 L24.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12.5 15 H19.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M16 15 V26 M13.5 23.5 L16 26.5 L18.5 23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

/**
 * Selo oficial das 5 Estruturas Operacionais do Ecossistema N.O.V.A.
 * Carrega os selos oficiais extraídos do Documento Matriz (p. 13) em /assets/selos/<structure_id>.png,
 * mantendo fallback vetorial apenas em caso de erro inesperado de rede.
 */
export const StructureSeal: React.FC<StructureSealProps> = ({
  structureId,
  size = 'sm',
  className = '',
  showFrame = true,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const spec = NOVA_OPERATIONAL_STRUCTURES_MAP[structureId];
  if (!spec) return null;

  return (
    <span
      data-structure-id={spec.structure_id}
      data-seal-source={imageFailed ? 'placeholder_svg' : 'official'}
      title={`${spec.nome} — ${spec.subtitulo} (${spec.structure_id})`}
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden select-none ${SIZE_CLASSES[size]} ${
        showFrame ? `border ${spec.borderClass} ${spec.bgClass}` : ''
      } ${spec.accentClass} ${className}`}
    >
      {!imageFailed ? (
        <img
          src={spec.officialSealPath}
          alt={`Selo oficial ${spec.nome} (${spec.structure_id})`}
          className="w-full h-full object-contain block"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <FallbackSealSvg structureId={spec.structure_id} />
      )}
    </span>
  );
};
