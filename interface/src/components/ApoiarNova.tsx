/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * APOIAR N.O.V.A.
 * Espaço de contribuição voluntária para manutenção e expansão do ecossistema N.O.V.A.
 */

import React, { useState } from "react";
import {
  Heart,
  Copy,
  Check,
  QrCode,
  UserCheck,
  ShieldCheck,
  Sparkles,
  KeyRound
} from "lucide-react";

export const PIX_APOIAR_DATA = {
  chave: "treorianova@gmail.com",
  tipoChave: "E-mail",
  destinatarioCompleto: "Matheus Alexandre Gomes Dutra da Silva",
  destinatarioComprovante: "MATHEUS ALEXANDRE GOMES D",
  qrCodePath: "/assets/aistudio/file_00000000c09c820e9183c32ac034f3ea_7627295c.png"
};

export const ApoiarNova: React.FC = () => {
  const [copiedPix, setCopiedPix] = useState(false);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_APOIAR_DATA.chave);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PIX_APOIAR_DATA.chave;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 2500);
    }
  };

  return (
    <div className="w-full max-w-[1280px] mx-auto space-y-6 text-left font-sans text-slate-200">
      {/* Cabeçalho Principal */}
      <div className="bg-gradient-to-br from-[#070b16] via-[#0d1424] to-[#080d18] border border-nova-border/90 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-nova-cyan/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Coluna Esquerda: Mensagem Oficial de Apoio */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[10px] font-mono font-bold uppercase tracking-widest">
              <Heart className="w-3.5 h-3.5 text-amber-400" />
              <span>CIRCULAÇÃO VOLUNTÁRIA • ECOSSISTEMA N.O.V.A.</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white tracking-wide">
              APOIAR N.O.V.A.
            </h1>

            <div className="space-y-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
              <p className="text-white font-medium">
                O N.O.V.A. é um ecossistema independente de investigação, desenvolvimento e aplicação da Relatividade Reflexiva da Coerência.
              </p>

              <p>
                Se você encontrou valor nas ideias, ferramentas, pesquisas ou experiências disponibilizadas pelo ecossistema, pode contribuir voluntariamente para apoiar sua continuidade e expansão.
              </p>

              <div className="p-4 rounded-xl bg-black/55 border border-amber-500/30 space-y-2">
                <p className="font-display font-bold text-amber-300 text-base tracking-wide flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Sua contribuição é livre.</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Qualquer valor é bem-vindo. O apoio não representa a compra de um produto ou serviço, mas uma contribuição espontânea para a manutenção e o desenvolvimento do N.O.V.A.
                </p>
              </div>
            </div>

            {/* Bloco Chave Pix + Botão de Copiar + Identificação do Destinatário */}
            <div className="space-y-3 pt-2">
              {/* Chave Pix com cópia em 1 clique */}
              <div className="p-4 rounded-xl bg-black/70 border border-nova-cyan/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
                <div className="space-y-1 min-w-0">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-nova-cyan flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Chave Pix ({PIX_APOIAR_DATA.tipoChave})</span>
                  </span>
                  <div className="font-mono text-sm sm:text-base font-bold text-white break-all select-all">
                    {PIX_APOIAR_DATA.chave}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPix}
                  className={`px-4 py-2.5 rounded-lg font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 active:scale-95 ${
                    copiedPix
                      ? "bg-emerald-500/25 border border-emerald-400 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                      : "bg-nova-cyan text-black hover:bg-cyan-300 border border-nova-cyan shadow-[0_0_15px_rgba(6,182,212,0.25)]"
                  }`}
                >
                  {copiedPix ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Chave Copiada!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar Chave Pix</span>
                    </>
                  )}
                </button>
              </div>

              {/* Identificação do Destinatário */}
              <div className="p-4 rounded-xl bg-black/45 border border-nova-border/80 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Destinatário</span>
                  </span>
                  <span className="text-white font-semibold block text-xs leading-snug">
                    {PIX_APOIAR_DATA.destinatarioCompleto}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-nova-cyan" />
                    <span>Identificação Bancária (Pix)</span>
                  </span>
                  <span className="text-slate-200 font-semibold block text-xs">
                    {PIX_APOIAR_DATA.destinatarioComprovante}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm font-serif italic text-amber-200/95 pt-1 border-l-2 border-amber-400/70 pl-3">
              Obrigado por fazer parte dessa circulação.
            </p>
          </div>

          {/* Coluna Direita: QR Code Pix Fornecido */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-[340px] bg-[#0b101d] border border-nova-border rounded-2xl p-5 shadow-2xl flex flex-col items-center space-y-4">
              <div className="w-full flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-nova-cyan flex items-center gap-1.5">
                  <QrCode className="w-3.5 h-3.5" />
                  <span>QR Code Pix</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
                  Contribuição Livre
                </span>
              </div>

              {/* Moldura de alto contraste para leitura imediata por câmera bancária */}
              <div className="bg-white p-3.5 rounded-xl shadow-inner border border-slate-200 w-full flex items-center justify-center">
                <img
                  src={PIX_APOIAR_DATA.qrCodePath}
                  alt="QR Code Pix para apoiar o ecossistema N.O.V.A. — treorianova@gmail.com"
                  className="w-full max-w-[260px] h-auto object-contain rounded"
                />
              </div>

              <div className="text-center space-y-1 font-mono w-full">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                  Aponte a câmera do aplicativo do seu banco
                </span>
                <span className="text-xs font-bold text-white block">
                  {PIX_APOIAR_DATA.destinatarioComprovante}
                </span>
                <span className="text-[11px] text-nova-cyan block break-all">
                  Pix: {PIX_APOIAR_DATA.chave}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
