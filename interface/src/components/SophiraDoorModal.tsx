import React, { useEffect, useRef } from "react";
import { ArrowRight, Bot, ExternalLink, Shield, X } from "lucide-react";
import { BRAND_ASSETS } from "../config/brandAssets";

interface SophiraDoorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSophiraIntegrated: () => void;
  sophiraBetaUrl?: string;
}

export const SophiraDoorModal: React.FC<SophiraDoorModalProps> = ({
  isOpen,
  onClose,
  onOpenSophiraIntegrated,
  sophiraBetaUrl = "https://ecossistema-n-o-v-a.ai.studio/",
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const modalEl = modalRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusFirst = () => {
      if (!modalEl) return;
      const firstFocusable = modalEl.querySelector<HTMLElement>(
        "#sophira-door-open-integrated"
      ) || modalEl.querySelector<HTMLElement>(focusableSelector);
      firstFocusable?.focus();
    };
    const timer = window.setTimeout(focusFirst, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "Tab" && modalEl) {
        const focusables = Array.from(
          modalEl.querySelectorAll(focusableSelector)
        ).filter((el): el is HTMLElement => el instanceof HTMLElement && el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey) {
          if (document.activeElement === first || !modalEl.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modalEl.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sophira-door-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        id="sophira-door-modal"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-[#0b1120] border border-nova-purple/50 shadow-[0_24px_70px_rgba(0,0,0,0.9)] overflow-hidden text-left font-sans"
      >
        <header className="px-5 py-4 bg-slate-950/80 border-b border-white/10 flex items-start justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider text-nova-purple font-bold">
              <Bot className="w-4 h-4 shrink-0" />
              <span>Porta única · Sophira</span>
            </div>
            <h2
              id="sophira-door-title"
              className="text-base sm:text-lg font-display font-bold text-white"
            >
              Qual superfície da Sophira você deseja abrir?
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar escolha da Sophira"
            className="min-h-[36px] min-w-[36px] p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="p-5 space-y-3">
          <p className="text-xs text-slate-300 leading-relaxed">
            As duas superfícies pertencem ao mesmo ecossistema N.O.V.A., mas são <strong className="text-white">distintas</strong> e não idênticas. Ambas operam sob assistência simulada (<span className="font-mono">λ → 0</span>), mantendo a decisão com você (<span className="font-mono">λ &gt; 0</span>).
          </p>

          <button
            id="sophira-door-open-integrated"
            type="button"
            onClick={() => {
              onClose();
              onOpenSophiraIntegrated();
            }}
            className="w-full p-4 rounded-xl bg-nova-purple/15 hover:bg-nova-purple/25 border border-nova-purple/50 hover:border-nova-purple text-left transition-colors cursor-pointer flex items-center justify-between gap-3 group"
          >
            <div className="flex items-start gap-3 min-w-0">
              <img
                src={BRAND_ASSETS.interfaceLogo}
                alt="Interface N.O.V.A."
                width={40}
                height={40}
                className="w-10 h-10 aspect-square rounded-full object-contain bg-[#040712] ring-1 ring-cyan-400/35 shrink-0 select-none mt-0.5"
              />
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-display font-bold text-white">
                    Sophira integrada
                  </span>
                  <span className="text-[10px] font-mono text-purple-200/90">
                    nesta interface
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-snug">
                  Conversa dentro da Interface N.O.V.A., conectada aos parâmetros locais do painel, módulos e Atlas.
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-nova-purple shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <a
            id="sophira-door-open-beta"
            href={sophiraBetaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full p-4 rounded-xl bg-slate-950/60 hover:bg-cyan-950/30 border border-cyan-500/40 hover:border-nova-cyan text-left transition-colors flex items-center justify-between gap-3 group"
          >
            <div className="flex items-start gap-3 min-w-0">
              <img
                src={BRAND_ASSETS.sophiraBetaLogo}
                alt="SophiRa Beta externa"
                width={40}
                height={40}
                className="w-10 h-10 aspect-square rounded-full object-contain bg-[#040712] ring-1 ring-amber-400/40 shrink-0 select-none mt-0.5"
              />
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-display font-bold text-white">
                    Sophira Beta externa
                  </span>
                  <span className="text-[10px] font-mono text-cyan-200/90">
                    nova aba
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-snug">
                  Aplicação externa independente (<span className="font-mono text-slate-200">ecossistema-n-o-v-a.ai.studio</span>), fora desta página.
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-nova-cyan shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <div className="pt-2 border-t border-white/10 space-y-1.5 text-[11px] text-slate-400">
            <div className="flex items-start gap-2">
              <Shield className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span>
                Nenhuma superfície substitui julgamento humano, ciência validada ou acompanhamento profissional.
              </span>
            </div>
            <p className="pl-5 text-[10.5px] text-slate-400/95 leading-snug">
              <strong className="text-slate-300">Privacidade:</strong> parâmetros e cenários salvos ficam no <span className="font-mono">localStorage</span> deste navegador; as mensagens enviadas no chat da Sophira integrada são encaminhadas ao backend e processadas por um provedor de IA (Google Gemini API) para gerar respostas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
