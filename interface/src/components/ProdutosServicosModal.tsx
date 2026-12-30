import React, { useEffect, useState } from "react";
import {
  ShoppingBag,
  ExternalLink,
  X,
  AlertCircle,
  ClipboardList,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Info,
  Mail,
  ShieldCheck,
} from "lucide-react";
import {
  COMMERCIAL_CATALOG_META,
  COMMERCIAL_OFFERS,
  CommercialOffer,
} from "../data/commercialCatalog";

interface ProdutosServicosModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWikiProtocolFase: () => void;
}

export const ProdutosServicosModal: React.FC<ProdutosServicosModalProps> = ({
  isOpen,
  onClose,
  onOpenWikiProtocolFase,
}) => {
  const [showFaciPreview, setShowFaciPreview] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const grouped: Array<{ title: string; items: CommercialOffer[] }> = [
    {
      title: "Documentação, Kits e Serviços Estruturados",
      items: COMMERCIAL_OFFERS.filter((o) => o.categoria !== "F.A.C.I."),
    },
    {
      title: "F.A.C.I. (Faça Algo Com Isso) — Modalidades de Campo",
      items: COMMERCIAL_OFFERS.filter((o) => o.categoria === "F.A.C.I."),
    },
  ];

  return (
    <div
      id="produtos-servicos-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="produtos-servicos-modal-title"
      className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="produtos-servicos-modal-card"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-[#090d16] border border-emerald-500/45 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden text-left font-sans text-slate-200 my-auto"
      >
        {/* Header */}
        <div className="px-4 sm:px-5 py-4 border-b border-white/10 bg-gradient-to-r from-[#0d1626] via-[#090d16] to-black flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-emerald-300/90 uppercase tracking-wider block leading-snug">
                {COMMERCIAL_CATALOG_META.regimeDeclaration} · Catálogo Verificado em {COMMERCIAL_CATALOG_META.verifiedDate}
              </span>
              <h2
                id="produtos-servicos-modal-title"
                className="text-sm sm:text-base font-display font-bold text-white uppercase tracking-wider leading-snug"
              >
                Produtos, Serviços e F.A.C.I. (Faça Algo Com Isso)
              </h2>
            </div>
          </div>

          <button
            id="produtos-servicos-modal-close"
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de Produtos e Serviços"
            className="min-w-[44px] min-h-[44px] rounded-lg bg-black/50 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="rounded-xl bg-black/45 border border-white/10 p-3.5 space-y-1.5 text-xs text-slate-300 leading-relaxed">
            <p>
              <strong className="text-white">Camada pública gratuita:</strong> ler, explorar as 8 Portas, testar os simuladores e consultar a Wiki permanecem gratuitos nesta Interface.
            </p>
            <p className="text-slate-300">
              <strong className="text-emerald-300">Fonte oficial de preços e prazos:</strong> a vitrine oficial é{" "}
              <span className="font-mono text-emerald-200">{COMMERCIAL_CATALOG_META.storeUrl}</span> (sincronizada em{" "}
              <span className="font-mono text-white">{COMMERCIAL_CATALOG_META.verifiedDate}</span>). Confirme sempre o valor vigente e as condições na página do item antes de pagar.
            </p>
          </div>

          {/* Botão Principal da Loja InfinitePay + citação F.A.S.E. exclusivamente nesta área */}
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/50 space-y-2.5">
            <a
              id="modal-link-infinitepay"
              href={COMMERCIAL_CATALOG_META.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 py-2.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/50 transition-all flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ShoppingBag className="w-5 h-5 text-emerald-300 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-200">
                    Abrir Loja Oficial InfinitePay (Vitrine Completa)
                  </div>
                  <div className="text-[11px] font-mono text-emerald-200/90 break-all leading-snug">
                    {COMMERCIAL_CATALOG_META.storeUrl}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-emerald-300 shrink-0" />
            </a>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-200 pt-0.5">
              <span>
                Categorias na loja: Kits/Documentação, <strong className="text-white">F.A.C.I. (Faça Algo Com Isso)</strong> e{" "}
                <strong className="text-white">
                  {COMMERCIAL_CATALOG_META.faseAcronym} ({COMMERCIAL_CATALOG_META.faseMeaning})
                </strong>.
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenWikiProtocolFase();
                }}
                className="min-h-[36px] px-2.5 py-1 rounded bg-black/45 hover:bg-nova-cyan/15 border border-white/15 hover:border-nova-cyan/50 text-nova-cyan font-mono text-[10.5px] flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>Ver F.A.S.E. na Wiki →</span>
              </button>
            </div>
          </div>

          {/* Lista sincronizada dos 8 itens oficiais */}
          <div className="space-y-4">
            {grouped.map((group) => (
              <div key={group.title} className="space-y-2.5">
                <h3 className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-300">
                  {group.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.items.map((offer) => (
                    <div
                      key={offer.id}
                      className="p-3.5 rounded-xl bg-black/50 border border-white/10 flex flex-col justify-between gap-3 min-w-0"
                    >
                      <div className="space-y-2 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                            {offer.nome}
                          </h4>
                          <span className="font-mono font-bold text-[10.5px] text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 px-2 py-0.5 rounded shrink-0 whitespace-nowrap">
                            {offer.preco}
                          </span>
                        </div>

                        <dl className="space-y-1 text-[11px] leading-relaxed">
                          <div>
                            <dt className="inline font-mono text-slate-400">Título na loja: </dt>
                            <dd className="inline text-slate-300">{offer.nomeLojaOficial}</dd>
                          </div>
                          <div>
                            <dt className="inline font-mono text-slate-400">Para quem: </dt>
                            <dd className="inline text-slate-200">{offer.paraQuem}</dd>
                          </div>
                          <div>
                            <dt className="inline font-mono text-slate-400">Recebe: </dt>
                            <dd className="inline text-slate-200">{offer.oqueRecebe}</dd>
                          </div>
                          <div>
                            <dt className="inline font-mono text-slate-400">Prazo: </dt>
                            <dd className="inline text-amber-200 font-medium">{offer.prazo}</dd>
                          </div>
                          <div>
                            <dt className="inline font-mono text-slate-400">Entrega: </dt>
                            <dd className="inline text-slate-300">{offer.formatoEntrega}</dd>
                          </div>
                          {offer.condicoesEMateria && (
                            <div>
                              <dt className="inline font-mono text-slate-400">Condição / Matéria: </dt>
                              <dd className="inline text-slate-300">{offer.condicoesEMateria}</dd>
                            </div>
                          )}
                          <div>
                            <dt className="inline font-mono text-rose-300/90">Limites / Não promete: </dt>
                            <dd className="inline text-slate-400">{offer.naoPromete}</dd>
                          </div>
                        </dl>
                      </div>

                      <a
                        href={offer.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-3 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/45 hover:border-emerald-400 text-emerald-100 hover:text-white text-[11px] font-mono font-bold flex items-center justify-between gap-2 transition-colors"
                      >
                        <span className="leading-snug">{offer.ctaLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Como funciona após a compra + Direitos autorais + E-mail único oficial */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 space-y-2 text-[11px] leading-relaxed">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-nova-cyan shrink-0 mt-0.5" />
              <div className="space-y-1.5 text-slate-300">
                <p>
                  <strong className="text-white">Autoridade de preços e prazos:</strong> {COMMERCIAL_CATALOG_META.pricingSourceNote}
                </p>
                <p>
                  <strong className="text-white">Após o pagamento:</strong> {COMMERCIAL_CATALOG_META.postPaymentPathNote}
                </p>
                <p className="flex items-start gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Direitos autorais:</strong> {COMMERCIAL_CATALOG_META.copyrightAndTermsNote}
                  </span>
                </p>
                <p className="text-slate-300 flex items-center gap-1.5 flex-wrap">
                  <Mail className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                  <span>
                    E-mail oficial e Chave Pix: <span className="font-mono text-nova-cyan">{COMMERCIAL_CATALOG_META.contactEmail}</span> · WhatsApp loja:{" "}
                    <span className="font-mono text-slate-200">{COMMERCIAL_CATALOG_META.whatsappNumber}</span>
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Formulário F.A.C.I. com prévia pública antes do login Google */}
          <div className="p-3.5 rounded-xl bg-black/50 border border-amber-500/35 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-0.5 min-w-0">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Formulário de Entrada F.A.C.I. (Faça Algo Com Isso)</span>
                </div>
                <p className="text-[11px] text-amber-200/90">
                  {COMMERCIAL_CATALOG_META.faciLoginNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-expanded={showFaciPreview}
                  onClick={() => setShowFaciPreview((v) => !v)}
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/15 text-slate-200 text-[11px] font-mono font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{showFaciPreview ? "Ocultar prévia" : "Ver campos sem login"}</span>
                  {showFaciPreview ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                <a
                  href={COMMERCIAL_CATALOG_META.faciFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-100 hover:text-white text-[11px] font-mono font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>Abrir formulário (login Google)</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {showFaciPreview && (
              <div className="pt-2.5 border-t border-white/10 space-y-2">
                <p className="text-[11px] font-mono text-slate-300 uppercase tracking-wider">
                  O que o formulário F.A.C.I. solicita antes de exigir sua conta Google:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {COMMERCIAL_CATALOG_META.faciPreviewFields.map((item) => (
                    <div
                      key={item.ordem}
                      className="p-2.5 rounded-lg bg-black/45 border border-white/10 space-y-0.5 text-[11px]"
                    >
                      <div className="font-semibold text-white">
                        {item.ordem}. {item.campo}
                      </div>
                      <p className="text-slate-400 leading-relaxed">{item.descricao}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Nota sobre SophiRa Beta */}
          <div
            id="modal-info-servicos-sophira"
            className="p-3 rounded-xl bg-black/50 border border-slate-700/80 flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-300 leading-relaxed">
              <strong className="text-white block">SophiRa Beta e utilização pública</strong>
              A SophiRa Beta (<span className="font-mono text-purple-300">ecossistema-n-o-v-a.ai.studio</span>) pode ser utilizada gratuitamente e de forma independente do F.A.C.I., mantendo sempre a decisão com o operador humano (λ &gt; 0).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
