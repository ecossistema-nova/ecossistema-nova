import React, { useState, useEffect } from 'react';
import { MessageSquare, HelpCircle, Sparkles, FileText, Wand2, User, Bot, ChevronDown, Layers, Orbit, X, Heart } from 'lucide-react';
import { SophiraOperatorChat } from './components/SophiraOperatorChat';
import { CapabilitiesView } from './components/CapabilitiesView';
import { DeepAnalysisView } from './components/DeepAnalysisView';
import { FormGeneratorView } from './components/FormGeneratorView';
import { FACIView } from './components/FACIView';
import { FACIReturnView } from './components/FACIReturnView';
import { FACIAdminPanel } from './components/FACIAdminPanel';
import { AtlasNovaView } from './components/AtlasNovaView';
import { ApoiarNovaView } from './components/ApoiarNovaView';
import { SobreCriadorModal } from './components/SobreCriadorModal';
import { LlmInteroperabilityModal } from './components/LlmInteroperabilityModal';
import { ChatMessage, MarchaType, RegimeLDC, SophiraEphemeralDocSummary } from './types';
import { createInitialSophiraMessages, generateEphemeralSessionId } from './utils/sophiraContinuity';
import { DOI_LINK, INTERFACE_MINIMA_LINK } from './data/novaTheoryData';
import { SophiraBrandMark } from './components/SophiraBrandMark';

export default function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'capabilities' | 'atlas' | 'analysis' | 'form' | 'faci' | 'retorno' | 'apoiar' | 'admin'>('chat');
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [showSobreCriador, setShowSobreCriador] = useState(false);
  const [showInteropModal, setShowInteropModal] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [returnParams, setReturnParams] = useState<{
    order_nsu: string | null;
    codigo: string | null;
    transaction_nsu: string | null;
    slug: string | null;
  }>({
    order_nsu: null,
    codigo: null,
    transaction_nsu: null,
    slug: null
  });
  const [prefilledFaciCode, setPrefilledFaciCode] = useState<string>('');

  // In-Memory ephemeral session state (zero longitudinal storage / zero localStorage / zero cookies)
  const [sophiraSessionId, setSophiraSessionId] = useState<string>(() => generateEphemeralSessionId());
  const [sessionDocs, setSessionDocs] = useState<SophiraEphemeralDocSummary[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => createInitialSophiraMessages());
  const [chatMarcha, setChatMarcha] = useState<MarchaType>('M2');
  const [chatRegime, setChatRegime] = useState<RegimeLDC>('LDC-II');
  const [chatActiveMode, setChatActiveMode] = useState<'standard' | 'mpw' | 'pati'>('standard');

  useEffect(() => {
    const clearVolatileServerDocs = () => {
      try {
        if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
          navigator.sendBeacon(
            '/api/sophira/session/clear',
            JSON.stringify({ sessionId: sophiraSessionId })
          );
        }
      } catch {
        // Ignore unload beacon restrictions
      }
    };
    window.addEventListener('beforeunload', clearVolatileServerDocs);
    return () => window.removeEventListener('beforeunload', clearVolatileServerDocs);
  }, [sophiraSessionId]);

  const handleResetSophiraSession = React.useCallback(async () => {
    const previousSessionId = sophiraSessionId;
    try {
      await fetch(`/api/sophira/session?sessionId=${encodeURIComponent(previousSessionId)}`, {
        method: 'DELETE',
      });
    } catch {
      // Volatile cleanup best effort
    }
    setSophiraSessionId(generateEphemeralSessionId());
    setSessionDocs([]);
    setChatMessages(createInitialSophiraMessages());
    setChatMarcha('M2');
    setChatRegime('LDC-II');
    setChatActiveMode('standard');
  }, [sophiraSessionId]);

  const syncRouteFromLocation = React.useCallback(() => {
    try {
      const normalizedPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
      if (normalizedPath === '/admin' || normalizedPath.startsWith('/admin/')) {
        setActiveTab('admin');
        return;
      }

      const urlParams = new URLSearchParams(window.location.search);
      const nsu = urlParams.get('order_nsu') || urlParams.get('nsu');
      const cod = urlParams.get('codigo') || urlParams.get('code');
      const txNsu = urlParams.get('transaction_nsu');
      const slug = urlParams.get('slug') || urlParams.get('invoice_slug');
      const isRetornoPath = window.location.pathname.includes('/retorno') || window.location.pathname.includes('/faci/retorno');
      const isFaciPath = window.location.pathname.includes('/faci') || window.location.pathname.includes('/contratar');

      if (nsu || cod || isRetornoPath) {
        setReturnParams({ order_nsu: nsu, codigo: cod, transaction_nsu: txNsu, slug });
        setActiveTab('retorno');
      } else if (isFaciPath) {
        setActiveTab('faci');
      } else {
        setActiveTab('chat');
      }
    } catch (e) {
      console.error('Error parsing URL parameters:', e);
    }
  }, []);

  useEffect(() => {
    syncRouteFromLocation();
    window.addEventListener('popstate', syncRouteFromLocation);
    return () => window.removeEventListener('popstate', syncRouteFromLocation);
  }, [syncRouteFromLocation]);

  useEffect(() => {
    // Ensure smooth, immediate reset to top whenever user opens the app or changes tab
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeTab]);

  const navigateToTab = (tab: 'chat' | 'capabilities' | 'atlas' | 'analysis' | 'form' | 'faci' | 'retorno' | 'apoiar' | 'admin') => {
    try {
      const normalizedPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
      if (tab === 'admin') {
        if (normalizedPath !== '/admin') {
          window.history.pushState({}, '', '/admin');
        }
      } else if (normalizedPath === '/admin' || normalizedPath.startsWith('/admin/')) {
        window.history.pushState({}, '', '/');
      }
    } catch {
      // Ignore history restrictions in sandboxed environments
    }
    setActiveTab(tab);
  };

  const handleSendToChat = (promptText: string) => {
    setPendingPrompt(promptText);
    navigateToTab('chat');
  };

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100 font-sans antialiased selection:bg-amber-500/30 selection:text-amber-200 flex flex-col justify-between">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/90 py-2 sm:py-3 px-2.5 sm:px-6 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center justify-between sm:justify-start space-x-2.5 sm:space-x-3">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <SophiraBrandMark size="sm" />
              <div>
                <h1 className="text-xs sm:text-sm font-bold font-mono text-slate-100 tracking-tight leading-tight">
                  Agente Sophira (SophiRa Beta)
                </h1>
                <p className="text-[9px] sm:text-[10px] font-mono text-slate-400">
                  N.O.V.A. · Processador Causal Reflexivo
                </p>
              </div>
            </div>

            <span className="text-[10px] font-mono text-emerald-400 sm:hidden">
              λ → 0
            </span>
          </div>

          {/* Navigation Bar — 100% acessível, legível e responsivo para celular (360px+) e desktop */}
          <nav aria-label="Navegação principal" className="flex items-center justify-between sm:justify-end gap-1 sm:gap-1.5 bg-slate-900/90 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl border border-slate-800/90 text-[10.5px] sm:text-xs font-mono w-full sm:w-auto shadow-sm relative overflow-x-auto sm:overflow-visible z-20">
            {/* 1. Chat */}
            <button
              type="button"
              onClick={() => { navigateToTab('chat'); setShowMoreMenu(false); }}
              className={`px-2 sm:px-3.5 py-2 rounded-lg sm:rounded-xl transition-colors motion-reduce:transition-none flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer min-h-[44px] sm:min-h-[38px] shrink-0 flex-1 sm:flex-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                activeTab === 'chat'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span>Chat</span>
            </button>

            {/* 2. Atlas N.O.V.A. (50 Pontos) */}
            <button
              type="button"
              onClick={() => { navigateToTab('atlas'); setShowMoreMenu(false); }}
              className={`px-2 sm:px-3.5 py-2 rounded-lg sm:rounded-xl transition-colors motion-reduce:transition-none flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer min-h-[44px] sm:min-h-[38px] shrink-0 flex-1 sm:flex-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                activeTab === 'atlas'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800'
              }`}
              title="Atlas N.O.V.A. — Relatividade Reflexiva (50 Pontos, 5 Grupos, 11 Formas)"
            >
              <Orbit className="w-3.5 h-3.5 shrink-0" />
              <span>Atlas</span>
              <span className="hidden sm:inline-block text-[10px] opacity-80">50P</span>
            </button>

            {/* 3. Contratar Serviços (F.A.C.I., Oficina & Kit) */}
            <button
              type="button"
              onClick={() => { navigateToTab('faci'); setShowMoreMenu(false); }}
              className={`px-2 sm:px-3.5 py-2 rounded-lg sm:rounded-xl transition-colors motion-reduce:transition-none flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer min-h-[44px] sm:min-h-[38px] shrink-0 flex-1 sm:flex-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                activeTab === 'faci'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800'
              }`}
              title="Contratar serviços: Kit de Navegação, F.A.C.I. e Oficina de Lentes"
            >
              <Wand2 className="w-3.5 h-3.5 shrink-0" />
              <span>Serviços</span>
            </button>

            {/* 4. O Que Faz (Sobre as Capacidades da Sophira) */}
            <button
              type="button"
              onClick={() => { navigateToTab('capabilities'); setShowMoreMenu(false); }}
              className={`px-2 sm:px-3.5 py-2 rounded-lg sm:rounded-xl transition-colors motion-reduce:transition-none flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer min-h-[44px] sm:min-h-[38px] shrink-0 flex-1 sm:flex-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                activeTab === 'capabilities'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800'
              }`}
              title="O que o Agente Sophira (SophiRa Beta) faz, diretrizes epistêmicas e limites"
            >
              <HelpCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Sobre</span>
              <span className="hidden sm:inline">O Que Faz</span>
            </button>

            {/* 5. Menu Mais / Ferramentas & Acesso (100% visível e funcional) */}
            <div className="relative shrink-0 flex-1 sm:flex-none">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMoreMenu(!showMoreMenu);
                }}
                aria-expanded={showMoreMenu}
                aria-label="Mais áreas e ferramentas"
                className={`w-full px-2 sm:px-3 py-2 rounded-lg sm:rounded-xl transition-colors motion-reduce:transition-none flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer min-h-[44px] sm:min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  showMoreMenu || activeTab === 'analysis' || activeTab === 'form' || activeTab === 'apoiar'
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800'
                }`}
                title={showMoreMenu ? "Fechar menu (X)" : "Mais áreas, ferramentas, interoperabilidade e sobre o criador"}
              >
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span>Mais</span>
                {showMoreMenu ? (
                  <X className="w-3.5 h-3.5 text-slate-950 stroke-[2.5]" />
                ) : (
                  <ChevronDown className="w-3 h-3 transition-transform motion-reduce:transition-none duration-200" />
                )}
              </button>

              {showMoreMenu && (
                <>
                  {/* Backdrop overlay para fechar ao clicar fora */}
                  <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
                    onClick={() => setShowMoreMenu(false)}
                  />

                  <div 
                    className="absolute right-0 top-full mt-2 w-[calc(100vw-24px)] sm:w-80 max-w-sm bg-slate-900 border border-slate-700/90 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="px-3 py-1.5 border-b border-slate-800 text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center justify-between">
                      <span className="font-semibold text-slate-300">Todas as Áreas & Ferramentas</span>
                      <div className="flex items-center gap-2">
                        <span className="text-amber-400">Painel N.O.V.A.</span>
                        <button
                          type="button"
                          onClick={() => setShowMoreMenu(false)}
                          className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer flex items-center justify-center"
                          title="Fechar menu (X)"
                          aria-label="Fechar menu"
                        >
                          <X className="w-4 h-4 text-slate-300 hover:text-amber-400" />
                        </button>
                      </div>
                    </div>

                    <div className="py-1 space-y-1">
                      {/* Análise Profunda */}
                      <button
                        onClick={() => { navigateToTab('analysis'); setShowMoreMenu(false); }}
                        className={`w-full px-3 py-2 rounded-xl text-left flex items-start gap-2.5 hover:bg-slate-800 transition-colors cursor-pointer ${
                          activeTab === 'analysis' ? 'bg-amber-500/15 text-amber-300 font-bold border border-amber-500/30' : 'text-slate-200'
                        }`}
                      >
                        <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold">Análise Profunda</div>
                          <p className="text-[10px] text-slate-400 font-sans leading-tight">Diagnóstico estrutural e comparativo minucioso</p>
                        </div>
                      </button>

                      {/* Gerar Formulário */}
                      <button
                        onClick={() => { navigateToTab('form'); setShowMoreMenu(false); }}
                        className={`w-full px-3 py-2 rounded-xl text-left flex items-start gap-2.5 hover:bg-slate-800 transition-colors cursor-pointer ${
                          activeTab === 'form' ? 'bg-amber-500/15 text-amber-300 font-bold border border-amber-500/30' : 'text-slate-200'
                        }`}
                      >
                        <FileText className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold">Gerar Formulário</div>
                          <p className="text-[10px] text-slate-400 font-sans leading-tight">Criador de formulários estruturados N.O.V.A.</p>
                        </div>
                      </button>

                      {/* Utilize a Sophira com sua IA */}
                      <button
                        onClick={() => { setShowInteropModal(true); setShowMoreMenu(false); }}
                        className="w-full px-3 py-2 rounded-xl text-left flex items-start gap-2.5 hover:bg-purple-950/40 text-purple-200 transition-colors cursor-pointer border border-purple-500/20"
                      >
                        <Bot className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold">
                            Utilize com sua IA
                          </div>
                          <p className="text-[10px] text-purple-200/80 font-sans leading-tight">Contextos e conexão com ChatGPT, Claude, Gemini ou NotebookLM</p>
                        </div>
                      </button>

                      {/* Sobre o Criador */}
                      <button
                        onClick={() => { setShowSobreCriador(true); setShowMoreMenu(false); }}
                        className="w-full px-3 py-2 rounded-xl text-left flex items-start gap-2.5 hover:bg-slate-800 text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
                      >
                        <User className="w-4 h-4 text-amber-400/80 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold">Sobre o Criador</div>
                          <p className="text-[10px] text-slate-400 font-sans leading-tight">Matheus P. Wolvo (M. A. G. D. Silva) — História e bases</p>
                        </div>
                      </button>

                      {/* Apoiar N.O.V.A. (Contribuição Voluntária) */}
                      <button
                        onClick={() => { navigateToTab('apoiar'); setShowMoreMenu(false); }}
                        className={`w-full px-3 py-2 rounded-xl text-left flex items-start gap-2.5 hover:bg-slate-800 transition-colors cursor-pointer ${
                          activeTab === 'apoiar' ? 'bg-amber-500/15 text-amber-300 font-bold border border-amber-500/30' : 'text-slate-300'
                        }`}
                      >
                        <Heart className="w-4 h-4 text-amber-400/80 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold">Apoiar N.O.V.A.</div>
                          <p className="text-[10px] text-slate-400 font-sans leading-tight">Contribuição voluntária (não obrigatória)</p>
                        </div>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Atalhos Diretos para Telas Grandes (Desktop lg+) */}
            <button
              onClick={() => { setShowInteropModal(true); setShowMoreMenu(false); }}
              className="hidden lg:flex px-2.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl transition-all items-center gap-1 whitespace-nowrap cursor-pointer min-h-[36px] sm:min-h-[38px] shrink-0 text-purple-300 hover:text-purple-100 hover:bg-purple-950/40 border border-purple-500/30 text-[11px]"
              title="Utilize a Sophira com sua IA"
            >
              <Bot className="w-3.5 h-3.5 text-purple-400" />
              <span>Usar com IA</span>
            </button>

            <button
              onClick={() => { setShowSobreCriador(true); setShowMoreMenu(false); }}
              className="hidden lg:flex px-2.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl transition-all items-center gap-1 whitespace-nowrap cursor-pointer min-h-[36px] sm:min-h-[38px] shrink-0 text-slate-400 hover:text-amber-300 hover:bg-slate-800 text-[11px]"
              title="Sobre o criador — Matheus P. Wolvo"
            >
              <User className="w-3.5 h-3.5 text-amber-400/80" />
              <span>Criador</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 px-2 sm:px-6 py-2.5 sm:py-4 max-w-5xl mx-auto w-full">
        <div className="w-full">
          {activeTab === 'chat' && (
            <SophiraOperatorChat
              sessionId={sophiraSessionId}
              sessionDocs={sessionDocs}
              setSessionDocs={setSessionDocs}
              onResetSession={handleResetSophiraSession}
              messages={chatMessages}
              setMessages={setChatMessages}
              marcha={chatMarcha}
              setMarcha={setChatMarcha}
              regime={chatRegime}
              setRegime={setChatRegime}
              activeMode={chatActiveMode}
              setActiveMode={setChatActiveMode}
              pendingPrompt={pendingPrompt}
              onClearPendingPrompt={() => setPendingPrompt(null)}
              onOpenSobreCriador={() => setShowSobreCriador(true)}
              onNavigateTab={(tab) => navigateToTab(tab)}
            />
          )}

          {activeTab === 'capabilities' && (
            <CapabilitiesView onSelectPrompt={handleSendToChat} />
          )}

          {activeTab === 'atlas' && (
            <AtlasNovaView
              onSendToChat={handleSendToChat}
              onNavigateToTab={(tab) => setActiveTab(tab as any)}
            />
          )}

          {activeTab === 'analysis' && (
            <DeepAnalysisView onSendToChat={handleSendToChat} />
          )}

          {activeTab === 'form' && (
            <FormGeneratorView onSendToChat={handleSendToChat} />
          )}

          {activeTab === 'faci' && (
            <FACIView
              onSendToChat={handleSendToChat}
              onNavigateToHome={() => setActiveTab('chat')}
              onNavigateToTab={(tab) => setActiveTab(tab)}
              initialCodigo={prefilledFaciCode}
            />
          )}

          {activeTab === 'retorno' && (
            <FACIReturnView
              initialOrderNsu={returnParams.order_nsu}
              initialCodigo={returnParams.codigo}
              initialTransactionNsu={returnParams.transaction_nsu}
              initialSlug={returnParams.slug}
              onNavigateToFACI={(code) => {
                if (code) setPrefilledFaciCode(code);
                setActiveTab('faci');
              }}
              onNavigateToChat={() => setActiveTab('chat')}
            />
          )}

          {activeTab === 'apoiar' && (
            <ApoiarNovaView />
          )}

          {activeTab === 'admin' && (
            <FACIAdminPanel
              onClose={() => navigateToTab('chat')}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-3.5 bg-slate-950/80 text-[11px] text-slate-500 font-mono">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>© Ecossistema N.O.V.A. — Matheus P. Wolvo</span>
            <span className="text-slate-700">•</span>
            <button
              onClick={() => setShowSobreCriador(true)}
              className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
            >
              Sobre o Criador
            </button>
            <span className="text-slate-700">•</span>
            <a
              href="https://instagram.com/eu.wolvo"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-amber-400 transition-colors"
            >
              @eu.wolvo
            </a>
            <span className="text-slate-700">•</span>
            <a
              href="https://instagram.com/teorianova"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-amber-400 transition-colors"
            >
              @teorianova
            </a>
            <span className="text-slate-700">•</span>
            <a
              href="mailto:treorianova@gmail.com"
              className="text-slate-400 hover:text-amber-400 transition-colors"
            >
              treorianova@gmail.com
            </a>
            <span className="text-slate-700">•</span>
            <button
              type="button"
              onClick={() => navigateToTab('apoiar')}
              className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
              title="Contribuições financeiras voluntárias ao Ecossistema N.O.V.A."
            >
              Apoiar N.O.V.A.
            </button>
            <span className="text-slate-700">•</span>
            <a
              href="/admin"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigateToTab('admin');
              }}
              className="text-slate-500 hover:text-amber-400 transition-colors cursor-pointer"
              title="Acesso restrito ao painel administrativo F.A.C.I."
            >
              Área administrativa
            </a>
            <span className="text-slate-700">·</span>
            <a
              href={INTERFACE_MINIMA_LINK}
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400/90 hover:text-cyan-300 transition-colors"
            >
              Interface Mínima
            </a>
            <span className="text-slate-700">·</span>
            <a
              href={DOI_LINK}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-amber-400 transition-colors"
            >
              Compêndio (DOI OSF)
            </a>
          </div>
          <p className="text-slate-400">Relatividade Reflexiva da Coerência (RRC - R ≈ E² = m²c⁴)</p>
        </div>
      </footer>

      {/* Sobre o Criador Modal */}
      <SobreCriadorModal
        isOpen={showSobreCriador}
        onClose={() => setShowSobreCriador(false)}
      />

      {/* Llm Interoperability Modal (Camada Humana, IA e Execução) */}
      <LlmInteroperabilityModal
        isOpen={showInteropModal}
        onClose={() => setShowInteropModal(false)}
      />
    </div>
  );
}
