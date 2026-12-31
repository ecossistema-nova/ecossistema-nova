import React, { useRef, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  Cpu,
  Filter,
  Layers,
  Shield,
  Sliders,
  Sparkles,
  Target,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { MarchaSymbol } from "./MarchaSymbol";

type AppTab =
  | "home"
  | "modules"
  | "specialized"
  | "wiki"
  | "doi"
  | "criador"
  | "interop"
  | "atlas"
  | "apoiar";

type WikiLayer = "camada1" | "camada2" | "camada3" | "protocols" | "catalog" | "lenses";

export type MarchaId = "M1" | "M2" | "M3" | "M4" | "M5" | "M6" | "M7" | "M8";

export interface MarchasEntryDoorsSectionProps {
  onNavigateToTab: (tab: AppTab) => void;
  onNavigateToStep: (step: number) => void;
  onOpenSpecializedContext: (contextId: string) => void;
  onOpenWikiArticle: (layer: WikiLayer, pageId?: string) => void;
  onExpandAndScroll: (
    elementId: string,
    expandKind:
      | "theory"
      | "simulator"
      | "prometheus"
      | "acronym"
      | "five-modules"
      | "quick-actions"
      | "permanent-rules"
      | "intent-paths"
      | "none"
  ) => void;
  selectedDoorId?: MarchaId | null;
  onSelectDoorId?: (doorId: MarchaId | null) => void;
  onPushReturnPoint?: (originLabel: string) => void;
  embedded?: boolean;
}

interface DoorLinkAction {
  label: string;
  kindLabel: string;
  description: string;
  onClick: () => void;
}

interface MarchaDoorConfig {
  id: MarchaId;
  matrixName: string;
  motorRef: string;
  functionalTitle: string;
  question: string;
  shortDesc: string;
  functionalSummary: string;
  situations: string[];
  accentBorder: string;
  accentBadge: string;
  accentText: string;
  accentBg: string;
  icon: React.ComponentType<{ className?: string }>;
  primaryStartLabel: string;
  onStartPrimary: () => void;
  instruments: DoorLinkAction[];
  crossLinks: Array<{
    label: string;
    note: string;
    onClick: () => void;
  }>;
}

export const MarchasEntryDoorsSection: React.FC<MarchasEntryDoorsSectionProps> = ({
  onNavigateToTab,
  onNavigateToStep,
  onOpenSpecializedContext,
  onOpenWikiArticle,
  onExpandAndScroll,
  selectedDoorId: controlledSelectedDoorId,
  onSelectDoorId,
  onPushReturnPoint,
  embedded = false,
}) => {
  const [localSelectedDoorId, setLocalSelectedDoorId] = useState<MarchaId | null>(null);
  const [showCardSummaries, setShowCardSummaries] = useState<boolean>(false);
  const selectedDoorId =
    controlledSelectedDoorId !== undefined ? controlledSelectedDoorId : localSelectedDoorId;
  const updateSelectedDoorId = (next: MarchaId | null) => {
    if (onSelectDoorId) {
      onSelectDoorId(next);
    } else {
      setLocalSelectedDoorId(next);
    }
  };
  const sectionTopRef = useRef<HTMLElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);

  const doors: MarchaDoorConfig[] = [
    {
      id: "M1",
      matrixName: "Blindagem",
      motorRef: "0,49",
      functionalTitle: "Proteção e Estabilização",
      question: "Preciso proteger meu espaço e controlar o que está entrando no meu sistema.",
      shortDesc:
        "Contenção de excesso, redução de dispersão e defesa do chassi biológico (c¹) sob carga elevada.",
      functionalSummary:
        "Na arquitetura N.O.V.A., M1 (Blindagem) corresponde ao regime de preservação estrutural, expansão mínima e processamento econômico. Sua função é conter vazamentos energéticos, filtrar estímulos externos e restabelecer margem mínima de estabilidade antes de qualquer expansão.",
      situations: [
        "Sobrecarga por múltiplas demandas simultâneas com fadiga física ou mental evidente.",
        "Ruído externo excessivo (interrupções, urgências alheias ou conflitos abertos) exigindo limite claro.",
        "Necessidade de suspender compromissos não essenciais para recuperar base operacional (c¹).",
      ],
      accentBorder: "border-rose-500/35 hover:border-rose-400/75",
      accentBadge: "bg-rose-500/15 border-rose-500/40 text-rose-200",
      accentText: "text-rose-300",
      accentBg: "from-rose-950/25 via-nova-surface to-black/50",
      icon: Shield,
      primaryStartLabel: "Abrir Sala Circular (Contenção & Limites)",
      onStartPrimary: () => {
        onNavigateToTab("modules");
        onNavigateToStep(1);
      },
      instruments: [
        {
          label: "Câmara da Sala Circular (Módulo 2)",
          kindLabel: "Módulo Operacional",
          description: "Separa problemas com lastro real de ruídos que devem entrar em contenção.",
          onClick: () => {
            onNavigateToTab("modules");
            onNavigateToStep(1);
          },
        },
        {
          label: "Esvaziamento do Fosso (Módulo 5)",
          kindLabel: "Módulo Operacional",
          description: "Identifica drenos passivos, tarefas redundantes e massas para suspender ou delegar.",
          onClick: () => {
            onNavigateToTab("modules");
            onNavigateToStep(4);
          },
        },
        {
          label: "Amortecedores & Chassi c¹ (Simulador)",
          kindLabel: "Simulador na Home",
          description: "Visualiza proteção biológica (c¹), margem térmica e amortecedores de reflexividade.",
          onClick: () => onExpandAndScroll("home_simulator", "simulator"),
        },
        {
          label: "Protocolo de Saída N.O.V.A.",
          kindLabel: "Documento #2 · Wiki",
          description: "Procedimento mínimo de entrada/saída segura e contenção inicial de ciclos.",
          onClick: () => onOpenWikiArticle("catalog", "doc-guia-rapido"),
        },
      ],
      crossLinks: [
        {
          label: "10 Usos: Planejamento de Mudanças",
          note: "Roteiro estruturado para resguardar o chassi c¹ durante transições.",
          onClick: () => onOpenSpecializedContext("planejamento_mudancas"),
        },
        {
          label: "Intenção: Realizar análises (PATI)",
          note: "Referência cruzada no bloco Explorar por intenção.",
          onClick: () => onExpandAndScroll("intent-path-analises", "intent-paths"),
        },
      ],
    },
    {
      id: "M2",
      matrixName: "Sustentação",
      motorRef: "0,56",
      functionalTitle: "Equilíbrio e Presença",
      question: "Preciso recuperar equilíbrio, presença e organização das relações.",
      shortDesc:
        "Ritmo operacional estável, observação ativa do campo local e calibragem de atritos cotidianos.",
      functionalSummary:
        "Na matriz N.O.V.A., M2 (Sustentação) representa o regime de equilíbrio operacional, compressão moderada e abertura controlada. Permite sustentar continuidade cotidiana com observação lúcida das relações entre áreas (Tempo, Energia, Saúde, Dinheiro, Relacionamentos e Projeto).",
      situations: [
        "Retomada de cadência após períodos intensos, evitando tanto a estagnação quanto a aceleração brusca.",
        "Desalinhamento perceptível entre trabalho, saúde e vínculos que pede leitura comparativa sem ruptura.",
        "Necessidade de manter rotina sustentável e presença ativa no campo local de coerência.",
      ],
      accentBorder: "border-emerald-500/35 hover:border-emerald-400/75",
      accentBadge: "bg-emerald-500/15 border-emerald-500/40 text-emerald-200",
      accentText: "text-emerald-300",
      accentBg: "from-emerald-950/25 via-nova-surface to-black/50",
      icon: Activity,
      primaryStartLabel: "Mapear Atritos no Radar Δ (Módulo 1)",
      onStartPrimary: () => {
        onNavigateToTab("modules");
        onNavigateToStep(0);
      },
      instruments: [
        {
          label: "Radar Delta Δ (Módulo 1)",
          kindLabel: "Módulo Operacional",
          description: "Quantifica atritos em 6 dimensões vitais para localizar desequilíbrios de base.",
          onClick: () => {
            onNavigateToTab("modules");
            onNavigateToStep(0);
          },
        },
        {
          label: "Lente CMR (Compatibilidade Métrica Ressonante)",
          kindLabel: "Lente Gravitacional",
          description: "Observa como o atrito e a diferença operam nas relações sem gerar ruptura.",
          onClick: () => onOpenWikiArticle("lenses", "lente-cmr"),
        },
        {
          label: "Regra Universal de Coerência",
          kindLabel: "Conceito · Wiki Camada 1",
          description: "Pergunta prática de sintonização para identificar o regime ativo no momento.",
          onClick: () => onOpenWikiArticle("camada1", "regra-universal-coerencia"),
        },
        {
          label: "Amortecedores e Função do Erro",
          kindLabel: "Wiki Camada 2 · Campo",
          description: "Elementos que absorvem o excedente de reflexividade e preservam plasticidade sem rigidez.",
          onClick: () => onOpenWikiArticle("camada2", "amortecedores-reflexividade"),
        },
      ],
      crossLinks: [
        {
          label: "Princípio do Campo Local de Coerência (Wiki)",
          note: "Fundamento sobre relações locais e compatibilidade.",
          onClick: () => onOpenWikiArticle("camada1", "principio-campo-local-coerencia"),
        },
        {
          label: "10 Usos: Gestão de Projetos Complexos",
          note: "Aplicação de cadência sustentável (M2) e coordenação.",
          onClick: () => onOpenSpecializedContext("gestao_projetos_complexos"),
        },
        {
          label: "10 Usos: Educação e Formação",
          note: "Ritmo pedagógico contínuo (M2) calibrado à carga cognitiva.",
          onClick: () => onOpenSpecializedContext("educacao_formacao"),
        },
        {
          label: "Intenção: Observar sistemas",
          note: "Referência cruzada para leitura de campo e compatibilidade CMR.",
          onClick: () => onExpandAndScroll("intent-path-observar", "intent-paths"),
        },
      ],
    },
    {
      id: "M3",
      matrixName: "Régua",
      motorRef: "0,66",
      functionalTitle: "Organização e Execução",
      question: "Preciso organizar uma situação e transformar complexidade em execução.",
      shortDesc:
        "Precisão técnica, recorte lógico objetivo e conversão de variáveis dispersas em etapas claras.",
      functionalSummary:
        "Na matriz N.O.V.A., M3 (Régua) é o regime de precisão técnica, lógica rigorosa, baixa abstração e resolução cirúrgica. Atua impondo critério operacional sobre demandas difusas para transformar análise em sequência executável.",
      situations: [
        "Muitas ideias ou frentes abertas sem critério claro de prioridade e entrega.",
        "Necessidade de especificar requisitos, auditar decisões ou estruturar um fluxo passo a passo.",
        "Momento de reduzir ambiguidade narrativa e executar verificações objetivas.",
      ],
      accentBorder: "border-sky-500/35 hover:border-sky-400/75",
      accentBadge: "bg-sky-500/15 border-sky-500/40 text-sky-200",
      accentText: "text-sky-300",
      accentBg: "from-sky-950/25 via-nova-surface to-black/50",
      icon: Target,
      primaryStartLabel: "Iniciar Pipeline PATI (5 Módulos)",
      onStartPrimary: () => {
        onNavigateToTab("modules");
        onNavigateToStep(0);
      },
      instruments: [
        {
          label: "PATI — Protocolo de Análise Topológica Informacional (5 módulos)",
          kindLabel: "Módulos 1–5",
          description: "Conduz do mapeamento de atrito Δ até a definição objetiva de cortes e execução.",
          onClick: () => {
            onNavigateToTab("modules");
            onNavigateToStep(0);
          },
        },
        {
          label: "Protocolo F.A.S.E. (Arquitetura Sistêmica)",
          kindLabel: "Protocolo · Wiki",
          description: "Método procedimental de atuação para estruturar variáveis e execução.",
          onClick: () => onOpenWikiArticle("protocols", "proto-fase"),
        },
        {
          label: "Quatro Potências (C¹–C⁴) / Habilidades Condicionadas (c¹–c⁴)",
          kindLabel: "Wiki Camada 2 · Topologia",
          description: "Diferencia a potência operacional (C¹/c¹) da simbólica (C²/c²) e da reflexiva (C³/c³).",
          onClick: () => onOpenWikiArticle("camada2", "habilidades-condicionadas"),
        },
        {
          label: "Protocolo SOPHIRA (c²)",
          kindLabel: "Protocolo · Wiki",
          description: "Algoritmo de economia de esforço para colapsar impasses em proposição, pergunta e ação.",
          onClick: () => onOpenWikiArticle("protocols", "proto-sophira"),
        },
        {
          label: "10 Usos: Análise de Projetos",
          kindLabel: "Aplicação de Campo",
          description: "Roteiro de escopo, prazos e eliminação de redundâncias (recomenda M3).",
          onClick: () => onOpenSpecializedContext("analise_projetos"),
        },
        {
          label: "10 Usos: Análise de Decisões",
          kindLabel: "Aplicação de Campo",
          description: "Arbitragem objetiva de trade-offs, riscos e custos (recomenda M3).",
          onClick: () => onOpenSpecializedContext("analise_decisoes"),
        },
      ],
      crossLinks: [
        {
          label: "10 Usos: Desenvolvimento de Produtos",
          note: "Especificação técnica, requisitos e remoção de atrito (recomenda M3).",
          onClick: () => onOpenSpecializedContext("desenvolvimento_produtos"),
        },
        {
          label: "Guia de Leitura Operacional (Doc #3)",
          note: "Admissão linear e caminho mínimo de leitura do ecossistema.",
          onClick: () => onOpenWikiArticle("catalog", "doc-guia-leitura"),
        },
        {
          label: "Intenção: Realizar análises",
          note: "Percurso complementar para triagem PATI em 5 módulos.",
          onClick: () => onExpandAndScroll("intent-path-analises", "intent-paths"),
        },
      ],
    },
    {
      id: "M4",
      matrixName: "Estrutura",
      motorRef: "0,75",
      functionalTitle: "Leitura de Campo e Intervenção",
      question: "Preciso compreender o campo, identificar movimentos e decidir onde intervir.",
      shortDesc:
        "Coordenação de sistemas, leitura multipolar de vínculos e escolha consciente do ponto de alavanca.",
      functionalSummary:
        "Na matriz N.O.V.A., M4 (Estrutura) corresponde à coordenação de sistemas, organização de campo e definição de prioridades. Favorece enxergar onde forças, dependências e pontos de acoplamento se cruzam antes de intervir.",
      situations: [
        "Cenário envolvendo múltiplas pessoas, equipes ou frentes interdependentes com interesses concorrentes.",
        "Dúvida sobre qual nó do sistema sustenta o problema e qual ponto permite mudança real.",
        "Necessidade de mapear invariantes, pontes e fixadores antes de redirecionar esforços.",
      ],
      accentBorder: "border-indigo-500/35 hover:border-indigo-400/75",
      accentBadge: "bg-indigo-500/15 border-indigo-500/40 text-indigo-200",
      accentText: "text-indigo-300",
      accentBg: "from-indigo-950/25 via-nova-surface to-black/50",
      icon: Compass,
      primaryStartLabel: "Abrir Malha dos 12 Pontos (Módulo 4)",
      onStartPrimary: () => {
        onNavigateToTab("modules");
        onNavigateToStep(3);
      },
      instruments: [
        {
          label: "Espelho da Malha dos 12 Pontos (Módulo 4)",
          kindLabel: "Módulo Operacional",
          description: "Mapeia 6 Fixadores de lastro e 6 Pontes de projeção para localizar alavancas.",
          onClick: () => {
            onNavigateToTab("modules");
            onNavigateToStep(3);
          },
        },
        {
          label: "Lente dos Três Corpos",
          kindLabel: "Lente Gravitacional · Wiki",
          description: "Observa múltiplos centros de influência coexistindo sob distribuição de coerência (C) e λ.",
          onClick: () => onOpenWikiArticle("lenses", "lente-tres-corpos"),
        },
        {
          label: "Atlas N.O.V.A. — 50 Pontos em 5 Grupos",
          kindLabel: "Cartografia Completa",
          description: "Localiza o ponto exato do fenômeno nos campos Energético, Vital, Interior, Coletivo e Cósmico.",
          onClick: () => onNavigateToTab("atlas"),
        },
        {
          label: "Bloco de Lentes na Home (Prometheus, CMR, 3 Corpos)",
          kindLabel: "Leitura Focal na Home",
          description: "Compara os modos focais de leitura dentro da própria página inicial.",
          onClick: () => onExpandAndScroll("bloco_prometheus", "prometheus"),
        },
      ],
      crossLinks: [
        {
          label: "Intenção: Observar sistemas",
          note: "Acesso complementar agrupado em II. Observar e Analisar.",
          onClick: () => onExpandAndScroll("intent-path-observar", "intent-paths"),
        },
        {
          label: "12 Pontos de Acoplamento Reflexivo (Wiki)",
          note: "Definição detalhada dos nós estruturais I.1–I.6 e II.1–II.6.",
          onClick: () => onOpenWikiArticle("camada2", "doze-pontos"),
        },
      ],
    },
    {
      id: "M5",
      matrixName: "Intervenção",
      motorRef: "1,81",
      functionalTitle: "Criação e Expansão",
      question: "Preciso construir algo e ampliar minhas possibilidades de atuação.",
      shortDesc:
        "Deslocamento direcionado de regime, alocação consciente de energia e execução com custo assumido.",
      functionalSummary:
        "Na matriz N.O.V.A., M5 (Intervenção) marca a atuação de alta densidade, foco em execução e transferência de coerência para deslocar um estado atual. Exige lucidez sobre o custo estrutural (Δ) e calibragem do chassi para expandir sem ruptura.",
      situations: [
        "Passagem da análise para construção ativa de projeto, produto, mudança ou entrega de impacto.",
        "Necessidade de romper inércia e direcionar energia (∇) assumindo o custo térmico correspondente.",
        "Expansão de atuação que requer verificar se o chassi suporta a carga da potência selecionada (C¹–C⁴ / c¹–c⁴).",
      ],
      accentBorder: "border-purple-500/35 hover:border-purple-400/75",
      accentBadge: "bg-purple-500/15 border-purple-500/40 text-purple-200",
      accentText: "text-purple-300",
      accentBg: "from-purple-950/25 via-nova-surface to-black/50",
      icon: Zap,
      primaryStartLabel: "Abrir Travessia Operacional (Módulo 6)",
      onStartPrimary: () => {
        onNavigateToTab("modules");
        onNavigateToStep(5);
      },
      instruments: [
        {
          label: "Travessia Operacional & SDF (Módulo 6)",
          kindLabel: "Módulo Operacional",
          description: "Consolida diagnósticos e organiza a transição prática para atuação direta.",
          onClick: () => {
            onNavigateToTab("modules");
            onNavigateToStep(5);
          },
        },
        {
          label: "Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴)",
          kindLabel: "Simulador na Home",
          description: "Permite testar massa M₀, vetores λ e custo térmico antes de ampliar carga.",
          onClick: () => onExpandAndScroll("home_simulator", "simulator"),
        },
        {
          label: "Protocolo MPW — Alocação Direcional de Energia",
          kindLabel: "Protocolo · Wiki",
          description: "Orienta o direcionamento de esforço útil evitando dispersão por frentes paralelas.",
          onClick: () => onOpenWikiArticle("protocols", "proto-mpw"),
        },
        {
          label: "Travessia (W.) — Troca de Regimes",
          kindLabel: "Wiki Camada 2 · Campo",
          description: "Fundamento da travessia como deslocamento deliberado de regime sob custo estrutural.",
          onClick: () => onOpenWikiArticle("camada2", "travessia"),
        },
        {
          label: "10 Usos: Análise de Decisões",
          kindLabel: "Aplicação de Campo",
          description: "Roteiro para tomar decisão e selar transição sem hesitação paralisante (recomenda M5).",
          onClick: () => onOpenSpecializedContext("analise_decisoes"),
        },
        {
          label: "10 Usos: Planejamento de Mudanças",
          kindLabel: "Aplicação de Campo",
          description: "Roteiro para conduzir o movimento de transição de fase no momento oportuno (recomenda M5).",
          onClick: () => onOpenSpecializedContext("planejamento_mudancas"),
        },
      ],
      crossLinks: [
        {
          label: "Intenção: Utilizar instrumentos",
          note: "Referência cruzada em III. Operar e Aplicar.",
          onClick: () => onExpandAndScroll("intent-path-instrumentos", "intent-paths"),
        },
      ],
    },
    {
      id: "M6",
      matrixName: "Fluxo",
      motorRef: "2,42",
      functionalTitle: "Fluxo Criativo",
      question: "Preciso explorar ideias, criar conexões e desenvolver possibilidades.",
      shortDesc:
        "Expansão controlada de associações, escrita e experimentação criativa preservando identidade.",
      functionalSummary:
        "Na matriz N.O.V.A., M6 (Fluxo) caracteriza a expansão controlada, síntese acelerada e geração de novas estruturas e conexões. Admite maior plasticidade adaptativa enquanto mantém referência ao invariante que sustenta o processo.",
      situations: [
        "Desenvolvimento de escrita, pesquisa exploratória, arquitetura conceitual ou prototipagem de ideias.",
        "Momento de conectar domínios distintos para gerar novas formulações ou soluções.",
        "Exploração criativa assistida que precisa preservar autoria e sentido ao transformar formas.",
      ],
      accentBorder: "border-fuchsia-500/35 hover:border-fuchsia-400/75",
      accentBadge: "bg-fuchsia-500/15 border-fuchsia-500/40 text-fuchsia-200",
      accentText: "text-fuchsia-300",
      accentBg: "from-fuchsia-950/25 via-nova-surface to-black/50",
      icon: Sparkles,
      primaryStartLabel: "Abrir Uso: Processos Criativos (10 Usos)",
      onStartPrimary: () => onOpenSpecializedContext("processos_criativos"),
      instruments: [
        {
          label: "10 Usos: Processos Criativos",
          kindLabel: "Aplicação de Campo",
          description: "Trilha para criação autoral, superação de bloqueios e síntese artística (recomenda M6).",
          onClick: () => onOpenSpecializedContext("processos_criativos"),
        },
        {
          label: "10 Usos: Desenvolvimento de Produtos",
          kindLabel: "Aplicação de Campo",
          description: "Roteiro para concepção, iteração e lançamento de novas capacidades (recomenda M6).",
          onClick: () => onOpenSpecializedContext("desenvolvimento_produtos"),
        },
        {
          label: "Pedra de Prometheus (Lente de Continuidade)",
          kindLabel: "Lente Gravitacional · Wiki",
          description: "Ajuda a inovar e transformar formas sem perder a identidade nuclear do projeto.",
          onClick: () => onOpenWikiArticle("lenses", "lente-prometheus"),
        },
        {
          label: "Axioma do Navio de Prometheus",
          kindLabel: "Wiki Camada 1 · Axioma",
          description: "Fundamenta a renovação criativa e estilística das formas preservando invariantes estruturais.",
          onClick: () => onOpenWikiArticle("camada1", "estruturas-vs-formas"),
        },
      ],
      crossLinks: [
        {
          label: "Atlas N.O.V.A. (Geometrias e Pontos)",
          note: "Referência para mapear conexões entre campos distintos.",
          onClick: () => onNavigateToTab("atlas"),
        },
        {
          label: "Intenção: Observar sistemas",
          note: "Percurso complementar com Lente Pedra de Prometheus.",
          onClick: () => onExpandAndScroll("intent-path-observar", "intent-paths"),
        },
        {
          label: "Recurso transversal: Utilize com sua IA",
          note: "Acesso transversal do ecossistema para exportar contexto a IAs externas (não específico de M6).",
          onClick: () => onNavigateToTab("interop"),
        },
      ],
    },
    {
      id: "M7",
      matrixName: "Compressão",
      motorRef: "2,57",
      functionalTitle: "Compressão e Convergência",
      question: "Preciso sintetizar informações, identificar invariantes e encontrar convergência.",
      shortDesc:
        "Colapso de complexidade narrativa, extração de invariantes e fechamento reflexivo claro.",
      functionalSummary:
        "Na matriz N.O.V.A., M7 (Compressão) opera o colapso de complexidades, síntese profunda e convergência rápida. Reduz excesso de dados dispersos até restarem apenas as relações invariantes e os operadores essenciais do cenário.",
      situations: [
        "Excesso de anotações, análises longas ou informações fragmentadas sem linha conclusiva.",
        "Necessidade de destilar hipóteses, equações ou princípios em síntese operacional enxuta.",
        "Fechamento de ciclo investigativo para identificar o que é invariante e o que é ruído.",
      ],
      accentBorder: "border-cyan-500/35 hover:border-cyan-400/75",
      accentBadge: "bg-cyan-500/15 border-cyan-500/40 text-cyan-200",
      accentText: "text-cyan-300",
      accentBg: "from-cyan-950/25 via-nova-surface to-black/50",
      icon: Filter,
      primaryStartLabel: "Abrir Compressor de Complexidade (Módulo 3)",
      onStartPrimary: () => {
        onNavigateToTab("modules");
        onNavigateToStep(2);
      },
      instruments: [
        {
          label: "Compressor de Complexidade (Módulo 3)",
          kindLabel: "Módulo Operacional",
          description: "Condensa relatos extensos em síntese axiomática operável e invariantes.",
          onClick: () => {
            onNavigateToTab("modules");
            onNavigateToStep(2);
          },
        },
        {
          label: "Teoria N.O.V.A. & Resoluções LDC I–III",
          kindLabel: "Núcleo Teórico na Home",
          description: "Mostra como a mesma estrutura causal converge de R = E² até R(t)².",
          onClick: () => onExpandAndScroll("bloco_teoria", "theory"),
        },
        {
          label: "Protocolo de Auditoria de Carga (PAC)",
          kindLabel: "Protocolo · Wiki",
          description: "Verifica densidade de carga e convergência antes do fechamento reflexivo (λ').",
          onClick: () => onOpenWikiArticle("protocols", "proto-pac"),
        },
        {
          label: "Catálogo DOI — 12 Documentos Indexados",
          kindLabel: "Acervo Científico",
          description: "Acesso direto às sínteses formais e ao Documento Matriz do ecossistema.",
          onClick: () => onNavigateToTab("doi"),
        },
      ],
      crossLinks: [
        {
          label: "Formalizações Completas LDC I–III (Wiki Camada 3)",
          note: "Detalhamento das três resoluções e do fechamento λ'.",
          onClick: () => onOpenWikiArticle("camada3", "formalizacoes-completas"),
        },
        {
          label: "10 Usos: Pesquisa e Investigação",
          note: "Síntese de hipóteses, evidências e relatórios (recomenda M7).",
          onClick: () => onOpenSpecializedContext("pesquisa_investigacao"),
        },
        {
          label: "Intenção: Aprofundar documentos",
          note: "Referência cruzada em I. Compreender.",
          onClick: () => onExpandAndScroll("intent-path-documentos", "intent-paths"),
        },
      ],
    },
    {
      id: "M8",
      matrixName: "Vácuo",
      motorRef: "3,45",
      functionalTitle: "Integração Sistêmica e Redução de Atrito",
      question: "Preciso integrar processos, reduzir atritos e recuperar continuidade sistêmica.",
      shortDesc:
        "Sincronização de fluxos desacoplados, eliminação de atrito redundante e visão global contínua.",
      functionalSummary:
        "Na matriz N.O.V.A., M8 (Vácuo) descreve integração sistêmica ampliada, visão estrutural de conjunto e redução máxima de atrito interno redundante. Não representa 'superioridade' sobre M1–M7: é pertinente quando a necessidade central é sincronizar processos já estruturados.",
      situations: [
        "Múltiplos subsistemas ou rotinas funcionando isoladamente, gerando retrabalho e perda nas interfaces.",
        "Busca de continuidade entre leitura teórica, protocolo operacional e implementação técnica.",
        "Otimização de fluxo assíncrono e alinhamento de fase para diminuir fricção recorrente.",
      ],
      accentBorder: "border-teal-500/35 hover:border-teal-400/75",
      accentBadge: "bg-teal-500/15 border-teal-500/40 text-teal-200",
      accentText: "text-teal-300",
      accentBg: "from-teal-950/25 via-nova-surface to-black/50",
      icon: Wind,
      primaryStartLabel: "Abrir Projeto SDF + CAC & Arquitetura",
      onStartPrimary: () => onOpenWikiArticle("catalog", "doc-projeto-sdf"),
      instruments: [
        {
          label: "Projeto SDF + Calculadora CAC (Sincronizador de Fase)",
          kindLabel: "Documento #11 · Wiki",
          description: "Materialização técnica para sincronização de fase e redução de atrito sistêmico.",
          onClick: () => onOpenWikiArticle("catalog", "doc-projeto-sdf"),
        },
        {
          label: "Protocolo da Sala Circular & SDF",
          kindLabel: "Protocolo · Wiki",
          description: "Integração operacional entre contenção, fase e continuidade sistêmica.",
          onClick: () => onOpenWikiArticle("protocols", "proto-sala-circular-ops"),
        },
        {
          label: "Relação entre as Lentes (Prometheus, CMR, 3 Corpos)",
          kindLabel: "Lentes · Wiki",
          description: "Uso integrado das três perspectivas para leitura contínua sem reducionismo.",
          onClick: () => onOpenWikiArticle("lenses", "lente-relacao"),
        },
        {
          label: "10 Usos: Arquitetura de Sistemas",
          kindLabel: "Aplicação de Campo",
          description: "Roteiro de desacoplamento, contratos de serviço e fluxos assíncronos (recomenda M8).",
          onClick: () => onOpenSpecializedContext("arquitetura_sistemas"),
        },
        {
          label: "APIs Públicas & Interoperabilidade",
          kindLabel: "Implementação · API",
          description: "Endpoints REST e pacotes de contexto público para integração com sistemas e IAs.",
          onClick: () => onNavigateToTab("interop"),
        },
      ],
      crossLinks: [
        {
          label: "Síntese de Regimes Físicos no Modelo λCΔR (Doc #12)",
          note: "Panorama completo dos regimes e transições sem hierarquia moral.",
          onClick: () => onOpenWikiArticle("catalog", "doc-sintese-regimes"),
        },
        {
          label: "Princípio do Ovo e da Galinha (Erro da Hierarquia)",
          note: "Por que R, R(t), R(t)² e as Marchas são complementares, não hierárquicas.",
          onClick: () => onOpenWikiArticle("camada1", "principio-ovo-galinha"),
        },
        {
          label: "Intenção: Aplicações computacionais",
          note: "Referência cruzada para SDF + CAC, endpoints públicos e interoperabilidade.",
          onClick: () => onExpandAndScroll("intent-path-computacional", "intent-paths"),
        },
      ],
    },
  ];

  const selectedDoor = doors.find((d) => d.id === selectedDoorId) || null;

  const handleSelectDoor = (doorId: MarchaId) => {
    const next = selectedDoorId === doorId ? null : doorId;
    updateSelectedDoorId(next);
    if (next !== null) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 60);
    }
  };

  const handleReturnToDoors = () => {
    updateSelectedDoorId(null);
    setTimeout(() => {
      sectionTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const handleCloseDoorToCard = (doorId: MarchaId) => {
    updateSelectedDoorId(null);
    setTimeout(() => {
      const doorEl = document.getElementById(`marcha-door-${doorId}`);
      if (doorEl) {
        doorEl.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        sectionTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  };

  return (
    <section
      id="home-eight-doors"
      ref={sectionTopRef}
      className={
        embedded
          ? "scroll-mt-24 space-y-4"
          : "scroll-mt-24 bg-[#071313]/90 border border-emerald-500/25 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl"
      }
    >
      {/* Cabeçalho da Seção */}
      <div className="space-y-2 border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Compass className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>8 Portas de Entrada · Regimes Operacionais (M1–M8)</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            Não-hierárquicas · M8 não é superior a M1
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
            Cada Marcha calibra o regime operacional (motor normalizado 0,49 a 3,45 — distinto de λ e λ′) para operar os 5 módulos de triagem e o Simulador. Selecione uma porta para ver seus instrumentos vinculados:
          </p>

          <button
            id="marchas-toggle-summaries"
            type="button"
            aria-pressed={showCardSummaries}
            onClick={() => setShowCardSummaries((prev) => !prev)}
            className="min-h-[36px] self-start md:self-auto px-3 py-1.5 rounded-lg bg-slate-950/55 hover:bg-white/[0.06] border border-white/15 text-[11px] font-mono text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            {showCardSummaries ? (
              <ChevronUp className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            )}
            <span>{showCardSummaries ? "Ocultar resumos" : "Mostrar resumos"}</span>
          </button>
        </div>
      </div>

      {/* Grade compacta responsiva: 2 cols (mobile), 4 cols (lg+) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {doors.map((door) => {
          const Icon = door.icon;
          const isSelected = selectedDoorId === door.id;
          return (
            <div
              key={door.id}
              id={`marcha-door-${door.id}`}
              className={`scroll-mt-24 rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-colors min-w-0 ${
                isSelected
                  ? `ring-1 ring-emerald-400/70 border-emerald-400 bg-gradient-to-br ${door.accentBg}`
                  : "bg-[#091315]/75 border-white/10 hover:border-emerald-400/40 hover:bg-[#0d191c]"
              }`}
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <MarchaSymbol id={door.id} size="md" className="!w-10 !h-10 sm:!w-12 sm:!h-12" />
                    <div className="flex flex-col items-start gap-0.5 min-w-0">
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-mono font-bold uppercase tracking-wider ${door.accentBadge}`}
                      >
                        <Icon className="w-3 h-3 shrink-0" />
                        <span>{door.id}</span>
                      </span>
                      <span
                        className="text-[10px] font-mono text-slate-400 truncate tabular-nums"
                        title={`Motor normalizado na matriz: ${door.matrixName} (~${door.motorRef}, distinto de λ e λ′)`}
                      >
                        motor ~{door.motorRef}
                      </span>
                    </div>
                  </div>
                </div>

                <h4 className={`text-xs sm:text-[13px] font-display font-bold leading-snug ${isSelected ? door.accentText : "text-white"}`}>
                  {door.functionalTitle}
                </h4>

                <p className="text-[11px] text-slate-200/95 leading-snug">
                  “{door.question}”
                </p>

                {(showCardSummaries || isSelected) && (
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans pt-1 border-t border-white/10">
                    {door.shortDesc}
                  </p>
                )}
              </div>

              <button
                type="button"
                aria-expanded={isSelected}
                aria-controls="marcha-door-detail"
                onClick={() => handleSelectDoor(door.id)}
                className={`w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border text-[11px] font-mono font-bold flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-emerald-500/20 border-emerald-400 text-white"
                    : "bg-black/30 hover:bg-white/[0.06] border-white/10 hover:border-emerald-400/45 text-slate-200 hover:text-white"
                }`}
              >
                <span className="truncate">{isSelected ? "Recolher" : "Abrir porta"}</span>
                <ArrowRight
                  className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                    isSelected ? "rotate-90 text-emerald-300" : "text-emerald-300"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Área de aprofundamento contextualizada (sob demanda) */}
      {selectedDoor && (
        <div
          id="marcha-door-detail"
          ref={detailRef}
          className="scroll-mt-24 rounded-xl bg-[#0a1618]/95 border border-emerald-400/35 p-5 sm:p-6 space-y-5 shadow-xl"
        >
          {/* 1. Marcha selecionada + botão retornar + disclaimer não-diagnóstico */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-start gap-3 min-w-0">
              <MarchaSymbol id={selectedDoor.id} size="lg" className="mt-0.5" />
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[11px] font-mono font-bold uppercase tracking-wider ${selectedDoor.accentBadge}`}
                  >
                    <selectedDoor.icon className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {selectedDoor.id} — {selectedDoor.functionalTitle}
                    </span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    Matriz: {selectedDoor.matrixName} (motor ~{selectedDoor.motorRef} · distinto de λ e λ′)
                  </span>
                </div>

              <p className="text-[11px] font-mono text-amber-200/90 leading-relaxed">
                Nota de orientação: selecionar esta porta representa apenas uma intenção inicial de
                exploração — não constitui diagnóstico automático nem definição da marcha operacional
                real (que depende de leitura sob critérios e soberania λ &gt; 0).
              </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleReturnToDoors}
                className="min-h-[44px] px-3.5 py-2 rounded-lg bg-black/60 hover:bg-slate-900 border border-nova-border hover:border-nova-cyan text-xs font-mono font-bold text-slate-200 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                <span>Voltar às 8 entradas</span>
              </button>
              <button
                type="button"
                aria-label="Fechar detalhes da marcha"
                onClick={() => handleCloseDoorToCard(selectedDoor.id)}
                className="min-h-[44px] min-w-[44px] p-2 rounded-lg bg-black/60 hover:bg-white/10 border border-nova-border text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2. Explicação funcional + 3. Situações pertinentes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950/45 border border-white/10 space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
                Explicação Funcional Resumida
              </h4>
              <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                {selectedDoor.functionalSummary}
              </p>
            </div>

            <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950/45 border border-white/10 space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
                Situações em que esta Entrada é Pertinente
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
                {selectedDoor.situations.map((sit, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-purple-300 font-bold shrink-0">•</span>
                    <span>{sit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4 & 5. Instrumentos N.O.V.A. existentes relacionados + Links diretos */}
          <div className="space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>Instrumentos, Módulos e Documentos N.O.V.A. Pertinentes</span>
              </h4>
              <span className="text-[11px] font-sans text-slate-400">
                Nenhum instrumento é executado automaticamente — escolha o recurso que deseja abrir
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {selectedDoor.instruments.map((inst) => (
                <button
                  key={inst.label}
                  type="button"
                  onClick={() => {
                    onPushReturnPoint?.(`Porta ${selectedDoor.id} (${selectedDoor.matrixName})`);
                    inst.onClick();
                  }}
                  className="min-h-[68px] p-3.5 rounded-lg bg-white/[0.03] hover:bg-emerald-950/30 border border-white/10 hover:border-emerald-400/45 text-left flex flex-col justify-between gap-1.5 transition-colors cursor-pointer group"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 w-full">
                    <span className="text-xs font-bold text-white group-hover:text-emerald-200 transition-colors">
                      {inst.label}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-300/90 shrink-0">
                      {inst.kindLabel} →
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{inst.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Referências cruzadas opcionais + 6. Ação para iniciar exploração + 7. Retorno */}
          <div className="pt-3 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {selectedDoor.crossLinks.map((lnk) => (
                <button
                  key={lnk.label}
                  type="button"
                  onClick={() => {
                    onPushReturnPoint?.(`Porta ${selectedDoor.id} (${selectedDoor.matrixName})`);
                    lnk.onClick();
                  }}
                  title={lnk.note}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/15 text-[11px] font-mono text-slate-200 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                  <span>{lnk.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleReturnToDoors}
                className="min-h-[44px] px-4 py-2 rounded-lg bg-black/50 hover:bg-white/10 border border-nova-border text-xs font-mono font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Voltar às 8 entradas
              </button>
              <button
                type="button"
                onClick={() => {
                  onPushReturnPoint?.(`Porta ${selectedDoor.id} (${selectedDoor.matrixName})`);
                  selectedDoor.onStartPrimary();
                }}
                className="min-h-[44px] px-4 py-2.5 rounded-lg bg-nova-cyan/20 hover:bg-nova-cyan/30 border border-nova-cyan text-white text-xs font-mono font-bold flex items-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                <span>{selectedDoor.primaryStartLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rodapé informativo discreto de não-hierarquia e preservação */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-nova-border/40 text-[11px] text-slate-400">
        <span>
          Cada marcha representa uma configuração operacional possível (M1–M8), sem escala de valor
          pessoal ou etapas obrigatórias.
        </span>
        <button
          type="button"
          onClick={() => {
            onPushReturnPoint?.("8 Portas de Entrada (M1–M8)");
            onExpandAndScroll("home_simulator", "simulator");
          }}
          className="text-left sm:text-right font-mono font-semibold text-nova-cyan hover:text-white transition-colors cursor-pointer shrink-0 flex items-center gap-1.5"
        >
          <Cpu className="w-3.5 h-3.5 shrink-0" />
          <span>Ver simulador de chassi e matriz completa →</span>
        </button>
      </div>
    </section>
  );
};
