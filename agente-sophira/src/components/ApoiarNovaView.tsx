import React, { useState } from 'react';
import { Heart, Copy, Check, ExternalLink, ShieldCheck, Info } from 'lucide-react';
import { APOIAR_NOVA_DATA } from '../data/novaTheoryData';

export const ApoiarNovaView: React.FC = () => {
  const [copiedPix, setCopiedPix] = useState(false);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(APOIAR_NOVA_DATA.chavePix);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 2500);
    } catch (err) {
      console.error('Erro ao copiar chave Pix:', err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5 py-2 sm:py-4 font-sans">
      {/* Cabeçalho Institucional */}
      <div className="rounded-2xl bg-slate-900/90 p-5 sm:p-7 border border-slate-800 shadow-lg space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold font-mono text-slate-100">
                {APOIAR_NOVA_DATA.titulo}
              </h2>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                Contribuição Voluntária
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
              {APOIAR_NOVA_DATA.descricao}
            </p>
          </div>
        </div>

        {/* Cartão Pix + QR Code */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-slate-800/80 items-center">
          {/* QR Code */}
          <div className="flex flex-col items-center justify-center p-5 rounded-xl bg-white border border-slate-700 shadow-md">
            <img
              src={APOIAR_NOVA_DATA.qrCodeAsset}
              alt="QR Code Pix para contribuir voluntariamente com o Ecossistema N.O.V.A."
              className="w-52 h-auto object-contain rounded-lg"
            />
          </div>

          {/* Dados da Chave Pix & Encaminhamento Interface N.O.V.A. Mínima */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Chave Pix (E-mail)
              </div>
              <div className="flex items-center justify-between gap-2 bg-slate-900 px-3 py-2.5 rounded-lg border border-slate-800">
                <code className="text-xs sm:text-sm font-mono font-bold text-amber-300 break-all">
                  {APOIAR_NOVA_DATA.chavePix}
                </code>
                <button
                  type="button"
                  onClick={handleCopyPix}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer shrink-0 border ${
                    copiedPix
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400'
                  }`}
                >
                  {copiedPix ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPix ? 'Copiada!' : 'Copiar'}</span>
                </button>
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                Beneficiário: <span className="text-slate-200">{APOIAR_NOVA_DATA.beneficiario}</span>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-cyan-950/25 border border-cyan-500/30 space-y-2.5">
              <div className="text-xs font-mono font-semibold text-cyan-200 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>Seção na Interface N.O.V.A. Mínima</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {APOIAR_NOVA_DATA.orientacaoInterfaceMinima}
              </p>
              <a
                href={APOIAR_NOVA_DATA.interfaceMinimaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-100 border border-cyan-400/50 font-mono font-semibold text-xs transition-colors"
              >
                <span>Ir para Interface N.O.V.A. Mínima</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Diretrizes de Voluntariedade e Separação F.A.C.I. / F.A.S.E. */}
        <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 space-y-2">
          <div className="text-xs font-mono font-bold text-slate-200 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Transparência & Condições de Acesso</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
            {APOIAR_NOVA_DATA.regras.map((regra, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <span>{regra}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
