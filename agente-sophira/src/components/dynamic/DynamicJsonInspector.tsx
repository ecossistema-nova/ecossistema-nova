import React, { useState } from 'react';
import { Code, Copy, Check, ChevronDown, ChevronRight, Search, FileJson } from 'lucide-react';

interface DynamicJsonInspectorProps {
  data: any;
  title?: string;
  defaultExpanded?: boolean;
  className?: string;
}

export const DynamicJsonInspector: React.FC<DynamicJsonInspectorProps> = ({
  data,
  title = 'Dados Brutos da Resposta (JSON)',
  defaultExpanded = false,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(defaultExpanded);
  const [copied, setCopied] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');

  const jsonString = React.useMemo(() => {
    try {
      return JSON.stringify(data, null, 2);
    } catch {
      return String(data);
    }
  }, [data]);

  const filteredJsonString = React.useMemo(() => {
    if (!filterQuery.trim()) return jsonString;
    try {
      const lines = jsonString.split('\n');
      const filtered = lines.filter(line => 
        line.toLowerCase().includes(filterQuery.toLowerCase())
      );
      return filtered.join('\n');
    } catch {
      return jsonString;
    }
  }, [jsonString, filterQuery]);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`rounded-xl border border-slate-800 bg-slate-950/70 overflow-hidden text-xs font-mono ${className}`}>
      {/* Accordion Header */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 bg-slate-900/80 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-900 transition-colors select-none"
      >
        <div className="flex items-center gap-2 text-slate-300">
          <FileJson className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-bold">{title}</span>
          <span className="text-[10px] text-slate-500">
            ({typeof data === 'object' && data !== null ? `${Object.keys(data).length} campos` : 'valor primitivo'})
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isOpen && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleCopy();
              }}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] flex items-center gap-1 transition-colors"
              title="Copiar JSON completo"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copiado!' : 'Copiar'}</span>
            </button>
          )}
          {isOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Body */}
      {isOpen && (
        <div className="p-3 border-t border-slate-800/80 space-y-2">
          {/* Filter Bar */}
          <div className="relative">
            <Search className="w-3 h-3 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filtrar chaves ou valores do JSON..."
              className="w-full pl-7 pr-3 py-1 bg-slate-900 text-slate-200 placeholder-slate-500 text-[11px] rounded-lg border border-slate-800 focus:outline-none focus:border-amber-500/50"
            />
          </div>

          <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800/60 overflow-x-auto text-[11px] leading-relaxed text-slate-300 max-h-72 overflow-y-auto">
            <code>{filteredJsonString}</code>
          </pre>
        </div>
      )}
    </div>
  );
};
