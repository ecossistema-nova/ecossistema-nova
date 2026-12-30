import React, { useState } from 'react';
import {
  Wand2,
  Mail,
  ExternalLink,
  Instagram,
  Sparkles,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  CreditCard,
  MessageSquare,
  ArrowRight,
  Compass,
  CheckCircle2,
  Clock,
  Layers,
  Info,
  X,
  Copy,
  Check,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { MarchaType } from '../types';
import { MarchaSymbol } from './MarchaSymbol';
import {
  LOJA_FACI_INFINITEPAY_LINK,
  FACI_RAPIDO_LINK,
  FACI_1_MARCHA_LINK,
  FACI_2_MARCHAS_LINK,
  FACI_3_MARCHAS_LINK,
  OFICINA_LENTES_LINK,
  ASSESSORIA_PERSONALIZADA_LINK,
  KIT_NAVEGACAO_NOVA_LINK,
  KIT_APLICACAO_NOVA_LINK,
  VITRINE_PRODUTOS,
  VitrineProduto,
  CHAMADA_GERAL_SERVICOS_OFICIAL,
  MACRO_DISTINCAO_SERVICOS
} from '../data/novaTheoryData';

interface FACIViewProps {
  onSendToChat?: (prompt: string) => void;
  onNavigateToHome?: () => void;
  onNavigateToTab?: (tab: 'chat' | 'capabilities' | 'analysis' | 'form' | 'faci' | 'retorno') => void;
  initialCodigo?: string;
}

// Explicação simplificada e prática das 8 Marchas para o participante
const MARCHAS_SIMPLIFICADAS: Record<MarchaType, {
  nome: string;
  pergunta: string;
  resumo: string;
  quandoUsar: string;
  beneficio: string;
  icone: string;
}> = {
  M1: {
    nome: 'Blindagem',
    pergunta: 'O que precisa ser protegido?',
    resumo: 'Proteger o essencial e evitar desgastes desnecessários.',
    quandoUsar: 'Quando o projeto está exposto a riscos ou precisa preservar sua essência.',
    beneficio: 'Preserva a integridade e evita desperdício de energia.',
    icone: '🛡️'
  },
  M2: {
    nome: 'Sustentação',
    pergunta: 'O que precisa continuar?',
    resumo: 'Garantir o que já funciona sem intervenções precipitadas.',
    quandoUsar: 'Quando a base é boa e precisa de estabilidade para crescer com segurança.',
    beneficio: 'Garante continuidade sem criar novos problemas.',
    icone: '🏛️'
  },
  M3: {
    nome: 'Régua',
    pergunta: 'O que precisa ser comparado?',
    resumo: 'Tornar diferenças visíveis e estabelecer critérios claros.',
    quandoUsar: 'Quando há dúvidas entre caminhos ou necessidade de calibrar decisões.',
    beneficio: 'Clareza analítica antes de gastar recursos.',
    icone: '📏'
  },
  M4: {
    nome: 'Estrutura',
    pergunta: 'O que precisa ser organizado?',
    resumo: 'Organizar a bagunça e dar forma sólida ao projeto.',
    quandoUsar: 'Quando as ideias estão soltas e precisam virar um sistema coeso.',
    beneficio: 'Arquitetura funcional e relações bem definidas.',
    icone: '🏗️'
  },
  M5: {
    nome: 'Intervenção',
    pergunta: 'Onde vale mexer para transformar?',
    resumo: 'Descobrir o ponto exato de alavancagem com o maior impacto.',
    quandoUsar: 'Quando o projeto está travado e precisa de ação no lugar certo.',
    beneficio: 'Reorganização rápida com mínimo esforço disperso.',
    icone: '⚡'
  },
  M6: {
    nome: 'Fluxo',
    pergunta: 'Para onde isso pode ir?',
    resumo: 'Destravar caminhos e acompanhar novas possibilidades.',
    quandoUsar: 'Quando o cenário está rígido e precisa de expansão ou novos rumos.',
    beneficio: 'Movimento natural e abertura de horizontes.',
    icone: '🌊'
  },
  M7: {
    nome: 'Compressão',
    pergunta: 'O que pode sair sem perder o essencial?',
    resumo: 'Enxugar excessos, retirar ruídos e focar no que realmente importa.',
    quandoUsar: 'Quando há informação demais ou o projeto está sobrecarregado.',
    beneficio: 'Máxima densidade, clareza e síntese.',
    icone: '💎'
  },
  M8: {
    nome: 'Vácuo',
    pergunta: 'O que permanece quando o ruído desaparece?',
    resumo: 'Suspender interferências e observar o núcleo nu da questão.',
    quandoUsar: 'Quando é preciso zerar preconcepções para enxergar a raiz com profundidade.',
    beneficio: 'Visão fundamental e renovação radical de perspectiva.',
    icone: '🌌'
  }
};

export const FACIView: React.FC<FACIViewProps> = ({ onSendToChat, onNavigateToHome }) => {
  const [showMarchasGuide, setShowMarchasGuide] = useState(true);
  const [selectedProductModal, setSelectedProductModal] = useState<VitrineProduto | null>(null);
  const [copiedText, setCopiedText] = useState(false);
  const [showChamadaCard, setShowChamadaCard] = useState(false);
  const [copiedChamada, setCopiedChamada] = useState(false);
  const [macroFilter, setMacroFilter] = useState<'todos' | 'fase' | 'faci'>('todos');

  // Estado do Modal de Checkout Pré-Pagamento (apenas serviços InfinitePay)
  const [checkoutModalProduct, setCheckoutModalProduct] = useState<VitrineProduto | null>(null);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [isCreatingCheckout, setIsCreatingCheckout] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [generatedCheckoutUrl, setGeneratedCheckoutUrl] = useState<string | null>(null);

  const openInfinitePayCheckoutModal = (produto: VitrineProduto) => {
    setSelectedProductModal(null);
    setCheckoutModalProduct(produto);
    setCheckoutError(null);
    setGeneratedCheckoutUrl(null);
  };

  const closeInfinitePayCheckoutModal = () => {
    if (isCreatingCheckout) return;
    setCheckoutModalProduct(null);
    setCheckoutError(null);
    setGeneratedCheckoutUrl(null);
  };

  const handleStartInfinitePayCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutModalProduct) return;

    const trimmedName = buyerName.trim();
    const trimmedEmail = buyerEmail.trim();
    if (trimmedName.length < 2) {
      setCheckoutError('Informe seu nome completo para continuar.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setCheckoutError('Informe um endereço de e-mail válido para receber a confirmação pós-pagamento.');
      return;
    }

    setIsCreatingCheckout(true);
    setCheckoutError(null);
    try {
      const res = await fetch('/api/faci/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          modalidade: checkoutModalProduct.id,
          clienteNome: trimmedName,
          clienteEmail: trimmedEmail
        })
      });
      const data = await res.json();
      if (!res.ok || !data?.checkoutUrl) {
        setCheckoutError(
          data?.error || 'Não foi possível gerar o link de pagamento no momento. Tente novamente ou entre em contato pelos canais oficiais.'
        );
        return;
      }
      setGeneratedCheckoutUrl(String(data.checkoutUrl));
    } catch {
      setCheckoutError('Erro de conexão ao iniciar o pagamento. Verifique sua internet ou utilize os canais oficiais.');
    } finally {
      setIsCreatingCheckout(false);
    }
  };

  const handleCopyChamada = () => {
    navigator.clipboard.writeText(CHAMADA_GERAL_SERVICOS_OFICIAL.textoCompleto);
    setCopiedChamada(true);
    setTimeout(() => setCopiedChamada(false), 2500);
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  const kitNova = VITRINE_PRODUTOS.find(p => p.id === 'kit_navegacao_nova') || VITRINE_PRODUTOS[0];
  const kitAplicacao = VITRINE_PRODUTOS.find(p => p.id === 'kit_aplicacao_nova');
  const agenciamento = VITRINE_PRODUTOS.find(p => p.id === 'assessoria_personalizada');
  const faciProdutos = VITRINE_PRODUTOS.filter(p => ['rapido', '1_marcha', '2_marchas', '3_marchas'].includes(p.id));
  const oficinaLentes = VITRINE_PRODUTOS.find(p => p.id === 'oficina_lentes');
  const faseProdutos = VITRINE_PRODUTOS.filter(p => p.macroGrupo === 'fase');

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-2 font-sans w-full text-slate-100 animate-in fade-in duration-200">
      {/* Top Banner Oficial — Identidade da Vitrine */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-4 sm:p-8 border border-amber-500/30 shadow-xl relative overflow-hidden space-y-4 sm:space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-mono font-black text-2xl shadow-lg shadow-amber-500/20 shrink-0">
              F
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold font-mono text-slate-100 tracking-tight flex items-center gap-2">
                  <span>Contratar serviços</span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 text-sm font-black">$</span>
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-mono font-bold">
                  Catálogo Oficial
                </span>
              </div>
              <p className="text-xs sm:text-sm text-amber-400 font-mono font-medium mt-0.5">
                Você traz a matéria. A intervenção começa daí.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={KIT_NAVEGACAO_NOVA_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5 cursor-pointer min-h-[40px]"
            >
              <Sparkles className="w-4 h-4 text-blue-200" />
              <span>Kit Navegação (Kiwify)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={KIT_APLICACAO_NOVA_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold text-xs shadow-md shadow-cyan-600/20 transition-all flex items-center gap-1.5 cursor-pointer min-h-[40px]"
            >
              <Sparkles className="w-4 h-4 text-cyan-200" />
              <span>Kit Aplicação (Kiwify)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={LOJA_FACI_INFINITEPAY_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs shadow-md shadow-amber-500/20 transition-all flex items-center gap-1.5 cursor-pointer min-h-[40px]"
            >
              <CreditCard className="w-4 h-4" />
              <span>Loja InfinitePay</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {onNavigateToHome && (
              <button
                type="button"
                onClick={onNavigateToHome}
                className="px-3.5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-slate-100 border border-slate-800 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer min-h-[40px]"
                title="Voltar ao Chat da SophiRa"
              >
                <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                <span>Chat SophiRa</span>
              </button>
            )}
          </div>
        </div>

        {/* Explicação Única Consolidada: Curta e essencial por padrão (recolhida), com expansão completa sob demanda */}
        <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0"></span>
                <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                  Como funciona a intervenção
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Você traz a matéria (ideia, projeto, texto, decisão ou problema) e a operação trabalha sobre ela. A SophiRa cuida do esclarecimento teórico gratuito; as contratações executam a intervenção estruturada com protocolo formal e devolutiva oficial padronizada.
              </p>
              
              {/* Resumo de aquisição e contato */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1 text-slate-300">
                  <span className="text-amber-400 font-bold">•</span> Escolha o serviço ou produto na vitrine
                </span>
                <span className="text-slate-600">·</span>
                <span className="flex items-center gap-1 text-slate-300">
                  <span className="text-amber-400 font-bold">•</span> Contratação e pós-pagamento via canais de contato oficiais
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
              <button
                type="button"
                onClick={handleCopyChamada}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-800 text-[11px] font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Copiar texto oficial da Chamada"
              >
                {copiedChamada ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                <span>{copiedChamada ? 'Copiado' : 'Copiar Chamada'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowChamadaCard(!showChamadaCard)}
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-400 hover:text-amber-300 border border-amber-500/30 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{showChamadaCard ? 'Recolher detalhes' : 'Ver detalhes completos'}</span>
                {showChamadaCard ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Detalhes completos visíveis apenas se expandido */}
          {showChamadaCard && (
            <div className="pt-3 border-t border-slate-800 space-y-4 text-xs font-sans text-slate-300 leading-relaxed animate-in fade-in duration-150">
              <div className="p-3 rounded-lg bg-slate-900/90 border border-amber-500/20 space-y-1.5">
                <div className="font-mono font-bold text-amber-300 text-xs">
                  {CHAMADA_GERAL_SERVICOS_OFICIAL.titulo}
                </div>
                <p className="text-slate-300">
                  {CHAMADA_GERAL_SERVICOS_OFICIAL.introducao}
                </p>
                <p className="text-slate-400 text-[11px]">
                  {CHAMADA_GERAL_SERVICOS_OFICIAL.premissa}
                </p>
              </div>

              {/* Aquisição e Canais de Contato */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <div className="text-amber-400 font-bold font-mono text-[11px] flex items-center gap-1">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-[10px]">1</span>
                    <span>ADQUIRIR SERVIÇO OU PRODUTO</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    Selecione o produto ou serviço desejado na vitrine abaixo via Kiwify ou InfinitePay, ou entre em contato diretamente pelos canais oficiais.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <div className="text-amber-400 font-bold font-mono text-[11px] flex items-center gap-1">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-[10px]">2</span>
                    <span>CANAIS DE CONTATO (PÓS-PAGAMENTO E ATENDIMENTO)</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    Para atendimento após o pagamento ou para adquirir diretamente: Instagram (@eu.wolvo / @teorianova) ou e-mail (treorianova@gmail.com).
                  </p>
                </div>
              </div>

              {/* O que pode trazer */}
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 space-y-1.5">
                <div className="font-mono font-bold text-slate-200 text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>O QUE VOCÊ PODE TRAZER:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-300">
                  {CHAMADA_GERAL_SERVICOS_OFICIAL.oQueTrazer.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 border-t border-slate-800/80 text-[11px]">
                <span className="text-amber-300 font-mono italic">
                  "{CHAMADA_GERAL_SERVICOS_OFICIAL.lema}"
                </span>
                <span className="text-slate-400">
                  Preservação de autoria e confidencialidade estrita garantidas.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Contratar serviços — Ofertas do Ecossistema N.O.V.A. */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Contratar serviços — Catálogo Oficial</span>
          </div>
          <span className="text-xs font-mono text-amber-400/90">
            Pagamentos Seguros via Kiwify & InfinitePay • Pix / Cartão
          </span>
        </div>

        {/* Barra de Filtro e Distinção dos Macro-Grupos */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-400 font-bold uppercase tracking-wider">Distinção de Ofertas:</span>
              <span className="text-slate-300">2 Grupos Estruturais</span>
            </div>

            {/* Abas de Filtro */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
              <button
                type="button"
                onClick={() => setMacroFilter('todos')}
                className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
                  macroFilter === 'todos'
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-slate-100'
                }`}
              >
                <span>Todas as Ofertas</span>
                <span className={`px-1.5 py-0.2 rounded text-[10px] ${
                  macroFilter === 'todos' ? 'bg-slate-950/30 text-slate-950 font-black' : 'bg-slate-800 text-slate-400'
                }`}>8</span>
              </button>

              <button
                type="button"
                onClick={() => setMacroFilter('fase')}
                className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
                  macroFilter === 'fase'
                    ? 'bg-blue-600 text-white border-blue-400 font-bold shadow-md shadow-blue-600/30'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-blue-500/40 hover:text-blue-300'
                }`}
              >
                <span>F.A.S.E.</span>
                <span className={`px-1.5 py-0.2 rounded text-[10px] ${
                  macroFilter === 'fase' ? 'bg-blue-900/70 text-white font-black' : 'bg-slate-800 text-slate-400'
                }`}>4</span>
              </button>

              <button
                type="button"
                onClick={() => setMacroFilter('faci')}
                className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
                  macroFilter === 'faci'
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/40 hover:text-amber-300'
                }`}
              >
                <span>Faça algo com isso (F.A.C.I.)</span>
                <span className={`px-1.5 py-0.2 rounded text-[10px] ${
                  macroFilter === 'faci' ? 'bg-slate-950/30 text-slate-950 font-black' : 'bg-slate-800 text-slate-400'
                }`}>4</span>
              </button>
            </div>
          </div>

          <p className="text-[11px] font-sans text-slate-400 leading-relaxed border-t border-slate-800/80 pt-2">
            <strong className="text-blue-300 font-mono">F.A.S.E.</strong> reúne os Kits (Navegação e Aplicação na Kiwify), o Agenciamento (Sessão de Clareza e Decisão) e a Oficina de Lentes Informacionais.
            Já o grupo <strong className="text-amber-300 font-mono">"Faça algo com isso" (F.A.C.I.)</strong> contempla as operações sob medida diretamente aplicadas sobre a matéria enviada pelo operador.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* MACRO GRUPO 1: F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural */}
        {/* ========================================================================= */}
        {(macroFilter === 'todos' || macroFilter === 'fase') && (
          <div className="rounded-3xl border border-blue-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/20 p-5 sm:p-7 shadow-2xl space-y-5">
            {/* Cabeçalho do Grupo F.A.S.E. */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-blue-500/30 pb-4">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white font-mono font-black text-sm flex items-center justify-center shadow-lg shadow-blue-600/30 shrink-0">
                  F.A.S.E.
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base sm:text-lg font-mono font-bold text-slate-100">
                      {MACRO_DISTINCAO_SERVICOS.fase.nome}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 text-[10px] font-mono font-bold uppercase tracking-wide">
                      {MACRO_DISTINCAO_SERVICOS.fase.rotuloBadge} · 4 ITENS
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans mt-0.5">
                    {MACRO_DISTINCAO_SERVICOS.fase.descricao}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono text-blue-300/90 bg-blue-950/80 px-3 py-1.5 rounded-xl border border-blue-500/30 shrink-0 self-start sm:self-auto">
                Kiwify & InfinitePay
              </span>
            </div>

            {/* Cards dos 4 produtos do grupo F.A.S.E. */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
              {/* 1. Kit de Navegação N.O.V.A. */}
              {kitNova && (
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-blue-500/50 hover:border-blue-400 transition-all flex flex-col justify-between space-y-3.5 shadow-lg shadow-black/40 ring-1 ring-blue-500/20">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between border-b border-slate-800 pb-2.5 gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-slate-100 text-xs sm:text-sm tracking-tight">{kitNova.nome}</span>
                        </div>
                        <span className="text-[10px] font-bold block mt-0.5 text-blue-300">
                          {kitNova.subtitulo}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-base sm:text-lg font-bold text-blue-300">
                          R$ {kitNova.valorFormatado || kitNova.valor}
                        </span>
                        <span className="block text-[9px] text-slate-400">{kitNova.prazo}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border text-blue-300 bg-blue-500/10 border-blue-500/30">
                        {kitNova.badge}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                        GRUPO F.A.S.E.
                      </span>
                    </div>

                    <p className="text-xs font-sans text-slate-300 leading-relaxed min-h-[44px]">
                      {kitNova.resumo}
                    </p>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-[11px] font-sans text-slate-300 space-y-1">
                      <div className="font-mono font-bold text-slate-200 text-[10px]">O que acontece:</div>
                      <ul className="space-y-0.5 text-slate-400 text-[10px]">
                        {kitNova.oQueAcontece.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProductModal(kitNova)}
                      className="w-full py-1.5 px-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-blue-300 hover:text-blue-200 border border-blue-500/30 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5 text-blue-400" />
                      <span>Ver Ficha do Produto</span>
                    </button>

                    <a
                      href={kitNova.link}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 px-3 rounded-xl font-bold text-xs text-center cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-md bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white shadow-blue-600/20"
                    >
                      <span>Comprar na Kiwify (R$ {kitNova.valorFormatado || kitNova.valor})</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* 2. Kit de Aplicação N.O.V.A. */}
              {kitAplicacao && (
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-cyan-500/50 hover:border-cyan-400 transition-all flex flex-col justify-between space-y-3.5 shadow-lg shadow-black/40 ring-1 ring-cyan-500/20">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between border-b border-slate-800 pb-2.5 gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-slate-100 text-xs sm:text-sm tracking-tight">{kitAplicacao.nome}</span>
                        </div>
                        <span className="text-[10px] font-bold block mt-0.5 text-cyan-300">
                          {kitAplicacao.subtitulo}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-base sm:text-lg font-bold text-cyan-300">
                          R$ {kitAplicacao.valorFormatado || kitAplicacao.valor}
                        </span>
                        <span className="block text-[9px] text-slate-400">{kitAplicacao.prazo}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border text-cyan-300 bg-cyan-500/10 border-cyan-500/30">
                        {kitAplicacao.badge}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                        GRUPO F.A.S.E.
                      </span>
                    </div>

                    <p className="text-xs font-sans text-slate-300 leading-relaxed min-h-[44px]">
                      {kitAplicacao.resumo}
                    </p>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-[11px] font-sans text-slate-300 space-y-1">
                      <div className="font-mono font-bold text-slate-200 text-[10px]">O que acontece:</div>
                      <ul className="space-y-0.5 text-slate-400 text-[10px]">
                        {kitAplicacao.oQueAcontece.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProductModal(kitAplicacao)}
                      className="w-full py-1.5 px-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-cyan-300 hover:text-cyan-200 border border-cyan-500/30 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Ver Ficha do Produto</span>
                    </button>

                    <a
                      href={kitAplicacao.link}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 px-3 rounded-xl font-bold text-xs text-center cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-md bg-cyan-600 hover:bg-cyan-500 active:scale-[0.98] text-white shadow-cyan-600/20"
                    >
                      <span>Comprar na Kiwify (R$ {kitAplicacao.valorFormatado || kitAplicacao.valor})</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* 2. Agenciamento — Sessão de Clareza e Decisão */}
              {agenciamento && (
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-amber-500/40 hover:border-amber-400 transition-all flex flex-col justify-between space-y-3.5 shadow-lg shadow-black/40 ring-1 ring-amber-500/20">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between border-b border-slate-800 pb-2.5 gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-slate-100 text-xs sm:text-sm tracking-tight">{agenciamento.nome}</span>
                        </div>
                        <span className="text-[10px] font-bold block mt-0.5 text-amber-400">
                          {agenciamento.subtitulo}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-base sm:text-lg font-bold text-amber-400">
                          R$ {agenciamento.valorFormatado || agenciamento.valor}
                        </span>
                        <span className="block text-[9px] text-slate-400">{agenciamento.prazo}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border text-amber-300 bg-amber-500/10 border-amber-500/20">
                        {agenciamento.badge}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                        GRUPO F.A.S.E.
                      </span>
                    </div>

                    <p className="text-xs font-sans text-slate-300 leading-relaxed min-h-[44px]">
                      {agenciamento.resumo}
                    </p>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-[11px] font-sans text-slate-300 space-y-1">
                      <div className="font-mono font-bold text-slate-200 text-[10px]">O que acontece:</div>
                      <ul className="space-y-0.5 text-slate-400 text-[10px]">
                        {agenciamento.oQueAcontece.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProductModal(agenciamento)}
                      className="w-full py-1.5 px-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300/90 hover:text-amber-200 border border-amber-500/30 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5 text-amber-400" />
                      <span>Ver Detalhes do Serviço</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openInfinitePayCheckoutModal(agenciamento)}
                      className="w-full py-2.5 px-3 rounded-xl font-bold text-xs text-center cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-md bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 shadow-amber-500/10"
                    >
                      <span>Contratar no InfinitePay (R$ {agenciamento.valorFormatado || agenciamento.valor})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* 3. Oficina de Lentes Gravitacionais e Informacionais */}
              {oficinaLentes && (
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-amber-500/60 hover:border-amber-400 transition-all flex flex-col justify-between space-y-3.5 shadow-lg shadow-black/40 ring-1 ring-amber-500/30">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between border-b border-slate-800 pb-2.5 gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-slate-100 text-xs sm:text-sm tracking-tight">{oficinaLentes.nome}</span>
                        </div>
                        <span className="text-[10px] font-bold block mt-0.5 text-amber-400">
                          {oficinaLentes.subtitulo}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[9px] text-slate-400 font-sans block">A partir de</span>
                        <span className="text-base sm:text-lg font-bold text-amber-400">
                          R$ {oficinaLentes.valorFormatado || oficinaLentes.valor}
                        </span>
                        <span className="block text-[9px] text-slate-400">{oficinaLentes.prazo}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border text-amber-300 bg-amber-500/10 border-amber-500/20">
                        {oficinaLentes.badge}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                        GRUPO F.A.S.E.
                      </span>
                    </div>

                    <p className="text-xs font-sans text-slate-300 leading-relaxed min-h-[44px]">
                      {oficinaLentes.resumo}
                    </p>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-[11px] font-sans text-slate-300 space-y-1">
                      <div className="font-mono font-bold text-slate-200 text-[10px]">O que acontece:</div>
                      <ul className="space-y-0.5 text-slate-400 text-[10px]">
                        {oficinaLentes.oQueAcontece.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProductModal(oficinaLentes)}
                      className="w-full py-1.5 px-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300/90 hover:text-amber-200 border border-amber-500/30 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5 text-amber-400" />
                      <span>Ver Detalhes do Serviço</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openInfinitePayCheckoutModal(oficinaLentes)}
                      className="w-full py-2.5 px-3 rounded-xl font-bold text-xs text-center cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-md bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 shadow-amber-500/10"
                    >
                      <span>Contratar (a partir de R$ {oficinaLentes.valorFormatado || oficinaLentes.valor})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Aviso de Entrega dos Documentos Digitais (Kits de Navegação e Aplicação) */}
            <div className="rounded-2xl bg-slate-950/90 border border-blue-500/30 p-4 sm:p-5 space-y-2.5 text-xs font-sans text-slate-300 leading-relaxed">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <h4 className="font-mono font-bold text-blue-300 text-xs sm:text-sm tracking-wide uppercase">
                  ENTREGA DOS DOCUMENTOS DIGITAIS
                </h4>
              </div>
              <p>
                Após a confirmação do pagamento pela <strong className="text-slate-100">Kiwify</strong>, o acesso aos documentos será disponibilizado automaticamente pela área de membros da plataforma.
              </p>
              <p>
                Caso não consiga acessar ou localizar o material, entre em contato pelo e-mail{' '}
                <a
                  href="mailto:treorianova@gmail.com"
                  className="font-mono text-blue-300 hover:text-blue-200 underline underline-offset-2"
                >
                  treorianova@gmail.com
                </a>
                , informando o comprovante de pagamento e solicitando o envio dos livros.
              </p>
              <p>
                <strong className="text-slate-100">Compras realizadas diretamente pela InfinitePay:</strong> o envio dos documentos será realizado manualmente após a confirmação do pagamento. Para solicitar o recebimento, entre em contato pelo mesmo e-mail, anexando o comprovante da compra.
              </p>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* MACRO GRUPO 2: Faça algo com isso (F.A.C.I.)                             */}
        {/* ========================================================================= */}
        {(macroFilter === 'todos' || macroFilter === 'faci') && (
          <div className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5 sm:p-7 shadow-2xl space-y-5">
            {/* Cabeçalho do Grupo Faça algo com isso */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 font-mono font-black text-sm flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
                  F.A.C.I.
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base sm:text-lg font-mono font-bold text-slate-100">
                      {MACRO_DISTINCAO_SERVICOS.faci.nome}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold uppercase tracking-wide">
                      {MACRO_DISTINCAO_SERVICOS.faci.rotuloBadge} · 4 MODALIDADES
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans mt-0.5">
                    {MACRO_DISTINCAO_SERVICOS.faci.descricao}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono text-amber-400/90 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 shrink-0 self-start sm:self-auto">
                Loja InfinitePay • Devolutiva Oficial
              </span>
            </div>

            {/* Grid com as 4 modalidades F.A.C.I. */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
              {faciProdutos.map((produto) => (
                <div
                  key={produto.id}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/70 transition-all flex flex-col justify-between space-y-3 shadow-lg shadow-black/40 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between border-b border-slate-800 pb-2 gap-1.5">
                      <div>
                        <span className="font-bold text-slate-100 text-xs sm:text-sm block tracking-tight">{produto.nome}</span>
                        <span className="text-[10px] font-bold text-amber-400 block mt-0.5">
                          {produto.subtitulo}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-base sm:text-lg font-bold text-amber-400">
                          R$ {produto.valorFormatado || produto.valor}
                        </span>
                        <span className="block text-[9px] text-slate-400">{produto.prazo}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border text-amber-300 bg-amber-500/10 border-amber-500/20 inline-block">
                        {produto.badge}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-950 text-amber-400 border border-slate-800 inline-block">
                        FAÇA ALGO COM ISSO
                      </span>
                    </div>

                    <p className="text-xs font-sans text-slate-300 leading-normal min-h-[48px]">
                      {produto.resumo}
                    </p>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-[11px] font-sans text-slate-300 space-y-1">
                      <div className="font-mono font-bold text-slate-200 text-[10px]">O que acontece:</div>
                      <ul className="space-y-0.5 text-slate-400 text-[10px]">
                        {produto.oQueAcontece.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProductModal(produto)}
                      className="w-full py-1.5 px-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300/90 hover:text-amber-200 border border-amber-500/30 text-[10px] font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5 text-amber-400" />
                      <span>{produto.textoCompleto ? 'Ver Ficha Completa' : 'Ver Detalhes'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openInfinitePayCheckoutModal(produto)}
                      className="w-full py-2.5 px-2.5 rounded-xl font-bold text-xs text-center cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-md bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 shadow-amber-500/10"
                    >
                      <span>Contratar (R$ {produto.valorFormatado || produto.valor})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal de Detalhes Oficiais do Produto / Operação */}
      {selectedProductModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="relative max-w-2xl w-full bg-slate-900 border border-amber-500/40 rounded-2xl p-5 sm:p-7 shadow-2xl text-slate-100 max-h-[90vh] overflow-y-auto space-y-4 font-sans">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3 gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-mono font-bold text-slate-100">
                    {selectedProductModal.nome}
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    selectedProductModal.plataforma === 'Kiwify' || selectedProductModal.link.includes('kiwify')
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}>
                    R$ {selectedProductModal.valorFormatado || selectedProductModal.valor}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wide border ${
                    selectedProductModal.macroGrupo === 'fase'
                      ? 'bg-blue-950/80 text-blue-300 border-blue-500/40'
                      : 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                  }`}>
                    {selectedProductModal.macroGrupoNome || (selectedProductModal.macroGrupo === 'fase'
                      ? 'F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural'
                      : 'Faça algo com isso')}
                  </span>
                </div>
                <p className="text-xs font-mono text-amber-400 mt-1">
                  {selectedProductModal.subtitulo} · {selectedProductModal.prazo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProductModal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedProductModal.id === 'rapido' || selectedProductModal.textoCompleto ? (
              <div className="space-y-4 text-xs font-sans text-slate-300 leading-relaxed">
                <div className={`p-3.5 rounded-xl border space-y-1.5 ${
                  selectedProductModal.plataforma === 'Kiwify' || selectedProductModal.link.includes('kiwify')
                    ? 'bg-blue-950/30 border-blue-500/40'
                    : 'bg-slate-950 border-amber-500/30'
                }`}>
                  <div className={`font-mono font-bold text-xs uppercase tracking-wider ${
                    selectedProductModal.plataforma === 'Kiwify' || selectedProductModal.link.includes('kiwify')
                      ? 'text-blue-300'
                      : 'text-amber-300'
                  }`}>
                    {selectedProductModal.nome}
                  </div>
                  <p className="text-slate-100 font-medium text-xs sm:text-sm">
                    {selectedProductModal.subtitulo}
                  </p>
                  <p className={`font-mono font-bold text-xs ${
                    selectedProductModal.plataforma === 'Kiwify' || selectedProductModal.link.includes('kiwify')
                      ? 'text-blue-300'
                      : 'text-amber-300'
                  }`}>
                    {selectedProductModal.plataforma === 'Kiwify' || selectedProductModal.link.includes('kiwify')
                      ? 'Produto Digital Oficial N.O.V.A. • Acesso Imediato via Kiwify'
                      : 'Traga a matéria. A intervenção começa daí.'}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <p className="text-slate-300 leading-relaxed">
                    {selectedProductModal.resumo}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="font-mono font-bold text-slate-200 flex items-center gap-1.5 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    <span>O que está incluído:</span>
                  </div>
                  <ul className="space-y-1.5 text-slate-300 pl-2">
                    {selectedProductModal.oQueAcontece.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="font-mono font-bold text-slate-200 flex items-center gap-1.5 text-xs">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>Entrega & Pagamento:</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-amber-300">
                    Prazo: <strong>{selectedProductModal.prazo}</strong> · Valor: <strong>R$ {selectedProductModal.valorFormatado || selectedProductModal.valor}</strong> · Plataforma: <strong>{selectedProductModal.plataforma || 'Oficial'}</strong>.
                  </div>
                  {(selectedProductModal.id === 'kit_navegacao_nova' || selectedProductModal.id === 'kit_aplicacao_nova') && (
                    <div className="p-3 rounded-lg bg-blue-950/30 border border-blue-500/30 space-y-1.5 text-[11px] font-sans text-slate-300 leading-relaxed">
                      <div className="font-mono font-bold text-blue-300 uppercase tracking-wide">
                        ENTREGA DOS DOCUMENTOS DIGITAIS
                      </div>
                      <p>
                        Após a confirmação do pagamento pela Kiwify, o acesso aos documentos será disponibilizado automaticamente pela área de membros da plataforma.
                      </p>
                      <p>
                        Caso não consiga acessar ou localizar o material, entre em contato pelo e-mail{' '}
                        <a
                          href="mailto:treorianova@gmail.com"
                          className="font-mono text-blue-300 hover:text-blue-200 underline underline-offset-2"
                        >
                          treorianova@gmail.com
                        </a>
                        , informando o comprovante de pagamento e solicitando o envio dos livros.
                      </p>
                      <p>
                        Compras realizadas diretamente pela InfinitePay: o envio dos documentos será realizado manualmente após a confirmação do pagamento. Para solicitar o recebimento, entre em contato pelo mesmo e-mail, anexando o comprovante da compra.
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-mono font-bold flex items-center justify-between">
                  <span>Ecossistema Teoria N.O.V.A.</span>
                  <span className="text-[10px] text-amber-400/80">R ≈ E²</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs text-slate-300">
                <p className="text-sm text-slate-200">{selectedProductModal.resumo}</p>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div className="font-mono font-bold text-amber-400 text-xs">O que está incluído:</div>
                  <ul className="space-y-1 text-slate-300">
                    {selectedProductModal.oQueAcontece.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-slate-300">
                  <strong className="text-amber-300">Aviso Operacional:</strong> Todas as operações são conduzidas com preservação absoluta de titularidade e sigilo. O serviço garante intervenção estruturada útil conforme a metodologia da Teoria N.O.V.A.
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-end gap-2">
              {selectedProductModal.textoCompleto && (
                <button
                  type="button"
                  onClick={() => handleCopyText(selectedProductModal.textoCompleto || '')}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedText ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-amber-400" />}
                  <span>{copiedText ? 'Copiado para área de transferência!' : 'Copiar Texto Completo'}</span>
                </button>
              )}

              {selectedProductModal.plataforma === 'Kiwify' || selectedProductModal.link.includes('kiwify') ? (
                <a
                  href={selectedProductModal.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-mono font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/20"
                >
                  <span>Adquirir na Kiwify (R$ {selectedProductModal.valorFormatado || selectedProductModal.valor})</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openInfinitePayCheckoutModal(selectedProductModal)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-mono font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20"
                >
                  <span>Contratar no InfinitePay (R$ {selectedProductModal.valorFormatado || selectedProductModal.valor})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Identificação Pré-Checkout (InfinitePay) */}
      {checkoutModalProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="relative max-w-md w-full bg-slate-900 border border-amber-500/40 rounded-2xl p-5 sm:p-6 shadow-2xl text-slate-100 space-y-4 font-sans">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3 gap-3">
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">
                  Contratação Segura • InfinitePay
                </div>
                <h3 className="text-base font-mono font-bold text-slate-100 mt-0.5">
                  {checkoutModalProduct.nome}
                </h3>
                <p className="text-xs font-mono text-amber-300 mt-0.5">
                  R$ {checkoutModalProduct.valorFormatado || checkoutModalProduct.valor} · {checkoutModalProduct.subtitulo}
                </p>
              </div>
              <button
                type="button"
                onClick={closeInfinitePayCheckoutModal}
                disabled={isCreatingCheckout}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer disabled:opacity-50"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {generatedCheckoutUrl ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-500/40 space-y-2 text-xs text-slate-200">
                  <div className="flex items-center gap-2 font-mono font-bold text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Link de pagamento gerado com sucesso</span>
                  </div>
                  <p className="leading-relaxed text-slate-300">
                    Clique no botão abaixo para concluir o pagamento na InfinitePay. Após a confirmação, as orientações correspondentes ao serviço contratado serão enviadas para <strong className="text-slate-100">{buyerEmail}</strong>.
                  </p>
                  {checkoutModalProduct.id === 'rapido' && (
                    <p className="leading-relaxed text-amber-200/90 text-[11px] pt-1">
                      Após o envio do formulário completo que será encaminhado por e-mail, seu F.A.C.I. Rápido será processado e entregue em até 24 horas.
                    </p>
                  )}
                </div>

                <a
                  href={generatedCheckoutUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Ir para Pagamento InfinitePay</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <p className="text-[11px] text-slate-400 text-center leading-relaxed">
                  Em caso de dúvidas após o pagamento, utilize <span className="font-mono text-amber-300">treorianova@gmail.com</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleStartInfinitePayCheckout} className="space-y-3.5">
                <p className="text-xs text-slate-300 leading-relaxed">
                  Informe seu nome e o e-mail em que deseja receber a confirmação do pagamento e as orientações do serviço contratado.
                </p>

                <div className="space-y-1.5">
                  <label htmlFor="faci-buyer-name" className="block text-xs font-mono font-bold text-slate-300">
                    Nome completo
                  </label>
                  <input
                    id="faci-buyer-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    disabled={isCreatingCheckout}
                    autoFocus
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="faci-buyer-email" className="block text-xs font-mono font-bold text-slate-300">
                    E-mail para confirmação pós-pagamento
                  </label>
                  <input
                    id="faci-buyer-email"
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="seuemail@exemplo.com"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    disabled={isCreatingCheckout}
                  />
                </div>

                {checkoutError && (
                  <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{checkoutError}</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={closeInfinitePayCheckoutModal}
                    disabled={isCreatingCheckout}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isCreatingCheckout}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-mono font-bold flex items-center gap-2 shadow-md shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isCreatingCheckout ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Gerando pagamento...</span>
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4" />
                        <span>Prosseguir para Pagamento</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Guia Prático das 8 Marchas (Como a Operação Pensa o Seu Material) */}
      <div className="rounded-2xl bg-slate-900 p-5 sm:p-6 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-sm font-mono font-bold text-slate-100">
                Guia Prático das 8 Marchas (Como a Intervenção Opera a sua Matéria)
              </h3>
              <p className="text-xs text-slate-400 font-sans">
                As Marchas são regimes de leitura e reorganização causal da Teoria N.O.V.A.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowMarchasGuide(!showMarchasGuide)}
            className="text-xs font-mono text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
          >
            <span>{showMarchasGuide ? 'Recolher' : 'Expandir'}</span>
            {showMarchasGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {showMarchasGuide && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            {(Object.keys(MARCHAS_SIMPLIFICADAS) as MarchaType[]).map((m) => {
              const info = MARCHAS_SIMPLIFICADAS[m];
              return (
                <div
                  key={m}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/90 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-2.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-amber-300 flex items-center gap-2">
                        <MarchaSymbol id={m} size="sm" />
                        <span>{m} — {info.nome}</span>
                      </span>
                    </div>

                    <div className="text-xs font-sans text-slate-100 font-semibold italic">
                      "{info.pergunta}"
                    </div>

                    <p className="text-[11px] font-sans text-slate-300 leading-normal">
                      {info.resumo}
                    </p>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-900/90 text-[10px] font-sans text-slate-400 space-y-0.5 border border-slate-800/60">
                    <div><strong className="text-slate-300">Quando usar:</strong> {info.quandoUsar}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Canais Oficiais de Contato — Contratação e Pós-Pagamento */}
      <div className="rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 p-5 sm:p-7 border border-amber-500/30 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-mono font-bold text-base border border-amber-500/30 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-mono font-bold text-slate-100">
                Canais de Contato (Contratação e Pós-Pagamento)
              </h3>
              <p className="text-xs text-slate-400 font-sans">
                Para adquirir um serviço ou produto, ou para entrar em contato após o pagamento, utilize exclusivamente os canais oficiais abaixo.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 shrink-0 font-mono text-xs">
            <a
              href="https://instagram.com/eu.wolvo"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 hover:text-amber-300 border border-slate-700/80 hover:border-amber-500/40 flex items-center gap-1.5 transition-colors"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>@eu.wolvo</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>
            <a
              href="https://instagram.com/teorianova"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 hover:text-amber-300 border border-slate-700/80 hover:border-amber-500/40 flex items-center gap-1.5 transition-colors"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>@teorianova</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>
            <a
              href="mailto:treorianova@gmail.com"
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>treorianova@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Informações de Confidencialidade */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1.5 font-mono font-bold text-amber-400">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Preservação Causal & Confidencialidade Absoluta</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Qualquer informação compartilhada permanece sob sigilo estrito e destina-se exclusivamente ao atendimento da solicitação.
            </p>
          </div>
        </div>

        {/* Dúvidas com a SophiRa */}
        {onSendToChat && (
          <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-slate-400 text-center sm:text-left">
              Deseja tirar dúvidas conceituais sobre a Teoria N.O.V.A. ou entender a fundamentação das 8 Marchas?
            </span>
            <button
              type="button"
              onClick={() => onSendToChat("Olá SophiRa, gostaria de entender a fundamentação teórica das 8 Marchas no ecossistema N.O.V.A. e os princípios da Relatividade Reflexiva da Coerência.")}
              className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 hover:text-amber-200 border border-amber-500/30 font-mono text-xs flex items-center gap-1.5 cursor-pointer shrink-0 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
              <span>Tirar dúvidas conceituais no Chat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
