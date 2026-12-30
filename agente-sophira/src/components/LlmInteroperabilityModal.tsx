import React, { useMemo, useState } from 'react';
import {
  Bot,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Info,
  ShieldCheck,
  X
} from 'lucide-react';
import { AGENTE_SOPHIRA_CANONICAL_LINK, DOI_LINK } from '../data/novaTheoryData';
import {
  buildExportableContext,
  buildSuggestedPrompt,
  COUPLING_INTEGRITY_PRINCIPLE,
  INTEROP_DEPTH_PRESETS,
  INTEROP_RESOURCE_GROUPS,
  InteropContextDepth,
  PLATFORM_INTEROP_ROLES
} from '../data/aiInteropContexts';
import { SophiraBrandMark } from './SophiraBrandMark';

interface LlmInteroperabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LlmInteroperabilityModal: React.FC<LlmInteroperabilityModalProps> = ({ isOpen, onClose }) => {
  const [selectedDepth, setSelectedDepth] = useState<InteropContextDepth>('essencial');
  const [showContextPreview, setShowContextPreview] = useState(false);
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const canonicalUrl = AGENTE_SOPHIRA_CANONICAL_LINK || 'https://ecossistema-n-o-v-a.ai.studio';

  const activeOrigin = useMemo(() => {
    if (typeof window !== 'undefined') {
      const host = window.location.hostname;
      if (host && host !== 'localhost' && host !== '127.0.0.1') {
        return window.location.origin;
      }
    }
    return canonicalUrl;
  }, [canonicalUrl]);

  const suggestedUserPrompt = useMemo(() => buildSuggestedPrompt(activeOrigin), [activeOrigin]);
  const currentContextText = useMemo(
    () => buildExportableContext(selectedDepth, activeOrigin),
    [selectedDepth, activeOrigin]
  );
  const currentPreset = useMemo(
    () => INTEROP_DEPTH_PRESETS.find((p) => p.id === selectedDepth) || INTEROP_DEPTH_PRESETS[0],
    [selectedDepth]
  );

  if (!isOpen) return null;

  const triggerCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };

  const handleDownloadContext = () => {
    const blob = new Blob([currentContextText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NOVA_SOPHIRA_CONTEXTO_${selectedDepth.toUpperCase()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const resolveResourceHref = (path: string, external?: boolean) => {
    if (external || path.startsWith('http')) return path;
    return path;
  };

  const resolveCopyUrl = (path: string, external?: boolean) => {
    if (external || path.startsWith('http')) return path;
    return `${activeOrigin.replace(/\/$/, '')}${path}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="interop-modal-title"
    >
      <div className="w-full max-w-3xl rounded-2xl bg-slate-900 border border-slate-800 p-4 sm:p-6 shadow-2xl space-y-5 text-slate-100 font-sans max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <SophiraBrandMark size="md" alt="Logo oficial da SophiRa Beta — Ecossistema N.O.V.A." />
            <div className="min-w-0">
              <h2 id="interop-modal-title" className="text-base sm:text-lg font-mono font-bold text-slate-100 leading-tight">
                Utilize com sua IA
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Conecte o ecossistema N.O.V.A. e a Sophira β ao ChatGPT, Claude, Gemini, NotebookLM ou agentes externos
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors flex items-center justify-center cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400"
            aria-label="Fechar janela"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. O que significa & Distinção entre as plataformas */}
        <section className="space-y-3">
          <div className="space-y-1">
            <h3 className="text-xs font-mono font-semibold text-amber-400 tracking-wide">
              1. O que significa utilizar o N.O.V.A. com outra IA
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Você pode fornecer os fundamentos do N.O.V.A. ou apontar a IA que já utiliza para os recursos públicos da Sophira β. A execução depende dos recursos de leitura de links ou requisições disponíveis na IA escolhida.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-slate-100">
                  {PLATFORM_INTEROP_ROLES.interfaceMinima.name}
                </span>
                <a
                  href={PLATFORM_INTEROP_ROLES.interfaceMinima.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>Abrir</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {PLATFORM_INTEROP_ROLES.interfaceMinima.role}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-slate-100">
                  {PLATFORM_INTEROP_ROLES.sophiraBeta.name}
                </span>
                <span className="text-[11px] font-mono text-slate-400 whitespace-nowrap shrink-0">
                  Instância ativa
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {PLATFORM_INTEROP_ROLES.sophiraBeta.role}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Uso Simples: Copiar Contexto ou Link */}
        <section className="pt-4 border-t border-slate-800 space-y-4">
          <div className="space-y-1">
            <h3 className="text-xs font-mono font-semibold text-amber-400 tracking-wide">
              2. Como fornecer contexto ou conectar sua IA
            </h3>
            <p className="text-xs text-slate-400">
              Para uso rápido em qualquer chat, copie um contexto por profundidade ou envie o endereço junto à instrução.
            </p>
          </div>

          {/* Contexto por Profundidade (Essencial | Operacional | Técnico) */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-200">
                Contexto exportável por profundidade
              </span>

              <div className="inline-flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800 gap-1 self-start sm:self-auto">
                {INTEROP_DEPTH_PRESETS.map((preset) => {
                  const active = selectedDepth === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedDepth(preset.id)}
                      className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-xs text-slate-300 space-y-1">
              <p>{currentPreset.resumo}</p>
              <p className="text-[11px] text-slate-400">
                Indicado para: {currentPreset.indicadoPara}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => triggerCopy(`context-${selectedDepth}`, currentContextText)}
                className="px-4 py-2 min-h-[40px] rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedKey === `context-${selectedDepth}` ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>
                  {copiedKey === `context-${selectedDepth}`
                    ? `Contexto ${currentPreset.label} copiado`
                    : `Copiar Contexto ${currentPreset.label}`}
                </span>
              </button>

              <button
                type="button"
                onClick={handleDownloadContext}
                className="px-3.5 py-2 min-h-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-mono font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar .md</span>
              </button>

              <button
                type="button"
                onClick={() => setShowContextPreview((v) => !v)}
                className="px-3 py-2 min-h-[40px] rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {showContextPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showContextPreview ? 'Ocultar prévia' : 'Ver prévia'}</span>
              </button>
            </div>

            {showContextPreview && (
              <pre className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300 leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap break-words">
                {currentContextText}
              </pre>
            )}
          </div>

          {/* Link direto + Prompt sugerido */}
          <div className="space-y-2.5">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="flex-1 px-3.5 py-2.5 min-h-[40px] rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300 flex items-center justify-between gap-2 min-w-0">
                <span className="truncate select-all">{activeOrigin}</span>
                <a
                  href={activeOrigin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-slate-200 shrink-0"
                  title="Abrir endereço em nova aba"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => triggerCopy('link-only', activeOrigin)}
                className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-mono font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedKey === 'link-only' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'link-only' ? 'Link copiado' : 'Copiar link'}</span>
              </button>

              <button
                type="button"
                onClick={() => triggerCopy('link-prompt', `${activeOrigin}\n\n${suggestedUserPrompt}`)}
                className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-mono font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedKey === 'link-prompt' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'link-prompt' ? 'Instrução copiada' : 'Copiar link + instrução'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400 pt-0.5">
              <span>1. Copie o contexto ou link</span>
              <span aria-hidden="true">·</span>
              <span>2. Cole na conversa da sua IA</span>
              <span aria-hidden="true">·</span>
              <span>3. Peça a leitura e conduza a tarefa com mediação humana</span>
            </div>
          </div>
        </section>

        {/* 3. Condições, Limitações e Restrição de Integridade λ */}
        <section className="pt-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-200">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>3. Restrição de Integridade λ, Mediação e Limitações</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
              <div className="text-xs font-mono font-bold text-emerald-400">
                {COUPLING_INTEGRITY_PRINCIPLE.regimeHumano.titulo} ({COUPLING_INTEGRITY_PRINCIPLE.regimeHumano.simbolo})
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {COUPLING_INTEGRITY_PRINCIPLE.regimeHumano.descricao}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
              <div className="text-xs font-mono font-bold text-sky-300">
                {COUPLING_INTEGRITY_PRINCIPLE.regimeSimulado.titulo} ({COUPLING_INTEGRITY_PRINCIPLE.regimeSimulado.simbolo})
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {COUPLING_INTEGRITY_PRINCIPLE.regimeSimulado.descricao}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800/80 text-xs text-slate-300 leading-relaxed space-y-1.5">
            <p>
              <strong className="text-slate-100">Princípio de mediação:</strong> {COUPLING_INTEGRITY_PRINCIPLE.principioMediacao} {COUPLING_INTEGRITY_PRINCIPLE.escopoRestricao}
            </p>
            <p className="text-[11px] text-slate-400 flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span>
                {COUPLING_INTEGRITY_PRINCIPLE.notaConformidadeExterna} Além disso, chats externos sem suporte a navegação ou chamadas HTTP dependem do contexto copiado manualmente.
              </span>
            </p>
          </div>
        </section>

        {/* 4. Recursos Técnicos Padronizados (Uso Avançado) */}
        <section className="pt-4 border-t border-slate-800">
          <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/60">
            <button
              type="button"
              onClick={() => setShowTechnicalDetails((prev) => !prev)}
              className="w-full px-4 py-3 min-h-[44px] flex items-center justify-between gap-2 text-xs font-mono text-slate-200 hover:bg-slate-900/80 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Code2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate font-semibold">
                  4. Recursos técnicos de interoperabilidade (Manifesto, Documentação e Endpoints)
                </span>
              </div>
              {showTechnicalDetails ? (
                <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </button>

            {showTechnicalDetails && (
              <div className="p-4 border-t border-slate-800 space-y-5">
                {INTEROP_RESOURCE_GROUPS.map((group) => (
                  <div key={group.id} className="space-y-2.5">
                    <div>
                      <h4 className="text-xs font-mono font-bold text-slate-100">{group.titulo}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{group.diferenca}</p>
                    </div>

                    <div className="divide-y divide-slate-800/80 rounded-lg border border-slate-800 bg-slate-900/60">
                      {group.items.map((item) => {
                        const copyId = `res-${item.path}`;
                        const fullUrl = resolveCopyUrl(item.path, item.external);
                        const canOpenDirectly = item.method !== 'POST';
                        return (
                          <div
                            key={item.path}
                            className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[10px] font-mono font-bold text-amber-300">
                                  {item.method}
                                </span>
                                <span className="text-xs font-mono font-semibold text-slate-100 break-all">
                                  {item.label}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-400 leading-snug">
                                {item.descricao}
                              </p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => triggerCopy(copyId, fullUrl)}
                                className="px-2.5 py-1.5 min-h-[34px] rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-mono inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                                title={`Copiar endereço: ${fullUrl}`}
                              >
                                {copiedKey === copyId ? (
                                  <Check className="w-3 h-3 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                                <span>{copiedKey === copyId ? 'Copiado' : 'Copiar URL'}</span>
                              </button>

                              {canOpenDirectly && (
                                <a
                                  href={resolveResourceHref(item.path, item.external)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="px-2.5 py-1.5 min-h-[34px] rounded-md bg-slate-950 hover:bg-slate-800 text-amber-300 border border-slate-700 text-[11px] font-mono inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                                >
                                  <FileText className="w-3 h-3" />
                                  <span>Abrir</span>
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-400 text-[11px]">
            <span>Ecossistema N.O.V.A.</span>
            <span aria-hidden="true">·</span>
            <a href={DOI_LINK} target="_blank" rel="noreferrer" className="text-amber-400 hover:underline">
              DOI 10.17605/OSF.IO/7H5SZ
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
