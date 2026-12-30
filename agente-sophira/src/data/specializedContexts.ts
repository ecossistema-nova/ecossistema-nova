import { MarchaType, RegimeLDC } from '../types';

export interface SpecializedContext {
  id: string;
  numero: number;
  nome: string;
  descricaoCurta: string;
  tipoProblema: string;
  conceitosRelevantes: string[];
  protocolosRelevantes: string[];
  lentesRelevantes: string[];
  ferramentasRelevantes: string[];
  marchaSugerida: MarchaType;
  modoChat: 'standard' | 'pati' | 'mpw';
  regimeLdc: RegimeLDC;
  sequenciaExploracao: string[];
  promptInicial: string;
}

export const SPECIALIZED_CONTEXTS: SpecializedContext[] = [
  {
    id: 'analise_projetos',
    numero: 1,
    nome: 'Análise de Projetos',
    descricaoCurta: 'Diagnóstico de viabilidade, atritos de implementação e invariantes de sustentação.',
    tipoProblema: 'Identificar se as premissas do projeto se sustentam sob pressão operacional real e quais custos estruturais estão ocultos.',
    conceitosRelevantes: ['Massa Causal (M)', 'Atrito Estrutural (Δ)', 'Acoplamento Projeção ⇄ Reflexo', 'LDC-II Dinâmica Causal'],
    protocolosRelevantes: ['Protocolo PATI (Etapas 0 a 6)', 'Filtro de Invariantes'],
    lentesRelevantes: ['Pedra de Prometheus (Continuidade)', 'CMR (Diferença & Atrito)'],
    ferramentasRelevantes: ['Cálculo de TCF/CAC', 'Malha dos 12 Pontos', 'Marchas M2 (Sustentação) e M3 (Régua)'],
    marchaSugerida: 'M2',
    modoChat: 'standard',
    regimeLdc: 'LDC-II',
    sequenciaExploracao: [
      '1. Mapeamento das premissas fundamentais e nós centrais do projeto',
      '2. Identificação dos pontos de atrito (Δ) e fontes de ruído',
      '3. Teste de invariantes: o que permanece se o formato mudar?',
      '4. Síntese causal e recomendações de acoplamento viável'
    ],
    promptInicial: 'Analise o seguinte projeto sob a ótica de viabilidade causal e atritos estruturais:\n\n[Descreva aqui o projeto, escopo, objetivos e principais incertezas]'
  },
  {
    id: 'estrategia_empresarial',
    numero: 2,
    nome: 'Estratégia Empresarial',
    descricaoCurta: 'Posicionamento, alocação de energia e resiliência competitiva em mercados dinâmicos.',
    tipoProblema: 'Definir direção estratégica sem dispersão, mantendo a integridade do núcleo de negócio frente a turbulências externas.',
    conceitosRelevantes: ['Núcleo Invariante (M)', 'Fronteiras de Contato', 'Atrito Competitivo (Δ)', 'LDC-III Aceleração Causal'],
    protocolosRelevantes: ['Protocolo PATI (Trajetórias e Fronteiras)', 'Matriz de Acoplamento'],
    lentesRelevantes: ['Três Corpos (Centros de Atração & Concorrência)', 'Sala Circular'],
    ferramentasRelevantes: ['Marcha M4 (Estrutura)', 'Marcha M1 (Blindagem)', 'Corpus Teórico OSF'],
    marchaSugerida: 'M4',
    modoChat: 'standard',
    regimeLdc: 'LDC-III',
    sequenciaExploracao: [
      '1. Identificação dos centros de atração e forças concorrentes',
      '2. Delimitação das fronteiras do modelo de negócio (abertas/fechadas)',
      '3. Definição do núcleo invariante que não pode ser negociado',
      '4. Estabelecimento da marcha de transição estratégica'
    ],
    promptInicial: 'Estruture uma análise estratégica empresarial para o seguinte cenário de mercado:\n\n[Descreva sua empresa, posicionamento atual, concorrência e desafio estratégico]'
  },
  {
    id: 'desenvolvimento_produtos',
    numero: 3,
    nome: 'Desenvolvimento de Produtos',
    descricaoCurta: 'Coerência entre hipótese de valor, arquitetura de solução e entrega real.',
    tipoProblema: 'Evitar o desperdício construindo soluções desacopladas da necessidade real do usuário final.',
    conceitosRelevantes: ['Projeção (P)', 'Reflexo do Usuário (R)', 'Loop Reflexivo P ⇄ R²', 'Resíduo Dissipativo'],
    protocolosRelevantes: ['Protocolo PATI (Separação Dado x Inferência x Hipótese)', 'Ciclo de Fidelidade do Produto'],
    lentesRelevantes: ['CMR (Compatibilidade Métrica)', 'Lente Epistêmica N.O.V.A.'],
    ferramentasRelevantes: ['Protocolo PATI (0 a 12)', 'Marcha M3 (Régua/Métrica)', 'Marcha M5 (Intervenção)'],
    marchaSugerida: 'M3',
    modoChat: 'pati',
    regimeLdc: 'LDC-II',
    sequenciaExploracao: [
      '1. Separação rigorosa: O que é Dado observado vs o que é Hipótese de valor',
      '2. Identificação dos atritos na experiência do usuário (Δ)',
      '3. Definição de métricas de proporção e limite de produto (Régua)',
      '4. Validação do ciclo de feedback e refinamento'
    ],
    promptInicial: 'Aplique o Protocolo PATI para estruturar o desenvolvimento do seguinte produto ou funcionalidade:\n\n[Descreva o produto, público-alvo, problema a resolver e hipótese central]'
  },
  {
    id: 'gestao_projetos_complexos',
    numero: 4,
    nome: 'Gestão de Projetos Complexos',
    descricaoCurta: 'Coordenação de múltiplas frentes acopladas, dependências e contenção de atrasos.',
    tipoProblema: 'Monitorar a propagação de atrasos e gargalos em redes com múltiplos agentes e dependências interdependentes.',
    conceitosRelevantes: ['6 Fixadores vs 6 Pontes', 'Gradiente de Tensão (∇)', 'Hiper-pontes vs Hiper-fixação', 'Taxa de Coerência (TCF)'],
    protocolosRelevantes: ['Mapeamento Topológico de Redes', 'Protocolo PATI (Relações e Estados)'],
    lentesRelevantes: ['Três Corpos (Atração e Múltiplos Centros)', 'Pedra de Prometheus'],
    ferramentasRelevantes: ['Malha dos 12 Pontos de Acoplamento', 'Simulador NAR/SDF', 'Marcha M2'],
    marchaSugerida: 'M2',
    modoChat: 'standard',
    regimeLdc: 'LDC-II',
    sequenciaExploracao: [
      '1. Mapeamento dos fixadores críticos (entregáveis-chave e marcos)',
      '2. Identificação das pontes ativas e gargalos de sincronização',
      '3. Medição de atrito acumulado (Δ) e gradiente estrutural (∇)',
      '4. Plano de amortecimento reflexivo para contenção de riscos'
    ],
    promptInicial: 'Mapeie os nós críticos, dependências e riscos de propagação para a seguinte operação complexa:\n\n[Descreva o projeto, frentes de trabalho, equipes envolvidas e prazos críticos]'
  },
  {
    id: 'processos_criativos',
    numero: 5,
    nome: 'Processos Criativos',
    descricaoCurta: 'Desbloqueio conceitual, desconstrução de clichês e síntese de novas formas.',
    tipoProblema: 'Superar bloqueios criativos e saturação de fórmulas gastas através de desconstrução categórica.',
    conceitosRelevantes: ['Vácuo Categórico (M8)', 'Elevação Reflexiva (R²)', 'Nóstos (Retorno Transformado)', 'Custo de Ruptura'],
    protocolosRelevantes: ['Método Lançar → Habitar → Fechar', 'Desconstrução de Premissas'],
    lentesRelevantes: ['Lente de Nóstos', 'Espelho Não-Linear'],
    ferramentasRelevantes: ['Modo MPW (Marcha M8)', 'F.A.C.I. Conceito Rápido', 'Marcha M6 (Fluxo)'],
    marchaSugerida: 'M8',
    modoChat: 'mpw',
    regimeLdc: 'LDC-III',
    sequenciaExploracao: [
      '1. Desconstrução das premissas óbvias e clichês instalados',
      '2. Suspensão de julgamentos imediatos (Vácuo Categórico M8)',
      '3. Reorganização do campo em novos eixos de significado',
      '4. Cristalização de uma síntese formal original'
    ],
    promptInicial: 'Ative o Modo MPW e desconstrua as premissas óbvias da seguinte ideia criativa para abrir novos caminhos:\n\n[Descreva a ideia, texto, conceito artístico ou projeto criativo que deseja desdobrar]'
  },
  {
    id: 'analise_decisoes',
    numero: 6,
    nome: 'Análise de Decisões',
    descricaoCurta: 'Escolhas sob incerteza, trade-offs de custo estrutural e preservação de agência.',
    tipoProblema: 'Avaliar alternativas concorrentes quando nenhuma opção é perfeita e os custos de erro são altos.',
    conceitosRelevantes: ['Custo Estrutural (E²)', 'Atrito (Δ)', 'Conservação de Agência (λ > 0)', 'Reversibilidade de Trajetória'],
    protocolosRelevantes: ['Balanço Causal de Trade-offs', 'Protocolo PATI (Trajetórias e Bifurcações)'],
    lentesRelevantes: ['Pedra de Prometheus (O que se preserva)', 'CMR (Onde há atrito)'],
    ferramentasRelevantes: ['Cálculo de TCF/CAC', 'Protocolo PATI (Etapa 5 - Bifurcações)', 'Marcha M3 (Régua)'],
    marchaSugerida: 'M3',
    modoChat: 'standard',
    regimeLdc: 'LDC-II',
    sequenciaExploracao: [
      '1. Delimitação das alternativas reais em jogo (Bifurcações A / B / C)',
      '2. Cálculo do custo estrutural e consequências irreversíveis de cada rota',
      '3. Identificação de armadilhas de projeção vs fatos observados',
      '4. Síntese comparativa com salvaguardas para o decisor humano'
    ],
    promptInicial: 'Faça uma análise de decisão estruturada comparando as seguintes opções e seus custos estruturais:\n\n[Descreva o dilema decisório, as opções disponíveis e os fatores de incerteza]'
  },
  {
    id: 'pesquisa_investigacao',
    numero: 7,
    nome: 'Pesquisa e Investigação',
    descricaoCurta: 'Separação rigorosa entre fatos, deduções e lacunas para formulação de hipóteses.',
    tipoProblema: 'Investigar problemas complexos sem contaminar a análise com vieses ou pressupostos prematuros.',
    conceitosRelevantes: ['Integridade Epistêmica', 'Dado vs Inferência vs Hipótese vs Lacuna', 'Leitura Sintetista (λ′)'],
    protocolosRelevantes: ['Protocolo PATI Integral (0 a 12)', 'Critério de Não-Preenchimento Artificial'],
    lentesRelevantes: ['Lente Epistêmica N.O.V.A.', 'Pedra de Prometheus'],
    ferramentasRelevantes: ['Protocolo PATI (13 etapas)', 'Corpus N.O.V.A. (OSF: 10.17605/OSF.IO/7H5SZ)', 'Marcha M7 (Compressão)'],
    marchaSugerida: 'M7',
    modoChat: 'pati',
    regimeLdc: 'LDC-II',
    sequenciaExploracao: [
      '1. Registro de Dados puros (evidências concretas documentadas)',
      '2. Isolamento de Inferências lógicas a partir dos dados',
      '3. Mapeamento explícito de Lacunas que não devem ser inventadas',
      '4. Formulação de Hipóteses causais testáveis e verificáveis'
    ],
    promptInicial: 'Conduza uma investigação estrutural sob o Protocolo PATI rigoroso para o seguinte caso:\n\n[Apresente os fatos observados, evidências disponíveis e questões em aberto]'
  },
  {
    id: 'planejamento_mudancas',
    numero: 8,
    nome: 'Planejamento de Mudanças',
    descricaoCurta: 'Transições operacionais, amortecimento de resistência e estabilização de novas rotinas.',
    tipoProblema: 'Conduzir transformações em equipes ou processos sem causar colapso por choque ou reversão ao estado anterior.',
    conceitosRelevantes: ['Transição de Marchas (M1 → M4 → M2)', 'Amortecedores Reflexivos', 'Habilidades Condicionadas', 'Gradiente de Estabilidade'],
    protocolosRelevantes: ['Protocolo de Transição Suave', 'Mapeamento de Inércia Histórica (M)'],
    lentesRelevantes: ['Sala Circular', 'Amortecedor de Coerência'],
    ferramentasRelevantes: ['Catálogo das 8 Marchas', 'Malha dos 12 Pontos', 'Marcha M1 (Blindagem) e M4 (Estrutura)'],
    marchaSugerida: 'M4',
    modoChat: 'standard',
    regimeLdc: 'LDC-II',
    sequenciaExploracao: [
      '1. Diagnóstico da blindagem e inércia atual do sistema (M1)',
      '2. Desenho da arquitetura de transição com amortecedores de impacto (M4)',
      '3. Cronograma de liberação gradual de novas pontes de operação',
      '4. Critérios de ancoragem para estabilização na nova rotina (M2)'
    ],
    promptInicial: 'Estruture um plano de transição e gestão de mudança para o seguinte cenário organizacional/processual:\n\n[Descreva o estado atual, a mudança pretendida e as fontes de atrito previstas]'
  },
  {
    id: 'educacao_formacao',
    numero: 9,
    nome: 'Educação e Formação',
    descricaoCurta: 'Transmissão de modelos conceituais complexos sem perda de rigor ou sobrecarga cognitiva.',
    tipoProblema: 'Ensinar temas densos garantindo que o aprendiz desenvolva capacidade operativa real, não apenas decoreba.',
    conceitosRelevantes: ['Abstração Dimensional (λ′)', 'Pontes Didáticas', 'Feedback Reflexivo (P ⇄ R)', 'Redução de Sobrecarga'],
    protocolosRelevantes: ['Espelhamento Socrático Causal', 'Desdobramento Progressivo'],
    lentesRelevantes: ['Espelho Socrático', 'Pedra de Prometheus'],
    ferramentasRelevantes: ['Perguntas Operacionais das Marchas', 'Modos Standard e MPW', 'Corpus Teórico'],
    marchaSugerida: 'M2',
    modoChat: 'standard',
    regimeLdc: 'LDC-I',
    sequenciaExploracao: [
      '1. Identificação do modelo mental prévio do aluno (R prévio)',
      '2. Exposição guiada dos atritos do modelo antigo frente a novos problemas',
      '3. Construção da ponte reflexiva para o novo conceito',
      '4. Exercício de aplicação prática com avaliação de retenção'
    ],
    promptInicial: 'Ajude a desenhar uma trilha formativa / explicação didática reflexiva para o seguinte tema complexo:\n\n[Informe o tema a ser ensinado, o perfil do público e o objetivo de aprendizado]'
  },
  {
    id: 'arquitetura_sistemas',
    numero: 10,
    nome: 'Arquitetura de Sistemas',
    descricaoCurta: 'Modularidade, contratos de interface, resiliência e desacoplamento de serviços.',
    tipoProblema: 'Projetar sistemas computacionais ou organizacionais modulares que suportem evolução sem quebras em cascata.',
    conceitosRelevantes: ['Nós e Fronteiras', '6 Fixadores (Serviços/Bancos) e 6 Pontes (APIs/Eventos)', 'Taxa de Coerência (TCF)', 'Salvaguarda de Saturação'],
    protocolosRelevantes: ['Topologia de Nós e Fronteiras', 'Protocolo PATI para Software'],
    lentesRelevantes: ['Matriz de Acoplamento', 'Lente de Três Corpos'],
    ferramentasRelevantes: ['Simulador NAR/SDF', 'OpenAPI / Catálogo de Tools', 'Malha dos 12 Pontos', 'Marcha M4 (Estrutura)'],
    marchaSugerida: 'M4',
    modoChat: 'pati',
    regimeLdc: 'LDC-II',
    sequenciaExploracao: [
      '1. Delimitação dos nós de responsabilidade única e fronteiras de domínio',
      '2. Definição dos contratos de ponte (APIs, mensageria e protocolos)',
      '3. Análise de pontos únicos de falha e acoplamentos rígidos indesejados',
      '4. Verificação de salvaguardas de saturação e tolerância a ruído (Δ)'
    ],
    promptInicial: 'Estruture uma análise de arquitetura de sistemas com delimitação de nós, fronteiras e contratos:\n\n[Descreva os componentes do sistema, requisitos de escala, integrações e restrições técnicas]'
  }
];
