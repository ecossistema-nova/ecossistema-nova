import React, { useEffect } from "react";
import { Bot, X } from "lucide-react";
import { SharedInteropContextExporter } from "./SharedInteropContextExporter.tsx";
import { resolvePublicCanonicalUrl, SophiraSessionExportState } from "../interopData.ts";

interface UseWithAiModalProps {
  isOpen: boolean;
  onClose: () => void;
  sophiraSession?: SophiraSessionExportState;
  onOpenFullInterop: () => void;
}

export const UseWithAiModal: React.FC<UseWithAiModalProps> = ({
  isOpen,
  onClose,
  sophiraSession,
  onOpenFullInterop,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const canonicalUrl = resolvePublicCanonicalUrl(
    typeof window !== "undefined" ? window.location.origin : undefined
  );

  return (
    <div
      id="use-with-ai-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="use-with-ai-modal-title"
      className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="use-with-ai-modal-card"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#090d16] border border-nova-cyan/45 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden text-left font-sans text-slate-200 my-auto"
      >
        <div className="px-4 sm:px-5 py-3.5 border-b border-white/10 bg-gradient-to-r from-[#0b1628] via-[#090d16] to-black flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-nova-cyan/15 border border-nova-cyan/40 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-nova-cyan" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-nova-cyan uppercase tracking-wider block truncate">
                Interoperabilidade Externa · Sem chave de API
              </span>
              <h2
                id="use-with-ai-modal-title"
                className="text-sm sm:text-base font-display font-bold text-white uppercase tracking-wider truncate"
              >
                Use com sua IA
              </h2>
            </div>
          </div>

          <button
            id="use-with-ai-modal-close"
            type="button"
            onClick={onClose}
            aria-label="Fechar janela Use com sua IA"
            className="min-w-[44px] min-h-[44px] rounded-lg bg-black/50 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 max-h-[82vh] overflow-y-auto bg-black/25">
          <SharedInteropContextExporter
            platform="sophira"
            canonicalUrl={canonicalUrl}
            sophiraSession={sophiraSession}
            headingTitle="Use o N.O.V.A. com sua IA"
            headingSubtitle="Copie um contexto pronto (Essencial, Operacional ou Técnico) ou o link direto e cole no ChatGPT, Claude, Gemini ou NotebookLM."
            onOpenFullInterop={() => {
              onClose();
              onOpenFullInterop();
            }}
          />
        </div>
      </div>
    </div>
  );
};
