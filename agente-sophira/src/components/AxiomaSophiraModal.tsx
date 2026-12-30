import React from 'react';
import { ShieldAlert, X, Sparkles, CheckCircle2, Lock } from 'lucide-react';
import { AXIOMA_SOPHIRA } from '../data/novaTheoryData';

interface AxiomaSophiraModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AxiomaSophiraModal: React.FC<AxiomaSophiraModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl rounded-2xl bg-slate-900 border border-amber-500/40 p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-100 p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">{AXIOMA_SOPHIRA.titulo}</h3>
            <p className="text-xs font-mono text-amber-400">Segurança Arquitetural do Ecossistema N.O.V.A.</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans max-h-[60vh] overflow-y-auto pr-2">
          <div className="bg-amber-950/30 p-4 rounded-xl border border-amber-500/30 text-amber-200">
            <span className="font-mono font-bold block mb-1 text-amber-400 uppercase text-xs">
              🔒 Restrição de Integridade (λ &gt; 0):
            </span>
            <p className="text-xs sm:text-sm leading-relaxed">{AXIOMA_SOPHIRA.texto}</p>
          </div>

          <div>
            <h4 className="font-bold text-slate-100 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Aplicação Metodológica</span>
            </h4>
            <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
              {AXIOMA_SOPHIRA.aplicacaoMetodologica}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-100 mb-1 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-slate-400" />
              <span>Nota Metodológica</span>
            </h4>
            <p className="text-xs text-slate-400 bg-slate-950 p-3 rounded-xl border border-slate-800">
              {AXIOMA_SOPHIRA.notaMetodologica}
            </p>
          </div>
        </div>

        <div className="pt-2 flex justify-end border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Compreendido (λ &gt; 0)
          </button>
        </div>
      </div>
    </div>
  );
};
