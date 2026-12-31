import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  RefreshCw, 
  Zap, 
  Copy, 
  Check, 
  ShieldCheck, 
  ArrowRight, 
  HelpCircle, 
  X, 
  Grid, 
  Compass, 
  Target, 
  BookOpen, 
  ChevronRight, 
  ChevronDown,
  ChevronUp,
  Cpu,
  Eye,
  Sliders,
  User,
  Orbit,
  Download,
  Upload,
  Paperclip,
  Trash2,
  AlertTriangle,
  FileText,
  RotateCcw,
  ExternalLink,
  PlayCircle
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import {
  ChatMessage,
  MarchaType,
  RegimeLDC,
  SophiraContinuityPackage,
  SophiraEphemeralDocSummary
} from '../types';
import { DOI_LINK, INTERFACE_MINIMA_LINK, MARCHAS_INFO } from '../data/novaTheoryData';
import { cleanAndFormatSymbols, markdownSymbolComponents } from '../utils/symbolFormatter';
import { SPECIALIZED_CONTEXTS, SpecializedContext } from '../data/specializedContexts';
import {
  buildContinuityPackage,
  createInitialSophiraMessages,
  formatFriendlyToolLabel,
  generateEphemeralSessionId,
  parseContinuityFileText,
  serializeContinuityToMarkdown
} from '../utils/sophiraContinuity';
import { StructureSeal } from './StructureSeal';
import { NovaStructureId } from '../data/novaStructures';
import { SophiraBrandMark } from './SophiraBrandMark';
import { NovaIntroVideoModal } from './NovaIntroVideoModal';

interface SophiraOperatorChatProps {
  sessionId?: string;
  sessionDocs?: SophiraEphemeralDocSummary[];
  setSessionDocs?: React.Dispatch<React.SetStateAction<SophiraEphemeralDocSummary[]>>;
  onResetSession?: () => Promise<void> | void;
  messages?: ChatMessage[];
  setMessages?: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  marcha?: MarchaType;
  setMarcha?: (m: MarchaType) => void;
  regime?: RegimeLDC;
  setRegime?: (r: RegimeLDC) => void;
  activeMode?: 'standard' | 'mpw' | 'pati';
  setActiveMode?: (mode: 'standard' | 'mpw' | 'pati') => void;
  pendingPrompt?: string | null;
  onClearPendingPrompt?: () => void;
  onOpenSobreCriador?: () => void;
  onNavigateTab?: (tab: 'capabilities' | 'faci' | 'atlas') => void;
}

const formatRegimeDisplay = (r?: string) => {
  if (!r) return '';
  if (r === 'LDC-I') return 'LDC I: R = C · mc² ± ∆ = E²';
  if (r === 'LDC-II') return 'LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc²·mc²';
  if (r === 'LDC-III') return 'LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴';
  return r;
};

interface ChatMessageItemProps {
  msg: ChatMessage;
  defaultMarcha: MarchaType;
  defaultRegime: RegimeLDC;
  isCopied: boolean;
  onCopy: (id: string, text: string) => void;
  onFillStarter: (promptText: string, modeToSet?: 'pati') => void;
  onRetry?: (promptText: string) => void;
  onEditRetry?: (promptText: string) => void;
  onOpenIntroVideo?: () => void;
}

const ChatMessageItem: React.FC<ChatMessageItemProps> = React.memo(({
  msg,
  defaultMarcha,
  defaultRegime,
  isCopied,
  onCopy,
  onFillStarter,
  onRetry,
  onEditRetry,
  onOpenIntroVideo
}) => {
  const [showAdvancedStarters, setShowAdvancedStarters] = useState(false);

  const showStructuralContext =
    msg.id !== 'init' &&
    !msg.isError &&
    msg.intentLevel !== 'conversacional' &&
    Boolean(msg.marcha || msg.mode === 'pati' || msg.mode === 'mpw');

  return (
    <div
      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[96%] sm:max-w-[85%] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-xs sm:text-sm leading-relaxed space-y-2 font-sans relative group break-words shadow-md ${
          msg.sender === 'user'
            ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-sm'
            : msg.isError
            ? 'bg-rose-950/35 text-slate-100 border border-rose-500/40 rounded-tl-sm'
            : msg.isFallback || msg.degradedMode
            ? 'bg-amber-950/20 text-slate-100 border border-amber-500/45 rounded-tl-sm'
            : 'bg-slate-900/90 text-slate-100 border border-slate-800/90 rounded-tl-sm'
        }`}
      >
        {msg.sender === 'sophira' && (
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 sm:pb-2 mb-1.5 sm:mb-2 border-b border-slate-800 text-[11px] font-mono text-amber-400">
            <span className="flex items-center gap-1.5 font-bold">
              <SophiraBrandMark size="xs" showFrame={false} />
              <span>SOPHIRA · INTEGRADA</span>
              {msg.mode === 'pati' && (
                <>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span className="text-cyan-300 font-semibold">PATI</span>
                </>
              )}
              {msg.mode === 'mpw' && (
                <>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span className="text-amber-300 font-semibold">MPW</span>
                </>
              )}
            </span>
            <div className="flex items-center space-x-2 sm:space-x-3">
              {showStructuralContext && (
                <span 
                  className="text-[10.5px] text-slate-400 font-mono"
                  title={`Configuração inicial de referência (preset): ${formatRegimeDisplay(msg.regime || defaultRegime)} — não é medição individual`}
                >
                  Preset: Marcha {msg.marcha || defaultMarcha}
                </span>
              )}
              <button
                type="button"
                onClick={() => onCopy(msg.id, msg.text)}
                aria-label="Copiar mensagem"
                className="text-slate-400 hover:text-slate-200 transition-colors motion-reduce:transition-none min-h-[36px] min-w-[36px] sm:min-h-[32px] sm:min-w-[32px] flex items-center justify-center rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                title="Copiar mensagem"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}

        {msg.epistemicAlert?.triggered && (
          <div
            className={`p-2.5 rounded-lg border text-[11px] font-sans flex items-start gap-2 ${
              msg.epistemicAlert.severity === 'critical'
                ? 'bg-rose-950/60 border-rose-500/60 text-rose-100'
                : 'bg-amber-950/50 border-amber-500/50 text-amber-100'
            }`}
          >
            <AlertTriangle
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                msg.epistemicAlert.severity === 'critical' ? 'text-rose-400' : 'text-amber-400'
              }`}
            />
            <div className="space-y-0.5">
              <div className="font-mono font-bold text-[10.5px]">
                {msg.epistemicAlert.severity === 'critical'
                  ? 'PROTEÇÃO HUMANA PRIORITÁRIA (λ → 0 INTERROMPIDO)'
                  : 'SOBERANIA DECISÓRIA HUMANA (λ → 0 vs λ > 0)'}
              </div>
              <p className="opacity-90 leading-snug">{msg.epistemicAlert.guidance}</p>
            </div>
          </div>
        )}

        <div className="prose prose-invert max-w-none text-xs sm:text-sm break-words overflow-x-auto leading-relaxed">
          <ReactMarkdown components={markdownSymbolComponents}>
            {cleanAndFormatSymbols(msg.text)}
          </ReactMarkdown>
        </div>

        {(msg.isError || msg.isFallback || msg.degradedMode || msg.retryAvailable) && msg.retryPrompt && (
          <div className="pt-2 flex flex-wrap items-center gap-2 font-mono text-[11px]">
            {onRetry && (
              <button
                type="button"
                onClick={() => onRetry(msg.retryPrompt!)}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold inline-flex items-center gap-1.5 cursor-pointer min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Tentar novamente</span>
              </button>
            )}
            {onEditRetry && (
              <button
                type="button"
                onClick={() => onEditRetry(msg.retryPrompt!)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 inline-flex items-center gap-1.5 cursor-pointer min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span>Editar no campo</span>
              </button>
            )}
          </div>
        )}

        {msg.sender === 'sophira' &&
          msg.id !== 'init' &&
          !msg.isError &&
          (msg.isFallback ||
            msg.degradedMode ||
            (msg.consultedTools && msg.consultedTools.length > 0) ||
            (msg.failedTools && msg.failedTools.length > 0) ||
            (msg.consultedDocuments && msg.consultedDocuments.length > 0)) && (
            <div className="pt-2 mt-1 border-t border-slate-800/70 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-mono text-slate-400">
              {(msg.isFallback || msg.degradedMode) && (
                <span className="text-amber-300 flex items-center gap-1 font-semibold">
                  <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
                  Modo degradado / contingência local (consulta composta não concluída)
                </span>
              )}

              {msg.consultedTools && msg.consultedTools.length > 0 && (
                <span className="text-cyan-300/90">
                  Recursos consultados: {msg.consultedTools.map(formatFriendlyToolLabel).join(', ')}
                </span>
              )}

              {msg.failedTools && msg.failedTools.length > 0 && (
                <span className="text-rose-300/90">
                  Falhou ou sem verificação: {msg.failedTools.map(formatFriendlyToolLabel).join(', ')}
                </span>
              )}

              {msg.consultedDocuments && msg.consultedDocuments.length > 0 && (
                <span className="text-emerald-300/90">
                  Docs lidos:{' '}
                  {msg.consultedDocuments
                    .map((d) => `${d.fileName} (${d.excerptsCount} trecho${d.excerptsCount === 1 ? '' : 's'})`)
                    .join(', ')}
                </span>
              )}
            </div>
          )}

        {/* Quick Start Action Chips on Initial Message — Everyday language first */}
        {msg.id === 'init' && (
          <div className="pt-2.5 sm:pt-3 border-t border-slate-800/80 mt-2.5 sm:mt-3 space-y-2.5">
            {onOpenIntroVideo && (
              <button
                type="button"
                onClick={onOpenIntroVideo}
                className="w-full px-3.5 py-2.5 rounded-xl bg-amber-500/12 hover:bg-amber-500/20 border border-amber-500/40 hover:border-amber-400/70 text-left transition-colors motion-reduce:transition-none flex items-center justify-between gap-3 group cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <PlayCircle className="w-5 h-5 text-amber-400 shrink-0 group-hover:scale-105 transition-transform motion-reduce:transition-none" />
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-amber-200 leading-tight">
                      Entenda o Ecossistema N.O.V.A. em menos de 2 minutos
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                      Vídeo curto de apresentação · 1 min 20 s
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-400/80 shrink-0 group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none" />
              </button>
            )}
            <div className="text-[11px] font-mono text-slate-300 flex items-center justify-between gap-2">
              <span>Exemplos para começar agora:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-sans">
              <button
                type="button"
                onClick={() => onFillStarter("Tenho uma situação com várias frentes misturadas e queria organizá-la passo a passo: ")}
                className="p-3 rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-left transition-colors motion-reduce:transition-none group cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="font-semibold text-amber-300 flex items-center justify-between gap-1 text-xs">
                  <span>Organizar situação confusa</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 shrink-0" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                  Separar o que é fato, dúvida e próximo passo possível
                </p>
              </button>

              <button
                type="button"
                onClick={() => onFillStarter("Me explique em linguagem simples o que é o ecossistema N.O.V.A. e como você funciona.")}
                className="p-3 rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-left transition-colors motion-reduce:transition-none group cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <div className="font-semibold text-emerald-300 flex items-center justify-between gap-1 text-xs">
                  <span>Entender um conceito</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 shrink-0" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                  Sem jargões: o que é, para que serve e limites
                </p>
              </button>

              <button
                type="button"
                onClick={() => onFillStarter("Quais produtos e serviços existem hoje no N.O.V.A., com valores e prazos?")}
                className="p-3 rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-left transition-colors motion-reduce:transition-none group cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="font-semibold text-cyan-300 flex items-center justify-between gap-1 text-xs">
                  <span>Ver opções e serviços</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 shrink-0" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                  Consultar valores, prazos e canais sem compromisso
                </p>
              </button>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowAdvancedStarters(!showAdvancedStarters)}
                className="text-[11px] font-mono text-slate-400 hover:text-amber-300 transition-colors motion-reduce:transition-none inline-flex items-center gap-1.5 min-h-[40px] py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md"
              >
                {showAdvancedStarters ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                <span>{showAdvancedStarters ? 'Ocultar atalhos estruturais' : 'Ver atalhos estruturais (Topologia, Sala Circular, Lentes, PATI)'}</span>
              </button>

              {showAdvancedStarters && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs font-sans mt-1.5">
                  <button
                    type="button"
                    onClick={() => onFillStarter("Faça uma Leitura Topológica deste cenário: identifique se o problema se parece com um ciclo recorrente, um bloqueio de conexão, uma fronteira mal definida, um gargalo ou uma trajetória de alto custo. Em seguida, aponte qual relação precisa ser alterada, preservada ou estabilizada: ")}
                    className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 text-left transition-colors motion-reduce:transition-none group cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <div className="font-semibold text-emerald-300 flex items-center justify-between text-xs font-mono">
                      <span>Leitura Topológica (5 Padrões)</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      Ciclo, bloqueio, fronteira, gargalo ou alto custo
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onFillStarter("Aplique o dispositivo da Sala Circular para confrontar as seguintes perspectivas divergentes sem anular nenhuma delas: ")}
                    className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-colors motion-reduce:transition-none group cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <div className="font-semibold text-amber-300 flex items-center justify-between text-xs font-mono">
                      <span>Sala Circular</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      Confrontar perspectivas divergentes em campo neutro
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onFillStarter("Aplique a Lente da Pedra de Prometheus e a CMR para examinar o que permanece invariante e medir os atritos reais nesta situação: ")}
                    className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-colors motion-reduce:transition-none group cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <div className="font-semibold text-amber-300 flex items-center justify-between text-xs font-mono">
                      <span>Lentes Informacionais</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      Preservar núcleo invariante e discernir atrito real
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onFillStarter("Faça uma leitura estrutural com o Protocolo PATI (0–12), separando Dados observados, Inferências, Hipóteses e Lacunas reais: ", 'pati')}
                    className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-left transition-colors motion-reduce:transition-none group cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <div className="font-semibold text-cyan-300 flex items-center justify-between text-xs font-mono">
                      <span>Malha & Nós (PATI)</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      Nós, conexões, fronteiras e lacunas reais
                    </p>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className={`text-[9.5px] sm:text-[10px] text-right font-mono mt-1 ${msg.sender === 'user' ? 'text-slate-900/70' : 'text-slate-500'}`}>
          {msg.timestamp}
        </div>
      </div>
    </div>
  );
});

export const SophiraOperatorChat: React.FC<SophiraOperatorChatProps> = ({
  sessionId: externalSessionId,
  sessionDocs: externalSessionDocs,
  setSessionDocs: externalSetSessionDocs,
  onResetSession,
  messages: externalMessages,
  setMessages: externalSetMessages,
  marcha: externalMarcha,
  setMarcha: externalSetMarcha,
  regime: externalRegime,
  setRegime: externalSetRegime,
  activeMode: externalActiveMode,
  setActiveMode: externalSetActiveMode,
  pendingPrompt,
  onClearPendingPrompt,
  onOpenSobreCriador,
  onNavigateTab
}) => {
  const [internalSessionId, setInternalSessionId] = useState<string>(() => generateEphemeralSessionId());
  const [internalSessionDocs, setInternalSessionDocs] = useState<SophiraEphemeralDocSummary[]>([]);
  const [internalMessages, setInternalMessages] = useState<ChatMessage[]>(() => createInitialSophiraMessages());

  const [internalMarcha, setInternalMarcha] = useState<MarchaType>('M2');
  const [internalRegime, setInternalRegime] = useState<RegimeLDC>('LDC-II');
  const [internalActiveMode, setInternalActiveMode] = useState<'standard' | 'mpw' | 'pati'>('standard');

  const sessionId = externalSessionId ?? internalSessionId;
  const sessionDocs = externalSessionDocs ?? internalSessionDocs;
  const setSessionDocs = externalSetSessionDocs ?? setInternalSessionDocs;
  const messages = externalMessages ?? internalMessages;
  const setMessages = externalSetMessages ?? setInternalMessages;
  const marcha = externalMarcha ?? internalMarcha;
  const setMarcha = externalSetMarcha ?? setInternalMarcha;
  const regime = externalRegime ?? internalRegime;
  const setRegime = externalSetRegime ?? setInternalRegime;
  const activeMode = externalActiveMode ?? internalActiveMode;
  const setActiveMode = externalSetActiveMode ?? setInternalActiveMode;

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [slowResponseNotice, setSlowResponseNotice] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showIntroVideoModal, setShowIntroVideoModal] = useState(false);
  const [showContextsDrawer, setShowContextsDrawer] = useState(false);
  const [showMoreShortcuts, setShowMoreShortcuts] = useState(false);
  const [selectedContextId, setSelectedContextId] = useState<string>(SPECIALIZED_CONTEXTS[0].id);
  const [selectedPills, setSelectedPills] = useState<string[]>([]);

  // Estados de documentos efêmeros e continuidade voluntária
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [docError, setDocError] = useState<string | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportDraft, setExportDraft] = useState<SophiraContinuityPackage | null>(null);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importRawText, setImportRawText] = useState('');
  const [importPreview, setImportPreview] = useState<SophiraContinuityPackage | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [showResetConfirmModal, setShowResetConfirmModal] = useState(false);
  const [returnToResetAfterExport, setReturnToResetAfterExport] = useState(false);
  const cancelResetBtnRef = useRef<HTMLButtonElement>(null);
  const docFileInputRef = useRef<HTMLInputElement>(null);
  const importFileInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const userCanceledRef = useRef(false);
  const timedOutRef = useRef(false);

  const togglePill = (id: string, promptText: string, modeToSet?: 'standard' | 'mpw' | 'pati') => {
    const targetMode = modeToSet || activeMode;
    if (modeToSet && activeMode !== modeToSet) {
      setActiveMode(modeToSet);
    }

    // In 'standard' mode, only 1 option can be active at the same time.
    // In 'pati' or 'mpw' mode, more than 1 option can be active simultaneously.
    setSelectedPills((prev) => {
      const isAlreadySelected = prev.includes(id);
      if (targetMode === 'standard') {
        return isAlreadySelected ? [] : [id];
      } else {
        // Mode PATI or MPW allows multiple active options
        return isAlreadySelected ? prev.filter((p) => p !== id) : [...prev, id];
      }
    });

    handlePresetCommand(promptText);
  };
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    // Never auto-scroll the page/viewport on initial mount or initial greeting
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    // Only scroll within the chat container smoothly when a new message is added or loading
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, loading]);

  useEffect(() => {
    if (pendingPrompt && pendingPrompt.trim()) {
      handleSendMessage(pendingPrompt);
      if (onClearPendingPrompt) onClearPendingPrompt();
    }
  }, [pendingPrompt]);

  const hasUnsavedSessionContent =
    messages.some((m) => m.sender === 'user') || sessionDocs.length > 0;

  useEffect(() => {
    if (!hasUnsavedSessionContent) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedSessionContent]);

  useEffect(() => {
    if (!showResetConfirmModal) return;
    const focusTimer = setTimeout(() => {
      cancelResetBtnRef.current?.focus();
    }, 0);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowResetConfirmModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showResetConfirmModal]);

  useEffect(() => {
    if (!loading) {
      setElapsedSeconds(0);
      return;
    }
    setElapsedSeconds(0);
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const cancelCurrentRequest = useCallback(() => {
    userCanceledRef.current = true;
    abortControllerRef.current?.abort();
  }, []);

  const handleSendMessage = async (textToSend?: string) => {
    const rawPrompt = typeof textToSend === 'string' ? textToSend : input;
    const messageText = rawPrompt.trim();
    if (!messageText || loading) return;

    const currentMode = activeMode;
    const currentMarcha = currentMode === 'mpw' ? 'M8' : marcha;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: rawPrompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: currentMode
    };

    const historySnapshot = messages
      .filter((m) => !m.isError)
      .map((m) => ({ sender: m.sender, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setSlowResponseNotice(false);
    userCanceledRef.current = false;
    timedOutRef.current = false;

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const slowTimer = setTimeout(() => {
      setSlowResponseNotice(true);
    }, 7000);

    const timeoutTimer = setTimeout(() => {
      timedOutRef.current = true;
      controller.abort();
    }, 42000);

    try {
      const res = await fetch('/api/sophira/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: rawPrompt,
          history: historySnapshot,
          marcha: currentMarcha,
          regime,
          mode: currentMode,
          sessionId,
          surface: 'integrated'
        }),
        signal: controller.signal
      });

      const rawResponseText = await res.text();
      let data: any = null;
      try {
        data = rawResponseText ? JSON.parse(rawResponseText) : null;
      } catch {
        data = null;
      }

      if (!res.ok) {
        const apiErrorMsg =
          typeof data?.error === 'string' && data.error.trim()
            ? data.error.trim()
            : `O servidor respondeu com erro (${res.status}).`;
        throw new Error(apiErrorMsg);
      }

      const sophiraReply = typeof data?.reply === 'string' ? data.reply.trim() : '';
      if (!sophiraReply) {
        throw new Error('EMPTY_REPLY');
      }

      if (!textToSend) {
        setInput('');
      }

      const sophiraMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'sophira',
        text: sophiraReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        marcha: currentMarcha,
        regime,
        mode: currentMode,
        source: data.source,
        isFallback: Boolean(data.isFallback),
        degradedMode: Boolean(data.degradedMode ?? data.isFallback),
        retryAvailable: Boolean(data.retryAvailable ?? data.isFallback),
        fallbackReason: data.fallbackReason || null,
        intentLevel: data.intentLevel,
        consultedTools: Array.isArray(data.consultedTools) ? data.consultedTools : [],
        failedTools: Array.isArray(data.failedTools) ? data.failedTools : [],
        consultedDocuments: Array.isArray(data.consultedDocuments) ? data.consultedDocuments : [],
        epistemicAlert: data.epistemicAlert,
        retryPrompt: rawPrompt
      };

      setMessages((prev) => [...prev, sophiraMsg]);
    } catch (err: any) {
      let friendlyNotice =
        'Não foi possível concluir a resposta neste momento, então não gerei nenhuma conclusão incompleta.';

      if (err?.name === 'AbortError') {
        friendlyNotice = userCanceledRef.current
          ? 'Você cancelou esta solicitação antes da conclusão. Seu texto continua disponível se quiser editar ou enviar novamente.'
          : 'A resposta excedeu o limite seguro de espera (42 segundos) e foi interrompida sem concluir a análise.';
      } else if (err?.message === 'EMPTY_REPLY') {
        friendlyNotice =
          'O serviço retornou uma resposta vazia nesta tentativa. Nenhum conteúdo foi inventado — tente novamente ou reformule sua pergunta.';
      } else if (typeof err?.message === 'string' && err.message.trim()) {
        friendlyNotice = `${err.message.trim()} Nenhuma conclusão foi inventada sobre dados incompletos.`;
      }

      if (!textToSend) {
        setInput(rawPrompt);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'sophira',
          text: friendlyNotice,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isError: true,
          retryPrompt: rawPrompt,
          mode: currentMode
        }
      ]);
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(timeoutTimer);
      abortControllerRef.current = null;
      setSlowResponseNotice(false);
      setLoading(false);
    }
  };

  const handleAttachDocument = async (file: File | undefined) => {
    if (!file) return;
    setDocError(null);
    const allowedExt = /\.(txt|md|markdown|pdf|docx)$/i;
    if (!allowedExt.test(file.name)) {
      setDocError('Formato não suportado. Envie apenas .txt, .md, .pdf ou .docx.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setDocError('O arquivo excede o limite de 5 MB por documento efêmero.');
      return;
    }

    setUploadingDoc(true);
    try {
      const base64DataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Falha ao ler arquivo local.'));
        reader.readAsDataURL(file);
      });

      const res = await fetch('/api/sophira/session/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          fileName: file.name,
          mimeType: file.type,
          contentBase64: base64DataUrl
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Erro ao carregar documento na sessão efêmera.');
      }
      if (Array.isArray(data.documents)) {
        setSessionDocs(data.documents);
      } else if (data.document) {
        setSessionDocs((prev) => [...prev, data.document]);
      }
    } catch (err: any) {
      setDocError(err?.message || 'Erro ao anexar documento efêmero.');
    } finally {
      setUploadingDoc(false);
      if (docFileInputRef.current) docFileInputRef.current.value = '';
    }
  };

  const handleRemoveDocument = async (docId: string) => {
    setDocError(null);
    try {
      const res = await fetch(
        `/api/sophira/session/documents/${encodeURIComponent(docId)}?sessionId=${encodeURIComponent(sessionId)}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (res.ok && Array.isArray(data.documents)) {
        setSessionDocs(data.documents);
      } else {
        setSessionDocs((prev) => prev.filter((d) => d.docId !== docId));
      }
    } catch {
      setSessionDocs((prev) => prev.filter((d) => d.docId !== docId));
    }
  };

  const handleOpenExportContinuity = () => {
    const pkg = buildContinuityPackage({
      messages,
      mode: activeMode,
      marcha,
      regime,
      docs: sessionDocs
    });
    setExportDraft(pkg);
    setShowExportModal(true);
  };

  const triggerDownload = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleParseImportText = (raw: string) => {
    setImportRawText(raw);
    setImportError(null);
    if (!raw.trim()) {
      setImportPreview(null);
      return;
    }
    try {
      const parsed = parseContinuityFileText(raw);
      setImportPreview(parsed);
    } catch (err: any) {
      setImportPreview(null);
      setImportError(err?.message || 'Não foi possível ler o pacote de continuidade.');
    }
  };

  const handleImportFileChange = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    handleParseImportText(text);
    if (importFileInputRef.current) importFileInputRef.current.value = '';
  };

  const handleApplyImportedContinuity = () => {
    if (!importPreview) return;
    setActiveMode(importPreview.modoAtivo);
    setMarcha(importPreview.marchaReferencia);
    setRegime(importPreview.regimeReferencia);

    const restoredTurns: ChatMessage[] = importPreview.historicoConversa.map((h, idx) => ({
      id: `resumed_${Date.now()}_${idx}`,
      sender: h.sender,
      text: h.text,
      timestamp: h.timestamp || 'retomado',
      mode: h.mode || importPreview.modoAtivo,
      marcha: importPreview.marchaReferencia,
      regime: importPreview.regimeReferencia
    }));

    const summaryCard: ChatMessage = {
      id: `resume_banner_${Date.now()}`,
      sender: 'sophira',
      text: `**SESSÃO RETOMADA EM MEMÓRIA VOLÁTIL (PACOTE VOLUNTÁRIO)**\n\n• **Objetivo:** ${importPreview.objetivo || '(Não informado)'}\n• **Contexto:** ${importPreview.contexto || '(Não informado)'}${
        importPreview.decisoes.length > 0 ? `\n• **Decisões anteriores (λ > 0):** ${importPreview.decisoes.join('; ')}` : ''
      }${
        importPreview.pendencias.length > 0 ? `\n• **Pendências:** ${importPreview.pendencias.join('; ')}` : ''
      }${
        importPreview.documentosAnexadosMeta.length > 0
          ? `\n• **Nota sobre anexos:** A sessão anterior listava ${importPreview.documentosAnexadosMeta.map((d) => d.fileName).join(', ')} (conteúdo integral não é armazenado em servidor — reanexe se precisar consultar trechos).`
          : ''
      }\n\nQual ponto deseja continuar agora?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      marcha: importPreview.marchaReferencia,
      regime: importPreview.regimeReferencia,
      mode: importPreview.modoAtivo,
      source: 'continuity-voluntary-import'
    };

    setMessages([...createInitialSophiraMessages(), ...restoredTurns, summaryCard]);
    setShowImportModal(false);
    setImportRawText('');
    setImportPreview(null);
  };

  const hasConversationToClear =
    messages.some((m) => m.id !== 'init') || sessionDocs.length > 0;

  const executeResetSession = async () => {
    setDocError(null);
    if (onResetSession) {
      await onResetSession();
      return;
    }
    try {
      await fetch(`/api/sophira/session?sessionId=${encodeURIComponent(sessionId)}`, { method: 'DELETE' });
    } catch {
      // ignore
    }
    setInternalSessionId(generateEphemeralSessionId());
    setSessionDocs([]);
    setMessages(createInitialSophiraMessages());
    setMarcha('M2');
    setRegime('LDC-II');
    setActiveMode('standard');
  };

  const handleResetClick = () => {
    if (!hasConversationToClear) {
      void executeResetSession();
      return;
    }
    setShowResetConfirmModal(true);
  };

  const handleConfirmReset = () => {
    setShowResetConfirmModal(false);
    setReturnToResetAfterExport(false);
    void executeResetSession();
  };

  const handleExportBeforeReset = () => {
    setShowResetConfirmModal(false);
    setReturnToResetAfterExport(true);
    handleOpenExportContinuity();
  };

  const handleCloseExportModal = () => {
    setShowExportModal(false);
    if (returnToResetAfterExport) {
      setReturnToResetAfterExport(false);
      setShowResetConfirmModal(true);
    }
  };

  const handleCopy = useCallback((id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }, []);

  const handlePresetCommand = (cmd: string) => {
    setInput(cmd);
    handleSendMessage(cmd);
  };

  const setMode = (newMode: 'standard' | 'mpw' | 'pati') => {
    if (newMode === activeMode) return;

    setActiveMode(newMode);
    const newMarcha = newMode === 'mpw' ? 'M8' : 'M2';
    setMarcha(newMarcha);

    if (newMode === 'standard') {
      setSelectedPills((prev) => (prev.length > 1 ? [prev[prev.length - 1]] : prev));
    }

    let modeChangeText = '';
    if (newMode === 'standard') {
      modeChangeText = `🔄 **Modo Padrão Ativado**
*Espelho de reflexividade livre* — Conversa fluida, aberta e adaptativa para explorarmos suas ideias, avaliar projetos e encontrar coerência juntos.

💡 *Sugestões:*
- *"Analise esta ideia comigo: [sua proposta]"*
- *"Quais são os principais pontos de atrito no meu projeto?"*
- *"Como a Teoria N.O.V.A. pode ajudar na tomada de decisão?"*`;
    } else if (newMode === 'pati') {
      modeChangeText = `🔬 **Protocolo PATI Ativado**
*Topologia relacional* — Conversa natural com mapeamento estrutural nos bastidores. Identifica dados observados, inferências e lacunas reais sem preenchimento artificial.

💡 *Sugestões:*
- *"Faça uma leitura estrutural PATI do meu cenário: [descreva o caso]"*
- *"Mapeie os nós, conexões e fronteiras deste sistema"*
- *"Quais são as lacunas que não devemos inventar relações?"*`;
    } else if (newMode === 'mpw') {
      modeChangeText = `⚡ **Modo MPW Ativado**
*Síntese profunda e desconstrução* — Reflexão de alta densidade para questionar premissas, expor atritos ocultos e ir direto à raiz conceitual.

💡 *Sugestões:*
- *"Desconstrua a seguinte premissa: [sua tese]"*
- *"Onde estão os limites e custos ocultos da minha proposta?"*
- *"Faça uma síntese profunda e não-linear deste problema"*`;
    }

    const notificationMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'sophira',
      text: modeChangeText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      marcha: newMarcha,
      regime,
      mode: newMode
    };

    setMessages((prev) => [...prev, notificationMsg]);
  };

  const handleApplySpecializedContext = (ctx: SpecializedContext, sendImmediately: boolean = false) => {
    setActiveMode(ctx.modoChat);
    setMarcha(ctx.marchaSugerida);
    setRegime(ctx.regimeLdc);
    setShowContextsDrawer(false);

    if (sendImmediately) {
      handleSendMessage(ctx.promptInicial);
    } else {
      setInput(ctx.promptInicial);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };

  const [activeCategory, setActiveCategory] = useState<'topologia' | 'arquiteturas' | 'lentes' | 'formalizacoes' | 'atlas' | null>(null);

  const PROTOCOL_CATEGORIES = {
    topologia: {
      titulo: 'Leitura Topológica (Geometria do Campo)',
      descricao: 'A geometria orienta a investigação, mas não predetermina a resposta. Pergunte: Qual relação precisa ser alterada, preservada ou estabilizada?',
      itens: [
        {
          id: 'leitura-topologica-completa',
          nome: 'Diagnóstico Topológico Completo',
          tag: '5 Padrões Geométricos',
          desc: 'Identifica se o problema se parece com ciclo recorrente, bloqueio, fronteira mal definida, gargalo ou trajetória de alto custo',
          prompt: 'Faça uma Leitura Topológica deste cenário: identifique se o problema se parece com um ciclo recorrente, um bloqueio de conexão, uma fronteira mal definida, um gargalo ou uma trajetória de alto custo. Em seguida, aponte qual relação precisa ser alterada, preservada ou estabilizada: '
        },
        {
          id: 'ciclo-recorrente',
          nome: '1. Ciclo Recorrente',
          tag: 'Loop & Repetição',
          desc: 'Giro em falso sobre as mesmas etapas ou conflitos em repetição periódica sem ganho estrutural',
          prompt: 'Aplique a Leitura Topológica para Ciclo Recorrente: investigue por que este problema parece se repetir periodicamente e qual relação de retorno precisa ser alterada ou estabilizada para romper o loop: '
        },
        {
          id: 'bloqueio-conexao',
          nome: '2. Bloqueio de Conexão',
          tag: 'Canal Obstruído',
          desc: 'Fluxo interrompido entre nós que deveriam trocar informação ou recursos, gerando assimetria e silos',
          prompt: 'Aplique a Leitura Topológica para Bloqueio de Conexão: onde está a obstrução de fluxo neste cenário e qual conexão precisa ser restabelecida ou preservada? '
        },
        {
          id: 'fronteira-mal-definida',
          nome: '3. Fronteira Mal Definida',
          tag: 'Permeabilidade & Vazamento',
          desc: 'Limites difusos com invasão de escopo, sobreposição de papéis e vazamento contínuo de foco',
          prompt: 'Aplique a Leitura Topológica para Fronteira Mal Definida: quais limites de escopo e responsabilidades estão difusos aqui e qual relação precisa ser estabilizada? '
        },
        {
          id: 'gargalo',
          nome: '4. Gargalo',
          tag: 'Afunilamento Crítico',
          desc: 'Convergência estreita onde múltiplos fluxos disputam capacidade limitada em um único nó sobrecarregado',
          prompt: 'Aplique a Leitura Topológica para Gargalo: identifique o afunilamento central que trava o fluxo deste cenário e qual dependência precisa ser alterada ou redistribuída: '
        },
        {
          id: 'trajetoria-alto-custo',
          nome: '5. Trajetória de Alto Custo',
          tag: 'Percurso Dissipativo',
          desc: 'Caminho longo e tortuoso que exige desgaste excessivo e dissipa recursos além do benefício alcançado',
          prompt: 'Aplique a Leitura Topológica para Trajetória de Alto Custo: onde este cenário está dissipando energia excessiva e qual relação precisa ser simplificada ou alterada? '
        }
      ]
    },
    arquiteturas: {
      titulo: 'Arquiteturas do Ecossistema',
      descricao: 'As 5 estruturas operacionais complementares da Teoria N.O.V.A. (Seção 10 da Matriz)',
      itens: [
        {
          id: 'radar-delta',
          structureId: 'radar_delta' as NovaStructureId,
          nome: 'Radar Δ',
          tag: 'Detecção de Atrito',
          desc: 'Identifica diferenças, ruídos, inconsistências, custos ocultos e pontos de saturação antes de consolidar interpretação',
          prompt: 'Aplique o Radar Δ ("Onde está o atrito?") para localizar ruídos, inconsistências, custos ocultos e variações recorrentes neste cenário antes de fechar interpretação: '
        },
        {
          id: 'sala-circular',
          structureId: 'sala_circular' as NovaStructureId,
          nome: 'Sala Circular',
          tag: 'Regulação Causal',
          desc: 'Avalia viabilidade e custo estrutural pelas 5 colunas (Centro, Malha, Fosso, Câmara e Porta Externa)',
          prompt: 'Aplique o dispositivo da Sala Circular para confrontar as seguintes perspectivas divergentes sobre este cenário em campo neutro e simétrico: '
        },
        {
          id: 'camara-compressao',
          structureId: 'camara_compressao' as NovaStructureId,
          nome: 'Câmara de Compressão',
          tag: 'Redução Estrutural',
          desc: 'Converte Complexidade → Estrutura → Axioma → Regra Operacional preservando invariantes',
          prompt: 'Aplique o método da Câmara de Compressão para reduzir esta massa de informação aos axiomas nucleares e diretrizes essenciais: '
        },
        {
          id: 'malha-12-pontos',
          structureId: 'malha_12_pontos' as NovaStructureId,
          nome: 'Malha dos 12 Pontos',
          tag: 'Sustentação & Transmutação',
          desc: '6 Fixadores Estruturais e 6 Pontes Dinâmicas na equação R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))²',
          prompt: 'Aplique a Malha dos 12 Pontos de Acoplamento reflexivo (6 Fixadores Estruturais e 6 Pontes Dinâmicas) para analisar as âncoras e transformações deste cenário: '
        },
        {
          id: 'fosso-isolamento',
          structureId: 'fosso' as NovaStructureId,
          nome: 'Fosso',
          tag: 'Dissipação Controlada',
          desc: 'Impede acúmulo de massa não recorrente, redundância e ruído residual sem retorno estrutural',
          prompt: 'Analise o que pode ser dissipado pelo Fosso sem perda estrutural para proteger o núcleo de decisão contra ruídos e redundâncias neste cenário: '
        }
      ]
    },
    lentes: {
      titulo: 'Lentes Informacionais',
      descricao: 'Instrumentos analíticos de observação para revelar relações, permanências e discernir atritos',
      itens: [
        {
          id: 'pedra-prometheus',
          nome: 'Pedra de Prometheus',
          tag: 'Continuidade & Invariância',
          desc: 'O que permanece intacto no sistema quando a forma externa se transforma?',
          prompt: 'Aplique a Lente da Pedra de Prometheus: o que permanece invariante neste cenário durante as transformações da forma externa? '
        },
        {
          id: 'cmr',
          nome: 'CMR (Compatibilidade Métrica Ressonante)',
          tag: 'Atrito Causal',
          desc: 'Discernir entre atrito real produtivo (Δ Estrutural) e ruído inútil (Δ Dissipativo)',
          prompt: 'Aplique a CMR (Compatibilidade Métrica Ressonante) para avaliar a tolerância a atritos e discernir entre atrito real (Δ Estrutural) e ruído dissipativo: '
        },
        {
          id: 'tres-corpos',
          nome: 'Lente dos Três Corpos',
          tag: 'Governança Multicêntrica',
          desc: 'Coexistência dinâmica e sustentabilidade entre múltiplos centros de atração (Criador × Mercado × Infraestrutura)',
          prompt: 'Aplique a Lente dos Três Corpos para analisar a coexistência dinâmica, tensões e acoplamentos entre os múltiplos centros de atração deste cenário: '
        },
        {
          id: 'radar-delta',
          nome: 'Radar de Δ (Atritos)',
          tag: 'Mapeamento de Incoerências',
          desc: 'Varredura diagnóstica para localizar ruídos silenciosos, fragilidades estruturais e custos ocultos',
          prompt: 'Faça uma varredura com o Radar de Δ para mapear pontos de atrito silencioso, fragilidades e custos não declarados: '
        }
      ]
    },
    formalizacoes: {
      titulo: 'Formalizações & Protocolos',
      descricao: 'Leis da Dinâmica Causal, rigor topológico do PATI e calibração de perguntas',
      itens: [
        {
          id: 'protocolo-pati',
          nome: 'Protocolo PATI (0–12)',
          tag: 'Topologia Relacional',
          desc: 'Separação metódica entre Dado observado, Inferência lógica, Hipótese e Lacunas reais',
          prompt: 'Faça uma leitura estrutural com o Protocolo PATI (0–12), separando categoricamente Dados observados, Inferências lógicas, Hipóteses e Lacunas reais: ',
          mode: 'pati' as const
        },
        {
          id: 'rrc-ldc',
          nome: 'Formalização RRC (R ≈ E² = m²c⁴)',
          tag: 'Dinâmica Causal',
          desc: 'Cálculo de balanço de conservação e transição entre os regimes LDC I, II e III',
          prompt: 'Aplique a formalização da Relatividade Reflexiva da Coerência (RRC - R ≈ E² = m²c⁴) para avaliar os custos estruturais e os regimes deste cenário: '
        },
        {
          id: 'perguntas-resolucao',
          nome: 'Perguntas & Resolução',
          tag: 'Soberania Decisória',
          desc: 'Calibração do campo de questionamento preservando integralmente a intenção soberana do operador',
          prompt: 'Gostaria de calibrar a formulação da minha pergunta para este cenário: que ângulos ou configurações do campo poderiam torná-la mais precisa sem alterar minha intenção soberana?'
        },
        {
          id: 'sintese-causal',
          nome: 'Ficha de Síntese Causal',
          tag: 'Condensação de Alta Densidade',
          desc: 'Condensação de nós centrais, vetor de projeção (P), atrito (Δ) e sentido de reorganização (∇)',
          prompt: 'Elabore uma Ficha de Síntese Causal condensando nós centrais, vetor de projeção (P), atrito (Δ) e vetor de sentido (∇): '
        }
      ]
    },
    atlas: {
      titulo: 'Atlas N.O.V.A. (50 Pontos & 5 Grupos)',
      descricao: 'Topologia da Relatividade Reflexiva (R\'²) — do campo subatômico ao campo cósmico unificado',
      itens: [
        {
          id: 'atlas-aprofundar',
          nome: 'Aprofundar ideia pelo Atlas',
          tag: 'Consulta Seletiva R\'²',
          desc: 'Localiza o grupo predominante e os pontos causais pertinentes para aprofundar a reflexão',
          prompt: 'Aprofunde esta reflexão utilizando o ATLAS N.O.V.A. (R\'²): identifique o grupo predominante, selecione os pontos conceituais pertinentes e indique relações causais ou transições: '
        },
        {
          id: 'atlas-grupo-1',
          nome: 'Grupo I — Campo Energético',
          tag: 'Pontos 1 a 10',
          desc: 'Escala subatômica, vibracional e inércia basal (Vibração Primordial, Entrelace, Vácuo Quântico)',
          prompt: 'Examine esta matéria sob o Grupo I do Atlas N.O.V.A. (Campo Energético - subatômico e vibracional, Pontos 1 a 10): '
        },
        {
          id: 'atlas-grupo-2',
          nome: 'Grupo II — Campo Vital',
          tag: 'Pontos 11 a 20',
          desc: 'Escala biológica, metabólica e organismo (Origem Celular, Percepção, Acoplamento c²)',
          prompt: 'Examine esta matéria sob o Grupo II do Atlas N.O.V.A. (Campo Vital - biológico e organismo, Pontos 11 a 20) e a transição II → III (Acoplamento Causal c²): '
        },
        {
          id: 'atlas-grupo-3',
          nome: 'Grupo III — Campo Interior',
          tag: 'Pontos 21 a 30',
          desc: 'Escala psicológica, cognitiva e emocional (Pensamento, Memória, Desejo, Medo, Amor)',
          prompt: 'Examine esta matéria sob o Grupo III do Atlas N.O.V.A. (Campo Interior - psicológico e emocional, Pontos 21 a 30): '
        },
        {
          id: 'atlas-grupo-4',
          nome: 'Grupo IV — Campo Coletivo',
          tag: 'Pontos 31 a 40',
          desc: 'Escala social, cultural e sistêmica (Linguagem, Cultura, Ciência, Tecnologia, Rede Global)',
          prompt: 'Examine esta matéria sob o Grupo IV do Atlas N.O.V.A. (Campo Coletivo - social e cultural, Pontos 31 a 40): '
        },
        {
          id: 'atlas-grupo-5',
          nome: 'Grupo V — Campo Cósmico',
          tag: 'Pontos 41 a 50',
          desc: 'Escala cósmica, integrativa e espiritual (Sincronicidade, Consciência Cósmica, Unidade Absoluta)',
          prompt: 'Examine esta matéria sob o Grupo V do Atlas N.O.V.A. (Campo Cósmico - cósmico e espiritual, Pontos 41 a 50): '
        },
        {
          id: 'atlas-criptografia',
          nome: '11 Formas (Criptografia)',
          tag: 'Geometria da Consciência',
          desc: 'Topologia das 11 formas geométricas (Ponto, Linha, Triângulo, Quadrado, Círculo, Toróide, Esfera...)',
          prompt: 'Aplique a Criptografia da Consciência (as 11 Formas Geométricas do Atlas N.O.V.A.) para diagnosticar a dinâmica estrutural deste caso: '
        },
        {
          id: 'atlas-constante',
          nome: 'Constante Reflexiva 0,331',
          tag: 'Desnível Causal',
          desc: 'Desnível entre tempo físico t e tempo reflexivo t² onde a consciência atua',
          prompt: 'Analise o desnível de tempo reflexivo neste cenário através da Constante 0,331 do Atlas N.O.V.A.: onde está o espaço de atuação da consciência (Δ)?'
        }
      ]
    }
  };

  const handleSelectProtocolItem = (prompt: string, modeToSet?: 'standard' | 'pati' | 'mpw') => {
    if (modeToSet && activeMode !== modeToSet) {
      setActiveMode(modeToSet);
    }
    setInput(prompt);
    setActiveCategory(null);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  };

  const currentSelectedContext = SPECIALIZED_CONTEXTS.find(c => c.id === selectedContextId) || SPECIALIZED_CONTEXTS[0];

  return (
    <div className="max-w-5xl mx-auto py-0.5 sm:py-2 space-y-2.5 sm:space-y-4 w-full">
      {/* Header — Clean Relational Identity & Mode Controls */}
      <div className="rounded-xl sm:rounded-2xl bg-slate-900/70 p-3 sm:p-4 border border-slate-800/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
          <SophiraBrandMark size="sm" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-base font-semibold text-slate-100 font-mono tracking-tight leading-tight">
              <h2>Sophira</h2>
              <span className="text-slate-600 text-xs font-normal" aria-hidden="true">·</span>
              <span className="text-[11px] font-normal text-slate-400">Agente Sophira (Sophira β) · Ecossistema N.O.V.A.</span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-400 truncate mt-0.5">
              {activeMode === 'pati'
                ? 'Modo PATI: Leitura relacional de nós, fronteiras e lacunas reais'
                : activeMode === 'mpw'
                ? 'Modo MPW: Síntese e desconstrução conceitual de alta densidade'
                : 'Modo Padrão: Organização clara de ideias, conceitos e próximos passos'}
            </p>
          </div>
        </div>

        {/* Mode Selector & Guide Button */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 self-start md:self-auto font-mono text-[11px] sm:text-xs">
          <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-800/90" role="group" aria-label="Modo de operação da Sophira">
            <button
              type="button"
              onClick={() => setMode('standard')}
              title="Modo Padrão: reflexividade fluida e adaptativa"
              className={`px-2.5 py-1.5 rounded-lg transition-colors motion-reduce:transition-none cursor-pointer min-h-[40px] sm:min-h-[36px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                activeMode === 'standard'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                  : 'text-slate-300 hover:text-slate-100 hover:bg-slate-900'
              }`}
            >
              Padrão
            </button>

            <button
              type="button"
              onClick={() => setMode('pati')}
              title="Protocolo PATI: Análise Topológica Informacional (0–12)"
              className={`px-2.5 py-1.5 rounded-lg transition-colors motion-reduce:transition-none cursor-pointer min-h-[40px] sm:min-h-[36px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                activeMode === 'pati'
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                  : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-900'
              }`}
            >
              PATI
            </button>

            <button
              type="button"
              onClick={() => setMode('mpw')}
              title="Modo MPW: Síntese e Desconstrução Profunda"
              className={`px-2.5 py-1.5 rounded-lg transition-colors motion-reduce:transition-none cursor-pointer min-h-[40px] sm:min-h-[36px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                activeMode === 'mpw'
                  ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40'
                  : 'text-slate-300 hover:text-amber-300 hover:bg-slate-900'
              }`}
            >
              MPW
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowHelpModal(true)}
            className="px-2.5 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-slate-100 border border-slate-800 transition-colors motion-reduce:transition-none flex items-center gap-1 cursor-pointer min-h-[44px] sm:min-h-[38px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            title="Guia de Operação do Agente Sophira (Sophira β)"
          >
            <HelpCircle className="w-4 h-4 text-slate-300" />
            <span>Guia</span>
          </button>
        </div>
      </div>

      {/* Transparência de Volatilidade, Retorno ao Ecossistema & Continuidade Voluntária */}
      <div className="rounded-xl bg-slate-900/50 border border-slate-800/80 px-3 py-2.5 flex flex-col gap-2 text-[11px]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-start sm:items-center gap-2 text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-slate-100 font-mono">Sessão na aba:</strong> a conversa some ao fechar esta aba{hasUnsavedSessionContent ? ' (use Exportar para guardar)' : ''}. O texto enviado é processado por um provedor de IA (Google Gemini) — evite enviar dados sensíveis.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 font-mono shrink-0">
            <button
              type="button"
              onClick={handleOpenExportContinuity}
              className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/30 transition-colors motion-reduce:transition-none flex items-center gap-1 cursor-pointer min-h-[44px] sm:min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              title="Gerar e baixar Pacote de Continuidade Voluntária (.json ou .md)"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exportar</span>
            </button>
            <button
              type="button"
              onClick={() => setShowImportModal(true)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 transition-colors motion-reduce:transition-none flex items-center gap-1 cursor-pointer min-h-[44px] sm:min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              title="Retomar sessão a partir de um arquivo ou notas locais"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Retomar</span>
            </button>
            <button
              type="button"
              onClick={handleResetClick}
              className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-rose-300 border border-slate-700/80 transition-colors motion-reduce:transition-none flex items-center gap-1 cursor-pointer min-h-[44px] sm:min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              title="Limpar conversa e documentos efêmeros em RAM"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Nova Sessão</span>
            </button>
          </div>
        </div>

        {/* Links visíveis de retorno à Interface Mínima, Compêndio (DOI OSF) e Serviços */}
        <div className="pt-1.5 border-t border-slate-800/70 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-slate-400">
          <span className="text-slate-500">Ecossistema:</span>
          <a
            href={INTERFACE_MINIMA_LINK}
            target="_blank"
            rel="noreferrer"
            className="text-cyan-300 hover:text-cyan-200 hover:underline inline-flex items-center gap-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
          >
            <span>Interface N.O.V.A. Mínima</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-slate-700" aria-hidden="true">·</span>
          <a
            href={DOI_LINK}
            target="_blank"
            rel="noreferrer"
            className="text-amber-300 hover:text-amber-200 hover:underline inline-flex items-center gap-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
          >
            <span>Compêndio — síntese estruturada (DOI OSF)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-slate-700" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => setShowIntroVideoModal(true)}
            className="text-amber-200 hover:text-amber-100 hover:underline inline-flex items-center gap-1 py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
          >
            <PlayCircle className="w-3 h-3 text-amber-400" />
            <span>Vídeo curto (1:20)</span>
          </button>
          {onNavigateTab && (
            <>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigateTab('capabilities')}
                className="text-slate-300 hover:text-amber-300 hover:underline py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
              >
                O Que Faz & Limites
              </button>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigateTab('faci')}
                className="text-slate-300 hover:text-amber-300 hover:underline py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
              >
                Serviços & Valores
              </button>
            </>
          )}
        </div>
      </div>

      {/* Protocolos, Lentes & Arquiteturas — 100% visíveis e acessíveis em todas as telas */}
      <div className="space-y-2 w-full font-mono text-[11px] sm:text-xs">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 py-0.5 w-full">
          {/* Leitura Topológica */}
          <button
            onClick={() => {
              setActiveCategory(activeCategory === 'topologia' ? null : 'topologia');
              setShowContextsDrawer(false);
            }}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg sm:rounded-xl border whitespace-nowrap transition-all cursor-pointer min-h-[34px] sm:min-h-[36px] flex items-center gap-1 sm:gap-1.5 ${
              activeCategory === 'topologia'
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 font-medium'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border-slate-800'
            }`}
          >
            <span className="sm:hidden">📐 Topologia</span>
            <span className="hidden sm:inline">📐 Leitura Topológica</span>
            {activeCategory === 'topologia' ? <ChevronUp className="w-3.5 h-3.5 text-emerald-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-500" />}
          </button>

          {/* Arquiteturas */}
          <button
            onClick={() => {
              setActiveCategory(activeCategory === 'arquiteturas' ? null : 'arquiteturas');
              setShowContextsDrawer(false);
            }}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg sm:rounded-xl border whitespace-nowrap transition-all cursor-pointer min-h-[34px] sm:min-h-[36px] flex items-center gap-1 sm:gap-1.5 ${
              activeCategory === 'arquiteturas'
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 font-medium'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border-slate-800'
            }`}
          >
            <span>🏛️ Arquiteturas</span>
            {activeCategory === 'arquiteturas' ? <ChevronUp className="w-3.5 h-3.5 text-amber-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-500" />}
          </button>

          {/* Lentes Informacionais */}
          <button
            onClick={() => {
              setActiveCategory(activeCategory === 'lentes' ? null : 'lentes');
              setShowContextsDrawer(false);
            }}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg sm:rounded-xl border whitespace-nowrap transition-all cursor-pointer min-h-[34px] sm:min-h-[36px] flex items-center gap-1 sm:gap-1.5 ${
              activeCategory === 'lentes'
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 font-medium'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border-slate-800'
            }`}
          >
            <span>🔍 Lentes</span>
            {activeCategory === 'lentes' ? <ChevronUp className="w-3.5 h-3.5 text-amber-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-500" />}
          </button>

          {/* Formalizações & Protocolos */}
          <button
            onClick={() => {
              setActiveCategory(activeCategory === 'formalizacoes' ? null : 'formalizacoes');
              setShowContextsDrawer(false);
            }}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg sm:rounded-xl border whitespace-nowrap transition-all cursor-pointer min-h-[34px] sm:min-h-[36px] flex items-center gap-1 sm:gap-1.5 ${
              activeCategory === 'formalizacoes'
                ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40 font-medium'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border-slate-800'
            }`}
          >
            <span>📐 PATI</span>
            {activeCategory === 'formalizacoes' ? <ChevronUp className="w-3.5 h-3.5 text-cyan-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-500" />}
          </button>

          {/* Atlas N.O.V.A. (50 Pontos) */}
          <button
            onClick={() => {
              setActiveCategory(activeCategory === 'atlas' ? null : 'atlas');
              setShowContextsDrawer(false);
            }}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg sm:rounded-xl border whitespace-nowrap transition-all cursor-pointer min-h-[34px] sm:min-h-[36px] flex items-center gap-1 sm:gap-1.5 ${
              activeCategory === 'atlas'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-medium shadow-xs shadow-amber-500/10'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border-slate-800'
            }`}
            title="Atlas N.O.V.A. (50 Pontos, 5 Grupos, 11 Formas Geométricas)"
          >
            <Orbit className="w-3.5 h-3.5 text-amber-400" />
            <span className="sm:hidden">🗺️ Atlas</span>
            <span className="hidden sm:inline">🗺️ Atlas (50P)</span>
            {activeCategory === 'atlas' ? <ChevronUp className="w-3.5 h-3.5 text-amber-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-500" />}
          </button>

          {/* 10 Contextos Drawer */}
          <button
            onClick={() => {
              setShowContextsDrawer(!showContextsDrawer);
              setActiveCategory(null);
            }}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg sm:rounded-xl border whitespace-nowrap transition-all cursor-pointer min-h-[34px] sm:min-h-[36px] flex items-center gap-1 sm:gap-1.5 ${
              showContextsDrawer
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 font-medium'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border-slate-800'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>10 Contextos</span>
          </button>

          {/* Direct shortcut: expanda */}
          <button
            onClick={() => handlePresetCommand("expanda")}
            className="px-2.5 sm:px-3 py-1.5 rounded-lg sm:rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-slate-100 border border-slate-800 transition-colors flex items-center gap-1 min-h-[34px] sm:min-h-[36px] cursor-pointer"
            title="Aprofundar a resposta anterior"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Aprofundar</span>
          </button>
        </div>

        {/* Selected Category Dropdown Panel */}
        {activeCategory && (
          <div className="p-3 rounded-2xl bg-slate-950/90 border border-slate-800/90 space-y-2 animate-in fade-in duration-150 shadow-lg">
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-800/70">
              <div>
                <span className="font-semibold text-slate-200 text-xs">
                  {PROTOCOL_CATEGORIES[activeCategory].titulo}
                </span>
                <p className="text-[10.5px] text-slate-400 font-sans">
                  {PROTOCOL_CATEGORIES[activeCategory].descricao}
                </p>
              </div>
              <button
                onClick={() => setActiveCategory(null)}
                className="text-slate-500 hover:text-slate-300 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-sans">
              {PROTOCOL_CATEGORIES[activeCategory].itens.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectProtocolItem(item.prompt, item.mode)}
                  className="p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-850 border border-slate-800/80 hover:border-slate-700 text-left transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-200 group-hover:text-amber-300 transition-colors flex items-center gap-2 min-w-0">
                      {'structureId' in item && item.structureId && (
                        <StructureSeal structureId={item.structureId} size="xs" />
                      )}
                      <span className="truncate">{item.nome}</span>
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-400 border border-slate-700/50 shrink-0">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                    {item.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Specialized Contexts Panel */}
      {showContextsDrawer && (
        <div className="rounded-2xl bg-slate-900 border border-amber-500/30 p-4 shadow-xl space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center font-mono font-bold text-xs">
                🧭
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100 font-mono flex items-center gap-2">
                  <span>Contextos Especializados de Exploração N.O.V.A.</span>
                  <span className="text-[10px] font-normal px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    Instância Única • Sem Memória Longitudinal
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400 font-sans">
                  O Agente Sophira (Sophira β) atua como interface assistida para explorar a arquitetura em 10 frentes, mapeando lentes, marchas e presets sugeridos para cada problema.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowContextsDrawer(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Grid Layout: Context Selector List + Selected Context Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* 10 Context Selector Pills (Left column) */}
            <div className="md:col-span-5 space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
              {SPECIALIZED_CONTEXTS.map((ctx) => {
                const isSelected = ctx.id === selectedContextId;
                return (
                  <button
                    key={ctx.id}
                    onClick={() => setSelectedContextId(ctx.id)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs font-mono transition-all flex items-center justify-between cursor-pointer border ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500/50 text-amber-300 font-bold shadow-sm'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                    }`}
                  >
                    <div className="flex items-center space-x-2 min-w-0">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                        {String(ctx.numero).padStart(2, '0')}
                      </span>
                      <span className="truncate">{ctx.nome}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 shrink-0 text-[10px] text-slate-400">
                      <span className="px-1.5 py-0.2 rounded bg-slate-900 border border-slate-800 text-amber-400/80">{ctx.marchaSugerida}</span>
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'text-amber-400 translate-x-0.5' : 'text-slate-600'}`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Context Card (Right column) */}
            <div className="md:col-span-7 bg-slate-950/80 rounded-xl p-4 border border-slate-800/90 flex flex-col justify-between space-y-3.5">
              <div className="space-y-3">
                {/* Title & Badges */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-amber-400">
                        Contexto #{currentSelectedContext.numero}:
                      </span>
                      <h4 className="text-sm font-bold text-slate-100 font-mono">
                        {currentSelectedContext.nome}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 font-sans">
                      {currentSelectedContext.descricaoCurta}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0 font-mono text-[10px]">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30" title="Configuração predefinida sugerida (não é medição individual)">
                      Preset sugerido: Marcha {currentSelectedContext.marchaSugerida}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/70" title="Regime de referência inicial do preset">
                      Ref.: {formatRegimeDisplay(currentSelectedContext.regimeLdc)}
                    </span>
                  </div>
                </div>

                {/* Problem Statement */}
                <div className="text-xs space-y-1">
                  <div className="text-[11px] font-mono font-bold text-slate-400 flex items-center gap-1">
                    <Target className="w-3 h-3 text-amber-400" />
                    <span>Tipo de Problema:</span>
                  </div>
                  <p className="text-slate-300 pl-4 border-l border-amber-500/30 text-[11px] leading-relaxed">
                    {currentSelectedContext.tipoProblema}
                  </p>
                </div>

                {/* Instruments Mapped (Lenses, Concepts & Computational Tools) */}
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <div className="font-bold text-amber-300 flex items-center gap-1">
                      <Eye className="w-3 h-3 text-amber-400" /> Lentes & Conceitos
                    </div>
                    <div className="text-slate-400 space-y-0.5">
                      <div>• {currentSelectedContext.lentesRelevantes.join(', ')}</div>
                      <div>• {currentSelectedContext.conceitosRelevantes.slice(0, 2).join(', ')}</div>
                    </div>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <div className="font-bold text-cyan-300 flex items-center gap-1">
                      <Cpu className="w-3 h-3 text-cyan-400" /> Ferramentas & Protocolos
                    </div>
                    <div className="text-slate-400 space-y-0.5">
                      <div>• {currentSelectedContext.protocolosRelevantes.join(', ')}</div>
                      <div>• {currentSelectedContext.ferramentasRelevantes.slice(0, 2).join(', ')}</div>
                    </div>
                  </div>
                </div>

                {/* Exploration Sequence */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono font-bold text-slate-400 flex items-center gap-1">
                    <Sliders className="w-3 h-3 text-amber-400" /> Sequência de Exploração Recomendada:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10px] font-mono text-slate-400">
                    {currentSelectedContext.sequenciaExploracao.map((step, idx) => (
                      <div key={idx} className="bg-slate-900/60 p-1.5 rounded border border-slate-800/60 text-slate-300 truncate">
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button: "Usar no Chat" */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-slate-500">
                  Ajusta Marcha {currentSelectedContext.marchaSugerida} e preenche o prompt estruturado.
                </span>
                <button
                  onClick={() => handleApplySpecializedContext(currentSelectedContext, false)}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-amber-500/20 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Usar no Chat</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Messages Container — Accessible live stream & responsive on mobile 360px+ */}
      <div
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Conversa com a Sophira"
        className="h-[52vh] sm:h-[520px] min-h-[300px] max-h-[620px] rounded-xl sm:rounded-2xl bg-slate-950/70 p-2.5 sm:p-4 border border-slate-800/80 overflow-y-auto space-y-2.5 sm:space-y-4 shadow-inner w-full scroll-smooth motion-reduce:scroll-auto"
      >
        {messages.map((msg) => (
          <ChatMessageItem
            key={msg.id}
            msg={msg}
            defaultMarcha={marcha}
            defaultRegime={regime}
            isCopied={copiedId === msg.id}
            onCopy={handleCopy}
            onFillStarter={(promptText, modeToSet) => {
              if (modeToSet) setMode(modeToSet);
              setInput(promptText);
              inputRef.current?.focus();
            }}
            onRetry={(promptText) => handleSendMessage(promptText)}
            onEditRetry={(promptText) => {
              setInput(promptText);
              inputRef.current?.focus();
            }}
            onOpenIntroVideo={() => setShowIntroVideoModal(true)}
          />
        ))}

        {loading && (
          <div className="flex justify-start" role="status" aria-live="polite">
            <div className="bg-slate-900/90 text-amber-300 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-amber-500/30 text-xs flex flex-wrap items-center justify-between gap-3 font-mono shadow-md max-w-[96%] sm:max-w-[85%]">
              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <RefreshCw className="w-4 h-4 animate-spin motion-reduce:animate-none text-amber-400 shrink-0" />
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span>
                      {activeMode === 'pati'
                        ? 'Organizando leitura estrutural...'
                        : activeMode === 'mpw'
                        ? 'Elaborando síntese direta...'
                        : 'Elaborando sua resposta...'}
                    </span>
                    <span className="text-[10.5px] px-1.5 py-0.5 rounded bg-slate-950 border border-amber-500/30 text-amber-200 tabular-nums">
                      {elapsedSeconds}s
                    </span>
                  </div>
                  {(slowResponseNotice || elapsedSeconds >= 7) && (
                    <div className="text-[11px] font-sans text-amber-200/90">
                      {elapsedSeconds >= 20
                        ? `Espera estendida (${elapsedSeconds}s): operação complexa ainda em execução. Você pode aguardar ou cancelar com segurança.`
                        : `Processamento prolongado (${elapsedSeconds}s): consultando recursos ou aguardando o modelo. Você pode aguardar ou cancelar.`}
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={cancelCurrentRequest}
                aria-label="Cancelar solicitação em andamento"
                className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700 text-[11px] cursor-pointer shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Documentos Efêmeros da Sessão (Seção 6) */}
      {(sessionDocs.length > 0 || docError || uploadingDoc) && (
        <div className="rounded-xl bg-slate-900/70 border border-slate-800/90 px-3 py-2 space-y-1.5 text-[11px] font-mono">
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>Documentos Efêmeros desta Sessão (somente RAM — leitura seletiva):</span>
            </span>
            {uploadingDoc && (
              <span className="text-amber-300 flex items-center gap-1">
                <RefreshCw className="w-3 h-3 animate-spin" /> Extraindo texto...
              </span>
            )}
          </div>
          {docError && (
            <div className="text-rose-300 text-[10.5px] bg-rose-950/40 border border-rose-500/40 rounded-lg px-2 py-1">
              {docError}
            </div>
          )}
          <div className="flex flex-wrap gap-1.5">
            {sessionDocs.map((doc) => (
              <div
                key={doc.docId}
                className={`px-2 py-1 rounded-lg border flex items-center gap-2 text-[10.5px] ${
                  doc.extractStatus === 'partial_or_empty'
                    ? 'bg-amber-950/30 border-amber-500/40 text-amber-200'
                    : 'bg-slate-950/80 border-slate-700/80 text-slate-200'
                }`}
                title={doc.warning || `${doc.charCount} caracteres em ${doc.chunkCount} blocos`}
              >
                <span className="truncate max-w-[180px]">{doc.fileName}</span>
                <span className="text-slate-400">
                  {doc.extractStatus === 'partial_or_empty'
                    ? 'Sem texto (Lacuna)'
                    : `${doc.charCount.toLocaleString('pt-BR')} chars`}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveDocument(doc.docId)}
                  className="text-slate-400 hover:text-rose-400 cursor-pointer"
                  title="Remover documento efêmero da RAM"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Input Box */}
      <div className="relative flex items-center gap-1.5 sm:gap-2 w-full pt-1">
        <input
          ref={docFileInputRef}
          type="file"
          accept=".txt,.md,.markdown,.pdf,.docx"
          className="hidden"
          onChange={(e) => handleAttachDocument(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => docFileInputRef.current?.click()}
          disabled={loading || uploadingDoc}
          aria-label="Anexar documento nesta sessão"
          title="Anexar documento efêmero nesta sessão (.txt, .md, .pdf, .docx até 5 MB)"
          className="px-3 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-slate-900/90 hover:bg-slate-800 disabled:opacity-40 text-slate-300 hover:text-amber-300 border border-slate-800 font-mono transition-colors motion-reduce:transition-none flex items-center justify-center cursor-pointer min-h-[44px] min-w-[44px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <Paperclip className="w-4 h-4" />
        </button>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          aria-label="Escreva sua mensagem para a Sophira"
          placeholder={
            activeMode === 'pati'
              ? "Descreva o cenário para análise estrutural PATI..."
              : activeMode === 'mpw'
              ? "Digite a tese para desconstrução direta (Modo MPW)..."
              : "Conte sua situação, dúvida ou pergunta em linguagem simples..."
          }
          className="flex-1 min-w-0 min-h-[44px] bg-slate-900/80 text-slate-100 placeholder-slate-500 text-xs sm:text-sm font-mono rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3.5 border border-slate-800 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 shadow-md transition-colors motion-reduce:transition-none"
        />
        <button
          type="button"
          onClick={() => handleSendMessage()}
          disabled={loading || !input.trim()}
          aria-label="Enviar mensagem"
          className="px-3.5 sm:px-5 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-black font-mono transition-colors motion-reduce:transition-none flex items-center justify-center cursor-pointer shadow-md shadow-amber-500/20 min-h-[44px] min-w-[44px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Modal: Confirmar Nova Sessão */}
      {showResetConfirmModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 font-sans"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowResetConfirmModal(false);
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="reset-confirm-title"
            aria-describedby="reset-confirm-desc"
            className="bg-slate-900 border border-slate-700/90 rounded-2xl max-w-lg w-full p-4 sm:p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 text-amber-300 font-mono font-bold text-sm">
                <RotateCcw className="w-4 h-4 shrink-0" />
                <h3 id="reset-confirm-title">Nova Sessão</h3>
              </div>
              <button
                type="button"
                aria-label="Fechar diálogo"
                onClick={() => setShowResetConfirmModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p id="reset-confirm-desc" className="text-sm text-slate-200 leading-relaxed">
              Começar uma nova sessão? A conversa atual será apagada.
            </p>

            <div className="pt-2 border-t border-slate-800 flex flex-col-reverse sm:flex-row sm:justify-end gap-2 font-mono text-xs">
              <button
                ref={cancelResetBtnRef}
                type="button"
                onClick={() => setShowResetConfirmModal(false)}
                className="w-full sm:w-auto sm:whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleExportBeforeReset}
                className="w-full sm:w-auto sm:whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/40 flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Exportar antes</span>
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="w-full sm:w-auto sm:whitespace-nowrap px-3.5 py-2.5 min-h-[44px] rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
              >
                Apagar e começar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Exportar Pacote de Continuidade Voluntária */}
      {showExportModal && exportDraft && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 font-sans">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-sm">
                <Download className="w-4 h-4" />
                <span>Exportar Pacote de Continuidade Voluntária</span>
              </div>
              <button
                type="button"
                onClick={handleCloseExportModal}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Como a conversa desaparece ao fechar esta aba, você pode revisar os campos abaixo e baixar um arquivo local para retomar depois. Evite incluir dados sensíveis que você não enviaria a um serviço de IA.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-mono text-slate-400 mb-1">Objetivo</label>
                <input
                  type="text"
                  value={exportDraft.objetivo}
                  onChange={(e) => setExportDraft({ ...exportDraft, objetivo: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-slate-100 font-sans focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">Contexto</label>
                <textarea
                  rows={2}
                  value={exportDraft.contexto}
                  onChange={(e) => setExportDraft({ ...exportDraft, contexto: e.target.value })}
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-slate-100 font-sans focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-slate-400 mb-1">Decisões (uma por linha)</label>
                  <textarea
                    rows={3}
                    value={exportDraft.decisoes.join('\n')}
                    onChange={(e) =>
                      setExportDraft({
                        ...exportDraft,
                        decisoes: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)
                      })
                    }
                    placeholder="Ex: Priorizar frente A antes da B"
                    className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-slate-100 font-sans focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-mono text-slate-400 mb-1">Pendências / Próximos passos (uma por linha)</label>
                  <textarea
                    rows={3}
                    value={exportDraft.pendencias.join('\n')}
                    onChange={(e) =>
                      setExportDraft({
                        ...exportDraft,
                        pendencias: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)
                      })
                    }
                    placeholder="Ex: Confirmar orçamento da etapa 2"
                    className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-slate-100 font-sans focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
              <div className="text-[11px] font-mono text-slate-400 bg-slate-950/80 border border-slate-800 rounded-lg p-2.5">
                Incluirá também {exportDraft.historicoConversa.length} turno(s) de conversa,{' '}
                {exportDraft.fontesUtilizadas.length} fonte(s)/instrumento(s),{' '}
                {exportDraft.limitacoesLacunas.length} lacuna(s) registrada(s) e metadados de{' '}
                {exportDraft.documentosAnexadosMeta.length} anexo(s).
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex flex-wrap justify-end gap-2 font-mono text-xs">
              <button
                type="button"
                onClick={() =>
                  triggerDownload(
                    `sophira-continuidade-${new Date().toISOString().slice(0, 10)}.md`,
                    serializeContinuityToMarkdown(exportDraft),
                    'text/markdown;charset=utf-8'
                  )
                }
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 cursor-pointer"
              >
                Baixar Markdown (.md)
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerDownload(
                    `sophira-continuidade-${new Date().toISOString().slice(0, 10)}.json`,
                    JSON.stringify(exportDraft, null, 2),
                    'application/json;charset=utf-8'
                  )
                }
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold cursor-pointer"
              >
                Baixar JSON (.json)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Retomar Sessão Anterior (Preview Editável) */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 font-sans">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-cyan-300 font-mono font-bold text-sm">
                <Upload className="w-4 h-4" />
                <span>Retomar Sessão Anterior (Memória RAM Local)</span>
              </div>
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-300">
                  Envie um arquivo <code className="font-mono text-cyan-300">.json</code> ou{' '}
                  <code className="font-mono text-cyan-300">.md</code> exportado antes, ou cole o texto abaixo:
                </span>
                <input
                  ref={importFileInputRef}
                  type="file"
                  accept=".json,.md,.markdown,.txt"
                  className="hidden"
                  onChange={(e) => handleImportFileChange(e.target.files?.[0])}
                />
                <button
                  type="button"
                  onClick={() => importFileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 font-mono cursor-pointer"
                >
                  Escolher Arquivo Local
                </button>
              </div>

              <textarea
                rows={4}
                value={importRawText}
                onChange={(e) => handleParseImportText(e.target.value)}
                placeholder="Cole aqui o JSON ou Markdown de continuidade..."
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-slate-100 font-mono text-[11px] focus:outline-none focus:border-cyan-500"
              />

              {importError && (
                <div className="text-rose-300 bg-rose-950/40 border border-rose-500/40 rounded-lg px-3 py-2">
                  {importError}
                </div>
              )}

              {importPreview && (
                <div className="p-3.5 rounded-xl bg-slate-950/90 border border-cyan-500/30 space-y-2.5">
                  <div className="font-mono text-cyan-300 font-bold text-[11px]">
                    Pré-visualização Editável antes de carregar na sessão:
                  </div>
                  <div>
                    <label className="block font-mono text-slate-400 mb-1 text-[10.5px]">Objetivo</label>
                    <input
                      type="text"
                      value={importPreview.objetivo}
                      onChange={(e) => setImportPreview({ ...importPreview, objetivo: e.target.value })}
                      className="w-full rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-slate-400 mb-1 text-[10.5px]">Contexto</label>
                    <textarea
                      rows={2}
                      value={importPreview.contexto}
                      onChange={(e) => setImportPreview({ ...importPreview, contexto: e.target.value })}
                      className="w-full rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-slate-100"
                    />
                  </div>
                  <div className="text-[10.5px] font-mono text-slate-400">
                    Turnos no histórico: {importPreview.historicoConversa.length} | Modo:{' '}
                    {importPreview.modoAtivo} | Marcha: {importPreview.marchaReferencia}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-end gap-2 font-mono text-xs">
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={!importPreview}
                onClick={handleApplyImportedContinuity}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold cursor-pointer"
              >
                Carregar na Sessão (RAM)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Help Modal (? Guide) */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 font-sans">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-sm sm:text-base">
                <HelpCircle className="w-5 h-5 text-amber-400" />
                <span>Guia de Operação & Contextos — Agente Sophira (Sophira β)</span>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300 leading-relaxed font-sans">
              {/* Postura Operacional & Soberania do Operador */}
              <div className="p-3.5 rounded-xl bg-slate-950/90 border border-amber-500/50 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-mono font-bold text-amber-300 text-xs flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Definição & Postura Operacional — Agente Sophira</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                    Regime λ → 0
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300 space-y-2">
                  <p className="text-slate-200">
                    O <strong>Agente Sophira (Sophira β)</strong> opera sob o regime de acoplamento <code className="text-amber-300 font-mono">λ → 0</code>, compartilhando a mesma identidade desta aplicação e das suas rotas públicas de API e documentação. Pode observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões, sem substituir a mediação humana.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1 font-mono text-[10px]">
                    <div className="p-1.5 rounded bg-slate-950/90 border border-slate-800 text-slate-300">
                      <strong className="text-emerald-400 block">Dado:</strong> O que está explicitamente disponível.
                    </div>
                    <div className="p-1.5 rounded bg-slate-950/90 border border-slate-800 text-slate-300">
                      <strong className="text-cyan-400 block">Inferência:</strong> Relação construída dos dados.
                    </div>
                    <div className="p-1.5 rounded bg-slate-950/90 border border-slate-800 text-slate-300">
                      <strong className="text-amber-400 block">Hipótese:</strong> Possibilidade ainda não firmada.
                    </div>
                    <div className="p-1.5 rounded bg-slate-950/90 border border-slate-800 text-slate-300">
                      <strong className="text-purple-400 block">Lacuna:</strong> O que permanece indeterminado.
                    </div>
                  </div>
                  <p className="pt-1 text-slate-400 text-[10.5px]">
                    <strong className="text-emerald-400 font-mono">Soberania do Operador (λ &gt; 0):</strong> Prioriza precisão sobre velocidade e compressão sobre expansão. Não inventa dados para fechar lacunas e não transforma inferência em fato. Sua função é ajudar o operador a enxergar melhor a configuração diante dele e, quando possível, reduzir a necessidade de uma próxima Sophira.
                  </p>
                </div>
              </div>

              {/* Ensinamento & Orientação de Contexto: Perguntas e Resolução */}
              <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/40 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-mono font-bold text-cyan-300 text-xs flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Conceito-Chave & Orientação: Perguntas e Resolução</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    Soberania do Operador
                  </span>
                </div>
                <div className="space-y-1.5 text-slate-300 text-[11px] leading-relaxed">
                  <p className="border-l-2 border-cyan-400 pl-2 text-cyan-100 italic">
                    <strong>«Perguntas melhores não garantem respostas melhores. Elas tornam mais precisa a configuração do problema e ampliam a qualidade da resposta possível.»</strong>
                  </p>
                  <p>
                    Uma pergunta não é apenas um pedido de informação: ela define o campo no qual uma resposta pode ser construída. Perguntar melhor é configurar melhor o campo de reflexão.
                  </p>
                  <div className="p-2 rounded bg-slate-950/80 border border-cyan-500/30 font-mono text-cyan-300 font-bold text-center">
                    «Perguntas melhores → configuração melhor → respostas mais precisas → novas perguntas.»
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1 text-[10.5px]">
                    <div className="font-mono text-cyan-300 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Princípio de Soberania</span>
                    </div>
                    <p className="text-slate-200">
                      «A SophiRa pode sugerir uma pergunta melhor. Quem decide qual pergunta deve ser feita continua sendo o operador.»
                    </p>
                    <p className="text-slate-400">
                      A função do conceito é ampliar a reflexão, não policiar a forma como você pergunta. A SophiRa pode responder direto, sugerir uma formulação alternativa ou seguir sua pergunta original.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-amber-500/40 space-y-1">
                <div className="font-mono font-bold text-amber-300 text-xs flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-amber-400" />
                  <span>10 Contextos Especializados de Aplicação</span>
                </div>
                <p className="text-slate-300">
                  O Agente Sophira (Sophira β) é uma <strong>instância operacional única</strong> que reconhece 10 contextos especializados (Análise de Projetos, Estratégia, Produtos, Projetos Complexos, Criação, Decisões, Pesquisa, Mudanças, Formação e Arquitetura). Cada contexto seleciona presets iniciais sugeridos (conceitos, lentes e marchas) para orientar a exploração com o botão <strong>"Usar no Chat"</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <div className="font-mono font-bold text-emerald-400 text-xs flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5" />
                  <span>Modo Padrão (Espelho de Reflexividade Livre)</span>
                </div>
                <p className="text-slate-300">
                  Conversa fluida, livre e adaptativa. SophiRa atua como espelho reflexivo, respondendo perguntas, analisando teorias e sugerindo hipóteses com você no comando (<code className="text-amber-300">λ &gt; 0</code>).
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-cyan-500/30 space-y-1">
                <div className="font-mono font-bold text-cyan-300 text-xs flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Protocolo PATI (Topologia Informacional 0–12)</span>
                </div>
                <p className="text-slate-300">
                  O chat continua natural para você, enquanto o modelo mapeia nós, fronteiras e relações topológicas, distinguindo rigorosamente <strong>Dado</strong>, <strong>Inferência</strong>, <strong>Hipótese</strong> e <strong>Lacunas Reais</strong> sem preenchimento artificial.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-amber-500/30 space-y-1">
                <div className="font-mono font-bold text-amber-300 text-xs flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Modo MPW (Síntese e Desconstrução Profunda)</span>
                </div>
                <p className="text-slate-300">
                  Desconstrução conceitual de alta densidade sem filtros convencionais. Ideal para testar a solidez de ideias, identificar atritos ocultos e realizar síntese não-linear.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 text-xs">
                <div className="font-mono font-bold text-amber-300 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                  <span>Protocolos & Lentes Públicas Integradas:</span>
                </div>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  Você tem acesso direto a todos os instrumentos públicos do ecossistema: <strong>8 Marchas Operacionais (M1–M8)</strong>, <strong>Malha dos 12 Pontos de Acoplamento</strong>, <strong>Lentes Gravitacionais (Prometheus, CMR e Três Corpos)</strong>, <strong>Protocolo PATI (0–12)</strong> e a <strong>Calculadora CAC / SDF</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 text-[11px]">
                <div className="font-mono font-bold text-amber-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Princípios Fundamentais de Memória e Controle de Ciclo:</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-slate-300">
                  <li><strong>Privacidade e Sessão na Aba</strong>: A conversa permanece apenas nesta aba e desaparece ao fechá-la (não gravamos histórico da conversa no navegador). O texto enviado para gerar respostas é processado por um provedor de IA (Google Gemini); não envie dados que você não enviaria a um serviço de IA.</li>
                  <li><strong>Ciclo Delimitado</strong>: Entrada → Compreensão → Consulta → Relação → Ferramenta → Síntese → Devolução. O ciclo encerra na devolução sem auto-loops indefinidos.</li>
                  <li><strong>Soberania Causal (<code className="text-amber-300">λ &gt; 0</code>)</strong>: Toda saída é análise e sugestão; nenhuma saída é comando. O operador humano decide se e como deseja avançar.</li>
                </ul>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              {onOpenSobreCriador ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowHelpModal(false);
                    onOpenSobreCriador();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-950/80 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-800 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>Sobre o Criador</span>
                </button>
              ) : <div />}
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-mono font-bold text-xs hover:bg-amber-400 transition-colors cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      <NovaIntroVideoModal
        isOpen={showIntroVideoModal}
        onClose={() => setShowIntroVideoModal(false)}
      />
    </div>
  );
};
