import React, { useState } from 'react';
import { FileText, ExternalLink, Search, Layers, BookOpen } from 'lucide-react';
import { CATALOGO_DOCUMENTOS, DOI_LINK, INTERFACE_MINIMA_LINK, CITACAO_OFICIAL, LICENCAS_OFICIAIS_TEXTO } from '../data/novaTheoryData';

export const CatalogoIndexacao: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDocs = CATALOGO_DOCUMENTOS.filter(
    (doc) =>
      doc.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.funcao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.escopo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-4">
      {/* Header Banner */}
      <div className="rounded-2xl bg-slate-900/90 p-6 sm:p-8 border border-amber-500/30 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100">
              Catálogo de Indexação Operacional — Teoria N.O.V.A.
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Kernel Documental Registrado no DOI OSF (12 Documentos Fundacionais)
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <a
            href={DOI_LINK}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20 font-mono"
          >
            <span>Ver no Repositório OSF</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Pesquisar por título, função ou entrega nos 12 documentos..."
          className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 text-xs sm:text-sm rounded-xl pl-10 pr-4 py-3 border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors"
        />
      </div>

      {/* 12 Document Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDocs.map((doc) => (
          <div
            key={doc.numero}
            className="rounded-xl bg-slate-900/80 p-5 border border-slate-800 hover:border-amber-500/30 transition-all flex flex-col justify-between space-y-3 shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Documento 0{doc.numero}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">DOI OSF Kernel</span>
              </div>

              <h3 className="text-base font-bold text-slate-100 mb-2">
                {doc.titulo}
              </h3>

              <div className="space-y-2 text-xs text-slate-300">
                <p>
                  <strong className="text-amber-400 font-mono">Função:</strong> {doc.funcao}
                </p>
                <p>
                  <strong className="text-emerald-400 font-mono">Entrega:</strong> {doc.entrega}
                </p>
                <p>
                  <strong className="text-blue-400 font-mono">Escopo:</strong> {doc.escopo}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>OSF ID: 7H5SZ#{doc.numero}</span>
              <a
                href={DOI_LINK}
                target="_blank"
                rel="noreferrer"
                className="text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <span>Acessar</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Citation Box */}
      <div className="rounded-xl bg-slate-950 p-5 border border-slate-800 text-xs text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-slate-300 block mb-0.5">Referência Acadêmica Oficial:</span>
          <p className="text-slate-200 font-mono">{CITACAO_OFICIAL}</p>
          <p className="text-slate-400 text-[11px] leading-relaxed mt-2">{LICENCAS_OFICIAIS_TEXTO}</p>
        </div>
        <a
          href={INTERFACE_MINIMA_LINK}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-1.5 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 font-mono text-xs flex items-center gap-1 whitespace-nowrap"
        >
          <span>Abrir Interface Mínima</span>
          <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
        </a>
      </div>
    </div>
  );
};
