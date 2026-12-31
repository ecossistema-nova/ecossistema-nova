/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * ATLAS DRAWER EXPLORER — NAVEGADOR FUNCIONAL DO ATLAS N.O.V.A. NA SOPHIRA
 * 
 * Interface tática, ágil e focada na exploração operacional dos 5 Grupos,
 * 50 Pontos, 4 Transições Causais, 11 Formas Geométricas e Operadores,
 * permitindo ao operador consultar, relacionar e injetar análises diretamente
 * no canal de diálogo da Sophira Beta.
 */

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Search,
  ExternalLink,
  MessageSquare,
  Layers,
  Copy,
  Check,
  Zap,
  ArrowRight,
  Cpu,
  Shapes,
  Maximize2
} from "lucide-react";
import {
  ATLAS_GROUPS,
  ATLAS_POINTS,
  GEOMETRIC_FORMS,
  OPERATIONAL_OPERATORS,
  OPERATIONAL_VARIABLES,
  CONSTANTE_0331,
  AtlasPoint,
  GeometricForm
} from "../data/atlasData";
import { DOI_CANONICO } from "../config/doiConfig";

interface AtlasDrawerExplorerProps {
  onSendToSophira: (prompt: string) => void;
  onOpenFullAtlas: () => void;
}

type ExplorerTab = "pontos" | "transicoes" | "geometrias" | "operadores";

export const AtlasDrawerExplorer: React.FC<AtlasDrawerExplorerProps> = ({
  onSendToSophira,
  onOpenFullAtlas
}) => {
  const [activeTab, setActiveTab] = useState<ExplorerTab>("pontos");
  const [selectedGroupNumber, setSelectedGroupNumber] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedPointNumber, setExpandedPointNumber] = useState<number | null>(null);
  const [copiedPointNumber, setCopiedPointNumber] = useState<number | null>(null);

  // Filtro de pontos conforme busca e grupo selecionado
  const filteredPoints = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (q) {
      return ATLAS_POINTS.filter(p => {
        const numStr = `p${p.number}`.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.definition.toLowerCase().includes(q) ||
          (p.operatorSymbol && p.operatorSymbol.toLowerCase().includes(q)) ||
          p.keywords.some(k => k.toLowerCase().includes(q)) ||
          numStr === q ||
          p.number.toString() === q ||
          p.groupName.toLowerCase().includes(q)
        );
      });
    }
    // Sem busca, exibe os 10 pontos do grupo selecionado
    return ATLAS_POINTS.filter(p => p.groupNumber === selectedGroupNumber);
  }, [searchQuery, selectedGroupNumber]);

  const activeGroup = useMemo(() => {
    return ATLAS_GROUPS.find(g => g.number === selectedGroupNumber) || ATLAS_GROUPS[0];
  }, [selectedGroupNumber]);

  const handleCopyPoint = (p: AtlasPoint, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const text = `[Atlas N.O.V.A.] Ponto ${p.number} — ${p.name} (${p.groupName})${p.operatorSymbol ? ` [${p.operatorSymbol}]` : ""}\nEscala: ${p.scale}\nDefinição: ${p.definition}\nFonte Oficial: 08 - ATLAS N.O.V.A. — RELATIVIDADE REFLEXIVA (R'²) (DOI: ${DOI_CANONICO})`;
    navigator.clipboard.writeText(text);
    setCopiedPointNumber(p.number);
    setTimeout(() => {
      setCopiedPointNumber(null);
    }, 2000);
  };

  const handleConsultPointInSophira = (p: AtlasPoint, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const prompt = `Operador consultando a Sophira com base no Ponto ${p.number} (${p.name}) do ${p.groupName} no Atlas N.O.V.A. (R'²):

"Ponto ${p.number} — ${p.name}${p.operatorSymbol ? ` (${p.operatorSymbol})` : ""}: ${p.definition}"

Por favor, elabore uma análise reflexiva conectando este ponto com o meu diagnóstico operacional ativo, apontando como esta dinâmica se manifesta no meu chassi e como posso calibrar meus parâmetros.`;
    onSendToSophira(prompt);
  };

  const handleConsultTransition = (tr: { title: string; text: string; causalKey: string }) => {
    const prompt = `Operador investigando a ${tr.title} do Atlas N.O.V.A. na Sophira:

"Conceito Causal: ${tr.causalKey}"
"Mecânica de Passagem: ${tr.text}"

Como o meu estado e atritos atuais (Δ e C) refletem a passagem entre essas duas escalas de realidade?`;
    onSendToSophira(prompt);
  };

  const handleConsultGeometry = (form: GeometricForm) => {
    const prompt = `Operador consultando a Forma Geométrica da Consciência nº ${form.number}: ${form.name} (${form.category}) no Atlas N.O.V.A.:

"Definição: ${form.definition}"
"Papel Funcional: ${form.functionalRole}"

Como posso utilizar essa geometria como estabilizador ou lente informacional para os gargalos e atritos do meu cenário atual?`;
    onSendToSophira(prompt);
  };

  return (
    <div className="flex flex-col h-full bg-[#080d1a] border border-amber-500/20 rounded-xl overflow-hidden font-sans text-gray-200">
      {/* Top Header com Identificação e Acesso à Visão Panorâmica */}
      <div className="p-3 bg-gradient-to-r from-amber-950/40 via-black to-slate-900 border-b border-amber-500/30 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-400">
            <Compass className="w-4 h-4 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-xs text-amber-200 uppercase tracking-wide">
                Navegador Atlas N.O.V.A.
              </span>
              <span className="text-[8.5px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono font-bold border border-amber-500/30">
                50P · R'²
              </span>
            </div>
            <span className="text-[9.5px] text-slate-400 font-mono block">
              Cartografia Funcional Integrada à Sophira
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenFullAtlas}
          className="flex items-center gap-1 px-2.5 py-1 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 hover:text-white font-mono text-[9px] uppercase tracking-wider font-bold transition-all cursor-pointer shadow-sm shrink-0"
          title="Abrir mapa orbital completo, simulador e visualização ampla"
        >
          <span>Visão Panorâmica</span>
          <Maximize2 className="w-3 h-3" />
        </button>
      </div>

      {/* Seletor de Modo Operacional */}
      <div className="flex border-b border-white/10 bg-black/40 p-1 gap-1 text-[10px] font-mono shrink-0 select-none">
        <button
          type="button"
          onClick={() => setActiveTab("pontos")}
          className={`flex-1 py-1.5 px-2 rounded font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "pontos"
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Layers className="w-3 h-3 text-amber-400" />
          <span>Pontos (50)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("transicoes")}
          className={`flex-1 py-1.5 px-2 rounded font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "transicoes"
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Zap className="w-3 h-3 text-cyan-400" />
          <span>Transições (4)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("geometrias")}
          className={`flex-1 py-1.5 px-2 rounded font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "geometrias"
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Shapes className="w-3 h-3 text-purple-400" />
          <span>Geometrias (11)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("operadores")}
          className={`py-1.5 px-2 rounded font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "operadores"
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
          title="Operadores e Constante 0,331"
        >
          <Cpu className="w-3 h-3 text-emerald-400" />
          <span>λ / C / 0,331</span>
        </button>
      </div>

      {/* Conteúdo da Aba Pontos */}
      {activeTab === "pontos" && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Barra de Busca de Ponto ou Termo */}
          <div className="p-2.5 bg-black/30 border-b border-white/5 flex flex-col gap-2 shrink-0">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar ponto (ex: P14, Entropia, Membrana, Ego, Amor)..."
                className="w-full pl-8 pr-7 py-1.5 bg-black/60 border border-white/10 rounded-lg text-xs font-sans text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 text-slate-400 hover:text-white text-xs px-1 cursor-pointer"
                  title="Limpar busca"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Pílulas de Seleção dos 5 Grupos (quando sem busca ou com filtro) */}
            {!searchQuery && (
              <div className="grid grid-cols-5 gap-1 font-mono text-[9px] select-none">
                {ATLAS_GROUPS.map(g => {
                  const isSelected = selectedGroupNumber === g.number;
                  return (
                    <button
                      key={g.number}
                      type="button"
                      onClick={() => {
                        setSelectedGroupNumber(g.number);
                        setExpandedPointNumber(null);
                      }}
                      className={`py-1.5 px-1 rounded flex flex-col items-center justify-center transition-all cursor-pointer border text-center ${
                        isSelected
                          ? `${g.themeColor.bg} ${g.themeColor.border} text-white font-bold shadow-[0_0_8px_rgba(245,158,11,0.2)]`
                          : "bg-black/30 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/5"
                      }`}
                    >
                      <span className="font-extrabold text-[10px] leading-tight">
                        G{g.roman}
                      </span>
                      <span className="text-[7.5px] opacity-80 leading-none mt-0.5">
                        {g.pointsRange[0]}-{g.pointsRange[1]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Resumo Dinâmico do Grupo Ativo */}
            {!searchQuery && activeGroup && (
              <div className="px-2.5 py-1.5 rounded bg-amber-950/20 border border-amber-500/20 flex items-center justify-between gap-2 text-[10px]">
                <div className="flex items-center gap-1.5 overflow-hidden">
                  <span className="font-bold font-mono text-amber-300 shrink-0">
                    Grupo {activeGroup.roman}:
                  </span>
                  <span className="text-gray-200 truncate font-semibold">
                    {activeGroup.name}
                  </span>
                  <span className="text-[9px] text-slate-400 hidden xs:inline shrink-0">
                    ({activeGroup.scale})
                  </span>
                </div>
                <span className="text-[8.5px] font-mono text-amber-400/80 shrink-0">
                  10 Pontos
                </span>
              </div>
            )}

            {searchQuery && (
              <div className="px-2 py-1 text-[9.5px] font-mono text-slate-400 flex items-center justify-between">
                <span>Resultados encontrados: <strong className="text-amber-300">{filteredPoints.length}</strong></span>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-amber-400 hover:underline cursor-pointer"
                >
                  Voltar à navegação por grupos
                </button>
              </div>
            )}
          </div>

          {/* Lista de Pontos com Expansão e Ações Rápidas */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
            {filteredPoints.length === 0 ? (
              <div className="p-8 text-center text-slate-500 font-mono text-xs">
                Nenhum ponto encontrado para "{searchQuery}".
              </div>
            ) : (
              filteredPoints.map(p => {
                const isExpanded = expandedPointNumber === p.number;
                const isCopied = copiedPointNumber === p.number;

                return (
                  <div
                    key={p.number}
                    className={`rounded-lg border transition-all ${
                      isExpanded
                        ? "bg-amber-950/25 border-amber-500/50 shadow-md"
                        : "bg-black/30 border-white/5 hover:border-amber-500/30 hover:bg-white/[0.02]"
                    }`}
                  >
                    {/* Header do Card do Ponto */}
                    <div
                      onClick={() => setExpandedPointNumber(isExpanded ? null : p.number)}
                      className="p-2.5 flex items-start justify-between gap-2 cursor-pointer select-none"
                    >
                      <div className="flex items-start gap-2 flex-1 min-w-0">
                        {/* Tag de Número com Cor do Grupo */}
                        <span className="shrink-0 px-1.5 py-0.5 rounded font-mono font-bold text-[10px] bg-amber-500/15 border border-amber-500/30 text-amber-300">
                          P{p.number < 10 ? `0${p.number}` : p.number}
                        </span>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-xs text-white leading-tight">
                              {p.name}
                            </span>
                            {p.operatorSymbol && (
                              <span className="px-1 py-0.2 rounded bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 font-mono text-[9px] font-bold">
                                {p.operatorSymbol}
                              </span>
                            )}
                          </div>
                          
                          {/* Escala e Grupo (visível em modo busca) */}
                          {searchQuery && (
                            <span className="text-[9px] text-slate-400 font-mono block mt-0.5">
                              {p.groupName} · {p.scale}
                            </span>
                          )}

                          {/* Trecho da definição colapsado */}
                          {!isExpanded && (
                            <p className="text-[10px] text-slate-400 font-sans line-clamp-1 mt-1 leading-normal">
                              {p.definition}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Botão de Expansão */}
                      <span className="text-slate-400 hover:text-white p-1 text-[10px]">
                        {isExpanded ? "▲" : "▼"}
                      </span>
                    </div>

                    {/* Corpo Expandido com Definição Literal e Botões Operacionais */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-3 pb-3 pt-1 border-t border-amber-500/20 space-y-2.5 text-xs"
                      >
                        {/* Definição Literal Canônica */}
                        <div className="p-2.5 rounded bg-black/60 border border-white/5 space-y-1">
                          <span className="text-[8.5px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
                            Definição Canônica (Documento 08):
                          </span>
                          <p className="text-[11px] text-gray-200 font-sans leading-relaxed">
                            {p.definition}
                          </p>
                        </div>

                        {/* Palavras-Chave */}
                        {p.keywords && p.keywords.length > 0 && (
                          <div className="flex flex-wrap gap-1 items-center">
                            <span className="text-[8.5px] font-mono text-slate-400 uppercase tracking-wider mr-1">
                              Descritores:
                            </span>
                            {p.keywords.map((kw, kwIdx) => (
                              <span
                                key={kwIdx}
                                className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300 font-mono text-[9px]"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Relações Cruzadas Documentadas */}
                        {p.crossRelations && p.crossRelations.length > 0 && (
                          <div className="p-2 rounded bg-purple-950/20 border border-purple-500/25 space-y-1">
                            <span className="text-[8.5px] font-mono font-bold text-purple-300 uppercase tracking-wider block">
                              Ponte Causal com Outros Pontos:
                            </span>
                            {p.crossRelations.map((cr, crIdx) => (
                              <div key={crIdx} className="text-[10px] text-slate-300 font-sans">
                                • <strong className="text-purple-200 font-mono">P{cr.pointNumber} ({cr.relationType}):</strong> {cr.description}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Barra de Ações Operacionais */}
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={(e) => handleConsultPointInSophira(p, e)}
                            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded bg-gradient-to-r from-amber-600 to-orange-600 hover:brightness-110 active:scale-95 text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                            title="Debater e aprofundar este ponto com a Sophira"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Debater com Sophira</span>
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleCopyPoint(p, e)}
                            className={`p-1.5 px-2 rounded border font-mono text-[9px] flex items-center gap-1 cursor-pointer transition-all ${
                              isCopied
                                ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold"
                                : "bg-black/40 text-slate-300 border-white/10 hover:border-amber-400/50 hover:text-white"
                            }`}
                            title="Copiar citação canônica do ponto"
                          >
                            {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{isCopied ? "Copiado" : "Copiar"}</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Conteúdo da Aba Transições Causais */}
      {activeTab === "transicoes" && (
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          <div className="p-2.5 rounded bg-cyan-950/20 border border-cyan-500/30 text-[10px] text-cyan-200 font-sans leading-relaxed">
            <strong className="font-mono text-cyan-300 block mb-0.5">AS 4 TRANSIÇÕES CAUSAIS DO ATLAS:</strong>
            Mecânica de passagem entre escalas de realidade — da flutuação subatômica ao colapso reflexivo cósmico.
          </div>

          {[
            {
              from: "I",
              to: "II",
              title: "Transição I → II: Do Subatômico ao Vital",
              subtitle: "Como a Variação (Δ) se organiza em ciclos dentro de C",
              keyConcept: "Organização cíclica de Δ dentro de C = Metabolismo e interioridade vital.",
              text: "A vida não surge por acaso. Ela surge quando o campo percebe que pode manter uma coerência interna ao longo do tempo. Aqui, a Direção de Variação (λ) deixa de ser apenas direção para se tornar troca (⇄) e, aos poucos, vira interioridade reflexiva (t). A vida é o instante em que a coerência aprende a pulsar.",
              color: "border-cyan-500/30 text-cyan-300"
            },
            {
              from: "II",
              to: "III",
              title: "Transição II → III: Ponto de Acoplamento Causal",
              subtitle: "Da biologia à interioridade e percepção",
              keyConcept: "O organismo gera um espelho de si mesmo = Consciência e sensação.",
              text: "Quando um sistema biológico atinge certo limiar de coerência e complexidade, o próprio organismo passa a processar informação sobre o seu próprio estado. Surge o Tempo Interno (λ'²), a memória episódica e o embrião da individuação. O corpo físico agora habita uma mente.",
              color: "border-emerald-500/30 text-emerald-300"
            },
            {
              from: "III",
              to: "IV",
              title: "Transição III → IV: Quando uma Mente Encontra Outra",
              subtitle: "Da mente individual aos espelhos coletivos",
              keyConcept: "Linguagem como telepatia física entre C'² = Cultura e Noosfera.",
              text: "O reflexo pessoal (R') não consegue mais se sustentar em isolamento: ele se depara com outros reflexos equivalentes. A linguagem, as instituições e a troca simbólica tornam-se o barramento de alta densidade onde múltiplos observadores sincronizam seus vetores de escolha (λ).",
              color: "border-amber-500/30 text-amber-300"
            },
            {
              from: "IV",
              to: "V",
              title: "Transição IV → V: O Encontro com o Maior",
              subtitle: "Do coletivo à consciência cósmica",
              keyConcept: "O reflexo que se auto-observa = Não-dualidade e unidade (λCΔR)².",
              text: "A consciência compreende que o 'eu' e o 'coletivo' estão inseridos em um tecido universal que se auto-observa. As fronteiras artificiais colapsam na não-dualidade, onde o operador experimenta a imunidade à entropia sustentada por coerência absoluta.",
              color: "border-purple-500/30 text-purple-300"
            }
          ].map((tr, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-2 hover:border-amber-500/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-xs text-white">
                  {tr.title}
                </span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold border ${tr.color} bg-black/60`}>
                  {tr.from} → {tr.to}
                </span>
              </div>

              <div className="p-2 rounded bg-white/5 border border-white/5 text-[9.5px] font-mono text-amber-300">
                🔑 {tr.keyConcept}
              </div>

              <p className="text-[10.5px] text-slate-300 font-sans leading-relaxed">
                {tr.text}
              </p>

              <button
                type="button"
                onClick={() => handleConsultTransition({ title: tr.title, text: tr.text, causalKey: tr.keyConcept })}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 hover:text-white font-mono text-[9.5px] font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Explorar Transição com Sophira</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Conteúdo da Aba Geometrias (11) */}
      {activeTab === "geometrias" && (
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          <div className="p-2 rounded bg-purple-950/20 border border-purple-500/30 text-[10px] text-purple-200 font-sans leading-relaxed">
            <strong className="font-mono text-purple-300 block mb-0.5">11 FORMAS DA CRIPTOGRAFIA DA CONSCIÊNCIA:</strong>
            Estruturas geométricas fundamentais que organizam a coerência e ancoram o foco reflexivo.
          </div>

          {GEOMETRIC_FORMS.map(form => (
            <div
              key={form.number}
              className="p-2.5 rounded-lg bg-black/40 border border-white/10 space-y-1.5 hover:border-purple-500/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 font-mono font-bold text-[10px] flex items-center justify-center shrink-0">
                    {form.number}
                  </span>
                  <span className="font-bold text-xs text-white">
                    {form.name}
                  </span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400 font-mono text-[8.5px] uppercase">
                  {form.category}
                </span>
              </div>

              <p className="text-[10px] text-gray-300 font-sans leading-relaxed">
                {form.definition}
              </p>

              <div className="text-[9px] text-purple-300 font-mono bg-purple-950/30 p-1.5 rounded border border-purple-500/20">
                ⚙️ <strong>Papel:</strong> {form.functionalRole}
              </div>

              <button
                type="button"
                onClick={() => handleConsultGeometry(form)}
                className="w-full flex items-center justify-center gap-1 py-1 px-2 rounded bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/40 text-purple-200 hover:text-white font-mono text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                <MessageSquare className="w-2.5 h-2.5" />
                <span>Consultar com Sophira</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Conteúdo da Aba Operadores & Constante 0,331 */}
      {activeTab === "operadores" && (
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {/* Card da Constante 0,331 */}
          <div className="p-3 rounded-lg bg-gradient-to-br from-amber-950/30 to-black border border-amber-500/40 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono font-extrabold text-sm text-amber-300">
                {CONSTANTE_0331.valor} — {CONSTANTE_0331.nome}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[9px] font-bold border border-amber-500/30">
                Invariante RRC
              </span>
            </div>
            <p className="text-[10.5px] text-gray-200 font-sans leading-relaxed">
              {CONSTANTE_0331.significado}
            </p>
            <div className="text-[9.5px] font-mono text-slate-300 bg-black/60 p-2 rounded border border-amber-500/20 space-y-0.5">
              <div>• <strong>Origem:</strong> {CONSTANTE_0331.origem}</div>
              <div>• <strong>Equação de Síntese:</strong> {CONSTANTE_0331.equacaoSintese}</div>
            </div>
            <button
              type="button"
              onClick={() => onSendToSophira(`Como a constante 0,331 (custo estrutural do observador) se aplica ao meu consumo de energia biológica (c¹) e atrito (Δ) atuais?`)}
              className="w-full py-1.5 px-2 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-mono text-[9.5px] font-bold rounded cursor-pointer transition-all flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-3 h-3" />
              <span>Avaliar Constante 0,331 no meu chassi</span>
            </button>
          </div>

          {/* Operadores Dinâmicos */}
          <div className="space-y-2">
            <span className="text-[9.5px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
              Operadores Dinâmicos da Relatividade Reflexiva:
            </span>
            {OPERATIONAL_OPERATORS.map((op, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-lg bg-black/40 border border-white/10 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-cyan-300">
                    {op.symbol} — {op.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSendToSophira(`Por favor, analise como o operador ${op.symbol} (${op.name}) pode ser calibrado no meu estado operacional atual.`)}
                    className="text-[9px] font-mono text-amber-400 hover:underline cursor-pointer flex items-center gap-0.5"
                  >
                    <span>Calibrar</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>
                <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
                  {op.definition}
                </p>
                <div className="text-[9px] text-slate-400 font-mono">
                  Papel: {op.functionalRole}
                </div>
              </div>
            ))}
          </div>

          {/* Variáveis Operacionais */}
          <div className="space-y-2 pt-2 border-t border-white/10">
            <span className="text-[9.5px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
              Variáveis Operacionais de Base:
            </span>
            <div className="grid grid-cols-2 gap-1.5 font-mono text-[9.5px]">
              {OPERATIONAL_VARIABLES.map((v, idx) => (
                <div key={idx} className="p-2 rounded bg-black/40 border border-white/10">
                  <span className="text-amber-300 font-bold block">{v.symbol} — {v.name}</span>
                  <span className="text-slate-400 text-[8.5px] block leading-tight mt-0.5">{v.definition}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer Fixo: Acesso Direto à Visão Panorâmica Completa */}
      <div className="p-2.5 bg-black/60 border-t border-white/10 flex items-center justify-between gap-2 shrink-0 text-[9.5px] font-mono">
        <span className="text-slate-500">
          50P · 5 Grupos · DOI: {DOI_CANONICO}
        </span>
        <button
          type="button"
          onClick={onOpenFullAtlas}
          className="text-amber-400 hover:text-amber-300 hover:underline cursor-pointer flex items-center gap-1 font-bold"
        >
          <span>Abrir Visão Panorâmica</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </button>
      </div>
    </div>
  );
};
