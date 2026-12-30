import React from 'react';
import { X, ExternalLink, Mail, User, BookOpen, Share2, ShoppingBag, Youtube, Linkedin, Instagram } from 'lucide-react';
import { CRIADOR_INFO } from '../data/novaTheoryData';

interface SobreCriadorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SobreCriadorModal: React.FC<SobreCriadorModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 font-sans animate-in fade-in duration-150">
      <div 
        className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 shadow-2xl space-y-4 text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 id="modal-title" className="text-sm sm:text-base font-bold text-slate-100 font-mono">
                Sobre o Criador
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                {CRIADOR_INFO.nome} • {CRIADOR_INFO.titulo}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Bio Text */}
        <div className="space-y-2 text-xs leading-relaxed text-slate-300 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 font-sans">
          <p className="font-semibold text-slate-100 font-mono text-[11px] text-amber-300">
            {CRIADOR_INFO.nome} — {CRIADOR_INFO.titulo}
          </p>
          <p>
            Criador do Núcleo de Observação Vibracional e Ação (N.O.V.A.) e da Relatividade Reflexiva da Coerência (R ≈ E²).
          </p>
          <p>
            Seu trabalho envolve a formalização de estruturas analíticas, métodos, protocolos e ferramentas de intervenção, articulando pesquisa autoral, organização de informações e aplicações práticas.
          </p>
          <p className="text-[10.5px] text-slate-400 font-mono pt-1 border-t border-slate-800/60">
            Trajetória: {CRIADOR_INFO.tempoCriacao} de pesquisa e estruturação autoral contínua.
          </p>
        </div>

        {/* Grouped Links */}
        <div className="space-y-3 text-xs">
          {/* 1. Documentação e Aplicações */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <BookOpen className="w-3 h-3 text-amber-400" />
              Documentação & Aplicações
            </span>
            <div className="grid grid-cols-1 gap-1.5 font-mono text-[11px]">
              {CRIADOR_INFO.documentacaoEAplicacoes.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800/80 text-slate-300 hover:text-amber-300 transition-colors group"
                >
                  <div className="min-w-0 pr-2">
                    <span className="font-semibold block truncate">{item.nome}</span>
                    {item.descricao && (
                      <span className="text-[10px] text-slate-400 font-sans block truncate">
                        {item.descricao}
                      </span>
                    )}
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Redes Sociais & Transmissão */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <Share2 className="w-3 h-3 text-cyan-400" />
              Redes Sociais & Transmissão
            </span>
            <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
              {CRIADOR_INFO.redesSociaisEConteudo.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800/80 text-slate-300 hover:text-cyan-300 transition-colors group"
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    {item.nome.includes('Instagram') && <Instagram className="w-3 h-3 text-pink-400 shrink-0" />}
                    {item.nome.includes('YouTube') && <Youtube className="w-3 h-3 text-red-400 shrink-0" />}
                    {item.nome.includes('LinkedIn') && <Linkedin className="w-3 h-3 text-blue-400 shrink-0" />}
                    <span className="truncate">{item.arroba || item.nome}</span>
                  </div>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* 3. Serviços e Contato */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <ShoppingBag className="w-3 h-3 text-emerald-400" />
              Serviços & Contato
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[11px]">
              {CRIADOR_INFO.servicosEContato.map((item, idx) => {
                if (item.email) {
                  return (
                    <a
                      key={idx}
                      href={`mailto:${item.email}`}
                      className="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800/80 text-slate-300 hover:text-emerald-300 transition-colors group"
                    >
                      <div className="min-w-0 pr-1">
                        <span className="text-[10px] text-slate-400 block">{item.nome}</span>
                        <span className="font-semibold block truncate text-[10.5px]">{item.email}</span>
                      </div>
                      <Mail className="w-3 h-3 text-slate-500 group-hover:text-emerald-400 shrink-0" />
                    </a>
                  );
                }
                return (
                  <a
                    key={idx}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800/80 text-slate-300 hover:text-emerald-300 transition-colors group"
                  >
                    <div className="min-w-0 pr-1">
                      <span className="font-semibold block truncate text-[10.5px]">{item.nome}</span>
                      {item.descricao && <span className="text-[9.5px] text-slate-400 block truncate">{item.descricao}</span>}
                    </div>
                    <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-emerald-400 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer with Close Button */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>Relatividade Reflexiva da Coerência (RRC)</span>
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
