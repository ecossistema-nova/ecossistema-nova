/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { OSF_PROJETO_ID, OSF_PROJETO_URL } from "../config/doiConfig";
import { BRAND_ASSETS } from "../config/brandAssets";

export function NovaLogo() {
  return (
    <div id="nova-logo-container" className="flex flex-col gap-3 bg-black p-4 border border-nova-border rounded">
      <div className="flex items-center gap-4">
        <div
          id="nova-logo-badge"
          className="w-16 h-16 sm:w-[72px] sm:h-[72px] aspect-square rounded-full bg-[#040712] ring-1 ring-cyan-400/40 flex items-center justify-center overflow-hidden relative select-none shrink-0"
        >
          <img
            src={BRAND_ASSETS.interfaceLogo}
            alt="Logo oficial da Interface N.O.V.A. mínima"
            width={72}
            height={72}
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <div id="app-title-main" className="font-display font-bold text-lg text-white tracking-wider text-shadow-sm">
            Interface N.O.V.A. mínima
          </div>
          <p id="app-designer" className="text-[10px] text-gray-400 font-mono leading-tight">
            Protocolo Operacional — Relatividade Reflexiva da Coerência
          </p>
          <p id="theory-doi" className="text-[10px] text-nova-neon font-mono mt-0.5">
            Teoria N.O.V.A. (DOI: <a href={OSF_PROJETO_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">osf.io/{OSF_PROJETO_ID}</a>)
          </p>
          <p id="theory-creator" className="text-[9px] text-gray-500 font-mono mt-0.5">
            Criador: Matheus Alexandre Gomes Dutra da Silva (Ou Matheus P. Wolvo)
          </p>
        </div>
      </div>

      {/* Axioma Central & Princípio do Campo Local de Coerência */}
      <div className="pt-2.5 border-t border-nova-border/50 flex flex-col gap-2 font-mono text-[9px] select-none">
        <div className="flex items-center justify-between gap-2 text-slate-400">
          <span className="text-nova-cyan font-bold uppercase tracking-wider">PILARES FUNDAMENTAIS:</span>
          <span className="inline-flex items-center gap-1.5 text-nova-purple font-semibold shrink-0">
            <img
              src={BRAND_ASSETS.interfaceRrc}
              alt="Assinatura visual oficial R≈E² da Interface N.O.V.A."
              width={28}
              height={28}
              className="w-7 h-7 aspect-square rounded object-contain bg-[#040712] ring-1 ring-purple-400/30"
            />
            <span>R ≈ E²</span>
          </span>
        </div>
        <div className="space-y-1.5">
          <div className="border-l-2 border-nova-neon pl-2 bg-white/[0.02] py-1 rounded-r">
            <span className="text-[8px] text-nova-neon font-bold uppercase tracking-wider block">Axioma Central</span>
            <p className="text-[10px] text-slate-200 italic font-serif leading-snug">
              “Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.”
            </p>
          </div>
          <div className="border-l-2 border-nova-cyan pl-2 bg-white/[0.02] py-1 rounded-r">
            <span className="text-[8px] text-nova-cyan font-bold uppercase tracking-wider block">Princípio do Campo Local de Coerência</span>
            <p className="text-[10px] text-slate-200 italic font-serif leading-snug">
              “Onde há processamento, há um campo local de relações de coerência.”
            </p>
          </div>
        </div>
        <div className="text-[8px] text-slate-500 uppercase tracking-widest flex items-center justify-between pt-0.5">
          <span>Obs. → Refl. → Decisão → Ação → Devolução</span>
        </div>
      </div>
    </div>
  );
}
