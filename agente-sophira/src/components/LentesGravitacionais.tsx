import React, { useState } from 'react';
import { Compass, Sparkles, AlertCircle, Layers, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { LENTES_GRAVITACIONAIS_INFO, INTERFACE_MINIMA_LINK } from '../data/novaTheoryData';

export const LentesGravitacionais: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<string>('tecnologia');
  const [customScenario, setCustomScenario] = useState<string>('');

  const scenarios: Record<string, { titulo: string; desc: string; prometheus: string; cmr: string; tresCorpos: string }> = {
    tecnologia: {
      titulo: 'Migração de Sistema ou Mudança Tecnológica',
      desc: 'Troca de linguagem, framework ou infraestrutura em uma organização.',
      prometheus: 'O núcleo da regra de negócio e valor entregue permanece o mesmo, ou a troca de ferramenta alterou a identidade do produto?',
      cmr: 'Qual o tipo de atrito (Δ)? Δ Estrutural (diferença real de desempenho) ou Δ Instrumental (dificuldade imposta pela nova sintaxe)?',
      tresCorpos: 'Como coexistem os 3 centros de atração: Arquitetura antiga (M1) × Nova Tecnologia (M2) × Capacidade da Equipe (M3)?'
    },
    conflito: {
      titulo: 'Divergência Teórica ou Discussão Conceitual',
      desc: 'Duas visões opostas debatendo um plano ou estratégia.',
      prometheus: 'A divergência atinge os princípios fundamentais do projeto ou apenas a roupagem estilística?',
      cmr: 'CMR alta: ambas as partes discordam mas continuam gerando aprendizado; ou Δ Dissipativo (debate circular sem reorganização)?',
      tresCorpos: 'Como equilibrar Visão do Lider (M1) × Necessidade do Mercado (M2) × Restrições Orçamentárias (M3)?'
    },
    pessoal: {
      titulo: 'Adaptação de Identidade / Carreira Pessoal',
      desc: 'Transição profissional ou reorganização de rotina.',
      prometheus: 'O que permanece em você quando seu cargo, papel ou ferramentas mudam?',
      cmr: 'O desconforto sentido é Δ Estrutural (aprendizado de novas competências) ou Δ Dissipativo (ansiedade improdutiva)?',
      tresCorpos: 'Como equalizar Identidade Pessoal (M1) × Responsabilidade Familiar (M2) × Desejo de Expansão (M3)?'
    }
  };

  const currentScenario = scenarios[selectedScenario];

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-4">
      {/* Header Intro */}
      <div className="rounded-2xl bg-slate-900/90 p-6 sm:p-8 border border-amber-500/30 shadow-xl">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100">
              Lentes Gravitacionais Informacionais
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Instrumentos de observação e tradução estrutural do Ecossistema N.O.V.A.
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
          Assim como uma lente gravitacional curva a trajetória da luz e revela estruturas normalmente invisíveis na astronomia, 
          uma <strong>lente informacional</strong> reorganiza a observação de um sistema complexo, tornando visíveis padrões de coerência, 
          atrito e atração que passariam despercebidos. Nenhuma lente observa o todo; cada uma evidencia determinadas relações enquanto oculta outras.
        </p>
      </div>

      {/* 3 Central Lenses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pedra de Prometheus */}
        <div className="rounded-xl bg-slate-900/80 p-6 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 shadow-lg">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Lente 01
              </span>
              <span className="text-[11px] font-mono text-slate-400">Afinidade: R(t)</span>
            </div>

            <div className="mb-4 rounded-xl overflow-hidden border border-amber-500/25 bg-[#030e2a]">
              <img
                src="/assets/selos-lentes/prometheus.png"
                alt="Selo oficial 1 — Pedra de Prometheus (Continuidade · Transformação)"
                className="w-full aspect-square object-contain block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <h3 className="text-lg font-bold text-slate-100 mb-1">Pedra de Prometheus</h3>
            <p className="text-xs font-serif italic text-amber-300 mb-3">
              "O que permanece quando a forma muda?"
            </p>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Observa a <strong>permanência de uma estrutura através da transformação</strong>. Parte do princípio de que sistemas estão em adaptação contínua, mas nem toda mudança implica perda de identidade.
            </p>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-300 space-y-1">
              <span className="font-semibold text-amber-400 block mb-1">Questões Estruturais:</span>
              <ul className="list-disc list-inside space-y-0.5 text-slate-400">
                <li>O que muda vs. o que permanece;</li>
                <li>Transformações que preservam continuidade;</li>
                <li>Quais mudanças geram ruptura de núcleo.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CMR */}
        <div className="rounded-xl bg-slate-900/80 p-6 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 shadow-lg">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Lente 02
              </span>
              <span className="text-[11px] font-mono text-slate-400">Afinidade: Operador ∆</span>
            </div>

            <div className="mb-4 rounded-xl overflow-hidden border border-amber-500/25 bg-[#030e2a]">
              <img
                src="/assets/selos-lentes/cmr.png"
                alt="Selo oficial 2 — CMR Compatibilidade Métrica Ressonante (Diferença · Reorganização)"
                className="w-full aspect-square object-contain block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <h3 className="text-lg font-bold text-slate-100 mb-1">CMR (Compatibilidade Métrica Ressonante)</h3>
            <p className="text-xs font-serif italic text-amber-300 mb-3">
              "O que acontece quando este sistema encontra atrito?"
            </p>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Mede a capacidade de continuar <strong>processando diferenças sem interromper o aprendizado</strong>. Classifica o atrito (Δ) em 3 categorias operacionais.
            </p>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-300 space-y-1">
              <span className="font-semibold text-amber-400 block mb-1">Os 3 Tipos de Atrito (Δ):</span>
              <div className="space-y-1 text-slate-400">
                <p><strong className="text-emerald-400">Δ Estrutural:</strong> revela o sistema real.</p>
                <p><strong className="text-blue-400">Δ Instrumental:</strong> nasce do modelo/ferramenta.</p>
                <p><strong className="text-rose-400">Δ Dissipativo:</strong> ruído sem aprendizado.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lente dos Três Corpos */}
        <div className="rounded-xl bg-slate-900/80 p-6 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 shadow-lg">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Lente 03
              </span>
              <span className="text-[11px] font-mono text-slate-400">Afinidade: M · C · λ</span>
            </div>

            <div className="mb-4 rounded-xl overflow-hidden border border-amber-500/25 bg-[#030e2a]">
              <img
                src="/assets/selos-lentes/tres_corpos.png"
                alt="Selo oficial 3 — Lente dos Três Corpos (Coexistência · Estabilidade)"
                className="w-full aspect-square object-contain block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <h3 className="text-lg font-bold text-slate-100 mb-1">Lente dos Três Corpos</h3>
            <p className="text-xs font-serif italic text-amber-300 mb-3">
              "Como diferentes forças legítimas coexistem sem se colapsar?"
            </p>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Observa sistemas organizados por <strong>múltiplos centros simultâneos de atração estrutural</strong>, evitando que um precise aniquilar os demais.
            </p>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-300 space-y-1">
              <span className="font-semibold text-amber-400 block mb-1">Triângulo da Estabilidade:</span>
              <ul className="list-disc list-inside space-y-0.5 text-slate-400">
                <li><strong>Massa (M):</strong> gravidade/influência estrutural;</li>
                <li><strong>Coerência (C):</strong> compatibilidade de metas;</li>
                <li><strong>Acoplamento (λ):</strong> permanência da relação.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Lens Simulator */}
      <div className="rounded-2xl bg-slate-900/90 p-6 sm:p-8 border border-slate-800 space-y-6">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold text-slate-100">
            Simulador de Leitura por Lentes Gravitacionais
          </h3>
        </div>

        <p className="text-xs text-slate-400">
          Selecione um cenário hipotético para ver como as três lentes observam o mesmo fenômeno sob perspectivas complementares:
        </p>

        {/* Scenario Buttons */}
        <div className="flex flex-wrap gap-2">
          {Object.entries(scenarios).map(([key, sc]) => (
            <button
              key={key}
              onClick={() => setSelectedScenario(key)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                selectedScenario === key
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800 border border-slate-700/60'
              }`}
            >
              {sc.titulo}
            </button>
          ))}
        </div>

        {/* Selected Scenario Reading Breakdown */}
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800/80 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h4 className="text-base font-bold text-slate-100">{currentScenario.titulo}</h4>
            <p className="text-xs text-slate-400">{currentScenario.desc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-900/90 p-4 rounded-lg border border-amber-500/20">
              <span className="font-bold text-amber-400 block mb-1">Pedra de Prometheus</span>
              <p className="text-slate-300 leading-relaxed font-sans">{currentScenario.prometheus}</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-lg border border-emerald-500/20">
              <span className="font-bold text-emerald-400 block mb-1">CMR (Atrito Δ)</span>
              <p className="text-slate-300 leading-relaxed font-sans">{currentScenario.cmr}</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-lg border border-blue-500/20">
              <span className="font-bold text-blue-400 block mb-1">Lente dos Três Corpos</span>
              <p className="text-slate-300 leading-relaxed font-sans">{currentScenario.tresCorpos}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
