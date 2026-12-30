import React, { useState } from 'react';
import { 
  Bot, Sparkles, Compass, ExternalLink, ArrowRight, BookOpen, 
  ShieldCheck, Cpu, Layers, Grid, Activity, HelpCircle, Zap, 
  Network, ChevronDown, ChevronUp, Database,
  Copy, Check, Download
} from 'lucide-react';
import { 
  DOI_LINK, INTERFACE_MINIMA_LINK, PROTOCOLO_PATI_DATA, SCRIPT_OPERACIONAL_SOPHIRA_BETA, 
  ABSTRACAO_LAMBDA_LINHA, WIKI_OPERADORES, WIKI_MECANICAS_E_INSTRUMENTOS,
  MARCHAS_INFO, AXIOMA_CENTRAL, PRINCIPIO_CAMPO_LOCAL_COERENCIA, PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO, CITACAO_OFICIAL,
  LDC_DEFINICOES, ENSINAMENTO_PERGUNTAS_E_RESOLUCAO,
  SOPHIRA_CAPACIDADES_E_LIMITACOES, LEITURA_TOPOLOGICA_DATA,
  PONTOS_ACOPLAMENTO_BASE, MALHA_12_PONTOS_CATALOG_META
} from '../data/novaTheoryData';
import { generateFullMarkdownCorpus, generateWikiSectionMarkdown, WikiSectionExportId } from '../data/corpusGenerator';
import { LlmInteroperabilityModal } from './LlmInteroperabilityModal';
import { MarchaSymbol } from './MarchaSymbol';
import { StructureSeal } from './StructureSeal';
import { SophiraBrandMark, SophiraRrcSignature } from './SophiraBrandMark';
import {
  NOVA_MATRIZ_PDF_PATH,
  NOVA_OPERATIONAL_STRUCTURES,
  NOVA_STRUCTURES_SYNTHESIS,
} from '../data/novaStructures';

interface CapabilitiesViewProps {
  onSelectPrompt: (promptText: string) => void;
}

type WikiSectionId = 'geral' | 'enquadramento' | 'ensinamento' | 'topologia' | 'ldc' | 'marchas' | 'pati' | 'pontos' | 'operadores' | 'instrumentos';

const WIKI_SECTION_TABS: { id: WikiSectionId; label: string }[] = [
  { id: 'geral', label: 'Visão Geral' },
  { id: 'enquadramento', label: 'O que Faz & Limitações' },
  { id: 'ensinamento', label: 'Perguntas & Resolução' },
  { id: 'topologia', label: 'Leitura Topológica' },
  { id: 'ldc', label: 'LDCs I–III' },
  { id: 'marchas', label: 'Marchas & λ′' },
  { id: 'pati', label: 'PATI (0–12)' },
  { id: 'pontos', label: '12 Pontos & Lentes' },
  { id: 'operadores', label: 'Operadores' },
  { id: 'instrumentos', label: 'Instrumentos' },
];

export const CapabilitiesView: React.FC<CapabilitiesViewProps> = ({ onSelectPrompt }) => {
  const [showPatiDetails, setShowPatiDetails] = useState(false);
  const [activeWikiSection, setActiveWikiSection] = useState<WikiSectionId>('geral');
  const [showNotebookLMModal, setShowNotebookLMModal] = useState(false);
  const [copiedAreaId, setCopiedAreaId] = useState<WikiSectionExportId | null>(null);
  const [downloadingWiki, setDownloadingWiki] = useState(false);

  const handleDownloadMarkdown = async () => {
    setDownloadingWiki(true);
    try {
      let text = '';
      try {
        const res = await fetch('/api/public/corpus?format=markdown');
        if (res.ok) {
          const contentType = res.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            const data = await res.json();
            text = typeof data?.markdownCorpus === 'string' ? data.markdownCorpus : '';
          } else {
            text = await res.text();
          }
        }
      } catch {
        text = generateFullMarkdownCorpus();
      }
      if (!text || text.length < 500) {
        text = generateFullMarkdownCorpus();
      }
      const blob = new Blob([text], { type: 'text/markdown;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'TEORIA_NOVA_WIKI_COMPLETA.md');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error downloading markdown corpus:', err);
      const text = generateFullMarkdownCorpus();
      const blob = new Blob([text], { type: 'text/markdown;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'TEORIA_NOVA_WIKI_COMPLETA.md');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } finally {
      setDownloadingWiki(false);
    }
  };

  const handleCopyArea = async (sectionId: Exclude<WikiSectionExportId, 'geral'>) => {
    const text = generateWikiSectionMarkdown(sectionId);
    await navigator.clipboard.writeText(text);
    setCopiedAreaId(sectionId);
    setTimeout(() => {
      setCopiedAreaId((prev) => (prev === sectionId ? null : prev));
    }, 2000);
  };

  const renderCopyAreaButton = (sectionId: Exclude<WikiSectionExportId, 'geral'>) => {
    const isCopied = copiedAreaId === sectionId;
    return (
      <button
        type="button"
        onClick={() => handleCopyArea(sectionId)}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition-colors cursor-pointer shrink-0 border ${
          isCopied
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            : 'bg-slate-950/90 hover:bg-slate-800 text-slate-200 border-slate-700 hover:border-amber-500/40'
        }`}
        title="Copiar o conteúdo desta área em Markdown"
      >
        {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
        <span>{isCopied ? 'Área copiada!' : 'Copiar área'}</span>
      </button>
    );
  };

  const quickPrompts = [
    {
      label: 'Leitura Topológica (Geometria do Campo)',
      prompt: 'Faça uma Leitura Topológica deste cenário: identifique se o problema se parece com um ciclo recorrente, um bloqueio de conexão, uma fronteira mal definida, um gargalo ou uma trajetória de alto custo. Em seguida, aponte qual relação precisa ser alterada, preservada ou estabilizada: '
    },
    {
      label: 'O que a SophiRa faz por padrão',
      prompt: 'Explique como você atua no modo padrão do Agente Sophira (SophiRa Beta) e como me ajuda no processamento causal.'
    },
    {
      label: 'Protocolo PATI (0–12)',
      prompt: 'Como funciona o Protocolo de Análise Topológica Informacional (PATI) e qual a regra sobre Dado, Inferência e Lacuna?'
    },
    {
      label: '12 Pontos de Acoplamento (6 Fixadores e 6 Pontes)',
      prompt: 'Explique a Malha dos 12 Pontos de Acoplamento reflexivo (6 Fixadores Estruturais e 6 Pontes Dinâmicas) e como eles mantêm a estabilidade do sistema sem colapso.'
    },
    {
      label: 'Nós & Fronteiras',
      prompt: 'Explique a síntese de Nós e Fronteiras na dinâmica topológica e como mapear limites e trajetórias sem preenchimento artificial.'
    },
    {
      label: 'Abstração Dimensional de λ′',
      prompt: 'Explique a abstração dimensional de λ′ e como as 8 Marchas (M1 a M8) se relacionam com as massas causais e a Relatividade Reflexiva da Coerência.'
    },
    {
      label: 'LDCs I–III e Base R ≈ E²',
      prompt: 'Explique a formalização das Leis de Dinâmica Causal: Base da RRC R ≈ E², LDC I: R = C · mc² ± ∆ = E², LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc² e LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴ na Teoria N.O.V.A.'
    },
    {
      label: 'Diferença entre SophiRa e o Modo MPW',
      prompt: 'Explique a diferença entre o modo padrão da Sophira e a opção avançada Modo MPW (Marcha M8).'
    },
    {
      label: 'Habilidades Condicionadas & Amortecedores',
      prompt: 'Explique como funcionam as Habilidades Condicionadas e os Amortecedores de Reflexividade na dinâmica entre Nós, Fixadores e Pontes para evitar o colapso estrutural.'
    },
    {
      label: 'Pedra de Prometheus (Permanência)',
      prompt: 'Como a Pedra de Prometheus analisa o que permanece quando a forma muda?'
    },
    {
      label: 'Serviço F.A.C.I. (Visão Geral)',
      prompt: 'Apresente a proposta do serviço F.A.C.I. (Faça Algo Com Isso), seu lema central e as modalidades de intervenção estruturada.'
    },
    {
      label: 'Conceito: Perguntas e Resolução',
      prompt: 'Gostaria de refletir sobre a formulação de uma questão minha: como posso calibrar sua configuração para delimitar melhor o campo de reflexão mantendo minha intenção original?'
    },
    {
      label: 'Análise de Atrito (Δ) do Cenário',
      prompt: 'Gostaria de analisar os atritos Estruturais, Instrumentais e Dissipativos do meu projeto.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-4 sm:space-y-5 py-1 sm:py-2 font-sans w-full">
      {/* Banner Principal — DOI Oficial, Sites Externos & Exportação da Wiki */}
      <div className="rounded-2xl bg-slate-900/90 p-5 sm:p-7 border border-slate-800 shadow-lg relative space-y-5">
        <div className="flex flex-col gap-4">
          <div className="flex items-start sm:items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center space-x-3">
              <SophiraBrandMark size="lg" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg sm:text-2xl font-bold font-mono text-slate-100">
                    Wiki & Capacidades N.O.V.A.
                  </h2>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
                    λ → 0
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-mono mt-0.5">
                  Relatividade Reflexiva da Coerência • Agente Sophira (SophiRa Beta) • Teoria N.O.V.A.
                </p>
              </div>
            </div>
          </div>

          {/* Barra Superior: Links Externos Oficiais + Baixar toda a Wiki */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={DOI_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 font-mono font-bold text-xs transition-colors shadow-sm whitespace-nowrap"
              >
                <span>DOI Oficial (OSF)</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              <a
                href={INTERFACE_MINIMA_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-mono font-semibold text-xs transition-colors whitespace-nowrap"
              >
                <Cpu className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <span>Interface Mínima N.O.V.A.</span>
                <ExternalLink className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
              </a>

              <a
                href="https://forms.gle/vhhzLTRmc7g5uP938"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/40 font-mono font-semibold text-xs transition-colors whitespace-nowrap"
              >
                <span>Forms N.O.V.A.</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadMarkdown}
                disabled={downloadingWiki}
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-mono font-bold text-xs transition-colors cursor-pointer shadow-sm whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{downloadingWiki ? 'Baixando...' : 'Baixar toda a Wiki (.md)'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowNotebookLMModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-100 border border-purple-400/50 text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Bot className="w-3.5 h-3.5 text-purple-200 shrink-0" />
                <span>Utilize com sua IA</span>
              </button>
            </div>
          </div>
        </div>

        {/* Abstract Oficial */}
        <div className="bg-slate-950/70 p-4 sm:p-5 rounded-xl border border-slate-800/80 space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase text-amber-400 tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>O que é a SophiRa e o Ecossistema N.O.V.A.?</span>
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <SophiraRrcSignature size="md" />
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal flex-1">
              A <strong>Sophira (Agente Sophira / SophiRa Beta)</strong> atua como um <strong>espelho de reflexividade</strong>: reflete suas ideias com coerência, aponta pontos de atrito e estrutura raciocínios sem impor decisões. Baseia-se na <strong>Teoria N.O.V.A.</strong> e no princípio da <strong>Relatividade Reflexiva da Coerência (RRC - R ≈ E² = m²c⁴)</strong>, no qual processar informação simbólica produz regimes de reflexividade e custos estruturais no sistema.
            </p>
          </div>
          <div className="pt-2.5 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <div className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/20">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 block mb-0.5">Axioma Central</span>
              <span className="text-xs font-serif italic text-amber-200/95">"{AXIOMA_CENTRAL}"</span>
            </div>
            <div className="p-2.5 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 block mb-0.5">{PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO}</span>
              <span className="text-xs font-serif italic text-cyan-100/95">"{PRINCIPIO_CAMPO_LOCAL_COERENCIA}"</span>
            </div>
          </div>
          <div className="text-[10px] font-mono text-slate-400 text-right">{CITACAO_OFICIAL}</div>
        </div>

        {/* Wiki Section Filter Navigation */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800/80">
          <span className="text-[11px] font-mono text-slate-300 mr-1 flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Seções da Wiki:</span>
          </span>
          {WIKI_SECTION_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveWikiSection(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                activeWikiSection === tab.id
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-slate-950/80 text-slate-200 hover:text-white hover:bg-slate-800 border border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION: ENQUADRAMENTO OPERACIONAL (O QUE FAZ, LIMITAÇÕES & MODOS) */}
      {(activeWikiSection === 'geral' || activeWikiSection === 'enquadramento') && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h3 className="text-sm font-mono font-bold text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>O que Faz, Limitações & Modos Operacionais</span>
            </h3>
            {renderCopyAreaButton('enquadramento')}
          </div>
          {/* Quadro dos 3 Modos Operacionais (SophiRa Beta Padrão, Protocolo PATI e Modo MPW) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SOPHIRA_CAPACIDADES_E_LIMITACOES.modos.map((m) => (
              <div 
                key={m.id}
                className={`rounded-xl p-4 border space-y-2.5 flex flex-col justify-between ${
                  m.id === 'standard'
                    ? 'bg-slate-900/80 border-emerald-500/30'
                    : m.id === 'pati'
                    ? 'bg-slate-900/80 border-cyan-500/30'
                    : 'bg-slate-900/80 border-amber-500/30'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-slate-100 flex items-center gap-1.5">
                      {m.id === 'standard' && <Bot className="w-4 h-4 text-emerald-400" />}
                      {m.id === 'pati' && <Zap className="w-4 h-4 text-cyan-400" />}
                      {m.id === 'mpw' && <Cpu className="w-4 h-4 text-amber-400" />}
                      <span>{m.nome}</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                      {m.insignia}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-amber-400 font-semibold">
                    {m.foco}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {m.descricao}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => onSelectPrompt(
                      m.id === 'pati' 
                        ? 'Ative o Protocolo PATI (0 a 12) e realize uma leitura estrutural do seguinte cenário separando Dado observado, Inferência lógica, Hipótese aberta e Lacunas:'
                        : m.id === 'mpw'
                        ? 'Ative o Modo MPW (Marcha M8) e faça uma desconstrução profunda e síntese máxima sem dispersões da seguinte premissa:'
                        : 'Olá SophiRa, gostaria de refletir sobre um cenário e avaliar os pontos de atrito e coerência:'
                    )}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Testar este modo no Chat</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* O que a SophiRa Faz vs. Limitações Reais */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* O que Faz */}
            <div className="rounded-2xl bg-slate-900/90 p-5 border border-slate-800 space-y-3.5">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-mono font-bold uppercase text-slate-100 tracking-wider">
                  O que a SophiRa Faz (Protocolos Públicos do DOI)
                </h4>
              </div>
              <div className="space-y-2">
                {SOPHIRA_CAPACIDADES_E_LIMITACOES.oQueFaz.map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
                    <div className="text-xs font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span>{item.nome}</span>
                    </div>
                    <p className="text-[11px] font-sans text-slate-300 pl-3 leading-normal">
                      {item.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Limitações */}
            <div className="rounded-2xl bg-slate-900/90 p-5 border border-slate-800 space-y-3.5">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <h4 className="text-xs font-mono font-bold uppercase text-slate-100 tracking-wider">
                  Limitações Operacionais & Salvaguardas
                </h4>
              </div>
              <div className="space-y-2">
                {SOPHIRA_CAPACIDADES_E_LIMITACOES.limitacoes.map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
                    <div className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      <span>{item.titulo}</span>
                    </div>
                    <p className="text-[11px] font-sans text-slate-400 pl-3 leading-normal">
                      {item.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: ENSINAMENTO & CONCEITO-CHAVE — PERGUNTAS E RESOLUÇÃO */}
      {(activeWikiSection === 'geral' || activeWikiSection === 'ensinamento') && (
        <div className="rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 p-5 sm:p-6 border border-cyan-500/30 space-y-4 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-mono font-bold text-slate-100">
                {ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.titulo}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                Orientação Contextual & Soberania
              </span>
              {renderCopyAreaButton('ensinamento')}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-2.5 text-xs text-slate-300 leading-relaxed font-sans">
            {ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.paragrafos.map((p, i) => (
              <p key={i} className={i === 0 ? "font-semibold text-slate-100 text-sm border-l-2 border-cyan-400 pl-3 italic text-cyan-100/90" : ""}>
                {p}
              </p>
            ))}
          </div>

          {/* Destaque do Princípio de Soberania & Diretriz Operacional */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 space-y-1.5">
              <div className="font-mono text-cyan-300 font-bold text-[11px] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Princípio de Soberania</span>
              </div>
              <p className="text-slate-200 font-medium leading-relaxed">
                «{ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.principioSoberania}»
              </p>
              <p className="text-slate-400 text-[11px]">
                {ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.funcaoDoConceito}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
              <div className="font-mono text-slate-300 font-bold text-[11px]">
                Formulação Operacional na SophiRa
              </div>
              <p className="text-slate-300 italic leading-relaxed">
                «{ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.formulacaoOperacional}»
              </p>
              <p className="text-slate-400 text-[11px]">
                A SophiRa pode responder direto, sugerir reformulação, ofertar ambas as vias ou simplesmente seguir a formulação original.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-2.5 font-mono text-xs text-center sm:text-left">
            <span className="text-cyan-300 font-bold">
              {ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.cicloFormula}
            </span>
            <button
              onClick={() => onSelectPrompt("Gostaria de refletir sobre a formulação da minha pergunta para este cenário: que ângulos ou configurações do campo poderiam torná-la mais precisa, mantendo minha intenção original?")}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-[11px] hover:bg-cyan-400 transition-colors shrink-0 cursor-pointer shadow-sm"
              title="Abre reflexão assistida no chat mantendo sua soberania"
            >
              Refletir sobre Formulação no Chat
            </button>
          </div>
        </div>
      )}

      {/* SECTION: LEITURA TOPOLÓGICA (GEOMETRIA DO CAMPO) */}
      {(activeWikiSection === 'geral' || activeWikiSection === 'topologia') && (
        <div className="rounded-2xl bg-gradient-to-b from-slate-900/95 via-slate-900/80 to-slate-950 p-5 sm:p-6 border border-emerald-500/30 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm">
                📐
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-mono font-bold text-slate-100">
                  {LEITURA_TOPOLOGICA_DATA.titulo}
                </h3>
                <p className="text-[11px] text-slate-400 font-sans">
                  {LEITURA_TOPOLOGICA_DATA.subtitulo}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                Heurística de Investigação Relacional
              </span>
              {renderCopyAreaButton('topologia')}
            </div>
          </div>

          {/* Princípio Fundamental Banner */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Princípio Fundamental</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400">Soberania Causal (λ &gt; 0)</span>
            </div>
            <p className="text-sm sm:text-base font-serif italic text-emerald-200/95 leading-relaxed pl-3 border-l-2 border-emerald-400">
              "{LEITURA_TOPOLOGICA_DATA.principioFundamental}"
            </p>
            <p className="text-xs text-slate-300 leading-relaxed font-sans pt-1">
              A topologia não impõe soluções nem prescreve o que você deve fazer. Ela torna observável a <strong>geometria do campo</strong> em que o problema opera. Uma vez identificada a configuração, o agente ancora a investigação na pergunta reflexiva central:
            </p>
            <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/40 text-center font-mono text-xs sm:text-sm text-emerald-300 font-bold">
              👉 {LEITURA_TOPOLOGICA_DATA.perguntaDiretora}
            </div>
          </div>

          {/* Grade dos 5 Padrões Geométricos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {LEITURA_TOPOLOGICA_DATA.padroes.map((p) => (
              <div key={p.id} className="p-4 rounded-xl bg-slate-950/90 border border-slate-800/90 hover:border-emerald-500/40 transition-colors flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-xs text-emerald-300 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                      <span>{p.nome}</span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">Padrão Topológico</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                    {p.descricao}
                  </p>
                  <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-[10px] text-slate-400 space-y-1">
                    <div className="font-mono text-emerald-400/90 font-semibold">Como identificar:</div>
                    <ul className="list-disc pl-3.5 space-y-0.5 text-slate-300">
                      {p.comoIdentificar.slice(0, 2).map((sinal, sIdx) => (
                        <li key={sIdx}>{sinal}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-[11px] text-amber-200/90 font-serif italic pt-1">
                    "{p.perguntaRelacao}"
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPrompt(p.promptExemplo)}
                  className="w-full py-1.5 px-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Analisar este padrão no Chat</span>
                  <ArrowRight className="w-3 h-3 text-emerald-400" />
                </button>
              </div>
            ))}
          </div>

          {/* Rodapé da Leitura Topológica com Ação Rápida */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-slate-300 font-sans text-center sm:text-left">
              Deseja que a SophiRa analise o seu caso e identifique qual dos 5 padrões geométricos melhor descreve a situação?
            </span>
            <button
              type="button"
              onClick={() => onSelectPrompt("Faça uma Leitura Topológica deste cenário: identifique se o problema se parece com um ciclo recorrente, um bloqueio de conexão, uma fronteira mal definida, um gargalo ou uma trajetória de alto custo. Em seguida, aponte qual relação precisa ser alterada, preservada ou estabilizada: ")}
              className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Diagnóstico Topológico Completo</span>
            </button>
          </div>
        </div>
      )}

      {/* SECTION: LDC I–III — LEIS DA DINÂMICA CAUSAL */}
      {(activeWikiSection === 'geral' || activeWikiSection === 'ldc') && (
        <div className="space-y-4">
          {/* Resumo LDC — Leis da Dinâmica Causal */}
          <div className="rounded-2xl bg-slate-900/80 p-5 sm:p-6 border border-slate-800/80 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-mono font-bold text-slate-100 flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>LDC I–III — Leis da Dinâmica Causal</span>
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-amber-400">Base da RRC: R ≈ E² = m²c⁴</span>
                {renderCopyAreaButton('ldc')}
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>LDC significa Lei de Dinâmica Causal</strong>. As três leis articulam a conservação causal e a energia reflexiva em três resoluções sucessivas unificadas sob a base nuclear <code className="text-amber-300 font-mono">R ≈ E² = m²c⁴</code> (admitindo momentos dinâmicos <code className="text-amber-300 font-mono">R → E²</code>):
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bold text-[11px]">LDC I</span>
                  <span className="text-[10px] text-slate-500 font-sans">Estática Causal</span>
                </div>
                <div className="text-amber-200 text-[11px] bg-slate-900 p-2 rounded text-center border border-slate-800 space-y-0.5">
                  <div className="font-bold text-amber-300 text-xs">R = C · mc² ± ∆ = E²</div>
                </div>
                <p className="text-[11px] font-sans text-slate-400 leading-normal">
                  Inércia basal, substrato e energia de repouso (massa causal não mediada).
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bold text-[11px]">LDC II</span>
                  <span className="text-[10px] text-slate-500 font-sans">Dinâmica Causal</span>
                </div>
                <div className="text-amber-200 text-[11px] bg-slate-900 p-2 rounded text-center border border-slate-800 space-y-0.5">
                  <div className="font-bold text-amber-300 text-[10px] leading-tight">R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc²</div>
                </div>
                <p className="text-[11px] font-sans text-slate-400 leading-normal">
                  Campo de coerência local / dimensão temporal t: (), acoplamento entre configurações (λ: →) e auto-interação da energia em movimento (mc² · mc²).
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bold text-[11px]">LDC III</span>
                  <span className="text-[10px] text-slate-500 font-sans">Aceleração Causal</span>
                </div>
                <div className="text-amber-200 text-[11px] bg-slate-900 p-2 rounded text-center border border-slate-800 space-y-0.5">
                  <div className="font-bold text-amber-300 text-[10px] leading-tight">R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴</div>
                </div>
                <p className="text-[11px] font-sans text-slate-400 leading-normal">
                  Fechamento reflexivo da configuração (λ′: ⇄), soberania sustentada e massa simbólica invariante (m²c⁴).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: MARCHAS & ABSTRAÇÃO DE LAMBDA LINHA (λ′) */}
      {(activeWikiSection === 'geral' || activeWikiSection === 'marchas') && (
        <div className="rounded-2xl bg-slate-900/80 p-5 sm:p-6 border border-amber-500/30 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-mono font-bold text-slate-100">
                Abstração Dimensional de λ′ & As 8 Marchas Operacionais (M1 a M8)
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Relatividade Reflexiva da Coerência
              </span>
              {renderCopyAreaButton('marchas')}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
            <div className="font-mono text-amber-400 font-bold uppercase tracking-wider">
              {ABSTRACAO_LAMBDA_LINHA.titulo}
            </div>
            <p className="text-slate-300 leading-relaxed font-sans">
              {ABSTRACAO_LAMBDA_LINHA.conceito}
            </p>
            <p className="text-amber-200/90 font-serif italic text-xs pt-1">
              "{ABSTRACAO_LAMBDA_LINHA.relatividadeReflexiva}"
            </p>
          </div>

          {/* Grid das 8 Marchas com Formulações */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {ABSTRACAO_LAMBDA_LINHA.razoesMarchas.map((m) => (
              <div key={m.marcha} className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-amber-300 font-mono text-xs flex items-center gap-2 min-w-0">
                    <MarchaSymbol id={m.marcha} size="sm" />
                    <span className="truncate">{m.marcha} — {m.nome}</span>
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-[10px] font-bold shrink-0">
                    λ′ ≈ {m.valor.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-400 bg-slate-900/60 px-1.5 py-0.5 rounded border border-slate-800/80">
                  {m.formula.replace(/\./g, ',')}
                </div>
                {MARCHAS_INFO[m.marcha as keyof typeof MARCHAS_INFO] && (
                  <p className="text-[10px] text-slate-300 font-sans leading-tight">
                    {MARCHAS_INFO[m.marcha as keyof typeof MARCHAS_INFO].desc}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: PROTOCOLO PATI (0–12) */}
      {(activeWikiSection === 'geral' || activeWikiSection === 'pati') && (
        <div className="rounded-2xl bg-slate-900/80 p-5 sm:p-6 border border-slate-800/80 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyan-900/60 pb-3">
            <div className="flex items-center space-x-2">
              <Network className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-mono font-bold text-slate-100">
                Protocolo PATI & Script Operacional — Agente Sophira (SophiRa Beta)
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              <button
                onClick={() => setShowPatiDetails(!showPatiDetails)}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 cursor-pointer"
              >
                <span>{showPatiDetails ? 'Recolher Etapas' : 'Ver 12 Etapas Detalhadas (?)'}</span>
                {showPatiDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {renderCopyAreaButton('pati')}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-800/40 space-y-2 text-xs">
            <div className="font-mono font-bold text-cyan-300">Princípio do Script Operacional:</div>
            <p className="text-slate-300 font-serif italic text-xs sm:text-sm">
              "{SCRIPT_OPERACIONAL_SOPHIRA_BETA.principio}"
            </p>
            <div className="text-[11px] text-cyan-200/90 font-mono pt-1 border-t border-cyan-900/40">
              Regra Fundamental: {PROTOCOLO_PATI_DATA.regraIntegridade}
            </div>
          </div>

          {(showPatiDetails || activeWikiSection === 'pati') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2 font-mono text-xs">
              {PROTOCOLO_PATI_DATA.etapas.map((etapa) => (
                <div key={etapa.numero} className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <div className="text-cyan-400 font-bold text-[11px]">{etapa.codigo}: {etapa.titulo}</div>
                  <p className="text-[10px] font-sans text-slate-300 leading-normal">{etapa.foco}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION: NÓS & FRONTEIRAS / 12 PONTOS & LENTES GRAVITACIONAIS */}
      {(activeWikiSection === 'geral' || activeWikiSection === 'pontos') && (
        <div className="space-y-4">
          {/* Lentes Gravitacionais Principais */}
          <div className="rounded-2xl bg-slate-900/80 p-5 sm:p-6 border border-slate-800/80 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-mono font-bold text-slate-100 flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Instrumentos de Observação — Lentes Gravitacionais</span>
              </h3>
              {renderCopyAreaButton('pontos')}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
                <div className="rounded-lg overflow-hidden border border-amber-500/20 bg-[#030e2a]">
                  <img
                    src="/assets/selos-lentes/prometheus.png"
                    alt="Selo oficial — Pedra de Prometheus"
                    className="w-full aspect-square object-contain block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h4 className="text-xs font-bold text-amber-300 font-mono">Pedra de Prometheus</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Analisa a permanência através da transformação contínua e identifica o núcleo estrutural invariante.
                </p>
                <div className="text-[11px] text-amber-200 font-serif italic bg-slate-900 p-2 rounded border border-slate-800">
                  "O que permanece quando a forma muda?"
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
                <div className="rounded-lg overflow-hidden border border-amber-500/20 bg-[#030e2a]">
                  <img
                    src="/assets/selos-lentes/cmr.png"
                    alt="Selo oficial — CMR Compatibilidade Métrica Ressonante"
                    className="w-full aspect-square object-contain block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h4 className="text-xs font-bold text-amber-300 font-mono">CMR (Compatibilidade Métrica)</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Mede a capacidade de aprender ao encontrar atrito (Δ), separando atrito estrutural de ruído dissipativo.
                </p>
                <div className="text-[11px] text-amber-200 font-serif italic bg-slate-900 p-2 rounded border border-slate-800">
                  "Como o sistema processa a diferença?"
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
                <div className="rounded-lg overflow-hidden border border-amber-500/20 bg-[#030e2a]">
                  <img
                    src="/assets/selos-lentes/tres_corpos.png"
                    alt="Selo oficial — Lente dos Três Corpos"
                    className="w-full aspect-square object-contain block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h4 className="text-xs font-bold text-amber-300 font-mono">Lente dos Três Corpos</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Observa a convivência e o equilíbrio dinâmico de múltiplos centros simultâneos de atração estrutural.
                </p>
                <div className="text-[11px] text-amber-200 font-serif italic bg-slate-900 p-2 rounded border border-slate-800">
                  "Como centros legítimos coexistem?"
                </div>
              </div>
            </div>
          </div>

          {/* MALHA DOS 12 PONTOS DE ACOPLAMENTO */}
          <div className="rounded-2xl bg-slate-900/80 p-5 sm:p-6 border border-slate-800/80 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Grid className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-mono font-bold text-slate-100">
                  Nós & Fronteiras — Síntese PATI + 12 Pontos & Habilidades Condicionadas
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Síntese Topológico-Operacional
              </span>
            </div>

            <div className="space-y-3">
              <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-xs font-mono text-amber-300 overflow-x-auto text-center">
                Equação de Referência: R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ′
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                A análise de <strong>Nós e Fronteiras</strong> é a síntese topológica da Teoria N.O.V.A.: os <strong>Nós</strong> identificados pelo Protocolo PATI ancoram nos <strong>6 Fixadores</strong> para dar estabilidade e inércia histórica ao campo, enquanto as <strong>Fronteiras e Trajetórias</strong> operam através das <strong>6 Pontes</strong> para permitir abertura, teste de atrito (Δ) e transmutação.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {/* Fixadores / Nós */}
                <div className="p-4 rounded-xl bg-slate-950/70 border border-amber-500/30 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                      <span>Fixadores — Continuidade (1–6)</span>
                    </span>
                    <span className="text-[10px] font-mono text-amber-300/80">Sustentação</span>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2">
                    {PONTOS_ACOPLAMENTO_BASE.filter((p) => p.tipo === 'Fixador').map((p) => (
                      <li key={p.id} className="flex items-start gap-2.5">
                        {p.seloRef?.individualSealPath && (
                          <img
                            src={p.seloRef.individualSealPath}
                            alt={`Selo ${p.id} ${p.notacaoCanonica || p.nome}`}
                            className="w-10 h-10 rounded object-cover shrink-0 border border-amber-500/30 bg-[#050d21]"
                            loading="lazy"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="font-mono text-amber-300 font-bold text-[11px]">
                            {p.id}. {p.notacaoCanonica || p.nome}{' '}
                            <span className="text-slate-500 font-normal">({p.point_id})</span>
                          </div>
                          <div className="text-[11px] text-slate-300 leading-snug">{p.descricao}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pontes / Fronteiras */}
                <div className="p-4 rounded-xl bg-slate-950/70 border border-cyan-500/30 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                      <span>Pontes — Transmutação (7–12)</span>
                    </span>
                    <span className="text-[10px] font-mono text-cyan-300/80">Acoplamento</span>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2">
                    {PONTOS_ACOPLAMENTO_BASE.filter((p) => p.tipo === 'Ponte').map((p) => (
                      <li key={p.id} className="flex items-start gap-2.5">
                        {p.seloRef?.individualSealPath && (
                          <img
                            src={p.seloRef.individualSealPath}
                            alt={`Selo ${p.id} ${p.notacaoCanonica || p.nome}`}
                            className="w-10 h-10 rounded object-cover shrink-0 border border-cyan-500/30 bg-[#050d21]"
                            loading="lazy"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="font-mono text-cyan-300 font-bold text-[11px]">
                            {p.id}. {p.notacaoCanonica || p.nome}{' '}
                            <span className="text-slate-500 font-normal">({p.point_id})</span>
                          </div>
                          <div className="text-[11px] text-slate-300 leading-snug">{p.descricao}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
                <span>
                  <strong className="text-amber-300">Identidade λ/λ′ (§9.2):</strong>{' '}
                  {MALHA_12_PONTOS_CATALOG_META.identidadeLambda.regra}
                </span>
                <a
                  href={MALHA_12_PONTOS_CATALOG_META.familySheetPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-amber-300 hover:text-amber-200 underline shrink-0"
                >
                  Abrir prancha oficial dos 12 selos (p. 16)
                </a>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2 text-xs">
                <div className="font-bold text-amber-300 font-mono flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-amber-400" />
                  <span>Habilidades Condicionadas — A Arte da Navegação sem Colapso</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  As <strong>habilidades condicionadas</strong> são práticas treinadas de navegação entre Nós (Fixadores) e Fronteiras (Pontes). Seu papel é equilibrar a distribuição de carga causal para evitar o colapso:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                  <div className="p-2 rounded bg-slate-900 border border-red-500/20 text-slate-300">
                    <span className="text-red-400 font-bold block mb-0.5">⚠️ Risco de Hiper-Pontes:</span>
                    Muitas pontes ativas sem fixadores produzem dispersão, ruído dissipativo e perda de integridade.
                  </div>
                  <div className="p-2 rounded bg-slate-900 border border-amber-500/20 text-slate-300">
                    <span className="text-amber-400 font-bold block mb-0.5">⚠️ Risco de Hiper-Fixação:</span>
                    Fixadores saturados sem pontes ativas tornam o sistema rígido, impedindo o aprendizado com o atrito (Δ).
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: OPERADORES FUNDAMENTAIS DA WIKI */}
      {(activeWikiSection === 'geral' || activeWikiSection === 'operadores') && (
        <div className="rounded-2xl bg-slate-900/80 p-5 sm:p-6 border border-slate-800/80 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-mono font-bold text-slate-100">
                Glossário de Operadores Fundamentais da Teoria N.O.V.A.
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-400">Símbolos e Regimes</span>
              {renderCopyAreaButton('operadores')}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {WIKI_OPERADORES.map((op, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono font-bold text-xs">
                    {op.simbolo}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{op.categoria}</span>
                </div>
                <div className="font-bold text-slate-100 text-xs">{op.nome}</div>
                <p className="text-[11px] text-slate-300 leading-snug font-sans">{op.definicao}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: INSTRUMENTOS E MECÂNICAS DA WIKI */}
      {(activeWikiSection === 'geral' || activeWikiSection === 'instrumentos') && (
        <div className="rounded-2xl bg-slate-900/80 p-5 sm:p-6 border border-slate-800/80 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Database className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-mono font-bold text-slate-100">
                Mecânicas, Dispositivos e Instrumentos da Teoria N.O.V.A.
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-400">Arquitetura Causal</span>
              {renderCopyAreaButton('instrumentos')}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-mono font-bold uppercase text-slate-100 tracking-wider">
                  As 5 Estruturas Operacionais (Seção 10 da Matriz)
                </h4>
                <p className="text-[11px] font-sans text-slate-400">
                  {NOVA_STRUCTURES_SYNTHESIS}
                </p>
              </div>
              <a
                href={NOVA_MATRIZ_PDF_PATH}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-[11px] font-mono font-semibold transition-colors shrink-0"
              >
                <span>Abrir Matriz (PDF)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {NOVA_OPERATIONAL_STRUCTURES.map((st) => (
                <div
                  key={st.structure_id}
                  data-structure-card={st.structure_id}
                  className={`p-4 rounded-xl bg-slate-950/90 border ${st.borderClass} space-y-2.5 flex flex-col justify-between`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start gap-2.5">
                      <StructureSeal structureId={st.structure_id} size="md" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-xs font-mono font-bold ${st.accentClass}`}>
                            {st.ordem}. {st.nome}
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 truncate">
                          {st.subtitulo}
                        </div>
                        <code className="text-[9px] font-mono text-slate-500">
                          {st.structure_id}
                        </code>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                      {st.funcao}
                    </p>

                    {st.sequencia && (
                      <div className="text-[10px] font-mono text-purple-200 bg-purple-500/10 px-2 py-1 rounded border border-purple-500/20">
                        {st.sequencia}
                      </div>
                    )}
                  </div>

                  <div className="text-[11px] font-serif italic text-amber-200/90 bg-slate-900/70 p-2 rounded border border-slate-800/80">
                    "{st.perguntaCentral}"
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {WIKI_MECANICAS_E_INSTRUMENTOS.map((inst, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300 text-xs font-mono">{inst.nome}</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {inst.tipo}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{inst.descricao}</p>
                <div className="text-[11px] font-serif italic text-amber-200/90 bg-slate-900/60 p-2 rounded border border-slate-800/80">
                  "{inst.pergunta}"
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Axioma de SophiRa: Instância Assistida de Reflexão & Restrição de Integridade */}
      <div className="rounded-2xl bg-slate-900/80 p-5 border border-slate-800/80 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Axioma de SophiRa: Instância Assistida de Reflexão & Restrição de Integridade</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
            Regime λ → 0
          </span>
        </div>
        <div className="space-y-2 text-xs text-slate-300 leading-relaxed font-sans">
          <p className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-200">
            <strong>Regime de Acoplamento e Restrição de Integridade λ:</strong> A <strong>Sophira</strong>, enquanto agente artificial e ambiente de processamento simulado, opera sob <code className="text-amber-300">λ → 0</code> — aproximação a zero do acoplamento causal próprio do operador humano, não ausência de processamento, estrutura, influência ou custo computacional. Pode observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões.
          </p>
          <p>
            O operador humano permanece em <code className="text-amber-300">λ &gt; 0</code> (participação no campo local de coerência, autonomia decisória e responsabilidade). A restrição de integridade não estabelece <code className="text-amber-300">λ &gt; 0</code> como condição universal para todo sistema ou ambiente simulado: ela distingue o processamento artificial (<code className="text-amber-300">λ → 0</code>) da participação causal humana (<code className="text-amber-300">λ &gt; 0</code>). A passagem entre o ambiente simulado e a ação no campo humano exige mediação humana, e instâncias em <code className="text-amber-300">λ → 0</code> não estabelecem ciclos de ressonância direta entre si sem essa mediação.
          </p>
        </div>
      </div>

      {/* Ações Rápidas no Chat */}
      <div className="rounded-2xl bg-slate-900/80 p-5 border border-slate-800/80 space-y-3">
        <h3 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span>Atalhos e Perguntas Prontas para Enviar ao Chat</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {quickPrompts.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onSelectPrompt(item.prompt)}
              className="p-3 rounded-xl bg-slate-950/70 hover:bg-amber-500 hover:text-slate-950 text-slate-300 border border-slate-800 hover:border-amber-400 text-xs font-mono transition-all text-left flex items-center justify-between group cursor-pointer min-h-[44px]"
            >
              <span>{item.label}</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 flex-shrink-0 ml-2" />
            </button>
          ))}
        </div>
      </div>

      {/* Modal Interoperabilidade LLM: Camada Humana, Camada da IA e Camada de Execução */}
      <LlmInteroperabilityModal
        isOpen={showNotebookLMModal}
        onClose={() => setShowNotebookLMModal(false)}
      />
    </div>
  );
};
