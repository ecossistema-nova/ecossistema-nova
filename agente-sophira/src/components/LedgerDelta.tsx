import React, { useState, useEffect } from 'react';
import { History, Trash2, Filter, Plus, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { LedgerEntry, TipoDelta } from '../types';

interface LedgerDeltaProps {
  entries: LedgerEntry[];
  onAddEntry: (entry: LedgerEntry) => void;
  onClearEntries: () => void;
}

export const LedgerDelta: React.FC<LedgerDeltaProps> = ({ entries, onAddEntry, onClearEntries }) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [newDelta, setNewDelta] = useState<number>(0.3);
  const [newType, setNewType] = useState<TipoDelta>('Estrutural');
  const [newNota, setNewNota] = useState<string>('');

  const filteredEntries = entries.filter((e) => {
    if (filterType === 'all') return true;
    return e.delta_tipo === filterType;
  });

  const totalDelta = entries.reduce((acc, curr) => acc + curr.delta, 0);
  const totalNabla = entries.reduce((acc, curr) => acc + curr.nabla, 0);
  const conversionRate = totalDelta > 0 ? ((totalNabla / totalDelta) * 100).toFixed(1) : '0.0';

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNota.trim()) return;

    const entry: LedgerEntry = {
      id: Date.now().toString(),
      session_id: 'SESSAO_MANUAL',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      delta: newDelta,
      delta_tipo: newType,
      nabla: parseFloat((newDelta * 0.75).toFixed(2)), // 75% of Δ reflected into ∇
      lentes: [newType === 'Estrutural' ? 'Radar Δ' : newType === 'Instrumental' ? 'Câmara de Compressão' : 'Sala Circular'],
      regime: 'LDC-II',
      nota: newNota
    };

    onAddEntry(entry);
    setNewNota('');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-4">
      {/* Header Banner */}
      <div className="rounded-2xl bg-slate-900/90 p-6 border border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">Ledger ∆ (Registro do Custo Estrutural)</h2>
            <p className="text-xs text-slate-400">
              Telemetria Causal de Atrito (∆) e Conversão em Gradiente de Sentido (∇)
            </p>
          </div>
        </div>

        <button
          onClick={onClearEntries}
          className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Limpar Ledger</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400 block">Total ∆ Processado (Atrito)</span>
          <span className="text-2xl font-mono font-bold text-rose-400">{totalDelta.toFixed(2)}</span>
        </div>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400 block">Total ∇ Adquirido (Sentido)</span>
          <span className="text-2xl font-mono font-bold text-emerald-400">{totalNabla.toFixed(2)}</span>
        </div>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400 block">Taxa de Conversão ∆ → ∇</span>
          <span className="text-2xl font-mono font-bold text-amber-300">{conversionRate}%</span>
        </div>
      </div>

      {/* Manual Entry Form */}
      <form onSubmit={handleManualAdd} className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
        <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
          + Registrar Novo Custo Estrutural (∆)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="text-slate-400 font-mono block mb-1">Custo ∆ (0.01 a 1.0)</label>
            <input
              type="number" step="0.05" min="0.01" max="1"
              value={newDelta}
              onChange={(e) => setNewDelta(parseFloat(e.target.value))}
              className="w-full bg-slate-950 text-slate-100 p-2 rounded border border-slate-800 focus:outline-none focus:border-amber-500 font-mono"
            />
          </div>

          <div>
            <label className="text-slate-400 font-mono block mb-1">Tipo de ∆</label>
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as TipoDelta)}
              className="w-full bg-slate-950 text-slate-100 p-2 rounded border border-slate-800 focus:outline-none focus:border-amber-500 font-mono"
            >
              <option value="Estrutural">Estrutural (Propriedade real)</option>
              <option value="Instrumental">Instrumental (Modelo/Lente)</option>
              <option value="Dissipativo">Dissipativo (Ruído sem ganho)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="text-slate-400 font-mono block mb-1">Nota de Reorganização</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newNota}
                onChange={(e) => setNewNota(e.target.value)}
                placeholder="Ex.: Mudança na rotina de estudos gerou atrito inicial..."
                className="flex-1 bg-slate-950 text-slate-100 p-2 rounded border border-slate-800 focus:outline-none focus:border-amber-500 text-xs"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded text-xs transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Salvar</span>
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Ledger Entries Table */}
      <div className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <History className="w-4 h-4 text-amber-400" />
            <span>Histórico de Operações no Ledger ∆</span>
          </h3>

          {/* Filter */}
          <div className="flex items-center space-x-2 text-xs font-mono">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-slate-950 text-slate-300 p-1 rounded border border-slate-800 focus:outline-none"
            >
              <option value="all">Todos os tipos</option>
              <option value="Estrutural">Estrutural</option>
              <option value="Instrumental">Instrumental</option>
              <option value="Dissipativo">Dissipativo</option>
            </select>
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500 font-mono">
            Nenhum registro de custo estrutural no Ledger nesta sessão.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                <tr>
                  <th className="p-3">Horário</th>
                  <th className="p-3">Custo ∆</th>
                  <th className="p-3">Tipo ∆</th>
                  <th className="p-3">∇ Adquirido</th>
                  <th className="p-3">Lentes</th>
                  <th className="p-3">Nota de Reorganização</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {filteredEntries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 text-slate-400 whitespace-nowrap">{entry.timestamp}</td>
                    <td className="p-3 text-rose-400 font-bold">{entry.delta}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${
                        entry.delta_tipo === 'Estrutural'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : entry.delta_tipo === 'Instrumental'
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                      }`}>
                        {entry.delta_tipo}
                      </span>
                    </td>
                    <td className="p-3 text-emerald-400 font-bold">{entry.nabla}</td>
                    <td className="p-3 text-slate-400 text-[11px]">{entry.lentes.join(', ')}</td>
                    <td className="p-3 text-slate-200 font-sans max-w-xs truncate">{entry.nota}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
