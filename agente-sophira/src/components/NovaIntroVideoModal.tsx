import React, { useEffect } from 'react';
import { PlayCircle, X } from 'lucide-react';

export const NOVA_INTRO_VIDEO_SRC =
  '/assets/aistudio/apresenta__o_curta_da_RRC_659c4b95_d8dff2a9.mp4';

interface NovaIntroVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NovaIntroVideoModal: React.FC<NovaIntroVideoModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nova-intro-video-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-slate-900 border border-amber-500/35 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <PlayCircle className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h2
                id="nova-intro-video-title"
                className="text-sm font-bold text-slate-100 leading-tight truncate"
              >
                Entenda o Ecossistema N.O.V.A.
              </h2>
              <p className="text-[11px] font-mono text-slate-400">
                Apresentação curta · 1 min 20 s
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar vídeo"
            className="min-h-[36px] min-w-[36px] rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 sm:p-4 bg-slate-950 flex items-center justify-center overflow-hidden">
          <div className="w-full max-h-[68vh] aspect-[9/16] rounded-xl overflow-hidden bg-black border border-slate-800/80 shadow-inner flex items-center justify-center">
            <video
              src={NOVA_INTRO_VIDEO_SRC}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="w-full h-full object-contain"
              aria-label="Apresentação curta da Relatividade Reflexiva da Coerência e do Ecossistema N.O.V.A."
            >
              Seu navegador não suporta a reprodução de vídeo.{' '}
              <a
                href={NOVA_INTRO_VIDEO_SRC}
                target="_blank"
                rel="noreferrer"
                className="text-amber-300 underline"
              >
                Abrir o vídeo diretamente
              </a>
              .
            </video>
          </div>
        </div>

        <div className="px-4 py-2.5 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400 shrink-0">
          <span>N.O.V.A. · Relatividade Reflexiva da Coerência</span>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
