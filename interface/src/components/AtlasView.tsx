/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * ATLAS N.O.V.A. — ÁREA VISUAL INDEPENDENTE DE EXPLORAÇÃO CARTOGRÁFICA
 * 
 * Uma cartografia da realidade pela perspectiva da Relatividade Reflexiva (R'²).
 * Integra os 5 Grupos, 50 Pontos, 4 Transições Causais, as 11 Formas Geométricas
 * da Criptografia da Consciência e o Glossário Operacional com a Sophira Integrada.
 */

import React, { useState, useMemo } from "react";
import { DOI_CANONICO } from "../config/doiConfig";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Layers,
  Sparkles,
  ArrowRight,
  Search,
  MessageSquare,
  Bot,
  Orbit,
  Cpu,
  ChevronRight,
  ChevronLeft,
  Shield,
  BookOpen,
  Check,
  Copy,
  Activity
} from "lucide-react";
import {
  ATLAS_GROUPS,
  ATLAS_POINTS,
  GEOMETRIC_FORMS,
  OPERATIONAL_OPERATORS,
  OPERATIONAL_VARIABLES,
  CONSTANTE_0331,
  AtlasPoint
} from "../data/atlasData.ts";
import { queryAtlasEngine, AtlasEngineQueryResult } from "../services/atlasEngine.ts";

export type AtlasSectionId = "panoramica" | "grupos" | "pontos" | "transicoes" | "geometria" | "glossario" | "engine";

export interface AtlasSectionItem {
  id: AtlasSectionId;
  index: string;
  name: string;
  subtitle: string;
  fullName: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  subColor: string;
  activeBg: string;
  activeBorder: string;
  activeRing: string;
  activeShadow: string;
  activeBadge: string;
  bottomBar: string;
}

export const ATLAS_SECTIONS: AtlasSectionItem[] = [
  {
    id: "panoramica",
    index: "01",
    name: "Visão Panorâmica",
    subtitle: "Diagrama Orbital & Escalas",
    fullName: "01 · Visão Panorâmica (Diagrama Orbital das Escalas)",
    description: "Visão concêntrica das 5 escalas da realidade (do subatômico ao cósmico) e dinâmica reflexiva R'².",
    icon: Orbit,
    color: "text-cyan-400",
    subColor: "text-cyan-300",
    activeBg: "bg-cyan-950/40",
    activeBorder: "border-cyan-400/80",
    activeRing: "ring-cyan-400/30",
    activeShadow: "shadow-[0_0_20px_rgba(6,182,212,0.25)]",
    activeBadge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/50",
    bottomBar: "bg-gradient-to-r from-cyan-500 to-cyan-300"
  },
  {
    id: "grupos",
    index: "02",
    name: "Os 5 Grupos",
    subtitle: "Escalas da Realidade",
    fullName: "02 · Os 5 Grupos de Escala (Campos I a V)",
    description: "Exploração vertical dos 5 grupos: Energético (I), Vital (II), Interior (III), Coletivo (IV) e Cósmico (V).",
    icon: Layers,
    color: "text-purple-400",
    subColor: "text-purple-300",
    activeBg: "bg-purple-950/40",
    activeBorder: "border-purple-400/80",
    activeRing: "ring-purple-400/30",
    activeShadow: "shadow-[0_0_20px_rgba(168,85,247,0.25)]",
    activeBadge: "bg-purple-500/20 text-purple-300 border-purple-500/50",
    bottomBar: "bg-gradient-to-r from-purple-500 to-purple-300"
  },
  {
    id: "pontos",
    index: "03",
    name: "Catálogo 50 Pontos",
    subtitle: "Definições Canônicas",
    fullName: "03 · Catálogo Completo dos 50 Pontos Canônicos",
    description: "Índice detalhado dos 50 pontos oficiais com busca por termos, filtros e acoplamento direto com a SophiRa.",
    icon: Compass,
    color: "text-emerald-400",
    subColor: "text-emerald-300",
    activeBg: "bg-emerald-950/40",
    activeBorder: "border-emerald-400/80",
    activeRing: "ring-emerald-400/30",
    activeShadow: "shadow-[0_0_20px_rgba(16,185,129,0.25)]",
    activeBadge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/50",
    bottomBar: "bg-gradient-to-r from-emerald-500 to-emerald-300"
  },
  {
    id: "transicoes",
    index: "04",
    name: "4 Transições Causais",
    subtitle: "Mecânica das Passagens",
    fullName: "04 · As 4 Transições Causais entre as Escalas",
    description: "Portas de acoplamento entre grupos: passagens do físico à vida, interioridade, mentes coletivas e o cosmos.",
    icon: ArrowRight,
    color: "text-amber-400",
    subColor: "text-amber-300",
    activeBg: "bg-amber-950/40",
    activeBorder: "border-amber-400/80",
    activeRing: "ring-amber-400/30",
    activeShadow: "shadow-[0_0_20px_rgba(245,158,11,0.25)]",
    activeBadge: "bg-amber-500/20 text-amber-300 border-amber-500/50",
    bottomBar: "bg-gradient-to-r from-amber-500 to-amber-300"
  },
  {
    id: "geometria",
    index: "05",
    name: "11 Geometrias",
    subtitle: "Criptografia da Mente",
    fullName: "05 · As 11 Formas da Criptografia da Consciência",
    description: "Arquiteturas geométricas do campo que codificam estados de coerência, compressão, expansão e espelhamento.",
    icon: Sparkles,
    color: "text-pink-400",
    subColor: "text-pink-300",
    activeBg: "bg-pink-950/40",
    activeBorder: "border-pink-400/80",
    activeRing: "ring-pink-400/30",
    activeShadow: "shadow-[0_0_20px_rgba(236,72,153,0.25)]",
    activeBadge: "bg-pink-500/20 text-pink-300 border-pink-500/50",
    bottomBar: "bg-gradient-to-r from-pink-500 to-pink-300"
  },
  {
    id: "glossario",
    index: "06",
    name: "Glossário & Operadores",
    subtitle: "Parâmetros λ, C, Δ, 0,331",
    fullName: "06 · Glossário Operacional & Constante de Ressonância (0,331)",
    description: "Definições formais das variáveis e operadores da RRC: Coerência, Variação, Acoplamento e Constante de Estabilidade.",
    icon: BookOpen,
    color: "text-blue-400",
    subColor: "text-blue-300",
    activeBg: "bg-blue-950/40",
    activeBorder: "border-blue-400/80",
    activeRing: "ring-blue-400/30",
    activeShadow: "shadow-[0_0_20px_rgba(59,130,246,0.25)]",
    activeBadge: "bg-blue-500/20 text-blue-300 border-blue-500/50",
    bottomBar: "bg-gradient-to-r from-blue-500 to-blue-300"
  },
  {
    id: "engine",
    index: "07",
    name: "Atlas Engine (IA)",
    subtitle: "Simulador de Triagem",
    fullName: "07 · Atlas Engine — Simulador de Triagem Inteligente",
    description: "Motor algorítmico utilizado pela SophiRa para diagnosticar cenários, selecionar grupos predominantes e acoplar pontos.",
    icon: Cpu,
    color: "text-orange-400",
    subColor: "text-orange-300",
    activeBg: "bg-orange-950/40",
    activeBorder: "border-orange-400/80",
    activeRing: "ring-orange-400/30",
    activeShadow: "shadow-[0_0_20px_rgba(249,115,22,0.25)]",
    activeBadge: "bg-orange-500/20 text-orange-300 border-orange-500/50",
    bottomBar: "bg-gradient-to-r from-orange-500 to-orange-300"
  }
];

interface AtlasViewProps {
  onOpenSophiraChatWithPrompt?: (prompt: string, title?: string) => void;
  onNavigateToTab?: (tab: string) => void;
  onOpenPainelVivo?: () => void;
}

export const AtlasView: React.FC<AtlasViewProps> = ({
  onOpenSophiraChatWithPrompt,
  onOpenPainelVivo
}) => {
  // Estados de navegação interna do Atlas
  const [activeSection, setActiveSection] = useState<AtlasSectionId>("panoramica");
  const [selectedGroupNumber, setSelectedGroupNumber] = useState<number>(1);
  const [selectedPointNumber, setSelectedPointNumber] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedFilterGroup, setSelectedFilterGroup] = useState<number | "all">("all");

  // Metadados da seção ativa
  const currentSectionMeta = useMemo(() => {
    return ATLAS_SECTIONS.find(s => s.id === activeSection) || ATLAS_SECTIONS[0];
  }, [activeSection]);

  const currentSectionIndex = useMemo(() => {
    return ATLAS_SECTIONS.findIndex(s => s.id === activeSection);
  }, [activeSection]);
  
  // Estado do Simulador Atlas Engine
  const [engineTestQuery, setEngineTestQuery] = useState<string>("Sinto cansaço persistente e indecisão diante da pressão do trabalho e de expectativas coletivas.");
  const [engineResult, setEngineResult] = useState<AtlasEngineQueryResult | null>(() => {
    return queryAtlasEngine("Sinto cansaço persistente e indecisão diante da pressão do trabalho e de expectativas coletivas.");
  });

  const [copiedPointText, setCopiedPointText] = useState<number | null>(null);

  // Grupo atualmente selecionado para a aba 'grupos'
  const currentGroup = useMemo(() => {
    return ATLAS_GROUPS.find(g => g.number === selectedGroupNumber) || ATLAS_GROUPS[0];
  }, [selectedGroupNumber]);

  // Ponto selecionado para modal ou detalhe
  const selectedPoint = useMemo(() => {
    if (!selectedPointNumber) return null;
    return ATLAS_POINTS.find(p => p.number === selectedPointNumber) || null;
  }, [selectedPointNumber]);

  // Filtragem dos 50 pontos
  const filteredPoints = useMemo(() => {
    return ATLAS_POINTS.filter(p => {
      const matchesGroup = selectedFilterGroup === "all" || p.groupNumber === selectedFilterGroup;
      if (!matchesGroup) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.definition.toLowerCase().includes(q) ||
        p.scale.toLowerCase().includes(q) ||
        p.groupName.toLowerCase().includes(q) ||
        p.keywords.some(k => k.toLowerCase().includes(q)) ||
        p.number.toString() === q
      );
    });
  }, [selectedFilterGroup, searchQuery]);

  // Executar simulação no Atlas Engine
  const handleRunEngineSimulation = () => {
    if (!engineTestQuery.trim()) return;
    const res = queryAtlasEngine(engineTestQuery);
    setEngineResult(res);
  };

  // Enviar ponto para debate na Sophira Integrada
  const handleDebatePointWithSophira = (point: AtlasPoint) => {
    const prompt = `Gostaria de debater e aprofundar o Ponto ${point.number} do Atlas N.O.V.A.: "${point.name}" (${point.groupName}).\n\n*Definição canônica do documento*: "${point.definition}"\n\nSob a ótica da Relatividade Reflexiva (R'²), como este ponto se manifesta como dinâmica causal no meu cenário e quais perguntas ou calibragens táticas posso considerar?`;
    if (onOpenSophiraChatWithPrompt) {
      onOpenSophiraChatWithPrompt(prompt, `Ponto ${point.number}: ${point.name}`);
    }
  };

  // Copiar definição de um ponto
  const handleCopyPoint = (point: AtlasPoint) => {
    const text = `[ATLAS N.O.V.A. — Ponto ${point.number}: ${point.name}]\nGrupo: ${point.groupName} (${point.scale})\nDefinição oficial: ${point.definition}\nOperador: ${point.operatorSymbol || "R'²"}\nDOI: ${DOI_CANONICO}`;
    navigator.clipboard.writeText(text);
    setCopiedPointText(point.number);
    setTimeout(() => setCopiedPointText(null), 2500);
  };

  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto space-y-6 px-2 sm:px-4 md:px-6 py-2 font-sans text-slate-200">
      
      {/* 1. CABEÇALHO CARTOGRÁFICO DO ATLAS N.O.V.A. */}
      <div className="bg-gradient-to-br from-[#070b16] via-[#0d1424] to-[#070913] border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-left">
        {/* Glows cibernéticos de fundo */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold uppercase tracking-widest">
              <Orbit className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "14s" }} />
              <span>CARTOGRAFIA CAUSAL • OS 50 PONTOS DE RELATIVIDADE REFLEXIVA</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white tracking-wide flex items-center gap-3">
              <span>ATLAS N.O.V.A.</span>
              <span className="text-xs sm:text-sm font-mono font-normal text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2.5 py-1 rounded">
                R'²
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              Uma cartografia da realidade pela perspectiva da Relatividade Reflexiva (R'²). Uma navegação unificada entre a física subatômica, a biologia, a mente e o cosmos.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded border border-nova-border/60">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>5 Grupos Integrados</span>
              </span>
              <span className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded border border-nova-border/60">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span>50 Pontos Canônicos</span>
              </span>
              <span className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded border border-nova-border/60">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>11 Formas Geométricas</span>
              </span>
              <span className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded border border-nova-border/60">
                <span className="text-emerald-400 font-bold">λ = 0,331</span>
                <span>Constante de Acoplamento</span>
              </span>
            </div>
          </div>

          {/* Card de Ação Rápida com Sophira */}
          <div className="bg-black/60 border border-nova-border/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3 shrink-0 lg:w-80 shadow-xl">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-nova-cyan/15 border border-nova-cyan/40">
                <Bot className="w-4 h-4 text-nova-cyan animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Sophira Integrada
                </h4>
                <p className="text-[10px] text-slate-400 font-sans">
                  Atlas Engine ativo e consultável durante todo o diálogo
                </p>
              </div>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
              Você pode debater qualquer ponto ou pedir uma leitura cartográfica do seu cenário diretamente com a assistente.
            </p>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  if (onOpenSophiraChatWithPrompt) {
                    onOpenSophiraChatWithPrompt("Sophira Integrada, por favor faça uma triagem inicial do meu cenário através do Atlas N.O.V.A., identificando o Grupo Predominante e os pontos mais relevantes para o meu momento.");
                  }
                }}
                className="w-full py-2.5 px-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-lg font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer active:scale-95"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Consultar na Sophira Integrada →</span>
              </button>

              {onOpenPainelVivo && (
                <button
                  type="button"
                  onClick={onOpenPainelVivo}
                  className="w-full py-2 px-3 bg-black/50 hover:bg-slate-900 border border-slate-700 hover:border-nova-cyan/60 text-slate-200 hover:text-white rounded-lg font-mono font-semibold text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Activity className="w-3.5 h-3.5 text-nova-cyan" />
                  <span>Painel Vivo (Indicadores &amp; Análise)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. NAVEGAÇÃO ESTRUTURAL DAS 7 ÁREAS DO ATLAS N.O.V.A. */}
      <div className="space-y-3">
        {/* Barra de Título / Cabeçalho da Navegação */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
              SELEÇÃO DAS 7 ÁREAS CARTOGRÁFICAS DO ATLAS
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
            Clique em qualquer área ou avance pelos controles sequenciais
          </span>
        </div>

        {/* Grade com as 7 Áreas — Títulos 100% legíveis sem cortes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-2.5">
          {ATLAS_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden group min-h-[92px] ${
                  isActive
                    ? `${sec.activeBg} ${sec.activeBorder} ${sec.activeShadow} ring-1 ${sec.activeRing}`
                    : "bg-[#0b1120]/80 border-nova-border/70 hover:bg-[#12192e] hover:border-white/20 text-slate-300"
                }`}
              >
                {/* Linha superior: Tag com número e ícone temático */}
                <div className="flex items-center justify-between w-full mb-1.5">
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border transition-colors ${
                    isActive 
                      ? sec.activeBadge 
                      : "bg-white/5 border-white/10 text-slate-400 group-hover:text-white"
                  }`}>
                    {sec.index}
                  </span>
                  <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${sec.color}`} />
                </div>

                {/* Nome da Área (legível, texto completo sem corte) */}
                <div className="space-y-0.5">
                  <div className={`font-display font-bold text-xs sm:text-[13px] tracking-tight leading-snug transition-colors ${
                    isActive ? "text-white" : "text-slate-200 group-hover:text-white"
                  }`}>
                    {sec.name}
                  </div>
                  
                  {/* Subtítulo temático */}
                  <div className={`text-[10px] sm:text-[11px] font-sans leading-tight ${
                    isActive ? sec.subColor : "text-slate-400 group-hover:text-slate-300"
                  }`}>
                    {sec.subtitle}
                  </div>
                </div>

                {/* Barra luminosa de indicação ativa */}
                {isActive && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${sec.bottomBar}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Barra de Contexto Ativo e Navegação Sequencial */}
        <div className="bg-[#090e1a]/90 border border-nova-border/80 rounded-xl px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-start sm:items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${currentSectionMeta.activeBadge}`}>
              {React.createElement(currentSectionMeta.icon, { className: `w-4 h-4 ${currentSectionMeta.color}` })}
            </div>
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  Área Ativa {currentSectionMeta.index} de 07:
                </span>
                <span className="text-xs sm:text-sm font-display font-bold text-white">
                  {currentSectionMeta.fullName}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans leading-tight">
                {currentSectionMeta.description}
              </p>
            </div>
          </div>

          {/* Navegação Sequencial Anterior / Próxima */}
          <div className="flex items-center gap-2 shrink-0 self-end md:self-auto font-mono text-xs">
            <button
              type="button"
              onClick={() => {
                const prevIdx = (currentSectionIndex - 1 + ATLAS_SECTIONS.length) % ATLAS_SECTIONS.length;
                setActiveSection(ATLAS_SECTIONS[prevIdx].id);
              }}
              className="px-3 py-1.5 rounded-lg bg-black/60 hover:bg-white/10 border border-nova-border text-slate-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer text-xs active:scale-95"
              title="Ir para a área anterior"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Anterior</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const nextIdx = (currentSectionIndex + 1) % ATLAS_SECTIONS.length;
                setActiveSection(ATLAS_SECTIONS[nextIdx].id);
              }}
              className="px-3 py-1.5 rounded-lg bg-black/60 hover:bg-white/10 border border-nova-border text-slate-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer text-xs active:scale-95"
              title="Avançar para a próxima área"
            >
              <span>Próxima</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. CONTEÚDO DINÂMICO CONFORME ABA SELECIONADA */}

      {/* ABA 1: VISÃO PANORÂMICA (DIAGRAMA ORBITAL INSPIRADO NO NOTEBOOKLM) */}
      {activeSection === "panoramica" && (
        <div className="space-y-6 text-left">
          {/* Card Panorâmico Principal com Diagrama Gráfico dos 5 Grupos */}
          <div className="bg-[#080d1a] border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col xl:flex-row items-center justify-between gap-8">
              
              {/* Lado Esquerdo: Explicação da Abrangência das Escalas */}
              <div className="space-y-4 max-w-xl">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2.5 py-1 rounded-full inline-block">
                  A ABRANGÊNCIA DAS ESCALAS
                </span>

                <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-wide">
                  O mesmo jogo de Coerência (C) e Variação (Δ) repete-se em cada camada
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  O Atlas N.O.V.A. estabelece que nada começou do zero e nada é isolado: o campo reflexivo apenas se dobrou sobre si mesmo. A cada dobra, surge uma nova escala de reflexividade onde o significado ganha densidade e altera a física do observável.
                </p>

                {/* Core Insight Box */}
                <div className="p-4 bg-cyan-950/30 border border-cyan-500/40 rounded-xl space-y-1.5 shadow-inner">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Core Insight Cartográfico
                  </span>
                  <p className="text-xs text-slate-200 font-sans italic leading-relaxed">
                    "O universo mantém mais variação do que forma porque a reflexividade precisa de espaço para reorganizar-se. A consciência não reflete apenas o que vê: ela reflete o que é."
                  </p>
                </div>

                {/* As Cinco Forças como Cinco Reflexividades */}
                <div className="pt-2">
                  <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                    As Cinco Forças do Universo pela Ótica N.O.V.A.:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
                    <div className="p-2 bg-black/40 border border-nova-border/60 rounded">
                      <span className="text-cyan-400 font-bold">1. Gravidade:</span> λ dobrando o espaço-tempo
                    </div>
                    <div className="p-2 bg-black/40 border border-nova-border/60 rounded">
                      <span className="text-emerald-400 font-bold">2. Eletromagnetismo:</span> λ' trocando estados
                    </div>
                    <div className="p-2 bg-black/40 border border-nova-border/60 rounded">
                      <span className="text-purple-400 font-bold">3. Força Forte:</span> C máx mantendo Δ preso
                    </div>
                    <div className="p-2 bg-black/40 border border-nova-border/60 rounded">
                      <span className="text-amber-400 font-bold">4. Força Fraca:</span> Δ reorganizando decaimento (∇')
                    </div>
                    <div className="p-2 bg-pink-950/30 border border-pink-500/40 rounded sm:col-span-2">
                      <span className="text-pink-400 font-bold">5. Reflexividade (A Quinta Força):</span> λ'² operando como tempo interno consciente e Gravidade Informacional (φ)
                    </div>
                  </div>
                </div>
              </div>

              {/* Lado Direito: Diagrama SVG de Órbitas Concêntricas dos 5 Grupos */}
              <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center p-4">
                <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-[0_0_25px_rgba(6,182,212,0.15)]">
                  {/* Círculos concêntricos representativos dos 5 grupos */}
                  {/* Grupo V - Cósmico (Raio 180) */}
                  <circle cx="200" cy="200" r="180" className="fill-none stroke-pink-500/30 stroke-[1.5] stroke-dasharray-[4,4]" />
                  <circle cx="200" cy="20" r="6" className="fill-pink-400 shadow-lg cursor-pointer hover:scale-125 transition-all" onClick={() => setSelectedGroupNumber(5)} />
                  <text x="210" y="24" className="fill-pink-300 font-mono text-[9px] font-bold">Grupo V: Cósmico (41-50)</text>

                  {/* Grupo IV - Coletivo (Raio 145) */}
                  <circle cx="200" cy="200" r="145" className="fill-none stroke-amber-500/30 stroke-[1.5]" />
                  <circle cx="345" cy="200" r="6" className="fill-amber-400 shadow-lg cursor-pointer hover:scale-125 transition-all" onClick={() => setSelectedGroupNumber(4)} />
                  <text x="260" y="195" className="fill-amber-300 font-mono text-[9px] font-bold">Grupo IV: Coletivo (31-40)</text>

                  {/* Grupo III - Interior (Raio 110) */}
                  <circle cx="200" cy="200" r="110" className="fill-none stroke-purple-500/40 stroke-[1.5]" />
                  <circle cx="200" cy="310" r="6" className="fill-purple-400 shadow-lg cursor-pointer hover:scale-125 transition-all" onClick={() => setSelectedGroupNumber(3)} />
                  <text x="210" y="315" className="fill-purple-300 font-mono text-[9px] font-bold">Grupo III: Interior (21-30)</text>

                  {/* Grupo II - Vital (Raio 75) */}
                  <circle cx="200" cy="200" r="75" className="fill-none stroke-emerald-500/40 stroke-[1.5]" />
                  <circle cx="125" cy="200" r="6" className="fill-emerald-400 shadow-lg cursor-pointer hover:scale-125 transition-all" onClick={() => setSelectedGroupNumber(2)} />
                  <text x="55" y="195" className="fill-emerald-300 font-mono text-[9px] font-bold">Grupo II: Vital (11-20)</text>

                  {/* Grupo I - Energético (Raio 40) */}
                  <circle cx="200" cy="200" r="40" className="fill-cyan-950/40 stroke-cyan-400/60 stroke-[2]" />
                  <circle cx="200" cy="160" r="5" className="fill-cyan-300 cursor-pointer" onClick={() => setSelectedGroupNumber(1)} />
                  <text x="208" y="155" className="fill-cyan-200 font-mono text-[8px] font-bold">Grupo I (1-10)</text>

                  {/* Centro Primordial */}
                  <circle cx="200" cy="200" r="12" className="fill-white animate-pulse" />
                  <circle cx="200" cy="200" r="22" className="fill-none stroke-cyan-400/40 stroke-[1]" />
                  <text x="200" y="203" textAnchor="middle" className="fill-black font-mono text-[7px] font-bold">R'²</text>

                  {/* Linha Radial de Transição das Escalas */}
                  <line x1="200" y1="200" x2="330" y2="70" className="stroke-cyan-400 stroke-[2] stroke-dasharray-[3,3]" />
                  <circle cx="330" cy="70" r="4" className="fill-cyan-300" />
                  <text x="280" y="60" className="fill-cyan-300 font-mono text-[8px] uppercase font-bold">Eixo Radial (I → V)</text>
                </svg>
              </div>

            </div>
          </div>

          {/* Cards Rápidos dos 5 Grupos com Botão de Acesso */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {ATLAS_GROUPS.map(group => (
              <div
                key={group.id}
                onClick={() => {
                  setSelectedGroupNumber(group.number);
                  setActiveSection("grupos");
                }}
                className={`bg-black/50 hover:bg-black/80 border ${group.themeColor.border} rounded-xl p-4 flex flex-col justify-between space-y-3 cursor-pointer transition-all hover:scale-[1.02] shadow-lg`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-extrabold uppercase tracking-widest ${group.themeColor.primary}`}>
                      Grupo {group.roman}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      Pontos {group.pointsRange[0]}–{group.pointsRange[1]}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-sm text-white">
                    {group.name}
                  </h3>

                  <p className="text-[11px] text-slate-400 font-sans italic">
                    "{group.subtitle}"
                  </p>
                </div>

                <div className="pt-2 border-t border-nova-border/50 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>Escala: {group.scale.split(" ")[0]}</span>
                  <span className={`${group.themeColor.primary} font-bold flex items-center gap-1`}>
                    Explorar →
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Banner da Constante 0,331 */}
          <div className="bg-gradient-to-r from-[#0d1322] via-black to-[#130d22] border border-amber-500/30 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded">
                  CONSTANTE 0,331
                </span>
                <span className="text-xs text-slate-400 font-mono">• Constante Reflexiva de Acoplamento Temporal</span>
              </div>
              <p className="text-xs text-slate-300 font-sans">
                {CONSTANTE_0331.significado}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-black/60 border border-amber-500/40 text-center shrink-0">
              <span className="text-lg font-mono font-bold text-amber-300 block">λ = 0,331</span>
              <span className="text-[9px] font-mono text-slate-400 uppercase">Lacuna da Consciência</span>
            </div>
          </div>
        </div>
      )}

      {/* ABA 2: OS 5 GRUPOS DE ESCALA EM DETALHES */}
      {activeSection === "grupos" && (
        <div className="space-y-6 text-left">
          {/* Seletor de Grupo */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {ATLAS_GROUPS.map(g => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGroupNumber(g.number)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedGroupNumber === g.number
                    ? `bg-black/80 ${g.themeColor.border} shadow-[0_0_15px_rgba(6,182,212,0.2)]`
                    : "bg-black/30 border-nova-border/50 text-slate-400 hover:text-white"
                }`}
              >
                <span className={`text-[10px] font-mono font-bold uppercase block ${g.themeColor.primary}`}>
                  Grupo {g.roman}
                </span>
                <span className="font-display font-semibold text-xs text-white block truncate">
                  {g.name}
                </span>
              </button>
            ))}
          </div>

          {/* Detalhe do Grupo Atual */}
          <div className={`bg-black/60 border ${currentGroup.themeColor.border} rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-nova-border/60 pb-5">
              <div>
                <span className={`text-xs font-mono font-extrabold uppercase tracking-widest ${currentGroup.themeColor.primary}`}>
                  Grupo {currentGroup.roman} • Escala: {currentGroup.scale}
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-1">
                  {currentGroup.name}
                </h2>
                <p className="text-sm text-slate-300 font-sans italic mt-1">
                  "{currentGroup.subtitle}"
                </p>
              </div>

              <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-[11px] font-mono text-slate-300 max-w-sm">
                <span className="text-slate-400 block font-bold uppercase text-[9px] mb-0.5">DINÂMICA CAUSAL NUCLEAR:</span>
                {currentGroup.coreDynamics}
              </div>
            </div>

            {/* Descrição Literal Oficial */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                Descrição e Escopo Oficial do Documento:
              </h4>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans bg-black/40 p-4 rounded-xl border border-nova-border/50">
                {currentGroup.scopeDescription}
              </p>
            </div>

            {/* Os 10 Pontos do Grupo */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  Os 10 Pontos Pertencentes a este Grupo:
                </h4>
                <span className="text-[10px] font-mono text-slate-500">
                  Clique em um ponto para abrir a definição completa
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {ATLAS_POINTS.filter(p => p.groupNumber === currentGroup.number).map(point => (
                  <div
                    key={point.number}
                    onClick={() => setSelectedPointNumber(point.number)}
                    className="p-3.5 bg-black/40 hover:bg-white/5 border border-nova-border/70 hover:border-cyan-400/60 rounded-xl transition-all cursor-pointer flex items-start gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-cyan-400 font-mono font-extrabold text-xs flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                      {point.number}
                    </div>
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h5 className="font-display font-semibold text-xs text-white group-hover:text-cyan-300 transition-colors truncate">
                          {point.name}
                        </h5>
                        {point.operatorSymbol && (
                          <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-1.5 py-0.2 rounded">
                            {point.operatorSymbol}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 font-sans line-clamp-2 leading-relaxed">
                        {point.definition}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Se houver transição para o próximo grupo */}
            {currentGroup.transitionToNext && (
              <div className="pt-4 border-t border-nova-border/60 bg-gradient-to-r from-purple-950/20 to-black p-4 rounded-xl border border-purple-500/30 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-400">
                    TRANSIÇÃO CAUSAL {currentGroup.roman} → {currentGroup.transitionToNext.targetGroupRoman}
                  </span>
                  <span className="text-slate-500">•</span>
                  <span className="text-xs font-semibold text-white">
                    {currentGroup.transitionToNext.title}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {currentGroup.transitionToNext.text}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ABA 3: CATÁLOGO DOS 50 PONTOS (BUSCA E FILTRO) */}
      {activeSection === "pontos" && (
        <div className="space-y-5 text-left">
          {/* Barra de Filtros e Busca */}
          <div className="bg-black/60 border border-nova-border rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Input de Busca */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Buscar por nome, definição, operador ou número (ex: Amor, 22, emoção)..."
                className="w-full pl-9 pr-4 py-2 bg-black/70 border border-nova-border rounded-lg font-mono text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs font-mono cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Filtros por Grupo */}
            <div className="flex flex-wrap items-center gap-1.5 self-start md:self-center">
              <button
                type="button"
                onClick={() => setSelectedFilterGroup("all")}
                className={`px-2.5 py-1 text-[10px] font-mono rounded transition-all cursor-pointer ${
                  selectedFilterGroup === "all"
                    ? "bg-white text-black font-bold"
                    : "bg-black/40 text-slate-400 hover:text-white border border-nova-border"
                }`}
              >
                Todos (50)
              </button>
              {ATLAS_GROUPS.map(g => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedFilterGroup(g.number)}
                  className={`px-2.5 py-1 text-[10px] font-mono rounded transition-all cursor-pointer ${
                    selectedFilterGroup === g.number
                      ? `bg-cyan-500 text-black font-bold`
                      : "bg-black/40 text-slate-400 hover:text-white border border-nova-border"
                  }`}
                >
                  Gr. {g.roman}
                </button>
              ))}
            </div>
          </div>

          {/* Grade dos Pontos Filtrados */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredPoints.map(point => (
              <div
                key={point.number}
                className="bg-black/50 hover:bg-black/80 border border-nova-border/70 hover:border-cyan-400/60 rounded-xl p-4 flex flex-col justify-between space-y-3 transition-all shadow-md group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-slate-400 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 flex items-center justify-center font-extrabold text-[10px]">
                        {point.number}
                      </span>
                      <span>{point.groupName}</span>
                    </span>
                    {point.operatorSymbol && (
                      <span className="text-[9px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                        {point.operatorSymbol}
                      </span>
                    )}
                  </div>

                  <h4 className="font-display font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">
                    {point.name}
                  </h4>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {point.definition}
                  </p>
                </div>

                {/* Ações do Ponto */}
                <div className="pt-2 border-t border-nova-border/50 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyPoint(point)}
                    className="p-1.5 rounded hover:bg-white/5 text-slate-400 hover:text-white text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors"
                    title="Copiar definição canônica"
                  >
                    {copiedPointText === point.number ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDebatePointWithSophira(point)}
                    className="py-1 px-2.5 rounded bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 hover:text-white text-[10px] font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>Debater na Sophira</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredPoints.length === 0 && (
            <div className="p-8 text-center bg-black/40 border border-nova-border rounded-xl font-mono text-xs text-slate-500">
              Nenhum ponto encontrado com os termos pesquisados. Tente outro termo ou limpe o filtro.
            </div>
          )}
        </div>
      )}

      {/* ABA 4: AS 4 TRANSIÇÕES CAUSAIS */}
      {activeSection === "transicoes" && (
        <div className="space-y-6 text-left">
          <div className="bg-black/60 border border-amber-500/30 rounded-2xl p-6 sm:p-8 space-y-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400 bg-amber-950/60 border border-amber-500/30 px-2.5 py-1 rounded-full inline-block">
              OS PONTOS DE DOBRA DA REALIDADE
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
              A Progressão Não-Linear: I → II → III → IV → V
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              O Atlas não organiza as escalas da realidade como caixas estanques. Cada transição é um ponto de inflexão física e informacional onde o campo se dobra e adquire novas propriedades de reflexividade.
            </p>
          </div>

          {/* Lista das 4 Transições */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ATLAS_GROUPS.filter(g => g.transitionToNext).map((g, idx) => {
              const tr = g.transitionToNext!;
              return (
                <div
                  key={idx}
                  className="bg-black/50 border border-nova-border/80 hover:border-cyan-400/60 rounded-xl p-5 space-y-3 shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded">
                      Transição {g.roman} → {tr.targetGroupRoman}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {g.name} para {tr.targetGroupName}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-sm sm:text-base text-white">
                    {tr.title}
                  </h3>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed bg-black/40 p-3.5 rounded-lg border border-nova-border/50">
                    {tr.text}
                  </p>

                  <div className="pt-1 text-[10px] font-mono text-amber-300 flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold shrink-0">Chave Causal:</span>
                    <span>{tr.causalKey}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ABA 5: AS 11 FORMAS GEOMÉTRICAS DA CONSCIÊNCIA */}
      {activeSection === "geometria" && (
        <div className="space-y-6 text-left">
          <div className="bg-black/60 border border-pink-500/30 rounded-2xl p-6 sm:p-8 space-y-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-pink-400 bg-pink-950/60 border border-pink-500/30 px-2.5 py-1 rounded-full inline-block">
              CRIPTOGRAFIA DA REFLETIVIDADE DA CONSCIÊNCIA
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
              A Consciência como Arquitetura Geométrica do Campo
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              A consciência, antes de ser experiência, é uma arquitetura geométrica capaz de codificar o próprio ato de se perceber. Do átomo à civilização, o campo opera dentro de formas que são mecanismos reais de compressão, expansão, projeção e retorno.
            </p>
          </div>

          {/* Grade das 11 Formas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {GEOMETRIC_FORMS.map(form => (
              <div
                key={form.number}
                className="bg-black/50 border border-nova-border/80 hover:border-pink-500/50 rounded-xl p-5 space-y-3 transition-all shadow-md group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-pink-950/60 border border-pink-500/40 text-pink-300 font-mono font-bold text-xs flex items-center justify-center">
                      {form.number}
                    </span>
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-pink-300 transition-colors">
                      {form.name}
                    </h4>
                  </div>
                  <span className="text-[9px] font-mono uppercase text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                    {form.category}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {form.definition}
                </p>

                <div className="pt-2 border-t border-nova-border/50 text-[10px] font-mono text-pink-300">
                  <span className="text-slate-400 block text-[9px] uppercase font-bold">Função no Campo:</span>
                  <span>{form.functionalRole}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABA 6: GLOSSÁRIO & OPERADORES OFICIAIS */}
      {activeSection === "glossario" && (
        <div className="space-y-6 text-left">
          {/* Operadores Dinâmicos */}
          <div className="bg-black/60 border border-blue-500/30 rounded-2xl p-6 sm:p-8 space-y-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-400 bg-blue-950/60 border border-blue-500/30 px-2.5 py-1 rounded-full inline-block">
              RIGOR TÉCNICO • OPERADORES DINÂMICOS
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
              Vetores de Dinâmica e Troca Reflexiva
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
              {OPERATIONAL_OPERATORS.map(op => (
                <div key={op.symbol} className="bg-black/40 border border-nova-border rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-mono font-extrabold text-cyan-400 bg-cyan-950/80 border border-cyan-500/40 px-2 py-0.5 rounded">
                      {op.symbol}
                    </span>
                    <h4 className="font-display font-bold text-xs text-white">
                      {op.name}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {op.definition}
                  </p>
                  <div className="pt-1 text-[10px] font-mono text-slate-400">
                    <strong className="text-slate-300">Manifestação:</strong> {op.manifestation}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Variáveis Operacionais */}
          <div className="bg-black/60 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 space-y-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-full inline-block">
              ÍNDICES QUANTIFICÁVEIS • LEI R = C · mc² ± Δ
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
              As Seis Variáveis Operacionais do Sistema
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
              {OPERATIONAL_VARIABLES.map(v => (
                <div key={v.symbol} className="bg-black/40 border border-nova-border rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-mono font-extrabold text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded">
                      {v.symbol}
                    </span>
                    <h4 className="font-display font-bold text-xs text-white">
                      {v.name}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {v.definition}
                  </p>
                  <div className="pt-1 text-[10px] font-mono text-slate-400">
                    <strong className="text-emerald-300">Mensurabilidade:</strong> {v.operationalMeasurement}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ABA 7: SIMULADOR INTERATIVO ATLAS ENGINE */}
      {activeSection === "engine" && (
        <div className="space-y-6 text-left">
          <div className="bg-gradient-to-r from-orange-950/30 via-black to-slate-900 border border-orange-500/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-orange-400 animate-pulse" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-orange-400 bg-orange-950/60 border border-orange-500/30 px-2.5 py-1 rounded-full">
                SIMULADOR OPERACIONAL • ATLAS ENGINE
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
              Teste em Tempo Real a Recuperação Seletiva de Conhecimento
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              O Atlas Engine permite à Sophira classificar qualquer relato humano, identificar o grupo predominante, selecionar até três pontos pertinentes e expandir apenas quando houver necessidade estrutural justificada.
            </p>

            {/* Input para Teste */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-mono font-bold text-slate-300 uppercase block">
                Digite um relato, impasse ou fenômeno para simulação:
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <textarea
                  rows={2}
                  value={engineTestQuery}
                  onChange={e => setEngineTestQuery(e.target.value)}
                  placeholder="Ex: Estou sentindo ansiedade com o projeto e medo de falhar perante o time..."
                  className="flex-1 p-3 bg-black/70 border border-nova-border rounded-lg font-sans text-xs text-white focus:outline-none focus:border-orange-400"
                />
                <button
                  type="button"
                  onClick={handleRunEngineSimulation}
                  className="py-3 px-5 bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-500/20 shrink-0"
                >
                  <Cpu className="w-4 h-4" />
                  <span>Processar no Engine</span>
                </button>
              </div>
            </div>
          </div>

          {/* Resultado do Atlas Engine */}
          {engineResult && (
            <div className="bg-black/60 border border-orange-500/30 rounded-2xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-nova-border/60 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Diagnóstico do Engine:</span>
                  <h3 className="font-display font-bold text-base text-white mt-0.5">
                    Grupo Predominante: <span className="text-orange-400">{engineResult.predominantGroup.name} (Grupo {engineResult.predominantGroup.roman})</span>
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">Escala de Análise: {engineResult.predominantGroup.scale}</span>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-300">
                    Nível de Profundidade: <strong>{engineResult.depthLevel}</strong>
                  </span>
                  <span className="px-2.5 py-1 rounded bg-orange-500/20 border border-orange-500/40 text-orange-300">
                    {engineResult.depthLevel === 0 ? "Consulta Direta" : engineResult.depthLevel === 1 ? "Consulta Relacional" : engineResult.depthLevel === 2 ? "Consulta Transversal" : "Consulta Sistêmica"}
                  </span>
                </div>
              </div>

              {/* Pontos Primários Selecionados */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  Pontos Pertinentes Selecionados (Máximo 3 para foco):
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {engineResult.primaryPoints.map(p => (
                    <div key={p.number} className="p-3.5 bg-black/40 border border-nova-border/70 rounded-xl space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-cyan-400">Ponto {p.number}</span>
                        {p.operatorSymbol && <span className="text-[9px] font-mono text-slate-400">{p.operatorSymbol}</span>}
                      </div>
                      <h5 className="font-display font-bold text-xs text-white">{p.name}</h5>
                      <p className="text-[11px] text-slate-300 font-sans line-clamp-3">{p.definition}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expansão Justificada */}
              {engineResult.expandedGroups && engineResult.expandedGroups.length > 0 && (
                <div className="p-4 bg-purple-950/20 border border-purple-500/30 rounded-xl space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-300">
                    Expansão Inter-Grupos Justificada:
                  </span>
                  {engineResult.expandedGroups.map((exp, idx) => (
                    <div key={idx} className="space-y-1">
                      <p className="text-xs text-purple-200 font-sans italic">{exp.justification}</p>
                      <div className="flex gap-2 pt-1 font-mono text-[10px] text-slate-400">
                        <span>Pontos transversais consultados:</span>
                        {exp.points.map(pt => (
                          <span key={pt.number} className="text-white bg-black/40 px-1.5 py-0.2 rounded border border-white/10">
                            P{pt.number}: {pt.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Forma Geométrica e Distinção de Procedência */}
              <div className="pt-3 border-t border-nova-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Controle de Procedência: 100% ancorado nas definições literais do PDF oficial.</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (onOpenSophiraChatWithPrompt) {
                      const prompt = `Gostaria de debater a seguinte situação com você através do Atlas N.O.V.A.:\n\n"${engineTestQuery}"\n\nO Atlas Engine indicou o **${engineResult.predominantGroup.name}** com os pontos **${engineResult.primaryPoints.map(p => `P${p.number} (${p.name})`).join(", ")}** sob profundidade de nível ${engineResult.depthLevel}. Como você analisa essa configuração?`;
                      onOpenSophiraChatWithPrompt(prompt, "Debate Atlas Engine");
                    }
                  }}
                  className="py-1.5 px-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-mono font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <MessageSquare className="w-3 h-3" />
                  <span>Enviar Diagnóstico para a Sophira →</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODAL DETALHADO DE PONTO INDIVIDUAL (QUANDO CLICADO) */}
      <AnimatePresence>
        {selectedPoint && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-[#0b101d] border border-cyan-500/40 rounded-2xl max-w-xl w-full p-6 text-left space-y-4 shadow-2xl relative"
            >
              <div className="flex items-start justify-between gap-3 border-b border-nova-border/60 pb-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                    Ponto {selectedPoint.number} do Atlas • {selectedPoint.groupName}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white mt-0.5">
                    {selectedPoint.name}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">
                    Escala: {selectedPoint.scale}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPointNumber(null)}
                  className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                  Definição Canônica Oficial (PDF):
                </span>
                <p className="text-sm text-slate-200 font-sans leading-relaxed bg-black/50 p-4 rounded-xl border border-nova-border/60">
                  {selectedPoint.definition}
                </p>
              </div>

              {selectedPoint.operatorSymbol && (
                <div className="flex items-center gap-2 p-2.5 bg-cyan-950/30 border border-cyan-500/30 rounded-lg text-xs font-mono text-cyan-300">
                  <span className="font-bold">Operador Associado:</span>
                  <span className="px-2 py-0.5 bg-black/60 rounded border border-cyan-500/40 font-bold">{selectedPoint.operatorSymbol}</span>
                  {selectedPoint.operatorName && <span className="text-slate-400 font-sans">({selectedPoint.operatorName})</span>}
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleCopyPoint(selectedPoint)}
                  className="py-2 px-3 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  {copiedPointText === selectedPoint.number ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Ficha</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleDebatePointWithSophira(selectedPoint);
                    setSelectedPointNumber(null);
                  }}
                  className="py-2 px-4 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Aprofundar na Sophira Integrada →</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
