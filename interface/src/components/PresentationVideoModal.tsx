import React, { useEffect, useRef } from "react";
import { X, Sparkles, Download } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const PRESENTATION_VIDEO_SRC = "/assets/aistudio/apresenta__o_curta_da_RRC_659c4b95.mp4";

export interface PresentationVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToSection?: (sectionId: string) => void;
}

export const PresentationVideoModal: React.FC<PresentationVideoModalProps> = ({
  isOpen,
  onClose
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const stopAndResetVideo = () => {
    const el = videoRef.current;
    if (el) {
      el.pause();
      try {
        el.currentTime = 0;
      } catch {
        // Ignore if metadata is not loaded yet
      }
    }
  };

  const handleClose = () => {
    stopAndResetVideo();
    onClose();
  };

  useEffect(() => {
    if (!isOpen) {
      stopAndResetVideo();
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopAndResetVideo();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      stopAndResetVideo();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="presentation-video-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            handleClose();
          }
        }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-2 sm:p-4 cursor-pointer"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg max-h-[94vh] bg-slate-950 border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col cursor-default"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-2 px-4 py-3 bg-black/80 border-b border-white/10 text-white shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-2.5 h-2.5 rounded-full bg-nova-cyan animate-pulse shrink-0" />
              <div className="flex items-center gap-2 min-w-0">
                <span
                  id="presentation-video-modal-title"
                  className="font-mono text-xs text-nova-cyan font-bold uppercase tracking-wider flex items-center gap-1.5 truncate"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Apresentação N.O.V.A.</span>
                </span>
                <span className="text-slate-500 text-xs font-mono hidden sm:inline">•</span>
                <span className="text-xs text-slate-300 font-mono hidden sm:inline shrink-0">
                  1 min 20 s
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar vídeo de apresentação"
              title="Fechar Apresentação (ESC)"
              className="px-2.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 hover:text-white border border-rose-500/40 hover:border-rose-500/70 transition-all flex items-center gap-1.5 font-mono text-xs font-bold cursor-pointer shrink-0"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
              <span>FECHAR</span>
            </button>
          </div>

          {/* Portrait 9:16 Video Stage */}
          <div className="flex-1 min-h-0 flex items-center justify-center bg-black p-3 sm:p-4 overflow-hidden">
            <video
              ref={videoRef}
              src={PRESENTATION_VIDEO_SRC}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label="Apresentação curta do Ecossistema N.O.V.A. e da Relatividade Reflexiva da Coerência (RRC)"
              className="max-h-[70vh] max-w-full w-auto aspect-[9/16] rounded-xl bg-black shadow-[0_0_40px_rgba(6,182,212,0.12)] border border-white/10 object-contain"
            >
              Seu navegador não suporta a reprodução de vídeo HTML5.{" "}
              <a
                href={PRESENTATION_VIDEO_SRC}
                className="text-nova-cyan underline"
              >
                Baixar o vídeo de apresentação
              </a>
              .
            </video>
          </div>

          {/* Footer Bar */}
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-black/85 border-t border-white/10 shrink-0">
            <span className="text-[11px] font-sans text-slate-300 truncate">
              Apresentação curta da RRC · Formato vertical (9:16)
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={PRESENTATION_VIDEO_SRC}
                download="apresentacao-curta-rrc-nova.mp4"
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-mono text-slate-200 flex items-center gap-1.5 transition-colors"
                title="Baixar arquivo de vídeo MP4"
              >
                <Download className="w-3.5 h-3.5 text-nova-cyan" />
                <span>Baixar</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 hover:text-white border border-rose-500/40 transition-colors text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer"
                title="Sair do vídeo"
              >
                <X className="w-3.5 h-3.5" />
                <span>Sair</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PresentationVideoModal;
