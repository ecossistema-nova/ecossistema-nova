import React from "react";
import { motion } from "motion/react";
import { Cpu, Zap, Activity, ShieldAlert, Sparkles } from "lucide-react";

interface ModuladorChassiProps {
  step: number; // 0: Radar Δ, 1: Sala Circular, 2: Compressão, 3: Malha 12, 4: Fosso, 5: Travessia Operacional
  simHabilidade: "c1" | "c2" | "c3" | "c4";
  simAmortecedores: string[];
  isPreset?: boolean;
  originLabel?: string;
}

export const ModuladorChassi: React.FC<ModuladorChassiProps> = ({
  step,
  simHabilidade,
  simAmortecedores,
  isPreset = false,
  originLabel,
}) => {
  // Translate Habilidade level name
  const getHabilidadeName = (h: string) => {
    switch (h) {
      case "c1":
        return "C¹ (c¹) - Operacional (Físico/Atenção)";
      case "c2":
        return "C² (c²) - Simbólica (Papel/Relação)";
      case "c3":
        return "C³ (c³) - Reflexiva (Autoexposição/Limites)";
      case "c4":
        return "C⁴ (c⁴) - Estrutural (Curvatura de Malha/Soberania)";
      default:
        return h;
    }
  };

  // Content generator based on Step and selected Habilidade
  const getModulationContent = () => {
    switch (step) {
      case 0: // RADAR DE Δ
        return {
          title: "Modulação do Radar de Atrito (Δ)",
          icon: <Activity className="w-4 h-4 text-nova-cyan" />,
          bgColor: "bg-nova-cyan/5 border-nova-cyan/20",
          textColor: "text-nova-cyan",
          c_desc: {
            c1: {
              fun: "Capacidade de auditar apenas vazamentos de primeira ordem (tempo físico e cansaço imediato).",
              limit: "Não detecta acúmulos sutis de inconsistência lógica ou pressões relacionais indiretas.",
              resolution: "60% de resolução de mapeamento.",
            },
            c2: {
              fun: "Audita atritos de expectativas, liderança e papéis relacionais com alta sensibilidade.",
              limit: "Facilmente influenciável por feedbacks externos ou ruídos de comunicação pontuais.",
              resolution: "80% de resolução de mapeamento.",
            },
            c3: {
              fun: "Sintoniza desvios operacionais e autoexposição sistêmica. Alta fidelidade de detecção de gargalos profundos.",
              limit: "Consumo alto de energia; exige repousos curtos após o diagnóstico.",
              resolution: "95% de resolução de mapeamento.",
            },
            c4: {
              fun: "Auditagem geométrica instantânea. Percebe a curvatura e a inércia da malha. O atrito é visto como distorção direta do campo.",
              limit: "Pode desconsiderar a latência biológica de adaptação física do próprio chassi.",
              resolution: "100% (Soberania de Foco).",
            },
          }[simHabilidade],
          dampenersText: simAmortecedores.includes("regras_claras") || simAmortecedores.includes("limites_claros")
            ? "🛡️ Amortecedores Ativos (Regras/Limites) filtram o ruído do Radar, adicionando uma barreira protetora contra leituras distorcidas."
            : "⚠️ Nenhum amortecedor de baixa ambiguidade ativo. O Radar pode registrar picos falsos de atrito causados por cansaço passageiro.",
        };

      case 1: // SALA CIRCULAR AUDITING
        return {
          title: "Modulação da Sala Circular (Auditoria de Loops)",
          icon: <Cpu className="w-4 h-4 text-nova-purple" />,
          bgColor: "bg-nova-purple/5 border-nova-purple/20",
          textColor: "text-nova-purple",
          c_desc: {
            c1: {
              fun: "Os pensamentos circulares são interpretados como listas infinitas de tarefas operacionais diárias.",
              limit: "Gera pânico motor e urgências fictícias. Alto risco de travamento físico por ansiedade.",
              resolution: "Processamento síncrono e linear.",
            },
            c2: {
              fun: "As ansiedades auditadas no vale de processamento têm caráter simbólico ou relacional.",
              limit: "Alta sensibilidade à opinião alheia ou medo de falhar em funções de liderança/equipe.",
              resolution: "Filtro voltado a acordos e papéis.",
            },
            c3: {
              fun: "Capacidade de desconstruir narrativas de cobrança interna. Os loops são classificados como atrito dissipativo.",
              limit: "Exige silêncio ativo para que o operador possa 'desligar' os canais reflexivos excessivos.",
              resolution: "Isolamento tático de canais.",
            },
            c4: {
              fun: "Imunidade estrutural ao loop. O operador assiste ao processamento do vale sem identificação de ego.",
              limit: "Inércia aparente extrema; os outros agentes podem interpretar como distanciamento ou apatia.",
              resolution: "Processamento assíncrono absoluto.",
            },
          }[simHabilidade],
          dampenersText: simAmortecedores.includes("descanso")
            ? "🌸 Amortecedor de Descanso Ativo (Fosso) detectado! Reduz a massa de pensamentos cíclicos na Sala Circular em 30%."
            : "⚠️ Sem Descanso Ativo (Fosso) ativado. O cérebro pode metabolicamente 'travar' em discussões circulares.",
        };

      case 2: // COMPRESSÃO
        return {
          title: "Modulação da Câmara de Compressão (Axioma)",
          icon: <Zap className="w-4 h-4 text-amber-400" />,
          bgColor: "bg-amber-500/5 border-amber-500/20",
          textColor: "text-amber-400",
          c_desc: {
            c1: {
              fun: "Compressão mecânica de tarefas em pequenos blocos acionáveis de curto prazo.",
              limit: "Se o problema for conceitual ou abstrato, a mente fragmenta por falta de resolução estrutural.",
              resolution: "Razão de Compressão Máxima: 2:1.",
            },
            c2: {
              fun: "Compressão de frentes de equipe e divisão tática de papéis em acordos claros.",
              limit: "Fica preso em formalidades relacionais e conversações excessivas de alinhamento.",
              resolution: "Razão de Compressão Máxima: 3.5:1.",
            },
            c3: {
              fun: "Compressão conceitual de alta densidade. Transforma impasses complexos em diretrizes frias e regras curtas.",
              limit: "A frieza operacional pode afastar o suporte de colaboradores não-treinados na teoria.",
              resolution: "Razão de Compressão Máxima: 6:1.",
            },
            c4: {
              fun: "Efeito atrator. A mera presença inercial estável colapsa os cenários concorrentes em um único vetor autoevidente.",
              limit: "Não há transmissão verbal do processo; os outros apenas 'sentem' a direção correta sem entender o cálculo.",
              resolution: "Razão de Compressão Máxima: Infinito (Colapso Vetorial).",
            },
          }[simHabilidade],
          dampenersText: simAmortecedores.includes("regras_claras")
            ? "⚡ Regras de Baixa Ambiguidade ativas! O custo metabólico de compressão de tarefas é cortado pela metade."
            : "⚠️ Sem Regras Claras. A compressão de tarefas exige esforço mental contínuo e exaustivo de decodificação.",
        };

      case 3: // MALHA 12
        return {
          title: "Modulação da Malha de Acoplamento (Nós 1-12)",
          icon: <Sparkles className="w-4 h-4 text-pink-400" />,
          bgColor: "bg-pink-500/5 border-pink-500/20",
          textColor: "text-pink-400",
          c_desc: {
            c1: {
              fun: "Conexão e controle imediatos restritos aos Nós 1 a 3 (Corpo, Atenção e Rotina Física).",
              limit: "Não manipula nós abstratos; incapaz de planejar rampa de metas em contextos flutuantes.",
              resolution: "Acoplamento Nível Basal.",
            },
            c2: {
              fun: "Acoplamento ativo nos Nós 4 a 6 (Papéis, Identidades e Redes Relacionais Diretas).",
              limit: "Sensível a escapamento entrópico quando as conexões externas de suporte falham.",
              resolution: "Acoplamento Nível Coletivo.",
            },
            c3: {
              fun: "Operação total sobre os Nós 7 a 9 (Clareza, Limiares e Exposição Reflexiva).",
              limit: "Risco de burnout existencial se o chassi não tiver ao menos 4 amortecedores ativos.",
              resolution: "Acoplamento Nível Crítico.",
            },
            c4: {
              fun: "Ressonância sintonizada com todos os 12 nós. Alinhamento imediato do ambiente ao operador.",
              limit: "Isolamento existencial profundo. O operador atua fora da faixa de comunicação comum.",
              resolution: "Soberania Sustentada (1,038).",
            },
          }[simHabilidade],
          dampenersText: simAmortecedores.includes("redundancia") || simAmortecedores.includes("cobertura")
            ? "🛡️ Lastros de redundância e coberturas ativos na malha. Desvios inesperados são imediatamente dissipados sem danificar o chassi."
            : "⚠️ Sem reservas ou redundância. Qualquer oscilação ou erro no campo relacional atingirá o chassi sem blindagem.",
        };

      case 4: // O FOSSO (DRAINAGE)
        return {
          title: "Modulação do Fosso (Drenagem de Ruído)",
          icon: <ShieldAlert className="w-4 h-4 text-emerald-400" />,
          bgColor: "bg-emerald-500/5 border-emerald-500/20",
          textColor: "text-emerald-400",
          c_desc: {
            c1: {
              fun: "Fosso restrito a descarte mecânico: apagar e-mails, limpar a mesa de trabalho, desligar abas.",
              limit: "Incapaz de ejetar conexões humanas desgastantes ou metas irreais que sufocam a rampa.",
              resolution: "Drenagem de Primeira Ordem (Física).",
            },
            c2: {
              fun: "Drenagem de papéis sociais indesejados, reuniões vazias de pauta e agendas alheias.",
              limit: "Fica preso em culpas morais ou sentimentos de responsabilidade mal delineados.",
              resolution: "Drenagem de Segunda Ordem (Identitária).",
            },
            c3: {
              fun: "Ejeção de ambições obsoletas, metas fantasiosas e narrativas internas de autoengano.",
              limit: "Pode provocar vácuo existencial temporário que exige reconstrução cuidadosa do lastro.",
              resolution: "Drenagem de Terceira Ordem (Cognitiva).",
            },
            c4: {
              fun: "Desconexão instantânea de redes e campos de influência inercial inteiros da malha.",
              limit: "Gera grande fricção ou atrito repentino com as pessoas que dependiam da sua inércia anterior.",
              resolution: "Drenagem de Quarta Ordem (Soberana).",
            },
          }[simHabilidade],
          dampenersText: simAmortecedores.includes("descanso") && simAmortecedores.includes("limites_claros")
            ? "🌸 Sinergia Excelente! Descanso Ativo + Limites Claros aumentam a capacidade do seu Fosso em 40%."
            : "💡 Dica: Ative os amortecedores de 'Descanso Ativo' e 'Limites Claros' no simulador para otimizar seu canal de descarte.",
        };

      case 5: // TRAVESSIA OPERACIONAL
        return {
          title: "Modulação da Travessia (Transição de Marchas)",
          icon: <Activity className="w-4 h-4 text-pink-500" />,
          bgColor: "bg-pink-500/5 border-pink-500/20",
          textColor: "text-pink-500",
          c_desc: {
            c1: {
              fun: "Travessias simples de rotina. No caso de turbulências externas, o chassi deve recuar para a Blindagem (M1).",
              limit: "Saltos táticos complexos provocam pane biológica imediata (esgotamento de glicose).",
              resolution: "Segurança apenas sob inércia estável.",
            },
            c2: {
              fun: "Transição mediada por papéis. Consegue reposicionar frentes e redistribuir a carga do salto de metas.",
              limit: "Exige validação contínua e negociações de escopo longas e desgastantes.",
              resolution: "Segurança moderada baseada em acordos.",
            },
            c3: {
              fun: "Capacidade de sustentar grandes saltos de regime (M2 para M5) assumindo o custo biológico conscientemente.",
              limit: "Pode induzir fadiga crônica se o operador tentar prolongar a velocidade sem intercalar pousos de base.",
              resolution: "Sustentação de alta rampa.",
            },
            c4: {
              fun: "Transmutação topológica absoluta. O salto é efetuado por alteração geométrica da malha com custo de arrasto nulo.",
              limit: "Pode gerar alienação relacional ou incompreensão completa do ecossistema ao redor.",
              resolution: "Salto Quântico Sem Atrito.",
            },
          }[simHabilidade],
          dampenersText: simAmortecedores.includes("tolerancia_erro") || simAmortecedores.includes("redundancia")
            ? "🛡️ Margem de erro biológico e redundância ativos. O estresse cinético da Travessia é mitigado em 40%."
            : "⚠️ Sem amortecedores ativos na Travessia. O risco de burnout durante a mudança de velocidade é extremamente alto.",
        };

      default:
        return null;
    }
  };

  const content = getModulationContent();
  if (!content) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`p-3.5 rounded-lg border ${content.bgColor} text-left font-mono mt-4 space-y-3`}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          {content.icon}
          <span className={`text-[11px] font-bold uppercase tracking-wider ${content.textColor}`}>
            {content.title}
          </span>
        </div>
        <span
          className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase border ${
            isPreset
              ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
              : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
          }`}
          title={
            isPreset
              ? "Simulação baseada em preset/referência inicial — não representa medição individual."
              : "Simulação ajustada com parâmetros do operador."
          }
        >
          {isPreset ? "Preset / Referência" : originLabel || "Configuração do Operador"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs leading-relaxed">
        {/* Left Side: Condicionamento Level Info */}
        <div className="md:col-span-4 bg-black/45 p-2 rounded border border-white/5 space-y-1">
          <span className="text-[8px] text-gray-500 uppercase tracking-wider block font-bold">Potência Ativa (C¹–C⁴)</span>
          <span className={`text-[10px] font-bold block ${content.textColor}`}>
            {getHabilidadeName(simHabilidade)}
          </span>
          <div className="border-t border-white/5 pt-1 mt-1">
            <span className="text-[8px] text-gray-400 block">Capacidade do Chassi:</span>
            <span className="text-white text-[9.5px] font-bold">{content.c_desc.resolution}</span>
          </div>
        </div>

        {/* Right Side: Functionalities and Limits */}
        <div className="md:col-span-8 space-y-2">
          <div>
            <span className="text-[8.5px] text-nova-cyan uppercase tracking-wider block font-bold">Capacidade & Comportamento</span>
            <p className="text-[10px] text-gray-300 font-sans mt-0.5">{content.c_desc.fun}</p>
          </div>
          <div>
            <span className="text-[8.5px] text-rose-400 uppercase tracking-wider block font-bold">Limitações & Vulnerabilidade</span>
            <p className="text-[10px] text-gray-400 font-sans mt-0.5">{content.c_desc.limit}</p>
          </div>
        </div>
      </div>

      {/* Amortecimento Overlay Info */}
      <div className="bg-black/20 p-2 rounded text-[10px] text-slate-400 border-t border-white/5 font-sans">
        {content.dampenersText}
      </div>
    </motion.div>
  );
};
