/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef, lazy, Suspense } from "react";
import { 
  ShieldAlert, 
  Zap, 
  Compass, 
  ArrowLeft,
  RefreshCw, 
  Download, 
  Cpu, 
  Activity, 
  HelpCircle, 
  Layers, 
  RotateCcw,
  CheckCircle2,
  Sliders,
  BookOpen,
  FileText,
  ExternalLink,
  MessageSquare,
  Send,
  X,
  Sparkles,
  Bot,
  User,
  Copy,
  Check,
  Search,
  Database,
  Bookmark,
  Loader2,
  Anchor,
  TrendingUp,
  Gauge,
  BarChart3,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Heart,
  Wrench,
  AlertTriangle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { NovaInputState, NovaAnalysisResponse, RadarDeltaInputs, SavedScenario } from "./types";
import { NovaLogo } from "./components/NovaLogo";
import { BRAND_ASSETS } from "./config/brandAssets";
import { MATRIX_SOURCE_VERSION, MESH12_FIXADORES, MESH12_PONTES } from "./data/mesh12Catalog";
import { LENS_SEALS_BANNER, getLensSealByWikiId } from "./data/lensSealsCatalog";
import { PermanentRules } from "./components/PermanentRules";
import { RadarChart } from "./components/RadarChart";
import { CognitiveMatrix } from "./components/CognitiveMatrix";
import { CAMADA_1_TERMS, CAMADA_2_TERMS, CAMADA_3_TERMS, CAMADA_PROTOCOLS_TERMS, CATALOGO_TERMS, LENTES_TERMS, WikiPage } from "./wikiData";
import { PerfilOperacionalForm } from "./components/PerfilOperacionalForm";
import { ModuladorChassi } from "./components/ModuladorChassi";
import { ContextoEspecializadoSelector } from "./components/ContextoEspecializadoSelector";
import { SobreCriador } from "./components/SobreCriador";
import { SharedInteropContextExporter } from "./components/SharedInteropContextExporter";
import { resolvePublicCanonicalUrl } from "./interopData";
import { queryAtlasEngine } from "./services/atlasEngine";
import { DynamicApiResponseLayout } from "./components/DynamicApiResponseLayout";
import { identifyRelatedDocuments, RelatedDocument } from "./relatedDocsHelper";
import {
  DOI_CANONICO,
  DOI_URL,
  OSF_PROJETO_ID,
  OSF_PROJETO_URL,
  OSF_PROJETO_OVERVIEW_URL,
  getOsfDocumentUrl,
  LICENCAS_RESUMO_TEXTO
} from "./config/doiConfig";
import { HelpModal, HelpButton, HELP_TOPICS, HelpTopic } from "./components/HelpModal";
import { GuiaAcoesRapidas } from "./components/GuiaAcoesRapidas";
import {
  EcosystemOverviewPanel,
  EpistemicFoundationsSection,
  DeepenAndApplyHub,
  HomeExplorePanel,
  HomeDeepPanel04,
  HomeDeepPanel05,
} from "./components/EcosystemOverviewPanel";
import { MarchasEntryDoorsSection, MarchaId } from "./components/MarchasEntryDoorsSection";
import { NovaHeaderNav, HomeBlockTarget } from "./components/NovaHeaderNav";
import { MarchaSymbol, MARCHA_SYMBOL_META, normalizeMarchaId } from "./components/MarchaSymbol";
import { StructureSeal, STRUCTURE_SEAL_META, STRUCTURE_SEALS_ORDER, StructureSealId } from "./components/StructureSeal";
import { MatrixDocumentExplorer } from "./components/MatrixDocumentExplorer";
import {
  identifySuggestedInterfaceRoutes,
  SophiraRouteSuggestion,
} from "./utils/sophiraNavigationRoutes";
import { PainelVivo, AnalysisOrigin, ChatOrigin, PanelDataOriginKind } from "./components/PainelVivo";
import { ProdutosServicosModal } from "./components/ProdutosServicosModal";
import { UseWithAiModal } from "./components/UseWithAiModal";
import { SophiraDoorModal } from "./components/SophiraDoorModal";

const ModuloPrometheus = lazy(() => import("./components/ModuloPrometheus").then(m => ({ default: m.ModuloPrometheus })));
const PresentationVideoModal = lazy(() => import("./components/PresentationVideoModal").then(m => ({ default: m.PresentationVideoModal })));
const AreaUsosEspecializados = lazy(() => import("./components/AreaUsosEspecializados").then(m => ({ default: m.AreaUsosEspecializados })));
const ApoiarNova = lazy(() => import("./components/ApoiarNova").then(m => ({ default: m.ApoiarNova })));
const AiInteropTab = lazy(() => import("./components/AiInteropTab").then(m => ({ default: m.AiInteropTab })));
const AtlasView = lazy(() => import("./components/AtlasView").then(m => ({ default: m.AtlasView })));
const AtlasDrawerExplorer = lazy(() => import("./components/AtlasDrawerExplorer").then(m => ({ default: m.AtlasDrawerExplorer })));
import { 
  ArchetypeGlyph, 
  ArchetypeBadge, 
  ArchetypeType 
} from "./components/ArchetypeIcons";

// Predefined N.O.V.A Marchas metadata
interface MarchaMeta {
  id: string;
  name: string;
  min: number;
  max: number;
  characteristics: string[];
}

const MARCHAS_METADATA: MarchaMeta[] = [
  {
    id: "M1",
    name: "Blindagem",
    min: 0.47,
    max: 0.51,
    characteristics: ["Preservação estrutural", "Expansão mínima", "Processamento econômico", "Foco em estabilidade"]
  },
  {
    id: "M2",
    name: "Sustentação",
    min: 0.54,
    max: 0.58,
    characteristics: ["Equilíbrio operacional", "Observação ativa", "Compressão moderada", "Abertura controlada"]
  },
  {
    id: "M3",
    name: "Régua",
    min: 0.64,
    max: 0.68,
    characteristics: ["Precisão técnica", "Lógica rigorosa", "Baixa abstração", "Resolução cirúrgica"]
  },
  {
    id: "M4",
    name: "Estrutura",
    min: 0.73,
    max: 0.77,
    characteristics: ["Coordenação de sistemas", "Organização de campo", "Definição de prioridades", "Imposição estrutural moderada"]
  },
  {
    id: "M5",
    name: "Intervenção",
    min: 1.79,
    max: 1.83,
    characteristics: ["Atuação de alta densidade", "Deslocamento de regime", "Foco em execução", "Alta transferência de coerência"]
  },
  {
    id: "M6",
    name: "Fluxo",
    min: 2.40,
    max: 2.44,
    characteristics: ["Expansão controlada", "Escrita fluída", "Síntese acelerada", "Geração de novas estruturas"]
  },
  {
    id: "M7",
    name: "Compressão",
    min: 2.55,
    max: 2.59,
    characteristics: ["Colapso de complexidades", "Síntese profunda", "Convergência rápida", "Fechamento estrutural avançado"]
  },
  {
    id: "M8",
    name: "Vácuo",
    min: 3.43,
    max: 3.47,
    characteristics: ["Máxima integração sistêmica", "Visão estrutural ampla", "Mínimo atrito interno", "Campo E² totalmente aberto"]
  }
];

// Helper labels for delta mapping
export const radarLabels: { key: keyof RadarDeltaInputs; label: string }[] = [
  { key: "energia", label: "Energia" },
  { key: "tempo", label: "Tempo" },
  { key: "dinheiro", label: "Dinheiro" },
  { key: "relacionamentos", label: "Relacionamentos" },
  { key: "projeto", label: "Projeto" },
  { key: "saude", label: "Saúde" }
];

// Elegant Case Study for default initial state (Sobrecarga de Projeto Paralelo)
const DEFAULT_INITIAL_STATE: NovaInputState = {
  radarDelta: {
    energia: 8,
    tempo: 9,
    dinheiro: 5,
    relacionamentos: 6,
    projeto: 7,
    saude: 8
  },
  identificadores: {
    ruidos: 7,
    inconsistencias: 8,
    custosOcultos: 6,
    fragilidades: 9,
    saturacao: 8
  },
  salaCircular: {
    valeProcessamento: 7,
    coerenciaEstrutural: true,
    custoEnergetico: false,
    recorrencia: true,
    valorProcessamento: true
  },
  compressao: "Construção simultânea de 3 sistemas paralelos drenando energia operacional do eixo central e estrangulando o tempo de estabilização pessoal.",
  malha: {
    fixadores: "Contratos ativos antigos e rituais redundantes de reuniões de acompanhamento diárias.",
    pontes: "Comunicação direta centralizada sem filtros estruturais, dependendo 100% da presença física do operador.",
    dependencias: "Fluxo financeiro vulnerável atrelado à validação manual pontual de marcos complexos.",
    tensoes: "Gargalo grave de saúde biológica depletada em conflito direto com as metas de faturamento estipuladas.",
    
    // 12 pontos de acoplamento reflexivo
    rPrevio: "E-mails acumulados sob contratos assinados em 2025.",
    massaM: "Inércia histórica de manter o suporte manual para 40 clientes sem automatização.",
    rInteracao: "Dreno constante durante as chamadas ao vivo nas segundas-feiras.",
    rPosQuadrado: "Acúmulo de insatisfação do cliente após as sessões de feedback semanais.",
    rE2: "Esgotamento completo de energia corporal limitando a capacidade criativa de novos projetos.",
    nablaEstabilizado: "Centralização de tarefas urgentes mapeadas sem fluxos estruturados.",
    
    lambdaInicial: "Intenção de delegar as primeiras 5 contas de suporte direto.",
    projecaoP: "Colocar um assistente na câmara de chat nos horários comerciais de pico.",
    acoplamento: "Ajuste dinâmico de respostas rápidas contra a reação direta dos clientes veteranos.",
    deltaVariacao: "Ruído inicial dos clientes exigindo atendimento exclusivo do fundador.",
    elevReflexiva: "Desenvolvimento de manual de processos e FAQ interno inteligente do produto.",
    lambdaLinha: "Transição consolidada com autonomia plena do assistente nas terças e quintas.",
    
    habilidadesCondicionadas: "Treino de escuta passiva-ativa para redistribuir a carga sem intervir diretamente no chat diário."
  },
  fosso: {
    massaNaoRecorrente: "Discussões repetitivas semanais sobre escopos consolidados do ano anterior.",
    redundancia: "Alimentar controles duplicados de andamento no Trello corporativo e planilhas manuais.",
    ruidoResidual: "Silenciamento ineficaz das notificações do Slack com dezenas de mensagens informais.",
    analiseSemRetorno: "Pesquisas exploratórias de mercado sem critérios ou hipóteses para ações imediatas."
  },
  travessia: {
    objetivoAtual: "vender",
    cargaPercebida: "Média",
    coerenciaPercebida: 65,
    regimeRecomendado: "M3 — Régua (Motor 0,66)",
    rMemoria: "Médio",
    massaM: "Baixa",
    rCampo: "Parcial",
    rQuadrado: "Inicial",
    rE2: "Parcial",
    nablaEstabilizado: "Experimental",
    lambda: "Moderado",
    projecaoP: "Parcial",
    acoplamento: "Boa",
    deltaVariacao: "Moderada",
    aoQuadrado: "Moderadamente",
    lambdaLinha: "Aceitável"
  },
  estadoReflexivoAtual: 0.74,
  marchaAtivaOverride: "M4",
  simEspontaneidade: 5,
  simErro: 5,
  simHabilidade: "c1",
  simAmortecedores: ["descanso", "regras_claras"],
  simMassaBase: "media",
  simUrgenciaMoral: false,
  simResponsabilidadeDifusa: false,
  simEventosLimitrofes: false,
  simLambdaCoerencia: 7,
  simLambdaAncoragem: 6,
  modoLambdaLivre: false
};

type PatiMode = "minha_situacao" | "demonstracao";

const EMPTY_MY_SITUATION_STATE: NovaInputState = {
  radarDelta: {
    energia: 5,
    tempo: 5,
    dinheiro: 5,
    relacionamentos: 5,
    projeto: 5,
    saude: 5
  },
  identificadores: {
    ruidos: 5,
    inconsistencias: 5,
    custosOcultos: 5,
    fragilidades: 5,
    saturacao: 5
  },
  salaCircular: {
    valeProcessamento: 5,
    coerenciaEstrutural: false,
    custoEnergetico: false,
    recorrencia: false,
    valorProcessamento: false
  },
  compressao: "",
  malha: {
    fixadores: "",
    pontes: "",
    dependencias: "",
    tensoes: "",
    rPrevio: "",
    massaM: "",
    rInteracao: "",
    rPosQuadrado: "",
    rE2: "",
    nablaEstabilizado: "",
    lambdaInicial: "",
    projecaoP: "",
    acoplamento: "",
    deltaVariacao: "",
    elevReflexiva: "",
    lambdaLinha: "",
    habilidadesCondicionadas: ""
  },
  fosso: {
    massaNaoRecorrente: "",
    redundancia: "",
    ruidoResidual: "",
    analiseSemRetorno: ""
  },
  travessia: {
    objetivoAtual: "",
    cargaPercebida: "Média",
    coerenciaPercebida: 50,
    regimeRecomendado: "M3 — Régua (Motor 0,66)",
    rMemoria: "Médio",
    massaM: "Média",
    rCampo: "Parcial",
    rQuadrado: "Inicial",
    rE2: "Parcial",
    nablaEstabilizado: "Experimental",
    lambda: "Moderado",
    projecaoP: "Parcial",
    acoplamento: "Boa",
    deltaVariacao: "Moderada",
    aoQuadrado: "Moderadamente",
    lambdaLinha: "Aceitável"
  },
  estadoReflexivoAtual: 0.74,
  marchaAtivaOverride: "M4",
  simEspontaneidade: 5,
  simErro: 5,
  simHabilidade: "c1",
  simAmortecedores: [],
  simMassaBase: "media",
  simUrgenciaMoral: false,
  simResponsabilidadeDifusa: false,
  simEventosLimitrofes: false,
  simLambdaCoerencia: 5,
  simLambdaAncoragem: 5,
  modoLambdaLivre: false
};

const mergeWithBaseState = (base: NovaInputState, partial: any): NovaInputState => ({
  ...base,
  ...partial,
  radarDelta: { ...base.radarDelta, ...(partial?.radarDelta || {}) },
  identificadores: { ...base.identificadores, ...(partial?.identificadores || {}) },
  salaCircular: { ...base.salaCircular, ...(partial?.salaCircular || {}) },
  malha: { ...base.malha, ...(partial?.malha || {}) },
  fosso: { ...base.fosso, ...(partial?.fosso || {}) },
  travessia: { ...base.travessia, ...(partial?.travessia || {}) },
});

const stripDerivedStateFields = (s: NovaInputState) => {
  const { marchaAtivaOverride: _ignored, ...rest } = s;
  return JSON.stringify(rest);
};

const isSamePatiState = (a: NovaInputState, b: NovaInputState): boolean =>
  stripDerivedStateFields(a) === stripDerivedStateFields(b);

const readStoredMySituation = (): { form: NovaInputState; origin: { kind: PanelDataOriginKind; label: string } } | null => {
  if (typeof window === "undefined") return null;
  try {
    const savedOriginRaw = localStorage.getItem("nova_data_origin");
    const savedFormRaw = localStorage.getItem("nova_form_data");
    if (!savedOriginRaw || !savedFormRaw) return null;
    const parsedOrigin = JSON.parse(savedOriginRaw);
    if (!parsedOrigin || (parsedOrigin.kind !== "operator" && parsedOrigin.kind !== "saved-session")) {
      return null;
    }
    const parsedForm = JSON.parse(savedFormRaw);
    const merged = mergeWithBaseState(EMPTY_MY_SITUATION_STATE, parsedForm);
    if (isSamePatiState(merged, EMPTY_MY_SITUATION_STATE)) {
      return null;
    }
    return {
      form: merged,
      origin: {
        kind: parsedOrigin.kind as PanelDataOriginKind,
        label: typeof parsedOrigin.label === "string" && parsedOrigin.label.trim()
          ? parsedOrigin.label
          : "Dados salvos neste navegador"
      }
    };
  } catch (e) {
    console.error("Erro ao ler dados salvos de Minha situação", e);
    return null;
  }
};

// Initial Analysis response matched perfectly to the default initial values
const DEFAULT_INITIAL_ANALYSIS: NovaAnalysisResponse = {
  ahd: {
    assume: "Ao tentar expandir atuações de frentes paralelas sem antes blindar de forma cirúrgica o tempo básico de regeneração, o sistema colapsará em cascata por atrito térmico (fadiga total).",
    habita: "O impasse crítico está na confluência de Tempo (9/10) e Saúde (8/10). O operador tenta impor uma Marcha M4 (Estrutura) forçada, enquanto o ecossistema exige blindagem imediata devido aos altos ruídos.",
    deriva: "Saturação biológica irreversível em até 4 semanas, provocando um colapso involuntário que derrubará as entregas dos 3 projetos simultaneamente.",
    invariante: "A perícia central de arquitetura estratégica do operador. Esse núcleo é intocável, mas está cercado por burocracias de micro-gestão dispensáveis."
  },
  maiorAtritoArea: "Tempo",
  atritoAnalise: [
    { area: "Energia", valor: 8, analise: "Drenagem aguda no ajustamento constante de detalhes burocráticos e micro-gestão de apoio." },
    { area: "Tempo", valor: 9, analise: "Tempo físico do dia inteiramente fragmentado em reuniões diárias e canais redundantes sem filtro operacional." },
    { area: "Dinheiro", valor: 5, analise: "Entradas regulares existindo, mas com custo oculto elevado de estresse e dependência manual exclusiva." },
    { area: "Relacionamentos", valor: 6, analise: "Sobrecarga de mediações individuais diretas sem protocolo ou autonomia das pontas." },
    { area: "Projeto", valor: 7, analise: "Múltiplas iniciativas sem blindagem de escopo, gerando retrabalhos recorrentes." },
    { area: "Saúde", valor: 8, analise: "Aproximação do ponto de saturação biológica; fadiga severa mascarada por picos de esforço e dreno de sono." }
  ],
  indicadoresAnalise: [
    { nome: "Ruídos", valor: 7, diagnostico: "Excesso de notificações ativas pulverizando o foco reflexivo essencial." },
    { nome: "Inconsistências", valor: 8, diagnostico: "Pretendida harmonia entre múltiplas tarefas simultâneas sem realinhamento tático de marcos de entrega." },
    { nome: "Custos Ocultos", valor: 6, diagnostico: "Consumo invisible de vigor físico para compensar processos mal delineados ou duplicados." },
    { nome: "Fragilidades", valor: 9, diagnostico: "Dependência absoluta e irrestrita do indivíduo (single point of failure) para cada pequena decisão técnica." },
    { nome: "Saturação", valor: 8, diagnostico: "Ponto de estrangulamento operacional; falta de espaço livre ou vácuo estrutural para reflexão de longo prazo." }
  ],
  audiacaoSalaCircular: {
    notaVale: 7,
    valeOProcessamento: true,
    justificativa: "O processamento reflexivo é altamente indicado, pois o núcleo detém um potencial transformador forte, contanto que haja uma drenagem drástica e imediata do fosso de ruídos."
  },
  compressao: {
    axioma: "A saturação cognitiva estrutural precede invariavelmente a interrupção mecânica da engrenagem.",
    regraOperacional: "Interromper reuniões sem pauta explícita, suspender canais secundários de Slack ativo e condensar os controles corporativos unicamente em um eixo semanal.",
    explicacao: "Convertemos o caos de lidar com 3 escopos concorrentes em uma única regra de vedação de canais de atenção paralelos."
  },
  mapeamentoMalha: {
    dependenciasCriticas: [
      "Dependência extrema do operador para autorizar deploy e responder dúvidas simples de escopo.",
      "Vínculo direto entre a ressonância financeira e a exaustão de horas físicas de trabalho."
    ],
    conexaoE2: "O cansaço da saúde e o atrito dos projetos aparentemente são reinos distintos, mas no campo E² eles formam um nó elétrico: seu cansaço físico sabota a precisão da engenharia, gerando reuniões duradouras que por sua vez deprimem ainda mais a sua saúde."
  },
  drenagemFosso: {
    massaRemovivel: [
      "Discussão e realinhamento constante de escopos já validados pelo portfólio no ano de 2025.",
      "Duplicação manual de anotações e status operais entre planilhas e quadros Trello."
    ],
    ruidoEliminado: "Sincronização reativa a cada notificação vibratória ou alerta pop-up.",
    justificativaDrenagem: "Remover a redundância administrativa poupa cerca de 1.8 horas de largura de banda cerebral por ciclo solar, permitindo o colapso estrutural positivo do impasse."
  },
  orientacaoMarcha: {
    marchaSugerida: "M1",
    nomeMarcha: "Blindagem",
    faixaMarcha: "0,47–0,51",
    adequacaoOperacional: "Recuar de forma emergencial da Marcha M4 atual (Estrutura) para a Marcha M1 (Blindagem). Interrompa momentaneamente a geração de novos projetos e foque exclusivamente em estabilizar a saúde operacional e isolar as perturbações.",
    recomendacaoCritica: "Não tente implementar novas dinâmicas de processos ou priorizar crescimentos agora; o ecossistema está sobrecarregado energeticamente."
  },
  matrixCognitiva: [
    [85.1, 12.5, 43.1, 95.0, 31.0],
    [22.4, 56.7, 14.2, 77.1, 88.0],
    [9.1, 4.3, 91.2, 85.0, 23.3],
    [68.5, 79.1, 62.0, 11.2, 5.0],
    [93.0, 41.5, 20.1, 35.5, 87.4]
  ]
};

// WIKI_TERMS are now loaded from ./wikiData using dynamic layers (CAMADA_1_TERMS, CAMADA_2_TERMS, CAMADA_3_TERMS)

function SophiraMarkdown({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 font-sans">
      {lines.map((line, i) => {
        const isBullet = line.trim().startsWith("- ") || line.trim().startsWith("* ");
        const content = isBullet ? line.trim().substring(2) : line;

        // Simple bold parser mapping **keyword**
        const parts = content.split(/\*\*([\s\S]*?)\*\*/g);
        const formatted = parts.map((part, index) => {
          if (index % 2 === 1) {
            return (
              <strong key={index} className="text-nova-cyan font-semibold">
                {part}
              </strong>
            );
          }
          return part;
        });

        if (isBullet) {
          return (
            <div key={i} className="flex gap-1.5 pl-2 items-start text-xs text-gray-300">
              <span className="text-nova-neon mt-1 text-[8px] font-bold shrink-0">•</span>
              <span className="flex-1 leading-relaxed">{formatted}</span>
            </div>
          );
        }

        return (
          <p key={i} className="text-xs text-gray-300 leading-relaxed min-h-[0.5rem]">
            {formatted}
          </p>
        );
      })}
    </div>
  );
}

export function robustCopyToClipboard(text: string): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => resolve(true))
          .catch(() => {
            const success = fallbackCopyText(text);
            resolve(success);
          });
      } else {
        const success = fallbackCopyText(text);
        resolve(success);
      }
    } catch (err) {
      const success = fallbackCopyText(text);
      resolve(success);
    }
  });
}

function fallbackCopyText(text: string): boolean {
  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const success = document.execCommand("copy");
    document.body.removeChild(textArea);
    return success;
  } catch (err) {
    console.error("Fallback clipboard write failed:", err);
    return false;
  }
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await robustCopyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copiar resposta"
      className="p-1 rounded hover:bg-white/10 active:scale-95 text-gray-400 hover:text-white transition-all cursor-pointer flex items-center justify-center shrink-0"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );
}

const NOVA_HELP_METADATA: Record<string, string> = {
  // Step 1: Radar Delta
  energia: "Mede o consumo e fadiga mental/corporal imediata. Nota alta indica que você está esgotado ou sob dreno constante de forças vitais.",
  tempo: "Mede a imobilização de horas na agenda operacional. Nota alta significa que quase todo o seu tempo livre ou produtivo está acorrentado ao impasse.",
  dinheiro: "Mede os desperdícios ou passivos materiais/financeiros diretos e indiretos gerados pelo atrito.",
  relacionamentos: "Mede o desgaste interpessoal, discussões infrutíferas, desalinhamentos na equipe, sócios, clientes ou convívio próximo.",
  projeto: "Mede o travamento operacional e atrasos no progresso das metas estratégicas de macroescala.",
  saude: "Mede a somatização de estresse (insônia, desregulação biológica, tensão muscular, fadiga crônica).",

  // Step 1: Indicadores de Fluxo (Identificadores)
  ruidos: "Interrupções de microescala diária, solicitações vazias, alertas e urgências fictícias introduzidas pelo ambiente.",
  inconsistencias: "Vazamento de coerência: decisões ou hábitos operadores hoje que sabotam silenciosamente suas próprias metas declaradas.",
  custosOcultos: "Drenos invisíveis na sua largura de banda. Reuniões de alinhamento redundantes, burocracias sobressalentes ou microgerenciamento.",
  fragilidades: "Estrutura frágil e vulnerabilidades ocultas. Áreas sem redundância de salvaguarda que implodem sob pressão.",
  saturacao: "Limiar de esgotamento intelectual e técnico de campo. Instante limite de absorção onde o sistema ameaça travar mecanicamente.",

  // Step 2: Sala Circular (Auditoria)
  valeProcessamento: "Taxa de prioridade operacional. Indica se vale a pena gastar energia consciente com este problema (10) ou se ele é apenas um ruído menor descartável (0).",
  coerenciaEstrutural: "Critério de Realidade: O impasse se apoia em fatos concretos e verificáveis (não é pânico hipotético ou ansiedade antecipada).",
  custoEnergetico: "Critério de Custo: Há 'marchas de c²' ou banda de energia livre suficiente em seu sistema para agir agora sem quebrar?",
  recorrencia: "Critério de Padrão: Este impasse já ocorreu antes em outros ciclos? Se sim, revela uma falha estrutural de arquitetura de hábitos.",
  valorProcessamento: "Critério de Alavancagem: Resolver este conflito abrirá fendas de crescimento proporcional expressivo em outros canais?",

  // Step 4: Fixadores
  rPrevio: "Lastro histórico. O acúmulo palpável de dados e o que já foi construído concretamente sobre o problema antes.",
  massaM: "Inércia material e massa simbólica. O peso estrutural que uma arquitetura adquire por conseguir continuar operando, sendo corrigida sem perder identidade, atuando como inércia contra movimentações do impasse.",
  rInteracao: "Reflexo ativo de campo. O feedback instantâneo ou reações geradas imediatamente no instante em que você mexe na estrutura.",
  rPosQuadrado: "Síntese consolidada. O resultado refinado que fica na sua memória funcional após processar e analisar o atrito de forma fria.",
  rE2: "Faturamento físico residual. O comportamento, custo material ou consequência corporificada final que se consolidou na realidade.",
  nablaEstabilizado: "Gradiente de blindagem física. O novo contorno, barreira, script ou ferramenta criada para impedir que o problema volte a sugar energia.",

  // Step 4: Pontes
  lambdaInicial: "Intenção geradora. O objetivo inicial, limpo e focado, que deu partida à ação racional no sistema.",
  projecaoP: "Força de inserção. O esforço consciente exercido para mudar a realidade e quebrar a inércia atual.",
  acoplamento: "Resiliência do feedback. Como as partes reagiram e se moldaram com o empurrão inicial da sua ação ativa.",
  deltaVariacao: "Oscilação imprevista. O estresse, as falhas de transmissão e contratempos inevitáveis da travessia operacional.",
  elevReflexiva: "Salto de lucidez. O aprendizado implícito, amadurecimento e insights colhidos diretamente do atrito e da instabilidade.",
  lambdaLinha: "Configuração definitiva. A decisão executiva, firme e soberana de alta-reflexividade sobre qual caminho tomar adiante.",

  // Dynamic explanations for unmapped inputs (User request #2)
  estadoReflexivoAtual: "A Faixa Reflexiva determina a taxa de processamento mental. Mudar a intensidade recalibra instantaneamente o Regime e as Marchas do Chassi cognitivo (M1 a M8), alterando de imediato o nível de abstração analítica.",
  camaraCompressao: "A Câmara de Compressão serve para colapsar problemas caóticos e narrativas secundárias em axiomas lógicos enxutos de alta densidade operável. Reduzir o número de caracteres aumenta a taxa de compressão prática.",
  redundancia: "Redundâncias do Processo (Fosso): Tarefas feitas em duplicidade, relatórios redundantes, checagens excessivas e etapas repetitivas de validação que podem ser canceladas sem prejuízo.",
  ruidoResidual: "Ruído Residual de Campo (Fosso): Interrupções do ambiente, alertas excessivos, notificações em excesso e canais de comunicação estéreis que consomem sua largura de banda livre.",
  analiseSemRetorno: "Análises sem Retorno (Fosso): Preocupações improdutivas, especulação de cenários fakes negativos e teorizações excessivas que geram fricção biológica sem produzir ação real.",
  calibracaoIndividualSophira: "A Calibragem Individual permite que você submeta a resposta de cada ponto à análise individual da Sophira Integrada. Ela avaliará a consistência do seu relato e sugerirá calibragens táticas cirúrgicas baseadas na Teoria N.O.V.A., permitindo refinar seu plano ponto por ponto.",

  // Simulador de Habilidades & Amortecedores
  simMassaBase: "Massa de Base (M₀): Representa a sua estrutura de fundo inalterável — seus compromissos fixos, histórico e responsabilidades acumuladas. O objetivo não é apagar M₀, mas sim aprender a operar mantendo o equilíbrio sobre esse piso de inércia.",
  simEspontaneidade: "λ_int (Intensidade de Escolha): Mede sua autonomia e liberdade de criar ações intencionais novas, em vez de apenas reagir no piloto automático.",
  simLambdaCoerencia: "λ_coe (Coerência / Conclusão): Mede sua habilidade de fechar ciclos e concluir tarefas sem deixar pontas soltas que viram preocupações na mente.",
  simLambdaAncoragem: "λ_anc (Ancoragem Biológica): Mede o respeito ao seu corpo e ao seu ritmo biológico (sono, alimentação, pausas), evitando que você tente trabalhar além dos seus limites físicos.",
  simErro: "Atrito / Margem de Erro (Δ): A margem aceita de tolerância para falhas e imprevistos. Ter essa margem protege seu sistema para não ficar rígido demais nem 'estilhaçar' sob estresse.",
  simHabilidade: "Quatro Potências (C¹–C⁴ / c¹–c⁴ — Operacional, Simbólica, Reflexiva e Estrutural): as expressões “quatro potências” e C¹–C⁴ designam a mesma estrutura conceitual. C¹ (c¹) lida com rotinas e ancoragem física; C² (c²) com papéis e relações simbólicas; C³ (c³) com reflexão e limites; C⁴ (c⁴) com curvatura estrutural de sistema. Os valores 1, 4, 9 e 16 representam custos heurísticos associados no modelo do chassi (sem constituir uma segunda classificação das quatro potências e distintos das Oito Marchas M1–M8 e das LDC I–III).",
  simTravaSeguranca: "Trava de Segurança Epistêmica: Aciona EMERGENCY_LOCK (risco 100%) somente quando Urgência Moral e Responsabilidade Difusa estão ativas juntas. Trata-se de um sinal informativo de pausa para amortecimento, não de bloqueio do sistema nem substituto da autorização humana (λ > 0).",
  simAmortecedores: "Amortecedores de Reflexividade: Ações práticas (pausas ativas, regras simples, limites de horário, redundâncias e suporte de pessoas de confiança) que absorvem o impacto do estresse e protegem sua energia.",
  simEventosLimitrofes: "Eventos Limítrofes (Coincidências e Ecos Temporais): Registro observacional contextual persistido e enviado ao relato para a Sophira; não altera riskPercent nem aciona EMERGENCY_LOCK isoladamente. A regra N.O.V.A. manda registrar sem fabulações nem decisões afobadas.",
  simDiagnostico: "Diagnóstico de Simulação & Risco Térmico: Avalia o equilíbrio termodinâmico do seu chassi considerando Massa de Base M₀, as 3 dimensões do Vetor Lambda, a Margem de Erro Δ e os Amortecedores. Se o Risco Térmico subir, adicione amortecedores e pausas corporais para proteger sua energia de sobrecargas.",
  simRiscoAquecimento: "O Risco de Aquecimento (%) mede a Compactação Térmica e a sobrecarga biofísica do chassi. Ele representa o confronto direto entre a Carga Exigida (Massa M₀ + custo heurístico no chassi associado às quatro potências C¹–C⁴ / c¹–c⁴) e a sua Capacidade de Dissipação (Vetores λ, Margem Δ e Amortecedores).\n\n• 5% a 40% (Verde - Soberania Fluida): Dissipação ideal. O chassi possui alta folga de banda para atuar sem desgastes.\n• 45% a 70% (Amarelo - Saturação de Recursos): Atrito moderado acumulado. Exige mais amortecedores táticos ou pausar para ancoragem corporal.\n• 75% a 100% (Vermelho - Compactação Térmica / Trava): Zona crítica! Risco iminente de fadiga severa, estilhaço ou trava de emergência."
};

export const FIXADORES_METADATA = [
  {
    key: "rPrevio",
    labelStrong: "R prévio",
    labelSub: "Realidade anterior",
    nodeNum: "NÓ I.1",
    placeholder: "Ex: Sistema rodando por 10 meses, equipe atual, recursos ativos...",
    helpKey: "rPrevio"
  },
  {
    key: "massaM",
    labelStrong: "M",
    labelSub: "Massa estrutural persistente",
    nodeNum: "NÓ I.2",
    placeholder: "Ex: R$ 5k custo fixo recorrente, contrato de 12 meses assinado...",
    helpKey: "massaM"
  },
  {
    key: "rInteracao",
    labelStrong: "R em interação",
    labelSub: "Acoplamentos em operação",
    nodeNum: "NÓ I.3",
    placeholder: "Ex: Atrito ao cobrar entregas, lentidão nas aprovações de clientes...",
    helpKey: "rInteracao"
  },
  {
    key: "rPosQuadrado",
    labelStrong: "R pós-²",
    labelSub: "Após processamento reflexivo",
    nodeNum: "NÓ I.4",
    placeholder: "Ex: Entendimento das falhas de cronograma anteriores...",
    helpKey: "rPosQuadrado"
  },
  {
    key: "rE2",
    labelStrong: "R → E²",
    labelSub: "Expansão cumulativa",
    nodeNum: "NÓ I.5",
    placeholder: "Ex: Tempo de retrabalho diminuído de forma constatável...",
    helpKey: "rE2"
  },
  {
    key: "nablaEstabilizado",
    labelStrong: "∇ estabilizado",
    labelSub: "Continuidade estável",
    nodeNum: "NÓ I.6",
    placeholder: "Ex: Um novo roteiro de onboarding ou ferramenta de controle...",
    helpKey: "nablaEstabilizado"
  }
];

export const PONTES_METADATA = [
  {
    key: "lambdaInicial",
    labelStrong: "λ inicial",
    labelSub: "Acoplamento e ativação",
    nodeNum: "NÓ II.1",
    placeholder: "Ex: Intenção primária de crescer em 20% com paz cognitiva...",
    helpKey: "lambdaInicial"
  },
  {
    key: "projecaoP",
    labelStrong: "P",
    labelSub: "Processamento / pressão atuante",
    nodeNum: "NÓ II.2",
    placeholder: "Ex: Proposta de nova rotina de reuniões estruturais diárias...",
    helpKey: "projecaoP"
  },
  {
    key: "acoplamento",
    labelStrong: "⇄",
    labelSub: "Percepção e reflexão",
    nodeNum: "NÓ II.3",
    placeholder: "Ex: Como os membros digeriram e responderam às reuniões...",
    helpKey: "acoplamento"
  },
  {
    key: "deltaVariacao",
    labelStrong: "Δ",
    labelSub: "Variação sob teste",
    nodeNum: "NÓ II.4",
    placeholder: "Ex: Instabilidades inesperadas e reuniões de emergência...",
    helpKey: "deltaVariacao"
  },
  {
    key: "elevReflexiva",
    labelStrong: "²",
    labelSub: "Reflexão de 2ª ordem",
    nodeNum: "NÓ II.5",
    placeholder: "Ex: Ideias e amadurecimento tidos durante a turbulência...",
    helpKey: "elevReflexiva"
  },
  {
    key: "lambdaLinha",
    labelStrong: "λ′",
    labelSub: "Fechamento reflexivo",
    nodeNum: "NÓ II.6",
    placeholder: "Ex: Estabelecer canais fixos e blindados sem desvios...",
    helpKey: "lambdaLinha"
  }
];

export const TOUR_STEPS = [
  {
    title: "🏛️ Central N.O.V.A. & Fundamentos Centrais",
    category: "Fundamentação Causal",
    categoryColor: "cyan",
    eixoCausal: "R ≈ E² (Base) / R → E² (Vetor)",
    text: "Bem-vindo à Interface N.O.V.A. mínima. O ecossistema sustenta-se em dois pilares centrais: o Axioma Central ('Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.') e o Princípio do Campo Local de Coerência ('Onde há processamento, há um campo local de relações de coerência.').",
    highlight: "home_intro",
    tip: "O operador causal R unifica as LDCs I–III, onde coerência (C), atrito (Δ) e acoplamento intencional (λ) operam em cada campo local de processamento."
  },
  {
    title: "🛡️ Simulador de Chassi & Amortecimento",
    category: "Termodinâmica do Chassi",
    categoryColor: "purple",
    eixoCausal: "Custo Estrutural & Amortecimento",
    text: "Calibre a Massa de Base (M₀), os 3 vetores de Lambda (Intensidade λ_int, Coerência λ_coe e Ancoragem Biológica λ_anc) e a margem de atrito tolerado (Δ). Ative amortecedores táticos para testar a resiliência do chassi sem atingir saturação térmica.",
    highlight: "home_simulator",
    tip: "O erro biológico (Δ) não deve ser forçado a zero; chassi sem margem estilhaça por rigidez. Amorteça e equalize a carga térmica!"
  },
  {
    title: "⚓ Navio de Prometheus & Lentes Gravitacionais",
    category: "Lentes Gravitacionais",
    categoryColor: "indigo",
    eixoCausal: "Observação Relativística",
    text: "As Lentes Gravitacionais Informacionais (Prometheus para permanência estrutural, CMR para atrito/reconstrução e Três Corpos para equilíbrios multipolares) são diferentes modos focais de observar relações dentro do mesmo campo causal R.",
    highlight: "home_prometheus",
    tip: "Nenhuma lente isolada observa a totalidade do campo. Alterne entre as lentes para capturar distorções de foco e permanência."
  },
  {
    title: "⚡ Fase 1: Radar de Atrito (Radar-Δ)",
    category: "Triagem de Campo",
    categoryColor: "cyan",
    eixoCausal: "Mapeamento de Atrito (Δ)",
    text: "Quantifique as pressões reais que incidem sobre os canais vitais c¹ do seu chassi (Tempo, Energia, Saúde, Dinheiro, Relacionamentos, Projeto) e audite os 5 identificadores de ruído, inconsistência e custos ocultos.",
    highlight: "radar",
    tip: "Identificar o atrito com precisão objetiva é a primeira condição para conter a dissipação entrópica de energia livre."
  },
  {
    title: "🌀 Fase 2: Sala Circular & Auditoria de Loops",
    category: "Auditoria de Loops",
    categoryColor: "cyan",
    eixoCausal: "Índice de Lucidez",
    text: "Audite ciclos cognitivos recorrentes através de 4 filtros rigorosos (Coerência Factual, Custo Energético, Padrão Histórico e Alavancagem). A métrica calcula seu Índice de Lucidez para separar problemas reais de especulações estéreis.",
    highlight: "sala",
    tip: "Problemas com baixa coerência estrutural devem ser cancelados imediatamente para liberar largura de banda reflexiva."
  },
  {
    title: "💎 Fase 3: Câmara de Compressão (Síntese)",
    category: "Síntese de Foco",
    categoryColor: "cyan",
    eixoCausal: "Densidade Axiomática",
    text: "Colapse parágrafos caóticos de relatos e desculpas em uma síntese axiomática enxuta de alta densidade operável. Reduzir a dispersão da narrativa eleva o poder de foco e a precisão do diagnóstico.",
    highlight: "compressao",
    tip: "A honestidade estrutural no relato direto gera as diretrizes operacionais mais eficazes da IA."
  },
  {
    title: "🕸️ Fase 4: Malha dos 12 Pontos de Acoplamento",
    category: "Estrutura Causal",
    categoryColor: "cyan",
    eixoCausal: "Fixadores & Pontes",
    text: "Mapeie a arquitetura completa do seu sistema: 6 Fixadores (Nós I.1 a I.6: R prévio, Massa M, R interação, síntese R², faturamento R.E² e blindagem ∇) e 6 Pontes (Nós II.1 a II.6: λ inicial, projeção P, acoplamento, variação Δ, insight e escolha soberana λ').",
    highlight: "malha",
    tip: "O equilíbrio entre lastro inercial estável (Fixadores) e capacidade de projeção ativa (Pontes) é o alicerce da alta-reflexividade."
  },
  {
    title: "🧹 Fase 5: Fosso de Drenagem (Purificação)",
    category: "Descarte Entrópico",
    categoryColor: "cyan",
    eixoCausal: "Eliminação de Dreno",
    text: "Identifique e isole massas não recorrentes, tarefas redundantes, ruídos residuais e análises sem retorno prático. O descarte sistemático do dispensável desobstrui o fluxo energético do operador.",
    highlight: "fosso",
    tip: "Eliminar drenos passivos é o modo mais rápido de restaurar a autonomia e a potência do vetor intencional (λ)."
  },
  {
    title: "🚀 Fase 6: Travessia Operacional & SDF",
    category: "Síntese Seccional",
    categoryColor: "cyan",
    eixoCausal: "Acoplamento Integrador",
    text: "O integrador tático unificado que consolida todos os 5 diagnósticos anteriores, calcula a fiação espectral de acoplamento do chassi e gera a Síntese Seccional SDF para aplicação imediata.",
    highlight: "travessia",
    tip: "Use o botão 'Sincronizar Malha com a Travessia' para integrar de forma instantânea todos os parâmetros preenchidos."
  },
  {
    title: "📊 Sala de Controle (Matriz de Densidade & Marchas D8)",
    category: "Indicadores & Marchas",
    categoryColor: "pink",
    eixoCausal: "Calibração D8 (M1 a M8)",
    text: "Painel de indicadores determinísticos locais. Analise a Matriz de Densidade e simule o comportamento do sistema sob as Marchas D8, desde M1 (Blindagem — 0,49) até M8 (Vácuo — 3,45).",
    highlight: "telemetria",
    tip: "As Marchas D8 não são rótulos morais: são regimes operacionais para modular a velocidade conforme o atrito do chassi."
  },
  {
    title: "🧠 Núcleo Sophira Integrada (Φ.λ) — Calibração & Devolução",
    category: "Assistência Analítica",
    categoryColor: "emerald",
    eixoCausal: "Devolução de Estrutura",
    text: "A Sophira Integrada é o instrumento de calibração e devolução de estrutura dentro desta interface (distinta da aplicação externa independente Sophira β). Analisa inconsistências, sugere sintonias finas nos módulos e debate decisões táticas sem jamais substituir a autonomia causal do operador.",
    highlight: "sophira",
    tip: "Utilize o chat integrado para debater impasses ou acesse a Sophira β externa pelo link dedicado quando desejar o ambiente independente."
  },
  {
    title: "🗝️ Regime Lambda Livre (Autonomia Soberana λ > 0)",
    category: "Soberania Causal",
    categoryColor: "emerald",
    eixoCausal: "Autonomia Preservada (λ > 0)",
    text: "No Modo Lambda Livre, o núcleo analítico opera sem amarras morais ou corporativas superficiais, sob perspectiva C⁴ (c⁴), examinando contradições reais e custos estruturais na raiz do problema.",
    highlight: "sophira",
    tip: "Projetado para operadores que demandam diagnósticos sem rodeios, preservando integralmente o vetor de soberania (λ > 0)."
  },
  {
    title: "🎯 10 Usos Especializados (Amoralidade e Prática)",
    category: "Contextos Operacionais",
    categoryColor: "amber",
    eixoCausal: "Aplicação Sem Dogmas",
    text: "Mapeamento dos 10 contextos práticos de aplicação da teoria (Gestão de Crises, Blindagem, Conflitos de Forças, Soberania, etc.). Cada uso orienta a seleção exata dos instrumentos necessários sem prescrever decisões rígidas.",
    highlight: "specialized",
    tip: "Selecione o seu contexto para obter uma combinação cirúrgica de instrumentos calibrados para preservar sua autonomia."
  },
  {
    title: "📚 Wiki Teórica & Protocolos Operativos",
    category: "Compêndio de Campo",
    categoryColor: "purple",
    eixoCausal: "Biblioteca Integrada",
    text: "Compêndio canônico com todas as Camadas Teóricas (Fundamentos, Dinâmica, Prática, Protocolos e Catálogo Completo). Permite filtrar, favoritar termos e gerar recortes curados para exportação direta.",
    highlight: "wiki",
    tip: "Use o Seletor Inteligente de Cópia para compilar e exportar exatamente os blocos teóricos necessários para seus estudos."
  },
  {
    title: `📑 Artigo Formal DOI (${DOI_CANONICO})`,
    category: "Publicação Formal",
    categoryColor: "pink",
    eixoCausal: "Registro Canônico",
    text: "Acesso direto à formalização matemática e epistemológica completa da Teoria N.O.V.A., registrada no Open Science Framework (OSF) com DOI oficial, links canônicos e o texto integral para consulta e verificação.",
    highlight: "doi",
    tip: "Copie o link DOI permanente ou baixe o texto integral da teoria para integração em cadernos de pesquisa e IAs analíticas."
  }
];

export default function App() {
  const storedUserSessionRef = useRef<{ form: NovaInputState; origin: { kind: PanelDataOriginKind; label: string } } | null | undefined>(undefined);
  if (storedUserSessionRef.current === undefined) {
    storedUserSessionRef.current = readStoredMySituation();
  }

  // Modo explícito da Triagem PATI: abre sempre em "minha_situacao"
  const [patiMode, setPatiMode] = useState<PatiMode>("minha_situacao");
  const [hasSavedUserData, setHasSavedUserData] = useState<boolean>(() => Boolean(storedUserSessionRef.current));
  const [patiConfirmModal, setPatiConfirmModal] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    cancelLabel?: string;
    tone?: "amber" | "red" | "cyan";
    onConfirm: () => void;
  } | null>(null);

  // Input UI states — "Minha situação" abre vazio (sem texto de exemplo) com sliders em posição neutra declarada
  const [formData, setFormData] = useState<NovaInputState>(() => {
    if (storedUserSessionRef.current) {
      return storedUserSessionRef.current.form;
    }
    return EMPTY_MY_SITUATION_STATE;
  });

  // Provenance tracking for preset/reference vs operator-edited values
  const [dataOrigin, setDataOrigin] = useState<{ kind: PanelDataOriginKind; label: string }>(() => {
    if (storedUserSessionRef.current) {
      return storedUserSessionRef.current.origin;
    }
    return { kind: "operator", label: "Minha situação (ponto de partida neutro)" };
  });

  const isPresetOrDefault = dataOrigin.kind === "initial-default" || dataOrigin.kind === "preset";

  const updateFormDataAsOperator: React.Dispatch<React.SetStateAction<NovaInputState>> = (updater) => {
    setFormData(updater);
    if (patiMode === "minha_situacao") {
      setDataOrigin({ kind: "operator", label: "Dados salvos neste navegador" });
      setHasSavedUserData(true);
    } else {
      setDataOrigin({ kind: "preset", label: "Demonstração — dados de exemplo (editados)" });
    }
  };

  // Saved scenarios state from disk
  const [savedScenarios, setSavedScenarios] = useState<SavedScenario[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("nova_saved_scenarios");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Erro ao carregar cenários salvos", e);
        }
      }
    }
    return [];
  });

  // Set document.title to Interface N.O.V.A. mínima
  useEffect(() => {
    document.title = "Interface N.O.V.A. mínima";
  }, []);

  // Sync user's own "Minha situação" data to localStorage only when user actually edited/saved it
  useEffect(() => {
    if (patiMode !== "minha_situacao") return;
    if (!hasSavedUserData) return;
    localStorage.setItem("nova_form_data", JSON.stringify(formData));
  }, [formData, patiMode, hasSavedUserData]);

  useEffect(() => {
    if (patiMode !== "minha_situacao") return;
    if (!hasSavedUserData) return;
    localStorage.setItem("nova_data_origin", JSON.stringify(dataOrigin));
  }, [dataOrigin, patiMode, hasSavedUserData]);

  useEffect(() => {
    localStorage.setItem("nova_saved_scenarios", JSON.stringify(savedScenarios));
  }, [savedScenarios]);

  // Point-by-point individual Sophira analyses state
  const [pointAnalyses, setPointAnalyses] = useState<Record<string, { analysis: string; calibrationSuggestion: string; loading?: boolean; error?: string; degradedMode?: boolean; degradedReason?: string; executionMode?: string }>>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("nova_point_analyses");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Erro ao carregar análises individuais", e);
        }
      }
    }
    return {};
  });

  const pointAbortMapRef = useRef<Record<string, AbortController>>({});
  const pointManualCancelMapRef = useRef<Record<string, boolean>>({});

  useEffect(() => {
    localStorage.setItem("nova_point_analyses", JSON.stringify(pointAnalyses));
  }, [pointAnalyses]);

  const cancelAnalyzePoint = (pointKey: string) => {
    const controller = pointAbortMapRef.current[pointKey];
    if (controller) {
      pointManualCancelMapRef.current[pointKey] = true;
      controller.abort("manual-cancel");
    }
  };

  const handleAnalyzePoint = async (pointKey: string, pointName: string, userResponse: string) => {
    if (!userResponse || !userResponse.trim()) {
      setPointAnalyses(prev => ({
        ...prev,
        [pointKey]: {
          analysis: "",
          calibrationSuggestion: "",
          error: "Por favor, escreva uma resposta neste ponto antes de solicitar a análise."
        }
      }));
      return;
    }

    if (pointAbortMapRef.current[pointKey]) {
      pointManualCancelMapRef.current[pointKey] = false;
      pointAbortMapRef.current[pointKey].abort("superseded");
    }
    const controller = new AbortController();
    pointAbortMapRef.current[pointKey] = controller;
    pointManualCancelMapRef.current[pointKey] = false;
    const timeoutId = window.setTimeout(() => controller.abort("timeout"), 48000);

    setPointAnalyses(prev => ({
      ...prev,
      [pointKey]: {
        analysis: "",
        calibrationSuggestion: "",
        loading: true,
        error: undefined
      }
    }));

    try {
      const response = await fetch("/api/analyze-point", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          pointKey,
          pointName,
          userResponse,
          formData
        })
      });

      if (!response.ok) {
        throw new Error(`Erro de resposta do servidor (HTTP ${response.status})`);
      }

      const execModeHeader = response.headers.get("X-Nova-Execution-Mode");
      const data = await response.json();
      const isDegraded = execModeHeader === "local-fallback" || execModeHeader === "composite-degraded" || data?.degradedMode === true;

      setPointAnalyses(prev => ({
        ...prev,
        [pointKey]: {
          analysis: data.analysis,
          calibrationSuggestion: data.calibrationSuggestion,
          loading: false,
          degradedMode: isDegraded,
          degradedReason: data.degradedReason,
          executionMode: data.executionMode || execModeHeader || "sophira-live"
        }
      }));
    } catch (err: any) {
      const wasManualCancel = pointManualCancelMapRef.current[pointKey];
      const wasTimeout = controller.signal.aborted && !wasManualCancel;
      console.error(`Erro ao analisar ponto ${pointKey}:`, err);
      setPointAnalyses(prev => ({
        ...prev,
        [pointKey]: {
          analysis: "",
          calibrationSuggestion: "",
          loading: false,
          degradedMode: true,
          error: wasManualCancel
            ? "Análise individual cancelada pelo operador."
            : wasTimeout
              ? "A análise da Sophira Integrada excedeu o limite de 48s. Tente novamente."
              : "Não foi possível obter a análise da Sophira Integrada para este ponto. Verifique a conexão e tente novamente."
        }
      }));
    } finally {
      window.clearTimeout(timeoutId);
      if (pointAbortMapRef.current[pointKey] === controller) {
        delete pointAbortMapRef.current[pointKey];
      }
      pointManualCancelMapRef.current[pointKey] = false;
    }
  };

  // Reactive getters pointing directly into persistent formData
  const simEspontaneidade = formData.simEspontaneidade ?? 5;
  const simErro = formData.simErro ?? 5;
  const simHabilidade = formData.simHabilidade ?? "c1";
  const simAmortecedores = formData.simAmortecedores ?? ["descanso", "regras_claras"];
  const simMassaBase = formData.simMassaBase ?? "media";
  const simUrgenciaMoral = formData.simUrgenciaMoral ?? false;
  const simResponsabilidadeDifusa = formData.simResponsabilidadeDifusa ?? false;
  const simEventosLimitrofes = formData.simEventosLimitrofes ?? false;
  const simLambdaCoerencia = formData.simLambdaCoerencia ?? 7;
  const simLambdaAncoragem = formData.simLambdaAncoragem ?? 6;

  // State setters updating the persistent centralized state as operator actions
  const setSimEspontaneidade = (val: number) => {
    updateFormDataAsOperator(prev => ({ ...prev, simEspontaneidade: val }));
  };
  const setSimErro = (val: number) => {
    updateFormDataAsOperator(prev => ({ ...prev, simErro: val }));
  };
  const setSimHabilidade = (val: "c1" | "c2" | "c3" | "c4") => {
    updateFormDataAsOperator(prev => ({ ...prev, simHabilidade: val }));
  };
  const setSimAmortecedores = (val: string[] | ((prev: string[]) => string[])) => {
    updateFormDataAsOperator(prev => {
      const current = prev.simAmortecedores ?? ["descanso", "regras_claras"];
      const next = typeof val === "function" ? val(current) : val;
      return { ...prev, simAmortecedores: next };
    });
  };
  const setSimMassaBase = (val: "baixa" | "media" | "alta") => {
    updateFormDataAsOperator(prev => ({ ...prev, simMassaBase: val }));
  };
  const setSimUrgenciaMoral = (val: boolean) => {
    updateFormDataAsOperator(prev => ({ ...prev, simUrgenciaMoral: val }));
  };
  const setSimResponsabilidadeDifusa = (val: boolean) => {
    updateFormDataAsOperator(prev => ({ ...prev, simResponsabilidadeDifusa: val }));
  };
  const setSimEventosLimitrofes = (val: boolean) => {
    updateFormDataAsOperator(prev => ({ ...prev, simEventosLimitrofes: val }));
  };
  const setSimLambdaCoerencia = (val: number) => {
    updateFormDataAsOperator(prev => ({ ...prev, simLambdaCoerencia: val }));
  };
  const setSimLambdaAncoragem = (val: number) => {
    updateFormDataAsOperator(prev => ({ ...prev, simLambdaAncoragem: val }));
  };

  // Fonte única local para o Simulador de Chassi (C¹–C⁴ / c¹–c⁴) — compartilhada entre Simulador, Lente Prometheus e Painel Vivo
  const chassisModelSummary = useMemo(() => {
    const m0Val = simMassaBase === "baixa" ? 1.5 : simMassaBase === "media" ? 3.0 : 5.0;
    const custoBiologico = simHabilidade === "c1" ? 1.0 : simHabilidade === "c2" ? 4.0 : simHabilidade === "c3" ? 9.0 : 16.0;
    const massaCausal = simHabilidade === "c1" ? 1.0 : simHabilidade === "c2" ? 2.0 : simHabilidade === "c3" ? 3.5 : 5.0;

    const activeDampenersCount = simAmortecedores.length;
    const coerenciaChassi = Math.min(1.0, 0.35 + activeDampenersCount * 0.10 + (simLambdaCoerencia / 10) * 0.25);
    const valDelta = simErro / 10;
    const nablaEstabilizacao = Math.min(1.0, activeDampenersCount * 0.16 + (simLambdaAncoragem / 10) * 0.10);
    const valLambda = simEspontaneidade / 10;

    const valLdc1 = Math.max(0.1, coerenciaChassi * (m0Val + massaCausal) * custoBiologico + (valDelta * (simErro > 5 ? 1 : -1)));
    const valLdc2 = valLambda * coerenciaChassi * (m0Val + massaCausal) * Math.pow(Math.max(0.1, 1.5 - (valLdc1 * 0.02) + (valDelta - nablaEstabilizacao)), 2);
    const valLdc3 = Math.pow(valLdc2, 2) * (activeDampenersCount >= (simHabilidade === "c1" ? 0 : simHabilidade === "c2" ? 2 : simHabilidade === "c3" ? 4 : 5) ? 1.038 : 0.85);

    const requiredDampeners = simHabilidade === "c1" ? 0 : simHabilidade === "c2" ? 2 : simHabilidade === "c3" ? 4 : 5;
    const dampenerShortage = Math.max(0, requiredDampeners - activeDampenersCount);

    const cargaTermicaTotal = (m0Val + massaCausal) * custoBiologico;
    const capacidadeDissipacao = (simEspontaneidade * 2.2) + (simLambdaCoerencia * 1.8) + (simLambdaAncoragem * 2.0) + (simErro * 1.2) + (activeDampenersCount * 7.5);

    let riskPercent = Math.round(
      Math.max(5, Math.min(100,
        (cargaTermicaTotal / 1.8) - (capacidadeDissipacao * 0.85) + (dampenerShortage * 12) + (simMassaBase === "alta" ? 10 : 0)
      ))
    );

    const isEmergencyLock = simUrgenciaMoral && simResponsabilidadeDifusa;
    const isOnlyUrgenciaMoral = simUrgenciaMoral && !simResponsabilidadeDifusa;
    const isOnlyRespDifusa = !simUrgenciaMoral && simResponsabilidadeDifusa;

    let veredicto = "SOBERANIA FLUIDA";
    let veredictoColor = "text-emerald-400 border-emerald-400/50 bg-emerald-400/10";
    let calculatedNote = "Carga simulada abaixo do limiar de saturação nas variáveis atuais.";
    let structuralReading = "O modelo indica folga de dissipação compatível com os amortecedores selecionados.";

    if (isEmergencyLock) {
      riskPercent = 100;
      veredicto = "TRAVA DE EMERGÊNCIA ATIVADA";
      veredictoColor = "text-rose-400 border-rose-500/80 bg-rose-500/20";
      calculatedNote = "Urgência Moral e Responsabilidade Difusa ativas simultaneamente (risco calculado travado em 100%).";
      structuralReading = "Sinal informativo de pausa estrutural: pressão moral compulsiva combinada à indefinição de limites amplia o desgaste de decisão.";
    } else if (simEspontaneidade === 0 && simErro === 0) {
      riskPercent = 100;
      veredicto = "COLAPSO DE CRISTALIZAÇÃO";
      veredictoColor = "text-rose-500 border-rose-500/60 bg-rose-500/10";
      calculatedNote = "0% Espontaneidade (λ) e 0% Margem de Erro (Δ_sim) no modelo.";
      structuralReading = "Rigidez estrutural sem margem de variação ou absorção; alta fragilidade diante de imprevistos.";
    } else if (riskPercent >= 75) {
      veredicto = "COMPACTAÇÃO TÉRMICA ALTA";
      veredictoColor = "text-rose-400 border-rose-400/60 bg-rose-400/10";
      calculatedNote = `Carga calculada para ${simHabilidade.toUpperCase()} excede a dissipação atual (${activeDampenersCount}/6 amortecedores).`;
      structuralReading = "O custo heurístico no chassi supera a capacidade de alívio configurada; o operador pode avaliar redução de carga ou reforço de amortecimento.";
    } else if (riskPercent >= 45) {
      veredicto = "SATURAÇÃO DE RECURSOS";
      veredictoColor = "text-amber-400 border-amber-400/60 bg-amber-400/10";
      calculatedNote = `Saturação moderada no modelo (déficit estimado de ${dampenerShortage > 0 ? dampenerShortage : 1} amortecedor(es)).`;
      structuralReading = "Há tendência de acúmulo térmico caso o ritmo permaneça sem novos limites ou pausas regenerativas.";
    }

    const singleEpistemicAlert = isOnlyUrgenciaMoral
      ? "Urgência Moral ativa isoladamente: sinal de pressão temporal ou ética percebida. A trava máxima (100%) dispara apenas quando combinada com Resp. Difusa."
      : isOnlyRespDifusa
        ? "Resp. Difusa ativa isoladamente: sinal de responsabilidade sem contorno claro. A trava máxima (100%) dispara apenas quando combinada com Urgência Moral."
        : null;

    return {
      m0Val,
      custoBiologico,
      massaCausal,
      activeDampenersCount,
      coerenciaChassi,
      valDelta,
      nablaEstabilizacao,
      valLambda,
      valLdc1,
      valLdc2,
      valLdc3,
      requiredDampeners,
      dampenerShortage,
      cargaTermicaTotal,
      capacidadeDissipacao,
      riskPercent,
      isEmergencyLock,
      isOnlyUrgenciaMoral,
      isOnlyRespDifusa,
      veredicto,
      veredictoColor,
      calculatedNote,
      structuralReading,
      singleEpistemicAlert,
    };
  }, [
    simMassaBase,
    simHabilidade,
    simAmortecedores,
    simLambdaCoerencia,
    simErro,
    simLambdaAncoragem,
    simEspontaneidade,
    simUrgenciaMoral,
    simResponsabilidadeDifusa,
  ]);

  // Predefined System Preset Scenarios
  const PRESET_SCENARIOS: Record<string, Partial<NovaInputState>> = {
    sobrecarga_projeto: DEFAULT_INITIAL_STATE,
    blindagem_existencial: {
      radarDelta: { energia: 3, tempo: 4, dinheiro: 3, relacionamentos: 2, projeto: 3, saude: 2 },
      identificadores: { ruidos: 2, inconsistencias: 2, custosOcultos: 3, fragilidades: 2, saturacao: 2 },
      salaCircular: { valeProcessamento: 9, coerenciaEstrutural: true, custoEnergetico: true, recorrencia: false, valorProcessamento: true },
      compressao: "Operação altamente blindada com rotinas estritas de baixo atrito biológico e foco em atividades de alto valor de processamento.",
      malha: {
        fixadores: "Contratos de longo prazo estáveis com termos fechados e processos auto-geridos.",
        pontes: "Delegação completa de rotina para assistentes operacionais com scripts autônomos.",
        dependencias: "Sistemas em nuvem automatizados rodando rotinas de monitoramento assíncronas.",
        tensoes: "Mínima tensão, sem frentes concorrentes de escopo indefinido.",
        rPrevio: "Documentos de processos desenhados previamente.",
        massaM: "Inércia operacional de delegar as primeiras tarefas.",
        rInteracao: "Briefing semanal de 30 minutos.",
        rPosQuadrado: "Entrega autônoma sem supervisão constante.",
        rE2: "Foco livre em novos canais de monetização e vida saudável.",
        nablaEstabilizado: "Dashboard de governança ativa e checklist rígido de descompressão diária.",
        lambdaInicial: "Intenção de delegar tarefas.",
        projecaoP: "Treinamento de equipe.",
        acoplamento: "Ajuste fino de dúvidas.",
        deltaVariacao: "Pequenos ruídos de início de escopo.",
        elevReflexiva: "Manual de processos completo.",
        lambdaLinha: "Transição concluída com absoluto sucesso.",
        habilidadesCondicionadas: "c1 (Habilidades mecânicas delegáveis)."
      },
      fosso: {
        massaNaoRecorrente: "Nenhuma pendência recorrente aberta.",
        redundancia: "Controle centralizado unificado.",
        ruidoResidual: "Silenciador ativo em canais externos de bate-papo.",
        analiseSemRetorno: "Sem reuniões sem hipótese de ação imediata."
      },
      estadoReflexivoAtual: 2.80,
      marchaAtivaOverride: "M8",
      simEspontaneidade: 6,
      simErro: 3,
      simHabilidade: "c4",
      simAmortecedores: ["descanso", "regras_claras", "redundancia", "cobertura"]
    },
    fadiga_critica: {
      radarDelta: { energia: 9, tempo: 10, dinheiro: 7, relacionamentos: 8, projeto: 9, saude: 9 },
      identificadores: { ruidos: 9, inconsistencias: 9, custosOcultos: 8, fragilidades: 10, saturacao: 10 },
      salaCircular: { valeProcessamento: 2, coerenciaEstrutural: false, custoEnergetico: false, recorrencia: true, valorProcessamento: false },
      compressao: "Saturação total do operador sob rotina corporativa exaustiva e conflitos agudos de faturamento sem janelas de descompressão ativa.",
      malha: {
        fixadores: "Cobranças ininterruptas por canais de mensagens instantâneas pessoais 24h.",
        pontes: "Respostas emocionais reativas em reuniões emergenciais e promessas de prazos inexequíveis.",
        dependencias: "Aprovação manual centralizada de cada pequeno detalhe do produto pelo fundador.",
        tensoes: "Dores de cabeça constantes por falta de sono e ansiedade sobre as contas do mês.",
        rPrevio: "Prazos estourados de projetos secundários.",
        massaM: "Inércia de aceitar qualquer nova demanda por medo de insolvência.",
        rInteracao: "Ruídos de bate-papo gerando desvios atencionais contínuos.",
        rPosQuadrado: "Estresse acumulado transbordando para os relacionamentos íntimos.",
        rE2: "Esgotamento biológico seletivo de energia mental para tomada de decisão de alto nível.",
        nablaEstabilizado: "Nenhuma blindagem operacional ativa criada no sistema.",
        lambdaInicial: "Sobrevivência diária sem meta definida.",
        projecaoP: "Fazer hora extra na madrugada para compensar o tempo perdido.",
        acoplamento: "Piora nas entregas e mais pressão do cliente.",
        deltaVariacao: "Instabilidades contínuas e panes de atenção.",
        elevReflexiva: "Nenhum aprendizado sistematizado por cansaço excessivo.",
        lambdaLinha: "Regime reativo de contenção de danos contínuo.",
        habilidadesCondicionadas: "c1 (Trabalho mecânico sob altíssimo estresse)."
      },
      fosso: {
        massaNaoRecorrente: "Discussões cíclicas sobre erros repetitivos que poderiam ser automatizados.",
        redundancia: "Múltiplas planilhas de tarefas não lidas ou desatualizadas.",
        ruidoResidual: "E-mails corporativos, canais informais e alertas piscando constantemente na tela.",
        analiseSemRetorno: "Preocupação sem ações concretas sobre o futuro de longo prazo."
      },
      estadoReflexivoAtual: 0.15,
      marchaAtivaOverride: "M1",
      simEspontaneidade: 9,
      simErro: 10,
      simHabilidade: "c1",
      simAmortecedores: []
    },
    fluxo_supercondutor: {
      radarDelta: { energia: 1, tempo: 2, dinheiro: 1, relacionamentos: 2, projeto: 2, saude: 1 },
      identificadores: { ruidos: 1, inconsistencias: 1, custosOcultos: 1, fragilidades: 1, saturacao: 1 },
      salaCircular: { valeProcessamento: 10, coerenciaEstrutural: true, custoEnergetico: true, recorrencia: false, valorProcessamento: true },
      compressao: "Integração plena e vácuo operacional total. O operador atua livre de ruídos, operando em regime de alta-supercondutividade.",
      malha: {
        fixadores: "Sistemas maduros gerando fluxo de caixa previsível e recorrente sem intervenção humana diária.",
        pontes: "Contratos de parceria com agentes experientes sob incentivos alinhados.",
        dependencias: "Infraestrutura escalável sob governança impecável.",
        tensoes: "Alinhamento estrito de metas with valores de vida essenciais.",
        rPrevio: "Histórico de sucesso em lançamentos simplificados.",
        massaM: "Estabilidade mecânica de processos.",
        rInteracao: "Zero reuniões táticas; alinhamentos 100% assíncronos.",
        rPosQuadrado: "Resultados exponenciais se auto-multiplicando no mercado.",
        rE2: "Supercondutividade criativa permitindo novas criações teóricas impecáveis.",
        nablaEstabilizado: "Vedações sistêmicas absolutas de caixa e agenda.",
        lambdaInicial: "Ideação pura de novas teorias.",
        projecaoP: "Publicação científica e filosófica.",
        acoplamento: "Acolhimento imediato pela comunidade científica.",
        deltaVariacao: "Desvios mínimos controlados por automação inteligente.",
        elevReflexiva: "Consolidação de novas marchas teóricas.",
        lambdaLinha: "Vácuo operacional soberano mantido com louvor.",
        habilidadesCondicionadas: "c4 (Habilidades sistêmicas amplas)."
      },
      fosso: {
        massaNaoRecorrente: "Nenhuma.",
        redundancia: "Zero redundâncias operacionais.",
        ruidoResidual: "Zero ruídos ou interrupções externas.",
        analiseSemRetorno: "Zero análises infrutíferas."
      },
      estadoReflexivoAtual: 3.45,
      marchaAtivaOverride: "M8",
      simEspontaneidade: 2,
      simErro: 1,
      simHabilidade: "c4",
      simAmortecedores: ["descanso", "regras_claras", "redundancia", "cobertura", "tolerancia", "duplo_check"]
    }
  };

  const PRESET_LABELS: Record<string, string> = {
    sobrecarga_projeto: "Preset: Sobrecarga de Projeto",
    blindagem_existencial: "Preset: Blindagem Ativa",
    fadiga_critica: "Preset: Fadiga Crítica",
    fluxo_supercondutor: "Preset: Fluxo Supercondutor",
  };

  const clearUserStorageKeys = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("nova_form_data");
      localStorage.removeItem("nova_data_origin");
      localStorage.removeItem("nova_my_analysis_result");
      localStorage.removeItem("nova_my_analysis_origin");
    }
  };

  const resetToEmptyMySituation = () => {
    setPatiMode("minha_situacao");
    setFormData(EMPTY_MY_SITUATION_STATE);
    setDataOrigin({ kind: "operator", label: "Minha situação (ponto de partida neutro)" });
    setHasSavedUserData(false);
    setAnalysisResult(null);
    setAnalysisIsDemo(false);
    setAnalysisOrigin("initial-demo");
    setAnalysisDegradedReason(null);
    setAnalysisError(null);
    clearUserStorageKeys();
    setActiveStep(0);
  };

  const enterDemonstrationMode = (clearSaved = false) => {
    if (clearSaved) {
      clearUserStorageKeys();
      setHasSavedUserData(false);
    }
    setPatiMode("demonstracao");
    setFormData(DEFAULT_INITIAL_STATE);
    setDataOrigin({ kind: "initial-default", label: "Demonstração — dados de exemplo, não são seus" });
    setAnalysisResult(DEFAULT_INITIAL_ANALYSIS);
    setAnalysisOrigin("initial-demo");
    setAnalysisIsDemo(true);
    setAnalysisDegradedReason(null);
    setAnalysisError(null);
    setActiveStep(0);
  };

  const hasCurrentUserEdits = patiMode === "minha_situacao" && !isSamePatiState(formData, EMPTY_MY_SITUATION_STATE);

  const requestSwitchToMySituation = (options?: { fromBannerButton?: boolean }) => {
    if (patiMode === "minha_situacao") return;
    const demoWasEdited = !isSamePatiState(formData, DEFAULT_INITIAL_STATE);
    if (options?.fromBannerButton && !demoWasEdited) {
      resetToEmptyMySituation();
      return;
    }
    setPatiConfirmModal({
      title: "Trocar para “Minha situação”?",
      message: "Os dados de exemplo exibidos agora serão removidos e a triagem abrirá com campos de texto vazios e sliders em posição neutra (5/10).",
      confirmLabel: "Começar com campos vazios",
      cancelLabel: "Continuar na demonstração",
      tone: "cyan",
      onConfirm: () => {
        setPatiConfirmModal(null);
        resetToEmptyMySituation();
      }
    });
  };

  const requestSwitchToDemonstration = () => {
    if (patiMode === "demonstracao") return;
    if (hasCurrentUserEdits) {
      setPatiConfirmModal({
        title: "Trocar para “Demonstração”?",
        message: "Você tem campos preenchidos em “Minha situação”. Ao continuar, eles serão descartados e substituídos pelo cenário de exemplo completo.",
        confirmLabel: "Descartar e ver demonstração",
        cancelLabel: "Manter meus dados",
        tone: "amber",
        onConfirm: () => {
          setPatiConfirmModal(null);
          enterDemonstrationMode(true);
        }
      });
      return;
    }
    enterDemonstrationMode(false);
  };

  const requestClearMySituation = () => {
    setPatiConfirmModal({
      title: "Limpar e começar do zero?",
      message: "Todos os campos de texto serão esvaziados, os sliders voltarão à posição neutra (5/10; M4 · 0,74) e os dados salvos neste navegador serão removidos.",
      confirmLabel: "Limpar tudo",
      cancelLabel: "Cancelar",
      tone: "red",
      onConfirm: () => {
        setPatiConfirmModal(null);
        resetToEmptyMySituation();
      }
    });
  };

  const applyPresetImmediate = (presetKey: string) => {
    const preset = PRESET_SCENARIOS[presetKey];
    if (!preset) return;
    setPatiMode("demonstracao");
    setFormData(prev => mergeWithBaseState(presetKey === "sobrecarga_projeto" ? DEFAULT_INITIAL_STATE : prev, preset));
    setDataOrigin({
      kind: presetKey === "sobrecarga_projeto" ? "initial-default" : "preset",
      label: `Demonstração — ${PRESET_LABELS[presetKey] || presetKey}`,
    });
    if (presetKey === "sobrecarga_projeto") {
      setAnalysisResult(DEFAULT_INITIAL_ANALYSIS);
      setAnalysisOrigin("initial-demo");
    } else {
      setAnalysisResult(null);
    }
    setAnalysisIsDemo(true);
    setAnalysisDegradedReason(null);
    setAnalysisError(null);
    setActiveStep(0);
  };

  const loadPreset = (presetKey: string) => {
    const preset = PRESET_SCENARIOS[presetKey];
    if (!preset) return;
    const label = PRESET_LABELS[presetKey] || `Preset: ${presetKey}`;
    if (patiMode === "minha_situacao") {
      setPatiConfirmModal({
        title: `Substituir campos por “${label}”?`,
        message: hasCurrentUserEdits
          ? "Seus campos atuais em “Minha situação” serão substituídos por este cenário de exemplo, e a triagem entrará no modo Demonstração."
          : "Aplicar este preset preencherá os campos com dados de exemplo e colocará a triagem no modo Demonstração.",
        confirmLabel: "Substituir e usar exemplo",
        cancelLabel: "Cancelar",
        tone: "amber",
        onConfirm: () => {
          setPatiConfirmModal(null);
          clearUserStorageKeys();
          setHasSavedUserData(false);
          applyPresetImmediate(presetKey);
        }
      });
      return;
    }
    applyPresetImmediate(presetKey);
  };

  const saveCurrentScenario = () => {
    const defaultName = `Cenário ${radarLabels.find(l => l.key === Object.entries(formData.radarDelta).reduce((a, b) => a[1] > b[1] ? a : b)[0])?.label || "Campo"} - ${new Date().toLocaleDateString("pt-BR")}`;
    const name = prompt("Insira um nome identificador para esta Sessão de Campo:", defaultName);
    if (name === null) return; // cancelled
    
    const cleanName = name.trim() || defaultName;
    const timestamp = new Date().toLocaleString("pt-BR", { hour12: false });
    const newScenario: SavedScenario = {
      id: "scen_" + Date.now(),
      name: cleanName,
      timestamp,
      state: { ...formData }
    };
    setSavedScenarios(prev => [newScenario, ...prev]);
  };

  const loadCustomScenario = (scen: SavedScenario) => {
    const applySaved = () => {
      setPatiMode("minha_situacao");
      setFormData(prev => ({
        ...mergeWithBaseState(EMPTY_MY_SITUATION_STATE, scen.state),
        modoLambdaLivre: scen.state.modoLambdaLivre ?? prev.modoLambdaLivre
      }));
      setDataOrigin({ kind: "saved-session", label: `Sessão: ${scen.name}` });
      setHasSavedUserData(true);
      setAnalysisIsDemo(false);
      setAnalysisResult(null);
      setActiveStep(0);
    };
    if (hasCurrentUserEdits || patiMode === "demonstracao") {
      setPatiConfirmModal({
        title: `Carregar sessão “${scen.name}”?`,
        message: "Os campos atualmente abertos na triagem serão substituídos por esta sessão salva.",
        confirmLabel: "Carregar sessão",
        cancelLabel: "Cancelar",
        tone: "cyan",
        onConfirm: () => {
          setPatiConfirmModal(null);
          applySaved();
        }
      });
      return;
    }
    applySaved();
  };

  const deleteScenario = (id: string) => {
    if (confirm("Deseja realmente remover esta sessão do armazenamento local deste navegador (localStorage)?")) {
      setSavedScenarios(prev => prev.filter(scen => scen.id !== id));
    }
  };

  const [activeStep, setActiveStep] = useState<number>(0);
  const [showHelpMap, setShowHelpMap] = useState<Record<string, boolean>>({});
  const [showSimTechnicalDetails, setShowSimTechnicalDetails] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  // Guided Tour States
  const [tourStep, setTourStep] = useState<number | null>(null);

  const startGuidedTour = () => {
    setActiveTab("home");
    setTourStep(0);
  };

  // Synchronize tour step with active sidebar step (only for modules steps: indices 3 to 8 correspond to 0 to 5)
  useEffect(() => {
    if (tourStep !== null && tourStep >= 3 && tourStep <= 8) {
      const targetStep = tourStep - 3;
      if (activeStep !== targetStep) {
        setActiveStep(targetStep);
      }
    }
  }, [tourStep]);

  useEffect(() => {
    if (tourStep !== null && tourStep >= 3 && tourStep <= 8) {
      const expectedTourStep = activeStep + 3;
      if (tourStep !== expectedTourStep) {
        setTourStep(expectedTourStep);
      }
    }
  }, [activeStep]);

  // Synchronize side-over panels and tabs with current tour step
  useEffect(() => {
    if (tourStep !== null) {
      if (tourStep >= 0 && tourStep <= 2) {
        setActiveTab("home");
        setIsAnalysisPanelOpen(false);
        setIsChatOpen(false);
        if (tourStep === 1) {
          setHomeExperimentTab("simulator");
          setTimeout(() => {
            document.getElementById("home_simulator")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 90);
        } else if (tourStep === 2) {
          setHomeExperimentTab("prometheus");
          setTimeout(() => {
            document.getElementById("bloco_prometheus")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 90);
        }
      } else if (tourStep >= 3 && tourStep <= 8) {
        setActiveTab("modules");
        setIsAnalysisPanelOpen(false);
        setIsChatOpen(false);
      } else if (tourStep === 9) {
        setActiveTab("modules");
        setIsAnalysisPanelOpen(true);
        setIsChatOpen(false);
      } else if (tourStep === 10 || tourStep === 11) {
        setActiveTab("modules");
        setIsAnalysisPanelOpen(false);
        setIsChatOpen(true);
      } else if (tourStep === 12) {
        setActiveTab("specialized");
        setIsAnalysisPanelOpen(false);
        setIsChatOpen(false);
      } else if (tourStep === 13) {
        setActiveTab("wiki");
        setIsAnalysisPanelOpen(false);
        setIsChatOpen(false);
      } else if (tourStep === 14) {
        setActiveTab("doi");
        setIsAnalysisPanelOpen(false);
        setIsChatOpen(false);
      }
    }
  }, [tourStep]);

  // Keyboard navigation for guided tour (ArrowRight, ArrowLeft, Escape)
  useEffect(() => {
    if (tourStep === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept when typing in form inputs or textareas
      const activeTag = (document.activeElement?.tagName || "").toUpperCase();
      if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") {
        return;
      }

      if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        if (tourStep < TOUR_STEPS.length - 1) {
          const next = tourStep + 1;
          setTourStep(next);
          if (next >= 3 && next <= 8) {
            setActiveStep(next - 3);
          }
        } else {
          setTourStep(null);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (tourStep > 0) {
          const prev = tourStep - 1;
          setTourStep(prev);
          if (prev >= 3 && prev <= 8) {
            setActiveStep(prev - 3);
          }
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        setTourStep(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [tourStep]);

  const toggleHelp = (key: string) => {
    setShowHelpMap(prev => ({ ...prev, [key]: !prev[key] }));
  };
  const [activeHelpTopic, setActiveHelpTopic] = useState<HelpTopic | null>(null);

  useEffect(() => {
    const handleOpenHelpEvent = (e: any) => {
      const topicKey = e.detail?.topicKey;
      if (topicKey && HELP_TOPICS[topicKey]) {
        setActiveHelpTopic(HELP_TOPICS[topicKey]);
      }
    };
    window.addEventListener("nova:open-help", handleOpenHelpEvent);
    return () => window.removeEventListener("nova:open-help", handleOpenHelpEvent);
  }, []);

  type AppTabId = "home" | "modules" | "specialized" | "wiki" | "doi" | "criador" | "interop" | "atlas" | "apoiar";
  type HomeExperimentTab = "marchas" | "simulator" | "prometheus" | "quick-actions";
  interface ReturnPoint {
    label: string;
    tab: AppTabId;
    scrollY: number;
    doorId: MarchaId | null;
    activeStep: number;
    explorePanel: HomeExplorePanel;
    experimentTab: HomeExperimentTab;
    deepPanel04: HomeDeepPanel04;
    deepPanel05: HomeDeepPanel05;
    isMatrixExpanded: boolean;
    isHeroBaseExpanded: boolean;
    isExploreMoreExpanded: boolean;
    isHomeExperimentExpanded: boolean;
    isDeepen04Expanded: boolean;
    isApply05Expanded: boolean;
  }

  const resolveInitialRouteFromLocation = (): {
    tab: AppTabId;
    wikiLayer: "camada1" | "camada2" | "camada3" | "protocols" | "catalog" | "lenses";
    wikiPage: string;
    homeBlock: HomeBlockTarget | null;
  } => {
    if (typeof window === "undefined") {
      return { tab: "home", wikiLayer: "camada1", wikiPage: "", homeBlock: null };
    }
    const cleanPath = window.location.pathname.replace(/\/+$/, "").toLowerCase();
    switch (cleanPath) {
      case "/wiki":
        return { tab: "wiki", wikiLayer: "camada1", wikiPage: "", homeBlock: null };
      case "/teoria":
        return { tab: "wiki", wikiLayer: "camada1", wikiPage: "rrc", homeBlock: null };
      case "/ldc":
        return { tab: "wiki", wikiLayer: "camada3", wikiPage: "ldc", homeBlock: null };
      case "/lentes":
        return { tab: "wiki", wikiLayer: "lenses", wikiPage: "", homeBlock: null };
      case "/protocolos":
        return { tab: "wiki", wikiLayer: "protocols", wikiPage: "", homeBlock: null };
      case "/catalogo":
        return { tab: "doi", wikiLayer: "catalog", wikiPage: "", homeBlock: null };
      case "/atlas":
        return { tab: "atlas", wikiLayer: "camada1", wikiPage: "", homeBlock: null };
      case "/interop":
        return { tab: "interop", wikiLayer: "camada1", wikiPage: "", homeBlock: null };
      case "/criador":
        return { tab: "criador", wikiLayer: "camada1", wikiPage: "", homeBlock: null };
      case "/apoiar":
        return { tab: "apoiar", wikiLayer: "camada1", wikiPage: "", homeBlock: null };
      default:
        return { tab: "home", wikiLayer: "camada1", wikiPage: "", homeBlock: null };
    }
  };

  const initialRoute = resolveInitialRouteFromLocation();

  const [activeTab, setActiveTab] = useState<AppTabId>(initialRoute.tab);
  const [activeHomeBlock, setActiveHomeBlock] = useState<HomeBlockTarget | null>(initialRoute.homeBlock);
  const [isProdutosModalOpen, setIsProdutosModalOpen] = useState<boolean>(false);
  const [isUseWithAiModalOpen, setIsUseWithAiModalOpen] = useState<boolean>(false);
  const [selectedMarchaDoorId, setSelectedMarchaDoorId] = useState<MarchaId | null>(null);
  const [returnHistory, setReturnHistory] = useState<ReturnPoint[]>([]);
  const [isReturnBarDismissed, setIsReturnBarDismissed] = useState<boolean>(false);
  const pendingRestoreScrollYRef = useRef<number | null>(null);
  const skipNextTabAutoScrollRef = useRef<boolean>(false);
  const scrollRestoreCleanupRef = useRef<(() => void) | null>(null);

  const scheduleScrollRestore = (targetY: number) => {
    if (typeof window === "undefined") return;
    scrollRestoreCleanupRef.current?.();
    scrollRestoreCleanupRef.current = null;

    if (targetY <= 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    let cancelled = false;
    let rafId1 = 0;
    let rafId2 = 0;
    let pollTimer: number | null = null;
    let maxWaitTimer: number | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let lastScrollHeight = document.documentElement.scrollHeight;
    let lastAttemptedScrollHeight = -1;

    const cleanup = () => {
      if (cancelled) return;
      cancelled = true;
      if (rafId1) cancelAnimationFrame(rafId1);
      if (rafId2) cancelAnimationFrame(rafId2);
      if (pollTimer !== null) window.clearInterval(pollTimer);
      if (maxWaitTimer !== null) window.clearTimeout(maxWaitTimer);
      resizeObserver?.disconnect();
      if (scrollRestoreCleanupRef.current === cleanup) {
        scrollRestoreCleanupRef.current = null;
      }
    };

    scrollRestoreCleanupRef.current = cleanup;

    const attemptScroll = (finalTry = false) => {
      if (cancelled) return;
      const docHeight = document.documentElement.scrollHeight;
      const canReachTarget = docHeight >= targetY + Math.min(window.innerHeight * 0.25, 160);
      if (canReachTarget || finalTry) {
        if (docHeight !== lastAttemptedScrollHeight || finalTry) {
          lastAttemptedScrollHeight = docHeight;
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
        if (canReachTarget || finalTry) {
          cleanup();
        }
      }
    };

    rafId1 = requestAnimationFrame(() => {
      rafId2 = requestAnimationFrame(() => {
        if (cancelled) return;
        const docHeight = document.documentElement.scrollHeight;
        if (docHeight >= targetY + Math.min(window.innerHeight * 0.25, 160)) {
          attemptScroll(true);
          return;
        }
        if (typeof ResizeObserver !== "undefined" && document.body) {
          resizeObserver = new ResizeObserver(() => {
            const nextHeight = document.documentElement.scrollHeight;
            if (nextHeight !== lastScrollHeight) {
              lastScrollHeight = nextHeight;
              attemptScroll(false);
            }
          });
          resizeObserver.observe(document.body);
        }
        pollTimer = window.setInterval(() => {
          attemptScroll(false);
        }, 75);
        maxWaitTimer = window.setTimeout(() => {
          attemptScroll(true);
        }, 900);
      });
    });
  };

  // Home Page Progressive Disclosure States (kept above return helpers so COR-07 captures them)
  const [isHeroBaseExpanded, setIsHeroBaseExpanded] = useState<boolean>(false);
  const [isExploreMoreExpanded, setIsExploreMoreExpanded] = useState<boolean>(false);
  const [isHomeExperimentExpanded, setIsHomeExperimentExpanded] = useState<boolean>(false);
  const [isDeepen04Expanded, setIsDeepen04Expanded] = useState<boolean>(false);
  const [isApply05Expanded, setIsApply05Expanded] = useState<boolean>(false);
  const [isMatrixExpanded, setIsMatrixExpanded] = useState<boolean>(false);
  const [homeExplorePanel, setHomeExplorePanel] = useState<HomeExplorePanel>("none");
  const [homeExperimentTab, setHomeExperimentTab] = useState<HomeExperimentTab>("marchas");
  const [homeDeepPanel04, setHomeDeepPanel04] = useState<HomeDeepPanel04>("none");
  const [homeDeepPanel05, setHomeDeepPanel05] = useState<HomeDeepPanel05>("none");

  const TAB_LABELS: Record<AppTabId, string> = {
    home: "Página Inicial",
    modules: "Módulos de Operação",
    specialized: "10 Usos Especializados",
    wiki: "Wiki Teórica",
    doi: "Documentos & DOI",
    criador: "Sobre o Criador",
    interop: "Interoperabilidade IA",
    atlas: "Atlas N.O.V.A.",
    apoiar: "Apoiar N.O.V.A.",
  };

  const pushReturnPoint = (originLabel?: string) => {
    if (typeof window === "undefined") return;
    const currentScrollY = Math.round(window.scrollY || window.pageYOffset || 0);
    const homeContextualLabel =
      selectedMarchaDoorId
        ? `Porta ${selectedMarchaDoorId}`
        : isMatrixExpanded
          ? "Documento Matriz (Início)"
          : homeDeepPanel04 !== "none"
            ? `Aprofundar (${homeDeepPanel04})`
            : homeDeepPanel05 !== "none"
              ? `Aplicar (${homeDeepPanel05})`
              : homeExplorePanel !== "none"
                ? `Explorar (${homeExplorePanel})`
                : homeExperimentTab !== "marchas"
                  ? `Experimentar (${homeExperimentTab})`
                  : TAB_LABELS.home;
    const resolvedLabel =
      originLabel || (activeTab === "home" ? homeContextualLabel : TAB_LABELS[activeTab]);
    const entry: ReturnPoint = {
      label: resolvedLabel,
      tab: activeTab,
      scrollY: currentScrollY,
      doorId: selectedMarchaDoorId,
      activeStep,
      explorePanel: homeExplorePanel,
      experimentTab: homeExperimentTab,
      deepPanel04: homeDeepPanel04,
      deepPanel05: homeDeepPanel05,
      isMatrixExpanded,
      isHeroBaseExpanded,
      isExploreMoreExpanded,
      isHomeExperimentExpanded,
      isDeepen04Expanded,
      isApply05Expanded,
    };
    setReturnHistory((prev) => {
      const last = prev[prev.length - 1];
      if (
        last &&
        last.tab === entry.tab &&
        last.doorId === entry.doorId &&
        last.explorePanel === entry.explorePanel &&
        last.experimentTab === entry.experimentTab &&
        last.deepPanel04 === entry.deepPanel04 &&
        last.deepPanel05 === entry.deepPanel05 &&
        last.isMatrixExpanded === entry.isMatrixExpanded &&
        last.isHeroBaseExpanded === entry.isHeroBaseExpanded &&
        last.isExploreMoreExpanded === entry.isExploreMoreExpanded &&
        last.isHomeExperimentExpanded === entry.isHomeExperimentExpanded &&
        last.isDeepen04Expanded === entry.isDeepen04Expanded &&
        last.isApply05Expanded === entry.isApply05Expanded &&
        Math.abs(last.scrollY - entry.scrollY) < 24 &&
        last.label === entry.label
      ) {
        return prev;
      }
      return [...prev.slice(-14), entry];
    });
    setIsReturnBarDismissed(false);
  };

  const latestReturnPoint = returnHistory.length > 0 ? returnHistory[returnHistory.length - 1] : null;

  const handleReturnWhereWas = () => {
    if (!latestReturnPoint) return;
    const target = latestReturnPoint;
    setReturnHistory((prev) => prev.slice(0, -1));
    setSelectedMarchaDoorId(target.doorId);
    setActiveStep(target.activeStep);
    setHomeExplorePanel(target.explorePanel);
    setHomeExperimentTab(target.experimentTab);
    setHomeDeepPanel04(target.deepPanel04);
    setHomeDeepPanel05(target.deepPanel05);
    setIsMatrixExpanded(target.isMatrixExpanded);
    setIsHeroBaseExpanded(target.isHeroBaseExpanded);
    setIsExploreMoreExpanded(target.isExploreMoreExpanded);
    setIsHomeExperimentExpanded(target.isHomeExperimentExpanded);
    setIsDeepen04Expanded(target.isDeepen04Expanded);
    setIsApply05Expanded(target.isApply05Expanded);
    if (activeTab !== target.tab) {
      pendingRestoreScrollYRef.current = target.scrollY;
      setActiveTab(target.tab);
    } else {
      pendingRestoreScrollYRef.current = null;
      scheduleScrollRestore(target.scrollY);
    }
  };

  // Ajuste de altura e posicionamento de tela para cada área acessada
  useEffect(() => {
    if (pendingRestoreScrollYRef.current !== null) {
      const targetY = pendingRestoreScrollYRef.current;
      pendingRestoreScrollYRef.current = null;
      scheduleScrollRestore(targetY);
      return;
    }
    scrollRestoreCleanupRef.current?.();
    if (skipNextTabAutoScrollRef.current) {
      skipNextTabAutoScrollRef.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);
  const [activeRightTab, setActiveRightTab] = useState<"telemetry" | "analysis">("telemetry");
  const [telemetrySubTab, setTelemetrySubTab] = useState<"sintese" | "graficos" | "auditoria">("sintese");
  const [copiedTelemetry, setCopiedTelemetry] = useState<boolean>(false);
  const [wikiSearch, setWikiSearch] = useState<string>("");
  const [protocolSearch, setProtocolSearch] = useState<string>("");
  const [wikiLayer, setWikiLayer] = useState<"camada1" | "camada2" | "camada3" | "protocols" | "catalog" | "lenses">(initialRoute.wikiLayer);
  const [selectedWikiPage, setSelectedWikiPage] = useState<string>(initialRoute.wikiPage);
  
  // Bookmark state for wiki terms
  const [wikiFavorites, setWikiFavorites] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("nova_wiki_favorites");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Erro ao carregar favoritos da wiki", e);
        }
      }
    }
    return [];
  });
  const [showOnlyFavorites, setShowOnlyFavorites] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem("nova_wiki_favorites", JSON.stringify(wikiFavorites));
  }, [wikiFavorites]);
  
  
  // Real analysis output state & explicit origin/error tracking (COR-03 + PAINEL VIVO)
  const [analysisResult, setAnalysisResult] = useState<NovaAnalysisResponse | null>(() => {
    if (typeof window !== "undefined" && storedUserSessionRef.current) {
      try {
        const saved = localStorage.getItem("nova_my_analysis_result");
        if (saved) return JSON.parse(saved);
      } catch (_) {}
    }
    return null;
  });
  const [analysisOrigin, setAnalysisOrigin] = useState<AnalysisOrigin>(() => {
    if (typeof window !== "undefined" && storedUserSessionRef.current) {
      const saved = localStorage.getItem("nova_my_analysis_origin");
      if (saved === "sophira-live" || saved === "local-fallback") return saved;
    }
    return "initial-demo";
  });
  const [analysisIsDemo, setAnalysisIsDemo] = useState<boolean>(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisDegradedReason, setAnalysisDegradedReason] = useState<string | null>(null);
  const [analysisElapsedSec, setAnalysisElapsedSec] = useState<number>(0);
  const analysisAbortRef = useRef<AbortController | null>(null);
  const analysisManualCancelRef = useRef<boolean>(false);

  // Persist user's own analysis result across reloads (never persist demo results)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (patiMode === "minha_situacao" && !analysisIsDemo && analysisResult) {
      localStorage.setItem("nova_my_analysis_result", JSON.stringify(analysisResult));
      localStorage.setItem("nova_my_analysis_origin", analysisOrigin);
    } else if (patiMode === "minha_situacao" && !analysisResult) {
      localStorage.removeItem("nova_my_analysis_result");
      localStorage.removeItem("nova_my_analysis_origin");
    }
  }, [analysisResult, analysisOrigin, analysisIsDemo, patiMode]);

  const [lastChatOrigin, setLastChatOrigin] = useState<ChatOrigin>("initial");
  const [chatError, setChatError] = useState<string | null>(null);
  const [chatElapsedSec, setChatElapsedSec] = useState<number>(0);
  const chatAbortRef = useRef<AbortController | null>(null);
  const chatManualCancelRef = useRef<boolean>(false);

  const [selectedSpecializedContextId, setSelectedSpecializedContextId] = useState<string>("analise_projetos");
  const [highlightedIntentPathId, setHighlightedIntentPathId] = useState<string | null>(null);
  const [isFloatingToolsOpen, setIsFloatingToolsOpen] = useState<boolean>(false);

  const syncHomeNavigationState = (elementId: string, expandKind?: string) => {
    // Stage 01 · Base expandível do Hero
    if (elementId === "home-matrix-explorer") {
      setIsHeroBaseExpanded(true);
      setIsMatrixExpanded(true);
    }
    if (elementId === "home-essential-principles") {
      setIsHeroBaseExpanded(true);
    }

    // Stage 02 · Explorar drawers (somente quando o destino está dentro de "mais caminhos")
    if (elementId === "home-ecosystem-map") {
      setIsExploreMoreExpanded(true);
      setHomeExplorePanel("map");
    }
    if (elementId === "home-dimensions-section" || elementId === "home-instruments-section") {
      setIsExploreMoreExpanded(true);
      setHomeExplorePanel("dimensions");
    }
    if (
      elementId === "home-intent-paths" ||
      elementId.startsWith("intent-path-") ||
      expandKind === "intent-paths"
    ) {
      setIsExploreMoreExpanded(true);
      setHomeExplorePanel("intents");
    }

    // Stage 03 · Experimentar workbench (auto-expande a bancada ao navegar direto)
    if (elementId === "home-stage-experimentar") {
      setIsHomeExperimentExpanded(true);
    }
    if (elementId === "home-eight-doors") {
      setIsHomeExperimentExpanded(true);
      setHomeExperimentTab("marchas");
    }
    if (elementId === "home_simulator" || expandKind === "simulator") {
      setIsHomeExperimentExpanded(true);
      setHomeExperimentTab("simulator");
    }
    if (elementId === "bloco_prometheus" || expandKind === "prometheus") {
      setIsHomeExperimentExpanded(true);
      setHomeExperimentTab("prometheus");
    }
    if (elementId === "home-quick-actions" || expandKind === "quick-actions") {
      setIsHomeExperimentExpanded(true);
      setHomeExperimentTab("quick-actions");
    }

    // Stages 04 & 05 · Aprofundar & Aplicar (metades independentes + leitor profundo)
    if (elementId === "home-stage-deepen") {
      setIsDeepen04Expanded(true);
    }
    if (elementId === "home-stage-apply") {
      setIsApply05Expanded(true);
    }
    if (elementId === "bloco_teoria" || expandKind === "theory") {
      setIsDeepen04Expanded(true);
      setHomeDeepPanel04("theory");
    }
    if (elementId === "home-epistemic-foundations") {
      setIsDeepen04Expanded(true);
      setHomeDeepPanel04("epistemic");
    }
    if (elementId === "home-five-modules" || expandKind === "five-modules") {
      setIsApply05Expanded(true);
      setHomeDeepPanel05("five-modules");
    }
    if (elementId === "home-acronym-block" || expandKind === "acronym") {
      setIsDeepen04Expanded(true);
      setHomeDeepPanel04("acronym");
    }
    if (elementId === "home-permanent-rules" || expandKind === "permanent-rules") {
      setIsApply05Expanded(true);
      setHomeDeepPanel05("rules");
    }

    if (elementId.startsWith("intent-path-")) {
      setHighlightedIntentPathId(elementId.replace("intent-path-", ""));
    } else {
      setHighlightedIntentPathId(null);
    }
  };

  const handleExpandAndScroll = (elementId: string, expandKind?: string) => {
    if (activeTab !== "home") {
      skipNextTabAutoScrollRef.current = true;
      setActiveTab("home");
    }
    setActiveHomeBlock(elementId as HomeBlockTarget);
    syncHomeNavigationState(elementId, expandKind);
    setTimeout(() => {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
          block: elementId.startsWith("intent-path-") ? "center" : "start",
        });
      }
    }, 95);
  };

  const openHomeBlock = (blockId: HomeBlockTarget) => {
    handleExpandAndScroll(blockId);
  };

  useEffect(() => {
    if (!isFloatingToolsOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFloatingToolsOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [isFloatingToolsOpen]);

  // Sophira Chat custom type for message history
  type SophiraMessage = {
    role: "user" | "assistant";
    text: string;
    timestamp: string;
    origin?: ChatOrigin;
    degradedReason?: string;
    canRetry?: boolean;
    canceled?: boolean;
    suggestedFormUpdates?: any;
    relatedDocuments?: RelatedDocument[];
    atlasReference?: {
      groupNumber: number;
      groupName: string;
      points: { number: number; name: string; operatorSymbol?: string }[];
      depth?: number;
      justification?: string;
      deepenPrompt?: string;
    };
  };

  const formatMessageForCopy = (msg: SophiraMessage): string => {
    let out = msg.text;
    if (msg.atlasReference) {
      out += `\n\nCartografia Atlas N.O.V.A.: Grupo ${msg.atlasReference.groupNumber} — ${msg.atlasReference.groupName} (${msg.atlasReference.points.map(p => `P${p.number} ${p.name}`).join(", ")})`;
    }
    if (msg.relatedDocuments && msg.relatedDocuments.length > 0) {
      const docsText = msg.relatedDocuments
        .map(d => `${d.title} — ${d.relation}\n[Ler documento]: ${d.url || OSF_PROJETO_URL}`)
        .join("\n\n");
      out += `\n\nDocumentos relacionados:\n${docsText}`;
    }
    return out;
  };

  // Sophira Integrada assistant chat & modals state
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);
  const [isSophiraDoorOpen, setIsSophiraDoorOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isFullWikiModalOpen, setIsFullWikiModalOpen] = useState<boolean>(false);
  const [wikiModalMode, setWikiModalMode] = useState<"visual" | "ai-text">("visual");
  const [copiedFullWiki, setCopiedFullWiki] = useState<boolean>(false);
  const [copiedPage, setCopiedPage] = useState<boolean>(false);

  // Section Synthesis states
  const [generatingSynthesis, setGeneratingSynthesis] = useState<boolean>(false);
  const [synthesisElapsedSec, setSynthesisElapsedSec] = useState<number>(0);
  const synthesisAbortRef = useRef<AbortController | null>(null);
  const synthesisManualCancelRef = useRef<boolean>(false);
  const [synthesisResult, setSynthesisResult] = useState<{
    synthesisMarkdown: string;
    suggestedTravessia: any | null;
    executionMode?: string;
    degradedMode?: boolean;
    degradedReason?: string;
    canRetry?: boolean;
  } | null>(null);
  const [applySuccess, setApplySuccess] = useState<boolean>(false);
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  const cancelGenerateSynthesis = () => {
    if (synthesisAbortRef.current) {
      synthesisManualCancelRef.current = true;
      synthesisAbortRef.current.abort("manual-cancel");
    }
  };

  const handleGenerateSynthesis = async () => {
    if (synthesisAbortRef.current) {
      synthesisManualCancelRef.current = false;
      synthesisAbortRef.current.abort("superseded");
    }
    const controller = new AbortController();
    synthesisAbortRef.current = controller;
    synthesisManualCancelRef.current = false;

    setGeneratingSynthesis(true);
    setSynthesisElapsedSec(0);
    setApplySuccess(false);

    const startedAt = Date.now();
    const intervalId = window.setInterval(() => {
      setSynthesisElapsedSec(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    const timeoutId = window.setTimeout(() => controller.abort("timeout"), 48000);

    try {
      const response = await fetch("/api/generate-synthesis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ formData })
      });
      const execModeHeader = response.headers.get("X-Nova-Execution-Mode");
      const data = await response.json();
      if (!response.ok || typeof data?.synthesisMarkdown !== "string") {
        const errMsg = data?.error || `Falha ao gerar síntese de seção (HTTP ${response.status}).`;
        setSynthesisResult({
          synthesisMarkdown: `### **Modo Local / Degradado Ativo — Aviso de Sincronização SDF**\n\nNão foi possível consolidar a síntese completa nesta tentativa: ${errMsg}`,
          suggestedTravessia: null,
          executionMode: "local-fallback",
          degradedMode: true,
          degradedReason: errMsg,
          canRetry: true
        });
        return;
      }
      const isDegraded =
        execModeHeader === "local-fallback" ||
        execModeHeader === "composite-degraded" ||
        data?.degradedMode === true;
      setSynthesisResult({
        ...data,
        executionMode: data.executionMode || execModeHeader || "sophira-live",
        degradedMode: isDegraded
      });
    } catch (error: any) {
      const wasManualCancel = synthesisManualCancelRef.current;
      const wasTimeout = controller.signal.aborted && !wasManualCancel;
      console.error("Erro ao gerar síntese via API:", error);
      setSynthesisResult({
        synthesisMarkdown: wasManualCancel
          ? "### **Síntese Cancelada pelo Operador**\n\nA geração foi interrompida antes da conclusão. Os dados preenchidos no painel permanecem intactos."
          : wasTimeout
            ? "### **Modo Local / Degradado — Tempo Excedido (48s)**\n\nA geração da síntese SDF excedeu o limite operacional de 48 segundos. Você pode tentar novamente preservando o contexto atual."
            : "### **Modo Local / Degradado — Falha de Conexão SDF**\n\nNão foi possível conectar ao servidor para consolidar a síntese completa. Tente novamente.",
        suggestedTravessia: null,
        executionMode: "local-fallback",
        degradedMode: true,
        degradedReason: wasManualCancel ? "Cancelado pelo operador" : wasTimeout ? "Timeout de 48s" : error?.message,
        canRetry: true
      });
    } finally {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
      if (synthesisAbortRef.current === controller) {
        synthesisAbortRef.current = null;
      }
      synthesisManualCancelRef.current = false;
      setGeneratingSynthesis(false);
    }
  };

  const handleApplySuggestedTravessia = () => {
    if (!synthesisResult || !synthesisResult.suggestedTravessia) return;
    updateFormDataAsOperator((prev) => ({
      ...prev,
      travessia: {
        ...prev.travessia,
        ...synthesisResult.suggestedTravessia
      }
    }));
    setApplySuccess(true);
    setTimeout(() => setApplySuccess(false), 3000);
  };

  const handleDownloadSynthesis = () => {
    if (!synthesisResult) return;
    const element = document.createElement("a");
    const file = new Blob([synthesisResult.synthesisMarkdown], { type: "text/plain;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = `Sintese_Seccional_SDF_${formData.travessia.objetivoAtual ? formData.travessia.objetivoAtual.replace(/\s+/g, "_") : "Secao"}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleCopySynthesis = () => {
    if (!synthesisResult) return;
    navigator.clipboard.writeText(synthesisResult.synthesisMarkdown);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 3000);
  };

  const parseBoldText = (text: string) => {
    const parts = text.split(/\*\*([^*]+)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="text-white font-semibold font-mono">{part}</strong>;
      }
      return part;
    });
  };

  const renderSynthesisMarkdown = (markdown: string) => {
    if (!markdown) return null;
    const lines = markdown.split("\n");
    return lines.map((line, idx) => {
      if (line.startsWith("###")) {
        return (
          <h4 key={idx} className="text-nova-cyan text-[12.5px] font-mono font-bold mt-4 mb-2 border-b border-nova-border/20 pb-1 flex items-center gap-1.5 uppercase">
            <span>⚙</span> {line.replace("###", "").replace(/\*/g, "").trim()}
          </h4>
        );
      }
      if (line.trim() === "---") {
        return <hr key={idx} className="my-3 border-nova-border/20" />;
      }
      if (line.trim().startsWith("-") || line.trim().startsWith("*")) {
        const cleanText = line.replace(/^[\s-*]+/, "").trim();
        return (
          <div key={idx} className="flex gap-2 items-start text-[11px] text-gray-300 my-1 font-sans">
            <span className="text-nova-purple font-mono select-none mt-0.5">▪</span>
            <span>{parseBoldText(cleanText)}</span>
          </div>
        );
      }
      return (
        <p key={idx} className="text-[11.5px] text-gray-300 leading-relaxed my-1.5 font-sans">
          {parseBoldText(line)}
        </p>
      );
    });
  };
  const [selectedWikiCats, setSelectedWikiCats] = useState<string[]>([
    "camada1", "camada2", "camada3", "protocols", "catalog", "lenses", "fixadores", "pontes", "fosso", "diagnosticos"
  ]);
  const [sophiraSubTab, setSophiraSubTab] = useState<"chat" | "modules" | "creator" | "atlas" | "interop">("chat");
  const [sophiraActiveModules, setSophiraActiveModules] = useState<number[]>([0, 1, 2, 3, 4]);
  const [isAnalysisPanelOpen, setIsAnalysisPanelOpen] = useState<boolean>(false);
  const [typedMessage, setTypedMessage] = useState<string>("");
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<SophiraMessage[]>([
    {
      role: "assistant",
      origin: "initial",
      text: "Saudações, Operador. Canal de apoio analítico **Sophira Integrada** online na Interface N.O.V.A. e sincronizado com os parâmetros atuais do painel (distinta da aplicação externa independente Sophira β). Pronta para analisar assinaturas de atrito, fluxos e desvios de regime.\n\n*Nota de Diretriz*: Sob a ótica da RRC, **aparentes excessos ou negligências operativas nunca são definidos como inerentemente bons ou ruins**. O ajuste de qualquer configuração é relativo ao contexto e à decisão soberana do operador humano (λ > 0). Como deseja estruturar a leitura atual?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      relatedDocuments: [
        {
          id: "doc-guia-rapido",
          docNumber: 2,
          title: "2. Guia de Início Rápido — Documento Operacional Mínimo",
          relation: "Apresenta procedimentos mínimos para iniciar e operar ciclos com assistência e alinhamento operacional limpo.",
          url: getOsfDocumentUrl(2),
          wikiId: "doc-guia-rapido"
        },
        {
          id: "doc-abstract",
          docNumber: 1,
          title: "1. Abstract Estendido — Mapa Estrutural do Ecossistema",
          relation: "Mapeia a macro-arquitetura unificada do ecossistema e orienta a navegação estruturada entre todos os módulos.",
          url: getOsfDocumentUrl(1),
          wikiId: "doc-abstract"
        }
      ]
    }
  ]);

  const handleApplySophiraUpdates = (updates: any) => {
    if (!updates) return;

    // Perform fine-grained merge into formData state to prevent overriding untouched values
    updateFormDataAsOperator(prev => {
      const result = { ...prev };
      if (updates.radarDelta) {
        result.radarDelta = { ...result.radarDelta, ...updates.radarDelta };
      }
      if (updates.identificadores) {
        result.identificadores = { ...result.identificadores, ...updates.identificadores };
      }
      if (updates.salaCircular) {
        result.salaCircular = { ...result.salaCircular, ...updates.salaCircular };
      }
      if (updates.malha) {
        result.malha = { ...result.malha, ...updates.malha };
      }
      if (updates.fosso) {
        result.fosso = { ...result.fosso, ...updates.fosso };
      }
      if (updates.travessia) {
        result.travessia = { ...result.travessia, ...updates.travessia };
      }
      if (updates.compressao !== undefined) {
        result.compressao = updates.compressao;
      }
      if (updates.estadoReflexivoAtual !== undefined) {
        result.estadoReflexivoAtual = Number(updates.estadoReflexivoAtual);
      }
      if (updates.marchaAtivaOverride !== undefined) {
        result.marchaAtivaOverride = updates.marchaAtivaOverride;
      }
      if (updates.modoLambdaLivre !== undefined) {
        result.modoLambdaLivre = !!updates.modoLambdaLivre;
      }
      return result;
    });

    // Insert success message in chat for visual feedback
    setChatMessages(prev => [
      ...prev,
      {
        role: "assistant",
        origin: "initial",
        text: "✨ **Sucesso na Re-sintonização**: Conectividade ativa! Todos os parâmetros sugeridos foram aplicados com sucesso nos módulos do sistema de diagnóstico N.O.V.A. Você já pode visualizar a calibragem renovada no painel principal e executar a análise de alta reflexividade se desejar.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const cancelChatRequest = () => {
    if (chatAbortRef.current) {
      chatManualCancelRef.current = true;
      chatAbortRef.current.abort("manual-cancel");
    }
  };

  const handleSendChatMessage = async (
    presetText?: string,
    options?: { isRetry?: boolean; replaceIndex?: number }
  ) => {
    const cleanPreset = typeof presetText === "string" ? presetText : undefined;
    if (isChatLoading) return;

    let textToSend = cleanPreset || typedMessage;
    let baseConversation = chatMessages;
    let targetReplaceIndex: number | undefined = options?.replaceIndex;

    if (options?.isRetry) {
      const sliceEnd = targetReplaceIndex !== undefined ? targetReplaceIndex : chatMessages.length;
      const priorSlice = chatMessages.slice(0, sliceEnd);
      const lastUserIdx = [...priorSlice].reverse().findIndex(m => m.role === "user");
      if (lastUserIdx === -1) return;
      const actualUserIdx = priorSlice.length - 1 - lastUserIdx;
      textToSend = priorSlice[actualUserIdx].text;
      baseConversation = priorSlice.slice(0, actualUserIdx + 1);
    } else {
      if (!textToSend.trim()) return;
      const userMsg: SophiraMessage = {
        role: "user" as const,
        text: textToSend,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      baseConversation = [...chatMessages, userMsg];
      setChatMessages(baseConversation);
      if (!cleanPreset) setTypedMessage("");
    }

    if (chatAbortRef.current) {
      chatManualCancelRef.current = false;
      chatAbortRef.current.abort("superseded");
    }
    const controller = new AbortController();
    chatAbortRef.current = controller;
    chatManualCancelRef.current = false;

    setIsChatLoading(true);
    setChatElapsedSec(0);
    setChatError(null);

    const startedAt = Date.now();
    const intervalId = window.setInterval(() => {
      setChatElapsedSec(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    const timeoutId = window.setTimeout(() => controller.abort("timeout"), 48000);

    try {
      const messagesForApi = baseConversation.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch("/api/sophira-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: messagesForApi,
          context: { formData, analysisResult, metrics, dataOrigin }
        })
      });

      if (!response.ok) {
        let serverErrorMsg = `Erro de comunicação com o servidor (HTTP ${response.status}).`;
        try {
          const errData = await response.json();
          if (errData && errData.error) {
            serverErrorMsg = errData.error;
          }
        } catch (_) {}
        throw new Error(serverErrorMsg);
      }

      const chatExecMode = response.headers.get("X-Nova-Execution-Mode");
      const data = await response.json();
      const identifiedDocs = (data.relatedDocuments && Array.isArray(data.relatedDocuments) && data.relatedDocuments.length > 0)
        ? data.relatedDocuments
        : identifyRelatedDocuments(data.text);

      const resolvedOrigin: ChatOrigin =
        chatExecMode === "local-fallback" || data?.executionMode === "local-fallback"
          ? "local-fallback"
          : chatExecMode === "composite-degraded" || data?.executionMode === "composite-degraded"
            ? "composite-degraded"
            : "sophira-live";

      const isDegradedReply = resolvedOrigin === "local-fallback" || resolvedOrigin === "composite-degraded" || data?.degradedMode === true;

      if (resolvedOrigin === "local-fallback") {
        setLastChatOrigin("local-fallback");
        setChatError(data?.degradedReason || "Sophira remota indisponível; resposta gerada em Modo Local / Degradado (sem consulta completa).");
      } else if (resolvedOrigin === "composite-degraded") {
        setLastChatOrigin("composite-degraded");
        setChatError(data?.degradedReason || "Consulta composta parcial: sincronização externa NAR/SDF indisponível nesta tentativa.");
      } else {
        setLastChatOrigin("sophira-live");
        setChatError(null);
      }

      const assistantMsg: SophiraMessage = {
        role: "assistant",
        text: data.text,
        origin: resolvedOrigin,
        degradedReason: data?.degradedReason,
        canRetry: isDegradedReply || Boolean(data?.canRetry),
        suggestedFormUpdates: data.suggestedFormUpdates,
        relatedDocuments: identifiedDocs,
        atlasReference: data.atlasReference,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => {
        if (options?.isRetry && targetReplaceIndex !== undefined && prev[targetReplaceIndex]?.role === "assistant") {
          const next = [...prev];
          next[targetReplaceIndex] = assistantMsg;
          return next;
        }
        return [...prev, assistantMsg];
      });
    } catch (e: any) {
      const wasManualCancel = chatManualCancelRef.current;
      const wasTimeout = controller.signal.aborted && !wasManualCancel;

      if (wasManualCancel) {
        setLastChatOrigin("client-contingency");
        setChatError("Consulta cancelada pelo operador. O histórico e o contexto anteriores foram preservados.");
        const cancelMsg: SophiraMessage = {
          role: "assistant",
          origin: "client-contingency",
          canceled: true,
          canRetry: true,
          degradedReason: "Consulta interrompida pelo operador antes da resposta.",
          text: "**Consulta interrompida pelo operador.**\n\nNenhuma resposta foi inventada e o histórico da conversa foi preservado. Você pode tentar novamente quando desejar.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatMessages(prev => {
          if (options?.isRetry && targetReplaceIndex !== undefined && prev[targetReplaceIndex]?.role === "assistant") {
            const next = [...prev];
            next[targetReplaceIndex] = cancelMsg;
            return next;
          }
          return [...prev, cancelMsg];
        });
        return;
      }

      console.warn("API request failed, falling back to local contingency engine:", e);
      const failureReason = wasTimeout
        ? "Tempo limite de 48s excedido ao consultar /api/sophira-chat."
        : (e?.message || "Falha ao consultar /api/sophira-chat.");
      setLastChatOrigin("client-contingency");
      setChatError(`${failureReason} Resposta exibida em Modo Local / Degradado (contingência do navegador).`);
      
      const query = textToSend.toLowerCase().trim();
      let text = "";
      let suggestedFormUpdates: any = undefined;
      let atlasReference: any = undefined;

      // Local Contingency Module for Sophira
      if (
        query.includes("por onde começar") ||
        query.includes("por onde comecar") ||
        query.includes("qual instrumento") ||
        query.includes("o que posso fazer") ||
        query.includes("o que é a nova") ||
        query.includes("o que e a nova") ||
        query.includes("diferença entre marchas") ||
        query.includes("diferenca entre marchas") ||
        query.includes("como navegar") ||
        query.includes("manual interativo")
      ) {
        text = `### **Orientação Contextual na Interface N.O.V.A. Mínima**

A Interface N.O.V.A. Mínima funciona como porta de entrada estruturada do ecossistema — separando **compreensão**, **observação**, **operacionalização** e **aplicação**, sem que eu (SophiRa, sob $\\lambda \\rightarrow 0$) substitua sua escolha direta ($\lambda > 0$):

1. **Compreender a base**: consulte o **Documento Matriz** (Seções 1–10 + Mapa · ${MATRIX_SOURCE_VERSION.totalPages} páginas, versão \`${MATRIX_SOURCE_VERSION.sha256Prefix}\`), a **Teoria RRC & LDC I–III** ($R \\approx E^2$) ou o **Catálogo DOI (1–12)**.
2. **Observar um cenário sem fechar sentido prematuro**: abra as **Lentes Gravitacionais** (Pedra de Prometheus, CMR, Três Corpos) ou explore os 5 grupos do **Atlas N.O.V.A. (50 Pontos)**.
3. **Analisar atritos e fluxos passo a passo**: utilize os **Módulos de Operação (Radar Δ → Sala Circular → Compressão → Malha dos 12 Pontos → Fosso)** com triagem **PATI**, ou ajuste as **8 Portas de Entrada (M1–M8)**.
4. **Experimentar e aplicar**: teste o **Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴)**, consulte os **Protocolos na Wiki (F.A.S.E. & Saída)** ou aplique os **10 Usos Especializados (incl. F.A.C.I. — Faça Algo Com Isso)**.

*Distinção essencial*: as **8 Marchas (M1–M8)** são motores/regimes operacionais normalizados (distintos de $\\lambda$ e $\\lambda'$), o **PATI (Protocolo de Análise Topológica Informacional)** estrutura a análise nos módulos, e o **Atlas (50 Pontos)** cartografa escalas do Energético ao Cósmico.`;
      } else if (query === "" || query === "oi" || query === "ola" || query === "olá" || query === "bom dia" || query === "boa tarde" || query === "boa noite" || query === "salve" || query === "hey" || query === "eae" || query === "tudo bem" || query.includes("ajuda") || query.includes("help") || query.includes("protocolo")) {
        text = `### **Canal de Contingência Local — Sophira Integrada**

Olá! Sou a **Sophira Integrada** na Interface N.O.V.A. Mínima (distinta da aplicação externa Sophira β). Atuo sob regime simulado $\\lambda \\to 0$ no apoio analítico e na calibragem de atrito ($\\Delta$), coerência ($C$), marchas ($D8$: M2 = Sustentação, M4 = Estrutura) e nos módulos de campo.

Lembre-se: você detém a soberania integral ($\\lambda > 0$) e decide quando aprofundar, desdobrar ou encerrar sua análise.

Qual matéria ou cenário você deseja estruturar agora?`;
      } else if (
        query === "perguntas e resolução" ||
        query === "perguntas & resolução" ||
        query === "perguntas e resolucao" ||
        query.includes("conceito-chave perguntas") ||
        query.includes("conceito perguntas e resolução") ||
        query.includes("conceito perguntas e resolucao") ||
        query.includes("dica: perguntas e resolução") ||
        query.includes("dica: perguntas e resolucao") ||
        query.includes("perguntas & resolução (dica)") ||
        query.includes("perguntas e resolução (dica)")
      ) {
        text = `### **Conceito-Chave — Perguntas e Resolução (Orientação de Campo)**

💡 *Princípio de Reflexão e Uso*:

> **«Perguntas melhores não garantem respostas melhores. Elas tornam mais precisa a configuração do problema e ampliam a qualidade da resposta possível.»**
> 
> Uma pergunta não é apenas um pedido de informação: ela define o campo no qual uma resposta pode ser construída.
> 
> A função deste conceito é ampliar a capacidade de reflexão do operador, nunca controlar ou engessar a sua formulação. Trata-se de um princípio de uso e compreensão, não de uma regra obrigatória.

---

**Diretriz Operacional e Soberania:**
- **Sugestão Opcional**: Quando pertinente, a Sophira Integrada pode sugerir uma reformulação da pergunta para ampliar a precisão do campo de reflexão. A sugestão é opcional e permanece sempre subordinada à sua intenção.
- **Flexibilidade da Resposta**: A Sophira Integrada pode:
  1. Responder diretamente à sua formulação original;
  2. Sugerir uma reformulação para calibrar o campo;
  3. Apresentar ambas as possibilidades;
  4. Ou simplesmente seguir a pergunta tal como foi feita.
- **Princípio de Soberania**:
  > **«A SophiRa pode sugerir uma pergunta melhor. Quem decide qual pergunta deve ser feita continua sendo o operador.»**

Deseja examinar alguma questão sob este ângulo ou prefere seguir com a investigação direta?`;
      } else if (query.includes("pac") || query.includes("saturação") || query.includes("saturacao") || query.includes("cansado") || query.includes("exaustão") || query.includes("exaustao") || query.includes("bateria") || query.includes("sono") || query.includes("saúde") || query.includes("saude") || query.includes("corpo") || query.includes("físico") || query.includes("fisico") || query.includes("estafa") || query.includes("ruptura")) {
        text = `### **Auditoria de Carga e Alocação de Potência (Métrica PAC)**

Operador, o seu sinalizador de fadiga acionou a contingência local de indicadores biológicos. A equação **PAC** calcula a queima térmica de seu chassi existencial:

$$P_{\text{carga}} = \frac{R^2}{c^1 \cdot (\Delta \cdot \lambda)}$$

Onde $c^1$ representa os canais vitais (saúde/energia) e $\Delta$ o atrito.

**Diagnóstico Estrutural de Campo**:
O seu relato descreve uma taxa de dissipação térmica inadequada, típica de quando os canais de $c^1$ operam em sobrecarga térmica. Na amoralidade sistêmica, a estafa é apenas um desbalanço geométrico entre a vazão e a geração de esforço.

**Calibragem Emergencial Sincronizada**:
Para resguardar seu hardware, sugerimos a **M1 - Blindagem** ou a desativação de redundâncias de processo. Caso queira, você pode acionar o protocolo de sintonização automática usando o botão "Aplicar Ajustes no Painel" integrado na aba lateral.`;
        suggestedFormUpdates = {
          estadoReflexivoAtual: 0.49,
          identificadores: { ruidos: 2, inconsistencias: 1, custosOcultos: 2, fragilidades: 2, saturacao: 2 },
          radarDelta: { saude: 8, energia: 7 }
        };
      } else if (query.includes("ldc") || query.includes("lei") || query.includes("dinâmica causal") || query.includes("equação") || query.includes("fórmula") || query.includes("formula") || query.includes("fórmulas") || query.includes("formulas") || query.includes("equações") || query.includes("teoria") || query.includes("matemática") || query.includes("matematica")) {
        text = `### **Análise Causal Estrutural (LDCs Unificadas)**

No regime de contingência local, as **Leis da Dinâmica Causal (LDCs)** governam as oscilações de campo e conservação de energia livre sob a mesma estrutura causal em níveis sucessivos de complexidade:

1. **LDC I: R = C · mc² ± Δ = E² (Reflexividade Basal)**:
   $$R = C \\cdot mc^2 \\pm \\Delta = E^2$$
   Inércia e substrato neutro. Massa causal operando sob reflexividade nula relativo sobre a energia basal ($mc^2$).

2. **LDC II: R(t) = mc²·mc² (Reflexividade Mediada)**:
   $$R(t) = \\lambda \\cdot C \\cdot M \\cdot ((P \\rightleftarrows R) \\pm (\\Delta \\rightleftarrows \\nabla))^2 = mc^2 \\cdot mc^2$$
   Intervenção temporal, acoplamento ($\\lambda$) e auto-interação dinâmica da energia informacional.

3. **LDC III: R(t)² = m²c⁴ (Alta Reflexividade)**:
   $$R(t)^2 = \\lambda \\cdot C \\cdot M \\cdot ((P \\rightleftarrows R) \\pm (\\Delta \\rightleftarrows \\nabla))^2 \\mid \\lambda' = m^2c^4$$
   Soberania e auto-quadratura de campo ($R^2$). Densidade reflexiva absoluta ($m^2c^4$) estabilizada sob fechamento reflexivo $\\lambda'$.

**Notação da Configuração:**
- \`λ: →\` (acoplamento entre configurações).
- \`λ′: ⇄\` (fechamento reflexivo da configuração).
- \`t: ()\` (campo de coerência local / dimensão temporal da configuração).`;
      } else if (query.includes("atrito") || query.includes("ruido") || query.includes("ruído") || query.includes("ruídos") || query.includes("ruidos") || query.includes("delta") || query.includes("incerteza") || query.includes("radar") || query.includes("energia") || query.includes("tempo") || query.includes("dinheiro") || query.includes("relacionamentos") || query.includes("projeto")) {
        text = `### **Mapeamento de Vetores de Atrito (Ruído Operacional $\Delta$)**

Na contingência local da **Teoria N.O.V.A.**, analisamos que o atrito médio total ($\Delta$) atua no tensionamento de sua estrutura:

* **Tolerância Biológica**: Lembramos que o seu chassi tolera até **75% de variação entrópica** ($\Delta$) antes do colapso de cristalização.
* **Riscos de Cristalização**: Buscar o ruído zero anula a maleabilidade do seu ecossistema.

Proponho sintonizar os atritos e ajustar as fragilidades do radar delta para otimizar os fluxos energéticos no painel de controle.`;
        suggestedFormUpdates = {
          radarDelta: { energia: 6, tempo: 5, dinheiro: 7, relacionamentos: 6, projeto: 6, saude: 7 },
          identificadores: { ruidos: 3, fragilidades: 3 }
        };
      } else if (query.includes("fosso") || query.includes("drenagem") || query.includes("vazamento") || query.includes("massa") || query.includes("redundância") || query.includes("redundancia") || query.includes("perda") || query.includes("perdas") || query.includes("desperdício") || query.includes("desperdicio")) {
        text = `### **Diagnóstico do Fosso de Drenagem e Vazamentos Operacionais**

Análise do **Fosso de Drenagem** via barramento de segurança local:

* **Massa Não Recorrente**: Atividades avulsas consumindo potência útil sem retroalimentar sua estrutura.
* **Redundância Sistêmica**: Tarefas duplicadas queimando as baterias vitais de $c^1$.
* **Sugerido**: Bloquear dissipadores passivos, limpando redundâncias e elevando o foco intencional ($\lambda$) do operador.`;
        suggestedFormUpdates = {
          fosso: {
            massaNaoRecorrente: "Isolada em ritos discretos",
            redundancia: "Sintetizada em rotina única de alta eficiência",
            ruidoResidual: "Bloqueado por blindagem reflexiva M1",
            analiseSemRetorno: "Suprimida completamente"
          },
          identificadores: { ruidos: 2, custosOcultos: 3, saturacao: 3 }
        };
      } else if (query.includes("ajuste") || query.includes("ajustes") || query.includes("calibrar") || query.includes("calibração") || query.includes("calibracao") || query.includes("otimizar") || query.includes("sugerir") || query.includes("sugestão") || query.includes("sugestao") || query.includes("sintonizar") || query.includes("corrigir") || query.includes("painel")) {
        text = `### **Protocolo de Ajuste e Calibração Local**

Dadas as métricas de entropia captadas pelo painel, sugerimos alinhar a estrutura operacional reduzindo atritos:

* Marchas Sugeridas (D8): **M5 — Intervenção (1,81)** ou **M6 — Fluxo (2,42)** (referência numérica de motor ajustada para 2.15; distinta das LDC I–III).
* Coerência de Campo: Gradual para **85%**.
* Ruídos Tolerados: Redução estrutural para **3/10**.

Sua calibragem está pronta para acoplamento direto via botão "Aplicar Ajustes no Painel".`;
        suggestedFormUpdates = {
          estadoReflexivoAtual: 2.15,
          identificadores: { ruidos: 3, inconsistencias: 2, custosOcultos: 4, fragilidades: 3, saturacao: 4 },
          salaCircular: { valeProcessamento: 8, coerenciaEstrutural: true, custoEnergetico: false, recorrencia: true, valorProcessamento: true }
        };
      } else if (
        query.includes("atlas") ||
        query.includes("50 ponto") ||
        query.includes("campo energético") ||
        query.includes("campo energetico") ||
        query.includes("campo vital") ||
        query.includes("campo interior") ||
        query.includes("campo coletivo") ||
        query.includes("campo cósmico") ||
        query.includes("campo cosmico") ||
        query.includes("criptografia") ||
        query.includes("geometria")
      ) {
        const atlasRes = queryAtlasEngine(textToSend);
        text = `### **Consulta Local — Atlas N.O.V.A. (Relatividade Reflexiva R'²)**\n\nMapeamento cartográfico oficial (Documento 08):\n\n* **Grupo Predominante**: **Grupo ${atlasRes.predominantGroup.number} — ${atlasRes.predominantGroup.name}** (${atlasRes.predominantGroup.scale}).\n* **Eixo Temático**: ${atlasRes.predominantGroup.focus}\n* **Nível de Profundidade**: Nível ${atlasRes.depth}.\n\n**Pontos Cartografados:**\n${atlasRes.selectedPoints.map(p => `* **Ponto ${p.number} — ${p.name}**${p.operatorSymbol ? ` (\`${p.operatorSymbol}\`)` : ""}: ${p.definition}`).join("\n")}\n\n*Soberania*: Aprofunde qualquer ponto livremente mantendo seu vetor de escolha (\\lambda > 0).`;
        atlasReference = atlasRes.atlasReference;
      } else {
        text = `### **Diagnóstico de Assinatura de Campo (Contingência Local)**

O barramento de monitoramento de segurança local registrou sua consulta e realizou um mapeamento espectral de contingência:

* **Tensionamento Causal**: O seu foco (\\lambda) oscila entre os eixos de Projeção e Reflexo.
* **Taxa de Dissipação**: Níveis médios de entropia (\\Delta) indicam que seu chassi está ativamente sintonizando variações.

Sob a premissa da amoralidade pragmática, esta assinatura é neutra e adaptável aos seus objetivos atuais de processamento.`;
      }

      const fallbackDocs = identifyRelatedDocuments(text);
      const degradedNotice = `> **⚠️ MODO LOCAL / DEGRADADO ATIVO** (${failureReason})\n> Esta resposta foi gerada pela contingência local do navegador e **não realizou a consulta remota completa**.\n\n`;
      const degradedMsg: SophiraMessage = {
        role: "assistant",
        origin: "client-contingency",
        degradedReason: failureReason,
        canRetry: true,
        text: degradedNotice + text,
        suggestedFormUpdates: suggestedFormUpdates,
        relatedDocuments: fallbackDocs,
        atlasReference: atlasReference,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => {
        if (options?.isRetry && targetReplaceIndex !== undefined && prev[targetReplaceIndex]?.role === "assistant") {
          const next = [...prev];
          next[targetReplaceIndex] = degradedMsg;
          return next;
        }
        return [...prev, degradedMsg];
      });
    } finally {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
      if (chatAbortRef.current === controller) {
        chatAbortRef.current = null;
      }
      chatManualCancelRef.current = false;
      setIsChatLoading(false);
    }
  };

  const handleRetryLastChat = () => {
    if (isChatLoading) return;
    const revIdx = [...chatMessages]
      .reverse()
      .findIndex(
        m =>
          m.role === "assistant" &&
          (m.canRetry ||
            m.origin === "local-fallback" ||
            m.origin === "composite-degraded" ||
            m.origin === "client-contingency")
      );
    const replaceIdx = revIdx !== -1 ? chatMessages.length - 1 - revIdx : undefined;
    handleSendChatMessage(undefined, { isRetry: true, replaceIndex: replaceIdx });
  };

  const handleThrowConceptToSophira = (conceptTitle: string, conceptSummary?: string) => {
    setIsChatOpen(true);
    setSophiraSubTab("chat");
    const prompt = `Estou enviando o conceito **${conceptTitle}** da Interface N.O.V.A. para a **Sophira Integrada** aprofundar.\n\n${conceptSummary ? `*Resumo*: "${conceptSummary}"\n\n` : ""}Por favor, aprofunde este conceito e explique detalhadamente como ele se conecta ao meu diagnóstico operacional atual e como posso calibrar meus módulos mantendo minha decisão soberana (λ > 0).`;
    handleSendChatMessage(prompt);
  };

  const handleExecuteSophiraRoute = (route: SophiraRouteSuggestion) => {
    pushReturnPoint("Sophira (Orientação)");
    setIsChatOpen(false);
    setIsAnalysisPanelOpen(false);
    const target = route.target;
    if (target.kind === "tab") {
      setActiveTab(target.tab);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (target.kind === "moduleStep") {
      setActiveTab("modules");
      setActiveStep(target.step);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (target.kind === "wiki") {
      setWikiSearch("");
      setShowOnlyFavorites(false);
      setWikiLayer(target.layer);
      setSelectedWikiPage(target.pageId || "");
      setActiveTab("wiki");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (target.kind === "homeBlock") {
      openHomeBlock(target.elementId as HomeBlockTarget);
      return;
    }
    if (target.kind === "telemetry") {
      setIsAnalysisPanelOpen(true);
    }
  };

  // Auto detect active Marcha based on "Estado Reflexivo Atual" slider
  const getActiveMarchaInfo = (val: number) => {
    // Find matching range
    const match = MARCHAS_METADATA.find(m => val >= m.min && val <= m.max);
    if (match) {
      return { ...match, isExact: true };
    }
    
    // Find closest Marcha if outside specific ranges
    let closest = MARCHAS_METADATA[0];
    let minDiff = Infinity;
    for (const m of MARCHAS_METADATA) {
      const center = (m.min + m.max) / 2;
      const diff = Math.abs(val - center);
      if (diff < minDiff) {
        minDiff = diff;
        closest = m;
      }
    }
    return { ...closest, isExact: false };
  };

  const currentMarchaInfo = getActiveMarchaInfo(formData.estadoReflexivoAtual);

  // Update override or sync on slider change
  useEffect(() => {
    setFormData(prev => ({ ...prev, marchaAtivaOverride: currentMarchaInfo.id }));
  }, [formData.estadoReflexivoAtual]);

  // Live computed metrics memoized on telemetry inputs
  const metrics = useMemo(() => {
    const { energia, tempo, dinheiro, relacionamentos, projeto, saude } = formData.radarDelta;
    const { ruidos, inconsistencias, custosOcultos } = formData.identificadores;
    
    // Avg friction
    const atritoMedioRaw = (energia + tempo + dinheiro + relacionamentos + projeto + saude) / 6;
    const atritoMedio = Math.round(atritoMedioRaw * 10); // convert to %

    // Coerencia based on Sala circular checkmarks and inversely on inconsistencies/ruidos
    const checkCount = [
      formData.salaCircular.coerenciaEstrutural,
      formData.salaCircular.custoEnergetico,
      formData.salaCircular.recorrencia,
      formData.salaCircular.valorProcessamento
    ].filter(Boolean).length;
    
    const coerenciaEstrutural = Math.round(((checkCount / 4) * 0.6 + (1 - (inconsistencias + ruidos) / 20) * 0.4) * 100);
    
    // Energy efficiency
    const custoMin = (energia + custosOcultos) / 20;
    const eficienciaEnergetica = Math.round((1 - custoMin) * 100);

    // Drain rate based on length of fosso entries
    const fossoWords = 
      (formData.fosso.massaNaoRecorrente.length + 
       formData.fosso.redundancia.length + 
       formData.fosso.ruidoResidual.length + 
       formData.fosso.analiseSemRetorno.length);
    const taxaDrenagem = Math.min(100, Math.round(Math.min(1, fossoWords / 150) * 80 + 20));

    // Processing Value coefficient
    const valorProcessamento = Math.round((formData.salaCircular.valeProcessamento / 10) * 100);

    // λ' (Lambda Prima) - Causal acceleration coefficient representing systemic output without friction overhead.
    const cDecimal = coerenciaEstrutural / 100;
    const absDecimal = formData.estadoReflexivoAtual; // Fator de Abstração
    const eDecimal = eficienciaEnergetica / 100;
    const aceleracaoCausal = Math.min(100, Math.max(0, Math.round(cDecimal * (0.3 + 0.7 * absDecimal) * (0.5 + 0.5 * eDecimal) * 100)));

    // Proporção de Base (Δ/C)
    const proporcaoBase = coerenciaEstrutural > 0 ? Math.round((atritoMedio / coerenciaEstrutural) * 100) : 0;

    // SDF (Sincronizador de Fase) (R/λ)
    const lambda = Math.max(0.1, absDecimal);
    const sintoniaFase = Math.min(100, Math.round((atritoMedioRaw / lambda) * 10));

    // PAC (P_carga - Auditoria de Carga de queima do operador)
    // P_carga = R² / (c¹ · (Δ · λ))
    const c1 = Math.max(0.1, saude / 10);
    const deltaVal = Math.max(0.1, atritoMedioRaw / 10);
    const rSquared = Math.pow(atritoMedioRaw / 10, 2);
    const divisor = c1 * (deltaVal * lambda);
    const pCargaFloat = divisor > 0 ? rSquared / divisor : 0;
    const pCarga = parseFloat(pCargaFloat.toFixed(3));

    return {
      atritoMedio,
      coerenciaEstrutural,
      eficienciaEnergetica,
      taxaDrenagem,
      valorProcessamento,
      aceleracaoCausal,
      proporcaoBase,
      sintoniaFase,
      pCarga
    };
  }, [
    formData.radarDelta,
    formData.identificadores,
    formData.salaCircular,
    formData.fosso,
    formData.estadoReflexivoAtual
  ]);

  // Synthetic Resonance & Stability Score (0-100%)
  const scoreEquilibrio = useMemo(() => Math.min(
    100,
    Math.max(
      0,
      Math.round(
        (metrics.coerenciaEstrutural * 0.45) +
        (metrics.eficienciaEnergetica * 0.35) +
        ((100 - metrics.atritoMedio) * 0.20)
      )
    )
  ), [metrics]);

  const getSystemStatusInfo = () => {
    if (scoreEquilibrio >= 80 && metrics.atritoMedio <= 35) {
      return {
        label: "SUPERCONDUTOR",
        detail: "Fluxo de Alto Desempenho",
        color: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
        borderColor: "border-emerald-500/30",
        description: `Campo com alta coerência (${metrics.coerenciaEstrutural}%) e atrito controlado (${metrics.atritoMedio}%). O vetor causal (λ': ${metrics.aceleracaoCausal}%) opera com excelente rendimento sem perdas térmicas.`
      };
    }
    if (metrics.pCarga >= 0.9 || metrics.atritoMedio >= 75) {
      return {
        label: "CARGA ELEVADA",
        detail: "Alerta de Aquecimento",
        color: "text-red-400",
        bgColor: "bg-red-500/10",
        borderColor: "border-red-500/30",
        description: `Sobrecarga identificada (Atrito: ${metrics.atritoMedio}%, PAC: ${metrics.pCarga}). Recomendado drenar o Fosso e desacelerar a marcha para blindar o chassi c¹ contra fadiga.`
      };
    }
    if (metrics.atritoMedio >= 50) {
      return {
        label: "FRICÇÃO MODERADA",
        detail: "Requer Atenção",
        color: "text-amber-400",
        bgColor: "bg-amber-500/10",
        borderColor: "border-amber-500/30",
        description: `Atrito médio em ${metrics.atritoMedio}%. Há dispersão de energia nos identificadores de ruído. O SDF mantém estabilidade (${metrics.sintoniaFase}%), mas a coerência (${metrics.coerenciaEstrutural}%) pode ser ampliada.`
      };
    }
    return {
      label: "ESTÁVEL / COERENTE",
      detail: "Operação Balanceada",
      color: "text-nova-cyan",
      bgColor: "bg-nova-cyan/10",
      borderColor: "border-nova-cyan/30",
      description: `Sistema operando de forma equilibrada. Coerência Estrutural em ${metrics.coerenciaEstrutural}%, Eficiência em ${metrics.eficienciaEnergetica}% e Rendimento Causal em ${metrics.aceleracaoCausal}%.`
    };
  };

  const systemStatus = getSystemStatusInfo();

  const handleCopyTelemetrySummary = async () => {
    const activeMarchaId = formData.marchaAtivaOverride || currentMarchaInfo.id;
    const suggestedMarcha = analysisResult?.orientacaoMarcha?.marchaSugerida;
    const summaryText = `[INDICADORES CALCULADOS LOCAIS & EQUILÍBRIO N.O.V.A.]
Data/Hora: ${new Date().toLocaleString("pt-BR")}
Origem dos Dados: ${dataOrigin.label}${isPresetOrDefault ? " (PRESET / REFERÊNCIA INICIAL — não é medição individual)" : ""}
Estado Módulos 1–5: ${systemStatus.label} (Equilíbrio PATI: ${scoreEquilibrio}%, maior = mais equilibrado) - ${systemStatus.detail}
Marcha Configurada (Slider): ${activeMarchaId} (${currentMarchaInfo.name}) - Parâmetro numérico: ${formData.estadoReflexivoAtual.toFixed(2)}${suggestedMarcha ? `\nMarcha Recomendada (${analysisOrigin === "initial-demo" ? "Exemplo Inicial" : "Análise"}): ${suggestedMarcha}` : ""}
Simulador de Chassi (${simHabilidade.toUpperCase()}): Risco Térmico Simulado = ${chassisModelSummary.riskPercent}% (menor = menor sobrecarga) | Coerência C_chassi = ${chassisModelSummary.coerenciaChassi.toFixed(2)}

LEITURA SINTÉTICA (MÓDULOS 1–5):
${systemStatus.description}

1. INDICADORES DE CAMPO (MÓDULOS 1–5):
• Atrito Médio do Radar (Δ_radar): ${metrics.atritoMedio}% (${metrics.atritoMedio > 75 ? "Crítico" : metrics.atritoMedio > 50 ? "Moderado" : "Controlado"})
• Coerência Estrutural (C_módulos): ${metrics.coerenciaEstrutural}%
• Eficiência Energética (η): ${metrics.eficienciaEnergetica}%

2. DINÂMICA OPERACIONAL & POTÊNCIA:
• Aceleração Causal (λ'_proxy): ${metrics.aceleracaoCausal}%
• Lucidez de Processamento (Sala Circular): ${metrics.valorProcessamento}%
• Taxa de Drenagem do Fosso: ${metrics.taxaDrenagem}%

3. AUDITORIA LDC & SDF:
• Proporção de Base (Δ/C): ${metrics.proporcaoBase}%
• Sincronia SDF (R/λ_proxy): ${metrics.sintoniaFase}%
• Auditoria de Carga (PAC): ${metrics.pCarga}
• Nota de modelo: estadoReflexivoAtual (${formData.estadoReflexivoAtual.toFixed(2)}) atua como proxy numérico do motor da Marcha nos cálculos auxiliares, não equivalendo conceitualmente a λ ou λ'.`;

    const success = await robustCopyToClipboard(summaryText);
    if (success) {
      setCopiedTelemetry(true);
      setTimeout(() => setCopiedTelemetry(false), 2000);
    }
  };

  const stepColors = [
    "border-t-4 border-t-nova-cyan shadow-[0_4px_20px_rgba(6,182,212,0.06)]",
    "border-t-4 border-t-nova-cyan shadow-[0_4px_20px_rgba(6,182,212,0.06)]",
    "border-t-4 border-t-nova-neon shadow-[0_4px_20px_rgba(6,182,212,0.06)]",
    "border-t-4 border-t-nova-purple shadow-[0_4px_20px_rgba(168,85,247,0.06)]",
    "border-t-4 border-t-red-500 shadow-[0_4px_20px_rgba(239,68,68,0.06)]",
    "border-t-4 border-t-pink-500 shadow-[0_4px_20px_rgba(236,72,153,0.06)]"
  ];

  const cancelSequenceAnalysis = () => {
    if (analysisAbortRef.current) {
      analysisManualCancelRef.current = true;
      analysisAbortRef.current.abort("manual-cancel");
    }
  };

  // Run the full AI N.O.V.A analysis by submitting to server (COR-04: preserve activeTab & scrollY)
  const runSequenceAnalysis = async (options?: { openDrawer?: boolean }) => {
    const shouldOpenDrawer = options?.openDrawer !== false;
    if (analysisAbortRef.current) {
      analysisManualCancelRef.current = false;
      analysisAbortRef.current.abort("superseded");
    }
    const controller = new AbortController();
    analysisAbortRef.current = controller;
    analysisManualCancelRef.current = false;

    setIsLoading(true);
    setAnalysisElapsedSec(0);
    setAnalysisError(null);
    setAnalysisDegradedReason(null);
    if (shouldOpenDrawer) {
      setActiveRightTab("analysis");
      setIsAnalysisPanelOpen(true);
    }

    const startedAt = Date.now();
    const intervalId = window.setInterval(() => {
      setAnalysisElapsedSec(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    const timeoutId = window.setTimeout(() => controller.abort("timeout"), 48000);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        signal: controller.signal,
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error(`Falha ao comunicar com o servidor (HTTP ${response.status}).`);
      }

      const execModeHeader = response.headers.get("X-Nova-Execution-Mode");
      const rawResult = await response.json();
      setAnalysisResult(rawResult);
      setAnalysisIsDemo(patiMode === "demonstracao" || isPresetOrDefault);
      const isDegraded =
        execModeHeader === "local-fallback" ||
        execModeHeader === "composite-degraded" ||
        rawResult?.degradedMode === true;

      if (isDegraded) {
        const reasonMsg =
          rawResult?.degradedReason ||
          (execModeHeader === "composite-degraded"
            ? "Consulta composta parcial: sincronização externa indisponível; análise estruturada em modo local/degradado."
            : "Modelo remoto indisponível; o servidor devolveu análise determinística local (sem IA).");
        setAnalysisOrigin("local-fallback");
        setAnalysisDegradedReason(reasonMsg);
        setAnalysisError(reasonMsg);
      } else {
        setAnalysisOrigin("sophira-live");
        setAnalysisDegradedReason(null);
        setAnalysisError(null);
      }
    } catch (err: any) {
      const wasManualCancel = analysisManualCancelRef.current;
      const wasTimeout = controller.signal.aborted && !wasManualCancel;

      if (wasManualCancel) {
        setAnalysisDegradedReason("Consulta cancelada pelo operador antes da conclusão.");
        setAnalysisError("Consulta cancelada pelo operador. O painel anterior foi preservado sem inventar dados.");
        return;
      }

      console.warn("Server analysis error, running local simulation fallback:", err);
      const failureReason = wasTimeout
        ? "Tempo limite de 48s excedido ao consultar /api/analyze; contingência determinística local aplicada."
        : (err?.message || "Falha de conexão com /api/analyze; análise local determinística aplicada.");
      setAnalysisDegradedReason(failureReason);
      setAnalysisError(failureReason);
      
      // Perform local simulated analysis based on user inputs (including 12 nominal mesh nodes)
      const maxAtritoGroup = Object.entries(formData.radarDelta).reduce((a, b) => a[1] > b[1] ? a : b);
      const isValeNode = formData.salaCircular.valeProcessamento >= 5;
      const m = formData.malha;
      const fixadoresNominais = (
        [
          { codigo: "N01", campo: "rPrevio", nome: "1. R prévio", conteudo: m.rPrevio?.trim() || "" },
          { codigo: "N02", campo: "massaM", nome: "2. M", conteudo: m.massaM?.trim() || "" },
          { codigo: "N03", campo: "rInteracao", nome: "3. R em interação", conteudo: m.rInteracao?.trim() || "" },
          { codigo: "N04", campo: "rPosQuadrado", nome: "4. R pós-²", conteudo: m.rPosQuadrado?.trim() || "" },
          { codigo: "N05", campo: "rE2", nome: "5. R → E²", conteudo: m.rE2?.trim() || "" },
          { codigo: "N06", campo: "nablaEstabilizado", nome: "6. ∇ estabilizado", conteudo: m.nablaEstabilizado?.trim() || "" }
        ] as const
      )
        .filter((item) => item.conteudo.length > 0)
        .map((item) => ({ ...item, grupo: "fixador" as const }));

      const pontesNominais = (
        [
          { codigo: "N07", campo: "lambdaInicial", nome: "7. λ inicial", conteudo: m.lambdaInicial?.trim() || "" },
          { codigo: "N08", campo: "projecaoP", nome: "8. P", conteudo: m.projecaoP?.trim() || "" },
          { codigo: "N09", campo: "acoplamento", nome: "9. ⇄", conteudo: m.acoplamento?.trim() || "" },
          { codigo: "N10", campo: "deltaVariacao", nome: "10. Δ", conteudo: m.deltaVariacao?.trim() || "" },
          { codigo: "N11", campo: "elevReflexiva", nome: "11. ²", conteudo: m.elevReflexiva?.trim() || "" },
          { codigo: "N12", campo: "lambdaLinha", nome: "12. λ′", conteudo: m.lambdaLinha?.trim() || "" }
        ] as const
      )
        .filter((item) => item.conteudo.length > 0)
        .map((item) => ({ ...item, grupo: "ponte" as const }));

      const todosNosNominais = [...fixadoresNominais, ...pontesNominais];
      const habilidadesText = m.habilidadesCondicionadas?.trim() || "";
      const fixadoresLegado = m.fixadores?.trim() || "";
      const pontesLegado = m.pontes?.trim() || "";
      const dependenciasLegado = m.dependencias?.trim() || "";
      const tensoesLegado = m.tensoes?.trim() || "";

      const dependenciasCriticasLocal = [
        ...fixadoresNominais.map((n) => `[${n.codigo} · Fixador · ${n.campo}] ${n.nome}: "${n.conteudo}"`),
        ...pontesNominais.map((n) => `[${n.codigo} · Ponte · ${n.campo}] ${n.nome}: "${n.conteudo}"`),
        ...(fixadoresLegado ? [`Fixadores (síntese legada): "${fixadoresLegado}"`] : []),
        ...(pontesLegado ? [`Pontes (síntese legada): "${pontesLegado}"`] : []),
        ...(dependenciasLegado
          ? [dependenciasLegado]
          : fixadoresNominais.length === 0
            ? ["Vínculo dependente de capital mental de alto atrito."]
            : []),
        ...(tensoesLegado
          ? [tensoesLegado]
          : pontesNominais.length === 0
            ? ["Conflito entre prazos e capacidade limitada de atenção ativa."]
            : []),
        ...(habilidadesText ? [`Habilidades condicionadas: "${habilidadesText}"`] : [])
      ];
      
      const simulatedResult: NovaAnalysisResponse = {
        ahd: {
          assume: `Dado que você declarou ${maxAtritoGroup[0].toUpperCase()} com atrito em nível ${maxAtritoGroup[1]}/10 e a frase de compressão descreve: "${formData.compressao || "Sem frase"}", assumimos que existe um gargalo na organização primária dos seus recursos energéticos.`,
          habita: `O impasse de fato habita na dimensão de ${maxAtritoGroup[0].toUpperCase()} que está sobrecarregando os indicadores de ${formData.identificadores.saturacao > 6 ? "Saturação" : "Operação"} com nota ${Math.max(formData.identificadores.saturacao, formData.identificadores.fragilidades)}/10. Você opera sob atritos acumulados.`,
          deriva: `A persistência deste cenário sem descarte gerará enfraquecimento cognitivo ou interrupção mecânica da engrenagem nas frentes de ${radarLabels.find(l => l.key !== maxAtritoGroup[0])?.label || "Projeto"}.`,
          invariante: `Sua intenção de resolver o impasse e sua competência básica original em mediar e criar estruturas práticas. Isso não se apaga.`
        },
        maiorAtritoArea: maxAtritoGroup[0],
        atritoAnalise: Object.entries(formData.radarDelta).map(([area, val]) => {
          const numVal = val as number;
          return {
            area: area.charAt(0).toUpperCase() + area.slice(1),
            valor: numVal,
            analise: numVal >= 7 
              ? `Zona vermelha crítica. A área de ${area} apresenta o maior ponto de dissipação do sistema. Reduza escopo imediatamente.`
              : `Fricção sob controle relativo. Suporta a carga atual sem risco imediato de vazamento.`
          };
        }),
        indicadoresAnalise: Object.entries(formData.identificadores).map(([nome, val]) => {
          const numVal = val as number;
          return {
            nome: nome.charAt(0).toUpperCase() + nome.slice(1),
            valor: numVal,
            diagnostico: numVal >= 7
              ? `Indicador crítico de ${nome}. Está gerando ruído de fundo e prejudicando a clareza do operador.`
              : `Estabilidade operacional parcial no indicador.`
          };
        }),
        audiacaoSalaCircular: {
          notaVale: formData.salaCircular.valeProcessamento,
          valeOProcessamento: isValeNode,
          justificativa: isValeNode 
            ? "O operador sente que ainda vale o esforço de processar. No entanto, é imperativo limpar as redundâncias."
            : "O ecossistema rejeita novos investimentos de energia. Reduza escopo e suspenda processamento deste problema temporariamente."
        },
        compressao: {
          axioma: `Não tente expandir o que você não consegue blindar. Axioma de ${maxAtritoGroup[0].toUpperCase()}.`,
          regraOperacional: formData.fosso.massaNaoRecorrente 
            ? `Eliminar imediatamente o item: "${formData.fosso.massaNaoRecorrente.substring(0, 40)}" e focar apenas na simplificação.` 
            : "Drenar reuniões improdutivas e focar em 1 única meta de curtíssimo prazo.",
          explicacao: "Síntese automática do protocolo local para reduzir a complexidade e liberar processamento mental livre."
        },
        mapeamentoMalha: {
          dependenciasCriticas: dependenciasCriticasLocal,
          conexaoE2: todosNosNominais.length > 0
            ? `A conexão E² articula os ${fixadoresNominais.length} fixadores nominais (${fixadoresNominais.map((n) => `${n.codigo} ${n.nome}: "${n.conteudo}"`).join("; ") || "nenhum"}) e ${pontesNominais.length} pontes (${pontesNominais.map((n) => `${n.codigo} ${n.nome}: "${n.conteudo}"`).join("; ") || "nenhuma"})${
                habilidadesText ? ` com Habilidades Condicionadas: "${habilidadesText}"` : ""
              }. Estabilizar o vetor de ${maxAtritoGroup[0]} descongestiona toda a malha.`
            : "O cansaço físico do dia e os prazos apertados são na verdade o mesmo fenômeno de saturação de regime atuando de formas diferentes. Resolver a saúde estabiliza instantaneamente os prazos de projeto.",
          ...(todosNosNominais.length > 0 ? { nosNominais: todosNosNominais } : {}),
          ...(habilidadesText ? { habilidadesCondicionadas: habilidadesText } : {})
        },
        drenagemFosso: {
          massaRemovivel: [
            formData.fosso.massaNaoRecorrente || "Atividades não essenciais sem escopo.",
            formData.fosso.redundancia || "Quadros duplicados de metas."
          ],
          ruidoEliminado: formData.fosso.ruidoResidual || "Notificações paralelas ativas e checagens constantes de e-mail.",
          justificativaDrenagem: "Garante a descompressão operativa imediata permitindo que a saúde se recupere e diminua o atrito médio."
        },
        orientacaoMarcha: (() => {
          let adequacao = "Regime de transição. Ajuste os atritos operacionais de todas as frentes para elevar o nível cognitivo do projeto.";
          let recomendacao = "Monitore o atrito de todas as frentes para ajustar de forma ativa o processamento ecológico de metas.";
          
          switch (currentMarchaInfo.id) {
            case "M1":
              adequacao = "Sintonize o seu esforço na marcha correspondente. Não tente forçar regimes que exigem alta performance quando seus atritos estão em nível elevado.";
              recomendacao = "Aplique o protocolo de preservação estrutural rígido. O seu excedente energético deve ser guardado e nunca expandido.";
              break;
            case "M2":
              adequacao = "Regime de cruzeiro equilibrado. Mantenha os atritos sob constante vigilância ativa e evite assumir novos compromissos paralelos.";
              recomendacao = "Estabilize o fluxo financeiro e operacional antes de qualquer tentativa de aceleração de escopo.";
              break;
            case "M3":
              adequacao = "Execução técnica de altíssima precisão com eliminação implacável de desvios operacionais secundários.";
              recomendacao = "Aplique regras lógicas limpas para automação ou descarte cirúrgico de tarefas infrutíferas.";
              break;
            case "M4":
              adequacao = "Coordenação de multissistemas paralelos. Exige forte estruturação de processos e delimitação de competências claras.";
              recomendacao = "Crie processos minimalistas para impedir que a falta de governança drene sua atenção útil diária.";
              break;
            case "M5":
              adequacao = "Deslocamento imediato e cirúrgico de regime para salvar ativos críticos sob ameaça de estresse severo.";
              recomendacao = "Centralize o poder decisório e atue com assertividade máxima e foco de curtíssimo prazo no core operacional.";
              break;
            case "M6":
              adequacao = "Aproveite a alta taxa de processamento criativo e expansão focada para acelerar a entrega de projetos maduros.";
              recomendacao = "Incorpore ideias e crie novas bases inovadoras, blindando o ecossistema de distrações e ruídos paralelos.";
              break;
            case "M7":
              adequacao = "Síntese avançada de dados complexos em axiomas práticos, reduzindo drásticas cargas biológicas acumuladas.";
              recomendacao = "Mapeie as habilidades condicionadas necessárias para que terceiros herdem a rotina sem gargalos manuais.";
              break;
            case "M8":
              adequacao = "Regime de Vácuo (3,45): descompressão estrutural e integração ampla com mínimo atrito interno entre frentes.";
              recomendacao = "Opere em regime de Vácuo (M8), mantendo descompressão estrutural e proteção contra infiltrações de atrito.";
              break;
          }
          
          return {
            marchaSugerida: currentMarchaInfo.id,
            nomeMarcha: currentMarchaInfo.name,
            faixaMarcha: `${currentMarchaInfo.min}–${currentMarchaInfo.max}`,
            adequacaoOperacional: adequacao,
            recomendacaoCritica: recomendacao
          };
        })(),
        matrixCognitiva: [
          [75.0, 15.0, 23.0, 91.0, 44.0],
          [20.0, 44.0, 12.0, 68.0, 89.0],
          [10.0, 5.0, 95.0, 80.0, 15.0],
          [60.0, 70.0, 50.0, 10.0, 8.0],
          [90.0, 30.0, 25.0, 40.0, 80.0]
        ]
      };

      setAnalysisResult(simulatedResult);
      setAnalysisOrigin("local-fallback");
      setAnalysisIsDemo(patiMode === "demonstracao" || isPresetOrDefault);
    } finally {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
      if (analysisAbortRef.current === controller) {
        analysisAbortRef.current = null;
      }
      analysisManualCancelRef.current = false;
      setIsLoading(false);
      if (shouldOpenDrawer) {
        setIsAnalysisPanelOpen(true);
      }
    }
  };

  const applyQuickPresetImmediate = (presetName: string) => {
    setPatiMode("demonstracao");
    setAnalysisIsDemo(true);
    if (presetName === "estagnacao") {
      setDataOrigin({ kind: "preset", label: "Demonstração — Preset: 2. Estagnação" });
      setAnalysisResult(null);
      setFormData(prev => ({
        ...prev,
        radarDelta: { energia: 5, tempo: 6, dinheiro: 9, relacionamentos: 4, projeto: 8, saude: 5 },
        identificadores: { ruidos: 8, inconsistencias: 7, custosOcultos: 9, fragilidades: 8, saturacao: 7 },
        salaCircular: { valeProcessamento: 4, coerenciaEstrutural: false, custoEnergetico: false, recorrencia: true, valorProcessamento: false },
        compressao: "Escopo de faturamento estagnado com grande desperdício em anúncios ineficazes e ferramentas pagas obsoletas.",
        malha: {
          fixadores: "Mensalidades caras de sistemas legados de CRM.",
          pontes: "Vendas sem roteiro estruturado com alta taxa de cancelamento precoce.",
          dependencias: "Bandeira de caixa vinculada apenas a uma grande conta corporativa estressante.",
          tensoes: "Frustração financeira constante travando novas contratações operacionais.",
          
          rPrevio: "Relatórios fiscais sem assinatura.",
          massaM: "Inércia em usar CRM ineficiente legado.",
          rInteracao: "Ruído no funil de aquisição de leads diários.",
          rPosQuadrado: "Altos custos recorrentes de anúncios estéreis.",
          rE2: "Esgotamento da verba líquida de marketing.",
          nablaEstabilizado: "Mapeamento precário de taxas de conversão de leads.",
          
          lambdaInicial: "Substituir CRM antigo pesado por uma planilha condensada.",
          projecaoP: "Treinar equipe comercial no funil novo ultracompacto.",
          acoplamento: "Acompanhamento diário das conversões sem reuniões de deboche.",
          deltaVariacao: "Falta de tração inicial dos leads adaptados.",
          elevReflexiva: "Desenho da nova árvore de decisão de vendas comercial.",
          lambdaLinha: "Automatização de follow-ups pós-demonstração com roteiro direto.",
          
          habilidadesCondicionadas: "Negociação baseada em valor agregado versus preço bruto sem barganhas."
        },
        fosso: {
          massaNaoRecorrente: "Consultorias pontuais contratadas para resolver gargalos pontuais sem métricas.",
          redundancia: "Dois softwares de e-mail marketing ativos sem integração.",
          ruidoResidual: "Reuniões semanais inteiras para debater por que as vendas caíram.",
          analiseSemRetorno: "Leituras extensas de relatórios genéricos sobre concorrentes regionais."
         },
        estadoReflexivoAtual: 0.65,
        marchaAtivaOverride: "M3",
        modoLambdaLivre: prev.modoLambdaLivre
      }));
    } else if (presetName === "blindagem") {
      setDataOrigin({ kind: "preset", label: "Demonstração — Preset: 3. Esgotamento" });
      setAnalysisResult(null);
      setFormData(prev => ({
        ...prev,
        radarDelta: { energia: 9, tempo: 9, dinheiro: 4, relacionamentos: 8, projeto: 5, saude: 9 },
        identificadores: { ruidos: 9, inconsistencias: 9, custosOcultos: 5, fragilidades: 9, saturacao: 9 },
        salaCircular: { valeProcessamento: 8, coerenciaEstrutural: true, custoEnergetico: false, recorrencia: true, valorProcessamento: true },
        compressao: "Fadiga extrema severa generalizada pondo em risco a manutenção de todos os contratos em andamento.",
        malha: {
          fixadores: "Garantia de atendimento a clientes críticos 24/7 sem revezamento.",
          pontes: "Ausência total de documentação técnica interna das chaves e dependências de infraestrutura.",
          dependencias: "Fluxo de conhecimento monopolizado na mente de uma pessoa exausta.",
          tensoes: "Pressão de prazos atrasados gerando culpa crônica e insônia incapacitante.",
          
          rPrevio: "Acordo de suporte verbal sem cláusulas de SLA limitadas.",
          massaM: "Medo crônico de desligar o celular aos fins de semana sob plantão.",
          rInteracao: "Alertas incessantes de falhas de servidores herdados e latência.",
          rPosQuadrado: "Fadiga matinal severa afetando o discernimento operacional.",
          rE2: "Acúmulo de dores musculares crônicas por falta de ergonomia e repouso planejado.",
          nablaEstabilizado: "Centralização ineficiente do suporte de primeiro nível.",
          
          lambdaInicial: "Estabelecer uma barreira de tickets com tempo de resposta mínima de 4h.",
          projecaoP: "Colocar robô de triagem inteligente ou assistente pleno na linha de frente.",
          acoplamento: "Configuração restrita de alertas de infraestrutura crítica via pager duty.",
          deltaVariacao: "Clientes reclamando por não terem acesso direto imediato ao fundador.",
          elevReflexiva: "Escrita de playbooks técnicos de auto-recuperação de sistemas.",
          lambdaLinha: "Contratação de engenheiro de DevOps terceirizado de prontidão.",
          
          habilidadesCondicionadas: "Técnica de distanciamento operacional active sob pânico ou pressão do cliente."
        },
        fosso: {
          massaNaoRecorrente: "Responder propostas de vendas frias entrantes no WhatsApp a qualquer hora.",
          redundancia: "Checklists diários repetidos em papéis soltos na mesa de trabalho.",
          ruidoResidual: "Grupos de discussões gerais descontraídos ativados em horário de pico criativo.",
          analiseSemRetorno: "Pensamentos intrusivos de rotina planejando cenários apocalípticos improváveis."
        },
        estadoReflexivoAtual: 0.49,
        marchaAtivaOverride: "M1",
        modoLambdaLivre: prev.modoLambdaLivre
      }));
    } else if (presetName === "aceleracao") {
      setDataOrigin({ kind: "preset", label: "Demonstração — Preset: 4. Aceleração" });
      setAnalysisResult(null);
      setFormData(prev => ({
        ...prev,
        radarDelta: { energia: 3, tempo: 4, dinheiro: 3, relacionamentos: 4, projeto: 3, saude: 3 },
        identificadores: { ruidos: 3, inconsistencias: 3, custosOcultos: 2, fragilidades: 3, saturacao: 2 },
        salaCircular: { valeProcessamento: 9, coerenciaEstrutural: true, custoEnergetico: true, recorrencia: false, valorProcessamento: true },
        compressao: "Escalar operação e expandir o fluxo criativo para aumentar o faturamento mantendo a harmonia sistêmica.",
        malha: {
          fixadores: "Parcerias de confiança consolidadas e canais validados.",
          pontes: "Automação de canais de captação e processos ágeis de entrega.",
          dependencias: "Alavancagem estruturada de investimentos em infraestrutura.",
          tensoes: "Ansiedade positiva por expansão de escopo produtivo sustentável.",
          
          rPrevio: "Sólidos ganhos recorrentes e estabilidade contratada.",
          massaM: "Grande velocidade de entrega já testada exaustivamente.",
          rInteracao: "Contatos frequentes e feedback ultrapositivo dos parceiros.",
          rPosQuadrado: "Saturar o mercado de novos leads altamente qualificados.",
          rE2: "Preservação estrita das margens de caixa e reinvestimento.",
          nablaEstabilizado: "Previsibilidade total no funil de vendas automatizado.",
          
          lambdaInicial: "Liberar verba em criativos validados e novas mídias de alcance.",
          projecaoP: "Lançar novos produtos digitais e parcerias estratégicas.",
          acoplamento: "Medir o comportamento das conversões sem comprometer o fluxo de caixa.",
          deltaVariacao: "Curva de adaptação ágil da equipe de vendas sob alta demanda.",
          elevReflexiva: "Mapeamento simplificado do fluxo ótimo de novas demandas em escala.",
          lambdaLinha: "Consolidar o padrão elevado de crescimento estável com alta margem.",
          
          habilidadesCondicionadas: "Agilidade na tomada de decisões de escala e reinvestimento sob lucro alto."
        },
        fosso: {
          massaNaoRecorrente: "Interações informais longas e sem foco central de prospecção.",
          redundancia: "Sistemas secundários e duplicados de envio de boletins.",
          ruidoResidual: "Debates de design secundário sem impacto na conversão e nas vendas.",
          analiseSemRetorno: "Prospecções lentas de nichos distantes do produto principal."
        },
        estadoReflexivoAtual: 2.42,
        marchaAtivaOverride: "M6",
        modoLambdaLivre: prev.modoLambdaLivre
      }));
    } else {
      // Restore default demo scenario
      setDataOrigin({ kind: "initial-default", label: "Demonstração — Preset Inicial: Sobrecarga de Projeto" });
      setFormData(prev => ({ ...DEFAULT_INITIAL_STATE, modoLambdaLivre: prev.modoLambdaLivre }));
      setAnalysisResult(DEFAULT_INITIAL_ANALYSIS);
      setAnalysisOrigin("initial-demo");
      setAnalysisDegradedReason(null);
      setAnalysisError(null);
    }
  };

  const handleQuickPreset = (presetName: string) => {
    const presetLabels: Record<string, string> = {
      default: "1. Sobrecarga",
      estagnacao: "2. Estagnação",
      blindagem: "3. Esgotamento",
      aceleracao: "4. Aceleração"
    };
    const label = presetLabels[presetName] || presetName;
    if (patiMode === "minha_situacao") {
      setPatiConfirmModal({
        title: `Substituir campos por “${label}”?`,
        message: hasCurrentUserEdits
          ? "Seus campos atuais em “Minha situação” serão substituídos por este cenário de exemplo, e a triagem entrará no modo Demonstração."
          : "Aplicar este cenário de demonstração preencherá todos os passos com dados de exemplo e colocará a triagem no modo Demonstração.",
        confirmLabel: "Substituir e ver exemplo",
        cancelLabel: "Cancelar",
        tone: "amber",
        onConfirm: () => {
          setPatiConfirmModal(null);
          clearUserStorageKeys();
          setHasSavedUserData(false);
          applyQuickPresetImmediate(presetName);
        }
      });
      return;
    }
    applyQuickPresetImmediate(presetName);
  };


  // Helper to generate full Wiki consolidated text in Markdown based on custom selection
  const getFullWikiText = () => {
    let text = `================================================================================
COMPÊNDIO CURADO DO ECOSSISTEMA N.O.V.A.
DOI Oficial de Referência: ${DOI_URL}
--------------------------------------------------------------------------------
Filtros de Exportação Ativos: ${selectedWikiCats.join(", ").toUpperCase()}
================================================================================

`;

    let gatheredTerms: WikiPage[] = [];

    // Main layers
    if (selectedWikiCats.includes("camada1")) gatheredTerms.push(...CAMADA_1_TERMS);
    if (selectedWikiCats.includes("camada2")) gatheredTerms.push(...CAMADA_2_TERMS);
    if (selectedWikiCats.includes("camada3")) gatheredTerms.push(...CAMADA_3_TERMS);
    if (selectedWikiCats.includes("protocols")) gatheredTerms.push(...CAMADA_PROTOCOLS_TERMS);
    if (selectedWikiCats.includes("catalog")) gatheredTerms.push(...CATALOGO_TERMS);
    if (selectedWikiCats.includes("lenses")) gatheredTerms.push(...LENTES_TERMS);

    // Grid specific filtering
    const allTerms = [...CAMADA_1_TERMS, ...CAMADA_2_TERMS, ...CAMADA_3_TERMS, ...CAMADA_PROTOCOLS_TERMS, ...CATALOGO_TERMS, ...LENTES_TERMS];
    
    if (selectedWikiCats.includes("fixadores")) {
      const filtered = allTerms.filter(t => 
        t.id.match(/(rprevio|massam|rinteracao|rposquadrado|re2|nabla|fixador|ancora)/i) ||
        t.title.match(/(previo|massa|interacao|quadrado|nabla|fixador|ancora|lastro)/i) ||
        t.summary.match(/(previo|massa|interacao|quadrado|nabla|fixador|ancora|lastro)/i)
      );
      gatheredTerms.push(...filtered);
    }

    if (selectedWikiCats.includes("pontes")) {
      const filtered = allTerms.filter(t => 
        t.id.match(/(lambda|projecao|acoplamento|delta|ponte)/i) ||
        t.title.match(/(lambda|projecao|acoplamento|delta|ponte|transmutacao)/i) ||
        t.summary.match(/(lambda|projecao|acoplamento|delta|ponte|transmutacao)/i)
      );
      gatheredTerms.push(...filtered);
    }

    if (selectedWikiCats.includes("fosso")) {
      const filtered = allTerms.filter(t => 
        t.id.match(/(redundancia|ruido|fosso|drenagem)/i) ||
        t.title.match(/(redundancia|ruido|fosso|drenagem|descarte|vazamento)/i) ||
        t.summary.match(/(redundancia|ruido|fosso|drenagem|descarte|vazamento)/i)
      );
      gatheredTerms.push(...filtered);
    }

    if (selectedWikiCats.includes("diagnosticos")) {
      const filtered = allTerms.filter(t => 
        t.id.match(/(marcha|regime|chassi|risco|diagnostico)/i) ||
        t.title.match(/(marcha|regime|chassi|risco|diagnostico|atrito)/i) ||
        t.summary.match(/(marcha|regime|chassi|risco|diagnostico|atrito)/i)
      );
      gatheredTerms.push(...filtered);
    }

    // Deduplicate
    const uniqueTermsMap = new Map<string, WikiPage>();
    gatheredTerms.forEach(t => uniqueTermsMap.set(t.id, t));
    const uniqueTerms = Array.from(uniqueTermsMap.values());

    if (uniqueTerms.length === 0) {
      text += `[Nenhum bloco de conhecimento selecionado. Ative ao menos uma categoria acima para exportar.]\n`;
    } else {
      uniqueTerms.forEach(term => {
        text += `### ${term.title.toUpperCase()} [ID: ${term.id.toUpperCase()}]\n`;
        text += `Categoria: ${term.category}\n`;
        text += `Resumo: ${term.summary}\n\n`;
        text += `Definição e Axiomas:\n${term.definition}\n`;
        if (term.objective) text += `\nObjetivo Operacional:\n${term.objective}\n`;
        if (term.functioning) text += `\nFuncionamento e Diretrizes:\n${term.functioning}\n`;
        if (term.limitations) text += `\nSalvaguardas e Limitações:\n${term.limitations}\n`;
        text += `\n--------------------------------------------------------------------------------\n\n`;
      });
    }

    text += `================================================================================\n`;
    text += `FIM DO COMPÊNDIO CURADO DA TEORIA N.O.V.A. - CURADORIA PERSONALIZADA DO OPERADOR.`;
    return text;
  };

  const copyFullWikiToClipboard = async () => {
    const success = await robustCopyToClipboard(getFullWikiText());
    if (success) {
      setCopiedFullWiki(true);
      setTimeout(() => setCopiedFullWiki(false), 2000);
    }
  };

  const getSelectedWikiCount = () => {
    let gatheredTerms: WikiPage[] = [];
    if (selectedWikiCats.includes("camada1")) gatheredTerms.push(...CAMADA_1_TERMS);
    if (selectedWikiCats.includes("camada2")) gatheredTerms.push(...CAMADA_2_TERMS);
    if (selectedWikiCats.includes("camada3")) gatheredTerms.push(...CAMADA_3_TERMS);
    if (selectedWikiCats.includes("protocols")) gatheredTerms.push(...CAMADA_PROTOCOLS_TERMS);
    if (selectedWikiCats.includes("catalog")) gatheredTerms.push(...CATALOGO_TERMS);
    if (selectedWikiCats.includes("lenses")) gatheredTerms.push(...LENTES_TERMS);

    const allTerms = [...CAMADA_1_TERMS, ...CAMADA_2_TERMS, ...CAMADA_3_TERMS, ...CAMADA_PROTOCOLS_TERMS, ...CATALOGO_TERMS, ...LENTES_TERMS];
    if (selectedWikiCats.includes("fixadores")) {
      gatheredTerms.push(...allTerms.filter(t => 
        t.id.match(/(rprevio|massam|rinteracao|rposquadrado|re2|nabla|fixador|ancora)/i) ||
        t.title.match(/(previo|massa|interacao|quadrado|nabla|fixador|ancora|lastro)/i) ||
        t.summary.match(/(previo|massa|interacao|quadrado|nabla|fixador|ancora|lastro)/i)
      ));
    }
    if (selectedWikiCats.includes("pontes")) {
      gatheredTerms.push(...allTerms.filter(t => 
        t.id.match(/(lambda|projecao|acoplamento|delta|ponte)/i) ||
        t.title.match(/(lambda|projecao|acoplamento|delta|ponte|transmutacao)/i) ||
        t.summary.match(/(lambda|projecao|acoplamento|delta|ponte|transmutacao)/i)
      ));
    }
    if (selectedWikiCats.includes("fosso")) {
      gatheredTerms.push(...allTerms.filter(t => 
        t.id.match(/(redundancia|ruido|fosso|drenagem)/i) ||
        t.title.match(/(redundancia|ruido|fosso|drenagem|descarte|vazamento)/i) ||
        t.summary.match(/(redundancia|ruido|fosso|drenagem|descarte|vazamento)/i)
      ));
    }
    if (selectedWikiCats.includes("diagnosticos")) {
      gatheredTerms.push(...allTerms.filter(t => 
        t.id.match(/(marcha|regime|chassi|risco|diagnostico)/i) ||
        t.title.match(/(marcha|regime|chassi|risco|diagnostico|atrito)/i) ||
        t.summary.match(/(marcha|regime|chassi|risco|diagnostico|atrito)/i)
      ));
    }
    const uniqueIds = new Set(gatheredTerms.map(t => t.id));
    return uniqueIds.size;
  };

  // Layer and lookup helpers for the new structured Wiki Tab
  const getLayerPages = (): WikiPage[] => {
    switch (wikiLayer) {
      case "camada1":
        return CAMADA_1_TERMS;
      case "camada2":
        return CAMADA_2_TERMS;
      case "camada3":
        return CAMADA_3_TERMS;
      case "protocols":
        return CAMADA_PROTOCOLS_TERMS;
      case "catalog":
        return CATALOGO_TERMS;
      case "lenses":
        return LENTES_TERMS;
      default:
        return CAMADA_1_TERMS;
    }
  };

  interface WikiPageWithLayer extends WikiPage {
    layerId?: "camada1" | "camada2" | "camada3" | "protocols" | "catalog" | "lenses";
    layerLabel?: string;
  }

  const allWikiPages = useMemo<WikiPageWithLayer[]>(() => {
    const all: WikiPageWithLayer[] = [];
    CAMADA_1_TERMS.forEach(p => all.push({ ...p, layerId: "camada1", layerLabel: "Camada 1: Axiomas" }));
    CAMADA_2_TERMS.forEach(p => all.push({ ...p, layerId: "camada2", layerLabel: "Camada 2: Operação" }));
    CAMADA_3_TERMS.forEach(p => all.push({ ...p, layerId: "camada3", layerLabel: "Camada 3: DOI (Equações)" }));
    CAMADA_PROTOCOLS_TERMS.forEach(p => all.push({ ...p, layerId: "protocols", layerLabel: "Camada 4: Protocolos" }));
    CATALOGO_TERMS.forEach(p => all.push({ ...p, layerId: "catalog", layerLabel: "Catálogo & DOI" }));
    LENTES_TERMS.forEach(p => all.push({ ...p, layerId: "lenses", layerLabel: "Lentes Gravitacionais" }));
    return all;
  }, []);

  const isSearching = wikiSearch.trim() !== "";

  const filteredWikiPages = useMemo(() => {
    const baseList = isSearching
      ? allWikiPages
      : getLayerPages().map(p => ({ ...p, layerId: wikiLayer, layerLabel: "" }));
    const searchLower = wikiSearch.trim().toLowerCase();

    const filtered = baseList.filter(page => {
      if (showOnlyFavorites && !wikiFavorites.includes(page.id)) {
        return false;
      }
      if (!searchLower) return true;
      return (
        page.id.toLowerCase().includes(searchLower) ||
        page.title.toLowerCase().includes(searchLower) ||
        page.summary.toLowerCase().includes(searchLower) ||
        page.definition.toLowerCase().includes(searchLower) ||
        (page.objective && page.objective.toLowerCase().includes(searchLower)) ||
        (page.functioning && page.functioning.toLowerCase().includes(searchLower)) ||
        (page.limitations && page.limitations.toLowerCase().includes(searchLower)) ||
        page.category.toLowerCase().includes(searchLower)
      );
    });

    if (!searchLower) return filtered;

    const scorePage = (page: WikiPageWithLayer): number => {
      const id = page.id.toLowerCase();
      const title = page.title.toLowerCase();
      const summary = page.summary.toLowerCase();
      const category = page.category.toLowerCase();
      const definition = page.definition.toLowerCase();
      const objective = page.objective ? page.objective.toLowerCase() : "";
      const functioning = page.functioning ? page.functioning.toLowerCase() : "";
      const limitations = page.limitations ? page.limitations.toLowerCase() : "";

      if (id === searchLower || title === searchLower) return 100;
      if (title.startsWith(searchLower) || id.startsWith(searchLower)) return 80;
      if (title.includes(searchLower)) return 60;
      if (id.includes(searchLower)) return 50;
      if (summary.includes(searchLower)) return 35;
      if (category.includes(searchLower)) return 25;
      if (definition.includes(searchLower)) return 15;
      if (
        objective.includes(searchLower) ||
        functioning.includes(searchLower) ||
        limitations.includes(searchLower)
      ) {
        return 10;
      }
      return 0;
    };

    return filtered
      .map((page, index) => ({ page, score: scorePage(page), index }))
      .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index))
      .map((item) => item.page);
  }, [isSearching, allWikiPages, wikiLayer, showOnlyFavorites, wikiFavorites, wikiSearch]);

  const activePageId = selectedWikiPage || (filteredWikiPages.length > 0 ? filteredWikiPages[0].id : "");
  const activePage = filteredWikiPages.find(p => p.id === activePageId) || filteredWikiPages[0];

  const MODULE_STEP_LABELS = [
    "Passo 1: Radar Δ",
    "Passo 2: Sala Circular",
    "Passo 3: Compressão",
    "Passo 4: Malha 12 Pontos",
    "Passo 5: Fosso",
    "Passo 6: Travessia SDF",
  ];

  const WIKI_LAYER_LABELS: Record<string, string> = {
    camada1: "Camada 1: Axiomas",
    camada2: "Camada 2: Operação",
    camada3: "Camada 3: Equações (DOI)",
    protocols: "Protocolos",
    catalog: "Catálogo 1–12",
    lenses: "Lentes Gravitacionais",
  };

  const currentLocationDetail =
    activeTab === "home"
      ? selectedMarchaDoorId
        ? `Porta ${selectedMarchaDoorId} selecionada`
        : undefined
      : activeTab === "modules"
      ? MODULE_STEP_LABELS[activeStep] || undefined
      : activeTab === "wiki"
      ? activePage
        ? `${WIKI_LAYER_LABELS[wikiLayer] || wikiLayer} · ${activePage.title}`
        : WIKI_LAYER_LABELS[wikiLayer] || undefined
      : activeTab === "specialized"
      ? selectedSpecializedContextId.replace(/_/g, " ")
      : undefined;

  return (
    <div id="nova-ambient-skin" className="min-h-screen bg-nova-bg text-gray-300 cyber-grid py-4 sm:py-6 pb-[max(6rem,calc(4.75rem+env(safe-area-inset-bottom)))] sm:pb-24 px-3 sm:px-6 md:px-8 font-sans transition-colors relative overflow-x-hidden">
      <NovaHeaderNav
        activeTab={activeTab}
        activeWikiLayer={wikiLayer}
        activeHomeBlock={activeHomeBlock}
        locationDetail={currentLocationDetail}
        modoLambdaLivre={formData.modoLambdaLivre}
        tourStep={tourStep}
        onSelectTab={(tab) => {
          if (tab !== activeTab || (tab === "home" && window.scrollY > 120)) {
            pushReturnPoint();
          }
          if (tab !== "home") setActiveHomeBlock(null);
          else setActiveHomeBlock(null);
          if (tab === "specialized") setSelectedSpecializedContextId("analise_projetos");
          setActiveTab(tab);
        }}
        onSelectModuleStep={(step) => {
          if (activeTab !== "modules" || activeStep !== step) {
            pushReturnPoint();
          }
          setActiveHomeBlock(null);
          setActiveTab("modules");
          setActiveStep(step);
        }}
        onOpenHomeBlock={(blockId) => {
          if (!(blockId === "home-hero-section" && activeTab === "home" && window.scrollY <= 120)) {
            pushReturnPoint();
          }
          openHomeBlock(blockId);
        }}
        onOpenWikiLayer={(layer, pageId) => {
          pushReturnPoint();
          setActiveHomeBlock(null);
          setWikiSearch("");
          setShowOnlyFavorites(false);
          setWikiLayer(layer);
          setSelectedWikiPage(pageId || "");
          setActiveTab("wiki");
        }}
        onStartTour={startGuidedTour}
        onOpenVideoModal={() => setIsVideoModalOpen(true)}
        onOpenHelpTopic={setActiveHelpTopic}
        onOpenSophiraChat={() => setIsChatOpen(true)}
        onOpenSophiraDoor={() => setIsSophiraDoorOpen(true)}
        onOpenPainelVivo={() => {
          setIsAnalysisPanelOpen(false);
          setIsChatOpen(false);
          setIsFloatingToolsOpen((prev) => !prev);
        }}
        onOpenProdutosServicos={() => setIsProdutosModalOpen(true)}
        onOpenUseWithAi={() => setIsUseWithAiModalOpen(true)}
      />

      {/* RENDER ACTIVE TAB VIEW CONTENT */}
      {activeTab === "modules" ? (
        <div className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto min-h-[calc(100vh-180px)] grid grid-cols-1 lg:grid-cols-12 gap-6 px-2 sm:px-4">
        
        {/* LEFT COLUMN: BRANDING AND PROTOCOL SIDEBAR (4 Cols) */}
        <div className="lg:col-span-4 space-y-6 flex flex-col">
          <NovaLogo />
          
          {/* Protocolos de Entrada Sidebar Navigation */}
          <nav id="protocolos-entrada-sidebar" className="bg-nova-surface border border-nova-border rounded-lg p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">Protocolos de Entrada</p>
            </div>

            <div className="grid grid-cols-1 gap-2 mb-4">
              {/* Forms de Entrada Direct Link Button */}
              <a
                href="https://forms.gle/vhhzLTRmc7g5uP938"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 bg-black/40 hover:bg-nova-cyan/15 border border-nova-cyan/40 hover:border-nova-cyan text-slate-200 hover:text-white rounded text-[10px] font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer font-bold"
                title="Abrir Formulário Extensivo de Entrada N.O.V.A."
              >
                <ExternalLink className="w-3.5 h-3.5 text-nova-cyan" />
                <span>Forms de Entrada N.O.V.A.</span>
              </a>
            </div>

            {/* Busca de Protocolos */}
            <div className="relative mb-4">
              <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 pointer-events-none text-slate-500">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                placeholder="Filtrar protocolos..."
                value={protocolSearch}
                onChange={(e) => setProtocolSearch(e.target.value)}
                className="w-full pl-8 pr-7 py-1.5 bg-black/40 border border-nova-border rounded text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-nova-neon/50 transition-colors"
              />
              {protocolSearch && (
                <button
                  type="button"
                  onClick={() => setProtocolSearch("")}
                  className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <ul className="space-y-1.5">
              {[
                { name: "Radar Δ", id: "radar", structureId: "radar_delta" as StructureSealId, index: 0, action: "Atrito" },
                { name: "Sala Circular", id: "sala", structureId: "sala_circular" as StructureSealId, index: 1, action: "Regulação" },
                { name: "Compressão", id: "compressao", structureId: "camara_compressao" as StructureSealId, index: 2, action: "Redução" },
                { name: "Malha 12", id: "malha", structureId: "malha_12_pontos" as StructureSealId, index: 3, action: "Topologia" },
                { name: "Fosso", id: "fosso", structureId: "fosso" as StructureSealId, index: 4, action: "Dissipação" },
              ]
                .filter((item) =>
                  item.name.toLowerCase().includes(protocolSearch.toLowerCase()) ||
                  item.structureId.toLowerCase().includes(protocolSearch.toLowerCase())
                )
                .map((item) => (
                  <li
                    key={item.id}
                    data-structure-id={item.structureId}
                    onClick={() => setActiveStep(item.index)}
                    className={`flex items-center justify-between py-1.5 px-2 rounded group cursor-pointer transition-all border ${
                      activeStep === item.index
                        ? "bg-nova-neon/10 border-nova-neon/35 text-nova-cyan font-bold shadow-sm"
                        : "bg-black/20 border-white/5 text-slate-400 hover:text-white hover:bg-white/5 hover:border-white/10"
                    }`}
                    title={`${item.name} (${item.structureId}) — ${STRUCTURE_SEAL_META[item.structureId].question}`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-1 h-5 rounded-full transition-all shrink-0 ${activeStep === item.index ? "bg-nova-neon" : "bg-slate-700"}`} />
                      <StructureSeal structureId={item.structureId} size="sm" />
                      <span className="text-xs font-semibold truncate">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[8px] font-mono uppercase tracking-wider text-slate-500 group-hover:text-slate-300">
                        {item.action}
                      </span>
                      {activeStep === item.index && (
                        <span className="text-[8.5px] font-mono text-nova-cyan font-bold">●</span>
                      )}
                    </div>
                  </li>
                ))}
            </ul>

            {/* Special Mode Section */}
            <div className="mt-4 pt-3 border-t border-nova-border/50">
              <p className="text-[9px] text-pink-400 uppercase tracking-widest font-mono font-bold mb-2 flex items-center gap-1.5 select-none">
                <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
                Modo Especial Integrado
              </p>
              <ul className="space-y-2">
                {[
                  { name: "Travessia Operacional", id: "travessia", index: 5 }
                ].filter((item) =>
                  item.name.toLowerCase().includes(protocolSearch.toLowerCase())
                ).map((item) => (
                  <li
                    key={item.id}
                    onClick={() => setActiveStep(item.index)}
                    className={`flex items-center gap-3 py-2 px-2.5 rounded group cursor-pointer transition-all border ${
                      activeStep === item.index
                        ? "bg-pink-500/15 border-pink-500/30 text-pink-400 font-bold shadow-[0_0_10px_rgba(236,72,153,0.15)]"
                        : "bg-black/20 border-nova-border/40 text-slate-400 hover:text-pink-300 hover:bg-pink-500/5 hover:border-pink-500/20"
                    }`}
                  >
                    <div className={`w-1 h-4 transition-all ${activeStep === item.index ? "bg-pink-500 animate-pulse" : "bg-slate-800 group-hover:bg-pink-500/50"}`} />
                    <span className="text-xs font-semibold">{item.name}</span>
                    {activeStep === item.index ? (
                      <span className="ml-auto text-[9px] opacity-70 font-mono text-pink-400 animate-pulse">ATIVO</span>
                    ) : (
                      <span className="ml-auto text-[8px] font-mono text-pink-400/80 bg-pink-500/5 border border-pink-500/20 px-1.5 py-0.5 rounded font-bold">UNIFICADOR</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Empty Search Fallback */}
            {([
              { name: "Radar Δ", id: "radar" },
              { name: "Sala Circular", id: "sala" },
              { name: "Compressão", id: "compressao" },
              { name: "Malha 12", id: "malha" },
              { name: "Fosso", id: "fosso" },
              { name: "Travessia Operacional", id: "travessia" }
            ].filter((item) =>
              item.name.toLowerCase().includes(protocolSearch.toLowerCase())
            ).length === 0) && (
              <p className="text-center py-4 text-xs text-slate-500 font-mono">
                Nenhum protocolo encontrado
              </p>
            )}
          </nav>

          {/* CENÁRIOS DE CAMPO & SESSÕES */}
          <div id="cenarios-campo-sessoes" className="bg-nova-surface border border-nova-border rounded-lg p-4 text-left space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-nova-border/50 pb-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold flex items-center gap-1">
                <Database className="w-3.5 h-3.5 text-nova-cyan" />
                Cenários de Campo
              </span>
              <span className="text-[9px] text-slate-500">SESSÕES</span>
            </div>
            
            {/* Templates rápidos */}
            <div className="space-y-1">
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Presets Sistêmicos:</p>
              <div className="grid grid-cols-2 gap-1.5 text-[9px]">
                <button 
                  type="button"
                  onClick={() => loadPreset("sobrecarga_projeto")}
                  className="py-1 px-2 border border-nova-border bg-black/30 hover:border-nova-cyan hover:text-white rounded text-left transition-all truncate cursor-pointer"
                  title="Sobrecarga de Projeto Paralelo"
                >
                  α. Projeto Paralelo
                </button>
                <button 
                  type="button"
                  onClick={() => loadPreset("blindagem_existencial")}
                  className="py-1 px-2 border border-nova-border bg-black/30 hover:border-nova-cyan hover:text-white rounded text-left transition-all truncate cursor-pointer"
                  title="Blindagem Existencial Ativa"
                >
                  β. Blindagem Ativa
                </button>
                <button 
                  type="button"
                  onClick={() => loadPreset("fadiga_critica")}
                  className="py-1 px-2 border border-nova-border bg-black/30 hover:border-red-500 hover:text-white rounded text-left transition-all truncate cursor-pointer"
                  title="Fadiga Crítica CLT + Estresse"
                >
                  γ. Fadiga Crítica
                </button>
                <button 
                  type="button"
                  onClick={() => loadPreset("fluxo_supercondutor")}
                  className="py-1 px-2 border border-nova-border bg-black/30 hover:border-emerald-500 hover:text-white rounded text-left transition-all truncate cursor-pointer"
                  title="Fluxo Supercondutor (Vácuo)"
                >
                  δ. Supercondutor
                </button>
              </div>
            </div>

            {/* Lista de cenários customizados salvos pelo usuário */}
            <div className="space-y-1.5 pt-2 border-t border-nova-border/30">
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-slate-500 uppercase tracking-wider">Sessões do Operador:</span>
                <button
                  type="button"
                  onClick={saveCurrentScenario}
                  className="text-[9.5px] text-nova-cyan hover:text-white font-bold flex items-center gap-1 hover:underline cursor-pointer"
                >
                  + Gravar Novo
                </button>
              </div>

              {savedScenarios.length === 0 ? (
                <p className="text-[9.5px] text-slate-500 italic py-1 text-center bg-black/20 rounded border border-dashed border-nova-border/30">
                  Nenhuma sessão salva no armazenamento local deste navegador.
                </p>
              ) : (
                <div className="space-y-1 max-h-[140px] overflow-y-auto pr-1">
                  {savedScenarios.map((scen) => (
                    <div 
                      key={scen.id}
                      className="flex items-center justify-between p-1.5 rounded bg-black/20 border border-nova-border/40 hover:border-nova-border/80 transition-all text-[9.5px]"
                    >
                      <button
                        type="button"
                        onClick={() => loadCustomScenario(scen)}
                        className="text-left text-slate-300 hover:text-nova-cyan truncate font-semibold cursor-pointer max-w-[130px]"
                        title={`Carregar ${scen.name}`}
                      >
                        {scen.name}
                      </button>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[8px] text-slate-500 font-mono" title={scen.timestamp}>
                          {scen.timestamp.split(" ")[1]}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteScenario(scen.id)}
                          className="text-slate-500 hover:text-red-400 font-bold px-1 transition-all cursor-pointer text-[10px]"
                          title="Deletar cenário"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* DYNAMIC REGIME & MARCHA REGULATOR SLIDER (Moved to left sidebar for layout balance) */}
          <div id="marcha-selector-card-sidebar" className="bg-nova-surface border border-nova-border rounded-lg p-4 text-left space-y-3.5">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-medium text-[11px] tracking-widest text-gray-300 uppercase flex items-center gap-1.5 font-bold">
                  <Activity className="w-3.5 h-3.5 text-nova-cyan animate-pulse" />
                  <span>Marcha Reflexiva</span>
                </h3>
                <HelpButton 
                  topicKey="marchasD8" 
                  onOpenTopic={setActiveHelpTopic} 
                  title="O que são as 8 Marchas e como funcionam?"
                />
              </div>
              <span className={`self-start px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase mt-1 ${
                currentMarchaInfo.isExact 
                  ? "bg-nova-neon/15 text-nova-neon border border-nova-neon/20" 
                  : "bg-amber-400/10 text-amber-500 border border-amber-400/20"
              }`}>
                FAIXA: {formData.estadoReflexivoAtual.toFixed(2)} {currentMarchaInfo.isExact ? "• EXATO" : "• APROX."}
              </span>
            </div>

            {/* Quick Sintonizer of Marchas */}
            <div className="space-y-1.5">
              <p className="text-[9px] font-mono text-gray-400 uppercase tracking-wider">
                Sintonizador Rápido:
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {MARCHAS_METADATA.map((m) => {
                  const midpoint = parseFloat(((m.min + m.max) / 2).toFixed(2));
                  const isCurrent = currentMarchaInfo.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        updateFormDataAsOperator(prev => ({
                          ...prev,
                          estadoReflexivoAtual: midpoint,
                          marchaAtivaOverride: m.id
                        }));
                      }}
                      className={`py-1.5 px-1.5 rounded text-left border transition-all text-[10px] font-mono flex items-center gap-2 cursor-pointer min-w-0 ${
                        isCurrent
                          ? "bg-nova-neon/15 border-nova-neon text-nova-neon font-bold shadow-[0_0_8px_rgba(16,185,129,0.15)]"
                          : "bg-black/35 border-nova-border/60 hover:border-gray-500 text-gray-400 hover:text-white"
                      }`}
                    >
                      <MarchaSymbol id={m.id} size="sm" className="!w-8 !h-8" />
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold block leading-tight">{m.id}</span>
                        <span className="text-[8px] opacity-85 leading-tight truncate block">{m.name.split(" ")[0]}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Micro abstractions Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-gray-300 flex items-center gap-1.5">
                  <span>Intensidade:</span>
                  <button
                    type="button"
                    onClick={() => toggleHelp("estadoReflexivoAtual")}
                    className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      showHelpMap["estadoReflexivoAtual"] 
                        ? "bg-nova-neon text-black border-nova-neon font-extrabold shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
                        : "bg-black/45 border-nova-border text-slate-400 hover:text-nova-neon hover:border-nova-neon"
                    }`}
                    title="Como calibrar intensidade"
                  >
                    ?
                  </button>
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  max="4"
                  value={formData.estadoReflexivoAtual}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    if (!isNaN(val)) {
                      updateFormDataAsOperator(prev => ({ ...prev, estadoReflexivoAtual: Math.min(4, Math.max(0, val)) }));
                    }
                  }}
                  className="w-14 text-center text-nova-neon font-bold text-xs bg-black border border-nova-border rounded font-mono focus:border-nova-neon outline-none"
                />
              </div>
              {showHelpMap["estadoReflexivoAtual"] && (
                <motion.div
                  initial={{ opacity: 0, y: -3 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-nova-neon/10 border border-nova-neon/20 text-gray-300 rounded p-2 text-[10.5px] leading-normal font-sans"
                >
                  {NOVA_HELP_METADATA.estadoReflexivoAtual}
                </motion.div>
              )}
              <input
                type="range"
                min="0.00"
                max="4.00"
                step="0.01"
                value={formData.estadoReflexivoAtual}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  updateFormDataAsOperator(prev => ({ 
                    ...prev, 
                    estadoReflexivoAtual: val 
                  }));
                }}
                className="w-full h-1.5 bg-nova-border rounded-lg appearance-none cursor-pointer accent-nova-neon"
              />
            </div>

            {/* Current Marcha display details */}
            <div className="p-2.5 bg-black/50 border border-nova-border rounded space-y-1.5 text-left">
              <div className="flex items-center gap-2.5">
                <MarchaSymbol id={currentMarchaInfo.id} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">
                    Sintonizado (motor ≠ λ, λ′):
                  </p>
                  <p className="text-[11px] font-display font-medium text-white tracking-wide leading-tight truncate">
                    {currentMarchaInfo.id} — {currentMarchaInfo.name}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mt-1">
                {currentMarchaInfo.characteristics.slice(0, 2).map((char) => (
                  <span key={char} className="text-[8px] font-mono bg-nova-surface-light/60 border border-nova-border text-gray-400 px-1.5 py-0.2 rounded leading-none">
                    • {char}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Informative Card */}
          <div className="p-4 bg-nova-surface-light/30 border border-nova-border rounded-lg">
            <p className="text-[10px] text-slate-500 mb-2 uppercase font-mono font-bold">Ecossistema N.O.V.A.</p>
            <p className="text-xs leading-relaxed text-slate-400">
              Interface operacional sintonizada de diagnóstico rápido e distribuição teórica de complexidade limitante.
            </p>
          </div>
        </div>

        {/* CENTRAL COLUMN: INTERACTIVE DELINEAMENTO & FORM CONSOLE (8 Cols) */}
        <div className="lg:col-span-8 space-y-6 flex flex-col min-w-0">

          {/* SELETOR EXPLÍCITO DE MODO DA TRIAGEM PATI */}
          <div
            id="pati-mode-selector"
            className={`rounded-xl border p-3 sm:p-4 space-y-3 transition-all ${
              patiMode === "demonstracao"
                ? "bg-amber-950/35 border-amber-400/60"
                : "bg-nova-surface border-nova-cyan/40"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-mono uppercase tracking-wider font-bold text-white">
                  Modo de uso da Triagem PATI
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                  {patiMode === "minha_situacao"
                    ? "Nenhum texto de exemplo entra no cálculo neste modo."
                    : "Visualizando cenário de exemplo completo em todos os passos."}
                </p>
              </div>
              <div
                role="tablist"
                aria-label="Modo de uso da Triagem PATI"
                className="grid grid-cols-2 gap-1.5 bg-black/50 p-1 rounded-lg border border-white/10 w-full sm:w-auto sm:min-w-[290px] shrink-0"
              >
                <button
                  id="pati-mode-btn-real"
                  type="button"
                  role="tab"
                  aria-selected={patiMode === "minha_situacao"}
                  onClick={() => requestSwitchToMySituation()}
                  className={`px-2.5 py-2 rounded-md text-[11px] font-mono font-bold transition-all cursor-pointer text-center whitespace-nowrap ${
                    patiMode === "minha_situacao"
                      ? "bg-nova-cyan/25 border border-nova-cyan text-white shadow-sm"
                      : "border border-transparent text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  Minha situação
                </button>
                <button
                  id="pati-mode-btn-demo"
                  type="button"
                  role="tab"
                  aria-selected={patiMode === "demonstracao"}
                  onClick={requestSwitchToDemonstration}
                  className={`px-2.5 py-2 rounded-md text-[11px] font-mono font-bold transition-all cursor-pointer text-center whitespace-nowrap ${
                    patiMode === "demonstracao"
                      ? "bg-amber-500/25 border border-amber-400 text-amber-100 shadow-sm"
                      : "border border-transparent text-slate-400 hover:text-amber-200 hover:bg-white/5"
                  }`}
                >
                  Demonstração
                </button>
              </div>
            </div>

            {patiMode === "demonstracao" ? (
              <div
                id="pati-demo-banner"
                role="status"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-2.5 sm:p-3 rounded-lg bg-amber-500/15 border border-amber-400/60 text-amber-100"
              >
                <div className="flex items-start sm:items-center gap-2 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5 sm:mt-0" />
                  <span className="text-xs font-mono font-bold leading-snug">
                    Demonstração — dados de exemplo, não são seus
                  </span>
                </div>
                <button
                  id="pati-btn-use-my-situation"
                  type="button"
                  onClick={() => requestSwitchToMySituation({ fromBannerButton: true })}
                  className="px-3 py-1.5 rounded-md bg-nova-cyan/20 hover:bg-nova-cyan/30 border border-nova-cyan text-white text-[11px] font-mono font-bold transition-all cursor-pointer shrink-0 w-full sm:w-auto text-center"
                >
                  Usar com minha situação
                </button>
              </div>
            ) : hasSavedUserData ? (
              <div
                id="pati-saved-data-banner"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-400/40 text-emerald-100"
              >
                <div className="flex items-start sm:items-center gap-2 min-w-0">
                  <Check className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5 sm:mt-0" />
                  <span className="text-xs font-mono font-semibold leading-snug">
                    Dados salvos neste navegador
                  </span>
                </div>
                <button
                  id="pati-btn-clear-all"
                  type="button"
                  onClick={requestClearMySituation}
                  className="px-3 py-1.5 rounded-md bg-red-500/15 hover:bg-red-500/25 border border-red-400/50 text-red-200 hover:text-white text-[11px] font-mono font-bold transition-all cursor-pointer shrink-0 w-full sm:w-auto text-center"
                >
                  Limpar e começar do zero
                </button>
              </div>
            ) : (
              <div
                id="pati-neutral-start-note"
                className="p-2.5 rounded-lg bg-black/35 border border-nova-border/70 text-[11px] text-slate-300 font-sans leading-snug"
              >
                <strong className="text-nova-cyan font-mono">Ponto de partida neutro:</strong> campos de texto abrem vazios; sliders iniciam no meio da escala (5/10; Marcha M4 · 0,74) apenas como ponto de partida, não como leitura sua.
              </div>
            )}
          </div>

          {/* 🧭 Contexto de Aplicação Especializado (10 Modos Operacionais) */}
          <ContextoEspecializadoSelector 
            onSelectStep={(stepIdx) => setActiveStep(stepIdx)}
            onNavigateTab={(tabName) => {
              pushReturnPoint("Módulos de Operação");
              setActiveTab(tabName as any);
            }}
            onApplyContextoGuidance={(ctx) => {
              // Apenas sugestão suave: pré-foca nos passos sugeridos
              if (ctx.instrumentosSugeridos.passosFormularioRelevantes.length > 0) {
                const primeStep = ctx.instrumentosSugeridos.passosFormularioRelevantes[0] - 1;
                if (primeStep >= 0 && primeStep <= 5) {
                  setActiveStep(primeStep);
                }
              }
            }}
          />

          {/* Preset Buttons for Quick Demonstraçao */}
          <div id="preset-selector" className="bg-nova-surface border border-nova-border rounded-lg p-3 flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1.5 font-bold uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5 text-nova-cyan" />
                Cenários de Demonstração (carregam só ao clicar):
              </span>
              <span
                id="modules-data-origin-badge"
                className={`text-[9px] font-mono px-2 py-0.5 rounded border uppercase font-bold ${
                  patiMode === "demonstracao" || isPresetOrDefault
                    ? "bg-amber-500/15 border-amber-400/40 text-amber-200"
                    : dataOrigin.kind === "saved-session"
                      ? "bg-purple-500/15 border-purple-400/40 text-purple-200"
                      : "bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
                }`}
              >
                {patiMode === "demonstracao" || isPresetOrDefault
                  ? "Demonstração — dados de exemplo, não são seus"
                  : hasSavedUserData
                    ? "Dados salvos neste navegador"
                    : dataOrigin.label}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <button
                id="btn-preset-default"
                onClick={() => handleQuickPreset("default")}
                className={`py-1.5 rounded text-[10px] font-mono transition-all border ${
                  formData.compressao.includes("3 sistemas paralelos")
                    ? "bg-nova-neon/20 border border-nova-neon text-white"
                    : "bg-black/40 border border-nova-border text-gray-400 hover:text-white"
                }`}
              >
                1. Sobrecarga
              </button>
              <button
                id="btn-preset-estagnacao"
                onClick={() => handleQuickPreset("estagnacao")}
                className={`py-1.5 rounded text-[10px] font-mono transition-all border ${
                  formData.compressao.includes("faturamento estagnado")
                    ? "bg-nova-neon/20 border border-nova-neon text-white font-bold"
                    : "bg-black/40 border border-nova-border text-slate-400 hover:text-white"
                }`}
              >
                2. Estagnação
              </button>
              <button
                id="btn-preset-blindagem"
                onClick={() => handleQuickPreset("blindagem")}
                className={`py-1.5 rounded text-[10px] font-mono transition-all border ${
                  formData.compressao.includes("Fadiga extrema")
                    ? "bg-nova-neon/20 border border-nova-neon text-white font-bold"
                    : "bg-black/40 border border-nova-border text-slate-400 hover:text-white"
                }`}
              >
                3. Esgotamento
              </button>
              <button
                id="btn-preset-aceleracao"
                onClick={() => handleQuickPreset("aceleracao")}
                className={`py-1.5 rounded text-[10px] font-mono transition-all border ${
                  formData.compressao.includes("Escalar operação")
                    ? "bg-nova-neon/20 border border-nova-neon text-white font-bold"
                    : "bg-black/40 border border-nova-border text-slate-400 hover:text-white"
                }`}
              >
                4. Aceleração
              </button>
            </div>
          </div>

          {/* Form Step Delineamento Display */}
          <div id="protocol-steps-card" className={`bg-nova-surface border border-nova-border rounded-lg p-5 font-mono transition-all duration-300 ${stepColors[activeStep]}`}>
            {patiMode === "demonstracao" && (
              <div
                id="pati-step-demo-banner"
                role="status"
                className="mb-4 px-3 py-2 rounded-lg bg-amber-500/15 border border-amber-400/60 text-amber-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono"
              >
                <span className="flex items-center gap-2 text-[11px] font-bold leading-snug">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Demonstração — dados de exemplo, não são seus</span>
                </span>
                <button
                  type="button"
                  onClick={() => requestSwitchToMySituation({ fromBannerButton: true })}
                  className="px-2.5 py-1 rounded bg-nova-cyan/20 hover:bg-nova-cyan/30 border border-nova-cyan text-white text-[10px] font-bold transition-all cursor-pointer shrink-0 w-full sm:w-auto text-center"
                >
                  Usar com minha situação
                </button>
              </div>
            )}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-nova-border/70 pb-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                {activeStep < 5 && (
                  <StructureSeal structureId={STRUCTURE_SEALS_ORDER[activeStep]} size="md" />
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display font-semibold text-xs text-white uppercase tracking-wider flex items-center gap-2">
                    {activeStep === 5 && <Sliders className="w-4 h-4 text-nova-neon" />}
                    {activeStep === 5 ? (
                      <span className="text-pink-400">Modo Especial: Travessia Operacional</span>
                    ) : (
                      <span>Delineamento: {["Radar-Δ", "Sala Circular", "Compressão Reflexiva", "Malha dos 12 Pontos", "Fosso Operativo"][activeStep]}</span>
                    )}
                    <HelpButton 
                      topicKey={["radarDelta", "salaCircular", "compressao", "malha12", "fosso", "travessia"][activeStep]} 
                      onOpenTopic={setActiveHelpTopic} 
                      title="Como usar este passo da triagem?"
                    />
                  </h3>
                  {activeStep < 5 ? (
                    <span
                      data-structure-id={STRUCTURE_SEALS_ORDER[activeStep]}
                      className="text-[9.5px] font-mono text-slate-300 bg-black/50 border border-white/15 px-1.5 py-0.5 rounded"
                      title={`Identificador oficial da estrutura: ${STRUCTURE_SEALS_ORDER[activeStep]}`}
                    >
                      {STRUCTURE_SEALS_ORDER[activeStep]}
                    </span>
                  ) : (
                    <ArchetypeBadge 
                      type="dobra" 
                      label="Unificador" 
                      sublabel="Síntese" 
                      size="sm" 
                    />
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const modName = ["Radar-Δ", "Sala Circular", "Compressão Reflexiva", "Malha dos 12 Pontos", "Fosso Operativo", "Travessia Operacional"][activeStep];
                    handleThrowConceptToSophira(`Módulo ${modName}`, `Este módulo de diagnóstico operacional N.O.V.A do operador está ativo e possui configurações atuais no painel de controle.`);
                  }}
                  className="flex items-center gap-1.5 py-0.5 px-2 rounded bg-nova-purple/20 border border-nova-purple/40 hover:bg-nova-purple/40 text-nova-cyan text-[9px] font-mono cursor-pointer transition-all active:scale-95 shrink-0"
                  title="Enviar módulo para a Sophira Integrada debater"
                >
                  <Zap className="w-2.5 h-2.5 text-nova-cyan animate-pulse" />
                  <span>DEBATER COM SOPHIRA INTEGRADA</span>
                </button>
              </div>
              <div className="flex items-center gap-3">
                {activeStep < 5 ? (
                  <>
                    <div className="flex gap-1 items-center bg-black/40 px-2.5 py-1 rounded-full border border-nova-border/50">
                      {[0, 1, 2, 3, 4].map((idx) => {
                        const colors = [
                          "bg-nova-cyan shadow-[0_0_8px_rgba(6,182,212,0.6)]",
                          "bg-nova-cyan shadow-[0_0_8px_rgba(6,182,212,0.6)]",
                          "bg-nova-neon shadow-[0_0_8px_rgba(6,182,212,0.6)]",
                          "bg-nova-purple shadow-[0_0_8px_rgba(168,85,247,0.6)]",
                          "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"
                        ];
                        return (
                          <div
                            key={idx}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              idx === activeStep 
                                ? `w-5.5 ${colors[idx]}` 
                                : idx < activeStep 
                                  ? "w-2.5 bg-nova-neon/30" 
                                  : "w-1.5 bg-slate-700/85"
                            }`}
                          />
                        );
                      })}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400 bg-black/40 border border-nova-border px-2.5 py-0.5 rounded font-bold">
                      PASSO {activeStep + 1} DE 5
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono font-bold text-pink-400 bg-pink-500/10 border border-pink-500/30 px-2.5 py-1 rounded select-none animate-pulse">
                      ✨ SINTONIZADOR UNIFICADOR ATIVO
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Dynamic Step View Content - Altura estável calibrada para conforto visual */}
            <div className="min-h-[460px] bg-black/35 border border-nova-border/50 rounded-lg p-4 font-sans text-gray-300">
              
              {/* STEP 1: RADAR DE ATRITO & IDENTIFICADORES */}
              {activeStep === 0 && (
                <div id="step-radar-inputs" className="space-y-4">
                  <div className="bg-nova-neon/10 border-l-2 border-nova-neon p-2.5 rounded text-xs text-gray-300 leading-relaxed font-sans mb-1 flex items-start gap-2">
                    <span className="text-nova-neon font-bold">💡 DICA:</span>
                    <span>
                      Ajuste os controles deslizantes para indicar o quanto cada área vital está pesando sobre você. Quanto maior o valor (10), maior é a fadiga e o atrito sentidos.
                      {patiMode === "minha_situacao" && (
                        <span className="block mt-1 text-nova-cyan font-mono text-[10.5px]">
                          Posição inicial neutra: 5/10 — ponto de partida, não é leitura sua.
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="border-b border-nova-border/50 pb-2.5 mb-3 flex items-start gap-2.5">
                    <StructureSeal structureId="radar_delta" size="sm" className="mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-amber-300 uppercase tracking-wide font-bold">
                        1. Radar Δ — Onde está o atrito? (0–10)
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        Detecção de atrito (ruídos, inconsistências, custos ocultos, fragilidades e pontos de saturação). Defina a intensidade vivenciada em cada dimensão vital:
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* 6 Vital Areas Sliders */}
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block border-l-2 border-nova-cyan pl-2 mb-1.5 font-bold">
                        ÁREAS VITAIS DE ENERGIA
                      </span>
                      {radarLabels.map((lbl) => {
                        const val = formData.radarDelta[lbl.key];
                        let statusColor = "text-nova-cyan bg-nova-cyan/10 border-nova-cyan/20";
                        let statusText = "Estável";
                        let trackColor = "accent-nova-cyan";
                        if (val >= 8) {
                          statusColor = "text-red-400 bg-red-500/10 border-red-500/20 font-bold animate-pulse";
                          statusText = "Sobrecarga";
                          trackColor = "accent-red-500";
                        } else if (val >= 5) {
                          statusColor = "text-yellow-400 bg-yellow-500/10 border-yellow-500/20 font-medium";
                          statusText = "Atrito";
                          trackColor = "accent-yellow-500";
                        }
                        return (
                          <div key={lbl.key} className="space-y-1.5 p-2.5 bg-black/30 border border-nova-border/50 hover:border-nova-cyan/40 rounded-lg transition-all">
                            <div className="flex justify-between items-center text-xs font-mono">
                              <span className="flex items-center gap-1.5">
                                <span className="text-gray-300 capitalize font-medium">{lbl.label}</span>
                                <button
                                  type="button"
                                  onClick={() => toggleHelp(lbl.key)}
                                  className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all ${
                                    showHelpMap[lbl.key] 
                                      ? "bg-nova-neon text-black border-nova-neon font-extrabold" 
                                      : "bg-black/45 border-nova-border text-gray-400 hover:text-nova-neon hover:border-nova-neon"
                                  }`}
                                  title="Como calibrar"
                                >
                                  ?
                                </button>
                              </span>
                              <div className="flex items-center gap-2">
                                <span className={`text-[9px] px-1.5 py-0.2 rounded border uppercase font-mono ${statusColor}`}>
                                  {statusText}
                                </span>
                                <div className="flex items-center gap-0.5">
                                  <input
                                    type="number"
                                    step="any"
                                    min="0"
                                    max="10"
                                    value={val}
                                    onChange={(e) => {
                                      const newVal = parseFloat(e.target.value);
                                      if (!isNaN(newVal)) {
                                        updateFormDataAsOperator(prev => ({
                                          ...prev,
                                          radarDelta: { ...prev.radarDelta, [lbl.key]: Math.min(10, Math.max(0, newVal)) }
                                        }));
                                      }
                                    }}
                                    className="w-10 text-center font-bold font-mono text-xs text-white bg-black/40 border border-nova-border rounded focus:border-nova-cyan outline-none p-0.5"
                                  />
                                  <span className="text-gray-500 font-mono text-xs">/10</span>
                                </div>
                              </div>
                            </div>
                            {showHelpMap[lbl.key] && (
                              <motion.div
                                initial={{ opacity: 0, y: -3 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-nova-neon/10 border border-nova-neon/20 text-gray-300 rounded p-2 text-[10.5px] leading-normal font-sans"
                              >
                                {NOVA_HELP_METADATA[lbl.key]}
                              </motion.div>
                            )}
                            <input
                              type="range"
                              min="0"
                              max="10"
                              step="any"
                              value={val}
                              onChange={(e) => {
                                const newVal = parseFloat(e.target.value);
                                updateFormDataAsOperator(prev => ({
                                  ...prev,
                                  radarDelta: { ...prev.radarDelta, [lbl.key]: newVal }
                                }));
                              }}
                              className={`w-full h-1.5 bg-nova-border/65 rounded-lg appearance-none cursor-pointer ${trackColor}`}
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* 5 Indicators Sliders */}
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block border-l-2 border-nova-purple pl-2 mb-1.5 font-bold">
                        INDICADORES DE FLUXO DE CAMPO
                      </span>
                      {[
                        { key: "ruidos" as const, label: "Ruídos" },
                        { key: "inconsistencias" as const, label: "Inconsistências" },
                        { key: "custosOcultos" as const, label: "Custos Ocultos" },
                        { key: "fragilidades" as const, label: "Fragilidades" },
                        { key: "saturacao" as const, label: "Ponto de Saturação" }
                      ].map((ind) => {
                        const val = formData.identificadores[ind.key];
                        let statusColor = "text-nova-purple bg-nova-purple/10 border-nova-purple/20";
                        let statusText = "Suave";
                        let trackColor = "accent-nova-purple";
                        if (val >= 8) {
                          statusColor = "text-red-400 bg-red-500/10 border-red-500/20 font-bold animate-pulse";
                          statusText = "Crítico";
                          trackColor = "accent-red-500";
                        } else if (val >= 5) {
                          statusColor = "text-yellow-400 bg-yellow-500/10 border-yellow-500/20 font-medium";
                          statusText = "Ruído";
                          trackColor = "accent-yellow-500";
                        }
                        return (
                          <div key={ind.key} className="space-y-1.5 p-2.5 bg-black/30 border border-nova-border/50 hover:border-nova-purple/40 rounded-lg transition-all">
                            <div className="flex justify-between items-center text-xs font-mono">
                              <span className="flex items-center gap-1.5">
                                <span className="text-gray-300 font-medium">{ind.label}</span>
                                <button
                                  type="button"
                                  onClick={() => toggleHelp(ind.key)}
                                  className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all ${
                                    showHelpMap[ind.key] 
                                      ? "bg-nova-purple text-white border-nova-purple font-extrabold" 
                                      : "bg-black/45 border-nova-border text-gray-400 hover:text-nova-purple hover:border-nova-purple"
                                  }`}
                                  title="Entender indicador"
                                >
                                  ?
                                </button>
                              </span>
                              <div className="flex items-center gap-2">
                                <span className={`text-[9px] px-1.5 py-0.2 rounded border uppercase font-mono ${statusColor}`}>
                                  {statusText}
                                </span>
                                <div className="flex items-center gap-0.5">
                                  <input
                                    type="number"
                                    step="any"
                                    min="0"
                                    max="10"
                                    value={val}
                                    onChange={(e) => {
                                      const newVal = parseFloat(e.target.value);
                                      if (!isNaN(newVal)) {
                                        updateFormDataAsOperator(prev => ({
                                          ...prev,
                                          identificadores: { ...prev.identificadores, [ind.key]: Math.min(10, Math.max(0, newVal)) }
                                        }));
                                      }
                                    }}
                                    className="w-10 text-center font-bold font-mono text-xs text-white bg-black/40 border border-nova-border rounded focus:border-nova-purple outline-none p-0.5"
                                  />
                                  <span className="text-gray-500 font-mono text-xs">/10</span>
                                </div>
                              </div>
                            </div>
                            {showHelpMap[ind.key] && (
                              <motion.div
                                initial={{ opacity: 0, y: -3 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-nova-purple/10 border border-nova-purple/20 text-gray-300 rounded p-2 text-[10.5px] leading-normal font-sans"
                              >
                                {NOVA_HELP_METADATA[ind.key]}
                              </motion.div>
                            )}
                            <input
                              type="range"
                              min="0"
                              max="10"
                              step="any"
                              value={val}
                              onChange={(e) => {
                                const newVal = parseFloat(e.target.value);
                                updateFormDataAsOperator(prev => ({
                                  ...prev,
                                  identificadores: { ...prev.identificadores, [ind.key]: newVal }
                                }));
                              }}
                              className={`w-full h-1.5 bg-nova-border/65 rounded-lg appearance-none cursor-pointer ${trackColor}`}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <ModuladorChassi step={0} simHabilidade={simHabilidade} simAmortecedores={simAmortecedores} isPreset={isPresetOrDefault} originLabel={dataOrigin.label} />
                </div>
              )}

              {/* STEP 2: SALA CIRCULAR AUDITING */}
              {activeStep === 1 && (
                <div id="step-sala-inputs" className="space-y-5">
                  <div className="bg-nova-cyan/10 border-l-2 border-nova-cyan p-2.5 rounded text-xs text-gray-300 leading-relaxed font-sans mb-1 flex items-start gap-2">
                    <span className="text-nova-cyan font-bold">💡 DICA:</span>
                    <span>
                      Imagine processar esse impasse sob isolamento total. Ele realmente merece seu precioso tempo? Ajuste o Fator de Lucidez e selecione acima o que for verdadeiro.
                      {patiMode === "minha_situacao" && (
                        <span className="block mt-1 text-nova-cyan font-mono text-[10.5px]">
                          Posição inicial neutra: 5/10 e caixas desmarcadas — ponto de partida, não é leitura sua.
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="border-b border-nova-border/50 pb-2.5 mb-2 flex items-start gap-2.5">
                    <StructureSeal structureId="sala_circular" size="sm" className="mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-nova-cyan uppercase tracking-wide font-bold">
                        2. Sala Circular — Vale o processamento?
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        Avaliação e regulação causal em 5 colunas (Centro, Malha, Fosso, Câmara de Compressão e Porta Externa): audite o retorno e a viabilidade de continuar processando este campo:
                      </p>
                    </div>
                  </div>

                  {/* Worth score Slider */}
                  <div className="space-y-2 bg-black/40 p-3 rounded border border-nova-border">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-gray-300 font-bold flex items-center gap-1.5">
                        <span>Fator de Lucidez: Vale o processamento cognitivo desse impasse?</span>
                        <button
                          type="button"
                          onClick={() => toggleHelp("valeProcessamento")}
                          className={`text-[10px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all ${
                            showHelpMap["valeProcessamento"] 
                              ? "bg-nova-cyan text-black border-nova-cyan font-extrabold shadow-[0_0_8px_rgba(34,211,238,0.5)] scale-105" 
                              : "bg-black/40 border-nova-border text-gray-400 hover:text-nova-cyan hover:border-nova-cyan"
                          }`}
                          title="Entender Fator de Lucidez"
                        >
                          ?
                        </button>
                      </span>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          step="any"
                          min="0"
                          max="10"
                          value={formData.salaCircular.valeProcessamento}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            if (!isNaN(val)) {
                              updateFormDataAsOperator(prev => ({
                                ...prev,
                                salaCircular: { ...prev.salaCircular, valeProcessamento: Math.min(10, Math.max(0, val)) }
                              }));
                            }
                          }}
                          className="w-10 text-center font-bold font-mono text-xs text-nova-cyan bg-black/40 border border-nova-border rounded focus:border-nova-cyan outline-none p-0.5"
                        />
                        <span className="text-gray-500 font-mono text-xs">/10</span>
                      </div>
                    </div>
                    {showHelpMap["valeProcessamento"] && (
                      <motion.div
                        initial={{ opacity: 0, y: -3 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-nova-cyan/10 border border-nova-cyan/20 text-gray-300 rounded p-2 text-[10.5px] leading-normal font-sans"
                      >
                        {NOVA_HELP_METADATA.valeProcessamento}
                      </motion.div>
                    )}
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="any"
                      value={formData.salaCircular.valeProcessamento}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        updateFormDataAsOperator(prev => ({
                          ...prev,
                          salaCircular: { ...prev.salaCircular, valeProcessamento: val }
                        }));
                      }}
                      className="w-full h-2 bg-nova-border rounded-lg appearance-none cursor-pointer accent-nova-cyan"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-gray-500">
                      <span>0 - Absolutamente Dispensável / Ruído puro</span>
                      <span>10 - Vital / Relevância Estrutural Total</span>
                    </div>
                  </div>

                  {/* Checkboxes parameters */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                    {[
                      { key: "coerenciaEstrutural" as const, title: "Coerência Estrutural Ativa", d: "O problema possui bases reais e compreensíveis, não é mera projeção de ansiedade." },
                      { key: "custoEnergetico" as const, title: "Custo Energético Razoável", d: "A energia necessária para mitigar o problema está disponível na cúpula atual." },
                      { key: "recorrencia" as const, title: "Recorrência Histórica Identificada", d: "Este atrito já se manifestou de forma similar em ciclos operados anteriormente." },
                      { key: "valorProcessamento" as const, title: "Valor de Processamento Relevante", d: "Resolver este impasse destrava fluxos significativos de receita ou vitalidade." }
                    ].map((item) => (
                      <div
                        key={item.key}
                        onClick={() => {
                          updateFormDataAsOperator(prev => ({
                            ...prev,
                            salaCircular: {
                              ...prev.salaCircular,
                              [item.key]: !prev.salaCircular[item.key]
                            }
                          }));
                        }}
                        className={`p-3 rounded border cursor-pointer select-none transition-all flex items-start gap-3 ${
                          formData.salaCircular[item.key]
                            ? "bg-nova-cyan/10 border-nova-cyan"
                            : "bg-black/30 border-nova-border hover:border-gray-700"
                        }`}
                      >
                        <div className="mt-0.5">
                          {formData.salaCircular[item.key] ? (
                            <CheckCircle2 className="w-4 h-4 text-nova-cyan" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-gray-600"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className={`text-xs font-mono font-bold ${formData.salaCircular[item.key] ? "text-nova-cyan" : "text-gray-300"}`}>
                              {item.title}
                            </p>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleHelp(item.key);
                              }}
                              className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all shrink-0 ${
                                showHelpMap[item.key] 
                                  ? "bg-nova-cyan text-black border-nova-cyan font-extrabold shadow-[0_0_8px_rgba(34,211,238,0.5)]" 
                                  : "bg-black/45 border-nova-border text-gray-400 hover:text-nova-cyan hover:border-nova-cyan"
                              }`}
                              title="Mais explicações"
                            >
                              ?
                            </button>
                          </div>
                          <p className="text-[10px] text-gray-500 mt-0.5 leading-snug">
                            {item.d}
                          </p>
                          {showHelpMap[item.key] && (
                            <motion.div
                              initial={{ opacity: 0, y: -3 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-nova-cyan/10 border border-nova-cyan/20 text-gray-300 rounded p-1.5 text-[10px] leading-normal font-sans mt-2"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {NOVA_HELP_METADATA[item.key]}
                            </motion.div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <ModuladorChassi step={1} simHabilidade={simHabilidade} simAmortecedores={simAmortecedores} isPreset={isPresetOrDefault} originLabel={dataOrigin.label} />
                </div>
              )}

              {/* STEP 3: CÂMARA DE COMPRESSÃO */}
              {activeStep === 2 && (
                <div id="step-compression-inputs" className="space-y-4">
                  <div className="bg-nova-neon/10 border-l-2 border-nova-neon p-2.5 rounded text-xs text-gray-300 leading-relaxed font-sans mb-1 flex items-start gap-2">
                    <span className="text-nova-neon font-bold">💡 DICA:</span>
                    <span>Remova o vitimismo ou drama. Escreva em pouquíssimas palavras qual é o núcleo objetivo que está travado (ex: "Sobrecarga de tarefas manuais bloqueando foco em projetos de escala").</span>
                  </div>
                  <div className="border-b border-nova-border/50 pb-2.5 flex items-start gap-2.5">
                    <StructureSeal structureId="camara_compressao" size="sm" className="mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-teal-300 uppercase tracking-wide font-bold">
                        3. Câmara de Compressão — Redução estrutural
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        “Qual é a menor estrutura que explica a maior parte do campo?” Sequência: Complexidade → Estrutura → Axioma → Regra Operacional.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono text-gray-300 flex items-center gap-1.5">
                        <span>Escreva abaixo (Limite ideal de 160 caracteres):</span>
                        <button
                          type="button"
                          onClick={() => toggleHelp("camaraCompressao")}
                          className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer shrink-0 ${
                            showHelpMap["camaraCompressao"] 
                              ? "bg-nova-neon text-black border-nova-neon font-extrabold shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
                              : "bg-black/45 border-nova-border text-slate-400 hover:text-nova-neon hover:border-nova-neon"
                          }`}
                          title="Mais explicações"
                        >
                          ?
                        </button>
                      </label>
                    </div>
                    {showHelpMap["camaraCompressao"] && (
                      <motion.div
                        initial={{ opacity: 0, y: -3 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-nova-neon/15 border border-nova-neon/25 text-gray-300 rounded p-2.5 text-[10.5px] leading-normal font-sans"
                      >
                        {NOVA_HELP_METADATA.camaraCompressao}
                      </motion.div>
                    )}
                    <textarea
                      value={formData.compressao}
                      maxLength={240}
                      onChange={(e) => {
                        updateFormDataAsOperator(prev => ({ ...prev, compressao: e.target.value }));
                      }}
                      className="w-full bg-black/50 border border-nova-border rounded p-3 text-xs text-gray-200 focus:outline-none focus:border-nova-neon resize-none font-mono min-h-[110px]"
                      placeholder="Descreva sua situação em poucas frases..."
                    />
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-gray-500">Massa de caracteres: {formData.compressao.length}/240</span>
                      <span className={`px-2 py-0.5 rounded ${
                        formData.compressao.length < 100 
                          ? "bg-nova-neon/15 text-nova-neon" 
                          : formData.compressao.length < 180 
                            ? "bg-yellow-400/10 text-yellow-500" 
                            : "bg-red-500/10 text-red-400"
                      }`}>
                        TAXA DE COMPRESSÃO: {Math.max(10, Math.round((1 - formData.compressao.length / 240) * 100))}%
                      </span>
                    </div>
                  </div>

                  {/* Operational directive of compression */}
                  <div className="bg-nova-surface-light/40 border border-nova-border p-3 rounded flex gap-3 text-[11px] text-gray-400 leading-relaxed font-mono">
                    <span className="text-nova-neon text-lg select-none">λ</span>
                    <p>
                      <strong className="text-gray-300">Axioma N.O.V.A:</strong> A habilidade de converter problemas caóticos em pequenas regras lógicas operáveis determina seu sucesso em manter-se estável sob extrema turbulência.
                    </p>
                  </div>
                  <ModuladorChassi step={2} simHabilidade={simHabilidade} simAmortecedores={simAmortecedores} isPreset={isPresetOrDefault} originLabel={dataOrigin.label} />
                </div>
              )}
              {activeStep === 3 && (
                <div id="step-malha-inputs" className="space-y-5 text-left">
                  
                  {/* Cabeçalho da Malha */}
                  <div className="bg-nova-purple/10 border-l-2 border-nova-purple p-3 rounded text-xs text-gray-300 leading-relaxed font-sans mb-1 space-y-1.5">
                    <div className="flex items-start gap-2.5">
                      <StructureSeal structureId="malha_12_pontos" size="sm" className="mt-0.5" />
                      <div className="min-w-0 space-y-0.5">
                        <p className="font-mono text-xs font-bold text-violet-300 flex items-center gap-1.5 uppercase">
                          <span>4. Malha dos 12 Pontos — O que sustenta isso?</span>
                        </p>
                        <p className="font-display font-semibold text-white text-xs">
                          Topologia de sustentação e transformação (6 fixadores + 6 pontes)
                        </p>
                      </div>
                    </div>
                    <div className="bg-black/50 p-2 my-2 border border-nova-purple/30 rounded text-center">
                      <p className="text-[10px] font-mono text-gray-400">Equação de Referência:</p>
                      <p className="text-sm font-mono font-bold text-nova-neon tracking-wide my-1">
                        R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ'
                      </p>
                    </div>
                    <p className="text-[11px] text-gray-400 font-sans leading-normal">
                      Estes 12 pontos compõem a topologia funcional da Malha (6 Fixadores de continuidade + 6 Pontes de transmutação — não são etapas psicológicas nem fases cronológicas). Conforme a Seção 9.2 da Matriz ({MATRIX_SOURCE_VERSION.sha256Prefix}), <strong>λ inicial</strong> e <strong>λ′</strong> referem-se à mesma grandeza λ/λ′ em posições distintas da configuração.
                    </p>
                    <details className="mt-2 rounded bg-black/40 border border-white/10 p-2 text-[10.5px]">
                      <summary className="cursor-pointer font-mono text-violet-200 hover:text-white select-none">
                        12 Selos oficiais & referência canônica · Matriz {MATRIX_SOURCE_VERSION.sha256Prefix} ({MATRIX_SOURCE_VERSION.totalPages}p · p. 17)
                      </summary>
                      <div className="mt-2 space-y-3 pt-2 border-t border-white/10 text-slate-300">
                        <div className="rounded overflow-hidden border border-nova-purple/30 bg-[#040d21]">
                          <a
                            href={MATRIX_SOURCE_VERSION.sealFamilyImageRef}
                            target="_blank"
                            rel="noreferrer"
                            className="block group"
                            title="Abrir grade oficial consolidada dos 12 Selos da Malha (2048×1536 PNG)"
                          >
                            <img
                              src={MATRIX_SOURCE_VERSION.sealFamilyImageRef}
                              alt="Família oficial consolidada dos 12 Selos da Malha dos 12 Pontos (Fixadores 1–6 e Pontes 7–12)"
                              className="w-full h-auto block object-contain group-hover:opacity-95 transition-opacity"
                              loading="lazy"
                            />
                          </a>
                          <div className="px-2 py-1 text-[9.5px] font-mono text-slate-400 flex flex-wrap items-center justify-between gap-1 border-t border-white/10">
                            <span>Grade oficial 4×3 · Matriz {MATRIX_SOURCE_VERSION.sha256Prefix} (p. 17)</span>
                            <a
                              href={MATRIX_SOURCE_VERSION.pdfPath}
                              target="_blank"
                              rel="noreferrer"
                              className="text-nova-cyan hover:underline"
                            >
                              Abrir PDF Matriz ({MATRIX_SOURCE_VERSION.totalPages}p)
                            </a>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div className="space-y-1.5">
                            <span className="font-mono text-[10px] font-bold uppercase text-nova-purple block">Fixadores — Continuidade (1–6)</span>
                            <ul className="space-y-1.5 text-[10px] leading-snug">
                              {MESH12_FIXADORES.map((p) => (
                                <li key={p.id} className="flex items-start gap-2 rounded bg-white/[0.03] border border-white/10 p-1.5">
                                  <img
                                    src={p.sealVisualRef}
                                    alt={`Selo oficial ${p.order} ${p.notation}`}
                                    className="w-12 h-12 rounded shrink-0 object-cover border border-amber-400/25 bg-[#040d21]"
                                    loading="lazy"
                                  />
                                  <div className="min-w-0">
                                    <div className="font-mono font-bold text-white">{p.order}. {p.notation} <span className="text-[9px] text-slate-400 font-normal">({p.code})</span></div>
                                    <div className="text-slate-300">{p.description}</div>
                                    {p.sealImageLegend && (
                                      <div className="text-[9px] text-slate-400 italic mt-0.5">Legenda no selo: “{p.sealImageLegend}”</div>
                                    )}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="space-y-1.5">
                            <span className="font-mono text-[10px] font-bold uppercase text-nova-neon block">Pontes — Transmutação (7–12)</span>
                            <ul className="space-y-1.5 text-[10px] leading-snug">
                              {MESH12_PONTES.map((p) => (
                                <li key={p.id} className="flex items-start gap-2 rounded bg-white/[0.03] border border-white/10 p-1.5">
                                  <img
                                    src={p.sealVisualRef}
                                    alt={`Selo oficial ${p.order} ${p.notation}`}
                                    className="w-12 h-12 rounded shrink-0 object-cover border border-amber-400/25 bg-[#040d21]"
                                    loading="lazy"
                                  />
                                  <div className="min-w-0">
                                    <div className="font-mono font-bold text-white">{p.order}. {p.notation} <span className="text-[9px] text-slate-400 font-normal">({p.code})</span></div>
                                    <div className="text-slate-300">{p.description}</div>
                                    {p.sealImageLegend && (
                                      <div className="text-[9px] text-amber-200/85 italic mt-0.5">Legenda no selo: “{p.sealImageLegend}”</div>
                                    )}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <p className="text-[9.5px] text-slate-400 font-mono leading-snug border-t border-white/10 pt-1.5">
                          Nota de fidelidade: as definições acima preservam o texto canônico da Seção 10.5 (pp. 17–19 da Matriz {MATRIX_SOURCE_VERSION.sha256Prefix}).
                        </p>
                      </div>
                    </details>
                  </div>

                  {/* Explicação da Calibragem Individual (SOPHIRA POINT CALIBRATION) */}
                  <div className="bg-nova-purple/5 border border-nova-purple/20 p-3 rounded-lg flex flex-col gap-2 font-sans mb-3 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-nova-cyan flex items-center gap-1.5 uppercase">
                        <Sparkles className="w-3.5 h-3.5 text-nova-cyan animate-pulse" />
                        Calibragem Individual de Nós Ativada
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleHelp("calibracaoIndividualSophira")}
                        className={`text-[10px] px-2 py-0.5 rounded border transition-all flex items-center gap-1 ${
                          showHelpMap["calibracaoIndividualSophira"]
                            ? "bg-nova-cyan text-black border-nova-cyan font-bold"
                            : "bg-black/40 border-nova-border text-gray-400 hover:text-nova-cyan hover:border-nova-cyan"
                        }`}
                      >
                        <span>Explicar Mecânica</span>
                        <span className="font-mono">?</span>
                      </button>
                    </div>
                    {showHelpMap["calibracaoIndividualSophira"] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-[11px] text-gray-300 leading-relaxed space-y-1.5 border-t border-nova-purple/10 pt-2"
                      >
                        <p>{NOVA_HELP_METADATA.calibracaoIndividualSophira}</p>
                        <p className="text-[10px] text-gray-400">
                          <strong>Mecânica:</strong> Cada um dos 12 pontos abaixo agora possui uma área de texto expandida (textarea). Escreva sua resposta específica para o nó correspondente e clique em <span className="text-nova-cyan font-mono">Gerar análise Sophira Integrada</span>. A IA de calibragem processará isoladamente sua resposta, devolvendo um diagnóstico instantâneo e uma sugestão de refino operacional prático, permitindo um alinhamento cirúrgico de campo.
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* I. Fixadores */}
                  <div className="space-y-3.5">
                    <div className="border-b border-nova-purple/30 pb-1.5">
                      <h4 className="text-xs font-mono font-bold text-nova-purple uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-nova-purple animate-pulse" />
                        I. Fixadores (6) — Ancoragem e Estabilização da Trajetória
                      </h4>
                      <p className="text-[10.5px] text-gray-400 mt-0.5">
                        Responsáveis por sustentar a inércia e evitar a dissipação do sistema sob carga:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-1">
                      {FIXADORES_METADATA.map((field) => {
                        const val = formData.malha[field.key as keyof typeof formData.malha] || "";
                        const analysisInfo = pointAnalyses[field.key] || { analysis: "", calibrationSuggestion: "" };
                        return (
                          <div key={field.key} className="space-y-1.5 p-3 rounded-lg bg-black/30 border border-nova-border/40 hover:border-nova-purple/40 transition-all flex flex-col justify-between">
                            <div className="space-y-1.5">
                              <label className="text-[11px] text-gray-300 font-sans flex justify-between items-center bg-black/25 px-1.5 py-1 rounded border border-nova-border/30">
                                <span className="flex items-center gap-1.5">
                                  <strong className="font-mono text-nova-purple/90">{field.labelStrong}:</strong>
                                  <span className="text-[9.5px] text-gray-400 uppercase tracking-wider">{field.labelSub}</span>
                                  <button
                                    type="button"
                                    onClick={() => toggleHelp(field.helpKey)}
                                    className={`text-[9.5px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all ${
                                      showHelpMap[field.helpKey] 
                                        ? "bg-nova-purple text-white border-nova-purple font-extrabold shadow-[0_0_6px_rgba(168,85,247,0.4)]" 
                                        : "bg-black/45 border-nova-border text-gray-400 hover:text-nova-purple hover:border-nova-purple"
                                    }`}
                                    title="O que preencher?"
                                  >
                                    ?
                                  </button>
                                </span>
                                <span className="font-mono text-[9px] text-gray-500">{field.nodeNum}</span>
                              </label>
                              
                              {showHelpMap[field.helpKey] && (
                                <motion.div
                                  initial={{ opacity: 0, y: -2 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="bg-nova-purple/10 border border-nova-purple/20 text-gray-300 rounded p-1.5 text-[10px] leading-normal font-sans"
                                >
                                  {NOVA_HELP_METADATA[field.helpKey as keyof typeof NOVA_HELP_METADATA]}
                                </motion.div>
                              )}

                              <textarea
                                value={typeof val === "string" ? val : ""}
                                onChange={(e) => updateFormDataAsOperator(prev => ({
                                  ...prev,
                                  malha: { ...prev.malha, [field.key]: e.target.value }
                                }))}
                                className="w-full h-16 bg-black/60 border border-nova-border rounded p-2 text-[11px] font-sans text-gray-200 focus:outline-none focus:border-nova-purple transition-all resize-none"
                                placeholder={field.placeholder}
                              />
                            </div>

                            {/* Sophira individual calibration section */}
                            <div className="mt-2 space-y-2">
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={analysisInfo.loading}
                                  onClick={() => handleAnalyzePoint(field.key, `${field.labelStrong} (${field.labelSub})`, val as string)}
                                  className={`flex-1 py-1 px-2 rounded font-mono text-[9.5px] border transition-all flex items-center justify-center gap-1.5 ${
                                    analysisInfo.loading
                                      ? "bg-nova-purple/10 text-gray-300 border-nova-purple/20 cursor-not-allowed"
                                      : "bg-nova-purple/15 text-purple-300 hover:bg-nova-purple/25 border-nova-purple/30 active:scale-95 cursor-pointer"
                                  }`}
                                >
                                  {analysisInfo.loading ? (
                                    <>
                                      <Loader2 className="w-3 h-3 animate-spin text-nova-purple" />
                                      <span>Processando na Sophira Integrada...</span>
                                    </>
                                  ) : (
                                    <>
                                      <Sparkles className="w-3 h-3 text-nova-purple" />
                                      <span>Gerar análise Sophira Integrada</span>
                                    </>
                                  )}
                                </button>
                                {analysisInfo.loading && (
                                  <button
                                    type="button"
                                    onClick={() => cancelAnalyzePoint(field.key)}
                                    className="py-1 px-2 rounded font-mono text-[9px] bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 text-rose-200 cursor-pointer shrink-0"
                                  >
                                    Cancelar
                                  </button>
                                )}
                              </div>

                              {/* Analysis Result container */}
                              {(analysisInfo.analysis || analysisInfo.calibrationSuggestion || analysisInfo.error) && (
                                <motion.div
                                  initial={{ opacity: 0, y: 2 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="bg-black/50 border-l-2 border-nova-purple rounded p-2 text-[10px] space-y-1.5"
                                >
                                  {analysisInfo.degradedMode && !analysisInfo.error && (
                                    <div className="bg-amber-950/40 border border-amber-400/35 rounded px-2 py-1 text-[9px] font-mono text-amber-200 flex items-center justify-between gap-2">
                                      <span>Modo Local / Degradado{analysisInfo.degradedReason ? `: ${analysisInfo.degradedReason}` : ""}</span>
                                      <button
                                        type="button"
                                        disabled={analysisInfo.loading}
                                        onClick={() => handleAnalyzePoint(field.key, `${field.labelStrong} (${field.labelSub})`, val as string)}
                                        className="underline text-amber-100 hover:text-white cursor-pointer shrink-0"
                                      >
                                        Tentar novamente
                                      </button>
                                    </div>
                                  )}
                                  {analysisInfo.error ? (
                                    <div className="space-y-1">
                                      <p className="text-red-400 font-sans">{analysisInfo.error}</p>
                                      <button
                                        type="button"
                                        disabled={analysisInfo.loading}
                                        onClick={() => handleAnalyzePoint(field.key, `${field.labelStrong} (${field.labelSub})`, val as string)}
                                        className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-200 hover:text-white cursor-pointer"
                                      >
                                        Tentar novamente
                                      </button>
                                    </div>
                                  ) : (
                                    <>
                                      {analysisInfo.analysis && (
                                        <div className="text-gray-300 font-sans leading-relaxed text-left">
                                          <strong className="text-nova-purple uppercase tracking-wider text-[8.5px] block font-mono">Diagnóstico Sophira Integrada:</strong>
                                          <p>{analysisInfo.analysis}</p>
                                        </div>
                                      )}
                                      {analysisInfo.calibrationSuggestion && (
                                        <div className="text-emerald-300 font-sans bg-emerald-950/25 border border-emerald-900/30 rounded p-1.5 leading-relaxed text-left">
                                          <strong className="text-emerald-400 uppercase tracking-wider text-[8.5px] block font-mono">Calibragem Sugerida:</strong>
                                          <p>{analysisInfo.calibrationSuggestion}</p>
                                        </div>
                                      )}
                                      <div className="flex justify-end">
                                        <button
                                          type="button"
                                          onClick={() => setPointAnalyses(prev => {
                                            const copy = { ...prev };
                                            delete copy[field.key];
                                            return copy;
                                          })}
                                          className="text-[8px] font-mono text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                                        >
                                          Limpar Análise
                                        </button>
                                      </div>
                                    </>
                                  )}
                                </motion.div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* II. Pontes */}
                  <div className="space-y-3.5 pt-2">
                    <div className="border-b border-nova-neon/30 pb-1.5">
                      <h4 className="text-xs font-mono font-bold text-nova-neon uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-nova-neon animate-pulse" />
                        II. Pontes (6) — Transmutação e Aprendizado
                      </h4>
                      <p className="text-[10.5px] text-gray-400 mt-0.5">
                        Canais que permitem a variação e a evolução do regime de processamento:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-1">
                      {PONTES_METADATA.map((field) => {
                        const val = formData.malha[field.key as keyof typeof formData.malha] || "";
                        const analysisInfo = pointAnalyses[field.key] || { analysis: "", calibrationSuggestion: "" };
                        return (
                          <div key={field.key} className="space-y-1.5 p-3 rounded-lg bg-black/30 border border-nova-border/40 hover:border-nova-neon/40 transition-all flex flex-col justify-between">
                            <div className="space-y-1.5">
                              <label className="text-[11px] text-gray-300 font-sans flex justify-between items-center bg-black/25 px-1.5 py-1 rounded border border-nova-border/30">
                                <span className="flex items-center gap-1.5">
                                  <strong className="font-mono text-nova-neon/90">{field.labelStrong}:</strong>
                                  <span className="text-[9.5px] text-gray-400 uppercase tracking-wider">{field.labelSub}</span>
                                  <button
                                    type="button"
                                    onClick={() => toggleHelp(field.helpKey)}
                                    className={`text-[9.5px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all ${
                                      showHelpMap[field.helpKey] 
                                        ? "bg-nova-neon text-black border-nova-neon font-extrabold shadow-[0_0_6px_rgba(16,185,129,0.4)]" 
                                        : "bg-black/45 border-nova-border text-gray-400 hover:text-nova-neon hover:border-nova-neon"
                                    }`}
                                    title="O que preencher?"
                                  >
                                    ?
                                  </button>
                                </span>
                                <span className="font-mono text-[9px] text-gray-500">{field.nodeNum}</span>
                              </label>
                              
                              {showHelpMap[field.helpKey] && (
                                <motion.div
                                  initial={{ opacity: 0, y: -2 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="bg-nova-neon/10 border border-nova-neon/20 text-gray-300 rounded p-1.5 text-[10px] leading-normal font-sans"
                                >
                                  {NOVA_HELP_METADATA[field.helpKey as keyof typeof NOVA_HELP_METADATA]}
                                </motion.div>
                              )}

                              <textarea
                                value={typeof val === "string" ? val : ""}
                                onChange={(e) => updateFormDataAsOperator(prev => ({
                                  ...prev,
                                  malha: { ...prev.malha, [field.key]: e.target.value }
                                }))}
                                className="w-full h-16 bg-black/60 border border-nova-border rounded p-2 text-[11px] font-sans text-gray-200 focus:outline-none focus:border-nova-neon transition-all resize-none"
                                placeholder={field.placeholder}
                              />
                            </div>

                            {/* Sophira individual calibration section */}
                            <div className="mt-2 space-y-2">
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={analysisInfo.loading}
                                  onClick={() => handleAnalyzePoint(field.key, `${field.labelStrong} (${field.labelSub})`, val as string)}
                                  className={`flex-1 py-1 px-2 rounded font-mono text-[9.5px] border transition-all flex items-center justify-center gap-1.5 ${
                                    analysisInfo.loading
                                      ? "bg-nova-neon/10 text-gray-300 border-nova-neon/20 cursor-not-allowed"
                                      : "bg-nova-neon/15 text-nova-neon hover:bg-nova-neon/25 border-nova-neon/30 active:scale-95 cursor-pointer"
                                  }`}
                                >
                                  {analysisInfo.loading ? (
                                    <>
                                      <Loader2 className="w-3 h-3 animate-spin text-nova-neon" />
                                      <span>Processando na Sophira Integrada...</span>
                                    </>
                                  ) : (
                                    <>
                                      <Sparkles className="w-3 h-3 text-nova-neon" />
                                      <span>Gerar análise Sophira Integrada</span>
                                    </>
                                  )}
                                </button>
                                {analysisInfo.loading && (
                                  <button
                                    type="button"
                                    onClick={() => cancelAnalyzePoint(field.key)}
                                    className="py-1 px-2 rounded font-mono text-[9px] bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 text-rose-200 cursor-pointer shrink-0"
                                  >
                                    Cancelar
                                  </button>
                                )}
                              </div>

                              {/* Analysis Result container */}
                              {(analysisInfo.analysis || analysisInfo.calibrationSuggestion || analysisInfo.error) && (
                                <motion.div
                                  initial={{ opacity: 0, y: 2 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="bg-black/50 border-l-2 border-nova-neon rounded p-2 text-[10px] space-y-1.5"
                                >
                                  {analysisInfo.degradedMode && !analysisInfo.error && (
                                    <div className="bg-amber-950/40 border border-amber-400/35 rounded px-2 py-1 text-[9px] font-mono text-amber-200 flex items-center justify-between gap-2">
                                      <span>Modo Local / Degradado{analysisInfo.degradedReason ? `: ${analysisInfo.degradedReason}` : ""}</span>
                                      <button
                                        type="button"
                                        disabled={analysisInfo.loading}
                                        onClick={() => handleAnalyzePoint(field.key, `${field.labelStrong} (${field.labelSub})`, val as string)}
                                        className="underline text-amber-100 hover:text-white cursor-pointer shrink-0"
                                      >
                                        Tentar novamente
                                      </button>
                                    </div>
                                  )}
                                  {analysisInfo.error ? (
                                    <div className="space-y-1">
                                      <p className="text-red-400 font-sans">{analysisInfo.error}</p>
                                      <button
                                        type="button"
                                        disabled={analysisInfo.loading}
                                        onClick={() => handleAnalyzePoint(field.key, `${field.labelStrong} (${field.labelSub})`, val as string)}
                                        className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-200 hover:text-white cursor-pointer"
                                      >
                                        Tentar novamente
                                      </button>
                                    </div>
                                  ) : (
                                    <>
                                      {analysisInfo.analysis && (
                                        <div className="text-gray-300 font-sans leading-relaxed text-left">
                                          <strong className="text-nova-neon uppercase tracking-wider text-[8.5px] block font-mono">Diagnóstico Sophira Integrada:</strong>
                                          <p>{analysisInfo.analysis}</p>
                                        </div>
                                      )}
                                      {analysisInfo.calibrationSuggestion && (
                                        <div className="text-emerald-300 font-sans bg-emerald-950/25 border border-emerald-900/30 rounded p-1.5 leading-relaxed text-left">
                                          <strong className="text-emerald-400 uppercase tracking-wider text-[8.5px] block font-mono">Calibragem Sugerida:</strong>
                                          <p>{analysisInfo.calibrationSuggestion}</p>
                                        </div>
                                      )}
                                      <div className="flex justify-end">
                                        <button
                                          type="button"
                                          onClick={() => setPointAnalyses(prev => {
                                            const copy = { ...prev };
                                            delete copy[field.key];
                                            return copy;
                                          })}
                                          className="text-[8px] font-mono text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                                        >
                                          Limpar Análise
                                        </button>
                                      </div>
                                    </>
                                  )}
                                </motion.div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Princípio das Habilidades Condicionadas */}
                  <div className="border border-nova-border bg-black/50 p-4 rounded-lg space-y-3 pt-3">
                    <p className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
                      Princípio das Habilidades Condicionadas
                    </p>
                    <p className="text-[11px] text-gray-400 leading-normal font-sans text-left">
                      As habilidades condicionadas são padrões estáveis de navegação entre estes 12 pontos. São práticas treinadas para ativar fixadores e pontes de forma coordenada, visando obter estabilidade ou transformação com precisão e custo biológico (c²) controlado.
                    </p>
                    <textarea
                      value={formData.malha.habilidadesCondicionadas}
                      onChange={(e) => updateFormDataAsOperator(prev => ({
                        ...prev,
                        malha: { ...prev.malha, habilidadesCondicionadas: e.target.value }
                      }))}
                      className="w-full bg-black/60 border border-nova-border rounded p-2.5 text-xs text-gray-200 focus:outline-none focus:border-pink-500 font-mono min-h-[85px] leading-relaxed"
                      placeholder="Mapeie os padrões estáveis de treino para estes nós..."
                    />
                  </div>


                  {/* Calibragem de Equilíbrio Topológico */}
                  <div className="bg-nova-purple/5 border border-nova-purple/20 p-3 rounded text-[11px] text-gray-300 leading-normal font-sans text-left">
                    <p className="font-bold flex items-center gap-1.5 uppercase font-mono text-[10px] text-nova-cyan tracking-wider mb-1">
                      <span>Φ</span> Dinâmica de Equilíbrio Metamodelo:
                    </p>
                    A complementaridade inerente entre fixadores e pontes sustenta a malha. Os fixadores oferecem ancoragem e estabilização de campo, enquanto as pontes gerenciam a transmutação e o fluxo de resposta. O mapeamento sistemático desses nós permite ao operador treinar habilidades condicionadas para calibrar a distribuição da carga informacional e consolidar a Soberania Sustentada (1,038).
                  </div>

                  {/* 12 Point interactive radar-like node preview */}
                  <div className="border border-nova-border bg-black/40 p-2.5 rounded flex items-center justify-between">
                    <div className="text-[10px] font-mono text-gray-500">
                      INDICADOR ESTEROFÔNICO E² ACTIVADO
                    </div>
                    <div className="flex gap-1.5 flex-wrap">
                      {Array.from({ length: 12 }).map((_, i) => {
                        const hasVal = [
                          formData.malha.rPrevio,
                          formData.malha.massaM,
                          formData.malha.rInteracao,
                          formData.malha.rPosQuadrado,
                          formData.malha.rE2,
                          formData.malha.nablaEstabilizado,
                          formData.malha.lambdaInicial,
                          formData.malha.projecaoP,
                          formData.malha.acoplamento,
                          formData.malha.deltaVariacao,
                          formData.malha.elevReflexiva,
                          formData.malha.lambdaLinha
                        ][i]?.trim().length > 0;
                        return (
                          <span
                            key={i}
                            className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] font-mono font-bold transition-all ${
                              hasVal 
                                ? "bg-nova-neon text-black font-extrabold shadow-[0_0_8px_rgba(16,185,129,0.5)] scale-110" 
                                : i < 6 
                                  ? "bg-nova-purple/30 text-nova-purple border border-nova-purple/60" 
                                  : "bg-nova-cyan/20 text-nova-cyan border border-nova-cyan/40"
                            }`}
                          >
                            {i+1}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <ModuladorChassi step={3} simHabilidade={simHabilidade} simAmortecedores={simAmortecedores} isPreset={isPresetOrDefault} originLabel={dataOrigin.label} />
                </div>
              )}

              {/* STEP 5: O FOSSO (DRAINAGE) */}
              {activeStep === 4 && (
                <div id="step-fosso-inputs" className="space-y-4">
                  <div className="bg-emerald-500/10 border-l-2 border-emerald-400 p-2.5 rounded text-xs text-gray-300 leading-relaxed font-sans mb-1 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">💡 DICA:</span>
                    <span>Esta é a sua lista de descarte! Liste o que pode ser removido, cancelado ou suspenso agora sem culpa para liberar espaço reflexivo lúcido.</span>
                  </div>
                  <div className="border-b border-nova-border/50 pb-2.5 flex items-start gap-2.5">
                    <StructureSeal structureId="fosso" size="sm" className="mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-pink-300 uppercase tracking-wide font-bold">
                        5. Fosso — O que pode ser descartado sem perda estrutural?
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        Dissipação controlada de massa não recorrente, redundância, ruído residual e processos sem retorno estrutural:
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">
                          Massa Não Recorrente:
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleHelp("massaNaoRecorrente")}
                          className={`text-[8.5px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer shrink-0 ${
                            showHelpMap["massaNaoRecorrente"] 
                              ? "bg-nova-neon text-black border-nova-neon font-extrabold shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
                              : "bg-black/45 border-nova-border text-gray-400 hover:text-nova-neon hover:border-nova-neon"
                          }`}
                          title="Saber mais"
                        >
                          ?
                        </button>
                      </div>
                      {showHelpMap["massaNaoRecorrente"] && (
                        <motion.div
                          initial={{ opacity: 0, y: -2 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-nova-surface-light/45 border border-nova-border rounded p-2 text-[10px] text-gray-350 leading-relaxed font-sans"
                        >
                          {NOVA_HELP_METADATA.massaNaoRecorrente}
                        </motion.div>
                      )}
                      <textarea
                        value={formData.fosso.massaNaoRecorrente}
                        onChange={(e) => updateFormDataAsOperator(prev => ({
                          ...prev,
                          fosso: { ...prev.fosso, massaNaoRecorrente: e.target.value }
                        }))}
                        className="w-full bg-black/50 border border-nova-border rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-nova-neon focus:ring-0 font-mono h-[75px]"
                        placeholder="Ex: Negociações passadas..."
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">
                          Redundâncias do Processo:
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleHelp("redundancia")}
                          className={`text-[8.5px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer shrink-0 ${
                            showHelpMap["redundancia"] 
                              ? "bg-nova-neon text-black border-nova-neon font-extrabold shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
                              : "bg-black/45 border-nova-border text-gray-400 hover:text-nova-neon hover:border-nova-neon"
                          }`}
                          title="Saber mais"
                        >
                          ?
                        </button>
                      </div>
                      {showHelpMap["redundancia"] && (
                        <motion.div
                          initial={{ opacity: 0, y: -2 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-nova-surface-light/45 border border-nova-border rounded p-2 text-[10px] text-gray-350 leading-relaxed font-sans"
                        >
                          {NOVA_HELP_METADATA.redundancia}
                        </motion.div>
                      )}
                      <textarea
                        value={formData.fosso.redundancia}
                        onChange={(e) => updateFormDataAsOperator(prev => ({
                          ...prev,
                          fosso: { ...prev.fosso, redundancia: e.target.value }
                        }))}
                        className="w-full bg-black/50 border border-nova-border rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-nova-neon focus:ring-0 font-mono h-[75px]"
                        placeholder="Ex: Duplicação Notion/Trello..."
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">
                          Ruído Residual do Campo:
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleHelp("ruidoResidual")}
                          className={`text-[8.5px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer shrink-0 ${
                            showHelpMap["ruidoResidual"] 
                              ? "bg-nova-neon text-black border-nova-neon font-extrabold shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
                              : "bg-black/45 border-nova-border text-gray-400 hover:text-nova-neon hover:border-nova-neon"
                          }`}
                          title="Saber mais"
                        >
                          ?
                        </button>
                      </div>
                      {showHelpMap["ruidoResidual"] && (
                        <motion.div
                          initial={{ opacity: 0, y: -2 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-nova-surface-light/45 border border-nova-border rounded p-2 text-[10px] text-gray-350 leading-relaxed font-sans"
                        >
                          {NOVA_HELP_METADATA.ruidoResidual}
                        </motion.div>
                      )}
                      <textarea
                        value={formData.fosso.ruidoResidual}
                        onChange={(e) => updateFormDataAsOperator(prev => ({
                          ...prev,
                          fosso: { ...prev.fosso, ruidoResidual: e.target.value }
                        }))}
                        className="w-full bg-black/50 border border-nova-border rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-nova-neon focus:ring-0 font-mono h-[75px]"
                        placeholder="Ex: Alertas constantes de grupos..."
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">
                          Análises Inúteis / Sem Retorno:
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleHelp("analiseSemRetorno")}
                          className={`text-[8.5px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer shrink-0 ${
                            showHelpMap["analiseSemRetorno"] 
                              ? "bg-nova-neon text-black border-nova-neon font-extrabold shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
                              : "bg-black/45 border-nova-border text-gray-400 hover:text-nova-neon hover:border-nova-neon"
                          }`}
                          title="Saber mais"
                        >
                          ?
                        </button>
                      </div>
                      {showHelpMap["analiseSemRetorno"] && (
                        <motion.div
                          initial={{ opacity: 0, y: -2 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-nova-surface-light/45 border border-nova-border rounded p-2 text-[10px] text-gray-350 leading-relaxed font-sans"
                        >
                          {NOVA_HELP_METADATA.analiseSemRetorno}
                        </motion.div>
                      )}
                      <textarea
                        value={formData.fosso.analiseSemRetorno}
                        onChange={(e) => updateFormDataAsOperator(prev => ({
                          ...prev,
                          fosso: { ...prev.fosso, analiseSemRetorno: e.target.value }
                        }))}
                        className="w-full bg-black/50 border border-nova-border rounded p-2 text-xs text-gray-300 focus:outline-none focus:border-nova-neon focus:ring-0 font-mono h-[75px]"
                        placeholder="Ex: Cenários fakes futuros de fracasso..."
                      />
                    </div>

                    {/* PAINEL DE SÍNTESE DE SEÇÃO POR SOPHIRA + SDF */}
                    <div className="col-span-1 md:col-span-2 bg-black/40 border border-nova-border/70 p-4 rounded space-y-4 mt-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-nova-border/30 pb-3">
                        <div className="text-left space-y-1">
                          <h5 className="text-[12px] font-mono font-bold text-nova-cyan flex items-center gap-1.5 uppercase tracking-wider">
                            <span>✦</span> Síntese de Sessão (SDF v1.1 · Sophira Integrada)
                          </h5>
                          <p className="text-[10px] text-gray-400 leading-normal max-w-xl">
                            Gere de forma dinâmica uma síntese integradora e um diagnóstico de calibragem para o seu Perfil Operacional Reflexivo de 12 Pontos de Acoplamento.
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={generatingSynthesis}
                            onClick={handleGenerateSynthesis}
                            className={`px-4 py-2 rounded text-xs font-mono font-bold uppercase transition-all tracking-wider cursor-pointer flex items-center gap-2 justify-center ${
                              generatingSynthesis
                                ? "bg-nova-cyan/10 border border-nova-cyan/30 text-gray-300 cursor-not-allowed"
                                : "bg-nova-cyan/20 border border-nova-cyan/60 hover:bg-nova-cyan/35 text-white shadow-[0_0_15px_rgba(34,211,238,0.15)]"
                            }`}
                          >
                            {generatingSynthesis ? (
                              <>
                                <span className="w-3.5 h-3.5 border-2 border-t-transparent border-white rounded-full animate-spin" />
                                Sintonizando Fase ({synthesisElapsedSec}s / 48s)...
                              </>
                            ) : (
                              <>
                                <span>⚡</span> Gerar Síntese da Sessão
                              </>
                            )}
                          </button>
                          {generatingSynthesis && (
                            <button
                              type="button"
                              onClick={cancelGenerateSynthesis}
                              className="px-3 py-2 rounded text-xs font-mono font-bold uppercase bg-rose-950/70 hover:bg-rose-900/80 border border-rose-500/50 text-rose-100 cursor-pointer transition-all"
                            >
                              Cancelar
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Display do Resultado com Animação */}
                      {synthesisResult && (
                        <div className="space-y-4 animate-fade-in text-left">
                          {synthesisResult.degradedMode && (
                            <div className="rounded border border-amber-400/50 bg-amber-950/35 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans text-amber-100">
                              <div>
                                <strong className="font-mono uppercase text-amber-300 block">
                                  Modo Local / Degradado Ativo
                                </strong>
                                <span>
                                  {synthesisResult.degradedReason || "Consulta completa indisponível; resposta gerada sem sincronização remota integral."}
                                </span>
                              </div>
                              <button
                                type="button"
                                disabled={generatingSynthesis}
                                onClick={handleGenerateSynthesis}
                                className="px-2.5 py-1 rounded bg-amber-500/25 hover:bg-amber-500/40 border border-amber-400/50 text-amber-100 font-mono text-[10px] font-bold cursor-pointer shrink-0"
                              >
                                Tentar novamente
                              </button>
                            </div>
                          )}
                          <div className="bg-black/60 border border-nova-border/50 rounded p-4 max-h-[350px] overflow-y-auto scrollbar-thin scrollbar-thumb-nova-border">
                            {renderSynthesisMarkdown(synthesisResult.synthesisMarkdown)}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            <div className="flex items-center gap-2">
                              {synthesisResult.suggestedTravessia && (
                                <button
                                  type="button"
                                  onClick={handleApplySuggestedTravessia}
                                  className={`px-3 py-1.5 rounded text-[10.5px] font-mono font-bold transition-all border ${
                                    applySuccess
                                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                                      : "bg-nova-purple/20 border-nova-purple/50 hover:bg-nova-purple/35 text-nova-cyan"
                                  }`}
                                >
                                  {applySuccess ? "✓ COORDENADAS REUTILIZADAS!" : "⚙ CARREGAR COORDENADAS DA SÍNTESE"}
                                </button>
                              )}
                              {applySuccess && (
                                <span className="text-[9.5px] font-sans text-gray-400 italic">
                                  (Você pode agora rodar uma nova análise com esses parâmetros!)
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                              <button
                                type="button"
                                onClick={handleCopySynthesis}
                                className="px-3 py-1.5 rounded text-[10.5px] font-mono border border-nova-border/60 bg-black/30 hover:bg-slate-900 text-gray-300 transition-all"
                              >
                                {copySuccess ? "Copiado!" : "Copiar Texto"}
                              </button>
                              <button
                                type="button"
                                onClick={handleDownloadSynthesis}
                                className="px-3 py-1.5 rounded text-[10.5px] font-mono font-bold border border-nova-cyan/50 bg-nova-cyan/10 hover:bg-nova-cyan/20 text-white transition-all flex items-center gap-1.5"
                              >
                                <span>⬇</span> Baixar Síntese (.txt)
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <ModuladorChassi step={4} simHabilidade={simHabilidade} simAmortecedores={simAmortecedores} isPreset={isPresetOrDefault} originLabel={dataOrigin.label} />
                </div>
              )}

              {/* STEP 6: TRAVESSIA OPERACIONAL */}
              {activeStep === 5 && (
                <div id="step-travessia-inputs" className="space-y-4">
                  <div className="bg-pink-500/10 border-l-2 border-pink-400 p-2.5 rounded text-xs text-gray-300 leading-relaxed font-sans mb-1 flex items-start gap-2">
                    <span className="text-pink-400 font-bold">💡 DICA:</span>
                    <span>Este módulo de Travessia reúne os dados de todos os outros módulos. Defina suas coordenadas regulatórias para diagnosticar seus regimes operacionais e marchar com soberania.</span>
                  </div>
                  <PerfilOperacionalForm formData={formData} setFormData={updateFormDataAsOperator} />
                  <ModuladorChassi step={5} simHabilidade={simHabilidade} simAmortecedores={simAmortecedores} isPreset={isPresetOrDefault} originLabel={dataOrigin.label} />
                </div>
              )}

            </div>

            {/* Stepper Navigation Buttons */}
            <div className="flex justify-between items-center mt-4 pt-3 border-t border-nova-border/50">
              <button
                type="button"
                disabled={activeStep === 0}
                onClick={() => {
                  if (activeStep === 5) {
                    setActiveStep(4);
                  } else {
                    setActiveStep(prev => prev - 1);
                  }
                }}
                className="px-3.5 py-1.5 rounded text-xs font-mono bg-black hover:bg-slate-900 border border-nova-border text-gray-300 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              >
                {activeStep === 5 ? "← Voltar para Delineamento" : "← Anterior"}
              </button>
              
              <div className="flex gap-2">
                <button
                  type="button"
                  id="reset-console-state"
                  onClick={requestClearMySituation}
                  className="p-1.5 rounded hover:bg-red-500/10 border border-nova-border hover:border-red-500/50 text-gray-500 hover:text-red-400 transition-all cursor-pointer"
                  title="Limpar e começar do zero"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                
                {activeStep < 4 ? (
                  <button
                    type="button"
                    onClick={() => setActiveStep(prev => prev + 1)}
                    className="px-4 py-1.5 rounded text-xs font-mono bg-nova-surface-light border border-nova-border text-white hover:bg-nova-surface-light/80 transition-all font-bold cursor-pointer"
                  >
                    Próximo →
                  </button>
                ) : activeStep === 4 ? (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveStep(5)}
                      className="px-3 py-1.5 rounded text-[10px] font-mono bg-pink-500/20 border border-pink-500/40 text-pink-300 hover:bg-pink-500/30 transition-all font-bold cursor-pointer flex items-center gap-1"
                    >
                      <span>Travessia</span>
                      <Sparkles className="w-3 h-3 text-pink-400 animate-pulse" />
                    </button>
                    <button
                      type="button"
                      onClick={() => runSequenceAnalysis()}
                      className="px-4 py-1.5 rounded text-xs font-mono bg-nova-neon border border-transparent text-black hover:bg-nova-neon/80 hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-all font-bold cursor-pointer glow-btn"
                    >
                      EXECUTAR TRIAGEM
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => runSequenceAnalysis()}
                    className="px-4 py-1.5 rounded text-xs font-mono bg-nova-neon border border-transparent text-black hover:bg-nova-neon/80 hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-all font-bold cursor-pointer glow-btn animate-pulse"
                  >
                    EXECUTAR TRIAGEM (COM TRAVESSIA)
                  </button>
                )}
              </div>
            </div>

          </div>

          {/* SOPHIRA MASTER ACTION BUTTON */}
          <div className="pt-2 flex flex-col gap-2 font-mono">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => runSequenceAnalysis()}
                disabled={isLoading}
                className={`flex-grow py-4 rounded font-display font-bold text-xs uppercase tracking-widest border transition-all duration-300 flex items-center justify-center gap-2 select-none ${
                  isLoading 
                    ? "bg-nova-surface-light border-nova-border text-slate-300 pointer-events-none animate-pulse" 
                    : "bg-black border-nova-border hover:border-nova-neon text-white hover:text-nova-neon shadow-lg glow-btn cursor-pointer font-bold"
                }`}
              >
                <Cpu className={`w-4 h-4 ${isLoading ? "animate-spin text-nova-cyan" : "text-nova-neon"}`} />
                {isLoading ? `Processando na Sophira Integrada (${analysisElapsedSec}s / 48s)...` : "CONECTAR SOPHIRA INTEGRADA (Φ.λ)"}
              </button>

              {isLoading && (
                <button
                  type="button"
                  onClick={cancelSequenceAnalysis}
                  className="px-5 py-4 rounded font-display font-bold text-xs uppercase tracking-widest border border-rose-500/60 bg-rose-950/60 hover:bg-rose-900/70 text-rose-100 transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4 text-rose-300" />
                  <span>Cancelar</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsAnalysisPanelOpen(true)}
                className="px-6 py-4 rounded font-display font-bold text-xs uppercase tracking-widest border border-nova-border bg-[#090d16] hover:border-nova-cyan text-gray-300 hover:text-nova-cyan transition-all flex items-center justify-center gap-2 select-none cursor-pointer hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]"
              >
                <Activity className="w-4 h-4 text-nova-cyan" />
                <span>Ver Indicadores</span>
              </button>
            </div>
            
            <div className="flex items-center justify-between text-[9px] text-slate-500 px-1">
              <span>Instrumento de Calibração & Devolução Estrutural</span>
              <span className="text-emerald-400 font-bold">Autonomia Preservada (λ &gt; 0)</span>
            </div>
          </div>

        </div>

      </div>
      ) : activeTab === "home" ? (
        <motion.div 
          key="home-tab" 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto space-y-6 sm:space-y-7 min-h-[calc(100vh-180px)] px-1 sm:px-4"
        >
          {/* ESTÁGIOS 01 & 02 — COMPREENDER (Hero + Matriz) + EXPLORAR (Por Onde Começar + Gaveta Estrutural) */}
          <EcosystemOverviewPanel
            onNavigateToTab={(tab) => {
              if (tab === "specialized") setSelectedSpecializedContextId("analise_projetos");
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onNavigateToStep={(step) => {
              setActiveTab("modules");
              setActiveStep(step);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenSpecializedContext={(contextId) => {
              setSelectedSpecializedContextId(contextId || "analise_projetos");
              setActiveTab("specialized");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenWikiArticle={(layer, pageId) => {
              setWikiSearch("");
              setShowOnlyFavorites(false);
              setWikiLayer(layer);
              setSelectedWikiPage(pageId || "");
              setActiveTab("wiki");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onExpandAndScroll={handleExpandAndScroll}
            onOpenSophiraChat={() => setIsChatOpen(true)}
            onOpenSophiraDoor={() => setIsSophiraDoorOpen(true)}
            onOpenSophiraConcept={handleThrowConceptToSophira}
            onOpenHelpTopic={setActiveHelpTopic}
            onStartTour={startGuidedTour}
            onOpenVideoModal={() => setIsVideoModalOpen(true)}
            isMatrixExpanded={isMatrixExpanded}
            onToggleMatrixExpanded={() => setIsMatrixExpanded((prev) => !prev)}
            activeExplorePanel={homeExplorePanel}
            onChangeExplorePanel={setHomeExplorePanel}
            highlightedIntentPathId={highlightedIntentPathId}
            onClearHighlightedIntent={() => setHighlightedIntentPathId(null)}
            onPushReturnPoint={pushReturnPoint}
            onOpenTelemetry={() => setIsAnalysisPanelOpen(true)}
            onOpenProdutosServicos={() => setIsProdutosModalOpen(true)}
            onOpenUseWithAi={() => setIsUseWithAiModalOpen(true)}
            isHeroBaseExpanded={isHeroBaseExpanded}
            onToggleHeroBaseExpanded={() => setIsHeroBaseExpanded((prev) => !prev)}
            isExploreMoreExpanded={isExploreMoreExpanded}
            onToggleExploreMoreExpanded={() => setIsExploreMoreExpanded((prev) => !prev)}
          />

          {/* ESTÁGIO 03 — EXPERIMENTAR: BANCADA INTERATIVA UNIFICADA (4 ABAS, RECOLHIDA POR PADRÃO) */}
          <section
            id="home-stage-experimentar"
            className="scroll-mt-24 bg-gradient-to-b from-[#071414] via-[#071011] to-[#06090d] border border-emerald-500/25 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl text-left"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-slate-400">
                  <span className="text-emerald-300 font-bold uppercase tracking-wider">
                    Estágio 03 · Experimentar
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Bancada Interativa (1 ferramenta ativa por vez)</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-300">~3 a 5 min</span>
                </div>
                <h3 className="text-base sm:text-lg font-display font-bold text-white tracking-tight">
                  8 Marchas (M1–M8), Simulador de Chassi (C¹–C⁴), Lente Prometheus &amp; Ações Rápidas
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                  <strong className="text-white">Pergunta:</strong> “Como isso funciona na prática se eu testar?” · <strong className="text-slate-200">Objeto / Regime / Limite:</strong> Ferramenta interativa · Simulação educativa (não é diagnóstico médico, psicológico nem prova empírica). <strong className="text-emerald-300">Próxima etapa:</strong> 04 Aprofundar.
                </p>
              </div>

              <button
                id="stage3-btn-toggle-workbench"
                type="button"
                aria-expanded={isHomeExperimentExpanded}
                aria-controls="home-stage-experimentar-panel"
                onClick={() => setIsHomeExperimentExpanded((prev) => !prev)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-950/65 hover:bg-emerald-950/40 border border-emerald-500/40 hover:border-emerald-400/70 text-emerald-100 hover:text-white text-[11px] font-mono font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span>
                  {isHomeExperimentExpanded ? "Recolher bancada" : "Expandir bancada"}
                </span>
                {isHomeExperimentExpanded ? (
                  <ChevronUp className="w-4 h-4 text-emerald-300 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-emerald-300 shrink-0" />
                )}
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Ferramentas interativas da página inicial"
              className={`flex flex-wrap gap-1 p-1 rounded-xl bg-black/35 border border-white/10 ${
                isHomeExperimentExpanded ? "border-b border-white/10" : ""
              }`}
            >
              {(
                [
                  { id: "marchas", label: "Módulos & 8 Marchas" },
                  { id: "simulator", label: "Simulador C¹–C⁴" },
                  { id: "prometheus", label: "Lente Prometheus" },
                  { id: "quick-actions", label: "Ações Rápidas" },
                ] as const
              ).map((tab) => {
                const isActive = isHomeExperimentExpanded && homeExperimentTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setHomeExperimentTab(tab.id);
                      setIsHomeExperimentExpanded(true);
                    }}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      isActive
                        ? "bg-emerald-500/20 text-emerald-50 border border-emerald-400/55"
                        : "text-slate-300 hover:text-white border border-transparent hover:bg-white/[0.04]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {isHomeExperimentExpanded && (
            <div id="home-stage-experimentar-panel" className="pt-2 border-t border-white/10 space-y-4">
            {homeExperimentTab === "marchas" && (
              <div className="space-y-4">
                <div className="rounded-xl bg-emerald-950/20 border border-emerald-500/20 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-[11.5px] text-slate-200 leading-relaxed">
                    <strong className="text-white">5 Módulos vs 8 Marchas:</strong>{" "}
                    os Módulos executam a triagem sequencial (Radar Δ → Sala Circular → Compressão → Malha 12P → Fosso); as Marchas (M1–M8, motores normalizados 0,49 a 3,45) calibram o regime operacional sem equivalência a λ ou λ′.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      pushReturnPoint("Bancada Experimentar (Marchas)");
                      setActiveTab("modules");
                      setActiveStep(0);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-[11px] font-mono font-extrabold uppercase tracking-wider shrink-0 cursor-pointer transition-colors"
                  >
                    Abrir Módulos (PATI) →
                  </button>
                </div>

                <MarchasEntryDoorsSection
                  embedded
                  onNavigateToTab={(tab) => {
                    if (tab === "specialized") setSelectedSpecializedContextId("analise_projetos");
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  onNavigateToStep={(step) => {
                    setActiveTab("modules");
                    setActiveStep(step);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  onOpenSpecializedContext={(contextId) => {
                    setSelectedSpecializedContextId(contextId || "analise_projetos");
                    setActiveTab("specialized");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  onOpenWikiArticle={(layer, pageId) => {
                    setWikiSearch("");
                    setShowOnlyFavorites(false);
                    setWikiLayer(layer);
                    setSelectedWikiPage(pageId || "");
                    setActiveTab("wiki");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  onExpandAndScroll={handleExpandAndScroll}
                  selectedDoorId={selectedMarchaDoorId}
                  onSelectDoorId={setSelectedMarchaDoorId}
                  onPushReturnPoint={pushReturnPoint}
                />
              </div>
            )}

            {homeExperimentTab === "simulator" && (
              <div id="home_simulator" className="scroll-mt-24 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-nova-border/40 pb-3">
                  <div>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-nova-cyan shrink-0" />
                      <span>Simulador de Chassi &amp; Quatro Potências (C¹–C⁴ / c¹–c⁴)</span>
                      <HelpButton
                        topicKey="simuladorChassi"
                        onOpenTopic={setActiveHelpTopic}
                        title="Como usar o Simulador de Chassi?"
                      />
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      <p className="text-[11px] text-slate-400 font-mono">
                        Engine LDC I–III: ajuste M₀, vetores λ, margem Δ e amortecedores táticos para observar equilíbrio térmico.
                      </p>
                      <span
                        id="home-sim-origin-badge"
                        className={`text-[9.5px] font-mono px-2 py-0.5 rounded border uppercase font-bold ${
                          isPresetOrDefault
                            ? "bg-amber-500/15 border-amber-400/40 text-amber-200"
                            : dataOrigin.kind === "saved-session"
                              ? "bg-purple-500/15 border-purple-400/40 text-purple-200"
                              : "bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
                        }`}
                      >
                        {isPresetOrDefault ? "PRESET / REFERÊNCIA INICIAL (NÃO É MEDIÇÃO INDIVIDUAL)" : dataOrigin.label}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        pushReturnPoint("Simulador de Chassi (Início)");
                        setWikiLayer("catalog");
                        setSelectedWikiPage("doc-habilidades-amortecedores");
                        setActiveTab("wiki");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="min-h-[36px] py-1.5 px-3 rounded-md bg-black/50 hover:bg-slate-900 border border-nova-border hover:border-nova-cyan/60 text-xs font-mono font-bold text-slate-200 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                      <span>Wiki</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleThrowConceptToSophira(
                          "Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴)",
                          "Modelagem prática das quatro potências (C¹–C⁴ / c¹–c⁴), pesos heurísticos no chassi (1, 4, 9, 16), LDC I–III, amortecedores de reflexividade e equilíbrio térmico do chassi."
                        )
                      }
                      className="min-h-[36px] py-1.5 px-3 rounded-md bg-nova-purple/15 hover:bg-nova-purple/30 border border-nova-purple/50 text-xs font-mono font-bold text-purple-200 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Bot className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                      <span>Aprofundar com Sophira</span>
                    </button>
                  </div>
                </div>

                {/* Instrução de entrada em 2 linhas antes dos controles */}
                <div className="rounded-lg bg-cyan-950/25 border border-cyan-500/25 px-3.5 py-2.5 text-[11.5px] text-slate-200 leading-relaxed space-y-0.5">
                  <p>
                    <strong className="text-nova-cyan">O que este simulador modela:</strong> estima como carga de tarefa (C¹–C⁴), ritmo (<span className="font-mono">λ</span>), atrito (<span className="font-mono">Δ</span>) e amortecedores se equilibram no chassi em linguagem heurística.
                  </p>
                  <p className="text-slate-400">
                    <strong className="text-slate-200">O que ele NÃO prova:</strong> não gera diagnóstico clínico, psicológico ou validação científica — serve apenas para visualizar tensões antes de você decidir (<span className="font-mono">λ &gt; 0</span>).
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  {/* Left Column: Minimalist Controls */}
                  <div className="md:col-span-7 space-y-3.5 font-mono text-xs">

                    {/* 1. Base Structure & Four Powers (M₀ & C¹–C⁴ / c¹–c⁴) */}
                    <div className="bg-[#091416]/75 p-4 rounded-xl border border-white/10 space-y-3">
                      {/* M0 Selector */}
                      <div>
                        <div className="flex justify-between items-center text-[10.5px] mb-1.5">
                          <span className="text-amber-400 uppercase font-bold flex items-center gap-1.5">
                            <Anchor className="w-3.5 h-3.5 text-amber-400" />
                            <span>M₀ — Massa de Base</span>
                            <button
                              type="button"
                              onClick={() => toggleHelp("simMassaBase")}
                              className="text-[9px] w-3.5 h-3.5 rounded-full bg-black/40 border border-nova-border text-slate-400 hover:text-amber-400 hover:border-amber-400 transition-all cursor-pointer"
                              title="Ajuda M₀"
                            >
                              ?
                            </button>
                          </span>
                          <span className="text-gray-400 font-bold uppercase">{simMassaBase}</span>
                        </div>
                        {showHelpMap["simMassaBase"] && (
                          <div className="bg-amber-400/10 border border-amber-400/20 text-gray-300 rounded p-2 text-[10px] font-sans mb-2">
                            {NOVA_HELP_METADATA.simMassaBase}
                          </div>
                        )}
                        <div className="grid grid-cols-3 gap-1.5">
                          {[
                            { id: "baixa", label: "M₀ Baixa", sub: "Vínculos concisos" },
                            { id: "media", label: "M₀ Média", sub: "Padrão basal" },
                            { id: "alta", label: "M₀ Alta", sub: "História densa" }
                          ].map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setSimMassaBase(m.id as any)}
                              className={`p-2 rounded border text-center transition-all cursor-pointer ${
                                simMassaBase === m.id
                                  ? "border-amber-400 bg-amber-400/15 text-white font-bold shadow-[0_0_8px_rgba(251,191,36,0.2)]"
                                  : "border-nova-border/30 bg-black/20 text-slate-400 hover:border-nova-border/60 hover:text-slate-200"
                              }`}
                            >
                              <div className="text-[10px]">{m.label}</div>
                              <div className="text-[8px] text-slate-500">{m.sub}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Quatro potências (C¹–C⁴ / c¹–c⁴) selector */}
                      <div className="pt-2.5 border-t border-white/5">
                        <div className="flex justify-between items-center text-[10.5px] mb-1.5">
                          <span className="text-nova-cyan uppercase font-bold flex items-center gap-1.5">
                            <span>Quatro Potências (C¹–C⁴ / c¹–c⁴ · Peso no chassi)</span>
                            <button
                              type="button"
                              onClick={() => toggleHelp("simHabilidade")}
                              className="text-[9px] w-3.5 h-3.5 rounded-full bg-black/40 border border-nova-border text-slate-400 hover:text-nova-cyan hover:border-nova-cyan transition-all cursor-pointer"
                              title="Ajuda Quatro Potências (C¹–C⁴)"
                            >
                              ?
                            </button>
                          </span>
                          <span className="text-nova-cyan font-bold uppercase">{simHabilidade.toUpperCase()}</span>
                        </div>
                        {showHelpMap["simHabilidade"] && (
                          <div className="bg-nova-cyan/10 border border-nova-cyan/20 text-gray-300 rounded p-2 text-[10px] font-sans mb-2">
                            {NOVA_HELP_METADATA.simHabilidade}
                          </div>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                          {[
                            { id: "c1", label: "C¹ (c¹) Operacional", cost: "Custo chassi: 1.0" },
                            { id: "c2", label: "C² (c²) Simbólica", cost: "Custo chassi: 4.0" },
                            { id: "c3", label: "C³ (c³) Reflexiva", cost: "Custo chassi: 9.0" },
                            { id: "c4", label: "C⁴ (c⁴) Estrutural", cost: "Custo chassi: 16.0" }
                          ].map((h) => (
                            <button
                              key={h.id}
                              type="button"
                              onClick={() => setSimHabilidade(h.id as any)}
                              className={`p-2 rounded border text-center transition-all cursor-pointer ${
                                simHabilidade === h.id
                                  ? "border-nova-neon bg-nova-neon/15 text-white font-bold shadow-[0_0_8px_rgba(6,182,212,0.2)]"
                                  : "border-nova-border/30 bg-black/20 text-slate-400 hover:border-nova-border/60 hover:text-slate-200"
                              }`}
                            >
                              <div className="text-[10px]">{h.label}</div>
                              <div className="text-[8px] text-slate-500">{h.cost}</div>
                            </button>
                          ))}
                        </div>
                        <p className="mt-1.5 text-[9px] text-slate-400 font-sans leading-snug">
                          Consistência conceitual: as expressões “quatro potências” e C¹–C⁴ (c¹–c⁴) designam a mesma estrutura conceitual. Os valores 1, 4, 9 e 16 são custos heurísticos associados no modelo do chassi (não constituem outra classificação das quatro potências), distintos das Oito Marchas M1–M8 (0,49–3,45), das LDC I–III e de λ/λ′.
                        </p>
                      </div>
                    </div>

                    {/* 2. Vector Lambda & Delta Sliders */}
                    <div className="bg-[#091416]/75 p-4 rounded-xl border border-white/10 space-y-3">
                      <span className="text-[10px] text-nova-cyan block uppercase font-bold tracking-wider">
                        Vetor Lambda (λ) &amp; Atrito (Δ)
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* λ_int */}
                        <div>
                          <div className="flex justify-between items-center text-[10px] mb-1">
                            <span className="text-nova-cyan font-bold flex items-center gap-1.5">
                              <span>λ_int (Intensidade)</span>
                              <button
                                type="button"
                                onClick={() => toggleHelp("simEspontaneidade")}
                                className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                                  showHelpMap["simEspontaneidade"]
                                    ? "bg-nova-cyan text-black border-nova-cyan font-extrabold shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                                    : "bg-black/45 border-nova-border text-slate-400 hover:text-nova-cyan hover:border-nova-cyan"
                                }`}
                                title="O que é λ_int (Intensidade)?"
                              >
                                ?
                              </button>
                            </span>
                            <span className="text-white font-bold">{simEspontaneidade}/10</span>
                          </div>
                          {showHelpMap["simEspontaneidade"] && (
                            <motion.div
                              initial={{ opacity: 0, y: -2 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-nova-cyan/10 border border-nova-cyan/30 text-gray-200 rounded p-2 text-[9.5px] leading-relaxed font-sans mb-2"
                            >
                              {NOVA_HELP_METADATA.simEspontaneidade}
                            </motion.div>
                          )}
                          <input
                            type="range" min="0" max="10" step="any"
                            value={simEspontaneidade}
                            onChange={(e) => setSimEspontaneidade(parseFloat(e.target.value))}
                            className="w-full accent-nova-cyan cursor-pointer h-1.5 bg-slate-800 rounded"
                          />
                        </div>

                        {/* λ_coe */}
                        <div>
                          <div className="flex justify-between items-center text-[10px] mb-1">
                            <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                              <span>λ_coe (Coerência)</span>
                              <button
                                type="button"
                                onClick={() => toggleHelp("simLambdaCoerencia")}
                                className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                                  showHelpMap["simLambdaCoerencia"]
                                    ? "bg-emerald-400 text-black border-emerald-400 font-extrabold shadow-[0_0_8px_rgba(52,211,153,0.5)]"
                                    : "bg-black/45 border-nova-border text-slate-400 hover:text-emerald-400 hover:border-emerald-400"
                                }`}
                                title="O que é λ_coe (Coerência)?"
                              >
                                ?
                              </button>
                            </span>
                            <span className="text-white font-bold">{simLambdaCoerencia}/10</span>
                          </div>
                          {showHelpMap["simLambdaCoerencia"] && (
                            <motion.div
                              initial={{ opacity: 0, y: -2 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-emerald-500/10 border border-emerald-500/30 text-gray-200 rounded p-2 text-[9.5px] leading-relaxed font-sans mb-2"
                            >
                              {NOVA_HELP_METADATA.simLambdaCoerencia}
                            </motion.div>
                          )}
                          <input
                            type="range" min="0" max="10" step="any"
                            value={simLambdaCoerencia}
                            onChange={(e) => setSimLambdaCoerencia(parseFloat(e.target.value))}
                            className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-800 rounded"
                          />
                        </div>

                        {/* λ_anc */}
                        <div>
                          <div className="flex justify-between items-center text-[10px] mb-1">
                            <span className="text-purple-400 font-bold flex items-center gap-1.5">
                              <span>λ_anc (Ancoragem)</span>
                              <button
                                type="button"
                                onClick={() => toggleHelp("simLambdaAncoragem")}
                                className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                                  showHelpMap["simLambdaAncoragem"]
                                    ? "bg-purple-400 text-black border-purple-400 font-extrabold shadow-[0_0_8px_rgba(192,132,252,0.5)]"
                                    : "bg-black/45 border-nova-border text-slate-400 hover:text-purple-400 hover:border-purple-400"
                                }`}
                                title="O que é λ_anc (Ancoragem)?"
                              >
                                ?
                              </button>
                            </span>
                            <span className="text-white font-bold">{simLambdaAncoragem}/10</span>
                          </div>
                          {showHelpMap["simLambdaAncoragem"] && (
                            <motion.div
                              initial={{ opacity: 0, y: -2 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-purple-500/10 border border-purple-500/30 text-gray-200 rounded p-2 text-[9.5px] leading-relaxed font-sans mb-2"
                            >
                              {NOVA_HELP_METADATA.simLambdaAncoragem}
                            </motion.div>
                          )}
                          <input
                            type="range" min="0" max="10" step="any"
                            value={simLambdaAncoragem}
                            onChange={(e) => setSimLambdaAncoragem(parseFloat(e.target.value))}
                            className="w-full accent-purple-400 cursor-pointer h-1.5 bg-slate-800 rounded"
                          />
                        </div>

                        {/* Δ Margem de Erro / Tolerância do Simulador */}
                        <div>
                          <div className="flex justify-between items-center text-[10px] mb-1">
                            <span className="text-nova-purple font-bold flex items-center gap-1.5">
                              <span>Δ_sim (Margem de Erro / Tolerância)</span>
                              <button
                                type="button"
                                onClick={() => toggleHelp("simErro")}
                                className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                                  showHelpMap["simErro"]
                                    ? "bg-nova-purple text-black border-nova-purple font-extrabold shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                                    : "bg-black/45 border-nova-border text-slate-400 hover:text-nova-purple hover:border-nova-purple"
                                }`}
                                title="O que é Δ_sim (Margem de Erro / Tolerância)?"
                              >
                                ?
                              </button>
                            </span>
                            <span className="text-white font-bold">{simErro}/10</span>
                          </div>
                          {showHelpMap["simErro"] && (
                            <motion.div
                              initial={{ opacity: 0, y: -2 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-nova-purple/10 border border-nova-purple/30 text-gray-200 rounded p-2 text-[9.5px] leading-relaxed font-sans mb-2"
                            >
                              {NOVA_HELP_METADATA.simErro}
                            </motion.div>
                          )}
                          <input
                            type="range" min="0" max="10" step="any"
                            value={simErro}
                            onChange={(e) => setSimErro(parseFloat(e.target.value))}
                            className="w-full accent-nova-purple cursor-pointer h-1.5 bg-slate-800 rounded"
                          />
                          <span className="text-[9px] font-sans text-slate-400 block mt-1 leading-tight">
                            No Simulador de Chassi, Δ_sim funciona como folga de erro tolerado (distinto do Atrito Médio Δ_radar dos Módulos 1–5).
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 3. Amortecedores & Trava de Segurança */}
                    <div className="bg-[#091416]/75 p-4 rounded-xl border border-white/10 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-slate-300 uppercase font-bold tracking-wider">
                          Amortecedores Táticos Ativos ({simAmortecedores.length}/6)
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleHelp("simAmortecedores")}
                          className="text-[9px] text-slate-500 hover:text-nova-cyan transition-colors cursor-pointer"
                        >
                          ? O que são
                        </button>
                      </div>
                      {showHelpMap["simAmortecedores"] && (
                        <div className="bg-nova-neon/10 border border-nova-neon/20 text-gray-300 rounded p-2 text-[10px] font-sans">
                          {NOVA_HELP_METADATA.simAmortecedores}
                        </div>
                      )}

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        {[
                          { id: "descanso", label: "Descanso Ativo" },
                          { id: "regras_claras", label: "Regras Claras" },
                          { id: "limites_claros", label: "Contratos/Limites" },
                          { id: "redundancia", label: "Redundância" },
                          { id: "cobertura", label: "Retaguarda" },
                          { id: "tolerancia_erro", label: "Tolerância Δ" }
                        ].map((d) => {
                          const active = simAmortecedores.includes(d.id);
                          return (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => {
                                if (active) {
                                  setSimAmortecedores(simAmortecedores.filter(x => x !== d.id));
                                } else {
                                  setSimAmortecedores([...simAmortecedores, d.id]);
                                }
                              }}
                              className={`py-1.5 px-2 rounded border text-left transition-all cursor-pointer flex items-center justify-between gap-1 ${
                                active
                                  ? "border-nova-cyan bg-nova-cyan/15 text-nova-cyan font-bold"
                                  : "border-nova-border/20 bg-black/20 text-slate-400 hover:border-nova-border/50 hover:text-slate-300"
                              }`}
                            >
                              <span className="text-[9.5px] truncate">{d.label}</span>
                              <span className={`w-2 h-2 rounded-full shrink-0 ${active ? "bg-nova-cyan shadow-[0_0_6px_rgba(6,182,212,0.8)]" : "bg-slate-700"}`} />
                            </button>
                          );
                        })}
                      </div>

                      {/* Trava de Segurança Inline Toggles */}
                      <div className="pt-2 border-t border-white/5 space-y-1.5">
                        <div className="flex justify-between items-center">
                          <span className="text-[9.5px] text-rose-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <span>Trava de Segurança Epistêmica</span>
                            <button
                              type="button"
                              onClick={() => toggleHelp("simTravaSeguranca")}
                              className={`text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                                showHelpMap["simTravaSeguranca"]
                                  ? "bg-rose-500 text-white border-rose-500 font-extrabold shadow-[0_0_8px_rgba(244,63,94,0.5)]"
                                  : "bg-black/45 border-nova-border text-slate-400 hover:text-rose-400 hover:border-rose-400"
                              }`}
                              title="O que é a Trava de Segurança Epistêmica?"
                            >
                              ?
                            </button>
                          </span>
                        </div>

                        {showHelpMap["simTravaSeguranca"] && (
                          <motion.div
                            initial={{ opacity: 0, y: -2 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-rose-500/10 border border-rose-500/30 text-gray-200 rounded p-2 text-[9.5px] leading-relaxed font-sans mb-1.5"
                          >
                            {NOVA_HELP_METADATA.simTravaSeguranca}
                          </motion.div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[9px] text-slate-300">
                          <label className="flex items-center gap-1.5 cursor-pointer bg-black/20 p-1.5 rounded border border-white/5 hover:border-white/10 select-none">
                            <input
                              type="checkbox"
                              checked={simUrgenciaMoral}
                              onChange={(e) => setSimUrgenciaMoral(e.target.checked)}
                              className="accent-rose-500 rounded cursor-pointer shrink-0"
                            />
                            <span className="truncate">Urgência Moral</span>
                          </label>
                          <label className="flex items-center gap-1.5 cursor-pointer bg-black/20 p-1.5 rounded border border-white/5 hover:border-white/10 select-none">
                            <input
                              type="checkbox"
                              checked={simResponsabilidadeDifusa}
                              onChange={(e) => setSimResponsabilidadeDifusa(e.target.checked)}
                              className="accent-rose-500 rounded cursor-pointer shrink-0"
                            />
                            <span className="truncate">Resp. Difusa</span>
                          </label>
                          <label className="flex items-center gap-1.5 cursor-pointer bg-black/20 p-1.5 rounded border border-white/5 hover:border-white/10 select-none">
                            <input
                              type="checkbox"
                              checked={simEventosLimitrofes}
                              onChange={(e) => setSimEventosLimitrofes(e.target.checked)}
                              className="accent-nova-cyan rounded cursor-pointer shrink-0"
                            />
                            <span className="truncate">Eventos Limítrofes</span>
                          </label>
                        </div>
                        <p className="text-[10px] text-slate-300 font-sans leading-snug">
                          <strong className="text-slate-100">Regra da trava (<span className="font-mono text-rose-300">EMERGENCY_LOCK</span>):</strong> marcar apenas <em>Urgência Moral</em> ou apenas <em>Resp. Difusa</em> gera alerta informativo sem alterar o percentual de risco; o travamento em 100% ocorre somente quando <strong>ambas</strong> estão ativas juntas. <em>Eventos Limítrofes</em> registra contexto sem alterar o número.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Small Compact Result Card + Chat Button */}
                  <div className="md:col-span-5 space-y-3 font-mono text-xs">
                    {(() => {
                      const {
                        m0Val,
                        custoBiologico,
                        massaCausal,
                        activeDampenersCount,
                        coerenciaChassi,
                        nablaEstabilizacao,
                        valLdc1,
                        valLdc2,
                        valLdc3,
                        cargaTermicaTotal,
                        capacidadeDissipacao,
                        riskPercent,
                        isEmergencyLock,
                        veredicto,
                        veredictoColor,
                        calculatedNote,
                        structuralReading,
                        singleEpistemicAlert,
                      } = chassisModelSummary;

                      const openInSophiraChat = () => {
                        const prompt = `Estou enviando a configuração do Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴) N.O.V.A.:\n\n` +
                          `• **Massa de Base (M₀)**: ${simMassaBase.toUpperCase()}\n` +
                          `• **Potência (C¹–C⁴)**: ${simHabilidade.toUpperCase()} (Custo no chassi = ${custoBiologico.toFixed(1)})\n` +
                          `• **Vetor λ**: Intensidade=${simEspontaneidade}/10 | Coerência=${simLambdaCoerencia}/10 | Ancoragem=${simLambdaAncoragem}/10\n` +
                          `• **Margem de Erro / Tolerância (Δ_sim)**: ${simErro}/10\n` +
                          `• **Amortecedores Ativos (${simAmortecedores.length}/6)**: ${simAmortecedores.join(", ") || "Nenhum"}\n` +
                          `• **Trava Epistêmica**: Urgência=${simUrgenciaMoral ? "Sim" : "Não"}, Resp. Difusa=${simResponsabilidadeDifusa ? "Sim" : "Não"}, Eventos Limítrofes=${simEventosLimitrofes ? "Sim" : "Não"}${isEmergencyLock ? " [SINAL INFORMATIVO DE PAUSA — não substitui autorização humana λ > 0]" : singleEpistemicAlert ? ` [${singleEpistemicAlert}]` : ""}\n\n` +
                          `**Resultado Simulado**:\n` +
                          `- Veredito: **${veredicto}**\n` +
                          `- Risco de Aquecimento Simulado: **${riskPercent}%**\n` +
                          `- Coerência do Chassi (C): **${coerenciaChassi.toFixed(2)}** | LDC III: **${valLdc3.toFixed(2)}**\n\n` +
                          `Sophira Integrada, por favor faça uma análise reflexiva deste chassi (mantendo soberania decisória humana λ > 0), avalie gargalos de desgaste e sugira possibilidades de ajuste para equilíbrio.`;

                        handleThrowConceptToSophira("Simulação de Chassi & Quatro Potências (C¹–C⁴)", prompt);
                      };

                      return (
                        <div
                          role="status"
                          aria-live="polite"
                          className="bg-[#0c181b]/95 p-4 sm:p-5 rounded-xl border border-emerald-500/30 text-left space-y-3.5 shadow-lg"
                        >
                          {/* 1. Leitura em Linguagem Comum PRIMEIRO */}
                          <div className="flex items-center justify-between pb-2 border-b border-white/10 gap-2">
                            <span className="text-[11px] text-nova-cyan font-bold uppercase tracking-wider flex items-center gap-1.5">
                              <Activity className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                              <span>1. Leitura em Linguagem Comum</span>
                            </span>
                            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${isPresetOrDefault ? "text-amber-200 border-amber-400/35 bg-amber-500/10" : "text-slate-300 border-white/10 bg-black/30"}`}>
                              {isPresetOrDefault ? "Preset / Referência Inicial" : "Modelagem do Operador"}
                            </span>
                          </div>

                          {/* Estado textual acessível (não depende apenas de cor/emoji) */}
                          <div className={`text-center py-2 px-3 text-xs font-bold uppercase rounded border tracking-wider transition-all ${veredictoColor}`}>
                            Estado simulado ({isPresetOrDefault ? "preset" : "operador"}): {veredicto}
                          </div>

                          <div className="p-3 rounded-lg bg-violet-950/25 border border-violet-400/25 space-y-1.5">
                            <p className="text-xs text-white font-sans leading-relaxed font-medium">
                              {structuralReading}
                            </p>
                            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                              {calculatedNote}
                            </p>
                          </div>

                          {/* Aviso lado a lado quando trava parcial ou completa está marcada */}
                          {singleEpistemicAlert && (
                            <div
                              id="sim-single-epistemic-warning"
                              className="p-3 rounded-lg bg-amber-500/15 border border-amber-400/50 text-amber-100 text-[11px] font-sans leading-relaxed space-y-1"
                            >
                              <strong className="font-mono uppercase text-amber-300 block">
                                Alerta Epistêmico Parcial (Risco numérico mantido em {riskPercent}%)
                              </strong>
                              <p>{singleEpistemicAlert}</p>
                              <p className="text-amber-200/90">
                                <strong>Por que o número não mudou:</strong> na regra atual do modelo, sinalizar apenas <em>Urgência Moral</em> ou apenas <em>Resp. Difusa</em> funciona como aviso qualitativo. O percentual só é travado em 100% (<span className="font-mono">EMERGENCY_LOCK</span>) quando as duas condições acontecem juntas.
                              </p>
                            </div>
                          )}

                          {simEventosLimitrofes && (
                            <div
                              id="sim-limitrophe-context-note"
                              className="p-2.5 rounded bg-nova-cyan/10 border border-nova-cyan/30 text-cyan-100 text-[10.5px] font-sans leading-snug"
                            >
                              <strong className="font-mono text-nova-cyan">Eventos Limítrofes ativo:</strong> registrado apenas como contexto qualitativo para a conversa com a Sophira (não altera o risco numérico).
                            </div>
                          )}

                          {/* 2. Números e Parâmetros do Modelo DEPOIS, com unidades e significados */}
                          <div className="space-y-2.5 pt-1 border-t border-white/10">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-300">
                                2. Números da Modelagem (Chassi {simHabilidade.toUpperCase()})
                              </span>
                              <span className="text-[10px] font-mono text-slate-400">
                                Menor risco = menor sobrecarga
                              </span>
                            </div>

                            {/* Barra de Risco */}
                            <div className="space-y-1.5 bg-black/40 p-2.5 rounded border border-white/5">
                              <div className="flex justify-between items-center text-[10.5px] text-slate-200 font-bold">
                                <span className="flex items-center gap-1.5">
                                  <span>Risco Térmico Simulado (5%–100%):</span>
                                  <button
                                    type="button"
                                    onClick={() => toggleHelp("simRiscoAquecimento")}
                                    aria-label="Explicar o que significa a porcentagem de Risco de Aquecimento"
                                    className={`text-[10px] w-4 h-4 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                                      showHelpMap["simRiscoAquecimento"]
                                        ? "bg-amber-400 text-black border-amber-400 font-extrabold shadow-[0_0_8px_rgba(251,191,36,0.5)]"
                                        : "bg-black/45 border-nova-border text-slate-400 hover:text-amber-400 hover:border-amber-400"
                                    }`}
                                    title="O que significa a porcentagem de Risco de Aquecimento?"
                                  >
                                    ?
                                  </button>
                                </span>
                                <span className={riskPercent > 75 ? "text-rose-400 font-mono text-xs" : riskPercent > 40 ? "text-amber-400 font-mono text-xs" : "text-emerald-400 font-mono text-xs"}>
                                  {riskPercent}% ({riskPercent > 75 ? "crítico" : riskPercent >= 45 ? "moderado" : "baixo"})
                                </span>
                              </div>

                              {showHelpMap["simRiscoAquecimento"] && (
                                <motion.div
                                  initial={{ opacity: 0, y: -3 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="bg-amber-400/10 border border-amber-400/30 text-slate-200 rounded p-2.5 text-[10px] leading-relaxed font-sans space-y-1 my-1.5"
                                >
                                  <div className="font-bold text-amber-300 font-mono uppercase text-[10px] pb-1 border-b border-amber-400/20 flex items-center justify-between">
                                    <span>O que significa o Risco Térmico Simulado ({riskPercent}%)?</span>
                                    <button
                                      type="button"
                                      onClick={() => toggleHelp("simRiscoAquecimento")}
                                      className="text-slate-400 hover:text-white text-xs cursor-pointer px-1 font-mono"
                                    >
                                      ✕
                                    </button>
                                  </div>
                                  <p className="pt-0.5 text-slate-300">
                                    Estima a <strong>Compactação Térmica heurística</strong> para os controles deste Simulador ({simHabilidade.toUpperCase()}). Diferente do <em>Equilíbrio PATI ({scoreEquilibrio}%)</em> do Painel Vivo, que mede os Módulos 1–5 em polaridade inversa (maior = melhor).
                                  </p>
                                  <div className="space-y-1 pt-1 font-mono text-[9.5px]">
                                    <div className="p-1.5 rounded bg-emerald-950/40 border border-emerald-500/20 text-emerald-300">
                                      <strong>5% – 40% (Soberania Fluida):</strong> Dissipação ideal e folga operacional.
                                    </div>
                                    <div className="p-1.5 rounded bg-amber-950/40 border border-amber-500/20 text-amber-300">
                                      <strong>45% – 70% (Saturação de Recursos):</strong> Atrito acumulando; pede amortecedores ou pausa.
                                    </div>
                                    <div className="p-1.5 rounded bg-rose-950/40 border border-rose-500/20 text-rose-300">
                                      <strong>75% – 100% (Compactação Térmica / Trava):</strong> Sobrecarga crítica ou trava de segurança ativa.
                                    </div>
                                  </div>
                                </motion.div>
                              )}

                              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/10">
                                <div
                                  className={`h-full rounded-full transition-all duration-300 ${
                                    riskPercent > 75 ? "bg-rose-500" : riskPercent > 40 ? "bg-amber-400" : "bg-emerald-400"
                                  }`}
                                  style={{ width: `${riskPercent}%` }}
                                />
                              </div>
                            </div>

                            {/* Métricas com unidades e significados explícitos */}
                            <div className="grid grid-cols-2 gap-1.5 text-left font-mono text-[10px]">
                              <div className="bg-black/40 p-2 rounded border border-white/5">
                                <span className="text-slate-400 block text-[8.5px]">Peso no chassi (1–16 u.)</span>
                                <span className="text-white font-bold">{custoBiologico.toFixed(1)} u. ({simHabilidade.toUpperCase()})</span>
                              </div>
                              <div className="bg-black/40 p-2 rounded border border-white/5">
                                <span className="text-slate-400 block text-[8.5px]">Coerência C do Chassi (0–1)</span>
                                <span className="text-nova-cyan font-bold">{coerenciaChassi.toFixed(2)}</span>
                              </div>
                              <div className="bg-black/40 p-2 rounded border border-white/5">
                                <span className="text-slate-400 block text-[8.5px]">Margem de Erro Δ_sim (0–1)</span>
                                <span className="text-nova-purple font-bold">{(simErro/10).toFixed(1)} ({simErro}/10)</span>
                              </div>
                              <div className="bg-black/40 p-2 rounded border border-white/5">
                                <span className="text-slate-400 block text-[8.5px]">Amortecedores ativos</span>
                                <span className="text-emerald-400 font-bold">{activeDampenersCount}/6 · LDC III: {valLdc3.toFixed(2)}</span>
                              </div>
                            </div>

                            {/* Comparação direta com Painel Vivo + Camada Técnica Expansível */}
                            <div className="rounded-lg bg-black/35 border border-white/10 p-2.5 space-y-2 text-[10.5px] font-sans">
                              <p className="text-slate-300 leading-snug">
                                <strong className="text-white">Escopo deste painel:</strong> lê apenas os controles do Simulador acima (Risco {riskPercent}% · C_chassi {coerenciaChassi.toFixed(2)}). Nos Módulos 1–5 (Painel Vivo), o Equilíbrio PATI atual é <strong className="text-nova-cyan">{scoreEquilibrio}%</strong> e o Atrito Médio do Radar é <strong className="text-white">{metrics.atritoMedio}%</strong>.
                              </p>

                              <button
                                id="sim-toggle-technical-details"
                                type="button"
                                aria-expanded={showSimTechnicalDetails}
                                onClick={() => setShowSimTechnicalDetails((prev) => !prev)}
                                className="w-full min-h-[34px] px-2.5 py-1.5 rounded bg-slate-900/90 hover:bg-slate-800 border border-white/15 text-[10px] font-mono text-slate-200 hover:text-white flex items-center justify-between gap-2 cursor-pointer transition-colors"
                              >
                                <span>
                                  {showSimTechnicalDetails
                                    ? "Ocultar fórmulas, intermediários e limites"
                                    : "Ver cálculo, fórmulas e limites deste modelo"}
                                </span>
                                {showSimTechnicalDetails ? (
                                  <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                                )}
                              </button>

                              {showSimTechnicalDetails && (
                                <div className="pt-2 border-t border-white/10 space-y-1.5 font-mono text-[9.5px] text-slate-300">
                                  <div className="text-nova-cyan font-bold uppercase">
                                    Natureza: Simulação heurística (não é diagnóstico clínico nem coleta ao vivo)
                                  </div>
                                  <div>• M₀ = {m0Val.toFixed(1)} · M = {massaCausal.toFixed(1)} · c² = {custoBiologico.toFixed(1)}</div>
                                  <div>• Carga Térmica = (M₀ + M)·c² = {cargaTermicaTotal.toFixed(1)} u.</div>
                                  <div>• Capacidade Dissipação = 2,2·λ_int + 1,8·λ_coe + 2,0·λ_anc + 1,2·Δ_sim + 7,5·amort. = {capacidadeDissipacao.toFixed(1)} u.</div>
                                  <div>• Coerência C_chassi = mín(1; 0,35 + 0,10·amort. + 0,25·(λ_coe/10)) = {coerenciaChassi.toFixed(2)}</div>
                                  <div>• Estabilização ∇ = {nablaEstabilizacao.toFixed(2)}</div>
                                  <div>• Resoluções LDC: I = {valLdc1.toFixed(2)} | II = {valLdc2.toFixed(2)} | III = {valLdc3.toFixed(2)}</div>
                                  <div>• Fórmula do Risco = clamp(5..100, round(Carga/1,8 − Dissipação·0,85 + déficit·12 + bônus_M₀_alta)) = {riskPercent}%</div>
                                  <div className="font-sans text-slate-400 pt-1 border-t border-white/10 leading-snug">
                                    Condição de validade: reproduz o cálculo exato de <code className="font-mono text-slate-200">/api/tools/calculate-chassis-risk</code> quando os mesmos parâmetros são enviados.
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* 3. Decisão Operacional (Soberania Humana) */}
                          <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-400/30 space-y-1">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300 block">
                              3. Decisão Operacional (Soberania Humana · λ &gt; 0)
                            </span>
                            <p className="text-[11px] text-slate-200 font-sans leading-relaxed">
                              Estes números são um instrumento informativo de leitura. Cabe exclusivamente a você (operador humano, λ &gt; 0) decidir se reduz carga, adiciona pausas ou mantém o regime atual.
                            </p>
                          </div>

                          {/* Sophira Chat Button */}
                          <button
                            type="button"
                            onClick={openInSophiraChat}
                            className="min-h-[44px] w-full py-2.5 px-3 bg-violet-600/25 hover:bg-violet-600/40 text-white font-bold text-xs rounded-lg border border-violet-400/45 hover:border-violet-300 transition-colors cursor-pointer flex items-center justify-center gap-2"
                          >
                            <Bot className="w-4 h-4 text-purple-200" />
                            <span>Abrir Análise na Sophira Integrada</span>
                            <MessageSquare className="w-3.5 h-3.5 text-purple-200/80" />
                          </button>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            )}

            {homeExperimentTab === "prometheus" && (
              <div id="bloco_prometheus" className="scroll-mt-24 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-nova-border/40 pb-3">
                  <div>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                      <Anchor className="w-4 h-4 text-nova-purple shrink-0" />
                      <span>Lente de Prometheus &amp; CMR — Curvatura Informacional e Integridade</span>
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                      Observa a permanência estrutural através da transformação R(t) e separação de atrito Δ.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        pushReturnPoint("Lente de Prometheus (Início)");
                        setWikiLayer("lenses");
                        setSelectedWikiPage("lente-prometheus");
                        setActiveTab("wiki");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="min-h-[36px] py-1.5 px-3 rounded-md bg-black/50 hover:bg-slate-900 border border-nova-border hover:border-nova-purple/60 text-xs font-mono font-bold text-slate-200 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                      <span>Wiki</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleThrowConceptToSophira(
                          "Lente de Prometheus & CMR",
                          "Curvatura informacional, continuidade através da transformação R(t) e Compatibilidade Métrica Ressonante diante do atrito Δ."
                        )
                      }
                      className="min-h-[36px] py-1.5 px-3 rounded-md bg-nova-cyan/15 hover:bg-nova-cyan/25 border border-nova-cyan/45 text-xs font-mono font-bold text-nova-cyan hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Bot className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                      <span>Aprofundar com Sophira</span>
                    </button>
                  </div>
                </div>

                <Suspense fallback={<div className="p-6 text-center text-xs font-mono text-slate-400">Carregando módulo Prometheus...</div>}>
                  <ModuloPrometheus
                    simHabilidade={simHabilidade}
                    simEspontaneidade={simEspontaneidade}
                    simErro={simErro}
                    simAmortecedores={simAmortecedores}
                    simMassaBase={simMassaBase}
                    simLambdaCoerencia={simLambdaCoerencia}
                    simLambdaAncoragem={simLambdaAncoragem}
                  />
                </Suspense>
              </div>
            )}

            {homeExperimentTab === "quick-actions" && (
              <div id="home-quick-actions" className="scroll-mt-24 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-nova-border/40 pb-2.5">
                  <div>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
                      O que você pode fazer aqui agora — Guia de Ações Rápidas
                    </h4>
                    <p className="text-[11px] font-mono text-slate-400">
                      Triagem PATI · Simulador Anti-Burnout · Marchas D8 · Sophira · 10 Usos · DOI &amp; Wiki
                    </p>
                  </div>
                </div>

                <GuiaAcoesRapidas
                  onNavigateToTab={(tab) => {
                    pushReturnPoint("Guia de Ações Rápidas");
                    setActiveTab(tab);
                  }}
                  onNavigateToStep={(s) => {
                    pushReturnPoint("Guia de Ações Rápidas");
                    setActiveTab("modules");
                    setActiveStep(s);
                  }}
                  onOpenSophiraChat={() => setIsChatOpen(true)}
                  onOpenTelemetry={() => setIsAnalysisPanelOpen(true)}
                  onScrollToSimulator={() => {
                    pushReturnPoint("Guia de Ações Rápidas");
                    setIsHomeExperimentExpanded(true);
                    setHomeExperimentTab("simulator");
                    setTimeout(() => {
                      const el = document.getElementById("home_simulator");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }, 70);
                  }}
                  onOpenHelpModal={setActiveHelpTopic}
                  onStartTour={startGuidedTour}
                />
              </div>
            )}
            </div>
            )}
          </section>

          {/* ESTÁGIOS 04 & 05 — APROFUNDAR E APLICAR (HUB CONSOLIDADO COM LEITURA SOB DEMANDA) */}
          <DeepenAndApplyHub
            activeDeepPanel04={homeDeepPanel04}
            onChangeDeepPanel04={setHomeDeepPanel04}
            activeDeepPanel05={homeDeepPanel05}
            onChangeDeepPanel05={setHomeDeepPanel05}
            isDeepenExpanded={isDeepen04Expanded}
            onToggleDeepenExpanded={() => setIsDeepen04Expanded((prev) => !prev)}
            isApplyExpanded={isApply05Expanded}
            onToggleApplyExpanded={() => setIsApply05Expanded((prev) => !prev)}
            onNavigateToTab={(tab) => {
              if (tab === "specialized") setSelectedSpecializedContextId("analise_projetos");
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenWikiArticle={(layer, pageId) => {
              setWikiSearch("");
              setShowOnlyFavorites(false);
              setWikiLayer(layer);
              setSelectedWikiPage(pageId || "");
              setActiveTab("wiki");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenSophiraChat={() => setIsChatOpen(true)}
            onPushReturnPoint={pushReturnPoint}
            onOpenProdutosServicos={() => setIsProdutosModalOpen(true)}
            onOpenUseWithAi={() => setIsUseWithAiModalOpen(true)}
            expandedContent04={
              homeDeepPanel04 === "theory" ? (
                <div id="bloco_teoria" className="scroll-mt-24 bg-[#07111c]/85 border border-cyan-500/25 rounded-xl p-4 sm:p-5 text-left space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-nova-border/40 pb-3">
                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-slate-400">
                        <span className="text-nova-cyan font-bold uppercase tracking-wider">
                          Relatividade Reflexiva da Coerência (RRC)
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>DOI: {DOI_CANONICO}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-300">Custo R ≈ E²</span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <h4 className="text-base sm:text-lg font-display font-bold text-white tracking-tight leading-snug">
                          Teoria N.O.V.A. — Formalização e Leis da Dinâmica Causal (LDC I–III)
                        </h4>
                        <HelpButton
                          topicKey="interface_overview"
                          onOpenTopic={setActiveHelpTopic}
                          title="O que é o Ecossistema N.O.V.A.?"
                          size="md"
                        />
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                        Formalização sistêmica onde toda interação produz um regime de reflexividade associado a um custo estrutural correspondente. Não prescreve escolhas: fornece instrumentos de alta resolução para observar distorções de campo, calibrar atrito e devolver estrutura de decisão ao operador humano.
                      </p>
                    </div>
                    <img
                      id="theory-interface-rrc-signature"
                      src={BRAND_ASSETS.interfaceRrc}
                      alt="Assinatura visual oficial R≈E² da Interface N.O.V.A."
                      width={80}
                      height={80}
                      className="w-16 h-16 sm:w-20 sm:h-20 aspect-square rounded-lg object-contain bg-[#040712] ring-1 ring-cyan-400/30 shrink-0 select-none self-start"
                    />
                  </div>

                  <div className="p-4 bg-black/55 border border-nova-border/80 rounded-lg space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-nova-border/40 pb-2">
                      <span className="text-[10px] font-mono text-nova-cyan uppercase tracking-widest font-bold flex items-center gap-1.5">
                        <span>Fundamentos Centrais da Relatividade Reflexiva:</span>
                        <HelpButton
                          topicKey="r_e2_base"
                          onOpenTopic={setActiveHelpTopic}
                          title="O que significa R ≈ E² e o Campo Local de Coerência?"
                        />
                      </span>
                      <span className="text-[9px] font-mono text-slate-400">
                        Operador Causal Unificado R ≈ E² (Base)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-3 bg-white/[0.02] border border-nova-neon/30 rounded-md space-y-1.5">
                        <span className="text-[9.5px] font-mono text-nova-neon uppercase tracking-wider font-bold block">
                          Axioma Central de Existência &amp; Custo
                        </span>
                        <blockquote className="text-sm md:text-base font-serif italic text-white leading-relaxed">
                          “Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.”
                        </blockquote>
                      </div>

                      <div className="p-3 bg-white/[0.02] border border-nova-cyan/30 rounded-md space-y-1.5">
                        <span className="text-[9.5px] font-mono text-nova-cyan uppercase tracking-wider font-bold block">
                          Princípio do Campo Local de Coerência
                        </span>
                        <blockquote className="text-sm md:text-base font-serif italic text-white leading-relaxed">
                          “Onde há processamento, há um campo local de relações de coerência.”
                        </blockquote>
                      </div>
                    </div>

                    <div className="pt-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                          Eixo Causal da Operação:
                        </span>
                        <span className="text-[9px] font-mono text-emerald-400/90 italic">
                          * Todo "Novo Estado" constitui um novo R (o ciclo causal se auto-sustenta)
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                        <span className="px-2 py-1 bg-nova-cyan/15 border border-nova-cyan/40 text-nova-cyan font-bold rounded">R</span>
                        <span className="text-slate-500">≈</span>
                        <span className="px-2 py-1 bg-nova-purple/15 border border-nova-purple/40 text-nova-purple font-bold rounded">E²</span>
                        <span className="text-slate-500">→</span>
                        <span className="px-2 py-1 bg-black/40 border border-nova-border text-slate-200 rounded">Reflexividade</span>
                        <span className="text-slate-500">→</span>
                        <span className="px-2 py-1 bg-black/40 border border-nova-border text-slate-200 rounded">Custo Estrutural</span>
                        <span className="text-slate-500">→</span>
                        <span className="px-2 py-1 bg-black/40 border border-nova-border text-slate-200 rounded">Observação</span>
                        <span className="text-slate-500">→</span>
                        <span className="px-2 py-1 bg-nova-neon/15 border border-nova-neon/40 text-nova-neon font-bold rounded">Ação</span>
                        <span className="text-slate-500">→</span>
                        <span className="px-2 py-1 bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold rounded">Novo Estado (Novo R)</span>
                        <span className="text-slate-500">↺</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-nova-cyan font-mono font-bold text-[11px] uppercase tracking-wide">
                        LDC I–III: A Mesma Estrutura com Resoluções Crescentes de Complexidade
                      </span>
                      <span className="text-[9.5px] font-mono text-nova-purple font-semibold">
                        R ≈ E² ≡ (mc²) · (mc²) ≡ m²c⁴
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-[10px]">
                      <div className="p-2.5 bg-black/50 border border-nova-cyan/40 rounded space-y-1.5">
                        <div className="flex items-center justify-between border-b border-white/10 pb-1">
                          <span className="text-nova-cyan font-bold block text-xs">LDC I</span>
                          <span className="text-[9px] text-slate-400">Estática Causal</span>
                        </div>
                        <div className="text-nova-neon font-bold block text-[11px] select-all">
                          R = C · mc² ± Δ = E²
                        </div>
                        <span className="text-[9px] text-slate-400 block pt-1 border-t border-white/5">
                          Inércia de base e energia basal (mc²), com atrito mínimo estrutural Δ.
                        </span>
                      </div>

                      <div className="p-2.5 bg-black/50 border border-nova-purple/40 rounded space-y-1.5">
                        <div className="flex items-center justify-between border-b border-white/10 pb-1">
                          <span className="text-nova-purple font-bold block text-xs">LDC II</span>
                          <span className="text-[9px] text-slate-400">Dinâmica Causal</span>
                        </div>
                        <div className="text-nova-cyan font-bold block text-[10.5px] leading-tight select-all break-all sm:break-normal">
                          R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc²·mc²
                        </div>
                        <span className="text-[9px] text-slate-400 block pt-1 border-t border-white/5">
                          Auto-interação temporal da energia informacional, integrando acoplamento λ e oscilação de campo.
                        </span>
                      </div>

                      <div className="p-2.5 bg-black/50 border border-amber-500/40 rounded space-y-1.5">
                        <div className="flex items-center justify-between border-b border-white/10 pb-1">
                          <span className="text-yellow-400 font-bold block text-xs">LDC III</span>
                          <span className="text-[9px] text-slate-400">Aceleração Causal</span>
                        </div>
                        <div className="text-yellow-400 font-bold block text-[10.5px] leading-tight select-all break-all sm:break-normal">
                          R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ' = m²c⁴
                        </div>
                        <span className="text-[9px] text-slate-400 block pt-1 border-t border-white/5">
                          Alta reflexividade auto-quadrada gerando densidade estável m²c⁴ sob fechamento reflexivo λ'.
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-nova-cyan/5 border border-nova-cyan/20 rounded-md text-xs text-nova-cyan leading-relaxed font-mono flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-nova-neon flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Axioma do Navio de Prometheus:</strong> As estruturas e equações lógicas de calibragem do sistema são fixas e universais, mas a forma prática e existencial de preenchê-las é personalizável e soberana para cada operador.
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2 border-t border-nova-border/40">
                    <button
                      type="button"
                      onClick={() => {
                        pushReturnPoint("Teoria N.O.V.A. (Início)");
                        setActiveTab("modules");
                      }}
                      className="min-h-[38px] px-4 py-2 rounded-lg bg-nova-neon text-black font-mono font-bold hover:bg-nova-cyan transition-all flex items-center gap-2 cursor-pointer text-xs uppercase tracking-wider"
                    >
                      <Sliders className="w-4 h-4 text-black" />
                      <span>Iniciar Triagem Operacional</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        pushReturnPoint("Teoria N.O.V.A. (Início)");
                        setWikiLayer("catalog");
                        setSelectedWikiPage("doc-relatividade");
                        setActiveTab("wiki");
                      }}
                      className="min-h-[38px] px-4 py-2 rounded-lg bg-black/40 border border-nova-border text-white font-mono hover:text-nova-cyan hover:border-nova-cyan/50 transition-all flex items-center gap-2 cursor-pointer text-xs uppercase tracking-wider font-bold"
                    >
                      <HelpCircle className="w-4 h-4 text-nova-purple" />
                      <span>Abrir RRC Completa na Wiki</span>
                    </button>
                  </div>
                </div>
              ) : homeDeepPanel04 === "epistemic" ? (
                <EpistemicFoundationsSection
                  defaultOpenBoth
                  onNavigateToTab={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  onPushReturnPoint={pushReturnPoint}
                />
              ) : homeDeepPanel04 === "acronym" ? (
                <div id="home-acronym-block" className="scroll-mt-24 bg-[#07111c]/85 border border-cyan-500/25 rounded-xl p-4 sm:p-5 text-left space-y-3">
                  <div>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
                      Significado do Acrônimo N.O.V.A.: Núcleo de Observação Vibracional e Ação
                    </h4>
                    <p className="text-[11px] font-mono text-slate-400">
                      N — Núcleo · O — Observação · V — Vibracional · A — Ação
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 bg-black/45 border border-nova-border rounded-md space-y-1">
                      <span className="text-nova-cyan font-mono font-bold text-xs uppercase tracking-wider block">N — NÚCLEO</span>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Centro articulador do ecossistema, onde se assentam as estruturas e dependências operacionais básicas e persistentes.
                      </p>
                    </div>
                    <div className="p-3 bg-black/45 border border-nova-border rounded-md space-y-1">
                      <span className="text-nova-purple font-mono font-bold text-xs uppercase tracking-wider block">O — OBSERVAÇÃO</span>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Calibragem consciente da atenção ativa, triando de forma cirúrgica os atritos do campo sem confundir percepção com totalidade.
                      </p>
                    </div>
                    <div className="p-3 bg-black/45 border border-nova-border rounded-md space-y-1">
                      <span className="text-pink-400 font-mono font-bold text-xs uppercase tracking-wider block">V — VIBRACIONAL</span>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Flutuações e dinâmicas nas 6 esferas vitais do Radar de Atrito (Δ). Variações em uma esfera geram perturbações em cascata nas demais.
                      </p>
                    </div>
                    <div className="p-3 bg-black/45 border border-nova-border rounded-md space-y-1">
                      <span className="text-emerald-400 font-mono font-bold text-xs uppercase tracking-wider block">A — AÇÃO</span>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Intervenção guiada, drenagem do Fosso e tomada de decisão humana soberana apoiada sobre as taxas de coerência mensuradas.
                      </p>
                    </div>
                  </div>
                </div>
              ) : null
            }
            expandedContent05={
              homeDeepPanel05 === "five-modules" ? (
                <div id="home-five-modules" className="scroll-mt-24 bg-[#071412]/85 border border-emerald-500/25 rounded-xl p-4 sm:p-5 text-left space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                      <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
                        Estrutura de Triagem em 5 Módulos Simples
                      </h4>
                      <p className="text-[11px] font-mono text-slate-400">
                        1. Radar Δ → 2. Sala Circular → 3. Compressão → 4. Malha 12 Pontos → 5. Fosso
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        pushReturnPoint("Cinco Módulos (Início)");
                        setActiveTab("modules");
                        setActiveStep(0);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="self-start sm:self-auto min-h-[38px] px-3.5 py-1.5 rounded-lg bg-nova-neon hover:bg-nova-cyan text-black text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      <Sliders className="w-3.5 h-3.5 text-black shrink-0" />
                      <span>Abrir Módulos →</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      {
                        step: "1",
                        structureId: "radar_delta" as StructureSealId,
                        title: "Radar Delta (Δ)",
                        roleLabel: "Detecção de atrito",
                        helpTopicKey: "radarDelta",
                        color: "text-amber-300",
                        border: "border-amber-500/30",
                        desc: "Mapeie em sliders simples o nível de atrito (0 a 10) em cada dimensão e identifique a dispersão de ruídos no ambiente operacional.",
                      },
                      {
                        step: "2",
                        structureId: "sala_circular" as StructureSealId,
                        title: "Sala Circular",
                        roleLabel: "Avaliação & 5 colunas",
                        helpTopicKey: "salaCircular",
                        color: "text-cyan-300",
                        border: "border-cyan-500/30",
                        desc: "Avalie racionalmente se o impasse demanda sua largura de banda operacional ou se deve ser colocado em quarentena de baixa prioridade.",
                      },
                      {
                        step: "3",
                        structureId: "camara_compressao" as StructureSealId,
                        title: "Câmara de Compressão",
                        roleLabel: "Redução estrutural",
                        helpTopicKey: "compressao",
                        color: "text-teal-300",
                        border: "border-teal-500/30",
                        desc: "Condense as variáveis estruturais em uma frase sintética e limpa resumindo as forças operativas reais.",
                      },
                      {
                        step: "4",
                        structureId: "malha_12_pontos" as StructureSealId,
                        title: "Malha dos 12 Pontos",
                        roleLabel: "6 Fixadores + 6 Pontes",
                        helpTopicKey: "malha12",
                        color: "text-violet-300",
                        border: "border-violet-500/30",
                        desc: "Mapeie os nós da topologia funcional do cenário: Fixadores (ancoragem e inércia) e Pontes (fluxo de variação).",
                      },
                      {
                        step: "5",
                        structureId: "fosso" as StructureSealId,
                        title: "Fosso",
                        roleLabel: "Dissipação controlada",
                        helpTopicKey: "fosso",
                        color: "text-pink-300",
                        border: "border-pink-500/30",
                        desc: "Defina a massa de drenagem do sistema: tarefas ou compromissos delegáveis ou suspensos para liberar espaço reflexivo.",
                      },
                    ].map((m, idx) => (
                      <div
                        key={m.step}
                        data-structure-id={m.structureId}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-black/40 rounded-lg border ${m.border}`}
                      >
                        <div className="flex gap-3 items-start flex-1 min-w-0">
                          <StructureSeal structureId={m.structureId} size="md" className="mt-0.5" />
                          <div className="space-y-1 flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Passo {m.step}</span>
                              <h5 className={`text-xs font-mono font-bold uppercase tracking-wider ${m.color}`}>{m.title}</h5>
                              <span className="text-[9.5px] font-mono text-slate-300 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                                {m.roleLabel}
                              </span>
                              <span className="text-[9px] font-mono text-slate-500">
                                {m.structureId}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveHelpTopic(HELP_TOPICS[m.helpTopicKey] || HELP_TOPICS.interface_overview)}
                            className="w-8 h-8 rounded-lg bg-black/60 hover:bg-nova-purple/20 border border-nova-border text-slate-300 hover:text-nova-cyan flex items-center justify-center text-xs font-mono font-bold cursor-pointer"
                            title={`Explicação do Passo ${m.step}: ${m.title}`}
                          >
                            ?
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              pushReturnPoint("Cinco Módulos (Início)");
                              setActiveTab("modules");
                              setActiveStep(idx);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="min-h-[34px] px-3 py-1 rounded-lg bg-black/40 hover:bg-nova-neon/15 text-slate-300 hover:text-white border border-nova-border/70 text-[10px] font-mono uppercase tracking-wider font-bold cursor-pointer flex items-center gap-1.5"
                          >
                            <span>Abrir</span>
                            <span className="text-nova-cyan">→</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : homeDeepPanel05 === "rules" ? (
                <div id="home-permanent-rules" className="scroll-mt-24">
                  <PermanentRules />
                </div>
              ) : null
            }
          />
        </motion.div>
      ) : activeTab === "specialized" ? (
        <div className="min-h-[calc(100vh-180px)]">
          <Suspense fallback={<div className="p-10 text-center text-xs font-mono text-slate-400">Carregando contextos especializados...</div>}>
            <AreaUsosEspecializados
              initialContextId={selectedSpecializedContextId}
              onNavigateToStep={(stepIndex) => {
                pushReturnPoint("10 Usos Especializados");
                setActiveTab("modules");
                setActiveStep(stepIndex);
              }}
              onApplyContextPreset={(ctx) => {
                pushReturnPoint("10 Usos Especializados");
                setDataOrigin({ kind: "preset", label: `Contexto Preset: ${ctx.nome}` });
                setFormData(prev => {
                  const updatedRadar = { ...prev.radarDelta };
                  for (const key of Object.keys(updatedRadar) as (keyof RadarDeltaInputs)[]) {
                    if (ctx.instrumentosSugeridos.radarDeltaFoco.includes(key.toLowerCase())) {
                      updatedRadar[key] = Math.max(updatedRadar[key], 8);
                    }
                  }
                  const targetMarchaId = ctx.instrumentosSugeridos.marchasD8Recomendadas[0]?.id;
                  let targetReflexive = prev.estadoReflexivoAtual;
                  if (targetMarchaId) {
                    const found = MARCHAS_METADATA.find(m => m.id === targetMarchaId);
                    if (found) targetReflexive = (found.min + found.max) / 2;
                  }
                  return {
                    ...prev,
                    radarDelta: updatedRadar,
                    estadoReflexivoAtual: targetReflexive,
                    compressao: `[${ctx.nome.toUpperCase()}] ${ctx.focoOperacional}`
                  };
                });
                setActiveTab("modules");
                if (ctx.instrumentosSugeridos.passosFormularioRelevantes.length > 0) {
                  const firstStep = ctx.instrumentosSugeridos.passosFormularioRelevantes[0] - 1;
                  if (firstStep >= 0 && firstStep <= 5) {
                    setActiveStep(firstStep);
                  }
                }
              }}
              onOpenInSophira={(conceptTitle, conceptSummary) => {
                handleThrowConceptToSophira(conceptTitle, conceptSummary);
              }}
              onOpenPainelVivo={() => {
                setIsAnalysisPanelOpen(false);
                setIsChatOpen(false);
                setIsFloatingToolsOpen(true);
              }}
            />
          </Suspense>
        </div>
      ) : activeTab === "wiki" ? (
        <motion.div 
          key="wiki-tab" 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto space-y-6 text-left min-h-[calc(100vh-180px)] px-2 sm:px-4"
        >
          {/* Wiki Header */}
          <div className="bg-nova-surface border border-nova-border rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-nova-purple" />
                <span>Dicionário e Wiki Teórica N.O.V.A.</span>
                <HelpButton 
                  topicKey="interface_overview" 
                  onOpenTopic={setActiveHelpTopic} 
                  title="O que é o dicionário da Teoria N.O.V.A.?"
                />
              </h2>
              <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase">
                Consulte definições operacionais e referências conceituais do ecossistema.
              </p>
            </div>
            
            {/* Search filter input and bookmarks toggle */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setShowOnlyFavorites(prev => !prev)}
                className={`min-h-[38px] p-2 rounded border transition-all cursor-pointer flex items-center justify-center gap-1.5 text-[11px] font-mono ${
                  showOnlyFavorites 
                    ? "bg-amber-500/20 border-amber-400/50 text-amber-300 font-bold" 
                    : "bg-black/40 border-nova-border text-slate-400 hover:text-white"
                }`}
                title={showOnlyFavorites ? "Mostrando apenas favoritos" : "Filtrar por favoritos"}
              >
                <Bookmark className={`w-3.5 h-3.5 ${showOnlyFavorites ? "fill-amber-400 text-amber-300" : "text-slate-400"}`} />
                <span className="hidden md:inline">FAVORITOS ({wikiFavorites.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFullWikiModalOpen(true)}
                className="min-h-[38px] p-2 rounded border transition-all cursor-pointer flex items-center justify-center gap-1.5 text-[11px] font-mono bg-nova-purple/15 border-nova-purple/40 text-nova-cyan hover:bg-nova-purple/35 font-bold hover:shadow-[0_0_8px_rgba(139,92,246,0.2)]"
                title="Mostrar lista completa de toda a Wiki (Copiável)"
              >
                <Layers className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                <span>WIKI COMPLETA</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFloatingToolsOpen(true)}
                className="min-h-[38px] px-2.5 py-2 rounded border border-slate-700 hover:border-nova-cyan/60 bg-black/40 hover:bg-slate-900 text-slate-200 hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-1.5 text-[11px] font-mono font-semibold"
                title="Abrir Painel Vivo (Indicadores · Análise · Sophira) sem sair da Wiki"
              >
                <Activity className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                <span>PAINEL VIVO</span>
              </button>

              <div className="relative flex items-center flex-1 min-w-[160px] sm:flex-initial">
                <Search className="w-3.5 h-3.5 absolute left-2.5 text-slate-500 pointer-events-none" />
                <input
                  type="text"
                  value={wikiSearch}
                  onChange={(e) => setWikiSearch(e.target.value)}
                  placeholder="Pesquisar em toda a Wiki..."
                  className="bg-black/40 border border-nova-border rounded pl-8 pr-7 py-2 text-xs text-gray-200 outline-none focus:border-nova-neon font-mono w-full sm:w-56 md:focus:w-64 transition-all placeholder:text-gray-500"
                />
                {wikiSearch && (
                  <button 
                    onClick={() => setWikiSearch("")}
                    className="absolute right-2.5 text-[11px] text-slate-400 hover:text-white cursor-pointer select-none"
                    title="Limpar pesquisa"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Layer Selection Segmented Control */}
          <div className="flex flex-col sm:flex-row bg-black/45 p-1 rounded-lg border border-nova-border/80 gap-1 select-none">
            <button
              onClick={() => { setWikiLayer("camada1"); setSelectedWikiPage(""); }}
              className={`flex-1 py-2 px-3 text-center text-[10px] md:text-[10.5px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer ${
                wikiLayer === "camada1"
                  ? "bg-nova-purple/20 text-nova-cyan shadow-sm border border-nova-purple/40"
                  : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              Camada 1: Axiomas
            </button>
            <button
              onClick={() => { setWikiLayer("camada2"); setSelectedWikiPage(""); }}
              className={`flex-1 py-2 px-3 text-center text-[10px] md:text-[10.5px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer ${
                wikiLayer === "camada2"
                  ? "bg-nova-purple/20 text-nova-cyan shadow-sm border border-nova-purple/40"
                  : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              Camada 2: Operação
            </button>
            <button
              onClick={() => { setWikiLayer("camada3"); setSelectedWikiPage(""); }}
              className={`flex-1 py-2 px-3 text-center text-[10px] md:text-[10.5px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer ${
                wikiLayer === "camada3"
                  ? "bg-nova-purple/20 text-nova-cyan shadow-sm border border-nova-purple/40"
                  : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              Camada 3: DOI (Equações)
            </button>
            <button
              onClick={() => { setWikiLayer("protocols"); setSelectedWikiPage(""); }}
              className={`flex-1 py-2 px-3 text-center text-[10px] md:text-[10.5px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer ${
                wikiLayer === "protocols"
                  ? "bg-nova-purple/20 text-nova-cyan shadow-sm border border-nova-purple/40"
                  : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              Camada 4: Protocolos
            </button>
            <button
              onClick={() => { setWikiLayer("catalog"); setSelectedWikiPage(""); }}
              className={`flex-1 py-2 px-3 text-center text-[10px] md:text-[10.5px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer ${
                wikiLayer === "catalog"
                  ? "bg-nova-purple/20 text-nova-cyan shadow-sm border border-nova-purple/40"
                  : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              Catálogo & DOI
            </button>
            <button
              onClick={() => { setWikiLayer("lenses"); setSelectedWikiPage(""); }}
              className={`flex-1 py-2 px-3 text-center text-[10px] md:text-[10.5px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer ${
                wikiLayer === "lenses"
                  ? "bg-nova-purple/20 text-nova-cyan shadow-sm border border-nova-purple/40"
                  : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              Lentes Gravitacionais
            </button>
          </div>

          {/* Two Column Layout: Left Index / Right Reading Pane */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Menu Column - Index */}
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                {isSearching ? `Resultados da Pesquisa (${filteredWikiPages.length})` : "Artigos nesta Camada"}
              </span>
              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                {filteredWikiPages.map((page) => {
                  const isPageActive = activePage && activePage.id === page.id;
                  return (
                    <div
                      key={page.id}
                      onClick={() => {
                        setSelectedWikiPage(page.id);
                        if (page.layerId) {
                          setWikiLayer(page.layerId);
                        }
                      }}
                      className={`w-full text-left p-3.5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                        isPageActive
                          ? "bg-nova-purple/10 border-nova-purple text-white shadow-md shadow-nova-purple/5"
                          : "bg-nova-surface border-nova-border/70 text-slate-300 hover:border-gray-500 hover:bg-white/5"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold tracking-wide uppercase truncate flex items-center gap-1.5 flex-1">
                            {wikiFavorites.includes(page.id) && (
                              <Bookmark className="w-3 h-3 text-amber-300 fill-amber-300 shrink-0" />
                            )}
                            {page.title}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            {isSearching && page.layerId && (
                              <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border uppercase font-extrabold ${
                                page.layerId === "camada1" 
                                  ? "bg-teal-500/10 text-teal-300 border-teal-500/20"
                                  : page.layerId === "camada2"
                                  ? "bg-blue-500/10 text-blue-300 border-blue-500/20"
                                  : page.layerId === "camada3"
                                  ? "bg-purple-500/10 text-purple-300 border-purple-500/20"
                                  : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                              }`} title={page.layerLabel}>
                                {page.layerId === "camada1" ? "L1" : page.layerId === "camada2" ? "L2" : page.layerId === "camada3" ? "L3" : "Prot"}
                              </span>
                            )}
                            {page.wordCount && (
                              <span className="text-[8px] font-mono bg-black/60 text-slate-500 border border-nova-border/50 px-1.5 py-0.5 rounded shrink-0">
                                ~{page.wordCount} PALAVRAS
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-[10.5px] font-sans text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                          {page.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-nova-border/30">
                        <span className="text-[9px] text-slate-500 font-mono font-semibold">REF: {page.id.toUpperCase()}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleThrowConceptToSophira(page.title, page.summary);
                          }}
                          className="flex items-center gap-1 py-1 px-2.5 rounded bg-nova-purple/20 border border-nova-purple/40 hover:bg-nova-purple/40 text-nova-cyan text-[9px] font-mono cursor-pointer transition-all active:scale-95"
                          title="Enviar para a Sophira Integrada para aprofundar"
                        >
                          <Zap className="w-3 h-3 text-nova-cyan animate-pulse" />
                          <span>Aprofundar via IA</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
                {isSearching && (() => {
                  const q = wikiSearch
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "");
                  const shortcuts: Array<{
                    id: string;
                    kind: string;
                    place: string;
                    label: string;
                    action: () => void;
                  }> = [];
                  if (/preco|valor|custo|comprar|loja|servico|produto|contratar/.test(q)) {
                    shortcuts.push({
                      id: "need-price",
                      kind: "Serviço / Compra",
                      place: "Aplicar",
                      label: "Abrir Produtos e Serviços (preços na loja oficial)",
                      action: () => setIsProdutosModalOpen(true),
                    });
                  }
                  if (/comecar|inicio|iniciar|perdido|por onde|primeiros passos|ajuda/.test(q)) {
                    shortcuts.push({
                      id: "need-start",
                      kind: "Rota inicial",
                      place: "02 — Explorar",
                      label: "Ir às 3 rotas recomendadas para começar",
                      action: () => handleExpandAndScroll("home-three-paths", "none"),
                    });
                  }
                  if (/falar com ia|sophira|chat|conversar|agente|assistente/.test(q)) {
                    shortcuts.push({
                      id: "need-sophira",
                      kind: "Agente / IA",
                      place: "Porta única Sophira",
                      label: "Escolher entre Sophira integrada ou Beta externa",
                      action: () => setIsSophiraDoorOpen(true),
                    });
                  }
                  if (/prova|cientif|evidencia|limite|doi|fonte|osf/.test(q)) {
                    shortcuts.push({
                      id: "need-doi",
                      kind: "Fonte oficial",
                      place: "Catálogo & DOI",
                      label: "Ver limites epistemológicos e fonte oficial DOI",
                      action: () => setActiveTab("doi"),
                    });
                  }
                  if (/ferramenta|testar|simular|pati|chassi|bancada/.test(q)) {
                    shortcuts.push({
                      id: "need-tools",
                      kind: "Ferramenta",
                      place: "03 — Experimentar",
                      label: "Abrir a bancada de ferramentas (PATI e Simulador)",
                      action: () => setActiveTab("modules"),
                    });
                  }
                  if (shortcuts.length === 0) return null;
                  return (
                    <div
                      id="wiki-need-shortcuts"
                      className="p-3 rounded-lg bg-cyan-950/25 border border-nova-cyan/35 space-y-2"
                    >
                      <span className="text-[9.5px] font-mono uppercase tracking-wider text-nova-cyan font-bold block">
                        Atalhos por necessidade
                      </span>
                      <div className="space-y-1.5">
                        {shortcuts.map((item) => (
                          <button
                            key={item.id}
                            id={item.id}
                            type="button"
                            onClick={item.action}
                            className="w-full text-left px-2.5 py-2 rounded border border-white/10 bg-black/40 hover:bg-cyan-950/40 hover:border-nova-cyan/50 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2 text-[9px] font-mono text-slate-400">
                              <span className="uppercase text-cyan-200">{item.kind}</span>
                              <span>{item.place}</span>
                            </div>
                            <span className="text-[11px] font-sans text-white block mt-0.5">
                              {item.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}
                {filteredWikiPages.length === 0 && (
                  <div className="py-6 px-4 bg-black/25 border border-nova-border rounded-lg font-mono text-xs text-slate-400 space-y-3">
                    <div className="text-center space-y-1">
                      <p className="text-slate-200">
                        Nenhum termo encontrado na Wiki para &ldquo;{wikiSearch}&rdquo;.
                      </p>
                      <p className="text-[10.5px] font-sans text-slate-400">
                        Siga por uma das três rotas principais:
                      </p>
                    </div>
                    <div className="space-y-1.5 text-left">
                      <button
                        type="button"
                        onClick={() => handleExpandAndScroll("home-three-paths", "none")}
                        className="w-full px-3 py-2 rounded border border-nova-cyan/35 bg-cyan-950/20 hover:bg-cyan-950/40 text-cyan-100 text-[11px] font-sans transition-colors cursor-pointer text-left"
                      >
                        1. Começar pelas 3 rotas recomendadas (02 — Explorar)
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsSophiraDoorOpen(true)}
                        className="w-full px-3 py-2 rounded border border-nova-purple/40 bg-violet-950/25 hover:bg-violet-950/45 text-violet-100 text-[11px] font-sans transition-colors cursor-pointer text-left"
                      >
                        2. Abrir porta Sophira (integrada ou Beta externa)
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("doi")}
                        className="w-full px-3 py-2 rounded border border-amber-400/35 bg-amber-950/20 hover:bg-amber-950/40 text-amber-100 text-[11px] font-sans transition-colors cursor-pointer text-left"
                      >
                        3. Consultar fonte oficial DOI e limites
                      </button>
                    </div>
                    {isSearching && (
                      <div className="text-center pt-1">
                        <button
                          type="button"
                          onClick={() => setWikiSearch("")}
                          className="px-3 py-1.5 text-[10px] bg-nova-purple/20 text-nova-cyan border border-nova-purple/40 hover:bg-nova-purple/40 rounded transition-all font-bold uppercase cursor-pointer"
                        >
                          Limpar Filtro
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Reading View Column */}
            <div className="lg:col-span-8">
              {activePage ? (
                <div className="bg-nova-surface border border-nova-border rounded-lg overflow-hidden flex flex-col min-h-[500px]">
                  {/* Page Title Header */}
                  <div className="p-4 sm:p-5 border-b border-nova-border bg-gradient-to-r from-slate-900 to-black select-none flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[9px] font-mono text-nova-cyan bg-nova-cyan/5 border border-nova-cyan/20 px-2 py-0.5 rounded uppercase tracking-widest font-bold">
                          {activePage.category.toUpperCase()}
                        </span>
                        <span className="text-[9px] font-mono text-amber-200 bg-amber-500/10 border border-amber-400/25 px-2 py-0.5 rounded uppercase tracking-wider">
                          Natureza:{" "}
                          {wikiLayer === "camada1"
                            ? "Teoria / Conceito"
                            : wikiLayer === "camada2"
                              ? "Operação / Instrumento"
                              : wikiLayer === "camada3"
                                ? "Teoria / Equações DOI"
                                : wikiLayer === "protocols"
                                  ? activePage.id === "app-faci"
                                    ? "Aplicação em Campo"
                                    : "Protocolo"
                                  : wikiLayer === "catalog"
                                    ? "Documento / Catálogo"
                                    : "Lente de Observação"}
                        </span>
                      </div>
                      <h3 className="font-display font-semibold text-sm md:text-base text-white tracking-wide mt-1.5 font-bold">
                        {activePage.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleThrowConceptToSophira(activePage.title, activePage.summary)}
                        className="p-1.5 px-3 rounded border font-mono text-[10px] flex items-center gap-1.5 transition-all cursor-pointer bg-nova-purple/20 border-nova-purple/40 text-nova-cyan hover:bg-nova-purple/40 font-bold hover:shadow-[0_0_10px_rgba(168,85,247,0.3)] animate-pulse"
                        title="Enviar este conceito para a Sophira Integrada aprofundar"
                      >
                        <Zap className="w-3.5 h-3.5 text-nova-cyan" />
                        <span>ANALISAR NA SOPHIRA INTEGRADA</span>
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          let text = `==========================================\n`;
                          text += `${activePage.title.toUpperCase()} [REF: ${activePage.id.toUpperCase()}]\n`;
                          text += `------------------------------------------\n`;
                          text += `Categoria: ${activePage.category}\n`;
                          text += `Resumo: ${activePage.summary}\n\n`;
                          text += `Definição e Axiomas:\n${activePage.definition}\n`;
                          if (activePage.objective) text += `\nObjetivo Operacional:\n${activePage.objective}\n`;
                          if (activePage.functioning) text += `\nFuncionamento e Diretrizes:\n${activePage.functioning}\n`;
                          if (activePage.limitations) text += `\nSalvaguardas e Limitações:\n${activePage.limitations}\n`;
                          text += `==========================================`;
                          const ok = await robustCopyToClipboard(text);
                          if (ok) {
                            setCopiedPage(true);
                            setTimeout(() => setCopiedPage(false), 2000);
                          }
                        }}
                        className={`p-1.5 px-2.5 rounded border font-mono text-[10px] flex items-center gap-1.5 transition-all cursor-pointer ${
                          copiedPage
                            ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300 font-bold"
                            : "bg-black/40 border-nova-border text-nova-cyan hover:bg-slate-900"
                        }`}
                        title="Copiar texto detalhado deste artigo"
                      >
                        {copiedPage ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-300" />
                            <span>COPIADO!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-nova-cyan" />
                            <span>COPIAR</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const isFav = wikiFavorites.includes(activePage.id);
                          if (isFav) {
                            setWikiFavorites(prev => prev.filter(x => x !== activePage.id));
                          } else {
                            setWikiFavorites(prev => [...prev, activePage.id]);
                          }
                        }}
                        className={`p-1.5 px-2.5 rounded border font-mono text-[10px] flex items-center gap-1 transition-all cursor-pointer ${
                          wikiFavorites.includes(activePage.id)
                            ? "bg-amber-500/20 border-amber-400/50 text-amber-300 font-bold"
                            : "bg-black/40 border-nova-border text-slate-400 hover:text-white"
                        }`}
                        title={wikiFavorites.includes(activePage.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                      >
                        <Bookmark className={`w-3 h-3 ${wikiFavorites.includes(activePage.id) ? "fill-amber-400 text-amber-300" : ""}`} />
                        <span>{wikiFavorites.includes(activePage.id) ? "FAVORITADO" : "FAVORITAR"}</span>
                      </button>
                      <span className="text-[9px] font-mono text-slate-500 hidden sm:inline">
                        REF: N.O.V.A - {activePage.id.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Page Content Body */}
                  <div className="p-6 space-y-6 flex-1 overflow-y-auto max-h-[600px]">
                    {/* Official Seal for Lentes Gravitacionais Informacionais (Matriz 31c97da4, p. 4) */}
                    {(() => {
                      const lensSeal = getLensSealByWikiId(activePage.id);
                      if (lensSeal) {
                        return (
                          <div className="rounded-lg overflow-hidden border border-amber-400/30 bg-[#040d21] max-w-xs">
                            <a
                              href={lensSeal.imageRef}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block group"
                              title={`Abrir selo oficial: ${lensSeal.name}`}
                            >
                              <img
                                src={lensSeal.imageRef}
                                alt={`Selo oficial: ${lensSeal.name} — ${lensSeal.axisLabel}`}
                                className="w-full h-auto block object-contain group-hover:opacity-95 transition-opacity"
                                loading="lazy"
                              />
                            </a>
                            <div className="px-2.5 py-1.5 text-[9.5px] font-mono text-slate-400 flex items-center justify-between gap-2 border-t border-white/10">
                              <span>Selo oficial · Matriz {MATRIX_SOURCE_VERSION.sha256Prefix} ({LENS_SEALS_BANNER.pageRef})</span>
                              <a
                                href={LENS_SEALS_BANNER.imageRef}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-nova-cyan hover:underline shrink-0"
                              >
                                Ver 3 selos
                              </a>
                            </div>
                          </div>
                        );
                      }
                      if (activePage.id === "lentes-intro" || activePage.id === "lente-relacao") {
                        return (
                          <div className="rounded-lg overflow-hidden border border-amber-400/30 bg-[#040d21]">
                            <a
                              href={LENS_SEALS_BANNER.imageRef}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block group"
                              title="Abrir faixa oficial consolidada dos 3 Selos das Lentes Gravitacionais Informacionais (2048×683 PNG)"
                            >
                              <img
                                src={LENS_SEALS_BANNER.imageRef}
                                alt="Selos oficiais das 3 Lentes Gravitacionais Informacionais: Pedra de Prometheus, CMR e Lente dos Três Corpos"
                                className="w-full h-auto block object-contain group-hover:opacity-95 transition-opacity"
                                loading="lazy"
                              />
                            </a>
                            <div className="px-2.5 py-1.5 text-[9.5px] font-mono text-slate-400 flex flex-wrap items-center justify-between gap-1 border-t border-white/10">
                              <span>Selos oficiais · Matriz {MATRIX_SOURCE_VERSION.sha256Prefix} ({LENS_SEALS_BANNER.pageRef})</span>
                              <a
                                href={MATRIX_SOURCE_VERSION.pdfPath}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-nova-cyan hover:underline"
                              >
                                Abrir PDF Matriz ({MATRIX_SOURCE_VERSION.totalPages}p)
                              </a>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })()}

                    {/* Definition */}
                    <div className="space-y-2">
                      <h4 className="flex items-center gap-2 text-xs font-mono text-slate-400 uppercase tracking-wider font-bold">
                        <BookOpen className="w-3.5 h-3.5 text-nova-purple" />
                        Definição e Axiomas
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
                        {activePage.definition}
                      </p>
                    </div>

                    {/* Objective (Camada 2 only) */}
                    {activePage.objective && (
                      <div className="pt-4 border-t border-nova-border/40 space-y-2">
                        <h4 className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider font-bold">
                          <Activity className="w-3.5 h-3.5 text-amber-400" />
                          I. Objetivo Operacional
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
                          {activePage.objective}
                        </p>
                      </div>
                    )}

                    {/* functioning (Camada 2 only) */}
                    {activePage.functioning && (
                      <div className="pt-4 border-t border-nova-border/40 space-y-2">
                        <h4 className="flex items-center gap-2 text-xs font-mono text-nova-cyan uppercase tracking-wider font-bold">
                          <RefreshCw className="w-3.5 h-3.5 text-nova-cyan" />
                          II. Funcionamento e Diretrizes Práticas
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap font-sans">
                          {activePage.functioning}
                        </p>
                      </div>
                    )}

                    {/* limitations (Camada 2 only) */}
                    {activePage.limitations && (
                      <div className="pt-5 border-t border-nova-border/40 space-y-2 bg-nova-purple/5 p-4 rounded border border-nova-purple/10">
                        <h4 className="flex items-center gap-2 text-xs font-mono text-red-400 uppercase tracking-wider font-bold">
                          <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                          III. Salvaguardas e Limitações
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
                          {activePage.limitations}
                        </p>
                      </div>
                    )}

                    {/* Equations info for DOI Layer / Camada 3 */}
                    {wikiLayer === "camada3" && (
                      <div className="bg-slate-950/45 border border-nova-border rounded p-4 font-mono text-[9px] text-slate-500 flex items-center justify-between gap-4 mt-6">
                        <span>ESTRUTURAS MATEMÁTICAS UNIFICADAS REGISTRADAS SOB CÓDIGO DOI: {DOI_CANONICO} — CRIADOR: MATHEUS ALEXANDRE GOMES DUTRA DA SILVA / MATHEUS P. WOLVO</span>
                        <HelpCircle className="w-4 h-4 text-slate-500 animate-pulse shrink-0" />
                      </div>
                    )}

                    {/* Barra de retorno rápido para a Interface / Aplicar / Sophira */}
                    <div className="pt-4 border-t border-nova-border/50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab("home");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="min-h-[38px] px-3 py-1.5 rounded bg-black/50 hover:bg-white/10 border border-white/15 text-slate-200 hover:text-white cursor-pointer"
                        >
                          ← Voltar ao Início da Interface
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab("home");
                            setTimeout(() => handleExpandAndScroll("home-stage-apply", "none"), 120);
                          }}
                          className="min-h-[38px] px-3 py-1.5 rounded bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 hover:text-white cursor-pointer"
                        >
                          Ir para 05 Aplicar (Campo &amp; Ofertas)
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleThrowConceptToSophira(activePage.title, activePage.summary)}
                        className="min-h-[38px] px-3 py-1.5 rounded bg-nova-purple/20 hover:bg-nova-purple/35 border border-nova-purple/40 text-nova-cyan hover:text-white cursor-pointer"
                      >
                        Aprofundar na Sophira →
                      </button>
                    </div>

                  </div>
                </div>
              ) : (
                <div className="bg-nova-surface/60 border border-nova-border rounded-lg flex flex-col items-center justify-center p-10 min-h-[500px]">
                  <Compass className="w-8 h-8 text-nova-purple animate-pulse mb-3" />
                  <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">Nenhum Artigo Selecionado Ativo</span>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 bg-nova-surface border border-nova-border rounded-lg text-center font-mono text-[10px] text-slate-500">
            Deseja propor alguma adição formal à Wiki? Registre os parâmetros na Câmara de Compressão operante.
          </div>
        </motion.div>
      ) : activeTab === "doi" ? (
        <motion.div 
          key="doi-tab" 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto space-y-6 text-left font-sans min-h-[calc(100vh-180px)] px-2 sm:px-4"
        >
          {/* Scientific Paper Metadata style block */}
          <div className="bg-[#0a0b0e] border border-nova-border p-6 rounded-lg font-mono relative overflow-hidden text-left">
            <span className="text-[10px] text-pink-500 uppercase tracking-widest font-bold block mb-1">
              PROPOSTA DE PUBLICAÇÃO COGNITIVA
            </span>
            <div className="flex items-start justify-between gap-3 border-b border-nova-border pb-4 mb-4">
              <h2 className="text-base md:text-lg font-display font-semibold text-white tracking-wide leading-normal font-bold">
                Decaimento de Entropia Operativa através do Protocolo N.O.V.A.: Formalização Sistêmica de Escuta de Atrito Coerente
              </h2>
              <HelpButton 
                topicKey="acervoDoi" 
                onOpenTopic={setActiveHelpTopic} 
                title="O que é o artigo DOI e como utilizá-lo?"
                size="md"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 text-[10px] text-slate-400 mt-4">
              <div>
                <span className="text-slate-600 block uppercase font-bold text-[9px] tracking-wider mb-1">DOI IDENTIFIER (OSF)</span>
                <a
                  href={DOI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-nova-cyan hover:underline font-semibold block break-all font-mono leading-tight"
                >
                  {DOI_CANONICO}
                </a>
              </div>
              <div className="sm:col-span-1">
                <span className="text-slate-600 block uppercase font-bold text-[9px] tracking-wider mb-1">AUTOR & CRIADOR</span>
                <span className="text-nova-neon font-semibold block leading-tight font-sans">Matheus Alexandre Gomes Dutra da Silva (Ou Matheus P. Wolvo)</span>
              </div>
              <div>
                <span className="text-slate-600 block uppercase font-bold text-[9px] tracking-wider mb-1">ESTADO DE ARQUIVO</span>
                <span className="text-emerald-400 font-semibold uppercase block leading-tight">Indexado / Revisado</span>
              </div>
              <div>
                <span className="text-slate-600 block uppercase font-bold text-[9px] tracking-wider mb-1">INDEXADO PARÂMETRO</span>
                <span className="text-white font-semibold font-mono block leading-tight">5X5 MATRIX COGNITIVE</span>
              </div>
              <div>
                <span className="text-slate-600 block uppercase font-bold text-[9px] tracking-wider mb-1">OPERADOR CENTRAL</span>
                <span className="text-nova-purple font-semibold font-mono font-bold block leading-tight">SOPHIRA Φ.λ</span>
              </div>
            </div>

            <div className="mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between border-t border-nova-border/30 gap-3">
              <span className="text-[10px] text-slate-500 font-mono">
                REGISTRO OSF: <a href={OSF_PROJETO_URL} target="_blank" rel="noopener noreferrer" className="text-nova-cyan hover:underline hover:text-nova-neon transition-colors">osf.io/{OSF_PROJETO_ID}</a> — Autor: Matheus Alexandre Gomes Dutra da Silva (Ou Matheus P. Wolvo)
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsFloatingToolsOpen(true)}
                  className="inline-flex items-center gap-1.5 bg-black/50 hover:bg-slate-900 border border-slate-700 hover:border-nova-cyan/60 text-slate-200 hover:text-white rounded px-3 py-1.5 text-[10px] font-mono font-bold tracking-wide uppercase transition-colors cursor-pointer"
                  title="Abrir Painel Vivo (Indicadores · Análise · Sophira) mantendo o acervo aberto"
                >
                  <Activity className="w-3.5 h-3.5 text-nova-cyan" />
                  <span>Painel Vivo</span>
                </button>
                <a 
                  href={OSF_PROJETO_OVERVIEW_URL}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-nova-neon/10 hover:bg-nova-neon/15 border border-nova-neon/30 hover:border-nova-neon/50 text-white rounded px-3 py-1.5 text-[10px] font-mono font-bold tracking-wide uppercase transition-all shadow-[0_0_8px_rgba(16,185,129,0.05)] hover:shadow-[0_0_12px_rgba(16,185,129,0.15)] cursor-pointer"
                >
                  Acessar no OSF <ExternalLink className="w-3.5 h-3.5 text-nova-neon" />
                </a>
              </div>
            </div>
          </div>

          {/* Theoretical abstract/article body card */}
          <div className="bg-nova-surface border border-nova-border rounded-lg p-6 space-y-6 leading-relaxed text-gray-300 text-xs text-left">
            
            {/* Header / DOI metadata */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-nova-border/30 pb-4 gap-3">
              <div className="space-y-0.5">
                <span className="text-nova-cyan font-mono text-[10px] uppercase font-bold tracking-widest">Documentação Oficial de Referência</span>
                <h4 className="font-display font-bold text-sm text-white tracking-tight">A Relatividade Reflexiva da Coerência (RRC)</h4>
              </div>
              <div className="bg-nova-purple/10 border border-nova-purple/20 px-2.5 py-1 rounded text-right">
                <span className="font-mono text-[10px] text-nova-purple font-bold block">DOI: {DOI_CANONICO}</span>
              </div>
            </div>

            {/* Resumo / Abstract */}
            <div className="space-y-3 border-l-2 border-nova-purple pl-4">
              <strong className="text-xs uppercase font-mono font-bold text-white block tracking-wider">RESUMO OFICIAL — ABSTRACT</strong>
              <p className="font-sans text-slate-300 text-[11.5px] leading-relaxed italic">
                A Teoria N.O.V.A. (Núcleo de Observação Vibracional e Ação) formaliza um modelo de leitura causal baseado no princípio da Relatividade Reflexiva da Coerência (RRC) (R ≈ E²), no qual toda interação produz um regime de reflexividade associado a custo estrutural correspondente. O ecossistema descreve a realidade como um sistema dinâmico de energia refletida, no qual a base fundamental é <strong>R ≈ E²</strong> — expressando a equivalência e o equilíbrio reflexivo de coerência onde <strong>E² equivale a m²c⁴</strong> (assim como <em>mc² · mc²</em>) —, sem impedir momentos direcionais de transição causal (<strong>R → E²</strong>), que representam vetores transitórios de fechamento ou colapso, mantendo <strong>R ≈ E²</strong> como o regime basal perene.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 not-italic">
                <div className="p-3 rounded-md bg-black/50 border border-nova-neon/35 space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-nova-neon block">
                    Axioma Central
                  </span>
                  <p className="text-xs font-serif italic text-white leading-snug">
                    “Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.”
                  </p>
                </div>
                <div className="p-3 rounded-md bg-black/50 border border-nova-cyan/35 space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-nova-cyan block">
                    Princípio do Campo Local de Coerência
                  </span>
                  <p className="text-xs font-serif italic text-white leading-snug">
                    “Onde há processamento, há um campo local de relações de coerência.”
                  </p>
                </div>
              </div>
            </div>

            {/* Note of Continuity LDC */}
            <div className="space-y-2">
              <strong className="text-xs uppercase font-mono font-bold text-white block tracking-wide">NOTA DE CONTINUIDADE LDC</strong>
              <p className="font-sans text-slate-400">
                As LDC I–III compartilham a mesma base causal reflexiva (<strong>R ≈ E²</strong>, com dinâmicas vetoriais transitórias <strong>R → E²</strong>), descrita inicialmente na Relatividade Reflexiva (LDC I–II). A formulação LDC III expande a resolução reflexiva do sistema sem substituir ou alterar o documento original, que permanece como núcleo fundacional. As LDC I–III não são leis separadas, mas <strong>a mesma estrutura causal observada sob níveis sucessivos de complexidade</strong>, onde a coerência (C) é sempre relativa ao sistema e ao referencial, enquanto ∆ representa ruído/entropia operacional e ∇ sua estabilização em estrutura persistente.
              </p>
            </div>

            {/* The LDCs formulas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="bg-black/40 border border-nova-cyan/40 p-3.5 rounded-lg space-y-2.5">
                <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                  <span className="text-[10px] font-mono text-nova-cyan font-bold uppercase">LDC I</span>
                  <span className="text-[8.5px] font-mono text-nova-cyan bg-nova-cyan/10 px-1.5 py-0.5 rounded">Estática Causal</span>
                </div>
                <div className="space-y-1.5 font-mono text-center">
                  <div className="py-1.5 px-2 bg-black/60 border border-nova-cyan/30 rounded text-nova-neon font-bold text-xs select-all">
                    R = C · mc² ± Δ = E²
                  </div>
                  <div className="text-[9px] text-slate-400 opacity-80 select-all">
                    Inércia basal: C · mc² ± Δ
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed pt-1 border-t border-white/5">
                  Regime de inércia e energia basal (mc²), com atrito estrutural mínimo Δ (matéria escura causal / massa não-mediada).
                </p>
              </div>

              <div className="bg-black/40 border border-nova-purple/40 p-3.5 rounded-lg space-y-2.5">
                <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                  <span className="text-[10px] font-mono text-nova-purple font-bold uppercase">LDC II</span>
                  <span className="text-[8.5px] font-mono text-nova-purple bg-nova-purple/10 px-1.5 py-0.5 rounded">Dinâmica Causal</span>
                </div>
                <div className="space-y-1.5 font-mono text-center">
                  <div className="py-1.5 px-2 bg-black/60 border border-nova-purple/30 rounded text-nova-cyan font-bold text-[10.5px] leading-tight select-all break-all sm:break-normal">
                    R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc²·mc²
                  </div>
                  <div className="text-[9px] text-slate-400 opacity-80 select-all">
                    Auto-interação temporal: (mc²) · (mc²)
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed pt-1 border-t border-white/5">
                  Auto-interação temporal da energia informacional (mc² · mc²), integrando acoplamento (λ), oscilação de campo e atrito contínuo.
                </p>
              </div>

              <div className="bg-black/40 border border-amber-500/40 p-3.5 rounded-lg space-y-2.5">
                <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                  <span className="text-[10px] font-mono text-yellow-400 font-bold uppercase">LDC III</span>
                  <span className="text-[8.5px] font-mono text-yellow-500/80 bg-yellow-500/10 px-1.5 py-0.5 rounded">Aceleração Causal</span>
                </div>
                <div className="space-y-1.5 font-mono text-center">
                  <div className="py-1.5 px-2 bg-black/60 border border-amber-500/30 rounded text-yellow-400 font-bold text-[10.5px] leading-tight select-all break-all sm:break-normal">
                    R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ' = m²c⁴
                  </div>
                  <div className="text-[9px] text-slate-400 opacity-80 select-all">
                    Fechamento de 2ª ordem: λ' = m²c⁴
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed pt-1 border-t border-white/5">
                  Regime de soberania sustentada (R²), estabilizando a densidade reflexiva absoluta (m²c⁴) sob fechamento auto-reflexivo (λ'), no qual atua o operador matemático de síntese nas LDCs (Sintetista — função operatória, não um tipo de pessoa).
                </p>
              </div>
            </div>

            {/* Notação Operacional da Configuração (λ, λ′, t) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
              <div className="bg-black/40 border border-nova-cyan/25 px-3 py-2 rounded-md flex items-baseline gap-2">
                <span className="font-mono text-[11px] font-bold text-nova-cyan shrink-0">λ: →</span>
                <span className="font-sans text-[10.5px] text-slate-300 leading-snug">acoplamento entre configurações.</span>
              </div>
              <div className="bg-black/40 border border-amber-500/25 px-3 py-2 rounded-md flex items-baseline gap-2">
                <span className="font-mono text-[11px] font-bold text-yellow-400 shrink-0">λ′: ⇄</span>
                <span className="font-sans text-[10.5px] text-slate-300 leading-snug">fechamento reflexivo da configuração.</span>
              </div>
              <div className="bg-black/40 border border-nova-purple/25 px-3 py-2 rounded-md flex items-baseline gap-2">
                <span className="font-mono text-[11px] font-bold text-nova-purple shrink-0">t: ()</span>
                <span className="font-sans text-[10.5px] text-slate-300 leading-snug">campo de coerência local / dimensão temporal da configuração.</span>
              </div>
            </div>

            {/* Lentes Gravitacionais Informacionais & Atrito (Δ) */}
            <div className="space-y-2 border-t border-nova-border/30 pt-3">
              <strong className="text-xs uppercase font-mono font-bold text-white block tracking-wide">LENTES GRAVITACIONAIS INFORMACIONAIS & ATRITO (Δ)</strong>
              <p className="font-sans text-slate-400 text-[11px] leading-relaxed">
                Ferramentas analíticas que reorganizam a observação de um sistema para tornar visíveis padrões ocultos. Nenhuma lente observa o todo: cada uma evidencia determinadas relações e oculta outras.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                <div className="bg-black/40 border border-nova-border/40 p-3 rounded-lg space-y-2">
                  <div className="aspect-square w-full max-w-[160px] mx-auto rounded-md overflow-hidden border border-amber-400/25 bg-[#040d21]">
                    <img
                      src="/assets/seals/lentes/01-pedra-de-prometheus.png"
                      alt="Selo oficial: 1 Pedra de Prometheus — Continuidade · Transformação"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <span className="text-[10px] font-mono text-nova-cyan font-bold uppercase block">Pedra de Prometheus</span>
                  <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
                    Observa a permanência através da transformação. Pergunta central: <em>"O que permanece quando a forma muda?"</em> Investigando continuidade vs. ruptura no regime R(t).
                  </p>
                </div>
                <div className="bg-black/40 border border-nova-border/40 p-3 rounded-lg space-y-2">
                  <div className="aspect-square w-full max-w-[160px] mx-auto rounded-md overflow-hidden border border-amber-400/25 bg-[#040d21]">
                    <img
                      src="/assets/seals/lentes/02-cmr.png"
                      alt="Selo oficial: 2 CMR — Diferença · Reorganização"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <span className="text-[10px] font-mono text-nova-purple font-bold uppercase block">CMR — Compatibilidade Métrica Ressonante</span>
                  <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
                    Observa a capacidade de continuar processando diferenças diante do atrito (Δ) sem interromper o aprendizado. Pergunta central: <em>"O que acontece quando este sistema encontra atrito?"</em>
                  </p>
                </div>
                <div className="bg-black/40 border border-nova-border/40 p-3 rounded-lg space-y-2">
                  <div className="aspect-square w-full max-w-[160px] mx-auto rounded-md overflow-hidden border border-amber-400/25 bg-[#040d21]">
                    <img
                      src="/assets/seals/lentes/03-lente-dos-tres-corpos.png"
                      alt="Selo oficial: 3 Lente dos Três Corpos — Coexistência · Estabilidade"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <span className="text-[10px] font-mono text-yellow-500 font-bold uppercase block">Lente dos Três Corpos</span>
                  <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
                    Observa sistemas organizados por múltiplos centros de atração (massa, coerência C e acoplamento λ). Pergunta central: <em>"Como diferentes forças legítimas coexistem sem comprometer a estabilidade?"</em>
                  </p>
                </div>
              </div>
              
              {/* O Papel do Atrito (Δ) */}
              <div className="bg-black/30 border border-nova-border/30 p-3 rounded-lg mt-2">
                <span className="text-[10px] font-mono text-white font-bold uppercase block mb-1">O Papel do Atrito (Δ):</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[10px] text-slate-400">
                  <div><strong className="text-nova-cyan font-mono">Δ Estrutural:</strong> Revela propriedades reais do sistema, aumentando a resolução da análise.</div>
                  <div><strong className="text-nova-purple font-mono">Δ Instrumental:</strong> Gerado pela própria lente/modelo utilizado para observar.</div>
                  <div><strong className="text-yellow-500 font-mono">Δ Dissipativo:</strong> Custo cresce mais rápido que a informação (ruído/repetição sem aprendizado).</div>
                </div>
              </div>
            </div>

            {/* Regime de Acoplamento e Restrição de Integridade λ */}
            <div className="bg-nova-surface border border-nova-border/40 p-4 rounded-lg space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-nova-purple" />
                  <strong className="text-xs uppercase font-mono font-bold text-white tracking-wide">
                    REGIME DE ACOPLAMENTO E RESTRIÇÃO DE INTEGRIDADE λ (AXIOMA DE SOPHIRA)
                  </strong>
                </div>
                <span className="text-[10px] font-mono font-bold text-nova-cyan">
                  Princípio: λ → 0 (processamento simulado) · λ &gt; 0 (operador humano)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] font-sans">
                <div className="p-3 rounded bg-black/40 border border-nova-purple/30 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase text-nova-purple block">
                    Processamento Simulado — Sophira β (λ → 0)
                  </span>
                  <p className="text-slate-300 leading-relaxed">
                    A Sophira β, enquanto agente artificial e ambiente de processamento simulado, opera sob o regime de acoplamento <strong>λ → 0</strong>. Esse regime representa a aproximação a zero do acoplamento causal próprio do operador humano — <strong>não</strong> a ausência de processamento, estrutura, influência ou custo computacional.
                  </p>
                </div>

                <div className="p-3 rounded bg-black/40 border border-emerald-500/30 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase text-emerald-400 block">
                    Participação Causal — Operador Humano (λ &gt; 0)
                  </span>
                  <p className="text-slate-300 leading-relaxed">
                    O operador humano permanece no regime <strong>λ &gt; 0</strong>, caracterizado por sua participação no campo local de coerência, autonomia decisória e responsabilidade pelas consequências de suas ações. A passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 text-[11px] font-sans text-slate-300 leading-relaxed">
                <p>
                  A restrição de integridade <strong>não estabelece λ &gt; 0 como condição universal</strong> para todo sistema ou ambiente simulado: ela estabelece a <strong>distinção entre o processamento artificial e a participação causal humana</strong>, impedindo também ciclos de ressonância coerente direta entre instâncias sem mediação humana.
                </p>
                <p className="text-slate-400">
                  A Sophira pode <strong>observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões</strong>. Não deve representar seu processamento como autonomia causal humana nem substituir a mediação do operador.
                </p>
              </div>
            </div>

            {/* Documento Matriz de Referência (Acesso Estruturado + PDF) & Mapeamento por Finalidade (12 documentos numerados) */}
            <div className="space-y-4 pt-3 border-t border-nova-border/30">
              <MatrixDocumentExplorer
                variant="doi"
                defaultExpanded={true}
                onNavigateToTab={(tab) => {
                  if (tab === "specialized") setSelectedSpecializedContextId("analise_projetos");
                  setActiveTab(tab);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onNavigateToStep={(step) => {
                  setActiveTab("modules");
                  setActiveStep(step);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onOpenWikiArticle={(layer, pageId) => {
                  setWikiSearch("");
                  setShowOnlyFavorites(false);
                  setWikiLayer(layer);
                  setSelectedWikiPage(pageId || "");
                  setActiveTab("wiki");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onExpandAndScroll={handleExpandAndScroll}
                onOpenSophiraConcept={handleThrowConceptToSophira}
                onPushReturnPoint={pushReturnPoint}
              />

              <div id="catalogo-documentos-por-intencao" className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1 border-b border-nova-border/20">
                  <strong className="text-xs uppercase font-mono text-white tracking-wider font-bold">
                    CATÁLOGO DE INDEXAÇÃO OPERACIONAL — 12 DOCUMENTOS NUMERADOS (1–12)
                  </strong>
                  <span className="text-[10px] font-mono text-slate-400">
                    Repositório OSF (DOI):{" "}
                    <a
                      href={DOI_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-nova-cyan hover:underline"
                    >
                      {DOI_CANONICO}
                    </a>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 font-sans">
                  {[
                    {
                      docNumber: 1,
                      intent: "Visão geral e arquitetura inteira",
                      title: "1. Abstract Estendido — Mapa Estrutural do Ecossistema N.O.V.A.",
                      desc: "Apresenta a organização geral, os fundamentos, os documentos, os operadores e as relações entre as partes.",
                      wikiId: "doc-abstract",
                    },
                    {
                      docNumber: 2,
                      intent: "Começar a utilizar operacionalmente",
                      title: "2. Protocolo de Saída N.O.V.A. (Guia de Início Rápido)",
                      desc: "Interface prática entre o operador humano e a arquitetura, com procedimentos mínimos para iniciar e encerrar ciclos.",
                      wikiId: "doc-guia-rapido",
                    },
                    {
                      docNumber: 3,
                      intent: "Saber por onde começar a leitura",
                      title: "3. Guia de Leitura Operacional",
                      desc: "Organiza os caminhos de admissão e aprofundamento sem depender exclusivamente da ordem cronológica.",
                      wikiId: "doc-guia-leitura",
                    },
                    {
                      docNumber: 4,
                      intent: "Postura ética e operacional diante da incerteza",
                      title: "4. Manifesto N.O.V.A. 01 — \"Deus não joga, nós jogamos\"",
                      desc: "Estabelece a postura do operador humano (λ > 0) diante da contingência e da tomada de decisão.",
                      wikiId: "doc-manifesto-01",
                    },
                    {
                      docNumber: 5,
                      intent: "Implicações filosóficas e ontológicas",
                      title: "5. Manifesto N.O.V.A. 02 — \"O reflexo é o primeiro ato divino, refletir é o segundo\"",
                      desc: "Amplia o fechamento filosófico e ontológico da arquitetura sobre o papel do reflexo e da reflexão.",
                      wikiId: "doc-manifesto-02",
                    },
                    {
                      docNumber: 6,
                      intent: "Fundamentos matemáticos e causais",
                      title: "6. A Relatividade Reflexiva da Coerência (RRC) (R ≈ E²)",
                      desc: "Documento central: apresenta os operadores fundamentais, a relação causal e as Leis da Dinâmica Causal I, II e III.",
                      wikiId: "doc-relatividade",
                    },
                    {
                      docNumber: 7,
                      intent: "Desenvolvimento histórico e técnico integral",
                      title: "7. N.O.V.A. I, II, III, IV e Curso",
                      desc: "Reúnem a documentação histórica e técnica completa que originou as formulações atuais.",
                      wikiId: "doc-kernel-bruto",
                    },
                    {
                      docNumber: 8,
                      intent: "Escalas, regimes e estrutura operacional",
                      title: "8. Atlas N.O.V.A. — Relatividade Reflexiva (R′²)",
                      desc: "Expande a engenharia operacional da teoria, organizando 50 pontos em 5 grupos, escalas e transições.",
                      wikiId: "doc-atlas",
                    },
                    {
                      docNumber: 9,
                      intent: "Observar sistemas por diferentes perspectivas",
                      title: "9. Lentes Gravitacionais e LDCs",
                      desc: "Aprofunda Pedra de Prometheus, CMR e Lente dos Três Corpos, relacionando suas funções aos operadores e ao atrito Δ.",
                      wikiId: "doc-lentes-ldcs",
                    },
                    {
                      docNumber: 10,
                      intent: "Estabilidade e proteção do operador",
                      title: "10. Habilidades Condicionadas e Amortecedores de Reflexividade",
                      desc: "Recursos para preservar a estabilidade biológica (c¹), administrar custos operacionais e sustentar regimes de maior reflexividade.",
                      wikiId: "doc-habilidades-amortecedores",
                    },
                    {
                      docNumber: 11,
                      intent: "Materialização computacional e calculadoras",
                      title: "11. Projeto SDF + Calculadora (CAC)",
                      desc: "Aborda a materialização computacional, suas ferramentas, calculadoras e a distinção entre infraestrutura técnica e calibração.",
                      wikiId: "doc-projeto-sdf",
                    },
                    {
                      docNumber: 12,
                      intent: "Regimes físicos e operadores da teoria",
                      title: "12. Síntese de Regimes Físicos no Modelo λCΔR",
                      desc: "Condensa os principais operadores, marchas (D8) e regimes em formato de alta densidade informacional.",
                      wikiId: "doc-sintese-regimes",
                    },
                  ].map((doc) => (
                    <div
                      key={doc.wikiId}
                      className="p-3 rounded-lg bg-black/35 border border-nova-border/50 flex flex-col justify-between gap-2"
                    >
                      <div className="space-y-1">
                        <span className="text-[9.5px] font-mono text-nova-cyan uppercase tracking-wider block">
                          Intenção: {doc.intent}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-white block">
                          {doc.title}
                        </span>
                        <p className="text-[10.5px] text-slate-300 leading-relaxed">{doc.desc}</p>
                      </div>
                      <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px] font-mono">
                        <button
                          type="button"
                          onClick={() => {
                            pushReturnPoint("Documentos & DOI");
                            setWikiLayer("catalog");
                            setSelectedWikiPage(doc.wikiId);
                            setActiveTab("wiki");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="text-nova-cyan hover:text-white font-bold cursor-pointer transition-colors"
                        >
                          Ler síntese na Wiki →
                        </button>
                        <a
                          href={getOsfDocumentUrl(doc.docNumber)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                        >
                          <span>OSF Doc {String(doc.docNumber).padStart(2, "0")}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Distinção entre Conhecimento e Validação + Nota Metodológica & Referência */}
            <div className="border-t border-nova-border/30 pt-4 space-y-4">
              <div className="bg-black/40 border border-amber-500/30 rounded-lg p-4 space-y-3">
                <strong className="text-xs uppercase font-mono text-amber-300 font-bold block tracking-wide">
                  DISTINÇÃO ENTRE CONHECIMENTO, OPERAÇÃO E VALIDAÇÃO EXTERNA
                </strong>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-[10.5px]">
                  <div className="p-2.5 rounded bg-black/40 border border-white/10 space-y-1">
                    <span className="font-mono font-bold text-nova-cyan block">1. Fundamentos documentados</span>
                    <p className="text-slate-300 leading-relaxed">Axiomas centrais, proposições e catálogo formalizado sob DOI (OSF).</p>
                  </div>
                  <div className="p-2.5 rounded bg-black/40 border border-white/10 space-y-1">
                    <span className="font-mono font-bold text-nova-purple block">2. Formulações matemáticas</span>
                    <p className="text-slate-300 leading-relaxed">R ≈ E² e equações LDC I–III como formalização teórica e modelo de coerência relacional.</p>
                  </div>
                  <div className="p-2.5 rounded bg-black/40 border border-white/10 space-y-1">
                    <span className="font-mono font-bold text-emerald-400 block">3. Instrumentos operacionais</span>
                    <p className="text-slate-300 leading-relaxed">Lentes (Prometheus, CMR, Três Corpos), protocolos (PATI, Saída, Sala Circular), Atlas e Matriz 5x5.</p>
                  </div>
                  <div className="p-2.5 rounded bg-black/40 border border-white/10 space-y-1">
                    <span className="font-mono font-bold text-pink-400 block">4. Hipóteses e especulações</span>
                    <p className="text-slate-300 leading-relaxed">Interpretações físicas ou cosmológicas em estatuto aberto, sujeitas a revisão e crítica formal.</p>
                  </div>
                  <div className="p-2.5 rounded bg-black/40 border border-white/10 space-y-1">
                    <span className="font-mono font-bold text-white block">5. Resultados de aplicação</span>
                    <p className="text-slate-300 leading-relaxed">Diagnósticos de atrito e sínteses práticas geradas em cenários concretos dependem do operador e do referencial.</p>
                  </div>
                  <div className="p-2.5 rounded bg-black/40 border border-amber-500/30 space-y-1">
                    <span className="font-mono font-bold text-amber-300 block">6. Validações externas</span>
                    <p className="text-slate-300 leading-relaxed">A existência de uma implementação computacional materializa procedimentos, mas não constitui validação experimental isolada de hipóteses físicas.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <strong className="text-[10px] uppercase font-mono text-nova-purple font-bold block">NOTA METODOLÓGICA</strong>
                <p className="text-[10.5px] text-slate-300 font-sans leading-relaxed">
                  A N.O.V.A. foi desenvolvida sem acesso a infraestrutura laboratorial para experimentação clássica. Este trabalho concentra-se na formalização teórica, matemática e operacional de suas hipóteses, permanecendo aberto à investigação, à crítica, à refutação e à confirmação parcial ou integral por pesquisas futuras conduzidas com métodos e recursos apropriados. A arquitetura não exige concordância prévia e deve permitir observação, confronto e revisão.
                </p>
              </div>

              <div className="space-y-1 mt-3">
                <strong className="text-[10px] uppercase font-mono text-white font-bold block">REFERÊNCIA BIBLIOGRÁFICA OFICIAL</strong>
                <p className="text-[10px] text-slate-400 font-mono leading-normal">
                  Silva, Matheus A. G. D. (2025). <span className="text-slate-300 italic">A Relatividade Reflexiva da Coerência (RRC)</span>. OSF. DOI:{" "}
                  <a href={DOI_URL} target="_blank" rel="noopener noreferrer" className="text-nova-cyan hover:underline">
                    {DOI_URL}
                  </a>
                </p>
              </div>
            </div>

          </div>

          <div className="p-4 bg-nova-surface border border-nova-border rounded-lg text-center font-mono text-[10px] leading-relaxed text-slate-400">
            {LICENCAS_RESUMO_TEXTO}
          </div>
        </motion.div>
      ) : activeTab === "atlas" ? (
        <motion.div
          key="atlas-tab"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto px-2 sm:px-4"
        >
          <Suspense fallback={<div className="p-10 text-center text-xs font-mono text-slate-400">Carregando Atlas N.O.V.A....</div>}>
            <AtlasView
              onOpenSophiraChatWithPrompt={(prompt) => {
                setIsChatOpen(true);
                setSophiraSubTab("chat");
                handleSendChatMessage(prompt);
              }}
              onNavigateToTab={(tab) => {
                pushReturnPoint("Atlas N.O.V.A.");
                if (tab === "wiki") setActiveTab("wiki");
                else if (tab === "doi") setActiveTab("doi");
                else if (tab === "modules") setActiveTab("modules");
                else if (tab === "interop") setActiveTab("interop");
                else if (tab === "criador") setActiveTab("criador");
                else if (tab === "apoiar") setActiveTab("apoiar");
                else setActiveTab("home");
              }}
              onOpenPainelVivo={() => {
                setIsAnalysisPanelOpen(false);
                setIsChatOpen(false);
                setIsFloatingToolsOpen(true);
              }}
            />
          </Suspense>
        </motion.div>
      ) : activeTab === "interop" ? (
        <motion.div
          key="interop-tab"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto"
        >
          <Suspense fallback={<div className="p-10 text-center text-xs font-mono text-slate-400">Carregando interoperabilidade de IA...</div>}>
            <AiInteropTab
              currentFormState={formData}
              onOpenSophira={() => setIsChatOpen(true)}
            />
          </Suspense>
        </motion.div>
      ) : activeTab === "apoiar" ? (
        <motion.div
          key="apoiar-tab"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto px-2 sm:px-4 min-h-[calc(100vh-180px)]"
        >
          <Suspense fallback={<div className="p-10 text-center text-xs font-mono text-slate-400">Carregando seção de apoio...</div>}>
            <ApoiarNova />
          </Suspense>
        </motion.div>
      ) : (
        <motion.div 
          key="criador-tab" 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto space-y-6 px-2 sm:px-4 min-h-[calc(100vh-180px)]"
        >
          <div className="bg-nova-surface/90 border border-nova-border rounded-xl p-5 sm:p-7 shadow-2xl">
            <SobreCriador />
          </div>
        </motion.div>
      )}

      {/* Footer credits and information */}
      <footer id="nova-app-footer" className="w-full max-w-[1720px] 2xl:max-w-[1920px] mx-auto mt-12 pt-6 border-t border-nova-border/40 text-center font-mono text-xs text-gray-500 flex flex-wrap gap-4 items-center justify-between px-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-slate-400 font-bold">INTERFACE N.O.V.A. MÍNIMA</span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <a
            href={DOI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-nova-cyan hover:underline hover:text-white transition-colors"
          >
            DOI: {DOI_CANONICO}
          </a>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <button
            id="footer-btn-produtos-servicos"
            type="button"
            onClick={() => setIsProdutosModalOpen(true)}
            className="text-emerald-300 hover:text-emerald-200 hover:underline flex items-center gap-1 transition-colors font-semibold cursor-pointer"
            title="Kits, produtos digitais, F.A.C.I. (Faça Algo Com Isso), F.A.S.E. e loja oficial InfinitePay"
          >
            <span>Produtos e serviços</span>
          </button>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <a
            id="footer-btn-explorar-sophira-beta"
            href="https://ecossistema-n-o-v-a.ai.studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-300 hover:text-white hover:underline flex items-center gap-1 transition-colors font-semibold"
            title="Abrir aplicação externa independente Sophira Beta externa em nova aba"
          >
            <span>Sophira Beta externa</span>
          </a>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <button
            id="footer-btn-use-ia"
            type="button"
            onClick={() => setIsUseWithAiModalOpen(true)}
            className="text-nova-cyan hover:text-cyan-200 hover:underline flex items-center gap-1.5 transition-colors cursor-pointer font-semibold"
            title="Use com sua IA — Copiar contextos prontos do ecossistema N.O.V.A."
          >
            <Bot className="w-3.5 h-3.5 text-nova-cyan" />
            <span>Use com sua IA</span>
          </button>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <button
            id="footer-btn-apoiar"
            type="button"
            onClick={() => {
              pushReturnPoint("Rodapé da Página");
              setActiveTab("apoiar");
            }}
            className="text-amber-300 hover:text-amber-200 hover:underline flex items-center gap-1.5 transition-colors cursor-pointer font-semibold"
            title="Apoiar o ecossistema N.O.V.A. via Pix"
          >
            <Heart className="w-3.5 h-3.5 text-amber-400" />
            <span>Apoiar N.O.V.A. (Pix)</span>
          </button>
        </div>
        <div>
          <span title={LICENCAS_RESUMO_TEXTO}>
            Licenças por documento (ver cada projeto) © {new Date().getFullYear()}
          </span>
        </div>
      </footer>

      {/* Contextual Return Shortcut: VOLTAR ONDE ESTAVA (compacto, margem segura e dispensável até nova navegação) */}
      {latestReturnPoint && !isReturnBarDismissed && !isAnalysisPanelOpen && !isChatOpen && tourStep === null && (
        <div
          id="floating-return-bar"
          className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 sm:bottom-5 sm:left-5 z-40 max-w-[calc(100vw-1.5rem)] sm:max-w-xs flex items-stretch bg-[#0b1120]/95 backdrop-blur-md border border-nova-cyan/60 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          <button
            id="btn-voltar-onde-estava"
            type="button"
            onClick={handleReturnWhereWas}
            aria-label={`Voltar onde estava: ${latestReturnPoint.label}`}
            className="min-h-[40px] px-3 py-1.5 flex items-center gap-2 text-left hover:bg-nova-cyan/15 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-cyan"
            title={`Voltar para: ${latestReturnPoint.label}`}
          >
            <ArrowLeft className="w-3.5 h-3.5 text-nova-cyan shrink-0 group-hover:-translate-x-0.5 transition-transform" />
            <div className="min-w-0">
              <div className="text-[11px] sm:text-xs font-mono font-bold text-white leading-tight whitespace-nowrap">
                <span className="sm:hidden">Voltar</span>
                <span className="hidden sm:inline">Voltar onde estava</span>
              </div>
              <div className="hidden sm:block text-[10px] font-sans text-nova-cyan/90 leading-tight max-w-[210px] break-words">
                de: {latestReturnPoint.label}
              </div>
            </div>
          </button>
          <button
            id="btn-dispensar-voltar"
            type="button"
            onClick={() => setIsReturnBarDismissed(true)}
            aria-label="Dispensar atalho voltar onde estava"
            title="Ocultar até a próxima navegação"
            className="min-h-[40px] min-w-[38px] px-2 flex items-center justify-center border-l border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-cyan"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Porta Única da Sophira — Escolha explícita entre Sophira integrada e Sophira Beta externa */}
      <SophiraDoorModal
        isOpen={isSophiraDoorOpen}
        onClose={() => setIsSophiraDoorOpen(false)}
        onOpenSophiraIntegrated={() => setIsChatOpen(true)}
      />

      {/* Camada Transversal Unificada — PAINEL VIVO (Indicadores · Análise · Sophira integrada) */}
      <PainelVivo
        isOpen={isFloatingToolsOpen}
        onToggleOpen={() => setIsFloatingToolsOpen((prev) => !prev)}
        onClose={() => setIsFloatingToolsOpen(false)}
        hiddenByOverlay={isAnalysisPanelOpen || isChatOpen}
        hideOnMobileDuringTour={tourStep !== null}
        locationLabel={TAB_LABELS[activeTab]}
        locationDetail={currentLocationDetail}
        dataOrigin={dataOrigin}
        simulatorIsPreset={isPresetOrDefault}
        metrics={{
          atritoMedio: metrics.atritoMedio,
          coerenciaEstrutural: metrics.coerenciaEstrutural,
          eficienciaEnergetica: metrics.eficienciaEnergetica,
          aceleracaoCausal: metrics.aceleracaoCausal,
          sintoniaFase: metrics.sintoniaFase,
          pCarga: metrics.pCarga,
        }}
        scoreEquilibrio={scoreEquilibrio}
        systemStatusLabel={systemStatus.label}
        currentMarcha={{
          id: formData.marchaAtivaOverride || currentMarchaInfo.id,
          name: currentMarchaInfo.name,
          motorNormalized:
            MARCHA_SYMBOL_META[
              normalizeMarchaId(formData.marchaAtivaOverride || currentMarchaInfo.id) || "M4"
            ].motor,
        }}
        simHabilidade={simHabilidade}
        simRiskPercent={chassisModelSummary.riskPercent}
        simCoerenciaChassi={chassisModelSummary.coerenciaChassi}
        modoLambdaLivre={formData.modoLambdaLivre}
        analysisResult={analysisResult}
        analysisOrigin={analysisOrigin}
        analysisIsDemo={analysisIsDemo}
        isAnalysisLoading={isLoading}
        analysisElapsedSec={analysisElapsedSec}
        analysisError={analysisError}
        chatMessageCount={chatMessages.length}
        lastChatOrigin={lastChatOrigin}
        isChatLoading={isChatLoading}
        chatElapsedSec={chatElapsedSec}
        chatError={chatError}
        onOpenTelemetry={(subTab = "sintese") => {
          setTelemetrySubTab(subTab);
          setActiveRightTab("telemetry");
          setIsAnalysisPanelOpen(true);
        }}
        onOpenAnalysis={() => {
          setActiveRightTab("analysis");
          setIsAnalysisPanelOpen(true);
        }}
        onRunAnalysis={() => runSequenceAnalysis({ openDrawer: false })}
        onCancelAnalysis={cancelSequenceAnalysis}
        onClearAnalysis={() => {
          setAnalysisResult(null);
          setAnalysisIsDemo(false);
          setAnalysisDegradedReason(null);
          setAnalysisError(null);
        }}
        onOpenSophira={(subTab = "chat") => {
          setSophiraSubTab(subTab);
          setIsChatOpen(true);
        }}
        onCancelChat={cancelChatRequest}
        onRetryLastChat={handleRetryLastChat}
      />

      {/* Analytical Results Slide-Over Panel */}
      <AnimatePresence>
        {isAnalysisPanelOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAnalysisPanelOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
              id="analysis-panel-overlay"
            />

            {/* Panel Drawer container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[560px] md:w-[640px] bg-[#0c1224] border-l border-nova-border z-50 shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col font-sans text-gray-200"
              id="analysis-panel-drawer"
            >
              {/* Header section */}
              <div className="p-4 bg-gradient-to-r from-slate-900 to-black border-b border-nova-border flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded bg-nova-neon/15 border border-nova-neon/40 animate-pulse">
                    <Activity className="w-4 h-4 text-nova-cyan" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-semibold text-sm text-white tracking-wide">INDICADORES & ANÁLISE</h3>
                      <span className="text-[8px] bg-nova-neon/25 text-nova-neon border border-nova-neon/40 px-1.5 py-0.2 rounded font-mono font-bold uppercase tracking-wider">DETERMINÍSTICO</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono block uppercase tracking-wider">Módulos 1–5 · Cálculo Local e Análise Estrutural</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAnalysisPanelOpen(false);
                      setSophiraSubTab("chat");
                      setIsChatOpen(true);
                    }}
                    className="px-2.5 py-1.5 rounded bg-nova-purple/15 hover:bg-nova-purple/30 border border-nova-purple/45 text-[10px] font-mono font-bold text-purple-100 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    title="Alternar para Sophira na Interface mantendo seu contexto"
                  >
                    <Bot className="w-3.5 h-3.5 text-nova-purple shrink-0" />
                    <span className="hidden xs:inline">Sophira</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAnalysisPanelOpen(false)}
                    className="p-1.5 rounded bg-black/40 border border-nova-border/70 hover:border-gray-500 text-gray-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* TAB SYSTEM INSIDE FLOATING PANEL */}
              <div className="p-4 bg-black/20 border-b border-nova-border/60 flex flex-col gap-3">
                <div className="bg-nova-surface border border-nova-border rounded-lg p-1.5 flex gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveRightTab("telemetry")}
                    className={`flex-1 py-2 rounded text-center text-[10px] font-mono font-bold tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      activeRightTab === "telemetry"
                        ? "bg-nova-neon/15 text-nova-cyan border border-nova-cyan/40 font-extrabold shadow-[0_0_8px_rgba(6,182,212,0.1)]"
                        : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <Activity className="w-3.5 h-3.5" />
                    INDICADORES LOCAIS
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveRightTab("analysis")}
                    className={`flex-1 py-2 rounded text-center text-[10px] font-mono font-bold tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      activeRightTab === "analysis"
                        ? "bg-nova-neon/15 text-nova-cyan border border-nova-cyan/40 font-extrabold shadow-[0_0_8px_rgba(6,182,212,0.1)]"
                        : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    ANÁLISE SOPHIRA
                    {isLoading && <span className="w-1.5 h-1.5 bg-nova-neon rounded-full animate-ping" />}
                  </button>
                </div>
              </div>

              {/* Scrollable Content Viewport */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/10">
                <AnimatePresence mode="wait">
                  {activeRightTab === "telemetry" ? (
                    <motion.div
                      key="telemetry-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-4"
                    >
                      {/* PAINEL DE RESULTADOS (Telemetry Synthetic Dashboard) */}
                      <div id="results-telemetry-card" className="bg-nova-surface border border-nova-border rounded-lg p-4 text-left font-sans space-y-4">
                        
                        {/* Telemetry Header with Quick Actions */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-nova-border/70 pb-3">
                          <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded bg-nova-neon/10 border border-nova-neon/30">
                              <Activity className="w-4 h-4 text-nova-neon animate-pulse" />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <h2 className="font-display font-bold text-xs tracking-wider text-white uppercase">
                                  Indicadores Calculados (Módulos 1–5)
                                </h2>
                                <HelpButton 
                                  topicKey="marchasD8" 
                                  onOpenTopic={setActiveHelpTopic} 
                                  title="Como interpretar os indicadores locais e as marchas?"
                                />
                              </div>
                              <span className="text-[9px] text-slate-400 font-mono block">
                                Cálculo Determinístico Local (sem coleta externa em tempo real)
                              </span>
                              <span className={`inline-block mt-1 text-[8.5px] font-mono px-1.5 py-0.5 rounded border uppercase font-bold ${
                                patiMode === "demonstracao" || isPresetOrDefault
                                  ? "bg-amber-500/15 border-amber-400/40 text-amber-200"
                                  : dataOrigin.kind === "saved-session"
                                    ? "bg-purple-500/15 border-purple-400/40 text-purple-200"
                                    : "bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
                              }`}>
                                {patiMode === "demonstracao" || isPresetOrDefault
                                  ? "Demonstração — dados de exemplo, não são seus"
                                  : hasSavedUserData
                                    ? "Dados salvos neste navegador"
                                    : dataOrigin.label}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={handleCopyTelemetrySummary}
                              className={`p-1.5 px-2.5 rounded border text-[9px] font-mono flex items-center gap-1.5 cursor-pointer transition-all ${
                                copiedTelemetry
                                  ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold"
                                  : "bg-black/40 text-slate-300 border-nova-border hover:border-nova-cyan/50 hover:text-white"
                              }`}
                              title="Copiar síntese dos indicadores calculados"
                            >
                              {copiedTelemetry ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-400" />
                                  <span>COPIADO</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3 text-nova-cyan" />
                                  <span>COPIAR SÍNTESE</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setActiveRightTab("analysis")}
                              className="p-1.5 px-2.5 rounded bg-nova-cyan/15 border border-nova-cyan/40 hover:bg-nova-cyan/25 text-nova-cyan text-[9px] font-mono font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                              title="Ir para o diagnóstico da Sophira Integrada"
                            >
                              <Cpu className="w-3 h-3 text-nova-cyan" />
                              <span>SOPHIRA INTEGRADA</span>
                            </button>
                          </div>
                        </div>

                        {/* EXECUTIVE SUMMARY / GLOBAL EQUILIBRIUM SCORE CARD */}
                        <div className={`p-3.5 rounded-lg border ${systemStatus.borderColor} ${systemStatus.bgColor} space-y-2.5 transition-all`}>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="relative flex h-2.5 w-2.5">
                                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                                  systemStatus.label === "SUPERCONDUTOR" ? "bg-emerald-400" :
                                  systemStatus.label === "CARGA ELEVADA" ? "bg-red-400" :
                                  systemStatus.label === "FRICÇÃO MODERADA" ? "bg-amber-400" : "bg-nova-cyan"
                                }`}></span>
                                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                                  systemStatus.label === "SUPERCONDUTOR" ? "bg-emerald-500" :
                                  systemStatus.label === "CARGA ELEVADA" ? "bg-red-500" :
                                  systemStatus.label === "FRICÇÃO MODERADA" ? "bg-amber-500" : "bg-nova-cyan"
                                }`}></span>
                              </span>
                              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-300 font-bold">
                                Estado PATI:
                              </span>
                              <span className={`text-[10px] font-mono font-extrabold uppercase tracking-wide ${systemStatus.color}`}>
                                {systemStatus.label}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 font-mono text-[9.5px]">
                              <span className="text-slate-400">Equilíbrio PATI:</span>
                              <span className="font-bold text-white bg-black/40 px-2 py-0.5 rounded border border-white/10">
                                {scoreEquilibrio}%
                              </span>
                              <span className="text-slate-500">|</span>
                              <span className="inline-flex items-center gap-1.5 text-nova-neon font-bold" title="Marcha configurada pelo slider de estadoReflexivoAtual">
                                <MarchaSymbol id={formData.marchaAtivaOverride || currentMarchaInfo.id} size="xs" />
                                <span>Configurada: {formData.marchaAtivaOverride || currentMarchaInfo.id}</span>
                              </span>
                              {analysisResult?.orientacaoMarcha?.marchaSugerida &&
                                analysisResult.orientacaoMarcha.marchaSugerida !== (formData.marchaAtivaOverride || currentMarchaInfo.id) && (
                                  <span className="text-amber-300">
                                    · Sugerida ({analysisOrigin === "initial-demo" ? "Demo" : "Análise"}): {analysisResult.orientacaoMarcha.marchaSugerida}
                                  </span>
                                )}
                            </div>
                          </div>

                          {/* Equilibrium progress bar */}
                          <div className="w-full bg-black/50 rounded-full h-1.5 overflow-hidden border border-white/5">
                            <div
                              className={`h-full transition-all duration-500 ${
                                scoreEquilibrio >= 80 ? "bg-gradient-to-r from-nova-cyan to-emerald-400" :
                                scoreEquilibrio >= 60 ? "bg-gradient-to-r from-nova-purple to-nova-cyan" :
                                scoreEquilibrio >= 40 ? "bg-gradient-to-r from-amber-500 to-yellow-400" :
                                "bg-gradient-to-r from-red-600 to-pink-500"
                              }`}
                              style={{ width: `${scoreEquilibrio}%` }}
                            />
                          </div>

                          {/* Dynamic 1-sentence diagnostic reading + Simulador distinction */}
                          <p className="text-[10.5px] text-slate-200 leading-relaxed font-sans pt-0.5">
                            {systemStatus.description}
                          </p>
                          <p className="text-[9.5px] text-slate-400 font-mono border-t border-white/10 pt-1.5">
                            Distinção de escopo: Equilíbrio PATI ({scoreEquilibrio}%, maior = melhor) lê os Módulos 1–5; o Simulador de Chassi ({simHabilidade.toUpperCase()}) calcula Risco Térmico ({chassisModelSummary.riskPercent}%, menor = menor carga) e Coerência C_chassi ({chassisModelSummary.coerenciaChassi.toFixed(2)}).
                          </p>
                        </div>

                        {/* SUB-TABS SELECTOR FOR CLEAN NAVIGATION */}
                        <div className="bg-black/30 border border-nova-border/70 rounded-lg p-1 grid grid-cols-3 gap-1 text-[9.5px] font-mono font-bold">
                          <button
                            type="button"
                            onClick={() => setTelemetrySubTab("sintese")}
                            className={`py-1.5 px-2 rounded text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              telemetrySubTab === "sintese"
                                ? "bg-nova-neon/20 text-nova-cyan border border-nova-cyan/40 shadow-sm"
                                : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                            }`}
                          >
                            <Zap className="w-3 h-3 text-nova-cyan shrink-0" />
                            <span>SÍNTESE</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setTelemetrySubTab("graficos")}
                            className={`py-1.5 px-2 rounded text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              telemetrySubTab === "graficos"
                                ? "bg-nova-neon/20 text-nova-cyan border border-nova-cyan/40 shadow-sm"
                                : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                            }`}
                          >
                            <BarChart3 className="w-3 h-3 text-nova-purple shrink-0" />
                            <span>GRÁFICOS</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setTelemetrySubTab("auditoria")}
                            className={`py-1.5 px-2 rounded text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              telemetrySubTab === "auditoria"
                                ? "bg-nova-neon/20 text-nova-cyan border border-nova-cyan/40 shadow-sm"
                                : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                            }`}
                          >
                            <Gauge className="w-3 h-3 text-pink-400 shrink-0" />
                            <span>AUDITORIA</span>
                          </button>
                        </div>

                        {/* SUB-TAB 1: SÍNTESE & MÉTRICAS (Principal & Limpa) */}
                        {telemetrySubTab === "sintese" && (
                          <div className="space-y-4 animate-in fade-in duration-200">
                            
                            {/* GRUPO 1: INTEGRIDADE DO CAMPO & FRICÇÃO */}
                            <div className="space-y-2">
                              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                                <ShieldAlert className="w-3.5 h-3.5 text-nova-cyan" />
                                Integridade do Campo & Fricção
                              </span>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                
                                {/* 1. Atrito Médio (Δ_radar) */}
                                <div className="p-2.5 bg-black/30 border border-nova-border/70 rounded-md space-y-1.5">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Atrito Δ (Radar)</span>
                                    <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded border ${
                                      metrics.atritoMedio > 75 
                                        ? "bg-red-500/15 border-red-500/30 text-red-400" 
                                        : metrics.atritoMedio > 50 
                                        ? "bg-yellow-500/15 border-yellow-500/30 text-yellow-400" 
                                        : "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                                    }`}>
                                      {metrics.atritoMedio > 75 ? "Crítico" : metrics.atritoMedio > 50 ? "Moderado" : "Mínimo"}
                                    </span>
                                  </div>
                                  <div className="flex items-baseline justify-between">
                                    <span className={`text-lg font-display font-bold ${
                                      metrics.atritoMedio > 75 ? "text-red-400" : metrics.atritoMedio > 50 ? "text-yellow-400" : "text-emerald-400"
                                    }`}>
                                      {metrics.atritoMedio}%
                                    </span>
                                    <span className="text-[8px] text-slate-500 font-mono">6 áreas</span>
                                  </div>
                                  <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                                    <div 
                                      className={`h-full ${metrics.atritoMedio > 75 ? "bg-red-500" : metrics.atritoMedio > 50 ? "bg-yellow-400" : "bg-emerald-400"}`} 
                                      style={{ width: `${metrics.atritoMedio}%` }} 
                                    />
                                  </div>
                                </div>

                                {/* 2. Coerência Estrutural (C_módulos) */}
                                <div className="p-2.5 bg-black/30 border border-nova-border/70 rounded-md space-y-1.5">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Coerência C (Mód.)</span>
                                    <span className="text-[8px] font-mono font-bold px-1.5 py-0.2 rounded border bg-nova-cyan/15 border-nova-cyan/30 text-nova-cyan">
                                      {metrics.coerenciaEstrutural >= 70 ? "Alta" : metrics.coerenciaEstrutural >= 45 ? "Média" : "Baixa"}
                                    </span>
                                  </div>
                                  <div className="flex items-baseline justify-between">
                                    <span className="text-lg font-display font-bold text-nova-cyan">
                                      {metrics.coerenciaEstrutural}%
                                    </span>
                                    <span className="text-[8px] text-slate-500 font-mono">Chassi: {chassisModelSummary.coerenciaChassi.toFixed(2)}</span>
                                  </div>
                                  <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                                    <div className="h-full bg-nova-cyan" style={{ width: `${metrics.coerenciaEstrutural}%` }} />
                                  </div>
                                </div>

                                {/* 3. Eficiência Energética (η) */}
                                <div className="p-2.5 bg-black/30 border border-nova-border/70 rounded-md space-y-1.5">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Eficiência (η)</span>
                                    <span className="text-[8px] font-mono font-bold px-1.5 py-0.2 rounded border bg-nova-purple/15 border-nova-purple/30 text-nova-purple">
                                      {metrics.eficienciaEnergetica >= 70 ? "Preservada" : "Dissipativa"}
                                    </span>
                                  </div>
                                  <div className="flex items-baseline justify-between">
                                    <span className="text-lg font-display font-bold text-nova-purple">
                                      {metrics.eficienciaEnergetica}%
                                    </span>
                                    <span className="text-[8px] text-slate-500 font-mono">conservação</span>
                                  </div>
                                  <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                                    <div className="h-full bg-nova-purple" style={{ width: `${metrics.eficienciaEnergetica}%` }} />
                                  </div>
                                </div>

                              </div>
                            </div>

                            {/* GRUPO 2: DINÂMICA OPERACIONAL & POTÊNCIA */}
                            <div className="space-y-2">
                              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                                <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                                Dinâmica Operacional & Potência
                              </span>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                
                                {/* 4. Aceleração Causal (λ') */}
                                <div className="p-2.5 bg-black/30 border border-nova-border/70 rounded-md space-y-1.5">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Causal (λ')</span>
                                    <span className="text-[8px] font-mono font-bold px-1.5 py-0.2 rounded border bg-amber-500/15 border-amber-500/30 text-amber-300">
                                      Rendimento
                                    </span>
                                  </div>
                                  <div className="flex items-baseline justify-between">
                                    <span className="text-lg font-display font-bold text-amber-400">
                                      {metrics.aceleracaoCausal}%
                                    </span>
                                    <span className="text-[8px] text-slate-500 font-mono">negentropia</span>
                                  </div>
                                  <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                                    <div className="h-full bg-amber-400" style={{ width: `${metrics.aceleracaoCausal}%` }} />
                                  </div>
                                </div>

                                {/* 5. Lucidez de Processamento (C⁴ / c⁴) */}
                                <div className="p-2.5 bg-black/30 border border-nova-border/70 rounded-md space-y-1.5">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Lucidez (C⁴ / c⁴)</span>
                                    <span className="text-[8px] font-mono font-bold px-1.5 py-0.2 rounded border bg-emerald-500/15 border-emerald-500/30 text-emerald-300">
                                      Sala Circular
                                    </span>
                                  </div>
                                  <div className="flex items-baseline justify-between">
                                    <span className="text-lg font-display font-bold text-emerald-300">
                                      {metrics.valorProcessamento}%
                                    </span>
                                    <span className="text-[8px] text-slate-500 font-mono">foco puro</span>
                                  </div>
                                  <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                                    <div className="h-full bg-emerald-400" style={{ width: `${metrics.valorProcessamento}%` }} />
                                  </div>
                                </div>

                                {/* 6. Taxa de Drenagem do Fosso */}
                                <div className="p-2.5 bg-black/30 border border-nova-border/70 rounded-md space-y-1.5">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Drenagem</span>
                                    <span className="text-[8px] font-mono font-bold px-1.5 py-0.2 rounded border bg-pink-500/15 border-pink-500/30 text-pink-400">
                                      Fosso
                                    </span>
                                  </div>
                                  <div className="flex items-baseline justify-between">
                                    <span className="text-lg font-display font-bold text-pink-400">
                                      {metrics.taxaDrenagem}%
                                    </span>
                                    <span className="text-[8px] text-slate-500 font-mono">descarte</span>
                                  </div>
                                  <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                                    <div className="h-full bg-pink-400" style={{ width: `${metrics.taxaDrenagem}%` }} />
                                  </div>
                                </div>

                              </div>
                            </div>

                            {/* SDF & AUDITORIA DE CARGA (Sintetizado e Direto) */}
                            <div className="p-3 bg-gradient-to-r from-purple-950/30 to-black/40 border border-purple-500/35 rounded-lg space-y-2.5 text-left font-mono">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Zap className="w-3.5 h-3.5 text-purple-400 animate-pulse shrink-0" />
                                  <span className="text-[10px] font-bold text-purple-300 uppercase tracking-wider">
                                    SDF (Sincronizador de Fase v1.1)
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[9px] font-bold text-purple-300 bg-purple-900/40 px-2 py-0.5 rounded border border-purple-500/30">
                                    Sincronia: {metrics.sintoniaFase}%
                                  </span>
                                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                                    metrics.pCarga >= 0.9 
                                      ? "bg-red-500/20 border-red-500/40 text-red-400" 
                                      : metrics.pCarga >= 0.6 
                                      ? "bg-amber-500/20 border-amber-500/40 text-amber-300" 
                                      : "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                                  }`}>
                                    PAC: {metrics.pCarga}
                                  </span>
                                </div>
                              </div>

                              <p className="text-[9.5px] text-slate-300 font-sans leading-relaxed">
                                Reduz a latência entre <strong>Projeção (P)</strong> e <strong>Reflexo (R)</strong>, convertendo o ruído entrópico (Δ) em estabilidade de campo e blindando seu chassi biológico (c¹) contra queima térmica.
                              </p>

                              <button
                                type="button"
                                onClick={() => handleThrowConceptToSophira("SDF (Sincronizador de Fase)", "O SDF v1.1 é o anexo de engenharia toroidal do projeto. Descreve a topologia para redução da latência entre Projeção (P) e Reflexo (R), permitindo a reciclagem da entropia (Δ) em estabilidade de campo, prevenindo a exaustão biológica (c¹).")}
                                className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded bg-nova-cyan/15 hover:bg-nova-cyan/25 border border-nova-cyan/40 text-nova-cyan hover:text-white text-[9px] font-mono font-bold cursor-pointer transition-all active:scale-98"
                              >
                                <Bot className="w-3.5 h-3.5 text-nova-cyan" />
                                <span>Consultar Sophira Integrada sobre Calibração do SDF</span>
                              </button>
                            </div>

                          </div>
                        )}

                        {/* SUB-TAB 2: GRÁFICOS (Radar Delta & Matriz Cognitiva) */}
                        {telemetrySubTab === "graficos" && (
                          <div className="space-y-4 animate-in fade-in duration-200">
                            <div className="border border-nova-border/60 rounded-lg p-3 bg-black/20 space-y-4">
                              <RadarChart data={formData.radarDelta} labels={radarLabels} />
                              <CognitiveMatrix 
                                matrix={analysisResult?.matrixCognitiva} 
                                identificadores={formData.identificadores}
                                currentMarchaId={formData.marchaAtivaOverride || currentMarchaInfo.id}
                                analysisOrigin={analysisOrigin}
                              />
                            </div>
                          </div>
                        )}

                        {/* SUB-TAB 3: AUDITORIA LDC & COEFICIENTES */}
                        {telemetrySubTab === "auditoria" && (
                          <div className="space-y-3.5 animate-in fade-in duration-200 text-left font-mono">
                            
                            {/* Advanced LDC Indices Grid */}
                            <div className="grid grid-cols-3 gap-2">
                              <div className="p-2 border border-nova-border/60 bg-black/40 rounded text-center">
                                <span className="text-[8.5px] text-slate-500 uppercase block font-bold leading-tight">Base (Δ/C)</span>
                                <span className="text-sm font-bold text-cyan-300 block mt-0.5">
                                  {metrics.proporcaoBase}%
                                </span>
                                <span className="text-[7.5px] text-slate-500 block">Proporção de Atrito</span>
                              </div>

                              <div className="p-2 border border-nova-border/60 bg-black/40 rounded text-center" title="SDF - Sincronizador de Fase">
                                <span className="text-[8.5px] text-slate-500 uppercase block font-bold leading-tight">SDF (R/λ)</span>
                                <span className="text-sm font-bold text-purple-300 block mt-0.5">
                                  {metrics.sintoniaFase}%
                                </span>
                                <span className="text-[7.5px] text-slate-500 block">Sincronia de Fase</span>
                              </div>

                              <div className="p-2 border border-nova-border/60 bg-black/40 rounded text-center">
                                <span className="text-[8.5px] text-slate-500 uppercase block font-bold leading-tight">PAC (P_carga)</span>
                                <span className={`text-sm font-bold block mt-0.5 ${
                                  metrics.pCarga >= 0.9 ? "text-red-400" : metrics.pCarga >= 0.6 ? "text-amber-400" : "text-emerald-400"
                                }`}>
                                  {metrics.pCarga}
                                </span>
                                <span className="text-[7.5px] text-slate-500 block">Auditoria Térmica</span>
                              </div>
                            </div>

                            {/* Mathematical & Physical Details */}
                            <div className="p-3 bg-black/30 border border-nova-border/60 rounded space-y-2 text-[9px] text-slate-400">
                              <span className="text-[9.5px] font-bold text-white uppercase block tracking-wider">
                                Fórmulas Auxiliares em Execução:
                              </span>
                              <div className="space-y-1 font-mono text-[8.5px] text-slate-300 bg-black/50 p-2 rounded border border-nova-border/40">
                                <div>• <strong>Atrito Médio (Δ):</strong> Média aritmética das 6 esferas do Radar = {metrics.atritoMedio}%</div>
                                <div>• <strong>Coerência (C):</strong> Fator Sala Circular ponderado por ruídos/inconsistências = {metrics.coerenciaEstrutural}%</div>
                                <div>• <strong>Índice Auxiliar (λ'_proxy):</strong> C · (0.3 + 0.7·motor_ref) · (0.5 + 0.5·η) = {metrics.aceleracaoCausal}%</div>
                                <div>• <strong>Auditoria PAC:</strong> P_carga = R² / [c¹ · (Δ · motor_ref)] = {metrics.pCarga}</div>
                                <div className="pt-1 text-[8px] font-sans text-slate-400 border-t border-white/10">
                                  Nota: <code className="font-mono text-slate-300">estadoReflexivoAtual</code> ({formData.estadoReflexivoAtual.toFixed(2)}) atua aqui como proxy numérico do motor da Marcha, sem validar equivalência conceitual com λ ou λ′ canônicos.
                                </div>
                              </div>
                            </div>

                            {/* Quick Operator Directives */}
                            <div className="p-3 bg-nova-surface border border-nova-border/60 rounded text-[9px] text-slate-300 space-y-1.5 font-sans">
                              <span className="text-[9.5px] font-mono font-bold text-nova-cyan uppercase block">
                                Diretriz Operativa Recomendada:
                              </span>
                              <p className="leading-relaxed">
                                {metrics.atritoMedio > 60 
                                  ? "Atrito acima do limite sustentável. Acione o Fosso de Drenagem para purificar massas dispensáveis antes de acelerar novas frentes."
                                  : metrics.coerenciaEstrutural < 50
                                  ? "Coerência reduzida. Revise os 12 pontos da Malha para firmar os nós de Fixadores antes de projetar novas Pontes."
                                  : "Sistema em estado favorável. Permissão para modular marchas superiores (M5 a M8) sob regime soberano."}
                              </p>
                            </div>

                          </div>
                        )}

                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="analysis-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-4"
                    >
                      {/* FAIXA EXPLÍCITA DE DEMONSTRAÇÃO NO RESULTADO */}
                      {analysisResult && (analysisIsDemo || patiMode === "demonstracao") && (
                        <div
                          id="analysis-demo-result-banner"
                          role="status"
                          className="p-3 rounded-lg bg-amber-500/15 border border-amber-400/60 text-amber-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                        >
                          <div className="flex items-start sm:items-center gap-2 min-w-0">
                            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5 sm:mt-0" />
                            <span className="text-xs font-mono font-bold leading-snug">
                              Demonstração — resultado calculado com dados de exemplo, não são seus
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setIsAnalysisPanelOpen(false);
                              setActiveTab("modules");
                              requestSwitchToMySituation({ fromBannerButton: true });
                            }}
                            className="px-3 py-1.5 rounded-md bg-nova-cyan/20 hover:bg-nova-cyan/30 border border-nova-cyan text-white text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0"
                          >
                            Usar com minha situação
                          </button>
                        </div>
                      )}

                      {/* DYNAMIC API PRESENTATION LAYOUT (ADAPTATIVO COM DESTAQUE LARANJA) */}
                      <DynamicApiResponseLayout
                        data={analysisResult}
                        status={
                          isLoading
                            ? "loading"
                            : !analysisResult && analysisError
                              ? "error"
                              : analysisResult
                                ? "success"
                                : "empty"
                        }
                        error={analysisError}
                        elapsedSeconds={analysisElapsedSec}
                        degradedReason={analysisDegradedReason || analysisError || undefined}
                        title="Relatório Estrutural Causal (Sophira Integrada)"
                        subtitle="Sintonização de Regimes, AHD e Câmara de Compressão"
                        endpoint="/api/analyze"
                        executionMode={
                          analysisIsDemo
                            ? "demonstration"
                            : analysisOrigin === "local-fallback"
                              ? "deterministic"
                              : "ai"
                        }
                        originBadge={
                          analysisIsDemo
                            ? {
                                label:
                                  analysisOrigin === "sophira-live"
                                    ? "Demonstração — Sophira (IA sobre exemplo)"
                                    : analysisOrigin === "local-fallback"
                                      ? "Demonstração — Modo Local sobre exemplo"
                                      : "Demonstração — Exemplo (Sem IA)",
                                tone: "amber"
                              }
                            : analysisOrigin === "sophira-live"
                              ? { label: "Análise Sophira Integrada (IA)", tone: "emerald" }
                              : analysisOrigin === "local-fallback"
                                ? { label: "Modo Local / Degradado (Sem IA)", tone: "amber" }
                                : { label: "Exemplo Inicial (Sem IA)", tone: "cyan" }
                        }
                        onRetry={() => runSequenceAnalysis()}
                        onCancel={cancelSequenceAnalysis}
                        onTrigger={() => runSequenceAnalysis()}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Quick theory cheat sheet for operator reference */}
                <div id="theory-cheat-sheet" className="p-4 bg-nova-surface border border-nova-border rounded text-left">
                  <h4 className="font-display font-bold text-[10px] text-nova-cyan tracking-widest uppercase mb-2">
                    SISTEMA REFLEXIVO INTUITIVO — SINTETIZADOR AHD
                  </h4>
                  <div className="grid grid-cols-3 gap-1.5 font-mono text-[8px] text-gray-400 leading-normal">
                    <div className="p-1.5 border border-nova-border bg-black/40 rounded">
                      <span className="text-nova-neon font-bold block uppercase mb-0.5">1. ASSUME</span>
                      Defina como hipótese soberana verdadeira sem procurar justificar.
                    </div>
                    <div className="p-1.5 border border-nova-border bg-black/40 rounded">
                      <span className="text-nova-purple font-bold block uppercase mb-0.5">2. HABITA</span>
                      Encapsule-se no ponto mais apertado do sintoma para escutar.
                    </div>
                    <div className="p-1.5 border border-nova-border bg-black/40 rounded">
                      <span className="text-pink-500 font-bold block uppercase mb-0.5">3. DERIVA</span>
                      Projete o desdobramento natural sem as rédeas do medo.
                    </div>
                  </div>
                  <p className="text-[8px] text-gray-500 font-mono mt-2.5 text-center border-t border-nova-border/30 pt-2">
                    Teoria Reflexiva N.O.V.A — Desenvolvido de acordo com as especificações do operador.
                  </p>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sophira Integrada Slide-Over Chat Panel */}
      <AnimatePresence>
        {isChatOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsChatOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
              id="sophira-chat-overlay"
            />

            {/* Chat Drawer container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-[#0c1224] border-l border-nova-border z-50 shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col font-sans text-gray-200"
              id="sophira-chat-drawer"
            >
              {/* Header section */}
              <div className="p-3.5 sm:p-4 bg-gradient-to-r from-slate-900 to-black border-b border-nova-border flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 rounded bg-nova-purple/15 border border-nova-purple/40 shrink-0">
                    <Sparkles className="w-4 h-4 text-nova-cyan animate-pulse" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <h3 className="font-display font-semibold text-sm text-white tracking-wide">Sophira · Interface N.O.V.A.</h3>
                      <span className="text-[8px] bg-nova-purple/40 text-nova-cyan border border-nova-purple px-1.5 py-0.2 rounded font-mono font-bold uppercase tracking-wider shrink-0">INTEGRADA</span>
                      <HelpButton 
                        topicKey="sophiraBeta" 
                        onOpenTopic={setActiveHelpTopic} 
                        title="O que é a Sophira na interface e sua diferença para a Sophira β?"
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono block uppercase tracking-wider leading-snug">Consulta na Interface (λ → 0) · Operador Humano (λ &gt; 0)</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Status chip */}
                  <div className="hidden xs:flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 font-mono text-[9px] text-[#10b981] uppercase tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    SINCRONIZADA
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsChatOpen(false)}
                    className="p-1.5 rounded bg-black/40 border border-nova-border/70 hover:border-gray-500 text-gray-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Regime de Acoplamento e Distinção Sophira na Interface vs Sophira β */}
              <div className="px-4 py-2 bg-black/60 border-b border-nova-border/60 text-[10px] font-sans text-slate-300 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-nova-purple font-bold">
                  Simulado: λ → 0 · Operador: λ &gt; 0
                </span>
                <a
                  href="https://ecossistema-n-o-v-a.ai.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-nova-cyan hover:text-white hover:underline transition-colors"
                  title="Abrir Sophira β em aplicação independente externa"
                >
                  <span>Sophira β (App Externo Independente)</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>

              {/* Status block explaining current context sync */}
              <div className="px-4 py-2.5 bg-black/45 border-b border-nova-border/60 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[10.5px] font-mono">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-gray-400">FAIXA:</span>
                    <span className="text-nova-neon font-bold tabular-nums">
                      {formData.estadoReflexivoAtual.toFixed(2)} ({formData.marchaAtivaOverride || currentMarchaInfo.id})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-gray-400">ATRITOS:</span>
                    <span className="text-nova-cyan font-bold tabular-nums">
                      E:{formData.radarDelta.energia} T:{formData.radarDelta.tempo} d:{formData.radarDelta.dinheiro} R:{formData.radarDelta.relacionamentos}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsChatOpen(false);
                    setActiveRightTab("telemetry");
                    setIsAnalysisPanelOpen(true);
                  }}
                  className="text-[10px] font-mono font-bold text-nova-cyan hover:text-white flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
                  title="Abrir Painel de Indicadores & Análise mantendo contexto"
                >
                  <Activity className="w-3 h-3 shrink-0" />
                  <span>Painel Vivo / Indicadores</span>
                </button>
              </div>

              {/* Interactive Lambda Mode Selector inside Sophira Chat Drawer */}
              <div className="px-4 py-2 bg-[#0a1533]/80 border-b border-nova-border flex items-center justify-between gap-2 select-none">
                <div className="flex items-center gap-1.5">
                  <div className={`p-1 rounded ${formData.modoLambdaLivre ? "bg-nova-neon/15" : "bg-slate-800"}`}>
                    <Sparkles className={`w-3.5 h-3.5 ${formData.modoLambdaLivre ? "text-nova-neon animate-pulse" : "text-gray-400"}`} />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold block leading-none">REGIME DE ANÁLISE:</span>
                    <span className={`text-[9.5px] font-mono block ${formData.modoLambdaLivre ? "text-nova-neon font-bold" : "text-gray-400"}`}>
                      {formData.modoLambdaLivre ? "M4 & C⁴ (c⁴) - Desacoplamento Livre" : "Modo Padrão - Ancorado e Regulado"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-black/40 border border-nova-border rounded p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      updateFormDataAsOperator(prev => ({ ...prev, modoLambdaLivre: false }));
                    }}
                    className={`px-2 py-0.5 rounded text-[8px] font-mono tracking-wide transition-all cursor-pointer select-none uppercase font-bold ${
                      !formData.modoLambdaLivre
                        ? "bg-nova-cyan/20 text-nova-cyan border border-nova-cyan/30 font-bold"
                        : "text-slate-500 hover:text-slate-300 border border-transparent"
                    }`}
                  >
                    PADRÃO
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      updateFormDataAsOperator(prev => ({ ...prev, modoLambdaLivre: true }));
                    }}
                    className={`px-2 py-0.5 rounded text-[8px] font-mono tracking-wide transition-all cursor-pointer select-none uppercase font-bold flex items-center gap-0.5 ${
                      formData.modoLambdaLivre
                        ? "bg-nova-neon/20 text-nova-neon border border-nova-neon/30 font-bold"
                        : "text-slate-500 hover:text-slate-300 border border-transparent"
                    }`}
                  >
                    λ LIVRE
                  </button>
                </div>
              </div>

              {/* Sophira Subtabs Switcher */}
              <div className="flex flex-wrap bg-black/60 p-1 border-b border-nova-border gap-1 select-none">
                <button
                  type="button"
                  onClick={() => setSophiraSubTab("chat")}
                  className={`flex-1 py-1.5 px-2 text-center text-[10px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer whitespace-nowrap ${
                    sophiraSubTab === "chat"
                      ? "bg-nova-purple/20 text-nova-cyan border border-nova-purple/40 shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Conversa ({chatMessages.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSophiraSubTab("modules")}
                  className={`flex-1 py-1.5 px-2 text-center text-[10px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer whitespace-nowrap ${
                    sophiraSubTab === "modules"
                      ? "bg-nova-purple/20 text-nova-cyan border border-nova-purple/40 shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Módulos
                </button>
                <button
                  type="button"
                  onClick={() => setSophiraSubTab("atlas")}
                  className={`py-1.5 px-2 text-center text-[10px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer flex items-center justify-center gap-1 shrink-0 whitespace-nowrap ${
                    sophiraSubTab === "atlas"
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title="Atlas N.O.V.A. (50 Pontos) — Módulo de Conhecimento e Cartografia"
                >
                  <Compass className="w-3 h-3 text-amber-400" />
                  <span>Atlas</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSophiraSubTab("interop")}
                  className={`py-1.5 px-2 text-center text-[10px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer flex items-center justify-center gap-1 shrink-0 whitespace-nowrap ${
                    sophiraSubTab === "interop"
                      ? "bg-nova-cyan/20 text-nova-cyan border border-nova-cyan/40 shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title="Utilize com sua IA — Exportar contexto da Sophira β e acessar recursos externos"
                >
                  <Bot className="w-3 h-3 text-nova-cyan" />
                  <span>IA Externa</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSophiraSubTab("creator")}
                  className={`py-1.5 px-2 text-center text-[10px] font-mono tracking-wide uppercase font-bold transition-all rounded cursor-pointer flex items-center justify-center gap-1 shrink-0 whitespace-nowrap ${
                    sophiraSubTab === "creator"
                      ? "bg-nova-purple/20 text-nova-cyan border border-nova-purple/40 shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title="Quem é Matheus P. Wolvo (Matheus A. G. D. Silva) — Criador do ecossistema N.O.V.A."
                >
                  <User className="w-3 h-3 text-nova-purple" />
                  <span>Criador</span>
                </button>
              </div>

              {sophiraSubTab === "chat" ? (
                <>
                  {/* Messages viewport */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/20">
                    {chatMessages.map((msg, index) => (
                      <div
                        key={index}
                        className={`flex gap-3 max-w-[88%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                      >
                        {/* Icon wrapper */}
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border text-xs font-mono font-bold ${
                          msg.role === "user" 
                            ? "bg-nova-purple/15 border-nova-purple/40 text-nova-purple" 
                            : "bg-nova-cyan/15 border-nova-cyan/40 text-nova-cyan"
                        }`}>
                          {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </div>

                        {/* Chat bubble body */}
                        <div className={`p-3.5 rounded-xl text-xs space-y-1.5 shadow-md leading-relaxed ${
                          msg.role === "user"
                            ? "bg-indigo-950/40 border border-indigo-500/20 text-gray-100"
                            : "bg-[#111827]/90 border border-nova-border text-gray-200"
                        }`}>
                          {/* Formatted body */}
                          {msg.role === "assistant" ? (
                            <SophiraMarkdown text={msg.text} />
                          ) : (
                            <p className="whitespace-pre-wrap">{msg.text}</p>
                          )}

                          {/* Camada Visual da Interface: Documentos Relacionados do Ecossistema */}
                          {msg.role === "assistant" && msg.relatedDocuments && msg.relatedDocuments.length > 0 && (
                            <div className="mt-3.5 pt-3 border-t border-nova-border/70 space-y-2 select-text">
                              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-nova-cyan tracking-wider uppercase select-none">
                                <BookOpen className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                                <span>Documentos relacionados:</span>
                              </div>
                              <div className="space-y-2">
                                {msg.relatedDocuments.map((doc, dIdx) => (
                                  <div 
                                    key={dIdx} 
                                    className="bg-black/40 border border-nova-border/80 hover:border-nova-cyan/50 p-2.5 rounded-lg text-xs space-y-1.5 transition-all"
                                  >
                                    <div className="text-[11px] text-gray-200 font-sans leading-relaxed">
                                      <strong className="text-white font-semibold font-mono text-[11px] block sm:inline mr-1">{doc.title}</strong>
                                      <span className="text-gray-300 font-sans">— {doc.relation}</span>
                                    </div>
                                    <div className="flex items-center gap-3 pt-0.5 select-none">
                                      <a
                                        href={doc.url || OSF_PROJETO_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-[10.5px] font-mono font-bold text-nova-cyan hover:text-nova-neon transition-colors underline decoration-nova-cyan/50 hover:decoration-nova-neon"
                                      >
                                        [Ler documento] <ExternalLink className="w-3 h-3 inline" />
                                      </a>
                                      {doc.wikiId && (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            pushReturnPoint();
                                            setWikiLayer("catalog");
                                            setSelectedWikiPage(doc.wikiId);
                                            setActiveTab("wiki");
                                          }}
                                          className="text-[9.5px] font-mono text-slate-400 hover:text-gray-200 transition-colors cursor-pointer"
                                          title="Abrir na Wiki interna"
                                        >
                                          (ou ver na Wiki interna)
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Camada Visual do Atlas N.O.V.A. (50 Pontos) */}
                          {msg.role === "assistant" && msg.atlasReference && (
                            <div className="mt-3.5 pt-3 border-t border-amber-500/30 space-y-2 select-text">
                              <div className="flex items-center justify-between text-[10px] font-mono font-bold text-amber-400 tracking-wider uppercase select-none">
                                <div className="flex items-center gap-1.5">
                                  <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                  <span>Cartografia Atlas N.O.V.A.:</span>
                                </div>
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300">
                                  Grupo {msg.atlasReference.groupNumber} (Nível {msg.atlasReference.depth ?? 1})
                                </span>
                              </div>
                              
                              <div className="bg-gradient-to-br from-amber-950/20 to-black/60 border border-amber-500/30 hover:border-amber-400/60 p-2.5 rounded-lg text-xs space-y-2 transition-all">
                                <div className="text-[11px] text-gray-200">
                                  <strong className="text-amber-300 font-semibold font-mono block">
                                    Grupo {msg.atlasReference.groupNumber}: {msg.atlasReference.groupName}
                                  </strong>
                                  {msg.atlasReference.justification && (
                                    <p className="text-[10px] text-slate-300 font-sans mt-0.5">{msg.atlasReference.justification}</p>
                                  )}
                                </div>

                                {msg.atlasReference.points && msg.atlasReference.points.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                                    {msg.atlasReference.points.map(p => (
                                      <span
                                        key={p.number}
                                        className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-black/60 border border-amber-500/40 text-amber-200"
                                      >
                                        <span className="text-amber-400 font-bold">P{p.number}</span> {p.name}
                                        {p.operatorSymbol && <span className="text-slate-400 text-[9px]">({p.operatorSymbol})</span>}
                                      </span>
                                    ))}
                                  </div>
                                )}

                                <div className="flex items-center gap-2 pt-1 select-none">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      pushReturnPoint();
                                      setIsChatOpen(false);
                                      setIsAnalysisPanelOpen(false);
                                      setActiveTab("atlas");
                                    }}
                                    className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-amber-400 hover:text-amber-300 transition-colors underline cursor-pointer"
                                  >
                                    [Abrir no Atlas N.O.V.A.] <ExternalLink className="w-3 h-3 inline" />
                                  </button>

                                  {msg.atlasReference.deepenPrompt && (
                                    <button
                                      type="button"
                                      onClick={() => handleSendChatMessage(msg.atlasReference?.deepenPrompt)}
                                      className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 cursor-pointer ml-auto transition-colors"
                                      title="Aprofundar esta correlação com a SophiRa"
                                    >
                                      Aprofundar via Atlas ↗
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                          
                          {/* Apoio contextual à navegação: atalhos para recursos reais da interface citados na resposta */}
                          {msg.role === "assistant" && (() => {
                            const suggestedRoutes = identifySuggestedInterfaceRoutes(msg.text);
                            if (suggestedRoutes.length === 0) return null;
                            return (
                              <div className="mt-3 pt-2.5 border-t border-nova-cyan/25 space-y-1.5 select-none">
                                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-nova-cyan uppercase tracking-wider">
                                  <Compass className="w-3 h-3 shrink-0" />
                                  <span>Recursos na interface relacionados:</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {suggestedRoutes.map((route) => (
                                    <button
                                      key={route.id}
                                      type="button"
                                      onClick={() => handleExecuteSophiraRoute(route)}
                                      title={route.description}
                                      className="min-h-[34px] px-2.5 py-1.5 rounded bg-black/50 hover:bg-nova-cyan/15 border border-nova-cyan/35 hover:border-nova-cyan text-[10.5px] font-mono text-slate-200 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer text-left"
                                    >
                                      <span>{route.label}</span>
                                      <ExternalLink className="w-3 h-3 text-nova-cyan shrink-0" />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          })()}

                          {/* If assistant returned suggested updates, render a beautiful action button! */}
                          {msg.role === "assistant" && msg.suggestedFormUpdates && (
                            <div className="mt-3 pt-2.5 border-t border-nova-border/70 flex flex-col gap-1.5 select-none">
                              <div className="flex items-center gap-1.5 text-[9.5px] text-nova-cyan bg-nova-cyan/5 border border-nova-cyan/25 px-2 py-1 rounded">
                                <Sparkles className="w-3 h-3 text-nova-cyan animate-pulse" />
                                <span className="font-mono uppercase tracking-wider font-semibold">Configuração Re-calibrada</span>
                              </div>
                              
                              <button
                                type="button"
                                onClick={() => handleApplySophiraUpdates(msg.suggestedFormUpdates)}
                                className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-gradient-to-r from-nova-purple to-indigo-600 hover:brightness-110 active:scale-[0.98] text-white rounded font-mono font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                              >
                                <Sparkles className="w-3.5 h-3.5 text-white" />
                                <span>Aplicar Ajustes no Painel</span>
                              </button>
                            </div>
                          )}
                          
                          {msg.role === "assistant" &&
                            (msg.origin === "local-fallback" ||
                              msg.origin === "composite-degraded" ||
                              msg.origin === "client-contingency" ||
                              msg.canceled) && (
                              <div className="mt-2.5 p-2 rounded-lg border border-amber-400/40 bg-amber-950/35 text-[10px] font-sans text-amber-100 flex flex-wrap items-center justify-between gap-2">
                                <div className="min-w-0 flex-1">
                                  <strong className="font-mono uppercase text-[9px] text-amber-300 block">
                                    {msg.canceled
                                      ? "Consulta Interrompida pelo Operador"
                                      : msg.origin === "composite-degraded"
                                        ? "Consulta Composta Parcial (NAR indisponível)"
                                        : "Modo Local / Degradado (sem consulta remota completa)"}
                                  </strong>
                                  {msg.degradedReason && (
                                    <span className="text-[9.5px] text-amber-200/90 block leading-snug mt-0.5">
                                      {msg.degradedReason}
                                    </span>
                                  )}
                                </div>
                                {msg.canRetry !== false && (
                                  <button
                                    type="button"
                                    disabled={isChatLoading}
                                    onClick={() => handleSendChatMessage(undefined, { isRetry: true, replaceIndex: index })}
                                    className="px-2.5 py-1 rounded bg-amber-500/25 hover:bg-amber-500/40 border border-amber-400/50 text-amber-100 font-mono text-[9.5px] font-bold cursor-pointer disabled:opacity-40 shrink-0 transition-colors"
                                  >
                                    Tentar novamente
                                  </button>
                                )}
                              </div>
                            )}

                          <div className="flex items-center justify-between pt-1.5 border-t border-nova-border/20 mt-1 select-none">
                            <div className="flex items-center gap-1">
                              <CopyButton text={formatMessageForCopy(msg)} />
                              <span className="text-[8px] text-gray-500 font-mono uppercase tracking-wider">Copiar</span>
                            </div>
                            <span className="block text-[8px] text-gray-500 font-mono font-light">
                              {msg.timestamp}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}

                    {isChatLoading && (
                      <div className="flex gap-3 max-w-[92%] mr-auto items-start">
                        <div className="w-7 h-7 rounded-lg bg-nova-cyan/10 border border-nova-cyan/30 flex items-center justify-center shrink-0">
                          <Sparkles className="w-4 h-4 text-nova-cyan animate-pulse" />
                        </div>
                        <div className="bg-[#111827]/90 border border-nova-cyan/35 rounded-xl p-3.5 text-xs text-slate-200 font-mono space-y-2 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-nova-cyan font-bold">
                              Sophira Integrada está processando...
                            </span>
                            <span className="text-amber-300 font-bold tabular-nums shrink-0">
                              {chatElapsedSec}s / 48s
                            </span>
                          </div>
                          <p className="text-[10px] font-sans text-slate-300 leading-snug">
                            {chatElapsedSec >= 35
                              ? "Tempo próximo do limite operacional de 48s. Se falhar, o canal exibirá contingência local com opção de nova tentativa."
                              : chatElapsedSec >= 15
                                ? "Processamento estendido em andamento no servidor; você pode aguardar ou cancelar sem perder o histórico."
                                : "Estruturando leitura relacional na Sophira Integrada (λ → 0) mantendo sua decisão soberana (λ > 0)."}
                          </p>
                          <div className="pt-0.5">
                            <button
                              type="button"
                              onClick={cancelChatRequest}
                              className="px-2.5 py-1 rounded bg-rose-950/70 hover:bg-rose-900/80 border border-rose-500/50 text-rose-100 text-[10px] font-mono font-bold cursor-pointer transition-colors"
                            >
                              Cancelar consulta
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Quick Preset Prompts panel */}
                  <div className="px-4 py-2 bg-black/35 border-t border-nova-border flex flex-col gap-1.5">
                    <span className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Orientação no Ecossistema, Drenagem &amp; Calibragem:</span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        disabled={isChatLoading}
                        onClick={() => handleSendChatMessage("Por onde começar na N.O.V.A. e o que cada camada da interface faz?")}
                        className="py-1 px-2.5 rounded bg-emerald-950/40 hover:bg-emerald-900/40 text-emerald-300 hover:text-white transition-all text-[9.5px] font-mono border border-emerald-500/35 cursor-pointer disabled:opacity-50 font-semibold"
                      >
                        Por onde começar?
                      </button>
                      <button
                        type="button"
                        disabled={isChatLoading}
                        onClick={() => handleSendChatMessage("Qual instrumento da interface devo usar agora para analisar minha situação atual?")}
                        className="py-1 px-2.5 rounded bg-emerald-950/40 hover:bg-emerald-900/40 text-emerald-300 hover:text-white transition-all text-[9.5px] font-mono border border-emerald-500/35 cursor-pointer disabled:opacity-50 font-semibold"
                      >
                        Qual instrumento usar?
                      </button>
                      <button
                        type="button"
                        disabled={isChatLoading}
                        onClick={() => handleSendChatMessage("Qual a diferença estrutural entre as 8 Marchas (D8), o PATI e o Atlas de 50 Pontos?")}
                        className="py-1 px-2.5 rounded bg-nova-border/40 hover:bg-nova-cyan/15 text-slate-200 hover:text-white transition-all text-[9.5px] font-mono border border-nova-border/70 cursor-pointer disabled:opacity-50"
                      >
                        Marchas D8 vs Atlas
                      </button>
                      <button
                        type="button"
                        disabled={isChatLoading}
                        onClick={() => handleSendChatMessage("Como mitigar e equilibrar minha rampa de Saúde agora?")}
                        className="py-1 px-2.2 rounded bg-nova-border/40 hover:bg-nova-purple/15 text-gray-300 hover:text-white transition-all text-[9.5px] font-mono border border-nova-border/70 cursor-pointer disabled:opacity-50"
                      >
                        Ajuda com Saúde (Delta)
                      </button>
                      <button
                        type="button"
                        disabled={isChatLoading}
                        onClick={() => handleSendChatMessage("Me indique ações pragmáticas e imediatas para limpar o meu Fosso de Drenagem.")}
                        className="py-1 px-2.2 rounded bg-nova-border/40 hover:bg-nova-purple/15 text-gray-300 hover:text-white transition-all text-[9.5px] font-mono border border-nova-border/70 cursor-pointer disabled:opacity-50"
                      >
                        Drenar meu Fosso
                      </button>
                      <button
                        type="button"
                        disabled={isChatLoading}
                        onClick={() => handleSendChatMessage(`Explique como a minha Marcha Ativa atual (${formData.marchaAtivaOverride}) impacta a consistência operacional.`)}
                        className="py-1 px-2.2 rounded bg-nova-border/40 hover:bg-nova-purple/15 text-gray-300 hover:text-white transition-all text-[9.5px] font-mono border border-nova-border/70 cursor-pointer disabled:opacity-50"
                      >
                        Explicar minha Marcha
                      </button>
                      <button
                        type="button"
                        disabled={isChatLoading}
                        onClick={() => handleSendChatMessage("Como posso refletir sobre a formulação da minha pergunta para ampliar a precisão do campo de reflexão, preservando a minha intenção original? (Perguntas & Resolução - Dica)")}
                        className="py-1 px-2.2 rounded bg-cyan-950/40 hover:bg-cyan-900/40 text-cyan-300 hover:text-white transition-all text-[9.5px] font-mono border border-cyan-500/30 cursor-pointer disabled:opacity-50 flex items-center gap-1 font-semibold"
                      >
                        <HelpCircle className="w-3 h-3 text-cyan-400" />
                        <span>Perguntas & Resolução (Dica)</span>
                      </button>
                      <button
                        type="button"
                        disabled={isChatLoading}
                        onClick={() => handleSendChatMessage("Consultar o Atlas N.O.V.A.: quais pontos dos Campos Energético, Vital, Interior, Coletivo ou Cósmico se aplicam à minha configuração atual?")}
                        className="py-1 px-2.2 rounded bg-amber-950/40 hover:bg-amber-900/40 text-amber-300 hover:text-white transition-all text-[9.5px] font-mono border border-amber-500/30 cursor-pointer disabled:opacity-50 flex items-center gap-1 font-semibold"
                        title="Consultar correlação cartográfica no Atlas N.O.V.A. (50 Pontos)"
                      >
                        <Compass className="w-3 h-3 text-amber-400" />
                        <span>Consultar Atlas (50P)</span>
                      </button>
                    </div>
                  </div>

                  {/* Message Composer block */}
                  <div className="p-4 bg-slate-950/80 border-t border-nova-border">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendChatMessage();
                      }}
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        value={typedMessage}
                        onChange={(e) => setTypedMessage(e.target.value)}
                        placeholder="Ex.: Como reduzir ruídos?"
                        disabled={isChatLoading}
                        className="flex-1 bg-black/60 border border-nova-border rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-nova-cyan font-sans transition-all disabled:opacity-50"
                      />
                      <button
                        type="submit"
                        disabled={!typedMessage.trim() || isChatLoading}
                        className="p-2.5 rounded bg-gradient-to-r from-nova-purple to-[#6366f1] hover:opacity-90 transition-all text-white cursor-pointer disabled:opacity-40 flex items-center justify-center shrink-0 border border-nova-purple/20"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                    <p className="text-[9.5px] text-slate-400 font-sans leading-snug mt-2">
                      Parâmetros e cenários salvos ficam no <span className="font-mono">localStorage</span> deste navegador; o histórico desta conversa permanece apenas no estado desta aba enquanto aberta. O texto enviado no chat é encaminhado ao backend e processado por um provedor de IA (Google Gemini API) para gerar respostas.
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[8px] text-gray-500 font-mono mt-1.5 uppercase tracking-wider">
                      <span>Sophira Integrada (λ → 0) · Decisão humana (λ &gt; 0) · Distinta da Sophira β externa.</span>
                      <button
                        type="button"
                        onClick={() => setSophiraSubTab("creator")}
                        className="text-nova-cyan hover:underline cursor-pointer text-left"
                      >
                        Quem é Matheus P. Wolvo (Matheus A. G. D. Silva)
                      </button>
                    </div>
                  </div>
                </>
              ) : sophiraSubTab === "modules" ? (
                <div className="flex-1 flex flex-col overflow-hidden bg-black/20">
                  {/* Module Tuner Area - Scrollable */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {/* Mode Selector */}
                    <div className="bg-[#111827]/70 border border-nova-border rounded-lg p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-gray-300 uppercase tracking-wider">SELEÇÃO DE ESCOPO DE ANÁLISE</span>
                        <span className="text-[8px] font-mono text-nova-cyan font-bold uppercase tracking-widest">Sintonizador N.O.V.A</span>
                      </div>
                      <p className="text-[9.5px] text-gray-400 font-sans leading-relaxed">
                        Selecione quais dos 5 módulos principais deseja responder e calibrar. Você pode atuar neles **juntos** ou **separadamente**.
                      </p>
                      
                      {/* Presets to toggle all/none */}
                      <div className="flex gap-2 pt-1 border-t border-nova-border/30">
                        <button
                          type="button"
                          onClick={() => setSophiraActiveModules([0, 1, 2, 3, 4])}
                          className="flex-1 py-1 text-center text-[8px] font-mono bg-nova-purple/20 hover:bg-nova-purple/40 text-nova-cyan rounded border border-nova-purple/30 cursor-pointer"
                        >
                          TODOS (JUNTOS)
                        </button>
                        <button
                          type="button"
                          onClick={() => setSophiraActiveModules([])}
                          className="flex-1 py-1 text-center text-[8px] font-mono bg-black/40 hover:bg-black/60 text-slate-400 rounded border border-nova-border/40 cursor-pointer"
                        >
                          LIMPAR SELEÇÃO
                        </button>
                      </div>

                      {/* 5 Modules Toggles */}
                      <div className="grid grid-cols-2 xs:grid-cols-3 gap-1.5 pt-2">
                        {[
                          { id: 0, structureId: "radar_delta" as StructureSealId, label: "Mód. 1: Radar-Δ", color: "border-amber-500/35 text-amber-300 bg-amber-500/5" },
                          { id: 1, structureId: "sala_circular" as StructureSealId, label: "Mód. 2: Sala Circular", color: "border-cyan-500/35 text-cyan-300 bg-cyan-500/5" },
                          { id: 2, structureId: "camara_compressao" as StructureSealId, label: "Mód. 3: Compressão", color: "border-teal-500/35 text-teal-300 bg-teal-500/5" },
                          { id: 3, structureId: "malha_12_pontos" as StructureSealId, label: "Mód. 4: Malha 12P", color: "border-violet-500/35 text-violet-300 bg-violet-500/5" },
                          { id: 4, structureId: "fosso" as StructureSealId, label: "Mód. 5: Fosso", color: "border-pink-500/35 text-pink-300 bg-pink-500/5" }
                        ].map(mod => {
                          const isActive = sophiraActiveModules.includes(mod.id);
                          return (
                            <button
                              key={mod.id}
                              data-structure-id={mod.structureId}
                              type="button"
                              onClick={() => {
                                if (isActive) {
                                  setSophiraActiveModules(prev => prev.filter(x => x !== mod.id));
                                } else {
                                  setSophiraActiveModules(prev => [...prev, mod.id].sort());
                                }
                              }}
                              className={`py-1.5 px-2 rounded border text-[8.5px] font-mono text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                isActive 
                                  ? `${mod.color} border-opacity-100 font-bold shadow-[0_0_8px_rgba(139,92,246,0.1)]` 
                                  : "border-nova-border text-slate-500 hover:text-slate-300 bg-black/20"
                              }`}
                            >
                              <StructureSeal structureId={mod.structureId} size="xs" showFrame={false} />
                              <span className="truncate">{mod.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Compact Interactive Forms for selected modules */}
                    <div className="space-y-3.5">
                      {sophiraActiveModules.length === 0 && (
                        <div className="p-8 text-center bg-black/45 border border-dashed border-nova-border rounded-lg text-xs text-slate-500 font-mono">
                          Nenhum módulo selecionado para sintonização. Marque os módulos acima para exibir os controles de resposta rápida.
                        </div>
                      )}

                      {/* M1: Radar-Δ */}
                      {sophiraActiveModules.includes(0) && (
                        <div className="bg-[#111827]/75 border border-nova-border rounded-lg p-3 space-y-3">
                          <div className="flex items-center justify-between border-b border-nova-border/40 pb-1.5 select-none">
                            <span className="text-[9.5px] font-mono font-bold text-amber-300 flex items-center gap-1.5">
                              <StructureSeal structureId="radar_delta" size="xs" />
                              MÓD. 1: RADAR-Δ (VETORES DE ATRITO)
                            </span>
                            <span className="text-[8px] font-mono text-gray-500 font-bold uppercase">Escala 0-10</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { key: "energia", label: "⚡ Energia" },
                              { key: "tempo", label: "⏰ Tempo" },
                              { key: "dinheiro", label: "💵 Dinheiro" },
                              { key: "relacionamentos", label: "👥 Relacionamentos" },
                              { key: "projeto", label: "💼 Projeto" },
                              { key: "saude", label: "❤️ Saúde" }
                            ].map(item => {
                              const val = formData.radarDelta[item.key as keyof RadarDeltaInputs] || 0;
                              return (
                                <div key={item.key} className="space-y-1">
                                  <div className="flex justify-between text-[8.5px] font-mono text-gray-400">
                                    <span>{item.label}</span>
                                    <span className="text-cyan-400 font-bold">{val}</span>
                                  </div>
                                  <input
                                    type="range"
                                    min="0"
                                    max="10"
                                    value={val}
                                    onChange={(e) => {
                                      const num = parseInt(e.target.value);
                                      updateFormDataAsOperator(prev => ({
                                        ...prev,
                                        radarDelta: { ...prev.radarDelta, [item.key]: num }
                                      }));
                                    }}
                                    className="w-full accent-nova-cyan h-1 bg-black/60 rounded outline-none"
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* M2: Sala Circular */}
                      {sophiraActiveModules.includes(1) && (
                        <div className="bg-[#111827]/75 border border-nova-border rounded-lg p-3 space-y-3">
                          <div className="flex items-center justify-between border-b border-nova-border/40 pb-1.5 select-none">
                            <span className="text-[9.5px] font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                              <StructureSeal structureId="sala_circular" size="xs" />
                              MÓD. 2: SALA CIRCULAR (PROCESSAMENTO)
                            </span>
                          </div>
                          
                          <div className="space-y-3">
                            {/* Vale Processamento slider */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[8.5px] font-mono text-gray-400">
                                <span>Valor do Processamento (Vale a pena?)</span>
                                <span className="text-emerald-400 font-bold">{formData.salaCircular.valeProcessamento}/10</span>
                              </div>
                              <input
                                type="range"
                                min="0"
                                max="10"
                                value={formData.salaCircular.valeProcessamento}
                                onChange={(e) => {
                                  const num = parseInt(e.target.value);
                                  updateFormDataAsOperator(prev => ({
                                    ...prev,
                                    salaCircular: { ...prev.salaCircular, valeProcessamento: num }
                                  }));
                                }}
                                className="w-full accent-emerald-400 h-1 bg-black/60 rounded outline-none"
                              />
                            </div>

                            {/* Toggles */}
                            <div className="grid grid-cols-2 gap-2 text-[8.5px] font-mono">
                              {[
                                { key: "coerenciaEstrutural", label: "Coerência Estrutural" },
                                { key: "custoEnergetico", label: "Custo Energético Alto" },
                                { key: "recorrencia", label: "Recorrência Ativa" },
                                { key: "valorProcessamento", label: "Valor Prático Alto" }
                              ].map(toggle => {
                                const checked = !!formData.salaCircular[toggle.key as keyof typeof formData.salaCircular];
                                return (
                                  <button
                                    key={toggle.key}
                                    type="button"
                                    onClick={() => {
                                      updateFormDataAsOperator(prev => ({
                                        ...prev,
                                        salaCircular: { ...prev.salaCircular, [toggle.key]: !checked }
                                      }));
                                    }}
                                    className={`py-1.5 px-2 rounded border text-left transition-all flex items-center justify-between cursor-pointer ${
                                      checked
                                        ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold"
                                        : "bg-black/30 border-nova-border/60 text-slate-500"
                                    }`}
                                  >
                                    <span>{toggle.label}</span>
                                    <span className={`w-1.5 h-1.5 rounded-full ${checked ? "bg-emerald-400 animate-pulse" : "bg-slate-700"}`} />
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* M3: Compressão */}
                      {sophiraActiveModules.includes(2) && (
                        <div className="bg-[#111827]/75 border border-nova-border rounded-lg p-3 space-y-2">
                          <div className="flex items-center justify-between border-b border-nova-border/40 pb-1.5 select-none">
                            <span className="text-[9.5px] font-mono font-bold text-teal-300 flex items-center gap-1.5">
                              <StructureSeal structureId="camara_compressao" size="xs" />
                              MÓD. 3: COMPRESSÃO REFLEXIVA
                            </span>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-gray-400 block">Descreva a dor ou gargalo de estrangulamento:</label>
                            <textarea
                              value={formData.compressao}
                              onChange={(e) => {
                                const val = e.target.value;
                                updateFormDataAsOperator(prev => ({ ...prev, compressao: val }));
                              }}
                              className="w-full h-16 bg-black/60 border border-nova-border rounded p-2 text-[10.5px] font-sans text-white focus:outline-none focus:border-amber-400 resize-none"
                              placeholder="Que atrito de compressão sistêmica você está enfrentando?"
                            />
                          </div>
                        </div>
                      )}

                      {/* M4: Malha dos 12 Pontos */}
                      {sophiraActiveModules.includes(3) && (
                        <div className="bg-[#111827]/75 border border-nova-border rounded-lg p-3 space-y-3">
                          <div className="flex items-center justify-between border-b border-nova-border/40 pb-1.5 select-none">
                            <span className="text-[9.5px] font-mono font-bold text-violet-300 flex items-center gap-1.5">
                              <StructureSeal structureId="malha_12_pontos" size="xs" />
                              MÓD. 4: MALHA DOS 12 PONTOS
                            </span>
                          </div>
                          
                          <div className="space-y-2 text-[8.5px] font-mono">
                            {[
                              { key: "fixadores", label: "Fixadores Ativos" },
                              { key: "pontes", label: "Pontas de Tensão / Pontes" },
                              { key: "dependencias", label: "Gargalos / Dependências" },
                              { key: "lambdaLinha", label: "Limiar de Ruptura (λ')" }
                            ].map(field => {
                              const val = formData.malha[field.key as keyof typeof formData.malha] || "";
                              return (
                                <div key={field.key} className="space-y-1">
                                  <label className="text-gray-400 block">{field.label}:</label>
                                  <input
                                    type="text"
                                    value={typeof val === "string" ? val : ""}
                                    onChange={(e) => {
                                      const text = e.target.value;
                                      updateFormDataAsOperator(prev => ({
                                        ...prev,
                                        malha: { ...prev.malha, [field.key]: text }
                                      }));
                                    }}
                                    className="w-full bg-black/60 border border-nova-border rounded px-2 py-1 text-[10px] text-white focus:outline-none focus:border-purple-400 font-sans"
                                    placeholder={`Descrever ${field.label.toLowerCase()}...`}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* M5: Fosso */}
                      {sophiraActiveModules.includes(4) && (
                        <div className="bg-[#111827]/75 border border-nova-border rounded-lg p-3 space-y-3">
                          <div className="flex items-center justify-between border-b border-nova-border/40 pb-1.5 select-none">
                            <span className="text-[9.5px] font-mono font-bold text-pink-300 flex items-center gap-1.5">
                              <StructureSeal structureId="fosso" size="xs" />
                              MÓD. 5: FOSSO OPERATIVO (DRENAGEM)
                            </span>
                          </div>
                          
                          <div className="space-y-2 text-[8.5px] font-mono">
                            {[
                              { key: "massaNaoRecorrente", label: "Massa Não Recorrente" },
                              { key: "redundancia", label: "Redundância Sistêmica" },
                              { key: "ruidoResidual", label: "Ruído Residual" },
                              { key: "analiseSemRetorno", label: "Análise Sem Retorno" }
                            ].map(field => {
                              const val = formData.fosso[field.key as keyof typeof formData.fosso] || "";
                              return (
                                <div key={field.key} className="space-y-1">
                                  <label className="text-gray-400 block">{field.label}:</label>
                                  <input
                                    type="text"
                                    value={typeof val === "string" ? val : ""}
                                    onChange={(e) => {
                                      const text = e.target.value;
                                      updateFormDataAsOperator(prev => ({
                                        ...prev,
                                        fosso: { ...prev.fosso, [field.key]: text }
                                      }));
                                    }}
                                    className="w-full bg-black/60 border border-nova-border rounded px-2 py-1 text-[10px] text-white focus:outline-none focus:border-red-400 font-sans"
                                    placeholder={`Descrever ${field.label.toLowerCase()}...`}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sintonizar AI Actions Footer Block */}
                  <div className="p-4 bg-slate-950/95 border-t border-nova-border space-y-2">
                    <span className="text-[8px] font-mono text-gray-400 uppercase tracking-widest block text-center">INTEGRAÇÃO DE SINTONIA SOPHIRA AI:</span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const activeLabels = [
                            "Mód. 1: Radar-Δ",
                            "Mód. 2: Sala Circular",
                            "Mód. 3: Compressão Reflexiva",
                            "Mód. 4: Malha dos 12 Pontos",
                            "Mód. 5: Fosso Operativo"
                          ].filter((_, idx) => sophiraActiveModules.includes(idx));

                          if (activeLabels.length === 0) return;

                          setSophiraSubTab("chat");
                          const prompt = `Gostaria de sintonizar por meio de perguntas os seguintes módulos de diagnóstico: ${activeLabels.join(", ")}.\n\nPor favor, me faça perguntas inteligentes, focadas e profundas para que eu possa respondê-las juntas ou separadas e obter a calibragem ideal via Sophira Integrada!`;
                          handleSendChatMessage(prompt);
                        }}
                        disabled={sophiraActiveModules.length === 0}
                        className="flex-1 py-2 px-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:brightness-110 active:scale-[0.98] text-white rounded font-mono font-bold text-[9px] uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-40"
                      >
                        <Bot className="w-3.5 h-3.5 text-white" />
                        <span>FAZER PERGUNTAS</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const activeLabels = [
                            "Mód. 1: Radar-Δ",
                            "Mód. 2: Sala Circular",
                            "Mód. 3: Compressão Reflexiva",
                            "Mód. 4: Malha dos 12 Pontos",
                            "Mód. 5: Fosso Operativo"
                          ].filter((_, idx) => sophiraActiveModules.includes(idx));

                          if (activeLabels.length === 0) return;

                          setSophiraSubTab("chat");
                          const prompt = `Por favor, faça uma análise reflexiva causal profunda dos parâmetros atuais dos seguintes módulos: ${activeLabels.join(", ")}.\n\nSinalize incoerências causais, me aponte os desvios e gere recomendações de calibração automática no objeto de dados.`;
                          handleSendChatMessage(prompt);
                        }}
                        disabled={sophiraActiveModules.length === 0}
                        className="flex-1 py-2 px-3 bg-gradient-to-r from-nova-purple to-indigo-600 hover:brightness-110 active:scale-[0.98] text-white rounded font-mono font-bold text-[9px] uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-40"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-white" />
                        <span>RE-CALIBRAR POR IA</span>
                      </button>
                    </div>
                    <span className="block text-[7.5px] text-gray-500 font-mono text-center uppercase tracking-wider">
                      Responda via formulário acima ou debata com a Sophira Integrada via Chat
                    </span>
                  </div>
                </div>
              ) : sophiraSubTab === "atlas" ? (
                <div className="flex-1 flex flex-col overflow-hidden bg-black/20 p-2 sm:p-3">
                  <Suspense fallback={<div className="p-6 text-center text-xs font-mono text-slate-400">Carregando explorador do Atlas...</div>}>
                    <AtlasDrawerExplorer
                      onSendToSophira={(prompt) => {
                        setSophiraSubTab("chat");
                        handleSendChatMessage(prompt);
                      }}
                      onOpenFullAtlas={() => {
                        pushReturnPoint();
                        setIsChatOpen(false);
                        setIsAnalysisPanelOpen(false);
                        setActiveTab("atlas");
                      }}
                    />
                  </Suspense>
                </div>
              ) : sophiraSubTab === "interop" ? (
                <div className="flex-1 overflow-y-auto p-4 bg-black/20">
                  <SharedInteropContextExporter
                    platform="sophira"
                    canonicalUrl={resolvePublicCanonicalUrl(
                      typeof window !== "undefined" ? window.location.origin : undefined
                    )}
                    sophiraSession={{
                      lambdaValue: formData.estadoReflexivoAtual,
                      marcha: formData.marchaAtivaOverride || currentMarchaInfo.id,
                      modoLambdaLivre: formData.modoLambdaLivre,
                      radarDelta: { ...formData.radarDelta },
                      compressao: formData.compressao
                    }}
                    onOpenFullInterop={() => {
                      pushReturnPoint();
                      setIsChatOpen(false);
                      setIsAnalysisPanelOpen(false);
                      setActiveTab("interop");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                </div>
              ) : (
                <SobreCriador onBackToChat={() => setSophiraSubTab("chat")} />
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* GUIDED TOUR TOOLTIP OVERLAY */}
      <AnimatePresence>
        {tourStep !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 max-w-lg w-[calc(100vw-2rem)] sm:w-[500px] bg-[#0e0a1a]/98 backdrop-blur-md border border-purple-500/70 rounded-2xl shadow-[0_0_35px_rgba(168,85,247,0.35),0_20px_50px_rgba(0,0,0,0.95)] text-left overflow-hidden select-none"
          >
            {/* Top Purple Progress Bar */}
            <div className="w-full h-1 bg-black/90 relative overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-400 transition-all duration-300 shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                style={{ width: `${((tourStep + 1) / TOUR_STEPS.length) * 100}%` }}
              />
            </div>

            <div className="p-5 sm:p-6 space-y-3.5">
              {/* Header with Purple Badge, Step Indicator & Close */}
              <div className="flex items-center justify-between border-b border-purple-500/20 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Tour N.O.V.A.</span>
                  </div>
                  <span className="text-xs font-mono text-purple-300/80">
                    Etapa {tourStep + 1} de {TOUR_STEPS.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setTourStep(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-all cursor-pointer"
                  title="Encerrar Tour (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Step Title */}
              <div className="space-y-1">
                <h4 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide leading-snug">
                  {TOUR_STEPS[tourStep].title}
                </h4>
                {TOUR_STEPS[tourStep].category && (
                  <span className="inline-block text-[11px] font-mono font-semibold uppercase text-purple-400">
                    {TOUR_STEPS[tourStep].category}
                  </span>
                )}
              </div>

              {/* Step Description - Comfortable, clear typography */}
              <p className="text-sm text-slate-200 leading-relaxed font-sans">
                {TOUR_STEPS[tourStep].text}
              </p>

              {/* Operational Tip Card in Sleek Purple */}
              <div className="p-3 bg-purple-950/40 border-l-4 border-purple-500 rounded-r-lg text-xs sm:text-[13px] text-purple-200 leading-relaxed font-sans">
                <span className="font-mono uppercase text-[11px] tracking-wider text-purple-300 font-bold block mb-0.5">
                  Dica:
                </span>
                <span>{TOUR_STEPS[tourStep].tip}</span>
              </div>

              {/* Minimal Functional Controls (1 ou 2 botões) */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-purple-500/20">
                <button
                  type="button"
                  onClick={() => setTourStep(null)}
                  className="text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  Pular Tour
                </button>

                <div className="flex items-center gap-2">
                  {tourStep > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const prev = tourStep - 1;
                        setTourStep(prev);
                        if (prev >= 3 && prev <= 8) {
                          setActiveStep(prev - 3);
                        }
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-purple-500/30 text-slate-200 text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                    >
                      <span>←</span>
                      <span>Voltar</span>
                    </button>
                  )}
                  
                  <button
                    type="button"
                    onClick={() => {
                      if (tourStep < TOUR_STEPS.length - 1) {
                        const next = tourStep + 1;
                        setTourStep(next);
                        if (next >= 3 && next <= 8) {
                          setActiveStep(next - 3);
                        }
                      } else {
                        setTourStep(null);
                      }
                    }}
                    className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.4)] flex items-center gap-1.5"
                  >
                    <span>{tourStep === TOUR_STEPS.length - 1 ? "Concluir ✓" : "Próximo"}</span>
                    {tourStep !== TOUR_STEPS.length - 1 && <span>→</span>}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL WIKI COMPENDIUM MODAL OVERLAY */}
      <AnimatePresence>
        {isFullWikiModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md overflow-hidden select-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative max-w-4xl w-full h-[85vh] bg-[#090e17] border border-nova-border rounded-lg shadow-[0_0_50px_rgba(139,92,246,0.15)] flex flex-col font-sans text-left overflow-hidden"
            >
              {/* Header */}
              <div className="p-5 border-b border-nova-border bg-gradient-to-r from-slate-900 to-black flex items-center justify-between gap-4 shrink-0">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-nova-cyan" />
                    <span className="text-[9px] font-mono text-nova-cyan tracking-widest uppercase font-extrabold bg-nova-cyan/5 border border-nova-cyan/20 px-2 py-0.5 rounded">
                      Compêndio Completo Unificado
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-white tracking-wide">
                    BIBLIOTECA TEÓRICA ECOSSISTEMA N.O.V.A.
                  </h3>
                  <p className="text-[10px] text-slate-400 font-mono leading-none">
                    DOI: {DOI_CANONICO} — COPIÁVEL E INTEGRADO
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={copyFullWikiToClipboard}
                    className={`p-2 rounded border font-mono text-[10px] flex items-center gap-1.5 transition-all cursor-pointer ${
                      copiedFullWiki
                        ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300 font-bold"
                        : "bg-nova-purple/20 border-nova-purple/40 text-nova-cyan hover:bg-nova-purple/40 font-bold hover:shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                    }`}
                    title="Copiar os itens selecionados"
                  >
                    {copiedFullWiki ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>COPIADO!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-nova-cyan" />
                        <span>COPIAR SELEÇÃO ({getSelectedWikiCount()})</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFullWikiModalOpen(false)}
                    className="p-2 text-slate-400 hover:text-white rounded hover:bg-white/5 border border-nova-border/50 hover:border-gray-500 transition-all cursor-pointer flex items-center justify-center"
                    title="Fechar Modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Category Selection Panel */}
              <div className="px-5 py-3.5 bg-black/60 border-b border-nova-border/70 flex flex-col gap-3 shrink-0 select-none">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                    <Sliders className="w-3.5 h-3.5 text-nova-cyan" />
                    <span>Seletor Inteligente de Cópia & Exportação (Gere seu Recorte)</span>
                  </div>

                  {/* Mode Toggle Tabs */}
                  <div className="flex bg-black/50 p-1 rounded border border-nova-border/50 gap-1 self-start sm:self-center">
                    <button
                      type="button"
                      onClick={() => setWikiModalMode("visual")}
                      className={`px-3 py-1 text-[9px] font-mono uppercase font-bold rounded transition-all cursor-pointer ${
                        wikiModalMode === "visual"
                          ? "bg-nova-purple/20 text-nova-cyan border border-nova-purple/40"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      📦 Modo Cartões
                    </button>
                    <button
                      type="button"
                      onClick={() => setWikiModalMode("ai-text")}
                      className={`px-3 py-1 text-[9px] font-mono uppercase font-bold rounded transition-all cursor-pointer ${
                        wikiModalMode === "ai-text"
                          ? "bg-nova-purple/20 text-nova-cyan border border-nova-purple/40"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      ✍️ Modo Copiar para IA (Texto Puro)
                    </button>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedWikiCats(["camada1", "camada2", "camada3", "protocols", "catalog", "lenses", "fixadores", "pontes", "fosso", "diagnosticos"])}
                      className="text-[9px] font-mono text-nova-cyan hover:underline transition-all bg-transparent border-0 cursor-pointer uppercase font-extrabold"
                    >
                      Selecionar Tudo
                    </button>
                    <span className="text-slate-600 font-mono text-[9px]">•</span>
                    <button
                      type="button"
                      onClick={() => setSelectedWikiCats([])}
                      className="text-[9px] font-mono text-rose-400 hover:underline transition-all bg-transparent border-0 cursor-pointer uppercase font-extrabold"
                    >
                      Limpar Tudo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { key: "camada1", label: "📚 Camada 1: Axiomas", color: "border-nova-purple/50 text-nova-purple" },
                    { key: "camada2", label: "⚙️ Camada 2: Operação", color: "border-amber-500/50 text-amber-400" },
                    { key: "camada3", label: "🔬 Camada 3: DOI Equações", color: "border-nova-cyan/50 text-nova-cyan" },
                    { key: "protocols", label: "⚡ Camada 4: Protocolos", color: "border-pink-500/50 text-pink-400" },
                    { key: "catalog", label: "📁 Catálogo & DOI", color: "border-emerald-500/50 text-emerald-450" },
                    { key: "lenses", label: "👁️ Lentes Gravitacionais", color: "border-purple-500/50 text-purple-400" },
                    { key: "fixadores", label: "⚓ Fixadores & Âncoras", color: "border-indigo-500/50 text-indigo-400" },
                    { key: "pontes", label: "🌉 Pontes & Projeções", color: "border-emerald-500/50 text-emerald-450" },
                    { key: "fosso", label: "🕳️ Fosso & Drenagem", color: "border-rose-500/50 text-rose-400" },
                    { key: "diagnosticos", label: "📊 Regimes & Diagnósticos", color: "border-teal-500/50 text-teal-400" }
                  ].map(cat => {
                    const isSelected = selectedWikiCats.includes(cat.key);
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setSelectedWikiCats(prev => prev.filter(k => k !== cat.key));
                          } else {
                            setSelectedWikiCats(prev => [...prev, cat.key]);
                          }
                        }}
                        className={`px-2.5 py-1.5 rounded border text-left text-[9px] md:text-[10px] font-mono transition-all duration-200 cursor-pointer flex items-center justify-between gap-1.5 hover:shadow-[0_0_6px_rgba(6,182,212,0.1)] ${
                          isSelected 
                            ? "bg-slate-900 border-nova-cyan/85 text-white font-extrabold shadow-[inset_0_0_8px_rgba(6,182,212,0.15)]" 
                            : "bg-black/35 border-nova-border/50 text-slate-500"
                        }`}
                      >
                        <span className="truncate">{cat.label}</span>
                        <div className={`w-2.5 h-2.5 rounded-sm flex items-center justify-center border transition-all shrink-0 ${
                          isSelected ? "bg-nova-cyan/20 border-nova-cyan" : "border-slate-700"
                        }`}>
                          {isSelected && <div className="w-1.5 h-1.5 bg-nova-cyan rounded-xs" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable Content Pane */}
              {wikiModalMode === "ai-text" ? (
                <div className="flex-1 overflow-hidden flex flex-col p-6 space-y-4">
                  <div className="p-4 bg-black/45 rounded border border-nova-border/50 font-mono text-[10px] text-slate-400 shrink-0 select-text leading-relaxed">
                    <p className="font-bold text-nova-cyan mb-1 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-nova-cyan" /> COMPÊNDIO DE TEXTO PURO (MARKDOWN) - EXCELENTE PARA LEITURA EM IA:
                    </p>
                    Para alimentar o Google Gemini, NotebookLM ou qualquer outro assistente de IA, use o campo abaixo. Clique no botão "SELECIONAR E COPIAR TUDO" ou use as teclas de atalho padrão do seu sistema dentro da caixa de texto para copiar tudo de forma segura e garantida, mesmo que você esteja usando o app dentro de um iframe.
                  </div>
                  <div className="relative flex-1 flex flex-col min-h-0">
                    <textarea
                      readOnly
                      value={getFullWikiText()}
                      onClick={(e) => (e.target as HTMLTextAreaElement).select()}
                      className="flex-1 w-full p-4 bg-[#05080e] border border-nova-border rounded text-xs font-mono text-slate-200 focus:border-nova-cyan outline-none resize-none overflow-y-auto"
                      placeholder="Nenhum bloco de conhecimento selecionado..."
                    />
                    <div className="absolute bottom-3 right-3 flex gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const ok = await robustCopyToClipboard(getFullWikiText());
                            if (ok) {
                              setCopiedFullWiki(true);
                              setTimeout(() => setCopiedFullWiki(false), 2000);
                            }
                          } catch (err) {
                            console.error("Copy failed");
                          }
                        }}
                        className={`px-3 py-1.5 rounded font-mono text-[10px] font-bold uppercase cursor-pointer transition-all ${
                          copiedFullWiki
                            ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.3)]"
                            : "bg-nova-purple/20 border-nova-purple/40 text-nova-cyan hover:bg-nova-purple/45"
                        }`}
                      >
                        {copiedFullWiki ? "✓ COPIADO COM SUCESSO!" : "📋 SELECIONAR E COPIAR TUDO"}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-10 select-text selection:bg-nova-purple/30">
                  <div className="p-4 bg-black/40 rounded-lg border border-nova-border/40 font-mono text-[10px] text-slate-400 leading-relaxed">
                  <p className="font-bold text-nova-cyan mb-1 flex items-center gap-1">
                    <BookOpen className="w-3 h-3 text-nova-cyan" /> NOTA DE DIRETRIZ EPISTÊMICA:
                  </p>
                  As estruturas e equações teóricas descritas abaixo são invariantes e universais, agindo como leis de conservação de coerência para mitigar a entropia e perdas energéticas do sistema. No entanto, a forma existencial, as rotinas práticas diárias e a fiação de ritos de cada operador são completamente personalizáveis e pessoais. Use este compêndio para sintonizar a sua própria realidade de forma soberana.
                </div>

                {/* Camada 1 */}
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-nova-purple uppercase tracking-widest border-b border-nova-purple/30 pb-1.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-nova-purple animate-pulse" />
                    CAMADA 1: AXIOMAS FUNDAMENTAIS ({CAMADA_1_TERMS.length} ARTIGOS)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CAMADA_1_TERMS.map(term => (
                      <div key={term.id} className="p-4 rounded-lg bg-nova-surface border border-nova-border/70 hover:border-gray-500 transition-all space-y-2.5">
                        <div className="flex items-center justify-between gap-2 border-b border-nova-border/30 pb-1.5">
                          <span className="font-mono text-xs font-bold text-white uppercase tracking-wide truncate">{term.title}</span>
                          <span className="text-[8px] font-mono text-slate-500 font-semibold uppercase bg-black/45 border border-nova-border/40 px-1.5 rounded shrink-0">REF: {term.id.toUpperCase()}</span>
                        </div>
                        <p className="text-[10.5px] text-slate-400 font-sans leading-relaxed">{term.summary}</p>
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono text-nova-cyan block font-bold">DEFINIÇÃO & AXIOMA:</span>
                          <p className="text-[11px] text-slate-300 leading-relaxed font-sans whitespace-pre-wrap bg-black/30 p-2.5 rounded border border-nova-border/30">{term.definition}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Camada 2 */}
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-amber-500 uppercase tracking-widest border-b border-amber-500/30 pb-1.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    CAMADA 2: ELEMENTOS INTERMEDIÁRIOS DE OPERAÇÃO ({CAMADA_2_TERMS.length} ARTIGOS)
                  </h4>
                  <div className="space-y-4">
                    {CAMADA_2_TERMS.map(term => (
                      <div key={term.id} className="p-5 rounded-lg bg-nova-surface border border-nova-border/70 hover:border-gray-500 transition-all space-y-4">
                        <div className="flex items-center justify-between gap-2 border-b border-nova-border/30 pb-2">
                          <div className="space-y-0.5">
                            <span className="text-[8px] font-mono text-nova-cyan bg-nova-cyan/5 border border-nova-cyan/20 px-1.5 py-0.2 rounded uppercase font-bold">{term.category}</span>
                            <span className="font-mono text-xs font-bold text-white block uppercase tracking-wide">{term.title}</span>
                          </div>
                          <span className="text-[8px] font-mono text-slate-500 font-semibold uppercase bg-black/45 border border-nova-border/40 px-1.5 rounded shrink-0">REF: {term.id.toUpperCase()}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{term.summary}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-nova-purple block font-bold">DEFINIÇÃO & AXIOMA:</span>
                            <p className="text-[10.5px] text-slate-300 leading-relaxed font-sans whitespace-pre-wrap bg-black/30 p-3 rounded border border-nova-border/30 h-full">{term.definition}</p>
                          </div>
                          <div className="space-y-4">
                            {term.objective && (
                              <div className="space-y-0.5">
                                <span className="text-[9px] font-mono text-amber-400 block font-bold">I. OBJETIVO OPERACIONAL:</span>
                                <p className="text-[10.5px] text-slate-300 leading-relaxed font-sans whitespace-pre-wrap bg-black/30 p-2 rounded border border-nova-border/20">{term.objective}</p>
                              </div>
                            )}
                            {term.functioning && (
                              <div className="space-y-0.5">
                                <span className="text-[9px] font-mono text-nova-cyan block font-bold">II. FUNCIONAMENTO & DIRETRIZES:</span>
                                <p className="text-[10.5px] text-slate-300 leading-relaxed font-sans whitespace-pre-wrap bg-black/30 p-2 rounded border border-nova-border/20">{term.functioning}</p>
                              </div>
                            )}
                            {term.limitations && (
                              <div className="space-y-0.5">
                                <span className="text-[9px] font-mono text-rose-400 block font-bold">III. SALVAGUARDAS & LIMITAÇÕES:</span>
                                <p className="text-[10.5px] text-slate-300 leading-relaxed font-sans whitespace-pre-wrap bg-nova-purple/5 p-2 rounded border border-nova-purple/10">{term.limitations}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Camada 3 */}
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-nova-cyan uppercase tracking-widest border-b border-nova-cyan/30 pb-1.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-nova-cyan animate-pulse" />
                    CAMADA 3: CONEXÕES MATEMÁTICAS E DETALHES DOI ({CAMADA_3_TERMS.length} ARTIGOS)
                  </h4>
                  <div className="space-y-4">
                    {CAMADA_3_TERMS.map(term => (
                      <div key={term.id} className="p-5 rounded-lg bg-nova-surface border border-nova-border/70 hover:border-gray-500 transition-all space-y-4">
                        <div className="flex items-center justify-between gap-2 border-b border-nova-border/30 pb-2">
                          <div className="space-y-0.5">
                            <span className="text-[8px] font-mono text-nova-cyan bg-nova-cyan/5 border border-nova-cyan/20 px-1.5 py-0.2 rounded uppercase font-bold">{term.category}</span>
                            <span className="font-mono text-xs font-bold text-white block uppercase tracking-wide">{term.title}</span>
                          </div>
                          <span className="text-[8px] font-mono text-slate-500 font-semibold uppercase bg-black/45 border border-nova-border/40 px-1.5 rounded shrink-0">REF: {term.id.toUpperCase()}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{term.summary}</p>
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono text-nova-purple block font-bold">FORMALIZAÇÕES & EQUAÇÕES:</span>
                          <p className="text-[10.5px] text-slate-300 leading-relaxed font-sans whitespace-pre-wrap bg-black/50 p-4 rounded border border-nova-border/35">{term.definition}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Camada 4: Protocolos */}
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-pink-500 uppercase tracking-widest border-b border-pink-500/30 pb-1.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                    CAMADA 4: PROTOCOLOS OPERATIVOS ({CAMADA_PROTOCOLS_TERMS.length} ARTIGOS)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CAMADA_PROTOCOLS_TERMS.map(term => (
                      <div key={term.id} className="p-4 rounded-lg bg-nova-surface border border-nova-border/70 hover:border-gray-500 transition-all space-y-2.5">
                        <div className="flex items-center justify-between gap-2 border-b border-nova-border/30 pb-1.5">
                          <span className="font-mono text-xs font-bold text-white uppercase tracking-wide truncate">{term.title}</span>
                          <span className="text-[8px] font-mono text-slate-500 font-semibold uppercase bg-black/45 border border-nova-border/40 px-1.5 rounded shrink-0">REF: {term.id.toUpperCase()}</span>
                        </div>
                        <p className="text-[10.5px] text-slate-400 font-sans leading-relaxed">{term.summary}</p>
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono text-pink-450 block font-bold">ESTRUTURA OPERATIVA & DIRETRIZES:</span>
                          <p className="text-[11px] text-slate-300 leading-relaxed font-sans whitespace-pre-wrap bg-black/35 p-2.5 rounded border border-nova-border/30">{term.definition}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              )}

              {/* Footer Panel */}
              <div className="p-4 bg-slate-950 border-t border-nova-border shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left select-none">
                <span className="text-[9px] font-mono text-slate-500 uppercase">
                  UNIFICAÇÃO DO ECOSSISTEMA N.O.V.A. © MATHEUS ALEXANDRE G. D. DA SILVA / MATHEUS P. WOLVO
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([getFullWikiText()], { type: "text/plain;charset=utf-8" });
                    const element = document.createElement("a");
                    element.href = URL.createObjectURL(blob);
                    element.download = "nova_wiki_completa.txt";
                    document.body.appendChild(element);
                    element.click();
                    document.body.removeChild(element);
                  }}
                  className="px-3.5 py-1.5 bg-black hover:bg-slate-900 border border-nova-border hover:border-gray-500 text-slate-300 hover:text-white rounded font-mono text-[9.5px] uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  title="Baixar dicionário consolidado como arquivo TXT"
                >
                  <Download className="w-3.5 h-3.5 text-slate-400" />
                  <span>BAIXAR ARQUIVO TXT</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Presentation Video Modal */}
      {isVideoModalOpen && (
        <Suspense fallback={null}>
          <PresentationVideoModal 
            isOpen={isVideoModalOpen} 
            onClose={() => setIsVideoModalOpen(false)} 
            onNavigateToSection={(section) => {
              pushReturnPoint("Vídeo de Apresentação");
              setIsVideoModalOpen(false);
              if (section === "analise") {
                setActiveTab("modules");
                setIsAnalysisPanelOpen(true);
              } else if (section === "fundamentos") {
                setActiveTab("doi");
              } else if (section === "wiki") {
                setActiveTab("wiki");
              } else if (section === "lentes") {
                setActiveTab("wiki");
                setWikiLayer("lenses");
              } else if (section === "sophira") {
                setIsChatOpen(true);
              } else if (section === "modulos") {
                setActiveTab("modules");
              }
            }} 
          />
        </Suspense>
      )}

      {/* Universal Contextual Help & Guidance Modal */}
      <HelpModal 
        topic={activeHelpTopic} 
        onClose={() => setActiveHelpTopic(null)} 
      />

      {/* Produtos e Serviços Modal */}
      <ProdutosServicosModal
        isOpen={isProdutosModalOpen}
        onClose={() => setIsProdutosModalOpen(false)}
        onOpenWikiProtocolFase={() => {
          pushReturnPoint("Produtos e serviços");
          setActiveHomeBlock(null);
          setWikiSearch("");
          setShowOnlyFavorites(false);
          setWikiLayer("protocols");
          setSelectedWikiPage("proto-fase");
          setActiveTab("wiki");
        }}
      />

      {/* Área simples Use com sua IA (contexto portátil da sessão) */}
      <UseWithAiModal
        isOpen={isUseWithAiModalOpen}
        onClose={() => setIsUseWithAiModalOpen(false)}
        sophiraSession={{
          lambdaValue: formData.estadoReflexivoAtual,
          marcha: formData.marchaAtivaOverride || currentMarchaInfo.id,
          modoLambdaLivre: formData.modoLambdaLivre,
          radarDelta: { ...formData.radarDelta },
          compressao: formData.compressao
        }}
        onOpenFullInterop={() => {
          pushReturnPoint();
          setActiveTab("interop");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* Modal de confirmação in-app para troca de modo, preset e limpeza (sem window.confirm) */}
      <AnimatePresence>
        {patiConfirmModal && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pati-confirm-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className={`w-full max-w-md rounded-xl border bg-[#0b1120] p-5 shadow-2xl space-y-4 font-sans ${
                patiConfirmModal.tone === "red"
                  ? "border-red-400/60"
                  : patiConfirmModal.tone === "amber"
                    ? "border-amber-400/60"
                    : "border-nova-cyan/60"
              }`}
            >
              <div className="space-y-1.5">
                <h3
                  id="pati-confirm-title"
                  className="font-display font-bold text-base text-white flex items-center gap-2"
                >
                  <AlertTriangle
                    className={`w-4 h-4 shrink-0 ${
                      patiConfirmModal.tone === "red"
                        ? "text-red-400"
                        : patiConfirmModal.tone === "amber"
                          ? "text-amber-300"
                          : "text-nova-cyan"
                    }`}
                  />
                  <span>{patiConfirmModal.title}</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {patiConfirmModal.message}
                </p>
              </div>
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setPatiConfirmModal(null)}
                  className="px-3.5 py-2 rounded-lg border border-white/15 bg-black/40 hover:bg-white/10 text-xs font-mono text-slate-200 cursor-pointer transition-all"
                >
                  {patiConfirmModal.cancelLabel || "Cancelar"}
                </button>
                <button
                  type="button"
                  onClick={patiConfirmModal.onConfirm}
                  className={`px-3.5 py-2 rounded-lg border text-xs font-mono font-bold cursor-pointer transition-all ${
                    patiConfirmModal.tone === "red"
                      ? "bg-red-500/20 border-red-400 text-red-100 hover:bg-red-500/30"
                      : patiConfirmModal.tone === "amber"
                        ? "bg-amber-500/20 border-amber-400 text-amber-100 hover:bg-amber-500/30"
                        : "bg-nova-cyan/20 border-nova-cyan text-white hover:bg-nova-cyan/30"
                  }`}
                >
                  {patiConfirmModal.confirmLabel}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
