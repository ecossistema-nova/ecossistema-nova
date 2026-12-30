import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Lightbulb, CheckCircle2 } from "lucide-react";
import { DOI_CANONICO } from "../config/doiConfig";

export interface HelpTopic {
  id: string;
  title: string;
  badge?: string;
  oneLiner: string;
  whyUse: string;
  howToUse: string[];
  example?: string;
}

export const HELP_TOPICS: Record<string, HelpTopic> = {
  interface_overview: {
    id: "interface_overview",
    title: "O que é a Interface N.O.V.A. mínima?",
    badge: "Visão Geral",
    oneLiner: "É o painel operacional para medir sobrecargas, organizar decisões difíceis e encontrar estabilidade sem complicação.",
    whyUse: "Para você entender onde está perdendo energia, qual ritmo de trabalho deve adotar hoje e tomar decisões sem se sobrecarregar.",
    howToUse: [
      "1. Se estiver enfrentando um problema ou impasse, clique em 'Fazer Triagem (PATI)'.",
      "2. Se estiver sentindo cansaço físico ou mental, use o 'Simulador de Chassi' para testar amortecedores.",
      "3. Se quiser debater um caso específico, abra a 'Sophira integrada' para obter sugestões sem abrir mão da sua decisão."
    ],
    example: "Um profissional com 3 projetos simultâneos usa a interface para descobrir que seu maior atrito é o 'Tempo', cancela 2 reuniões inúteis e troca de marcha para M1 (Blindagem) até respirar de novo."
  },

  pati: {
    id: "pati",
    title: "PATI — Protocolo de Análise Topológica Informacional",
    badge: "Triagem Prática",
    oneLiner: "Um roteiro guiado em etapas para dissecar qualquer problema, eliminar ruídos e gerar uma regra prática de ação.",
    whyUse: "Quando você tem um problema confuso e não sabe por onde começar nem o que cortar para resolver logo.",
    howToUse: [
      "Passo 1: Dê notas de 0 a 10 no Radar Delta para identificar qual área da sua vida está mais apertada.",
      "Passo 2: Responda as 4 perguntas da Sala Circular para ver se vale a pena gastar energia nisso agora.",
      "Passo 3: Escreva o problema em poucas palavras na Câmara de Compressão.",
      "Passo 4: Clique em 'Executar Triagem' para receber o diagnóstico instantâneo."
    ],
    example: "Você está em dúvida se demite um fornecedor problemático. O PATI mostra se o custo de mantê-lo supera o de trocar, isolando o núcleo do problema sem drama."
  },

  radarDelta: {
    id: "radarDelta",
    title: "Radar Delta (Δ) — Mapeamento de Atrito",
    badge: "Sensores",
    oneLiner: "Uma régua visual de 0 a 10 para medir o atrito e desgaste em 6 áreas vitais.",
    whyUse: "Mostra na hora onde está o seu maior gargalo (Energia, Tempo, Dinheiro, Relacionamentos, Projeto ou Saúde) para você não atacar o sintoma errado.",
    howToUse: [
      "Arraste as barras de 0 (tudo tranquilo) até 10 (caos total).",
      "Não tente ser perfeito: dê a nota que você sente no momento.",
      "A área com a maior nota será o foco principal do seu diagnóstico."
    ],
    example: "Se Energia e Saúde estiverem em 9/10, o sistema avisará que qualquer plano de expansão agressivo agora vai quebrar o seu corpo antes da entrega."
  },

  indicadoresFluxo: {
    id: "indicadoresFluxo",
    title: "Indicadores de Fluxo (Identificadores)",
    badge: "Diagnóstico",
    oneLiner: "Rastreador de vazamentos invisíveis de tempo, foco e estabilidade.",
    whyUse: "Descobre se o seu cansaço vem de interrupções (ruídos), contradições (inconsistências) ou falta de apoio (fragilidades).",
    howToUse: [
      "Calibre os sliders de acordo com o que você percebe no dia a dia.",
      "Ruídos altos indicam excesso de mensagens e notificações.",
      "Custos ocultos altos indicam burocracia e reuniões sem objetivo."
    ],
    example: "Identificar que 'Fragilidades' está em 9/10 revela que seu negócio depende 100% de você fazer tudo sozinho."
  },

  salaCircular: {
    id: "salaCircular",
    title: "Sala Circular — Auditoria de Decisão",
    badge: "Filtro de Energia",
    oneLiner: "Um filtro de 4 perguntas para responder: 'Vale a pena esquentar a cabeça com isso agora?'",
    whyUse: "Economiza horas de ansiedade ao descartar problemas que não têm solução imediata ou que são apenas preocupações imaginárias.",
    howToUse: [
      "Dê uma nota de 0 a 10 para o valor prático de processar o problema.",
      "Marque as 4 caixas se forem verdadeiras: Realidade concreta? Energia suficiente? É um padrão repetido? Resolver traz alavancagem?",
      "Se der 'Não Vale', descarte ou congele o problema sem culpa."
    ],
    example: "Um cliente difícil manda um e-mail ríspido. A Sala Circular ajuda a ver se responder agora resolve algo ou só queima neurônio à toa."
  },

  compressao: {
    id: "compressao",
    title: "Câmara de Compressão",
    badge: "Síntese",
    oneLiner: "Um espaço para resumir um problema gigante em 1 ou 2 frases objetivas.",
    whyUse: "Quanto mais você explica uma desculpa, mais confuso fica. Resumir em poucas palavras força o cérebro a enxergar a raiz real da questão.",
    howToUse: [
      "Escreva no campo o seu problema da forma mais direta possível.",
      "Evite historinhas longas; vá direto ao ponto.",
      "O sistema calcula a taxa de compressão e usa esse texto para gerar a sua regra de ouro."
    ],
    example: "Em vez de 3 páginas reclamando do sócio: 'Meu sócio atrasa prazos e eu compenso fazendo hora extra'."
  },

  malha12: {
    id: "malha12",
    title: "Malha dos 12 Pontos (Fixadores & Pontes)",
    badge: "Mapeamento Completo",
    oneLiner: "Um raio-X de tudo o que sustenta o seu sistema (o que não muda) e de onde você quer chegar (suas ações).",
    whyUse: "Para planejar mudanças estruturais profundas sem que o chão caia sob seus pés.",
    howToUse: [
      "Preencha os Fixadores: o que já existe de sólido hoje (contratos, equipe, rotinas).",
      "Preencha as Pontes: para onde você quer caminhar e como vai testar a mudança.",
      "Clique no botão de ajuda de cada nó se tiver dúvida sobre o que preencher."
    ],
    example: "Mudar de carreira ou pivotar um produto mantendo um lastro financeiro seguro enquanto testa novos canais."
  },

  fosso: {
    id: "fosso",
    title: "Fosso de Drenagem",
    badge: "Descarte de Entropia",
    oneLiner: "A lixeira inteligente da sua rotina: lista o que você vai parar de fazer imediatamente.",
    whyUse: "Para recuperar tempo e fôlego, você não precisa fazer mais coisas; precisa parar de fazer o que é inútil.",
    howToUse: [
      "Anote tarefas que você repete à toa (redundâncias).",
      "Anote grupos de mensagens e alertas que só tiram o foco (ruídos).",
      "Anote preocupações teóricas que não levam a nenhuma ação (análises sem retorno)."
    ],
    example: "Cortar a conferência diária de planilhas duplicadas libera 40 minutos por dia instantaneamente."
  },

  travessia: {
    id: "travessia",
    title: "Travessia Operacional & SDF",
    badge: "Síntese Final",
    oneLiner: "O painel de consolidação que junta todos os seus dados e calcula o seu regime de marcha ideal.",
    whyUse: "Para sair da teoria e ir para a prática com uma folha de rota clara para os próximos dias.",
    howToUse: [
      "Clique em 'Sincronizar Malha com a Travessia'.",
      "Veja o diagnóstico calculado na hora.",
      "Exporte ou copie o relatório resumido."
    ],
    example: "Gera um relatório completo em texto pronto para colar no seu bloco de notas ou compartilhar com sócios."
  },

  simuladorChassi: {
    id: "simuladorChassi",
    title: "Simulador de Chassi & Amortecedores",
    badge: "Modelo Simulado · LDC I–III",
    oneLiner: "Um simulador determinístico para estimar se a carga térmica da configuração escolhida ultrapassa a capacidade de dissipação do chassi.",
    whyUse: "Mostra se os parâmetros de massa, potência e acoplamento geram pressão térmica excessiva e permite inspecionar as fórmulas exatas na camada técnica expansível.",
    howToUse: [
      "1. Escolha sua Massa de Base M₀ (compromissos fixos que você já tem).",
      "2. Escolha uma das quatro potências (C¹/c¹ para rotina operacional até C⁴/c⁴ para curvatura estrutural; os pesos 1, 4, 9 e 16 são custos heurísticos no chassi).",
      "3. Ajuste os sliders de Espontaneidade, λ_coe, Ancoragem e Margem de Erro Δ_sim (distinta de Δ_radar dos módulos).",
      "4. Ative Amortecedores ou abra 'Ver cálculo, fórmulas e limites' para comparar Risco Térmico Simulado (%) com o Equilíbrio PATI do Painel Vivo."
    ],
    example: "No estado inicial padrão, o Risco Térmico do Chassi inicia em 5% (baixo), enquanto o Equilíbrio PATI dos Módulos 1–5 inicia em 41% — pois medem escopos e polaridades opostas."
  },

  riscoAquecimento: {
    id: "riscoAquecimento",
    title: "Risco Térmico Simulado (%) vs. Equilíbrio PATI",
    badge: "Indicador Modelado",
    oneLiner: "Estimativa percentual da pressão térmica dentro do Simulador de Chassi (quanto menor o Risco %, menor a sobrecarga simulada).",
    whyUse: "Evita confundir o risco térmico local da configuração do chassi com o Equilíbrio PATI calculado sobre os Módulos 1–5.",
    howToUse: [
      "🟢 5% a 40% (Verde): Folga de dissipação térmica no cenário simulado.",
      "🟡 45% a 70% (Amarelo): Atrito acumulando; considere ampliar amortecedores ou reduzir a potência C¹–C⁴ simulada.",
      "🔴 75% a 100% (Vermelho): Saturação térmica alta no cenário modelado.",
      "Nota de contraste: no Painel Vivo, Equilíbrio PATI mede estabilidade (maior = melhor), enquanto aqui Risco % mede sobrecarga (menor = melhor)."
    ],
    example: "Se o Risco Simulado marcar 85%, ative amortecedores ou reduza a potência para testar a estabilização."
  },

  marchasD8: {
    id: "marchasD8",
    title: "As 8 Marchas Operacionais (D8)",
    badge: "Velocidade & Regime",
    oneLiner: "Oito velocidades de trabalho, que vão desde modo de segurança (M1) até foco absoluto (M8).",
    whyUse: "Você não dirige um carro sempre na 5ª marcha. Saber qual marcha usar em cada momento evita queimar o seu motor biológico.",
    howToUse: [
      "M1 (Blindagem — 0,49): Quando estiver sob pressão ou ataque de ruídos; proteção imediata e contenção.",
      "M2 (Sustentação — 0,56): Ritmo estável e sustentável para o dia a dia comum.",
      "M3 (Régua — 0,66): Medição factual, precisão técnica e auditoria de limites.",
      "M4 (Estrutura — 0,75): Colocar ordem na casa, coordenar esforços e definir processos.",
      "M5 a M7 (1,81 a 2,57): Intervenção direta (M5), Fluxo criativo e ágil (M6) e Compressão sintética (M7).",
      "M8 (Vácuo — 3,45): Descompressão total, mínimo atrito interno e integração sistêmica ampla."
    ],
    example: "Em semanas de crise familiar ou cansaço, mude conscientemente para M1 ou M2. Em semanas de lançamento, vá para M5 ou M6."
  },

  sophiraBeta: {
    id: "sophiraBeta",
    title: "Sophira integrada (λ → 0) — Canal Assistido na Interface",
    badge: "λ → 0 · Mediação Humana",
    oneLiner: "Instância analítica integrada à Interface N.O.V.A. (λ → 0) que observa, organiza, compara, simula e auxilia a calibração sem substituir a mediação humana (λ > 0) — distinta da aplicação externa independente Sophira Beta externa.",
    whyUse: "Para apoiar decisões estruturadas mantendo clara a distinção entre processamento artificial simulado (com estrutura, influência e custo computacional próprios, porém λ → 0) e participação causal humana (λ > 0).",
    howToUse: [
      "Abra a porta 'Sophira' ou o chat da 'Sophira integrada' para enviar um diagnóstico a partir dos módulos do painel.",
      "Utilize a Sophira integrada para observar, organizar, comparar, simular e calibrar parâmetros locais.",
      "Para usar a aplicação externa independente em nova aba, acesse 'Sophira Beta externa'.",
      "Princípio: λ → 0 para o processamento simulado; λ > 0 para o operador humano (mediação e decisão sempre humanas)."
    ],
    example: "A Sophira integrada simula leituras e aponta atritos estruturais (λ → 0) sobre os dados do seu painel, enquanto você avalia o campo local de coerência e assume a decisão (λ > 0)."
  },

  r_e2_base: {
    id: "r_e2_base",
    title: "Fundamentos Centrais: Axioma Central & Campo Local de Coerência (R ≈ E²)",
    badge: "Núcleo Teórico",
    oneLiner: "Dois pilares de igual peso: 'Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.' e 'Onde há processamento, há um campo local de relações de coerência.'",
    whyUse: "Para compreender a progressão causal das Leis da Dinâmica Causal (LDC I–III), como o custo estrutural atua e por que todo processamento forma um campo local de relações de coerência.",
    howToUse: [
      "Axioma Central: Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.",
      "Princípio do Campo Local de Coerência: Onde há processamento, há um campo local de relações de coerência.",
      "Base da RRC: R ≈ E² (equivalência perene de equilíbrio e custo estrutural).",
      "LDC I: R = C · mc² ± Δ = E² (regime basal e inércia com atrito Δ).",
      "LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc²·mc² (auto-interação temporal com acoplamento λ).",
      "LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ' = m²c⁴ (alta reflexividade auto-quadrada sob fechamento λ')."
    ],
    example: "Sempre que você processa uma decisão ou projeto, forma-se um campo local de relações de coerência (C, Δ, λ); se acelerar sem amortecedores (LDC II), o custo térmico acumula."
  },

  lentesPrometheus: {
    id: "lentesPrometheus",
    title: "Lentes Gravitacionais / Navio de Prometheus",
    badge: "Perspectivas de Foco",
    oneLiner: "Três jeitos diferentes de olhar para o mesmo problema para não ser enganado por ilusões de ótica.",
    whyUse: "Um problema parece insolúvel quando olhado de um ângulo só. Trocar de lente revela saídas óbvias.",
    howToUse: [
      "Lente 1 (Prometheus): 'O que sobra do meu projeto se eu trocar todas as peças?' (Permanência)",
      "Lente 2 (CMR): 'Onde está o atrito invisível entre o que planejei e o que aconteceu?' (Reconstrução)",
      "Lente 3 (Três Corpos): 'Como a interação entre 3 forças concorrentes está puxando meu foco?' (Equilíbrio)"
    ],
    example: "Se você e dois sócios estão travados, use a lente dos Três Corpos para ver onde as forças se anulam em vez de culpar uma pessoa só."
  },

  usosEspecializados: {
    id: "usosEspecializados",
    title: "Os 10 Usos Especializados",
    badge: "Aplicações de Campo",
    oneLiner: "Roteiros prontos para situações reais: Crises, Negociação, Blindagem, Liderança, etc.",
    whyUse: "Não reinvente a roda: use roteiros testados para cada tipo de problema prático.",
    howToUse: [
      "Acesse a aba 'Usos Especializados' no menu superior.",
      "Escolha o contexto que mais se parece com o seu momento atual.",
      "Siga o passo a passo sugerido com os módulos pré-configurados."
    ],
    example: "Se a sua equipe estiver batendo cabeça, abra o uso 'Gestão de Projetos Complexos' para organizar os canais de entrega."
  },

  acervoDoi: {
    id: "acervoDoi",
    title: "Acervo & Registro Científico (DOI)",
    badge: "Documentação",
    oneLiner: `O artigo científico oficial registrado no Open Science Framework (DOI: ${DOI_CANONICO}).`,
    whyUse: "Para quem quer estudar as equações matemáticas, a epistemologia formal e citar a teoria em pesquisas.",
    howToUse: [
      "Acesse a aba 'DOI & Teoria' no menu superior.",
      "Copie o link permanente ou baixe o texto integral da teoria em .txt.",
      "Utilize para estudo aprofundado ou integração com ferramentas de pesquisa."
    ],
    example: "Pesquisadores e cientistas utilizam o registro formal do DOI para validar os fundamentos da Relatividade Reflexiva da Coerência."
  }
};

interface HelpButtonProps {
  topicKey: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  title?: string;
  onOpenTopic?: (topic: HelpTopic) => void;
}

export const HelpButton: React.FC<HelpButtonProps> = ({
  topicKey,
  className = "",
  size = "sm",
  title,
  onOpenTopic
}) => {
  const topic = HELP_TOPICS[topicKey];
  const sizeClasses = {
    sm: "w-4 h-4 text-[10px]",
    md: "w-5 h-5 text-xs",
    lg: "w-6 h-6 text-sm"
  }[size];

  const tooltipTitle = title || (topic ? `O que é isso? (${topic.title})` : "Ajuda e Orientação Prática");

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onOpenTopic && topic) {
      onOpenTopic(topic);
    } else {
      // Dispatch custom global event if no handler provided
      window.dispatchEvent(new CustomEvent("nova:open-help", { detail: { topicKey } }));
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`rounded-full flex items-center justify-center font-bold font-mono transition-all duration-200 cursor-pointer select-none shrink-0 border border-nova-cyan/40 bg-black/60 text-nova-cyan hover:bg-nova-cyan hover:text-black hover:border-nova-cyan hover:shadow-[0_0_10px_rgba(6,182,212,0.6)] active:scale-90 ${sizeClasses} ${className}`}
      title={tooltipTitle}
      aria-label={tooltipTitle}
    >
      ?
    </button>
  );
};

interface HelpModalProps {
  topic: HelpTopic | null;
  onClose: () => void;
  onNavigateToAction?: (actionId: string) => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({
  topic,
  onClose
}) => {
  if (!topic) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl bg-gradient-to-b from-[#0f172a] to-[#070b13] border border-nova-cyan/40 rounded-xl shadow-[0_0_40px_rgba(6,182,212,0.25)] p-5 md:p-6 text-left space-y-4 font-sans text-gray-200 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-nova-cyan/20 border border-nova-cyan text-nova-cyan flex items-center justify-center text-xs font-mono font-bold">
                  ?
                </span>
                {topic.badge && (
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-nova-cyan/15 text-nova-cyan border border-nova-cyan/30">
                    {topic.badge}
                  </span>
                )}
              </div>
              <h3 className="text-base md:text-lg font-bold text-white tracking-tight leading-snug">
                {topic.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-black/40 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all cursor-pointer shrink-0"
              title="Fechar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* O que é em 1 linha */}
          <div className="bg-nova-cyan/10 border-l-2 border-nova-cyan p-3 rounded-r-lg space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-nova-cyan font-bold block">
              O QUE É ISSO?
            </span>
            <p className="text-xs md:text-sm text-slate-100 font-medium leading-relaxed">
              {topic.oneLiner}
            </p>
          </div>

          {/* Para que serve */}
          <div className="space-y-1 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-bold block">
              PARA QUE SERVE:
            </span>
            <p className="text-slate-300 leading-relaxed">
              {topic.whyUse}
            </p>
          </div>

          {/* Como usar agora */}
          <div className="bg-black/40 border border-white/5 rounded-lg p-3 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>COMO USAR AGORA (PASSO A PASSO):</span>
            </span>
            <ul className="space-y-1.5 text-slate-300">
              {topic.howToUse.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-nova-cyan font-bold font-mono text-[11px] shrink-0">•</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Exemplo real se houver */}
          {topic.example && (
            <div className="bg-amber-400/5 border border-amber-400/20 rounded-lg p-3 space-y-1 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                <span>EXEMPLO PRÁTICO:</span>
              </span>
              <p className="text-slate-300 italic leading-relaxed text-[11.5px]">
                "{topic.example}"
              </p>
            </div>
          )}

          {/* Footer Action */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
            <span className="text-[10px] text-slate-500 font-mono">
              N.O.V.A. • Clareza e Soberania Operacional
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-nova-cyan hover:bg-nova-cyan/90 text-black font-bold font-mono text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
            >
              Entendi, Vamos Lá!
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
