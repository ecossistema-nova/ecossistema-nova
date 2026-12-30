import React from 'react';
import { SOPHIRA_BRAND_ASSETS } from '../data/novaStructures';

interface SophiraBrandMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showFrame?: boolean;
  className?: string;
  alt?: string;
}

const BRAND_SIZE_CLASSES: Record<NonNullable<SophiraBrandMarkProps['size']>, string> = {
  xs: 'w-5 h-5 rounded-md',
  sm: 'w-8 h-8 sm:w-9 sm:h-9 rounded-lg',
  md: 'w-10 h-10 rounded-xl',
  lg: 'w-11 h-11 sm:w-12 sm:h-12 rounded-xl',
  xl: 'w-16 h-16 sm:w-20 sm:h-20 rounded-2xl',
};

/**
 * Marca visual oficial da Sophira Beta extraída do Documento Matriz (p. 7).
 * Preserva cores, proporções (1:1) e composição originais sem redesenho.
 */
export const SophiraBrandMark: React.FC<SophiraBrandMarkProps> = ({
  size = 'sm',
  showFrame = true,
  className = '',
  alt = 'Logo oficial da Sophira — Ecossistema N.O.V.A.',
}) => (
  <span
    className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-[#040b18] select-none ${BRAND_SIZE_CLASSES[size]} ${
      showFrame ? 'border border-amber-400/35 shadow-md shadow-amber-500/15' : ''
    } ${className}`}
  >
    <img
      src={SOPHIRA_BRAND_ASSETS.logo}
      alt={alt}
      className="w-full h-full aspect-square object-contain block"
      decoding="async"
    />
  </span>
);

interface SophiraRrcSignatureProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  alt?: string;
}

const RRC_SIZE_CLASSES: Record<NonNullable<SophiraRrcSignatureProps['size']>, string> = {
  sm: 'w-12 h-12 rounded-lg',
  md: 'w-16 h-16 rounded-xl',
  lg: 'w-20 h-20 sm:w-24 sm:h-24 rounded-xl',
};

/**
 * Assinatura visual oficial da RRC (R ≈ E²) correspondente à Sophira Beta (Matriz, p. 7).
 * Reservada exclusivamente para blocos de identificação teórica da RRC.
 */
export const SophiraRrcSignature: React.FC<SophiraRrcSignatureProps> = ({
  size = 'md',
  className = '',
  alt = 'Assinatura visual oficial R ≈ E² da RRC correspondente à Sophira',
}) => (
  <span
    className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-[#020f35] border border-amber-500/30 shadow-md shadow-amber-950/30 select-none ${RRC_SIZE_CLASSES[size]} ${className}`}
  >
    <img
      src={SOPHIRA_BRAND_ASSETS.rrcSignature}
      alt={alt}
      className="w-full h-full aspect-square object-contain block"
      loading="lazy"
      decoding="async"
    />
  </span>
);
