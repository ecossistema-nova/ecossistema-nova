import React, { useState, useMemo } from 'react';
import { 
  Compass, 
  Orbit, 
  Layers, 
  Sparkles, 
  ArrowRight, 
  Search, 
  ChevronRight, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  Info, 
  BookOpen, 
  Zap, 
  Maximize2, 
  Check, 
  Copy, 
  ShieldCheck, 
  Circle, 
  Filter,
  Eye,
  Sliders,
  Share2,
  Atom,
  Activity,
  Heart,
  Users,
  Globe
} from 'lucide-react';
import { 
  ATLAS_GRUPOS, 
  ATLAS_PONTOS, 
  ATLAS_TRANSIÇÕES, 
  GEOMETRIC_SHAPES, 
  ATLAS_GLOSSARY, 
  OPERATIONAL_VARIABLES, 
  LEIS_RESPONSABILIDADE, 
  CONSTANTE_REFLEXIVA, 
  AtlasPoint, 
  AtlasGroup, 
  GeometricShape 
} from '../data/atlasNovaData';

interface AtlasNovaViewProps {
  onSendToChat: (promptText: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

export const AtlasNovaView: React.FC<AtlasNovaViewProps> = ({ onSendToChat, onNavigateToTab }) => {
  // Navigation tabs within Atlas
  const [activeSubTab, setActiveSubTab] = useState<'panorama' | 'pontos' | 'transicoes' | 'formas' | 'variaveis'>('panorama');
  const [selectedGroupId, setSelectedGroupId] = useState<'all' | 'I' | 'II' | 'III' | 'IV' | 'V'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPoint, setSelectedPoint] = useState<AtlasPoint | null>(null);
  const [selectedShape, setSelectedShape] = useState<GeometricShape | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filtered Points
  const filteredPoints = useMemo(() => {
    return ATLAS_PONTOS.filter((p) => {
      const matchesGroup = selectedGroupId === 'all' || p.grupoId === selectedGroupId;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        p.nome.toLowerCase().includes(q) || 
        p.definicaoOriginal.toLowerCase().includes(q) ||
        p.grupoNome.toLowerCase().includes(q) ||
        p.escala.toLowerCase().includes(q) ||
        p.operadoresChave.some(op => op.toLowerCase().includes(q));
      return matchesGroup && matchesSearch;
    });
  }, [selectedGroupId, searchQuery]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAprofundarNoChat = (ponto: AtlasPoint) => {
    const prompt = `Analise o seguinte ponto do ATLAS N.O.V.A. sob a ótica da Relatividade Reflexiva (R'²):
Ponto #${ponto.id}: ${ponto.nome} (${ponto.grupoNome} — ${ponto.escala})
Definição Oficial: "${ponto.definicaoOriginal}"
Operadores envolvidos: ${ponto.operadoresChave.join(', ')}

Como esse domínio do Atlas se manifesta e se acopla ao meu contexto operacional?`;
    onSendToChat(prompt);
  };

  const handleAprofundarFormaNoChat = (forma: GeometricShape) => {
    const prompt = `Examine a seguinte forma geométrica da Criptografia da Consciência (ATLAS N.O.V.A.):
Forma #${forma.numero}: ${forma.nome} — ${forma.subtitulo}
Definição Oficial: "${forma.definicaoOriginal}"
Função Estrutural: "${forma.funcaoEstrutural}"

Como essa dinâmica geométrica atua como mecanismo de estabilização, transporte ou recirculação no campo reflexivo?`;
    onSendToChat(prompt);
  };

  // Group icons mapping
  const getGroupIcon = (id: string) => {
    switch (id) {
      case 'I': return <Atom className="w-4 h-4 text-cyan-400" />;
      case 'II': return <Activity className="w-4 h-4 text-emerald-400" />;
      case 'III': return <Heart className="w-4 h-4 text-amber-400" />;
      case 'IV': return <Users className="w-4 h-4 text-indigo-400" />;
      case 'V': return <Globe className="w-4 h-4 text-purple-300" />;
      default: return <Orbit className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6 py-1 sm:py-2 font-sans w-full text-slate-100 animate-in fade-in duration-200">
      
      {/* Top Banner Oficial — Identidade do Atlas N.O.V.A. */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-4 sm:p-7 border border-amber-500/30 shadow-xl relative overflow-hidden space-y-4">
        {/* Subtle background blueprint grid */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start space-x-3.5">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 flex items-center justify-center font-mono font-black text-xl shadow-lg shadow-amber-500/20 shrink-0">
              <Orbit className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-mono text-slate-100 tracking-tight flex items-center gap-2">
                  <span>ATLAS N.O.V.A.</span>
                  <span className="text-xs font-mono text-amber-400 border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 rounded-full">
                    R'²
                  </span>
                </h1>
                <span className="text-[10px] font-mono text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full">
                  5 Grupos • 50 Pontos
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-sans mt-1">
                Uma cartografia da realidade pela perspectiva da Relatividade Reflexiva.
              </p>
              <p className="text-[11px] text-amber-400/90 font-mono mt-0.5">
                Uma navegação unificada entre a física, a biologia, a mente e o cosmos.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            <button
              onClick={() => onSendToChat("Explique a arquitetura geral do ATLAS N.O.V.A. (R'²) e como os 5 Grupos (Energético, Vital, Interior, Coletivo e Cósmico) se articulam.")}
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs transition-all flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Consultar com a SophiRa</span>
            </button>
          </div>
        </div>

        {/* Sub-Navigation Tabs — 100% visíveis e acessíveis em celular e desktop */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 border-t border-slate-800/80 pt-3">
          <button
            onClick={() => setActiveSubTab('panorama')}
            className={`px-3 py-2 rounded-xl font-mono text-xs transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer flex-1 sm:flex-none min-h-[36px] ${
              activeSubTab === 'panorama'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-300 hover:text-slate-100 bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80'
            }`}
          >
            <Orbit className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Visão </span>
            <span>Panorâmica</span>
          </button>

          <button
            onClick={() => setActiveSubTab('pontos')}
            className={`px-3 py-2 rounded-xl font-mono text-xs transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer flex-1 sm:flex-none min-h-[36px] ${
              activeSubTab === 'pontos'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-300 hover:text-slate-100 bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>50 Pontos</span>
            <span className="text-[10px] opacity-80">({filteredPoints.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('transicoes')}
            className={`px-3 py-2 rounded-xl font-mono text-xs transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer flex-1 sm:flex-none min-h-[36px] ${
              activeSubTab === 'transicoes'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-300 hover:text-slate-100 bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80'
            }`}
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">4 </span>
            <span>Transições</span>
          </button>

          <button
            onClick={() => setActiveSubTab('formas')}
            className={`px-3 py-2 rounded-xl font-mono text-xs transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer flex-1 sm:flex-none min-h-[36px] ${
              activeSubTab === 'formas'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-300 hover:text-slate-100 bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>11 Formas</span>
            <span className="hidden md:inline text-[10px] opacity-80">(Criptografia)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('variaveis')}
            className={`px-3 py-2 rounded-xl font-mono text-xs transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer flex-1 sm:flex-none min-h-[36px] ${
              activeSubTab === 'variaveis'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-300 hover:text-slate-100 bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>0,331 & Variáveis</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* ABA 1: VISÃO PANORÂMICA (MAPA DAS ESCALAS E MATRIZ)            */}
      {/* ============================================================== */}
      {activeSubTab === 'panorama' && (
        <div className="space-y-5 animate-in fade-in duration-200">
          
          {/* Core Insight Box (Do Slide Oficial do NotebookLM) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-amber-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Princípio de Equivalência em Escala • Core Insight
              </span>
              <p className="text-sm sm:text-base font-serif italic text-slate-100">
                "O mesmo jogo de Coerência (C) e Variação (Δ) repete-se em cada camada. A diferença é a escala de reflexividade."
              </p>
              <p className="text-xs text-slate-400 font-sans">
                Nada começou; o campo apenas dobrou-se sobre si mesmo. Cada dobra é um nível de reflexividade: do subatômico ao cósmico.
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-950 border border-amber-500/40 text-amber-300 font-bold">
                (λCΔR)² Primordial
              </span>
            </div>
          </div>

          {/* Concentric Rings Visual Map (Inspirado no Slide Panorâmico) */}
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div>
                <h3 className="text-sm sm:text-base font-bold font-mono text-slate-100 flex items-center gap-2">
                  <Orbit className="w-4 h-4 text-amber-400" />
                  <span>A Cartografia dos 5 Anéis da Realidade</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Clique em qualquer anel ou grupo para focar e inspecionar seus domínios
                </p>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                Escala Subatômica → Escala Cósmica
              </span>
            </div>

            {/* Interactive Concentric Groups Orbit Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {ATLAS_GRUPOS.map((grupo) => {
                const isSelected = selectedGroupId === grupo.id;
                return (
                  <button
                    key={grupo.id}
                    onClick={() => {
                      setSelectedGroupId(grupo.id);
                      setActiveSubTab('pontos');
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-3 relative overflow-hidden group ${
                      isSelected
                        ? `${grupo.cor.border} ${grupo.cor.bg} shadow-md`
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-slate-400">
                          GRUPO {grupo.id}
                        </span>
                        {getGroupIcon(grupo.id)}
                      </div>
                      <h4 className={`text-xs font-bold font-mono ${grupo.cor.accent} group-hover:underline`}>
                        {grupo.nome}
                      </h4>
                      <p className="text-[10.5px] text-slate-400 line-clamp-2 font-sans">
                        {grupo.subtitulo}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-800/70 text-[10px] font-mono text-slate-400 space-y-0.5">
                      <div className="text-slate-300 font-semibold">{grupo.escala}</div>
                      <div>Pontos {grupo.pontosRange[0]} a {grupo.pontosRange[1]}</div>
                      <div className="text-amber-400/80 truncate">{grupo.naturezaDoTempo}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Matriz de Relatividade dos Domínios (Tabela Oficial do Slide 15) */}
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 sm:p-5 space-y-3 overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-xs sm:text-sm font-bold font-mono text-slate-200 flex items-center gap-2">
                <span>Matriz de Relatividade dos Domínios (Síntese Oficial)</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-500">
                5 Dimensões × 4 Vetores
              </span>
            </div>

            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left text-[11px] font-mono border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/50">
                    <th className="p-2.5 font-bold">Vetor / Parâmetro</th>
                    <th className="p-2.5 text-cyan-400">Grupo I (Energia)</th>
                    <th className="p-2.5 text-emerald-400">Grupo II (Vida)</th>
                    <th className="p-2.5 text-amber-400">Grupo III (Mente)</th>
                    <th className="p-2.5 text-indigo-400">Grupo IV (Sociedade)</th>
                    <th className="p-2.5 text-purple-300">Grupo V (Cosmos)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  <tr>
                    <td className="p-2.5 text-slate-400 font-bold">Escala</td>
                    <td className="p-2.5">Subatômica</td>
                    <td className="p-2.5">Celular / Organismo</td>
                    <td className="p-2.5">Interior / Psicológica</td>
                    <td className="p-2.5">Coletiva / Cultural</td>
                    <td className="p-2.5">Cósmica</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 text-slate-400 font-bold">Natureza do Tempo</td>
                    <td className="p-2.5 text-cyan-300">λ (Impulso)</td>
                    <td className="p-2.5 text-emerald-300">λ' (Troca)</td>
                    <td className="p-2.5 text-amber-300 font-bold">λ'² (Tempo Interno)</td>
                    <td className="p-2.5 text-indigo-300">Tempo Simbólico</td>
                    <td className="p-2.5 text-purple-200">Tempo Cósmico</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 text-slate-400 font-bold">Papel de C (Coerência)</td>
                    <td className="p-2.5">Mantém partículas</td>
                    <td className="p-2.5">Mantém metabolismo</td>
                    <td className="p-2.5">Mantém narrativa</td>
                    <td className="p-2.5">Mantém cultura</td>
                    <td className="p-2.5">Mantém galáxias</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 text-slate-400 font-bold">Papel de Δ (Variação)</td>
                    <td className="p-2.5">Flutuação quântica</td>
                    <td className="p-2.5">Dor / Instinto</td>
                    <td className="p-2.5">Emoção / Medo</td>
                    <td className="p-2.5">Crise Social</td>
                    <td className="p-2.5">Expansão Cósmica</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions to explore deeper */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            <button
              onClick={() => setActiveSubTab('pontos')}
              className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-slate-200 font-bold mb-1">
                <span>Explorar os 50 Pontos</span>
                <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] text-slate-400 font-sans">
                Consulte as definições originais de cada ponto, do subatômico à unidade absoluta.
              </p>
            </button>

            <button
              onClick={() => setActiveSubTab('transicoes')}
              className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-slate-200 font-bold mb-1">
                <span>O Ponto de Acoplamento (c²)</span>
                <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] text-slate-400 font-sans">
                Entenda a transição II → III onde a biologia se acopla à autoconsciência.
              </p>
            </button>

            <button
              onClick={() => setActiveSubTab('formas')}
              className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-slate-200 font-bold mb-1">
                <span>Criptografia da Consciência</span>
                <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] text-slate-400 font-sans">
                As 11 Formas Geométricas como mecanismos de estabilização e retorno reflexivo.
              </p>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* ABA 2: OS 50 PONTOS ORIGINAIS (FILTRO, BUSCA & DETALHES)        */}
      {/* ============================================================== */}
      {activeSubTab === 'pontos' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          
          {/* Filter Bar: Group Selector Pills + Search Input */}
          <div className="p-3 sm:p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Group Filter Buttons */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth">
                <button
                  onClick={() => setSelectedGroupId('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer shrink-0 ${
                    selectedGroupId === 'all'
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  Todos (50)
                </button>
                {ATLAS_GRUPOS.map((g) => {
                  const isSelected = selectedGroupId === g.id;
                  return (
                    <button
                      key={g.id}
                      onClick={() => setSelectedGroupId(g.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
                        isSelected
                          ? `${g.cor.bg} ${g.cor.accent} border ${g.cor.border} font-bold`
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      <span>Grupo {g.id}</span>
                      <span className="text-[10px] opacity-70">({g.pontosRange[0]}–{g.pontosRange[1]})</span>
                    </button>
                  );
                })}
              </div>

              {/* Search Box */}
              <div className="relative w-full sm:w-64 shrink-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar ponto por nome, operador..."
                  className="w-full bg-slate-950 text-slate-200 placeholder-slate-500 text-xs font-mono pl-8 pr-3 py-1.5 rounded-lg border border-slate-800 focus:outline-none focus:border-amber-500/50"
                />
              </div>
            </div>

            {/* Context Info about selected group */}
            {selectedGroupId !== 'all' && (
              <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                {(() => {
                  const g = ATLAS_GRUPOS.find(grp => grp.id === selectedGroupId)!;
                  return (
                    <>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${g.cor.accent}`}>Grupo {g.id}: {g.nome}</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-400">{g.escala}</span>
                      </div>
                      <span className="text-slate-400 italic font-sans text-[11px]">
                        "{g.subtitulo}"
                      </span>
                    </>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Points Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredPoints.map((ponto) => {
              const grp = ATLAS_GRUPOS.find(g => g.id === ponto.grupoId)!;
              return (
                <div
                  key={ponto.id}
                  onClick={() => setSelectedPoint(ponto)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-3 bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900 group ${
                    selectedPoint?.id === ponto.id ? `${grp.cor.border} ${grp.cor.bg} shadow-md` : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className={`px-2 py-0.5 rounded-md font-bold text-[10.5px] border ${grp.cor.border} ${grp.cor.bg} ${grp.cor.accent}`}>
                        #{ponto.id} • Grupo {ponto.grupoId}
                      </span>
                      <span className="text-[10px] text-slate-500 font-sans truncate max-w-[140px]">
                        {ponto.escala}
                      </span>
                    </div>

                    <h4 className="font-mono text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                      {ponto.nome}
                    </h4>

                    <p className="text-xs text-slate-300 font-sans leading-relaxed line-clamp-3">
                      {ponto.definicaoOriginal}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-1 text-[10.5px] font-mono">
                    <div className="flex flex-wrap items-center gap-1 text-slate-400">
                      {ponto.operadoresChave.slice(0, 2).map((op, idx) => (
                        <span key={idx} className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-amber-300/80">
                          {op}
                        </span>
                      ))}
                    </div>
                    <span className="text-amber-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>Ver detalhes</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredPoints.length === 0 && (
            <div className="p-8 rounded-xl bg-slate-900/40 border border-slate-800 text-center space-y-2">
              <Compass className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-xs font-mono text-slate-400">
                Nenhum ponto do Atlas encontrado para a busca "{searchQuery}".
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedGroupId('all'); }}
                className="text-xs text-amber-400 font-mono hover:underline cursor-pointer"
              >
                Limpar filtros de busca
              </button>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* ABA 3: AS 4 TRANSIÇÕES CAUSAIS                                 */}
      {/* ============================================================== */}
      {activeSubTab === 'transicoes' && (
        <div className="space-y-4 sm:space-y-5 animate-in fade-in duration-200">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <h3 className="text-sm font-bold font-mono text-slate-100 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-amber-400" />
              <span>A Dinâmica das Quatro Transições Estruturais</span>
            </h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              O Atlas não é uma colcha de retalhos isolada. Ele documenta a progressão natural da realidade através de 4 pontos de dobra onde a coerência e a variação mudam de fase.
            </p>
          </div>

          <div className="space-y-4">
            {ATLAS_TRANSIÇÕES.map((trans, idx) => {
              const grpOrigem = ATLAS_GRUPOS.find(g => g.id === trans.origem)!;
              const grpDestino = ATLAS_GRUPOS.find(g => g.id === trans.destino)!;
              const isAcoplamentoCausal = trans.id === 'trans_II_III';

              return (
                <div
                  key={trans.id}
                  className={`p-5 rounded-2xl border transition-all space-y-3 ${
                    isAcoplamentoCausal
                      ? 'bg-amber-950/20 border-amber-500/50 shadow-lg shadow-amber-500/10'
                      : 'bg-slate-900/70 border-slate-800'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center font-mono font-bold text-xs text-amber-400">
                        {idx + 1}
                      </span>
                      <h4 className="font-mono text-sm font-bold text-slate-100">
                        {trans.titulo}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className={`px-2 py-0.5 rounded border ${grpOrigem.cor.border} ${grpOrigem.cor.bg} ${grpOrigem.cor.accent}`}>
                        Grupo {trans.origem}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      <span className={`px-2 py-0.5 rounded border ${grpDestino.cor.border} ${grpDestino.cor.bg} ${grpDestino.cor.accent}`}>
                        Grupo {trans.destino}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                    {trans.descricaoOriginal}
                  </p>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-slate-400">
                      <strong className="text-amber-400 font-semibold">Chave Estrutural: </strong>
                      {trans.chaveCausal}
                    </span>
                    <button
                      onClick={() => onSendToChat(`Aprofunde a transição causal do ATLAS N.O.V.A.: ${trans.titulo}. Chave: ${trans.chaveCausal}`)}
                      className="text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <span>Examinar com a SophiRa</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* ABA 4: CRIPTOGRAFIA DA CONSCIÊNCIA (11 FORMAS GEOMÉTRICAS)     */}
      {/* ============================================================== */}
      {activeSubTab === 'formas' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="p-4 sm:p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold font-mono text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Criptografia da Refletividade da Consciência (11 Formas)</span>
            </h3>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              A consciência, antes de ser experiência, é uma arquitetura geométrica capaz de codificar o próprio ato de se perceber. Cada manifestação reflexiva — do átomo à civilização — opera dentro de um conjunto de formas que não são meras figuras, mas mecanismos de compressão, expansão, projeção e retorno.
            </p>
            <p className="text-[11px] font-mono text-amber-400">
              A criptografia é a forma • A reflexividade é o processo • As correntes são o transporte • A consciência é o resultado e o decodificador.
            </p>
          </div>

          {/* Grid of the 11 Shapes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {GEOMETRIC_SHAPES.map((forma) => (
              <div
                key={forma.numero}
                onClick={() => setSelectedShape(forma)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-3 bg-slate-900/60 border-slate-800 hover:border-amber-500/40 hover:bg-slate-900 group ${
                  selectedShape?.numero === forma.numero ? 'border-amber-500/60 bg-amber-950/20' : ''
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="w-6 h-6 rounded-md bg-slate-950 border border-slate-800 text-amber-400 flex items-center justify-center font-bold text-xs">
                      {forma.numero}
                    </span>
                    <span className="text-base">{forma.simbolo}</span>
                  </div>

                  <h4 className="font-mono text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                    {forma.nome}
                  </h4>
                  <p className="text-[11px] font-mono text-amber-400/90">
                    {forma.subtitulo}
                  </p>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed line-clamp-3">
                    {forma.definicaoOriginal}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="truncate max-w-[150px]">{forma.funcaoEstrutural}</span>
                  <span className="text-amber-400 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                    <span>Detalhe</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* ABA 5: VARIÁVEIS OPERACIONAIS, CONSTANTE 0,331 & LEIS          */}
      {/* ============================================================== */}
      {activeSubTab === 'variaveis' && (
        <div className="space-y-5 animate-in fade-in duration-200">
          
          {/* A Constante Reflexiva 0,331 */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/20 border border-amber-500/40 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                  Constante Fundamental do Atlas
                </span>
                <h3 className="text-lg sm:text-xl font-bold font-mono text-slate-100 flex items-center gap-2">
                  <span>A Constante Reflexiva de Acoplamento Temporal:</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-amber-500 text-slate-950 font-black">0,331</span>
                </h3>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-950 border border-amber-500/30 text-amber-300">
                Resíduo Causal da Rota para o Caos
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
              {CONSTANTE_REFLEXIVA.significadoFisico}
            </p>

            {/* Balanço Cosmológico e Desnível */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs pt-1">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[10px]">Energia Escura (70%)</span>
                <span className="text-sm font-bold text-cyan-400">Δ Global</span>
                <p className="text-[10px] text-slate-400 font-sans">Variação acumulada empurrando expansão cósmica</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[10px]">Matéria Escura (25%)</span>
                <span className="text-sm font-bold text-emerald-400">C Invisível (m²)</span>
                <p className="text-[10px] text-slate-400 font-sans">Coerência invisível que sustenta a estrutura física</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[10px]">Matéria Visível (5%)</span>
                <span className="text-sm font-bold text-amber-400">R Colapsado</span>
                <p className="text-[10px] text-slate-400 font-sans">A porção manifestada e diretamente observável</p>
              </div>
            </div>
          </div>

          {/* Variáveis Operacionais da Equação R = C · mc² ± Δ */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold font-mono text-slate-200 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span>As Variáveis Operacionais (R = C · mc² ± Δ)</span>
              </h3>
              <span className="text-xs font-mono text-slate-500">
                Índices Quantificáveis de Campo
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {OPERATIONAL_VARIABLES.map((v) => (
                <div key={v.simbolo} className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono font-bold text-sm flex items-center justify-center">
                        {v.simbolo}
                      </span>
                      <h4 className="font-mono text-xs font-bold text-slate-100">
                        {v.nome}
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">
                      {v.abrangencia}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {v.definicaoOperacional}
                  </p>

                  <div className="pt-1 text-[11px] font-mono text-slate-400 border-t border-slate-800/60">
                    <strong className="text-amber-400 font-semibold">Mensurabilidade: </strong>
                    {v.mensurabilidade}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leis da Responsabilidade Reflexiva */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold font-mono text-slate-200 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Leis da Responsabilidade Reflexiva (Manual de Operações)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LEIS_RESPONSABILIDADE.map((lei) => (
                <div key={lei.numero} className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-mono font-bold text-amber-400">
                      Lei #{lei.numero}: {lei.nome}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                      {lei.lema}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {lei.definicao}
                  </p>
                  <div className="text-[11px] text-slate-400 font-sans pt-1 border-t border-slate-800/60">
                    <strong className="text-slate-300 font-mono">Aplicação: </strong>
                    {lei.aplicacao}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Glossário dos Operadores λ, λ', λ'², ∇', R', R'² */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold font-mono text-slate-200 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>Glossário de Dinâmicas Operacionais</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ATLAS_GLOSSARY.map((gItem) => (
                <div key={gItem.operador} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-amber-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {gItem.operador}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-200">
                      {gItem.nome}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                    {gItem.definicaoTecnica}
                  </p>
                  <p className="text-[10px] font-mono text-amber-400/90 pt-1 border-t border-slate-800/60">
                    Diagnóstico: {gItem.funcaoDiagnostico}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL / DRAWER DE DETALHES DO PONTO SELECIONADO                */}
      {/* ============================================================== */}
      {selectedPoint && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 font-sans animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 shadow-2xl space-y-4 text-slate-100">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                    Ponto #{selectedPoint.id}
                  </span>
                  <span className="text-slate-400">Grupo {selectedPoint.grupoId} • {selectedPoint.grupoNome}</span>
                </div>
                <h3 className="text-lg font-bold font-mono text-slate-100">
                  {selectedPoint.nome}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPoint(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Original Definition (Ipsis Litteris do PDF) */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Definição Oficial no Documento do Atlas
              </span>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                "{selectedPoint.definicaoOriginal}"
              </p>
            </div>

            {/* Operator Roles Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] block">Papel da Coerência (C):</span>
                <span className="text-slate-200 text-[11px]">{selectedPoint.papelC}</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] block">Papel da Variação (Δ):</span>
                <span className="text-slate-200 text-[11px]">{selectedPoint.papelDelta}</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-xs font-mono space-y-1">
              <span className="text-slate-400 text-[10px] block">Natureza do Tempo Reflexivo:</span>
              <span className="text-amber-300 text-[11px]">{selectedPoint.tempoReflexivo}</span>
            </div>

            {/* Operators and Actions */}
            <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <span>Operadores:</span>
                {selectedPoint.operadoresChave.map((op, idx) => (
                  <span key={idx} className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-amber-400 font-bold">
                    {op}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(`ponto_${selectedPoint.id}`, `${selectedPoint.nome}: ${selectedPoint.definicaoOriginal}`)}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === `ponto_${selectedPoint.id}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === `ponto_${selectedPoint.id}` ? 'Copiado' : 'Copiar'}</span>
                </button>

                <button
                  onClick={() => {
                    handleAprofundarNoChat(selectedPoint);
                    setSelectedPoint(null);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Aprofundar no Chat</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL DE DETALHES DA FORMA GEOMÉTRICA SELECIONADA              */}
      {/* ============================================================== */}
      {selectedShape && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 font-sans animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-4 sm:p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-amber-500/30 text-amber-400 flex items-center justify-center text-xl font-bold">
                  {selectedShape.simbolo}
                </div>
                <div>
                  <span className="text-[11px] font-mono text-amber-400 block">Forma #{selectedShape.numero}</span>
                  <h3 className="text-base sm:text-lg font-bold font-mono text-slate-100">{selectedShape.nome}</h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedShape(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block font-bold">Definição Oficial</span>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                "{selectedShape.definicaoOriginal}"
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs font-mono space-y-1">
              <span className="text-slate-400 text-[10px] block">Função Estrutural no Campo:</span>
              <span className="text-slate-200 text-[11px]">{selectedShape.funcaoEstrutural}</span>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  handleAprofundarFormaNoChat(selectedShape);
                  setSelectedShape(null);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Examinar no Chat</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
