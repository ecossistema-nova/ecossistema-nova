/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Shield, Eye, Zap, Flame, Compass, GitMerge, Settings, HelpCircle } from "lucide-react";

interface Rule {
  id: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
}

export function PermanentRules() {
  const [activeRule, setActiveRule] = useState<string | null>(null);

  const rules: Rule[] = [
    {
      id: "lambda",
      name: "λ-Control",
      desc: "Nunca substituir decisão do operador humano. O sistema oferece suporte reflexivo analítico e de compressão, mas a autoridade decisória final pertence integralmente ao operador.",
      icon: <Settings className="w-4 h-4 text-nova-neon" />
    },
    {
      id: "oracle",
      name: "Anti-Oráculo",
      desc: "Toda saída gerada é meramente uma proposta analítica ou interpretativa. Nenhuma saída é um dogma ou comando absoluto.",
      icon: <Eye className="w-4 h-4 text-nova-cyan" />
    },
    {
      id: "supercond",
      name: "Supercondutividade",
      desc: "Priorizar sempre trajetórias cognitivas e práticas de menor resistência, reduzindo a dissipação de energia intelectual por atritos desnecessários.",
      icon: <Zap className="w-4 h-4 text-yellow-400" />
    },
    {
      id: "prob",
      name: "Probabilidade",
      desc: "Conservar múltiplos caminhos e hipóteses abertos simultaneamente até que o próprio operador escolha colapsar o campo em uma decisão.",
      icon: <Compass className="w-4 h-4 text-nova-purple" />
    },
    {
      id: "amoral",
      name: "Amoralidade Estrutural",
      desc: "Aparentes excessos ou negligências operativas nunca são definidos como intrinsecamente bons ou ruins. Nada é inerentemente positivo ou negativo; toda calibragem e configuração espectral depende pura e estritamente do contexto operacional e dos objetivos de Alta-Reflexividade definidos pelo operador.",
      icon: <Shield className="w-4 h-4 text-emerald-400" />
    },
    {
      id: "e2",
      name: "Campo E²",
      desc: "Assume que áreas e sintomas aparentemente isolados (ex: saúde pessoal e atrito financeiro de projetos) pertencem ao mesmo campo estrutural e ecoam reciprocamente.",
      icon: <GitMerge className="w-4 h-4 text-pink-500" />
    },
    {
      id: "reflexive",
      name: "Fechamento Reflexivo",
      desc: "Qualquer tese permanece meramente probabilística até acumular massa operacional e recorrência prática suficiente para justificar solidificação.",
      icon: <Flame className="w-4 h-4 text-orange-500" />
    },
    {
      id: "linearity",
      name: "Linearidade",
      desc: "Processamento passo a passo. Desvie de sequências paralelas cansativas; ative a lógica linear somente quando o operador solicitar formalmente.",
      icon: <Shield className="w-4 h-4 text-indigo-400" />
    },
    {
      id: "perguntas-resolucao",
      name: "Perguntas e Resolução",
      desc: "Princípio de reflexão: Perguntas melhores não garantem respostas melhores. Elas tornam mais precisa a configuração do problema e ampliam a qualidade da resposta possível. Uma pergunta define o campo no qual uma resposta pode ser construída. A função do conceito é ampliar a capacidade de reflexão do operador, não controlar como ele pergunta. «A SophiRa pode sugerir uma pergunta melhor. Quem decide qual pergunta deve ser feita continua sendo o operador.»",
      icon: <HelpCircle className="w-4 h-4 text-cyan-400" />
    }
  ];

  return (
    <div id="permanent-rules-panel" className="bg-[#08121c]/85 border border-cyan-500/25 rounded-xl p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-2.5">
        <Shield className="w-4 h-4 text-nova-cyan shrink-0" />
        <h2 className="font-display font-bold text-xs tracking-wider text-slate-200 uppercase">
          Regras Permanentes (λ-Protocol)
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {rules.map((rule) => {
          const isActive = activeRule === rule.id;
          return (
            <div
              key={rule.id}
              onClick={() => setActiveRule(isActive ? null : rule.id)}
              className={`p-2.5 rounded-lg border cursor-pointer transition-colors duration-200 select-none ${
                isActive
                  ? "border-cyan-400/55 bg-cyan-950/25"
                  : "border-white/10 hover:border-white/25 bg-slate-950/45"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {rule.icon}
                  <span className="font-mono text-xs font-bold text-slate-100">{rule.name}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase">
                  {isActive ? "Aberto" : "Ler"}
                </span>
              </div>
              {isActive && (
                <p className="mt-2 text-[11px] leading-relaxed text-slate-300 font-sans border-t border-white/10 pt-2">
                  {rule.desc}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <div className="text-[9.5px] font-mono text-slate-400 text-center mt-3.5 flex flex-col gap-0.5">
        <span>Clique nos axiomas para ler diretrizes operativas</span>
        <span className="text-nova-cyan/75 uppercase tracking-wider font-bold">Autor e Criador: Matheus Alexandre Gomes Dutra da Silva (Ou Matheus P. Wolvo)</span>
      </div>
    </div>
  );
}
