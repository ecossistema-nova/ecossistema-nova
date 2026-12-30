import React, { useState, useMemo } from 'react';
import { 
  Layers, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  Copy, 
  Check, 
  Download, 
  Send, 
  Sparkles, 
  Maximize2, 
  Minimize2,
  Compass,
  Tag,
  AlignLeft,
  Grid,
  Filter
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cleanAndFormatSymbols, markdownSymbolComponents } from '../../utils/symbolFormatter';

export interface DynamicSection {
  id: string;
  title: string;
  content: string;
  stageNumber?: number | string;
  badge?: string;
}

interface DynamicSectionViewProps {
  rawText: string;
  title?: string;
  subtitle?: string;
  defaultMode?: 'modular' | 'continuous' | 'executive';
  onSendToChat?: (text: string) => void;
  accentColor?: 'amber' | 'cyan' | 'emerald';
  className?: string;
}

export const DynamicSectionView: React.FC<DynamicSectionViewProps> = ({
  rawText,
  title,
  subtitle,
  defaultMode = 'modular',
  onSendToChat,
  accentColor = 'amber',
  className = ''
}) => {
  const [viewMode, setViewMode] = useState<'modular' | 'continuous' | 'executive'>(defaultMode);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedSectionId, setCopiedSectionId] = useState<string | null>(null);

  // Parse text into structured sections dynamically based on Markdown headers or numbered blocks
  const sections: DynamicSection[] = useMemo(() => {
    if (!rawText) return [];

    const lines = rawText.split('\n');
    const parsed: DynamicSection[] = [];
    let currentTitle = 'Introdução & Enquadramento';
    let currentLines: string[] = [];
    let sectionCount = 1;

    for (const line of lines) {
      // Check for Markdown headers (## or ###) or numbered bold steps (e.g., "1. **Captura**" or "**1. Captura**")
      const headerMatch = line.match(/^(?:#{1,4}\s+|(?:\d{1,2}\.|\bEtapa\s+\d{1,2}:?)\s+\*\*?)(.+?)(?:\*\*|$)/i);
      
      if (headerMatch && (currentLines.length > 0 || parsed.length > 0)) {
        if (currentLines.length > 0) {
          parsed.push({
            id: `sec_${sectionCount}`,
            title: currentTitle.replace(/[#*]/g, '').trim(),
            content: currentLines.join('\n').trim(),
            stageNumber: sectionCount
          });
          sectionCount++;
          currentLines = [];
        }
        currentTitle = headerMatch[1].replace(/[#*]/g, '').trim();
      } else {
        currentLines.push(line);
      }
    }

    if (currentLines.length > 0) {
      parsed.push({
        id: `sec_${sectionCount}`,
        title: currentTitle.replace(/[#*]/g, '').trim(),
        content: currentLines.join('\n').trim(),
        stageNumber: sectionCount
      });
    }

    // If text was flat with only 1 section, return it cleanly
    if (parsed.length <= 1) {
      return [{
        id: 'sec_single',
        title: title || 'Análise Estrutural',
        content: rawText,
        stageNumber: 1
      }];
    }

    return parsed;
  }, [rawText, title]);

  // Compute metrics
  const wordCount = useMemo(() => {
    return rawText ? rawText.trim().split(/\s+/).length : 0;
  }, [rawText]);

  const readingTimeMin = useMemo(() => {
    return Math.max(1, Math.ceil(wordCount / 180));
  }, [wordCount]);

  const handleToggleSection = (id: string) => {
    setCollapsedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleExpandAll = () => {
    setCollapsedSections({});
  };

  const handleCollapseAll = () => {
    const allCollapsed: Record<string, boolean> = {};
    sections.forEach(s => { allCollapsed[s.id] = true; });
    setCollapsedSections(allCollapsed);
  };

  const handleCopyAll = () => {
    navigator.clipboard.writeText(rawText);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleCopySection = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedSectionId(id);
    setTimeout(() => setCopiedSectionId(null), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([rawText], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `analise_estrutural_${Date.now()}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const borderAccent = accentColor === 'cyan' ? 'border-cyan-500/30' : accentColor === 'emerald' ? 'border-emerald-500/30' : 'border-amber-500/30';
  const textAccent = accentColor === 'cyan' ? 'text-cyan-400' : accentColor === 'emerald' ? 'text-emerald-400' : 'text-amber-400';
  const bgAccent = accentColor === 'cyan' ? 'bg-cyan-500/10' : accentColor === 'emerald' ? 'bg-emerald-500/10' : 'bg-amber-500/10';

  return (
    <div className={`space-y-4 font-sans ${className}`}>
      {/* Top Controls Bar: View Modes, Metrics & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Switcher */}
          <div className="inline-flex rounded-lg bg-slate-950 p-0.5 sm:p-1 border border-slate-800 max-w-full overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setViewMode('modular')}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md font-mono text-[10.5px] sm:text-[11px] font-bold flex items-center gap-1 sm:gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'modular'
                  ? `${bgAccent} ${textAccent} border ${borderAccent} shadow-sm`
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Exibir dividido em cards modulares e organizados"
            >
              <Grid className="w-3 h-3" />
              <span>Cards<span className="hidden sm:inline"> Modulares</span></span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('continuous')}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md font-mono text-[10.5px] sm:text-[11px] font-bold flex items-center gap-1 sm:gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'continuous'
                  ? `${bgAccent} ${textAccent} border ${borderAccent} shadow-sm`
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Exibir texto contínuo em leitura integral"
            >
              <AlignLeft className="w-3 h-3" />
              <span>Texto<span className="hidden sm:inline"> Contínuo</span></span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('executive')}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md font-mono text-[10.5px] sm:text-[11px] font-bold flex items-center gap-1 sm:gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'executive'
                  ? `${bgAccent} ${textAccent} border ${borderAccent} shadow-sm`
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Visão sintética resumida com pontos-chave"
            >
              <Sparkles className="w-3 h-3" />
              <span>Síntese<span className="hidden sm:inline"> Rápida</span></span>
            </button>
          </div>

          {/* Metrics Pill */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/70 border border-slate-800/80 font-mono text-[11px] text-slate-400">
            <span>{sections.length} seções</span>
            <span className="text-slate-700">•</span>
            <span>{wordCount} palavras</span>
            <span className="text-slate-700">•</span>
            <span>~{readingTimeMin} min de leitura</span>
          </div>
        </div>

        {/* Global Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {viewMode === 'modular' && sections.length > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleExpandAll}
                className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-[10px] font-mono transition-colors cursor-pointer"
                title="Expandir todas as seções"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-[10px] font-mono transition-colors cursor-pointer"
                title="Recolher todas as seções"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleCopyAll}
            className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-800 text-[11px] font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Copiar resposta completa"
          >
            {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedAll ? 'Copiado!' : 'Copiar Tudo'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-[11px] transition-colors cursor-pointer"
            title="Baixar resposta em formato Markdown"
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          {onSendToChat && (
            <button
              type="button"
              onClick={() => onSendToChat(rawText)}
              className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Enviar para o chat da SophiRa para desdobramento"
            >
              <Send className="w-3 h-3" />
              <span className="hidden sm:inline">Desdobrar no Chat</span>
            </button>
          )}
        </div>
      </div>

      {/* Render Mode 1: MODULAR CARDS */}
      {viewMode === 'modular' && (
        <div className="space-y-3">
          {sections.map((section, idx) => {
            const isCollapsed = !!collapsedSections[section.id];
            const isCopied = copiedSectionId === section.id;

            return (
              <div
                key={section.id}
                className="rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all shadow-md overflow-hidden"
              >
                {/* Section Header */}
                <div 
                  onClick={() => handleToggleSection(section.id)}
                  className="p-3 sm:p-4 bg-slate-950/60 flex items-center justify-between gap-3 cursor-pointer select-none hover:bg-slate-950 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`w-6 h-6 rounded-md font-mono font-bold text-[11px] flex items-center justify-center shrink-0 ${bgAccent} ${textAccent} border ${borderAccent}`}>
                      {section.stageNumber || idx + 1}
                    </span>
                    <h4 className="font-mono font-bold text-slate-100 text-xs sm:text-sm truncate">
                      {section.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopySection(section.content, section.id);
                      }}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-[11px] transition-colors"
                      title="Copiar esta seção"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>

                    <span className="text-slate-500">
                      {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                    </span>
                  </div>
                </div>

                {/* Section Body */}
                {!isCollapsed && (
                  <div className="p-4 sm:p-5 text-xs sm:text-sm text-slate-200 leading-relaxed font-sans prose prose-invert max-w-none prose-p:my-2 prose-ul:my-2 prose-li:my-0.5 border-t border-slate-800/80">
                    <ReactMarkdown components={markdownSymbolComponents}>
                      {cleanAndFormatSymbols(section.content)}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Render Mode 2: CONTINUOUS FULL TEXT */}
      {viewMode === 'continuous' && (
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 sm:p-7 shadow-lg">
          <div className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans prose prose-invert max-w-none prose-p:my-2.5 prose-headings:font-mono prose-headings:text-slate-100 prose-ul:my-2">
            <ReactMarkdown components={markdownSymbolComponents}>
              {cleanAndFormatSymbols(rawText)}
            </ReactMarkdown>
          </div>
        </div>
      )}

      {/* Render Mode 3: EXECUTIVE SYNTHESIS */}
      {viewMode === 'executive' && (
        <div className="rounded-xl bg-slate-900 border border-amber-500/30 p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="font-mono font-bold text-slate-100 text-xs sm:text-sm">
              Síntese Executiva das Descobertas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
            {sections.slice(0, 4).map((sec, i) => (
              <div key={sec.id} className="p-3.5 rounded-lg bg-slate-950 border border-slate-800/80 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className={`font-bold ${textAccent} text-[11px]`}>
                    Nó #{i + 1} — {sec.title}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 font-sans line-clamp-3 leading-relaxed">
                  {sec.content.replace(/[#*`_]/g, '').trim()}
                </p>
              </div>
            ))}
          </div>

          {sections.length > 4 && (
            <p className="text-[11px] text-slate-400 font-mono italic text-center pt-2">
              + {sections.length - 4} seções estruturais detalhadas disponíveis nos modos "Cards Modulares" ou "Texto Contínuo".
            </p>
          )}
        </div>
      )}
    </div>
  );
};
