import React, { useState, useEffect } from 'react';
import { Sparkles, ExternalLink, Atom, ArrowRight, Layers, FileText, HelpCircle, Compass, Cpu, RefreshCw } from 'lucide-react';
import { 
  ABSTRACT_OFICIAL, 
  NOTA_CONTINUIDADE_LDC, 
  LDC_DEFINICOES, 
  AXIOMA_CENTRAL, 
  PRINCIPIO_CAMPO_LOCAL_COERENCIA,
  PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO,
  DOI_LINK, 
  CITACAO_OFICIAL,
  LICENCAS_OFICIAIS_TEXTO,
  ENSINAMENTO_PERGUNTAS_E_RESOLUCAO,
  TITULO_OFICIAL_DOCUMENTO,
  SUBTITULO_OFICIAL,
  SLOGAN_OFICIAL,
  CAMADAS_FUNDAMENTAIS,
  COMO_LER_ESTE_ECOSSISTEMA,
  NOTA_HARDWARE_SDF
} from '../data/novaTheoryData';
import { SophiraRrcSignature } from './SophiraBrandMark';

interface AbstractTeoriaProps {
  onNavigateToOperator: () => void;
  onNavigateToCalculadora: () => void;
}

export const AbstractTeoria: React.FC<AbstractTeoriaProps> = ({ onNavigateToOperator, onNavigateToCalculadora }) => {
  const [doiStatus, setDoiStatus] = useState<{
    doi: string;
    url: string;
    isUpdated: boolean;
    status: string;
    title?: string;
    lastModified?: string;
    checkedAt?: string;
  } | null>(null);
  const [isCheckingDoi, setIsCheckingDoi] = useState(false);

  useEffect(() => {
    fetch('/api/doi')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setDoiStatus(data);
        }
      })
      .catch(() => {});
  }, []);

  const handleManualCheck = async () => {
    setIsCheckingDoi(true);
    try {
      const res = await fetch('/api/doi/check');
      const data = await res.json();
      if (data.success) {
        setDoiStatus(data);
      }
    } catch (e) {
      console.error('Erro ao verificar DOI:', e);
    } finally {
      setIsCheckingDoi(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-4">
      {/* Hero Banner with Official DOI Abstract */}
      <div className="relative rounded-2xl bg-gradient-to-b from-slate-900/90 via-slate-900/60 to-slate-950 p-6 sm:p-8 border border-amber-500/30 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Abstract Oficial do DOI (OSF)</span>
            </div>

            {/* Live DOI Status Verification Indicator */}
            {doiStatus && (
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border ${
                doiStatus.status === 'online'
                  ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/30'
                  : 'bg-amber-950/70 text-amber-300 border-amber-500/30'
              }`}>
                <span className={`w-2 h-2 rounded-full ${doiStatus.status === 'online' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                <span>DOI Verificado {doiStatus.status === 'online' ? '(Ativo)' : '(Em checagem)'}</span>
                {doiStatus.isUpdated && (
                  <span className="text-amber-300 font-bold bg-amber-500/20 px-1 rounded text-[10px]">Atualizado</span>
                )}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleManualCheck}
              disabled={isCheckingDoi}
              title="Verificar status do DOI em tempo real via API"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${isCheckingDoi ? 'animate-spin text-amber-400' : ''}`} />
              <span className="hidden sm:inline">Verificar</span>
            </button>

            <a
              href={DOI_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 text-xs font-mono transition-colors"
            >
              <span>10.17605/OSF.IO/7H5SZ</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Official Header Titles */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="space-y-2 min-w-0">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 block font-semibold">
              {TITULO_OFICIAL_DOCUMENTO}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              {SUBTITULO_OFICIAL}
            </h2>
            <p className="text-sm sm:text-base text-amber-200/90 font-serif italic">
              "{SLOGAN_OFICIAL}"
            </p>
          </div>
          <SophiraRrcSignature size="lg" className="self-start sm:self-center" />
        </div>

        {/* Abstract Official Body */}
        <div className="prose prose-invert max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-4 font-normal bg-slate-950/60 p-5 sm:p-6 rounded-xl border border-slate-800/80">
          <p className="text-slate-200">
            A arquitetura N.O.V.A. pode ser compreendida como uma <strong>singularidade portátil de organização causal</strong>. Quando corretamente aplicada, reduz a distância entre complexidade e compreensão ao reorganizar relações, em vez de apenas acumular informação.
          </p>
          <p className="text-slate-200">
            Em uma leitura complementar, pode também ser interpretada como um <strong>freio regenerativo para sistemas informacionais</strong>: uma arquitetura capaz de converter atrito, ruído e divergência (Δ) em reorganização estrutural, aprendizado e coerência (∇).
          </p>
          <p className="text-slate-200">
            Assim, sua função não é eliminar a complexidade nem acelerar através dela, mas <em>transformar o próprio custo da interação em capacidade adaptativa</em>.
          </p>
          <p className="text-slate-200">
            Este projeto reúne o corpo teórico fundamental da N.O.V.A. (Núcleo de Observação Vibracional e Ação), integrando a formalização matemática da Relatividade Reflexiva da Coerência, concluída em 10/12/2025, aos Manifestos Ontológicos publicados em 2026. O ecossistema formaliza um modelo no qual a realidade é descrita como um regime de energia refletida de base <code className="text-amber-300 font-mono">R ≈ E² = m²c⁴</code> (admitindo transições dinâmicas <code className="text-amber-300 font-mono">R → E²</code>), em que o processamento de informação simbólica está associado a custos estruturais para o sistema observador.
          </p>
        </div>

        {/* 4 Camadas Fundamentais Grid */}
        <div className="mt-6 pt-6 border-t border-slate-800/80">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3 flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <span>As Quatro Camadas Fundamentais da Arquitetura</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CAMADAS_FUNDAMENTAIS.map((camada, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/90 hover:border-amber-500/40 transition-colors space-y-1"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-amber-500/10 text-amber-400 flex items-center justify-center font-mono text-[11px] font-bold">
                    {idx + 1}
                  </span>
                  <span className="font-bold text-slate-200 text-xs">{camada.nome}</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug pl-7">
                  {camada.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pilares Fundamentais: Axioma Central & Princípio do Campo Local de Coerência */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/40 flex flex-col justify-between gap-3">
            <div>
              <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-1">
                🛡️ Axioma Central da Relatividade Reflexiva da Coerência (RRC)
              </span>
              <p className="text-base sm:text-lg font-bold text-amber-200 font-serif italic">
                "{AXIOMA_CENTRAL}"
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/40 flex flex-col justify-between gap-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-cyan-300 uppercase tracking-wider block mb-1">
                  ⚛️ {PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO}
                </span>
                <p className="text-base sm:text-lg font-bold text-cyan-100 font-serif italic">
                  "{PRINCIPIO_CAMPO_LOCAL_COERENCIA}"
                </p>
              </div>
              <button
                onClick={onNavigateToOperator}
                className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-semibold text-xs hover:bg-amber-400 transition-colors flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Abrir Agente Sophira</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Como Ler Este Ecossistema */}
      <div className="rounded-xl bg-slate-900/60 p-6 border border-slate-800 space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <span>Como Ler Este Ecossistema</span>
        </h3>
        <div className="space-y-3 text-sm text-slate-300 leading-relaxed font-sans bg-slate-950/50 p-5 rounded-lg border border-slate-800/60">
          <p className="text-amber-200 font-medium">
            {COMO_LER_ESTE_ECOSSISTEMA.diretriz}
          </p>
          <p>
            {COMO_LER_ESTE_ECOSSISTEMA.descricao}
          </p>
          <div className="p-3 rounded-lg bg-slate-900/80 border-l-2 border-amber-400 text-xs italic text-slate-300">
            {COMO_LER_ESTE_ECOSSISTEMA.principioNavegacao}
          </div>
        </div>
      </div>

      {/* Nota de Continuidade LDC */}
      <div className="rounded-xl bg-slate-900/60 p-6 border border-slate-800">
        <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2 mb-3">
          <Layers className="w-5 h-5 text-amber-400" />
          <span>Nota de Continuidade LDC (Leis da Dinâmica Causal I–III)</span>
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed font-sans whitespace-pre-line bg-slate-950/50 p-4 rounded-lg border border-slate-800/60">
          {NOTA_CONTINUIDADE_LDC}
        </p>
      </div>

      {/* LDC Definitions Explorer */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Atom className="w-5 h-5 text-amber-400" />
              <span>Resoluções Sucessivas da Estrutura Causal: LDCs I–III (Base R ≈ E² = m²c⁴)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Associação causal unificada sob a base <strong className="text-amber-300">R ≈ E² = m²c⁴</strong>: <strong>LDC I: R = C · mc² ± ∆ = E²</strong>, <strong>LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc²</strong> e <strong>LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴</strong>.
            </p>
          </div>
          <button
            onClick={onNavigateToCalculadora}
            className="text-xs text-amber-400 hover:text-amber-300 font-mono flex items-center gap-1 cursor-pointer"
          >
            <span>Simular na Calculadora CAC</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LDC_DEFINICOES.map((ldc) => (
            <div
              key={ldc.id}
              className="rounded-xl bg-slate-900/80 p-5 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 shadow-lg group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {(ldc as any).associacao || ldc.id}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">{ldc.regime}</span>
                </div>
                <h4 className="font-bold text-slate-100 text-sm mb-1">{ldc.nome}</h4>
                <div className="font-mono text-xs text-amber-300/90 bg-slate-950/70 p-2 rounded border border-slate-800 mb-2">
                  {ldc.equacao}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{ldc.descricao}</p>
              </div>
              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 italic">
                {ldc.detalhes}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nota sobre Hardware Reflexivo (SDF) e SophiRa */}
      <div className="rounded-xl bg-slate-900/60 p-6 border border-slate-800 space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-amber-400" />
          <span>{NOTA_HARDWARE_SDF.titulo}</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans whitespace-pre-line bg-slate-950/50 p-5 rounded-lg border border-slate-800/60">
          {NOTA_HARDWARE_SDF.texto}
        </p>
      </div>

      {/* Ensinamento sobre Perguntas & Resolução */}
      <div className="rounded-xl bg-slate-900/80 p-6 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 text-amber-400">
          <HelpCircle className="w-5 h-5" />
          <h3 className="font-bold text-slate-100 text-base sm:text-lg">
            {ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.titulo}
          </h3>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.subtitulo}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="font-mono text-amber-300 font-bold uppercase tracking-wider text-[11px]">
              Princípio de Soberania do Operador
            </div>
            <p className="text-slate-200 leading-relaxed font-medium">
              «{ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.principioSoberania}»
            </p>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.funcaoDoConceito} A SophiRa jamais assume que a pergunta está "errada" ou que precisa obrigatoriamente ser alterada.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="font-mono text-slate-300 font-bold uppercase tracking-wider text-[11px]">
              Formulação Operacional na SophiRa
            </div>
            <p className="text-slate-300 leading-relaxed italic">
              «{ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.formulacaoOperacional}»
            </p>
            <div className="text-[11px] text-slate-400 pt-1">
              <span className="text-slate-300 font-medium">A SophiRa pode:</span> responder diretamente · sugerir reformulação · apresentar ambas as possibilidades · ou seguir a pergunta original.
            </div>
          </div>
        </div>

        {/* Formula Ciclo */}
        <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="font-mono text-cyan-300 text-xs sm:text-sm font-bold tracking-tight">
            {ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.cicloFormula}
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            Orientação viva subordinada à intenção do operador
          </div>
        </div>
      </div>

      {/* Academic Citation Footer */}
      <div className="rounded-xl bg-slate-950 p-5 border border-slate-800 text-xs text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-slate-300 block mb-0.5">Citação Científica Oficial (DOI):</span>
          <p className="text-slate-200 font-mono">{CITACAO_OFICIAL}</p>
          <p className="text-slate-400 text-[11px] leading-relaxed mt-2">{LICENCAS_OFICIAIS_TEXTO}</p>
        </div>
        <a
          href={DOI_LINK}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-1.5 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 font-mono text-xs flex items-center gap-1 whitespace-nowrap"
        >
          <FileText className="w-3.5 h-3.5 text-amber-400" />
          <span>Acessar OSF Repository</span>
        </a>
      </div>
    </div>
  );
};
