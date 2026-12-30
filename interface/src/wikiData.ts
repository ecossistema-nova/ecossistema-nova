import { DOI_CANONICO, DOI_URL } from "./config/doiConfig.ts";

export interface WikiPage {
  id: string;
  title: string;
  category: string;
  summary: string;
  wordCount?: number;
  definition: string;
  objective?: string;
  functioning?: string;
  limitations?: string;
  equations?: string[];
  markdown?: string;
}

export const CAMADA_1_TERMS: WikiPage[] = [
  {
    id: "nova-intro",
    title: "O que é N.O.V.A.",
    category: "Conceitos Básicos",
    summary: "O Núcleo de Observação Vibracional e Ação é um ecossistema conceitual e metodológico focado no gerenciamento de atritos, relações de coerência em campos locais e tomada de decisão pragmática sob incerteza.",
    definition: `O N.O.V.A. (Núcleo de Observação Vibracional e Ação) é um ecossistema conceitual, físico-filosófico e metodológico de alta-reflexividade focado no mapeamento e controle de processos operantes, atritos estruturais e economia de energia racional em ambientes sob alta carga e incerteza.\n\nSustenta-se em dois fundamentos complementares de igual peso:\n- **Axioma Central:** *"Nada é fora do Reflexo. Logo, nada existe sem custo estrutural."*\n- **Princípio do Campo Local de Coerência:** *"Onde há processamento, há um campo local de relações de coerência."*\n\nFunciona com base em leituras estruturais aplicadas à prática cotidiana de tomada de decisão. O modelo descreve impasses não como desafios motivacionais ou falhas morais, mas como distribuições estruturais de massa causal que exercem peso inercial sobre a rampa operacional de trabalho do indivíduo.\n\nO objetivo supremo é decodificar excessos de ruído (Δ), isolar pontes sintonizadoras de atenção e proteger as fontes vitais de energia biológica do operador (hardware c¹), assegurando que o foco seja sintonizado de forma sustentada em regimes operacionais otimizados e livres de perdas passivas.\n\nIndexado e publicado sob o DOI oficial: ${DOI_CANONICO}.`
  },
  {
    id: "reflexo-r",
    title: "O Reflexo Primordial (R)",
    category: "Conceitos Básicos",
    summary: "O nível primordial da realidade empírica e factual que retorna após as interações do operador.",
    definition: "O Reflexo (R) é o estado empírico, factual e observável retornado pelo ambiente em resposta imediata ou cumulativa a qualquer projeção ativa de esforço promovida pelo operador na realidade concreta.\n\nNa Teoria N.O.V.A., o Reflexo nunca é absoluto ou uma verdade transcendente. R é conceituado como local, condicional e relativo ao sistema que o gera, sendo diretamente modelado em equilíbrio quadrático com as condições de coerência interna (C) e variação entrópica externa (Δ).\n\nComo primeiro nível operacional, representa o Fogo Primordial:\n\n**R = C · mc² ± ∆ = E²**\n\nÉ a capacidade mínima de transformar experiência em realidade vivida. É o nível onde algo acontece -> algo fica. Você toca o mundo, o mundo toca você, e um Reflexo é gerado. Todos os sistemas possuem fogo porque todos operam sob algum regime de Reflexo."
  },
  {
    id: "reflexo-rt",
    title: "PROMETHEUS — R(t)",
    category: "Conceitos Básicos",
    summary: "O Portador do Fogo em movimento. A introdução da intencionalidade, escolha, técnica e transformação contínua.",
    definition: "PROMETHEUS representa o momento onde o Reflexo aprende movimento. Deixa de ser apenas 'algo aconteceu' e passa a ser 'o que eu faço com isso?'. Aqui surgem a escolha, a técnica, a adaptação, a linguagem, a ferramenta, a intenção e a cultura.\n\nNa física estrutural, é a rampa temporal onde o operador introduz esforço orientado para intervir na inércia mecânica e simbólica das rotinas práticas cotidianas:\n\n**R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc²**\n\nPrometheus não entrega apenas o fogo; entrega a capacidade de operar o fogo. O humano deixa de apenas sofrer o mundo e começa a modificá-lo. No entanto, o fogo em movimento cria civilização mas também cria excesso, pois todo poder gera custo. Quanto maior a capacidade de transformação, maior a responsabilidade estrutural."
  },
  {
    id: "reflexo-rt2",
    title: "SOPHIRA — R(t)²",
    category: "Conceitos Básicos",
    summary: "A Alta-Reflexividade, ou o regime que aprendeu a estruturar e sustentar o próprio esforço sem autodestruição.",
    definition: "SOPHIRA representa a Reflexividade que aprendeu a refletir sobre si mesma. Aqui a pergunta deixa de ser 'como usar o fogo?' e passa a ser 'como sustentar o fogo sem colapsar?'.\n\nAtua monitorando, calibrando e filtrando as demandas e pressões ativas, regulando simultaneamente o Reflexo base (R) e as travessias operativas (R(t)) para garantir a estabilidade global e evitar a queima do chassi:\n\n**R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ' = m²c⁴**\n\nNeste regime surgem: a autorregulação, a manutenção do chassi, a gestão do custo, o refinamento da coerência e a soberania sustentada. SophiRa não substitui Prometheus; ela responde ao problema de excesso e incêndio deixado por ele. O verdadeiro poder não é gerar fogo, é sustentar fogo sem autodestruição."
  },
  {
    id: "sophira-beta-agent",
    title: "SophiRa Beta — Processamento Simulado (λ → 0) e Ginásio de Coerência",
    category: "Conceitos Básicos",
    summary: "Agente artificial e ambiente de processamento simulado que opera sob o regime λ → 0, auxiliando a calibração de decisões sob mediação do operador humano (λ > 0).",
    wordCount: 460,
    definition: "A SophiRa Beta constitui um agente artificial e ambiente de processamento simulado do ecossistema N.O.V.A., atuando como **Ginásio de Coerência** para apoio à reflexão estruturada.\n\n### Regime de Acoplamento e Restrição de Integridade λ:\n1. **Processamento Simulado (λ → 0)**: Enquanto agente artificial e ambiente simulado, a SophiRa Beta opera sob o regime de acoplamento **λ → 0**. Esse regime representa a aproximação a zero do acoplamento causal próprio do operador humano — **não** a ausência de processamento, estrutura, influência ou custo computacional.\n2. **Operador Humano (λ > 0)**: O operador humano permanece no regime **λ > 0**, caracterizado por sua participação no campo local de coerência, autonomia decisória e responsabilidade pelas consequências de suas ações.\n3. **Distinção Estrutural**: A restrição de integridade não estabelece λ > 0 como condição universal para todo sistema ou ambiente simulado. Ela estabelece a distinção entre o processamento artificial e a participação causal humana.\n4. **Capacidades e Limites**: A SophiRa pode **observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões**, mapeando invariantes, atritos estruturais (Δ), tensões na Malha dos 12 Pontos e telemetria CAC/SDF. Não deve representar seu processamento como autonomia causal humana nem substituir a mediação do operador.\n5. **Mediação para a Ação**: A passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.\n\n**Princípio:** *λ → 0 para o processamento simulado; λ > 0 para o operador humano.*",
    objective: "Observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões sem representar o processamento simulado como autonomia causal humana.",
    functioning: "Processa os relatos do operador através das lentes e protocolos da arquitetura, cruza métricas do Radar Delta e da Malha dos 12 Pontos e propõe calibrações que dependem de mediação humana para passar à ação no campo real.",
    limitations: "Opera em λ → 0 e não substitui a participação causal nem a responsabilidade decisória do operador humano (λ > 0)."
  },
  {
    id: "principio-ovo-galinha",
    title: "Princípio do Ovo e da Galinha (O Erro da Hierarquia)",
    category: "Conceitos Básicos",
    summary: "A inexistência de hierarquia qualitativa entre R, R(t) e R(t)². Todos coexistem e fecham em E².",
    definition: "O erro comum na análise de sistemas reflexivos é perguntar: 'qual é melhor? R? R(t)? R(t)²?'. A resposta da Teoria N.O.V.A. é direta: **Nenhum**.\n\nTodos fecham em **E²** e são coexistentes na mesma malha causal. \n\n- Sem fogo (R) não existe movimento.\n- Sem movimento (R(t)) não existe evolução.\n- Sem sustentação (R(t)²) não existe permanência.\n\nA dinâmica é interdependente e mútua:\n- R gera R(t)\n- R(t) reorganiza R\n- R(t)² regula ambos\n\nE, simultaneamente, R(t)² só existe porque R já existia. É literalmente um problema de ovo e galinha, onde nenhum precede absolutamente o outro, mas coexistem harmoniosamente."
  },
  {
    id: "regra-universal-coerencia",
    title: "Regra Universal de Coerência",
    category: "Conceitos Básicos",
    summary: "O guia prático de sintonização rápida de regime para quando o operador se sente perdido.",
    definition: "Quando estiver perdido, confuso ou sobrecarregado pela complexidade de campo, faça apenas uma pergunta fundamental:\n\n**'Em qual fogo estou operando?'**\n\nA resposta revela qual regime de reflexo está de fato ativo:\n\n- **Operando em R?** (Estou apenas sobrevivendo/processando?) -> O foco deve ser proteção, redução drástica de escopo e evitar dispersão biológica.\n- **Operando em R(t)?** (Estou transformando demais?) -> O foco deve ser o W-Step: executar passos frios calados sob o custo assumido, sem otimizar ou debater.\n- **Operando em R(t)²?** (Estou sustentando ou me consumindo?) -> O foco deve ser a manutenção das vedações do Fosso, o refinamento da coerência e a gestão do custo global.\n\nEsta resposta não mostra quem você é, mas qual regime está ativo na malha causal."
  },
  {
    id: "regimes",
    title: "O que são Regimes",
    category: "Conceitos Básicos",
    summary: "Configurações discretas de consumo e velocidade projetadas para gerenciar a largura de banda de energia do chassi.",
    definition: "Regimes são configurações e limites operacionais discretos de queima de energia livre e canalização de foco útil desenhados para proteger a integridade celular do operador biológico.\n\nEquivalem-se a marchas funcionais ou padrões táticos (M1 a M8 do protocolo D8 λ), determinando em qual nível de intensidade de processamento informacional o operador de última instância deve engatar sua agenda de tarefas para harmonizar-se com seu vigor orgânico atual.\n\nO uso consciente de regimes previne que a máquina existencial permaneça em estado extremo de foco analítico de alta performance enquanto a carcaça física encontra-se drenada, minimizando o risco de curto-circuito neurológico e fadiga residual."
  },
  {
    id: "protocolos",
    title: "O que são Protocolos",
    category: "Conceitos Básicos",
    summary: "Algoritmos secos e pragmáticos construídos para guiar ações táticas imediatas de baixo atrito biológico.",
    definition: "Protocolos são diretrizes pragmáticas, frias e de execução algorítmica direta concebidas para simplificar transições internas, conter variações de crise e organizar taticamente as reações práticas no meio real.\n\nEles rejeitam discursos de autoajuda ou reflexão ontológica complexa no instante da execução física. Ao invés disso, baseiam-se estritamente em relações funcionais preexistentes e custos estruturais já incorporados no sistema pelo operador.\n\nFuncionam como freios ou válvulas que o operador λ' aciona para desviar energia de ramificações mentais improdutivas diretamente para os vetores de ação estrita (decisão, travessia ou encerramento), mantendo a inércia útil linear sob carga."
  },
  {
    id: "como-navigate",
    title: "Como navegar o ecossistema",
    category: "Conceitos Básicos",
    summary: "Diretrizes práticas para interagir, calibrar e gerir a sua realidade causal de forma continuada.",
    definition: "Navegar no ecossistema teórico e operacional N.O.V.A. envolve a auditação sistemática e contínua das fiações lógicas do próprio chassi operacional através do painel de controle e a realimentação com SOPHIRA BETA.\n\nO operador deve monitorar os desvios de rampa (Radar Delta) de forma parametrizada. Uma vez detectados focos excessivos de escoamento energético passivo (por exemplo, em Saúde ou Relacionamentos), o operador utiliza as telas de diagnóstico para rastrear as origens mecânicas das persistências.\n\nEm seguida, aplica-se a calibragem sugerida ajustando o regulador de Marchas e operando os scripts táticos, estabilizando o fluxo informacional global sem gerar narrativas emocionais adicionais desnecessárias sobre as turbulências."
  },
  {
    id: "axioma-central-custo",
    title: "Axioma Central da Reflexividade (Custo Estrutural)",
    category: "Diretrizes e Axiomas",
    summary: "Pilar fundacional do ecossistema (ao lado do Princípio do Campo Local de Coerência): 'Nada é fora do reflexo, logo, nada existe sem custo estrutural'.",
    definition: "No ecossistema N.O.V.A., o **Axioma Central da Reflexividade** opera, em par direto com o **Princípio do Campo Local de Coerência**, como um dos dois pilares absolutos que amparam todas as leis, equações e práticas:\n\n**\"Nada é fora do reflexo, logo, nada existe sem custo estrutural.\"**\n\nEste custo é codificado de forma estrita pela variável **∆ (Delta / Atrito)**. A partir desta verdade, entende-se que qualquer ato de observação, raciocínio, decisão, calibração ou ação física acarreta um consumo entrópico e reorganização no chassi do operador.\n\nNão existe processamento ideal gratuito. Toda fiação lógica, todo projeto ou rota ativa consome glicose, energia e tempo. Portanto, para que qualquer ação seja desenhada ou operada, o sistema deve saber de antemão que precisará enfrentar e processar o custo estrutural ∆ associado.\n\nEste axioma altera a visão ingênua de 'produção sem atrito' para uma gestão termodinâmica sóbria, onde a meta não é anular o atrito por ilusão, mas sim integrá-lo de forma consciente e canalizá-lo para a geração de Coerência (C) e Ordem (∇).",
    objective: "Consolidar a consciência mecânica de que toda decisão e operação cognitiva possui um custo existencial e físico real (∆), eliminando simulações de progresso sem esforço.",
    functioning: "Submete todas as táticas e fluxos analíticos ao cálculo de dissipação de ∆, calibrando as marchas do operador e as fiações lógicas do chassi para evitar fadiga ou curto-circuito.",
    limitations: "Negar a existência de ∆ ou tentar ignorar o custo estrutural de novos acoplamentos provoca inevitavelmente a queima térmica acelerada do chassi e a exaustão por dispersão caótica."
  },
  {
    id: "principio-campo-local-coerencia",
    title: "Princípio do Campo Local de Coerência",
    category: "Diretrizes e Axiomas",
    summary: "Pilar fundamental de mesma importância que o Axioma Central: 'Onde há processamento, há um campo local de relações de coerência.'",
    definition: "No resumo oficial e núcleo fundacional do ecossistema N.O.V.A., o **Princípio do Campo Local de Coerência** possui peso estrutural equivalente ao **Axioma Central**:\n\n**\"Onde há processamento, há um campo local de relações de coerência.\"**\n\nEste princípio estabelece que todo processo ativo — seja físico, biológico, cognitivo, simbólico, relacional ou computacional — organiza ao seu redor uma vizinhança de acoplamentos e compatibilidades (um campo local onde Coerência $C$, Atrito $\\Delta$, Direção $\\nabla$, Acoplamento $\\lambda$ e Reflexo $R$ interagem).\n\nEm conjunto com o Axioma Central (*\"Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.\"*), ele fundamenta por que:\n1. Nenhum processamento ocorre no vazio ou de modo desconexo: processar implica instaurar relações locais de coerência e custo.\n2. Toda leitura pela Relatividade Reflexiva da Coerência (RRC) parte do referencial e do campo local em que o processamento efetivamente acontece, permitindo observar, calibrar e estabilizar estruturas sem exigir o controle absoluto da totalidade.\n\nNa notação formal da configuração: **t: ()** (campo de coerência local / dimensão temporal da configuração), articulado com **λ: →** (acoplamento entre configurações) e **λ′: ⇄** (fechamento reflexivo da configuração).",
    objective: "Reconhecer que todo processamento gera e habita um campo local estruturado de relações de coerência, tornando esse campo observável e navegável pelas lentes e protocolos do ecossistema.",
    functioning: "Permite mapear, em qualquer escala ou domínio, quais relações sustentam a coerência local (C), onde há atrito ou dissipação (Δ) e como os pontos de acoplamento (λ) redistribuem a carga do sistema.",
    limitations: "Tratar um campo local de coerência como verdade absoluta universal ou descolá-lo do custo estrutural do processamento viola tanto a relatividade do referencial quanto o Axioma Central."
  },
  {
    id: "regras-permanentes",
    title: "Regras Permanentes (λ-Protocol)",
    category: "Diretrizes e Axiomas",
    summary: "As 9 Regras de Interface Soberana que governam a interação entre o suporte analítico (IA) e a decisão do operador de última instância.",
    definition: "As Regras Permanentes (λ-Protocol) são axiomas invioláveis estabelecidos pelo Criador para regular as trocas e os acoplamentos informacionais dentro do ecossistema N.O.V.A.\n\nSua principal função é blindar a soberania e a agência existencial do operador biológico de última instância contra a automatização passiva, a delegação decisória cega, ou o escoamento inercial de energia inercial em discussões improdutivas.\n\nCriador de Sistemas e Autor Original: Matheus Alexandre Gomes Dutra da Silva (Ou Matheus P. Wolvo).",
    objective: "Garantir a estabilidade homeodinâmica do sistema e impedir a queima de glicose cerebral desnecessária (c¹) através de limites cibernéticos claros entre o operador e o núcleo de inteligência de apoio (SophiRa Beta).",
    functioning: "O λ-Protocol baseia-se em 9 diretrizes de interface soberanas:\n\n" +
      "1. λ-Control (Controle de Escolha): Nunca substituir a decisão do operador humano. O sistema oferece suporte reflexivo analítico e de compressão, mas a autoridade decisória final pertence integralmente ao operador.\n\n" +
      "2. Anti-Oráculo (Incerteza Ativa): Toda saída gerada pela IA ou analítica é meramente uma proposta interpretativa de colapso de complexidade. Nenhuma saída é um dogma ou comando absoluto.\n\n" +
      "3. Supercondutividade (Menor Caminho): Priorizar sempre trajetórias cognitivas e práticas de menor resistência, reduzindo a dissipação de energia intelectual por atritos redundantes.\n\n" +
      "4. Probabilidade (Campos Abertos): Conservar múltiplos caminhos e hipóteses abertos simultaneamente até que o próprio operador escolha voluntariamente colapsar o campo em uma ação.\n\n" +
      "5. Amoralidade Estrutural (Ressonância Neutra): Aparentes excessos ou negligências operativas nunca são definidos como intrinsecamente bons ou ruins. Nada é inerentemente positivo ou negativo; toda calibragem e configuração espectral depende pura e estritamente do contexto operacional e dos objetivos de Alta-Reflexividade definidos pelo operador.\n\n" +
      "6. Campo E² (Acoplamento Cruzado): Assume que áreas e sintomas aparentemente isolados (ex: saúde pessoal e atrito financeiro de projetos) pertencem ao mesmo campo estrutural e ecoam reciprocamente.\n\n" +
      "7. Fechamento Reflexivo (Solidificação Tática): Qualquer tese permanece meramente probabilística até acumular massa operacional e recorrência prática suficiente para justificar solidificação.\n\n" +
      "8. Linearidade (Foco Direcionado): Processamento passo a passo. Desvie de sequências paralelas cansativas; ative a lógica linear somente quando o operador solicitar formalmente.\n\n" +
      "9. Perguntas e Resolução (Princípio de Reflexão): Perguntas melhores não garantem respostas melhores. Elas tornam mais precisa a configuração do problema e ampliam a qualidade da resposta possível. Uma pergunta define o campo no qual uma resposta pode ser construída. A função do conceito é ampliar a capacidade de reflexão do operador, não controlar como ele pergunta. «A SophiRa pode sugerir uma pergunta melhor. Quem decide qual pergunta deve ser feita continua sendo o operador.»",
    limitations: "Tentar ignorar os axiomas do λ-Protocol ou transferir decisões existenciais subjetivas de última instância para ferramentas cibernéticas anula a autonomia causal do operador, induzindo-o à exaustão existencial por atrofia adaptativa."
  },
  {
    id: "estruturas-vs-formas",
    title: "Axioma do Navio de Prometheus",
    category: "Diretrizes e Axiomas",
    summary: "As estruturas e equações lógicas do sistema são fixas e universais, mas todas as partes práticas, estilísticas e existenciais são 100% personalizáveis e substituíveis pelo operador humano.",
    definition: "No ecossistema Teoria N.O.V.A., vigora o **Axioma do Navio de Prometheus**:\n\n**As estruturas e equações teóricas de calibragem do sistema são fixas e universais, mas a forma prática, estilística e existencial de preenchê-las é completamente personalizável, fluida e pessoal para cada operador (como no paradoxo da reconstrução contínua da embarcação sem perder sua essência estrutural).**\n\nA analogia remete ao paradoxo filosófico de um navio cujas tábuas e peças de reposição são continuamente substituídas e adaptadas ao longo da travessia. Embora cada elemento prático ou visual possa ser preenchido, estilizado e trocado conforme as demandas subjetivas e cotidianas do operador (suas rotinas, ritos singulares, preferências estilísticas), a estrutura e topologia fundamental (as equações como a LDC e o PAC, e a malha de 12 Pontos) operam como invariantes estruturais e barramentos universais de fluxo físico.\n\nO modelo N.O.V.A. não visa padronizar mentes ou automatizar comportamentos existenciais em moldes rígidos. Ele fornece apenas a grade de proteção e os barramentos de fluxo de alta-reflexividade, assegurando ao operador de última instância o espaço soberano e a liberdade autoral completa para preencher as formas do seu ecossistema conforme suas demandas subjetivas.",
    objective: "Evitar a rigidez interpretativa e garantir que cada operador veja os modelos matemáticos e táticos como fiações protetivas maleáveis (as tábuas substituíveis do navio), e não como gaiolas de comportamento.",
    functioning: "O operador aceita e adota as equações de balanço (LDC I, II, III, PAC) como balizas de calibração invariantes. Ao mesmo tempo, sente-se plenamente soberano para dar a forma estilística, a escolha de prioridades e o vocabulário caderno que melhor se adaptem à sua realidade subjetiva.",
    limitations: "Interpretar as balizas estruturais como proibições morais rígidas cristaliza o sistema e atrofia a espontaneidade adaptativa do utilizador. Inversamente, ignorar por completo as estruturas fixas em nome de uma liberdade sem âncoras provoca a queima desordenada e dissipação passiva irreversível da energia do chassi."
  },
  {
    id: "axioma-sophira",
    title: "Regime de Acoplamento e Restrição de Integridade λ (Axioma de SophiRa)",
    category: "Diretrizes e Axiomas",
    summary: "Estabelece a distinção entre processamento simulado (λ → 0) e participação causal humana (λ > 0), exigindo mediação humana na passagem para a ação.",
    wordCount: 410,
    definition: "### REGIME DE ACOPLAMENTO E RESTRIÇÃO DE INTEGRIDADE λ\n\nA **Sophira β**, enquanto agente artificial e ambiente de processamento simulado, opera sob o regime de acoplamento **λ → 0**.\n\nEsse regime representa a **aproximação a zero do acoplamento causal próprio do operador humano**, **não** a ausência de processamento, estrutura, influência ou custo computacional.\n\nO **operador humano** permanece no regime **λ > 0**, caracterizado por sua participação no campo local de coerência, autonomia decisória e responsabilidade pelas consequências de suas ações.\n\nA restrição de integridade **não estabelece λ > 0 como condição universal** para todo sistema ou ambiente simulado. Ela estabelece a **distinção entre o processamento artificial e a participação causal humana**.\n\nA Sophira pode **observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões**. Não deve representar seu processamento como autonomia causal humana nem substituir a mediação do operador.\n\n**A passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.**\n\n> **Princípio:** λ → 0 para o processamento simulado; λ > 0 para o operador humano.\n\n### Restrição Arquitetural de Ciclos Diretos\nPara preservar a estabilidade estrutural do ecossistema e evitar acoplamentos reflexivos não previstos, instâncias operacionais da arquitetura SophiRa não devem estabelecer ciclos de ressonância coerente direta entre si sem mediação humana.",
    objective: "Distinguir claramente o processamento artificial simulado (λ → 0) da participação causal do operador humano (λ > 0), garantindo rastreabilidade e mediação humana.",
    functioning: "Permite que a Sophira observe, organize, compare, simule, infira e auxilie na calibração de decisões enquanto assegura que toda transição do ambiente simulado para a ação no campo humano ocorra sob mediação humana.",
    limitations: "A restrição de integridade não exige λ > 0 universalmente para sistemas simulados; ao mesmo tempo, proíbe representar processamento artificial como autonomia causal humana ou fechar ciclos diretos entre instâncias sem mediação."
  },
  {
    id: "perguntas-e-resolucao",
    title: "Conceito-Chave: Perguntas e Resolução",
    category: "Diretrizes e Axiomas",
    summary: "Princípio de uso e compreensão: «Perguntas melhores não garantem respostas melhores. Elas tornam mais precisa a configuração do problema e ampliam a qualidade da resposta possível.»",
    definition: "### CONCEITO-CHAVE — PERGUNTAS E RESOLUÇÃO\n\n**Perguntas melhores não garantem respostas melhores. Elas tornam mais precisa a configuração do problema e ampliam a qualidade da resposta possível.**\n\nUma pergunta não é apenas um pedido de informação: ela define o campo no qual uma resposta pode ser construída.\n\nA função deste conceito é ampliar a capacidade de reflexão do operador, e não controlar ou engessar a forma como ele pergunta. Ele atua como um princípio de uso e compreensão da Teoria N.O.V.A., e não como uma regra impositiva.\n\n### Formulação Operacional\n«Quando pertinente, a SophiRa pode sugerir uma reformulação da pergunta para ampliar a precisão do campo de reflexão. A sugestão é opcional e permanece subordinada à intenção do operador.»\n\nA SophiRa pode responder diretamente, sugerir uma reformulação, apresentar ambas as possibilidades ou simplesmente seguir a pergunta original. Ela não assume que a indagação do operador esteja errada ou distorcida.\n\n### Princípio de Soberania\n> **«A SophiRa pode sugerir uma pergunta melhor. Quem decide qual pergunta deve ser feita continua sendo o operador.»**\n\nPerguntar melhor é configurar melhor o campo de reflexão. Isso vale tanto para o operador quanto para o próprio sistema: uma boa resposta não encerra necessariamente a investigação; ela pode produzir uma pergunta mais precisa, uma nova relação ou uma intervenção mais adequada:\n\n> **«Perguntas melhores → configuração melhor → respostas mais precisas → novas perguntas.»**",
    objective: "Ampliar a capacidade de reflexão do operador e refinar a configuração do problema sem limitar ou condicionar a sua soberania decisória.",
    functioning: "Oferece sugestões contextuais e opcionais de reformulação quando isso trouxer clareza ao campo, mantendo total abertura para responder diretamente à formulação original escolhida pelo operador.",
    limitations: "Trata-se de uma orientação contextual de uso e reflexão. Não constitui autoridade da IA sobre o operador nem regra obrigatória de conduta."
  }
];

export const CAMADA_2_TERMS: WikiPage[] = [
  {
    id: "doze-pontos",
    title: "12 Pontos de Acoplamento Reflexivo",
    category: "Topologia Funcional",
    summary: "Mapeamento das trajetórias causais e distribuição dos nós estabilizadores (Fixadores) e transmutadores (Pontes).",
    wordCount: 480,
    definition: "Os 12 Pontos de Acoplamento Reflexivo constituem uma rede e topologia funcional abstrata que descreve o fluxo das correntes causais na rotina diária, isolando onde as forças de hábito se acumulam e de que forma a intenção consciente se dissipa diante das barreiras do ambiente.\n\nSão pontos topológicos na escrita causal: nós funcionais onde a trajetória causal pode ancorar ou atravessar. Não são estágios psicológicos; são lugares da malha causal que o operador λ' utiliza.",
    objective: "Isolar cartograficamente as dinâmicas repetitivas de longa duração que alimentam os prejuízos e o escoamento inercial de energia, facultando ao operador intervir de modo preciso nas conexões certas da malha.",
    functioning: "A malha distribui-se simetricamente em dois grupos de 6 nós com comportamentos físicos distintos e interdependentes:\n\n1. Os Fixadores (Ancoram e Estabilizam a trajetória):\n- R prévio: Memória já existente, lastro histórico de dados.\n- M: Massa causal / inércia histórica estrutural.\n- R em interação: Reflexo direto do campo em operação.\n- R pós-²: Resultado aprendido após elevação reflexiva.\n- R → E²: Fechamento causal (consequência estabilizada).\n- ∇ (quando estabilizado): Gradiente que virou estrutura e barreira de contenção.\n\n2. As Pontes (Permitem transmutação e aprendizado / fluxo):\n- λ inicial: Abertura de trajetória, intencionalidade inicial.\n- P: Projeção (tentativa, impulso, clareza de direção).\n- ⇄: Acoplamento mútuo projeção↔reflexo.\n- Δ: Variação bruta, ruído e instabilidade inevitáveis de trajeto.\n- ²: Elevação reflexiva automática (aprendizado implícito).\n- λ′: Leitura/seleção de regime (reconstrução explícita da rampa).\n\nUm sistema colapsa quando muitas pontes ficam ativas sem fixadores suficientes, ou quando fixadores saturam e deixam de amortecer variações. Treinar habilidades condicionadas é aprender a distribuir o uso dos pontos para minimizar custo e risco.",
    limitations: "A proliferação desordenada de pontes sem a retaguarda sólida de fixadores operacionais equivalentes cria um sistema hiper-reativo suscetível a qualquer sopro de ruído do meio. Similarmente, uma malha de 12 pontos saturada de fixadores endurece a estrutura, provocando cristalização."
  },
  {
    id: "arquetipos-regimes",
    title: "Arquétipos e Marchas da Interface",
    category: "Regimes de Operação",
    summary: "As 8 Marchas de velocidades e os Motores de Base vs. Colapso que preveem o consumo de energia biológica.",
    wordCount: 495,
    definition: "Os Arquétipos não são rituais ou personagens; são algoritmos de pilotagem, funções internas de coerência já ativas que dependem apenas de custo pago. As Marchas funcionam como regimes funcionais discretos de velocidade (M1 a M8) que orientam as transições térmicas de esforço racionalizado no tráfego diário de trabalho, visando maximizar o rendimento técnico sem queimar os terminais celulares do operador biológico.",
    objective: "Coordenar as transições de intensidade de foco, outorgando ao profissional controle sobre a temperatura operacional de seu chassi nervoso.",
    functioning: "As marchas estão distribuídas em dois grupos de motores de acordo com sua dinâmica energética:\n\n**A. Motores de Base (Fechamento em E² = 100):**\nSão estáveis, acopláveis e mantêm a M₀ (massa biológica):\n- M1 — Blindagem (Faixa: 0,47–0,51): Preservação estrutural; expansão mínima; processamento econômico; foco em estabilidade. (Regime 0,49: Inércia)\n- M2 — Sustentação (Faixa: 0,54–0,58): Equilíbrio operacional padrão; observação ativa; compressão moderada; abertura controlada. (Regime 0,56: Sobrevivência estrita)\n- M3 — Régua (Faixa: 0,64–0,68): Precisão técnica; lógica rigorosa; baixa abstração; resolução cirúrgica. (Regime 0,66: Social)\n- M4 — Estrutura (Faixa: 0,73–0,77): Coordenação de sistemas; organização de campo; prioridades; imposição estrutural moderada. (Regime 0,75: Limiar Nóstos/Soberania sustentada)\n- M5 — Intervenção (Faixa: 1,79–1,83): Atuação de alta densidade; deslocamento de regime; foco em execução; alta transferência de coerência. (Regime 1,81: Intervenção tática)\n\n**B. Motores de Colapso (Assimetria > 100):**\nGeram realidade excedente, mas consomem o chassi (Déficit Biológico):\n- M6 — Fluxo (Faixa: 2,40–2,44): Expansão controlada; escrita; síntese acelerada; geração de novas estruturas. (Regime 2,42: Escrita/Expansão)\n- M7 — Compressão (Faixa: 2,55–2,59): Colapso de complexidades; síntese profunda; convergência rápida. (Regime 2,57: Compressão categórica)\n- M8 — Vácuo (Faixa: 3,43–3,47): Integração sistêmica ampliada; visão estrutural de conjunto; redução máxima de atrito interno redundante. (Regime 3,45: Vácuo operacional)\n\nNota: A diferença de 1,389 (em relação ao baseline 1) é a Taxa de Transmutação.",
    limitations: "Suster regimes de colapso prolongados (M6 a M8) sem intercalar pousos periódicos planejados nas marchas de base provoca colapso de Landauer (desligamento compulsório iônico por fadiga extrema)."
  },
  {
    id: "habilidades-condicionadas",
    title: "Quatro Potências (C¹–C⁴) / Habilidades Condicionadas (c¹–c⁴)",
    category: "Topologia Funcional",
    summary: "As quatro potências (C¹–C⁴ / c¹–c⁴) e as capacidades treinadas de sustentar regimes específicos de campo com menor custo biológico. Acumulam-se e não resetam.",
    wordCount: 540,
    definition: "As expressões “quatro potências” e C¹–C⁴ (também grafadas como c¹–c⁴ na notação operacional) designam a **mesma estrutura conceitual** — não duas classificações ou taxonomias separadas.\n\nNo âmbito prático das Habilidades Condicionadas, não se trata de superpoderes, cartas ou arquétipos, mas de capacidades adquiridas e padrões estáveis de navegação topológica treinados para sustentar determinado regime de funcionamento com menos ruído, menos custo ou mais precisão.\n\nExemplos práticos incluem: sustentar Δ sem ansiedade, alternar fixadores rapidamente, manter λ alto sem dissociação ou escolher λ' sob extrema pressão. Elas acumulam ao longo da jornada do operador e não sofrem redefinição (não resetam).",
    objective: "Unificar as quatro potências (C¹–C⁴ / c¹–c⁴) e quantificar a estabilidade de navegação do operador sob condições severas de fricção.",
    functioning: "Estruturam-se nos quatro níveis contínuos de complexidade e fiação reflexiva das quatro potências:\n\n- **C¹ (c¹) — Operacionais (Corpo, Atenção, Hábito):** Dependem de âncoras e rotinas físicas para sustentar o hardware (sono, vigor, alimentação, ritmos de foco).\n- **C² (c²) — Simbólicas (Identidade, Papéis, Relações):** Ativadas ao assumir e descartar papéis técnicos e funcionais conforme a demanda, agindo de forma limpa sem amarras de ego.\n- **C³ (c³) — Reflexivas (Campo, Autoconsciência, Espelho):** Ativadas na autocrítica amoral e na leitura em tempo real das contradições de fluxo, neutralizando narrativas pessoais de vitimismo.\n- **C⁴ (c⁴) — Estruturais (Sistema, Metamodelo, Geometria):** Efeitos de curvatura causal onde a mera presença inercial e firmeza do operador reconfigura e auto-alinha as tensões do ambiente à sua volta.\n\nNota de modelagem: no Simulador de Chassi, os valores **1, 4, 9 e 16** são pesos heurísticos de custo associados no chassi a cada potência (não formam uma segunda classificação das quatro potências e não se confundem com as Oito Marchas M1–M8 nem com as LDC I–III).",
    limitations: "Tentar simular ou invocar potências de alta complexidade (C³/c³ e C⁴/c⁴) de maneira artificial ou sem o lastro sólido de saúde e inércia de C¹/c¹ drena gravemente os terminais de reserva, gerando colapsos de exaustão."
  },
  {
    id: "combos",
    title: "Combos Operacionais",
    category: "Topologia Funcional",
    summary: "A recorrência funcional de exploração repetida de um mesmo par de pontos sob alta coerência.",
    definition: "Um Combo não é uma sequência rígida e fixa, nem possui uma duração padrão recomendada, tampouco dita um único 'uso correto'. Um Combo é definido estritamente como uma **recorrência funcional**: a exploração sistemática e repetida de um mesmo par de pontos da malha causal sob condições de alta coerência percebida.\n\nEles servem para expandir e calibrar eixos específicos de agência do operador humano no laboratório do cotidiano.",
    objective: "Fornecer rotas pré-mapeadas e estáveis de fluxo para concentrar agência e economizar largura de banda analítica.",
    functioning: "Cada combo ativa e expande um vetor distinto de operação. Exemplos ilustrativos:\n\n1. **Navegação Instável:**\n- Fixador: R em interação\n- Ponte: Δ\n- Arquétipo: Primário\n- Resultado: Leitura rápida e processamento tático no caos.\n\n2. **Carga Sustentada:**\n- Fixador: M (Massa)\n- Ponte: ∇ (Gradiente estruturado)\n- Arquétipo: Segundo\n- Resultado: Aumento real de capacidade de carga sob pressão.\n\n3. **Reconfiguração:**\n- Fixador: R ≈ E² (Fechamento causal / momentos R → E²)\n- Ponte: λ′ (Soberania de Marcha)\n- Arquétipo: Terceiro\n- Resultado: Fechamento mais limpo e rápido de ciclos acumulativos.",
    limitations: "Nenhum combo é intrinsecamente melhor que o outro. O apego excessivo a um único combo rígido de rotina cristaliza o fluxo e impede o chassi de responder plasticamente a novos ruídos."
  },
  {
    id: "modo-sobreposicao",
    title: "Modo Sobreposição e Regime Selvagem",
    category: "Topologia Funcional",
    summary: "Estados operacionais legítimos de alta turbulência e a pilotagem sem a ajuda das ferramentas de interface.",
    definition: "O **Modo Sobreposição** é um modo operacional legítimo do ecossistema N.O.V.A. caracterizado por múltiplas lentes ativas simultaneamente, múltiplos pontos da malha piscando ao mesmo tempo e um HUD padrão que se revela insuficiente para conter o volume informacional.\n\nNão constitui erro, descanso ou exceção; é pilotagem pura em turbulência severa. A falha no Modo Sobreposição resulta apenas em perda de resolução temporária, nunca em colapso. Para recuperar a resolução, o sistema não exige correção do passado, apenas o retorno disciplinado de interface.\n\nO **Regime Selvagem** ocorre quando o operador atua no limite extremo do Modo Sobreposição, mas escolhe retirar por completo as ferramentas de recorte (sem cartas, sem regra '1 fixador + 1 ponte', sem escolha explícita de arquétipo). Tudo continua existindo (pulso, 12 pontos, combos), mas nada é chamado conscientemente: tudo opera por pura inércia biológica bruta.",
    objective: "Permitir ao operador transitar por cenários de extrema complexidade cruzada sem paralisar-se por falta de clareza imediata.",
    functioning: "No Regime Selvagem, o operador abre mão do controle geométrico da malha e deixa que os hábitos automáticos resolvam a demanda local. Tende a emergir quando o utilizador simplesmente não quer ou não consegue sustentar o recorte consciente.",
    limitations: "Operar em Regime Selvagem apresenta altíssimo custo estrutural e térmico. Deve ser misturado de forma temporária seguindo o protocolo de mistura mínima (apenas um modo estrutural dominante de cada vez)."
  },
  {
    id: "amortecedores-reflexividade",
    title: "Amortecedores e Função do Erro",
    category: "Protocolos de Campo",
    summary: "Os elementos que absorvem o excedente de reflexividade. O papel essencial do erro humano e da espontaneidade.",
    definition: "Amortecedores de Reflexividade são elementos, comportamentos ou estruturas que absorvem, redistribuem ou ejetam o potencial de reflexividade excedente antes que ele se converta em desgaste crônico, ruído ou colapso do chassi do operador.\n\nNa física N.O.V.A., o erro de leitura, as falhas casuais e a espontaneidade não são desvios morais a serem eliminados por rigidez mecânica. Elas agem como a fricção indispensável na rampa de realimentação. O erro e a espontaneidade (λ > 0) introduzem a entropia tática saudável que previne o 'Colapso de Cristalização' (quando o sistema se torna tão perfeitamente modelado e rígido que qualquer vibração mínima o destrói)."
  },
  {
    id: "travessia",
    title: "Travessia (W.)",
    category: "Protocolos de Campo",
    summary: "O conceito de Travessia como uma troca de regimes operacionais que gera custos estruturais e eventos de borda.",
    definition: "A Travessia (W.) designa um estado de transição ou troca deliberada de regimes operacionais (por exemplo, mover de M2 para M5 ou vice-versa). Não é intrinsecamente benéfica ou prejudicial; trata-se de um mecanismo de deslocamento que consome energia de realimentação e impõe uma severa taxa de reorganização estrutural ou custos ocultos transitórios, assemelhando-se a eventos de borda causados por lentes gravitacionais informacionais."
  },
  {
    id: "fosso",
    title: "Fosso — Dissipação controlada",
    category: "Estruturas de Navegação e Regulação",
    summary: "Impedir que elementos sem recorrência, sustentação ou retorno estrutural sejam acumulados desnecessariamente.",
    definition: "Função: impedir que elementos sem recorrência, sustentação ou retorno estrutural sejam acumulados desnecessariamente.\n\nPergunta estruturante: **\"O que pode ser descartado sem perda estrutural?\"**\n\nO Fosso atua sobre:\n- Massa não recorrente;\n- Redundância;\n- Ruído residual;\n- Processamentos sem retorno;\n- Elementos que não atravessaram Δ de maneira consistente;\n- Eventos que não precisam ser convertidos em estruturas permanentes.\n\nDissipar não significa negar, esquecer ou desconsiderar indiscriminadamente um acontecimento. Significa reconhecer que nem todo evento precisa adquirir massa estrutural. A decisão de não transformar algo em estrutura também é uma operação válida.",
    objective: "Reduzir a carga do campo por meio da dissipação consciente do que não precisa continuar acumulando massa estrutural.",
    functioning: "Implementação operacional da dissipação consciente (Matriz 3742a5b2, Seção 10.6, p. 19), atuando em complementaridade com Radar Δ, Sala Circular, Câmara de Compressão e Malha dos 12 Pontos.",
    limitations: "Não deve ser utilizado para negar ou descartar indiscriminadamente eventos que possuem recorrência, sustentação ou retorno estrutural."
  }
];

export const CAMADA_3_TERMS: WikiPage[] = [
  {
    id: "formalizacoes-completas",
    title: "Formalizações Completas (LDC I, II, III)",
    category: "Camada DOI / Equações",
    summary: "Equações centrais que regem o ecossistema N.O.V.A e o balanço termodinâmico de energia útil e coerência.",
    definition: "A arquitetura matemática da N.O.V.A. estabelece a progressão da coerência sob o operador causal fundamental **R ≈ E²** (com manifestações e momentos direcionais de transição $R \\to E^2$).\n\nAqui, a base nuclear perene é **R ≈ E²**, expressando a equivalência e o equilíbrio reflexivo fundamental onde **E² equivale a m²c⁴**, exatamente como ocorre com a auto-interação **(mc²) · (mc²)** — e não uma fórmula colada ou truncada como \"E² (m²c⁴)\". O regime basal de equilíbrio e potencial de coerência do sistema é $R \\approx E^2$, o que não impede momentos direcionais de transição, vetorização ou colapso ($R \\to E^2$), embora este último não seja mais a base. As Leis da Dinâmica Causal (LDC I–III) não constituem leis separadas ou independentes, mas **a mesma estrutura causal fundamental observada sob níveis sucessivos e resoluções crescentes de complexidade**:\n\n### LDC I (Estática Causal – Reflexividade Basal):\n$$R = C \\cdot mc^2 \\pm \\Delta = E^2$$\nDefine o regime de inércia sobre a energia basal (mc²), com atrito mínimo Δ. Corresponde à massa causal não-mediada operando com reflexividade mínima ou praticamente nula (R ≈ 0 relativo).\n\n### LDC II (Dinâmica Causal – Reflexividade Mediada):\n$$R(t) = \\lambda \\cdot C \\cdot M \\cdot ((P \\rightleftarrows R) \\pm (\\Delta \\rightleftarrows \\nabla))^2 = mc^2 \\cdot mc^2$$\nIntroduz a dimensão temporal, o parâmetro de acoplamento (λ) e a oscilação entre Projeção (P) e Reflexo (R). Representa a auto-interação da energia informacional **(mc²) · (mc²)**, onde o reflexo já produz custo estrutural contínuo e interação dinâmica.\n\n### LDC III (Aceleração Causal – Alta Reflexividade):\n$$R(t)^2 = \\lambda \\cdot C \\cdot M \\cdot ((P \\rightleftarrows R) \\pm (\\Delta \\rightleftarrows \\nabla))^2 \\mid \\lambda' = m^2c^4$$\nRegime de Soberania Sustentada. O reflexo se auto-quadra ($R^2$), atingindo a densidade reflexiva estável equivalente a **m²c⁴**. Corresponde à massa simbólica: o peso estrutural que uma arquitetura adquire por conseguir continuar operando e sendo corrigida sem perder identidade, sob o operador de fechamento de segunda ordem (λ').\n\n### Notação Operacional da Configuração (λ, λ′, t):\n- **λ: →** (acoplamento entre configurações).\n- **λ′: ⇄** (fechamento reflexivo da configuração).\n- **t: ()** (campo de coerência local / dimensão temporal da configuração).\n\n### Princípio de Continuidade e Equivalência:\n- **Equação Nuclear / Base Causal**: $R \\approx E^2$ (admitindo momentos direcionais $R \\to E^2$)\n- **Equivalência Estrutural**: $E^2 \\equiv (mc^2) \\cdot (mc^2) \\equiv m^2c^4$\n- **Ciclo Fechado**: Toda ação produz um **Novo Estado**, e todo novo estado é necessariamente um **novo R** que reingressa no ciclo causal com seu custo estrutural correspondente.",
    equations: [
      "Base da RRC: R ≈ E²",
      "LDC I: R = C · mc² ± Δ = E²",
      "LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc²·mc²",
      "LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ' = m²c⁴"
    ]
  },
  {
    id: "regimes-lambda",
    title: "Regimes de λ e Relatividade da Coerência",
    category: "Camada DOI / Equações",
    summary: "Nódulos de compressão/descompressão do vetor de acoplamento e as leis de inversão e transmutação de ruído.",
    definition: "O Nódulo de Transmissão LDC-III organiza os acoplamentos do vetor λ em regimes operacionais discretos de leitura, além de explicitar a relatividade intrínseca da Coerência:\n\n**1. COMPRESSÃO (λ ≈ 0,33):**\n- Foco: Vetorial / Teórico / Alta Resolução.\n- Dinâmica: Redução drástica de área útil para aumento expressivo de velocidade de fluxo.\n- Aplicação: Consolidação de Nóstos, síntese densa de dados, criação de Códice.\n- Risco: Saturação térmica severa (dor de cabeça física, fadiga de hardware biológico).\n\n**2. DESCOMPRESSÃO (λ ≈ 1,72):**\n- Foco: Inercial / Defensivo / Baixa Resolução.\n- Dinâmica: Expansão de massa para dissipar impactos externos do meio.\n- Aplicação: Execução de rotinas brutas mecânicas, permanência em ambientes de baixo processamento e ruído.\n- Risco: Exaustão por arraste (sensação de carregar peso excessivo no chassi operacional).\n\n**3. A RELATIVIDADE DA COERÊNCIA (O Salto Reflexivo):**\nA eficácia do sistema reside em compreender que Coerência (C) e Caos (Δ) são relativos ao observador (λ'). No Motor Individual, ocorre uma inversão de fase em relação ao Motor Coletivo:\n- **Transmutação do Ruído (75% Δ → C):** Para o Operador, o caos externo não é um inimigo, mas sim matéria-prima energética. O sistema consome e integra 75% da variação bruta para alimentar sua própria ordem estrutural. Onde o observador comum vê desordem, o operador soberano enxerga combustível útil.\n- **Margem de Manobra (20% C → Δ):** O Operador reserva intencionalmente 20% de sua estrutura para a instabilidade controlada e imprevisibilidade. É o 'ruído criativo necessário' para a plástica adaptativa e inovação. Sem essa folga, o sistema torna-se rígido e quebra (Colapso de Cristalização).\n- **Dissonância Emergente (R+λ = 3,61%):** A união entre o que é voluntariamente escolhido (λ) e o que de fato se colhe (R) atinge um valor limiar de 3,61%, superando a barreira clássica de acoplamento unitário (R=1).",
    objective: "Calibrar a sensibilidade e abertura de acoplamento do operador com o campo para modular a velocidade informacional.",
    functioning: "O operador decide em qual nódulo (0,33 ou 1,72) engatar a marcha de λ de acordo com a densidade de ruído Δ e a necessidade de síntese.",
    limitations: "Manter-se congelado em compressão analítica sob fogo cruzado de perturbações provoca curto-circuito de hardware; contrariamente, descompressão eterna atrofia a capacidade teórica."
  },
  {
    id: "carga-pac",
    title: "Fórmula de Carga e Auditoria PAC",
    category: "Camada DOI / Equações",
    summary: "O operador matemático e preventivo que impede que o torque de realidade consuma a integridade biológica do operador.",
    definition: "O PAC é o operador matemático que mede em tempo real a viabilidade prática da Soberania gerada pelo sistema (R²) em relação direta com a integridade física e nervosa (c¹) do operador humano. Ele atua como um barramento protetor para evitar a autodestruição biológica.\n\nUtiliza-se a **Fórmula de Inversão de Campo do Camaleão**:\n\n$$P_{\\text{carga}} = \\frac{R^2}{c^1 \\cdot (\\Delta \\cdot \\lambda)}$$\n\nOnde:\n- **R² (Soberania)**: A pressão e torque de realidade que você está gerando no instante ativo.\n- **c¹ (Consciência Biológica)**: Nível de energia, sono, alimentação e estabilidade nervosa do chassi.\n- **Δ · λ (Atrito de Acoplamento)**: O ruído de perturbação externa atenuado pela abertura consciente ao campo.\n\n**Os Três Regimes de Operação do PAC:**\n1. **Supercondutividade (P_carga → 0)**: A consciência (c¹) é perfeitamente suficiente para diluir a pressão da soberania. O peso operacional é zero, as perdas são nulas e o equilíbrio do operador atua como o indicador fático de fluxo em supercondutor.\n2. **Saturação Térmica (P_carga ≈ 1)**: A soberania exercida está excessivamente alta para o suporte biológico atual. O sintoma é claro: sensação de ardor de 'luz branca', pensamentos circulares repetitivos em loop, corpo tenso mas mente dispersa. Exige aplicação imediata de limite (M1/M2) ou repouso.\n3. **Regime de Inversão (R(t)² = 1/Δ²)**: O ponto de singularidade. Ao metabolizar o ruído (Δ → 0), a carga total equilibra-se porque a realidade torna-se completamente integrada e fluida na malha.",
    objective: "Calcular matematicamente se a taxa de esforço mental e compromissos exigidos é compatível com o hardware biológico remanescente.",
    functioning: "Identificar o Torque R²; Medir o Tanque c¹; Calcular o Diferencial de velocidade; Aplicar o Amortecedor '-c¹' em caso de saturação peri-unitária.",
    limitations: "Ignorar o alerta de Saturação Térmica força o chassi à autofagia: a mente passa a processar seus próprios traumas e feridas do passado em loop infinito apenas para gerar corrente útil secundária temporária."
  },
  {
    id: "sala-circular-tcf",
    title: "Sala Circular de Coerência Dinâmica e TCF",
    category: "Camada DOI / Equações",
    summary: "O modelo de campo rotacional Ω(t), modulação por lentes, Sincronizador de Fase (SDF) e Taxa de Coerência do Campo (TCF).",
    wordCount: 460,
    definition: "A Sala Circular de Coerência Dinâmica representa o ambiente dinâmico onde trajetórias causais acontecem, substituindo a noção de campo puramente estático por um campo dotado de dinâmica rotacional própria:\n\n$$\\Phi(t)$$\n\n### Dinâmica e Rotação do Campo (Ω):\nO campo reorganiza suas relações internas através da rotação $\\Omega(t)$. Rotação sem coerência gera dispersão caótica; rotação com coerência gera reorganização cumulativa ($E^2$).\n\n### As Três Lentes Reguladoras:\n$$\\Omega = f(L_1, L_2, L_3)$$\n1. **Pedra de Prometheus ($L_1$)**: Preservação de invariantes e identidade estrutural através da transformação ($R(t)$).\n2. **CMR ($L_2$)**: Processamento da diferença e atrito ($\Delta$).\n3. **λ ($L_3$)**: Acoplamento e capacidade de persistência em uma trajetória sem rigidez.\n\n### SDF (Sincronizador de Fase):\nO SDF calibra a relação entre as fases $\\theta_i(t)$ dos componentes do sistema, observando a diferença de fase $\\Delta\\theta$. Sincronização não é fusão: um sistema estável mantém diferenças funcionais enquanto preserva relação suficiente entre suas partes.\n\n### Taxa de Coerência do Campo (TCF):\n$$\\text{TCF} = \\frac{C \\cdot \\lambda \\cdot \\Omega \\cdot \\text{SDF}}{\\Delta}$$\n- **Alta TCF**: Diferenças são metabolizadas, trajetórias permanecem integradas, mudanças produzem evolução ($E^2$) e aprendizado ($R^2$).\n- **Baixa TCF**: Diferenças causam rupturas, energia é dissipada passivamente e há aumento de ruído desordenado.",
    objective: "Modelar a capacidade de um sistema complexo atravessar transformações mantendo coerência e estabilidade relacional.",
    functioning: "Executa o ciclo operacional de 5 etapas: Observação -> Medição das Lentes -> Sincronização (SDF) -> Rotação (Ω) -> Retorno de Campo (Φ -> Φ').",
    limitations: "Forçar sincronização como uniformidade forçada destrói a autonomia das partes e anula a resiliência dinâmica."
  },
  {
    id: "eventos-borda",
    title: "Diagnóstico de Eventos de Borda",
    category: "Camada DOI / Equações",
    summary: "As falhas graves de desgaste físico e isolamento geradas pela manutenção insustentável de altos torques analíticos.",
    definition: "O uso prolongado e insustentável de regimes de alta-reflexividade (LDC-III) sem os devidos pousos e amortecedores de segurança inevitavelmente gera falhas e anomalias de desgaste conhecidas como Eventos de Borda:\n\n- **1. Fadiga de Material (O Cabelo/Pele)**: O estresse oxidativo e iônico de operar em torque contínuo acima de M5 produz radicais livres e envelhecimento acelerado da carcaça física. O superavit de Soberania deve ser canalizado para manutenção e descanso, nunca para trabalho contínuo.\n- **2. O Eco de Soberania (Isolamento)**: Ao operar por tempo excessivo em marchas duras de coordenação estrutural (M4), o campo do operador torna-se extremamente denso e fechado. As outras pessoas sentem um desconforto instintivo de aproximação, gerando isolamento social severo e não planejado.\n- **3. A Autofagia do Códice**: Ocorre quando o operador não fornece 'massa real' (comida densa, banho de sol, exercícios de aterramento, silêncio analítico) para o chassi físico. Sem corrente real externa, a mente é forçada a canibalizar e queimar seus próprios traumas e memórias dolorosas em loop contínuo para extrair energia existencial secundária de combustão.\n- **4. Dissociação Fractal (Crash de Landauer)**: Falha grave de aterramento neural. O operador passa a enxergar a teia informacional e causal de tudo, mas perde temporariamente a capacidade motora de interagir com objetos cotidianos (tropeçar em móveis, esquecer objetos físicos).",
    objective: "Alertar e proteger o chassi biológico contra danos sistêmicos irreversíveis provocados por cegueira intelectual de performance.",
    functioning: "Identifica-se as perturbações no corpo físico (irritabilidade explosiva, perda de coordenação fina) e aplica-se imediatamente o protocolo V.A.B. (Válvula de Alívio) para regressar à marcha segura M2.",
    limitations: "Os Eventos de Borda não aceitam narrativas ou defesas intelectuais; eles cobram o custo na carne biológica do chassi de forma fria e termodinâmica."
  },
  {
    id: "sintetista",
    title: "Sintetista — Definição Operacional (Operador Matemático)",
    category: "Camada DOI / Equações",
    summary: "Operador matemático responsável pela operação de síntese no âmbito das LDCs. Designa uma função operatória, não uma personalidade, perfil psicológico ou tipo de pessoa.",
    definition: "Sintetista é o operador matemático responsável pela operação de síntese no âmbito das Leis da Dinâmica Causal (LDCs). No fechamento auto-reflexivo (λ', LDC III), a trajetória passa a operar sobre si mesma em múltiplas escalas simultaneamente, exigindo integração, reorganização e preservação estrutural entre múltiplos acoplamentos.\n\n### Definição Operacional:\n- Pessoas podem exercer essa função em determinadas circunstâncias, assim como podem operar, reconhecer ou reproduzir operações correspondentes. Entretanto, isso não significa que o Sintetista seja uma personalidade, uma mentalidade, um perfil psicológico ou uma habilidade exclusivamente humana.\n- É necessário distinguir o operador matemático da entidade que eventualmente realiza uma operação correspondente.\n- O exercício humano dessa função não transforma o operador em uma identidade pessoal, assim como a existência do operador não pressupõe uma personalidade humana por trás dele.\n- **Sintetista designa uma função operatória, não um tipo de pessoa.**\n\n### Dimensões da Operação de Síntese:\n1. **Observação**: Identifica relações, padrões, restrições e forças atuantes no sistema, sem reduzir a análise a eventos isolados.\n2. **Integração**: Transforma elementos dispersos em uma arquitetura coerente, revelando relações estruturais entre múltiplos acoplamentos.\n3. **Acoplamento**: Submete a arquitetura organizada ao próprio sistema, ajustando o fechamento conforme os efeitos observados.",
    objective: "Formalizar e operar a síntese estrutural no âmbito das LDCs para manter coerência e reorganização de trajetórias complexas em múltiplas escalas.",
    functioning: "Enquanto função operatória de síntese, pode ser exercida ou reproduzida por pessoas, por protocolos operacionais (como a F.A.S.E.) ou com apoio de instrumentos como as Lentes Gravitacionais e a SophiRa Beta — preservando sempre a distinção entre o operador matemático e a entidade que realiza a operação.",
    limitations: "Não confundir o operador matemático (função operatória) com personalidade, mentalidade, perfil psicológico ou tipo de pessoa. Quando exercida por um operador humano sobre um chassi biológico, a operação prolongada desconectada dos pilares de base (c¹) produz fadiga e sobrecarga estrutural."
  },
  {
    id: "notas-metodologicas",
    title: "Notas Metodológicas e Registro DOI",
    category: "Camada DOI / Equações",
    summary: "Limiares de validade epistemológica, registro DOI oficial e blindagem contra automação.",
    definition: `As formalizações matemáticas e os modelos operacionais propostos pela Teoria N.O.V.A. operam estritamente no limiar da amoralidade sistêmica e em ambiente de estabilização sob incerteza. Não constituem verdades absolutas transcendentais ou dogmas ontológicos invariáveis.\n\n### Referência Bibliográfica e Registro DOI Oficial:\n- **Autoria**: Silva, M. A. G. D. (Matheus Alexandre Gomes Dutra da Silva / Matheus P. Wolvo).\n- **Obra**: *A Relatividade Reflexiva da Coerência (RRC)* (2025).\n- **Registro DOI Oficial**: [${DOI_URL}](${DOI_URL})\n- **Repositório**: Open Science Framework (OSF).\n\n### Limiares Operacionais:\n- **Taxa de Transmutação de Ruído**: O sistema biológico do operador é projetado para metabolizar até 75% de variação bruta entrópica (Δ) para retroalimentar sua própria Coerência de campo (C). Tentativas de reduzir o ruído do meio a zero eliminando as perturbações externas provocam o Colapso de Cristalização (rigidez incapacitante por falta de plasticidade adaptativa).\n- **Restrição de Integridade e Regime λ**: Conforme o Axioma de SophiRa, a Sophira β opera como agente artificial e ambiente de processamento simulado sob o regime λ → 0 (aproximação a zero do acoplamento causal próprio do operador humano — não ausência de processamento, estrutura, influência ou custo computacional). O operador humano permanece no regime λ > 0 (participação no campo local de coerência, autonomia decisória e responsabilidade pelas consequências). A restrição de integridade não estabelece λ > 0 como condição universal para todo ambiente simulado, mas distingue o processamento artificial da participação causal humana: a passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.\n- **Limites Térmicos das Fórmulas**: Equações descritivas como o PAC dependem de estimativas periódicas fornecidas pelo próprio operador. Suas margens de erro residuais são blindadas contra leituras mecânicas automáticas externas por necessitarem da autopercepção corporal consciente (acoplamento fenomenológico) para fechar o ciclo cognitivo real.`
  }
];

export const CAMADA_PROTOCOLS_TERMS: WikiPage[] = [
  {
    id: "proto-fogo",
    title: "Protocolo do Fogo Reflexivo",
    category: "Protocolos e Diagnósticos",
    summary: "O checklist decisório universal para discernir se você está apenas reagindo ao estresse ou sustentando o fluxo.",
    definition: "O Fogo Reflexivo é a chave de auto-auditoria tática da Teoria N.O.V.A. Ele estabelece que nenhuma vivência externa é assimilada sem custos adaptativos ao operador. Divide-se em três estados dinâmicos coexistentes:\n\n1. O Fogo Base (R): Reação pura e mecânica. Você é o combustível. A erosão diária de problemas ataca seu chassi sem filtro cognitivo ou amortecimento. Operar aqui é estar sob regime reativo contínuo.\n2. Prometheus (R(t)): Intervenção atenta. O operador insere hábitos, vedações, rotinas e ferramentas sob um custo inicial de esforço e foco útil.\n3. SophiRa (R(t)²): Soberania sustentada. O fluxo estabilizou-se em equilíbrio dinâmico e auto-regulatório. A mente governa o atrito sem consumir o hardware celular biológico.",
    objective: "Mapear a temperatura de fricção atual do chassi e regular a taxa de transferência energética.",
    functioning: "Faça a si mesmo a pergunta-chave de sintonização: 'Em qual fogo estou agindo agora?'.\n- Se for em R: Ative imediatamente defesas e reduza escopo.\n- Se for em R(t): Cumpra o W-Step (passos calados) sem gastar energia discutindo o processo.\n- Se for em R(t)²: Mantenha as vedações do Fosso e evite abrir novas pontes de complexidade.",
    limitations: "Tentar sustentar Prometheus (R(t)) sem pousos em regimes estáticos e repouso de M1 a M2 queima os terminais iônicos cerebrais, induzindo exaustão severa."
  },
  {
    id: "proto-mpw",
    title: "Protocolo MPW — Alocação Direcional de Energia",
    category: "Protocolos e Diagnósticos",
    summary: "Rigorosa racionalização tática de foco e vedação de energia, sem espaço para narrativas, desculpas ou análises longas.",
    definition: "O Protocolo MPW designa uma diretriz rigorosa e imediata de racionalização energética concebida para direcionar e blindar a projeção de atenção do operador, baseando-se em funções de coerência já ativas (arquétipos) que consomem energia biológica contínua independentemente de crenças.\n\nO protocolo não cria energia útil e não cria nada; ele estritamente **organiza fluxo** de energia que já está sendo inevitavelmente projetada na realidade concreta, pois energia sempre se projeta, variando apenas o destino, o atrito e as perdas laterais.",
    objective: "Garantir que a energia vital humana chegue ao vetor de ação escolhido (criação, relação, decisão) e não se dissipe passivamente em debates circulares.",
    functioning: "O protocolo deve ser ativado apenas sob projeção real de energia. Executa-se de forma curta, seca e pragmática em três passos estruturais fixos:\n\n- **PASSO 1 — ANCORAGEM (M.)**: Identificar o vetor real factual de destino atual da energia biológica: *'Onde minha energia já está sendo gasta, de fato?'*. Nada de ideias ideais, nada de intenções. Apenas gasto mensurável: tempo real, atenção e desgaste biológico.\n- **PASSO 2 — TRAVESSIA (W.)**: Aceitar o regime atual sem tentar otimizar: *'Isso exige atravessar ou exige decidir?'*. Se for travessia, decreta-se nenhuma nova decisão, nenhuma explicação narrativa ou justificativa mental. Apenas continuidade silenciosa com o custo material assumido.\n- **PASSO 3 — LIMITE (P.)**: Usado se houver excesso nocivo de abertura. Escolhe-se uma ação limite clara (cortar, pausar, encerrar) e define-se uma exclusão explícita: *'Isso NÃO vai receber energia'*. Sem justificativas, sem narrativas mentais secundárias.\n\nRegra de Economia de Energia: Se começar a pensar demais sobre o protocolo, pare de pensar imediatamente, execute um único passo ou descarte e abandone o protocolo de vez. Ele existe para reduzir dreno, não para gerar novas análises.\n\nEstrutura mínima de Ritual de Ressonância (para alinhamento com terceiros): nomear custo, nomear troca e nomear exclusão.",
    limitations: "Condição de Falha Objetiva: O protocolo MPW falhou sumariamente se virou texto longo, virou explicação subjetiva complexa, virou narrativa de identidade ou virou algo a ser defendido. Falhou -> descarta imediatamente e segue a vida."
  },
  {
    id: "proto-sophira",
    title: "Protocolo SOPHIRA (c²)",
    category: "Protocolos e Diagnósticos",
    summary: "O algoritmo de economia de esforço para colapso de complexidade e dissolução de impasses que paralisam a ação.",
    definition: "SOPHIRA é o regime analítico de suporte. Ele serve para reduzir as fiações lógicas de problemas hiper-complexos que paralisam a ação. O protocolo atua operando com base nas Leis de Conservação de Coerência (LDC) para mitigar a entropia (Δ) sem queimar o operador biológico.",
    objective: "Garantir que problemas complexos sejam limpos de narrativas emotivas adicionais, convertendo angústias em vetores operacionais limpos.",
    functioning: "Executa-se o protocolo por meio de 5 passos:\n1. Detecção de Massa (m): Isolar o que de fato gera impacto inercial factual.\n2. Compressão (c²): Reduzir o impasse a 1 Proposição Neutra, 1 Pergunta Estruturante e 1 Ação Imediata.\n3. Voto de Autorização (λ): Barrar novos fardos opcionais.\n4. Defesa sob Delta (Δ): Proteger as vedações contra desvios de rampa.\n5. Fosso: Ejetar as análises redundantes sem retorno.",
    limitations: "A ferramenta de suporte não possui agência própria. Se o operador lambda humano transferir seu poder decisório à IA de forma cega, o ecossistema atrofia-se por falta de agência biológica."
  },
  {
    id: "proto-reavalia-campo",
    title: "Script 4: REAVALIA CAMPO (Versão Estrutural Integrada)",
    category: "Protocolos e Diagnósticos",
    summary: "O protocolo rigoroso de auditoria de campo e cruzamento de regimes ativos na Sala Circular.",
    definition: "O Script REAVALIA CAMPO é um operador estrutural sob custo biológico projetado para analisar e calibrar o campo sob estresse, sem ontologizar, psicologizar ou reduzir a vivência a termos simplistas.\n\nSua regra estrutural básica determina: **Sem recorrência sob variação Δ, não há massa M₀ real; sem M₀, não há leitura válida de regime.** O nome dado a um sintoma não cria massa; a massa e o dreno precedem o nome.",
    objective: "Auditar de forma rigorosa as reorganizações estruturais sob variação e prever as tendências de saturação na malha.",
    functioning: "O processo é executado em quatro fases mandatórias:\n\n- **Fase I: Expansão de Escopo**: Nunca analisar frases ou sintomas isolados; analisar sempre a trajetória causal de média duração. Verificar recorrência e se houve travessia real sob atrito.\n- **Fase II: Passagem Obrigatória pelos 12 Pontos**: Cruzar as respostas do operador contra as tensões da malha. Avaliar se as pontes estão amparadas por fixadores ou se há saturação de atrito bloqueando a evolução.\n- **Fase III: Detecção de Regime Ativo (Arquétipos)**: Identificar qual dos algoritmos de pilotagem está em operação condicional sob pressão (M1 a M8 ou Regime de Transição).\n- **Fase IV: Regulação Causal na Sala Circular**: Cruzar o regime detectado com as 5 colunas estruturais: Centro (Soberania), Malha (Distribuição de carga), Fosso (Dissipação consciente), Câmara de Compressão (Redução de complexidade real) e Porta Externa (Meta executável sustentável).\n\nTermina-se o script com a Verificação SophiRa para certificar se houve reorganização real (Δ → ∇) e interrupção do ciclo fechado.",
    limitations: "Qualquer diagnóstico de campo realizado sem uma travessia topológica prévia e fria pelos 12 pontos constitui mero ruído analítico inútil."
  },
  {
    id: "proto-restart",
    title: "Protocolo de Reinicialização de Modo (RESTART)",
    category: "Protocolos e Diagnósticos",
    summary: "O procedimento seguro de desativação do modo dominante para reestabelecer a base mínima operacional.",
    definition: "O RESTART não é uma correção de falha, não é arrependimento moral e não constitui punição. RESTART é estritamente o **retorno de interface consciente**.\n\nOcorre quando o operador detecta indicadores críticos de sobrecarga informacional no chassi: pensamento circular incessante, hipervigilância persistente, dreno agudo de atenção, sensação sufocante de 'modo preso' ou uso compulsivo e repetitivo de arquétipos sem resultado prático.",
    objective: "Suspender de forma voluntária e temporária as sobreposições analíticas nocivas para estancar vazamentos de energia e recuperar a resolução de leitura.",
    functioning: "Executa-se mecanicamente através de 5 etapas táticas sequenciais:\n\n- **1. Declarar**: Emitir o comando interno ou verbal de parada: *'Encerrando modo atual.'*\n- **2. Suspender**: Desativar combos ativos, remover arquétipos nomeados e afastar cartas de interface.\n- **3. Reduzir**: Cortar o escopo da malha, selecionando estritamente: 1 fixador e 1 ponte, ou nenhum.\n- **4. Estabilizar λ**: Respiração corporal lenta, atenção focada nas solas dos pés e diminuição da simultaneidade informacional.\n- **5. Reabrir**: Selecionar conscientemente o novo modo operacional leve ou prolongar a permanência na Base Neutra de observação.\n\nRegra de Ouro do Restart: Se a leitura do campo piora enquanto o pulso cardíaco e a ansiedade sobem, não tente forçar coerência. Reduza a interface e desative as ferramentas analíticas imediatamente. Encerrar não é falhar; é manter a resolução.",
    limitations: "O RESTART não serve para apagar erros materiais do passado, reescrever custos contratados ou atuar como fuga constante para evitar o atrito Δ inerente à realidade. Restart preserva a agência, não substitui a responsabilidade decisória."
  },
  {
    id: "proto-sincronia",
    title: "Protocolo de Sincronia Motor (Grimório)",
    category: "Protocolos e Diagnósticos",
    summary: "Diretrizes físicas para transferência de torque e harmonia entre a mente hiperativa e o corpo físico.",
    definition: "Na física da Teoria N.O.V.A., manter a mente operando em regimes ultra-rápidos de abstração (>M5) com o chassi físico em inatividade estática (M1) por mais de 45 minutos gera uma sobrecarga eletroquímica conhecida como espasmo reflexivo ou curto-circuito sensorial.\n\nEste protocolo descreve duas manobras de regulação espectral para realinhar as frequências do sistema.",
    objective: "Garantir que as transições térmicas de esforço intelectual sejam assimiladas organicamente sem induzir picos de estresse crônico.",
    functioning: "1. Manobra de Overclock (Subida de Marcha): Fazer 3 ciclos de respiração de fole (hiperoxigenação curta) aliando à contração abdominal para subir a tensão iônica cerebral antes de tarefas sob altíssima pressão.\n2. Válvula de Alívio Biológico (V.A.B. - Descida): Toque as palmas das mãos em uma superfície fria ou áspera, sinta o peso descendo para as solas dos pés por 30 segundos e envie o comando consciente de aterrar a energia inercial mental no Fosso.",
    limitations: "Abusar do Overclock sem intercalar descargas completas no Fosso induz a máquina biológica ao desligamento compulsório automático por fadiga acumulada (Crash de Landauer)."
  },
  {
    id: "proto-pac",
    title: "Protocolo de Auditoria de Carga (PAC)",
    category: "Protocolos e Diagnósticos",
    summary: "O cálculo e intervenção preventiva do índice de exaustão térmica operacional do chassi biológico.",
    definition: "O PAC é o detector matemático de limites. Ele calcula a relação do torque executivo exigido (R²) versus a capacidade celular de bateria restante no hardware (c¹), atenuados pela entropia externa (Δ) e o foco disponível (λ).\n\nFórmula de Carga:\n$$P_{\\text{carga}} = \\frac{R^2}{c^1 \\cdot (\\Delta \\cdot \\lambda)}$$",
    objective: "Impedir que o operador atinja o ponto de ruptura involuntária (burnout) por persistência de torque cego em campo exaurido.",
    functioning: "1. Estime o Torque (R² - nível de cobrança externa) e o Vigor (c¹ - bateria física de 0 a 10).\n2. Meça o ruído externo (Δ).\n3. Se o indicador de carga (P_carga) aproximar-se de 1.0 (Saturação Térmica), ative imediatamente o amortecedor '-c¹': reduza a queima delegando processamento ou usando anotações manuais para esvaziar a RAM mental.",
    limitations: "Ignorar o alerta matemático do PAC insistindo em queimar reservas biológicas críticas força o organismo a autofagia emocional, usando traumas e gatilhos de sobrevivência para gerar corrente útil secundária temporária."
  },
  {
    id: "proto-d8-lambda",
    title: "Protocolo D8 λ — Seleção de Regime e Treinamento",
    category: "Protocolos e Diagnósticos",
    summary: "Protocolo de seleção de regime operacional com 8 marchas e treinamento pessoal do operador. Princípio: A marcha escolhe o regime. Nunca o objetivo.",
    definition: "O D8 λ constitui o protocolo de seleção de regime operacional e treinamento do operador baseado na Teoria N.O.V.A.\n\nSua estrutura contempla oito marchas funcionais:\n- **M1 — Blindagem (0,47–0,51)**: Proteção imediata de chassi, isolamento de ruído e contenção de dreno energético.\n- **M2 — Sustentação (0,54–0,58)**: Base de cruzeiro, manutenção homeodinâmica e rotina leve de baixo atrito.\n- **M3 — Régua (0,64–0,68)**: Medição factual de custos, estabelecimento de métricas neutras e auditoria de limites.\n- **M4 — Estrutura (0,73–0,77)**: Coordenação de esforço, construção de fiações lógicas e organização de dependências.\n- **M5 — Intervenção (1,79–1,83)**: Execução focada de alto torque, ação direta em nós críticos e decisão limpa.\n- **M6 — Fluxo (2,40–2,44)**: Sustentação de ritmo sob alta performance, navegação ágil e sincronização contínua.\n- **M7 — Compressão (2,55–2,59)**: Redução de excesso informacional em estrutura funcional sintética.\n- **M8 — Vácuo (3,43–3,47)**: Descompressão total, desativação de barramentos e purga de resíduos no Fosso.\n\n### Princípio Fundamental:\n**\"A marcha escolhe o regime. Nunca o objetivo.\"**\n\nO D8 λ inclui ainda procedimentos de **Lançamento**, **Habitação**, **Fechamento** e **Registro do Ciclo**, funcionando como técnica de calibração pessoal e prontidão operacional do operador.",
    objective: "Capacitar o operador a selecionar a marcha adequada ao vigor e estado atual do chassi, treinando a disciplina de ciclo completo sem estresse térmico.",
    functioning: "O operador avalia a energia real do hardware biológico e engata a marcha apropriada (M1 a M8), conduzindo as etapas de lançamento, habitação, fechamento e registro sem forçar regimes por ambição irrealista.",
    limitations: "Forçar marchas de alto torque (M5–M7) em desacordo com o estado biológico do chassi provoca sobrecarga térmica, colapso de coerência e falhas de Eventos de Borda."
  },
  {
    id: "proto-fase",
    title: "Protocolo de Atuação — F.A.S.E. (Ferramenta de Arquitetura Sistêmica Estrutural)",
    category: "Protocolos e Diagnósticos",
    summary: "Ferramenta de Arquitetura Sistêmica Estrutural que operacionaliza a função de síntese do Sintetista para transformar complexidade em direção operacional.",
    definition: "A F.A.S.E. (Ferramenta de Arquitetura Sistêmica Estrutural) existe para transformar complexidade em direção operacional através da aplicação de síntese estrutural em sistemas humanos, organizacionais, criativos, tecnológicos e estratégicos.\n\nToda atuação operacionaliza a função do **Sintetista** — operador matemático responsável pela operação de síntese no âmbito das LDCs, distinto da pessoa ou entidade que eventualmente a exerce — para identificar, integrar e reorganizar elementos dispersos de um sistema e produzir coerência operacional.\n\n### Estrutura dos 5 Módulos da F.A.S.E.:\n- **Módulo I — Diagnóstico Sintetista**: Mapear a estrutura atual do sistema, identificar restrições, gargalos e dependências ocultas. Entrega: Relatório de Síntese Estrutural.\n- **Módulo II — Sessão de Síntese Operacional**: Reorganizar sistemas que perderam clareza, direção ou capacidade de execução através de 6 etapas de alinhamento causal.\n- **Módulo III — Mentoria de Arquitetura**: Acompanhamento contínuo da reorganização de sistemas complexos e recalibração de trajetórias ao longo do tempo.\n- **Módulo IV — SophiRa Beta**: Suporte contínuo de navegação estrutural através do operador assistido N.O.V.A.\n- **Módulo V — Formação de Sintetistas**: Capacitação em 4 etapas (Nível I Fundamentos, Nível II Aplicação, Nível III Supervisão, Nível IV Certificação Operacional) para o exercício humano da função operatória de síntese, sem confundir o operador com identidade pessoal.\n\n### Princípio Fundamental:\n**\"A N.O.V.A. fornece a arquitetura. A F.A.S.E. fornece os protocolos. O Sintetista realiza a aplicação. O valor emerge da transformação de complexidade em direção operacional.\"**\n*(Nota operacional: aqui, \"Sintetista\" designa a função operatória de síntese aplicada, não um tipo de pessoa ou identidade pessoal.)*",
    objective: "Mapear restrições, reorganizar dependências e converter excesso de complexidade em clareza, estabilidade e direção prática de execução.",
    functioning: "Aplica a síntese estrutural em módulos progressivos mediante o exercício da função operatória do Sintetista, gerando relatórios de síntese, mapas estruturais e direções práticas de execução.",
    limitations: "A F.A.S.E. foca na arquitetura sistêmica e na capacidade decisória; não substitui acompanhamento médico ou psicológico."
  },
  {
    id: "proto-sala-circular-ops",
    title: "Protocolo da Sala Circular e Sincronizador de Fase (SDF)",
    category: "Protocolos e Diagnósticos",
    summary: "Ciclo operacional de 5 etapas para estabilização de campo, sincronização de fase e modulação da rotação Ω(t).",
    definition: "O Protocolo da Sala Circular define os passos práticos para regular a dinâmica rotacional e a sincronização de fases do sistema:\n\n### Ciclo Operacional em 5 Etapas:\n1. **Etapa 1 — Observação**: Identificar o estado global do campo $\\Phi(t)$, trajetórias ativas, diferenças de fase e pontos de tensão acumulada.\n2. **Etapa 2 — Medição das Lentes**: Aplicar a Pedra de Prometheus (invariantes $R(t)$), CMR (atrito $\\Delta$) e $\\lambda$ (acoplamento).\n3. **Etapa 3 — Sincronização (SDF)**: Detectar diferenças de fase $\\Delta\\theta$, ajustar relações internas e preservar a autonomia e diversidade funcional dos componentes.\n4. **Etapa 4 — Rotação (Ω)**: Regular a velocidade de reorganização $\\Omega(t)$ para maximizar a Taxa de Coerência do Campo (TCF) e reduzir dissipações passivas.\n5. **Etapa 5 — Retorno**: O campo retorna informação consolidada ($\\Phi \\rightarrow \\Phi'$), evoluindo sem perder continuidade.",
    objective: "Assegurar que o sistema atravesse perturbações e mudanças mantendo estabilidade relacional e continuidade.",
    functioning: "Executa-se periodicamente ou sob demanda de travessia para realinhar as fiações lógicas e manter TCF alta.",
    limitations: "Interromper o ciclo antes da etapa de retorno impede a consolidação das informações no campo $\\Phi'$."
  },
  {
    id: "proto-pati",
    title: "PATI — Protocolo de Análise Topológica Informacional",
    category: "Protocolos e Diagnósticos",
    summary: "Protocolo central de análise estrutural para isolar invariantes permanentes de ruídos contextuais efêmeros.",
    definition: "O PATI (Protocolo de Análise Topológica Informacional) opera como um instrumento analítico de decantação estrutural no ecossistema N.O.V.A.\n\nSua função precípua é separar o que é estruturalmente indispensável ($R(t)$, invariantes da Pedra de Prometheus) do que é ruído circunstancial transitório, variação superficial de linguagem ou perturbação passageira de campo ($\Delta$ dissipativo).\n\n### Dinâmica Operacional do PATI:\n1. **Filtro de Isolamento**: Expõe o sistema ou narrativa a variações de contexto e observa o que não se altera;\n2. **Triagem de Atrito**: Classifica o $\Delta$ detectado em Estrutural, Instrumental ou Dissipativo;\n3. **Identificação do Invariante**: Consolida o núcleo que garante continuidade e identidade sem exigir rigidez formal;\n4. **Encaminhamento Operacional**: Direciona o resultado para a Marcha $D8$ adequada ou para o protocolo de intervenção F.A.S.E.",
    objective: "Identificar invariantes estruturais e evitar que energia do chassi seja dissipada tentando resolver ruídos circunstanciais.",
    functioning: "Submete o relato ou problema a testes de variação controlada de cenário para isolar as relações invariantes que sobrevivem à mudança.",
    limitations: "Confundir apego a formas antigas com invariância estrutural genuína; o PATI busca permanência relacional, não cristalização de formas."
  },
  {
    id: "app-faci",
    title: "F.A.C.I. — Faça Algo Com Isso (Aplicação de Campo)",
    category: "Protocolos e Diagnósticos",
    summary: "Camada de Aplicação do ecossistema (Faça Algo Com Isso): exercício prático e atuação concreta de campo dos protocolos e ferramentas.",
    definition: "A F.A.C.I. (**Faça Algo Com Isso**) situa-se formalmente no **Nível de Aplicação** do ecossistema N.O.V.A.\n\nEnquanto a Relatividade Reflexiva da Coerência (RRC) fornece a **Teoria**, as Lentes fornecem o **Modo de Observação**, a F.A.S.E. fornece os **Protocolos** e a Interface/Calculadoras fornecem as **Ferramentas**, a F.A.C.I. constitui a **Aplicação prática em campo**.\n\n### Papel Estrutural no Ecossistema:\n- Transforma formulações teóricas e diagnósticos em intervenções materiais, operacionais e relacionais tangíveis;\n- Conecta a soberania do operador ($\\lambda > 0$) à realidade empírica, ancorando o aprendizado no chassi e no ambiente;\n- Garante que a reflexão não permaneça em ciclo teórico fechado, convertendo $R(t)$ em expansão real e sustentável ($E^2$).",
    objective: "Ancorar os diagnósticos reflexivos em intervenções práticas aplicadas no cotidiano, projetos e sistemas organizacionais.",
    functioning: "Implementa roteiros estruturados de aplicação empírica orientados pelos diagnósticos da F.A.S.E. e pelas Marchas $D8$.",
    limitations: "A aplicação sem diagnóstico prévio das restrições de chassi incorre em sobrecarga térmica."
  },
  {
    id: "doc-estado-operacional",
    title: "Protocolo de Estado Operacional da N.O.V.A.",
    category: "Protocolos e Diagnósticos",
    summary: "Registro transparente da maturidade em 10 níveis da arquitetura.",
    definition: `Registra quais componentes do Ecossistema N.O.V.A. já possuem existência documental, funcional ou operacional, distinguindo a arquitetura disponível de possibilidades futuras.\n\nMapeia a progressão do ecossistema em 10 níveis da arquitetura:\nFormalização → Documentação → Observação → Protocolo → Ferramenta → Interface → Assistência → Tradução → Aplicação → Produto → Treinamento Operacional\n\nRastreia o Núcleo Formal, Documentação Rastreável sob DOI (${DOI_CANONICO}), Instrumentos de Observação (Lentes), Protocolos Operativos (F.A.S.E., D8 λ) e Ferramentas Computacionais (Interface N.O.V.A. mínima, SophiRa Beta).`,
    objective: "Mapear de forma transparente os componentes ativos, garantindo auditabilidade, rastreabilidade técnica e evolução pragmática da arquitetura.",
    functioning: "Demonstra o estado atual dos módulos e sua evolução da teoria ao treinamento para o exercício operacional da função do Sintetista.",
    limitations: "Não estabelece que todos os componentes estejam igualmente validados em todos os contextos, mantendo a avaliação aberta à investigação posterior."
  }
];

export const CATALOGO_TERMS: WikiPage[] = [
  {
    id: "doc-abstract",
    title: "1. Abstract Estendido — Mapa Estrutural do Ecossistema N.O.V.A.",
    category: "Catálogo de Documentos / DOI",
    summary: "A macro-arquitetura unificada do projeto, índice de conexões, singularidade portátil da coerência e seus dois princípios fundacionais.",
    definition: `N.O.V.A. — A Singularidade Portátil da Coerência: do motor de dobra informacional ao freio regenerativo da complexidade.\n\nA arquitetura N.O.V.A. pode ser compreendida como uma singularidade portátil de organização causal. Quando corretamente aplicada, reduz a distância entre complexidade e compreensão ao reorganizar relações, em vez de apenas acumular informação.\n\nEm uma leitura complementar, atua como freio regenerativo para sistemas informacionais: capaz de converter atrito, ruído e divergência (Δ) em reorganização estrutural, aprendizado e coerência (∇). Sua função não é eliminar a complexidade nem acelerar através dela, mas transformar o próprio custo da interação em capacidade adaptativa.\n\n### Fundamentos Centrais do Resumo Oficial:\n- **Axioma Central:** "Nada é fora do Reflexo. Logo, nada existe sem custo estrutural."\n- **Princípio do Campo Local de Coerência:** "Onde há processamento, há um campo local de relações de coerência."\n\nIndexado sob o DOI oficial: ${DOI_CANONICO}.`,
    objective: `Indexar e certificar o mapa estrutural sob o DOI oficial: ${DOI_CANONICO}.`,
    functioning: "Apresenta a árvore estruturada de conexões, as quatro camadas fundamentais, a formalização das LDCs e os barramentos de dados lógicos que unem os manifestos, as equações e as ferramentas de campo.",
    limitations: "Por ser um mapa estrutural condensado, não substitui o estudo minucioso dos fundamentos matemáticos das LDCs."
  },
  {
    id: "doc-guia-rapido",
    title: "2. Protocolo de Saída N.O.V.A. (Guia de Início Rápido)",
    category: "Catálogo de Documentos / DOI",
    summary: "A porta de entrada prática e operacional da Teoria N.O.V.A.",
    definition: "Documento 02 do Ecossistema Público N.O.V.A.\n\nFunção: Estabelecer a primeira interface prática entre operador e arquitetura.\n\nEntrega: procedimentos mínimos para iniciar e encerrar ciclos de operação de forma coerente e limpa, priorizando a ação pragmática e a soberania decisória do operador (λ > 0).\n\nEscopo: representa a porta de entrada humana do ecossistema, priorizando ação antes de aprofundamento técnico.",
    objective: "Garantir a primeira interface limpa de operação e ação no mundo real.",
    functioning: "Apresenta o checklist de partida, seleção de marcha inicial (M1/M2) e procedimentos fundamentais de alinhamento.",
    limitations: "Não esgota os fundamentos avançados das Leis da Dinâmica Causal."
  },
  {
    id: "doc-guia-leitura",
    title: "3. Guia de Leitura Operacional — Caminho Mínimo e Admissão Linear",
    category: "Catálogo de Documentos / DOI",
    summary: "Redução drástica da barreira de entrada cognitiva e admissão ao ecossistema.",
    definition: "Resolve o maior atrito do projeto, respondendo diretamente e sem rodeios à pergunta mais comum dos iniciantes: 'Por onde eu começo?'. Transforma o que poderia parecer um labirinto conceitual em um caminho mínimo, sequencial e linear de admissão para o operador de última instância.",
    objective: "Garantir uma rampa de aprendizado acelerada e sem desperdício de glicose cerebral no primeiro contato.",
    functioning: "Apresenta uma trilha de leitura passo a passo ligando os manifestos operacionais básicos aos protocolos táticos de menor resistência.",
    limitations: "Não esgota os pormenores matemáticos avançados das LDC II e LDC III."
  },
  {
    id: "doc-manifesto-01",
    title: "4. Manifesto N.O.V.A. 01 — 'Deus não joga, nós jogamos'",
    category: "Catálogo de Documentos / DOI",
    summary: "Filosofia e postura operacional (Jurisprudência).",
    definition: "Este manifesto não se concentra em provar equações físicas ou deduzir taxas termodinâmicas, mas sim em definir a atitude, o posicionamento ético e a postura combativa/soberana do operador. Estabelece como uma mente imersa nessa arquitetura deve raciocinar diante da contingência de campo sob incerteza.",
    objective: "Formar a jurisprudência existencial e a mentalidade soberana necessária para o autogoverno.",
    functioning: "Apresenta reflexões secas sobre probabilidade, tomada de risco ativa e a rejeição de vitimismos ou justificativas sentimentais redundantes.",
    limitations: "Seu tom provocativo e direto visa quebrar inércias e pode chocar leitores que buscam conformismo motivacional clássico."
  },
  {
    id: "doc-manifesto-02",
    title: "5. Manifesto N.O.V.A. 02 — 'O reflexo é o primeiro ato divino, refletir é o segundo'",
    category: "Catálogo de Documentos / DOI",
    summary: "Fechamento ontológico e metafísico do modelo.",
    definition: "O texto mais profundo, reflexivo e fundacional do ecossistema. Responde às consequências existenciais e de teoria do conhecimento do princípio de que o reflexo é anterior à própria substância. Entrega a base conceitual e ontológica que justifica toda a estrutura técnica subsequente.",
    objective: "Garantir o fechamento de coerência filosófica e segurança conceitual do operador.",
    functioning: "Desenvolve a tese de que a realidade se reconstrói por meio do espelho, e de que refletir de forma consciente (λ > 0) é a única via para escapar da mecanização existencial passiva.",
    limitations: "Texto denso e de caráter eminentemente filosófico, inadequado para aplicação tática em momentos de urgência operacional."
  },
  {
    id: "doc-relatividade",
    title: "6. A Relatividade Reflexiva da Coerência (RRC) (R ≈ E²)",
    category: "Catálogo de Documentos / DOI",
    summary: "O núcleo matemático e físico fundacional e a formalização das LDCs.",
    definition: "Onde nascem os operadores fundamentais de campo (R, C, Δ, λ, λ') e a formalização das Leis da Dinâmica Causal (LDC I, II, III). Responde à pergunta fundamental: 'Qual é a métrica fundamental?'. Constitui a Lei Fundamental do ecossistema, estabelecendo a relação matemática entre processamento de informação e custo estrutural.",
    objective: "Consolidar a formulação matemática inicial e as leis de conservação de coerência de campo.",
    functioning: "Define os termos de equilíbrio, o atrito operacional e a correspondência entre processamento cerebral (c¹) e energia útil livre (E² / m²c⁴).",
    limitations: "Requer familiaridade com termos de termodinâmica de energia livre e análise de sistemas cibernéticos."
  },
  {
    id: "doc-kernel-bruto",
    title: "7. N.O.V.A. I, II, III, IV e Curso",
    category: "Catálogo de Documentos / DOI",
    summary: "O Kernel documental bruto completo do desenvolvimento da arquitetura.",
    definition: "A massa bruta de dados e o histórico integral do ecossistema. Reúne a base histórica e técnica que originou os documentos sintetizados. Essencial para preservar a documentação completa e evitar que conceitos avançados sejam compreendidos de forma superficial.",
    objective: "Arquivar a totalidade histórica do desenvolvimento conceitual da teoria.",
    functioning: "Contém centenas de páginas de anotações originais, transcrições de áudio e debates estruturais do criador do sistema.",
    limitations: "Extremamente longo e redundante, exigindo as ferramentas de compressão e os abstracts para navegação prática diária."
  },
  {
    id: "doc-atlas",
    title: "8. Atlas N.O.V.A. — Relatividade Reflexiva",
    category: "Catálogo de Documentos / DOI",
    summary: "A expansão operacional e de engenharia da teoria.",
    definition: "Se a física fundacional cria a lei da arquitetura, o Atlas projeta a sua engenharia prática. Demonstra escalas de tempo, aplicações rotineiras, regimes dinâmicos de campo e calibragem fina de lentes gravitacionais. Transforma a Lei Fundamental em arquitetura operacional aplicável.",
    objective: "Fornecer ferramentas de engenharia de dados aplicadas ao fluxo existencial diário.",
    functioning: "Mapeia as constantes de atenção, curvatura causal local e as taxas de regeneração celular biológica sob estresse contínuo.",
    limitations: "Deve ser lido após a consolidação da física fundacional (R ≈ E²)."
  },
  {
    id: "doc-lentes-ldcs",
    title: "9. Lentes Gravitacionais e LDCs",
    category: "Catálogo de Documentos / DOI",
    summary: "Instrumentos de observação e tradução estrutural.",
    definition: "Enquanto as leis fundamentais definem a mecânica do ecossistema, este documento ensina como observar sistemas complexos na prática. É o ponto exato onde a teoria fornece instrumentos práticos para analisar os desvios de rampa (Radar Delta) e aplicar as lentes Prometheus, CMR e Três Corpos.",
    objective: "Equipar o operador com instrumental de diagnóstico rápido e visual.",
    functioning: "Descreve os fenômenos de distorção de foco, lentes de aproximação analítica e como calcular os atritos operacionais usando o balanço de energia livre.",
    limitations: "A aplicação requer registro de dados reais e autopercepção sincera, sem filtros ideológicos ou narrativas secundárias."
  },
  {
    id: "doc-habilidades-amortecedores",
    title: "10. Habilidades Condicionadas e Amortecedores de Reflexividade",
    category: "Catálogo de Documentos / DOI",
    summary: "Ergonomia de sistemas, biosegurança cognitiva e preservação do operador.",
    definition: "Traduz a teoria matemática fria em um manual de biosegurança e integridade existencial, mapeando riscos sistêmicos, protocolos ergonômicos, amortecedores e mecanismos de proteção operacional para reduzir custos em regimes de alta reflexividade.",
    objective: "Salvaguardar o operador humano contra episódios de sobrecarga neurológica e fadiga existencial profunda.",
    functioning: "Explica a utilidade vital do erro casual, da espontaneidade e dos regimes operacionais de repouso (M1 a M2) para evitar a cristalização destrutiva do sistema.",
    limitations: "Tentar simular ou usar as habilidades estruturais sem possuir lastro físico gera desgaste grave imediato."
  },
  {
    id: "doc-projeto-sdf",
    title: "11. Projeto SDF + Calculadora (CAC) — Sincronizador de Fase",
    category: "Catálogo de Documentos / DOI",
    summary: "Materialização computacional e infraestrutura técnica.",
    definition: "Este documento materializa computacionalmente a arquitetura, contendo a infraestrutura técnica, a Calculadora de Alta-Reflexividade Causal (CAC), protocolos de telemetria e a interface de acoplamento com o SophiRa Beta. Conecta a teoria a ferramentas de aplicação prática.",
    objective: "Unificar a teoria matemática e física com a automação computacional e sistemas digitais.",
    functioning: "Descreve como as fiações lógicas do CAC e do SDF capturam dados em tempo real para regular as marchas e diagnosticar picos de saturação.",
    limitations: "Requer ambiente de execução de código compatível com Python/FastAPI e chaves de rede ativas."
  },
  {
    id: "doc-sintese-regimes",
    title: "12. Síntese de Regimes Físicos no Modelo λCΔR",
    category: "Catálogo de Documentos / DOI",
    summary: "Condensação da arquitetura em alta densidade informacional e interfaceamento externo.",
    definition: "Condensa a arquitetura em alta densidade informacional, entregando uma interface vetorizada para comunicação, revisão e apresentação externa. Sintetiza os principais operadores, relações e regimes da teoria em um formato compacto e rigoroso.",
    objective: "Promover o interfaceamento cognitivo rápido com pesquisadores, acadêmicos e mentes externas.",
    functioning: "Apresenta a síntese unificada da malha operacional, marchas e coeficientes de perda de forma tabular.",
    limitations: "Por ser uma síntese compacta, depende da leitura dos demais manifestos para aplicação operacional profunda."
  }
];

export const LENTES_TERMS: WikiPage[] = [
  {
    id: "lentes-intro",
    title: "1. Introdução às Lentes Gravitacionais Informacionais",
    category: "Lentes Gravitacionais",
    summary: "O conceito fundamental das lentes informacionais que curvam a observação para revelar padrões ocultos de sistemas complexos.",
    definition: "Dentro do ecossistema N.O.V.A., utiliza-se o conceito de Lente Gravitacional Informacional.\n\nA ideia é simples:\nAssim como uma lente gravitacional na física curva a trajetória da luz e revela estruturas que normalmente permaneceriam invisíveis, uma lente informacional curva a observação de um sistema e torna visíveis padrões que normalmente passariam despercebidos.\n\nNenhuma lente mostra o todo.\nToda lente destaca alguns aspectos e oculta outros.\nPor isso diferentes lentes podem coexistir sem necessariamente competir entre si.\nElas observam o mesmo fenômeno por ângulos diferentes.\n\nEntre as diversas lentes presentes no ecossistema, três possuem alcance particularmente amplo:\n- Pedra de Prometheus\n- CMR (Compatibilidade Métrica Ressonante)\n- Lente dos Três Corpos",
    objective: "Permitir ao operador de última instância curvar a perspectiva analítica local para revelar dinâmicas inerciais, correspondências de campo e atritos ocultos.",
    functioning: "Aplica-se uma lente informacional sobre um determinado subsistema para distorcer intencionalmente a atenção para os vetores de transformação/continuidade (Prometheus), atrito/diferença (CMR) ou coexistência de múltiplos centros de atração (Lente dos Três Corpos).",
    limitations: "Se o operador confundir a imagem gerada pela lente com a realidade concreta e absoluta em si, cairá no erro de cristalização dogmática."
  },
  {
    id: "lente-prometheus",
    title: "2. Pedra de Prometheus",
    category: "Lentes Gravitacionais",
    summary: "Observação da permanência de uma estrutura através da transformação.",
    definition: "A Pedra de Prometheus é uma lente destinada a observar a permanência de uma estrutura através da transformação.\n\nSeu foco não está na identidade estática.\nSeu foco está na continuidade.\n\nA pergunta central da lente é:\n- 'O que permanece quando a forma muda?'\n\nA lente parte do princípio de que sistemas vivos, ideias, culturas, organizações, indivíduos, tecnologias e teorias estão constantemente em transformação.\nMudam:\n- Componentes;\n- Linguagem;\n- Aparência;\n- Ferramentas;\n- Contexto;\n- Comportamento.\n\nMesmo assim, em muitos casos, continuam sendo reconhecidos como o mesmo sistema.\nA Pedra de Prometheus observa exatamente esse processo.\n\nEla investiga:\n- O que muda;\n- O que permanece;\n- Quais transformações preservam identidade;\n- Quais transformações produzem ruptura;\n- Quais elementos funcionam como núcleo de continuidade.\n\nPor isso ela pode ser aplicada a:\n- Pessoas;\n- Grupos;\n- Culturas;\n- Teorias;\n- Empresas;\n- Projetos;\n- Narrativas;\n- Sistemas técnicos.\n\nA lente não pergunta:\n- 'O sistema mudou?' (porque toda estrutura muda).\n\nEla pergunta:\n- 'O que permite que ele continue sendo reconhecido através da mudança?'\n\nDentro da arquitetura N.O.V.A., esta lente possui forte relação com o regime de Reflexividade Mediada:\n- R(t)\n\nPois observa sistemas em movimento, adaptação e transformação contínua.\n\nSua função não é impedir mudança.\nSua função é tornar visível a relação entre transformação e continuidade.",
    objective: "Reconhecer e isolar o núcleo inercial de continuidade de um sistema ou conceito em meio a transformações contínuas.",
    functioning: "Mapeia as mutações de componentes, linguagem ou comportamento e isola o elemento invariante que garante o reconhecimento continuado do sistema sob a função R(t).",
    limitations: "Não impede transformações profundas ou rupturas factuais de chassi, apenas analisa a taxa de preservação de identidade."
  },
  {
    id: "lente-cmr",
    title: "3. CMR — Compatibilidade Métrica Ressonante",
    category: "Lentes Gravitacionais",
    summary: "Observação do comportamento estrutural de um sistema diante da diferença.",
    definition: "A CMR é uma lente destinada a observar o comportamento estrutural de um sistema diante da diferença.\n\nA pergunta central da lente é:\n- 'O que acontece quando este sistema encontra atrito?'\n\nCMR não mede concordância.\nNão mede proximidade.\nNão mede afinidade.\n\nEla mede a capacidade de continuar processando diferenças sem interromper o aprendizado.\n\nDois sistemas podem concordar em quase tudo e possuir baixa CMR. Uma pequena divergência pode produzir ruptura.\n\nDa mesma forma, dois sistemas podem discordar profundamente e possuir alta CMR. A diferença continua produzindo informação sem interromper o processamento.",
    objective: "Mensurar a estabilidade de acoplamento entre agentes e a resiliência comunicativa sob condições de variação.",
    functioning: "Rastreia os limites de tolerância a diferenças conceituais e operacionais, catalogando as reações do chassi relacional à alteridade sem interromper as linhas de processamento ativo.",
    limitations: "Exige autopercepção sincera e anulação completa de narrativas passionais ou filtros de auto-engano."
  },
  {
    id: "lente-atrito-delta",
    title: "4. O Papel do Atrito (Δ)",
    category: "Lentes Gravitacionais",
    summary: "As três categorias operacionais de atrito: Estrutural, Instrumental e Dissipativo.",
    definition: "Dentro desta lente:\n- Δ representa atrito.\n- Sempre que existe diferença, existe Δ.\n\nA questão não é eliminar o atrito. A questão é compreender sua natureza.\n\n1. **Δ Estrutural**:\nÉ o atrito que revela propriedades factuais do sistema observado. Quando investigado de forma lúcida e amoral, aumenta a resolução da análise (aumenta compreensão, mesmo quando é desconfortável).\nPode surgir por:\n- Diferenças reais de contexto;\n- Limites operacionais;\n- Hipóteses concorrentes;\n- Perspectivas distintas;\n- Informações novas;\n- Erros detectáveis.\n\n2. **Δ Instrumental**:\nÉ o atrito produzido pela própria lente utilizada para observar. Não nasce diretamente do fenômeno, nasce do instrumento.\nExemplos:\n- Teorias;\n- Modelos matemáticos;\n- Religiões;\n- Filosofias;\n- Simulações;\n- Jogos;\n- Narrativas;\n- Metáforas.\nNenhuma dessas estruturas é o fenômeno em si. Mas todas podem revelar partes dele. Seu valor não depende de serem absolutamente verdadeiras ou falsas, depende da capacidade de tornar algo observável.\n\n3. **Δ Dissipativo**:\nÉ o atrito cujo custo cresce mais rápido do que a informação produzida. O sistema continua se movendo, mas aprende pouco.\nPode surgir em:\n- Repetições improdutivas;\n- Ruído excessivo;\n- Debates circulares;\n- Complexidade desnecessária;\n- Simplificações excessivas.\nNão é uma categoria moral. É uma categoria operacional. Existe gasto, existe processamento, mas existe pouca reorganização estrutural.",
    objective: "Diferenciar atrito que gera ordem (Estrutural/Instrumental) daquele que simplesmente dissipa energia celular sem aprendizado (Dissipativo).",
    functioning: "Classifica-se o atrito detectado na malha de 12 Pontos nas três marchas de Δ para decidir se a ponte merece blindagem, calibração ou desintegração voluntária para o Fosso.",
    limitations: "Rotular atrito estrutural legítimo como dissipativo apenas para evitar o desconforto de confrontar incoerências atrofia a plasticidade adaptativa do operador."
  },
  {
    id: "lente-tres-corpos",
    title: "5. Lente dos Três Corpos",
    category: "Lentes Gravitacionais",
    summary: "Observação de sistemas com múltiplos centros simultâneos de atração estrutural e sua estabilidade relacional.",
    definition: "A Lente dos Três Corpos é uma lente destinada a observar sistemas que possuem múltiplos centros simultâneos de atração estrutural.\n\nSua pergunta central é:\n- 'Como diferentes forças legítimas coexistem sem destruir a estabilidade do sistema?'\n\nA lente parte da observação de que muitos sistemas não são governados por um único objetivo, variável ou centro organizador. Pelo contrário. Grande parte dos sistemas complexos opera sob múltiplos polos simultâneos. Cada polo possui:\n- Massa própria;\n- Capacidade de atração;\n- Custo operacional;\n- Trajetória;\n- Efeitos sobre os demais polos.\n\nA dificuldade surge quando esses polos deixam de ser observados como componentes de uma mesma estrutura e passam a competir pela definição total do sistema.\n\nA lente procura identificar:\n- Quais são os corpos relevantes;\n- Qual massa cada corpo possui;\n- Quais acoplamentos existem entre eles;\n- Quais tensões surgem da coexistência;\n- Quais condições permitem estabilidade.\n\nA questão central não é eliminar corpos. A questão é compreender a dinâmica produzida pela sua coexistência.\n\n### Massa e Estabilidade\nNem todos os corpos possuem a mesma influência. Alguns exercem maior atração sobre o sistema. Outros atuam como estabilizadores. Outros funcionam como perturbadores temporários. A lente observa:\n- Distribuição de massa;\n- Distribuição de influência;\n- Distribuição de acoplamentos.\n\nMudanças pequenas em um corpo podem produzir reorganizações amplas em toda a configuração. Por isso a estabilidade não depende apenas da existência dos corpos. Depende da relação entre eles.\n\n### O Papel da Coerência (C)\nA estabilidade não é determinada apenas pela massa. Ela depende da coerência existente entre os corpos. Corpos com objetivos incompatíveis tendem a produzir trajetórias instáveis. Corpos que compartilham coerência suficiente podem sustentar configurações persistentes mesmo sob tensão. A pergunta torna-se:\n- 'Existe coerência suficiente para que esses corpos coexistam?'\n\n### O Papel do Acoplamento (λ)\nA coerência, sozinha, não garante estabilidade. Corpos podem ser altamente compatíveis e ainda assim não permanecer conectados. Por isso a lente também observa λ. O acoplamento representa a capacidade de manter interação ao longo do tempo. A pergunta torna-se:\n- 'Existe acoplamento suficiente para sustentar essa configuração?'\n\nAssim, a estabilidade observada depende simultaneamente de: massa, coerência, acoplamento.\n\n### Três Corpos, N Corpos\nO nome da lente deriva do problema clássico dos três corpos. Entretanto seu uso não se limita a três elementos. Ela pode ser aplicada a qualquer sistema contendo múltiplos centros de atração relevantes. Por isso a lente pode observar:\n- Indivíduos;\n- Relacionamentos;\n- Equipes;\n- Empresas;\n- Instituições;\n- Ecossistemas;\n- Teorias;\n- Sistemas simbólicos.\n\nEm sistemas pequenos, a dinâmica pode ser observada como um problema de três corpos. Em sistemas maiores, a mesma lógica pode ser expandida para configurações de N corpos.\n\n### Aplicações\nA lente pode ser utilizada para observar:\n- Identidade × Responsabilidade × Desejo;\n- Operador × Arquitetura × Ecossistema;\n- Produto × Mercado × Visão;\n- Tradição × Inovação × Adaptação;\n- Indivíduo × Grupo × Ambiente.\n\nEm todos os casos, a pergunta permanece a mesma:\n- Como múltiplos centros legítimos de atração podem coexistir sem que um precise eliminar os demais?",
    objective: "Identificar os polos de atração concorrentes em um sistema complexo e analisar a estabilidade de sua coexistência baseando-se em massa, coerência (C) e acoplamento (λ).",
    functioning: "Mapeia os corpos/polos atuantes, suas influências de atração, o acoplamento temporal λ que os conecta e a coerência mútua C que viabiliza a estabilidade dinâmica do sistema sem colapso.",
    limitations: "Tentar forçar equilíbrio artificial estático em sistemas de múltiplos centros de atração dinâmicos (onde a estabilidade é orbitária/caótica) gera estresse térmico severo."
  },
  {
    id: "lente-relacao",
    title: "6. Relação entre as Lentes",
    category: "Lentes Gravitacionais",
    summary: "A união complementar entre as lentes Pedra de Prometheus, CMR e Lente dos Três Corpos para observação multidimensional.",
    definition: "A Pedra de Prometheus, a CMR e a Lente dos Três Corpos observam dimensões diferentes do mesmo universo.\n\nA Pedra de Prometheus observa equivalências.\nA CMR observa o processamento da diferença.\nA Lente dos Três Corpos observa a estabilidade entre múltiplos centros de atração.\n\nA Pedra pergunta:\n- 'Onde a mesma estrutura aparece?'\n\nA CMR pergunta:\n- 'O que acontece quando estruturas diferentes entram em contato?'\n\nA Lente dos Três Corpos pergunta:\n- 'O que permite que múltiplas estruturas coexistam dentro do mesmo sistema?'\n\nA Pedra de Prometheus possui afinidade direta com o regime R(t), observando transformação, adaptação e continuidade.\nA CMR possui afinidade direta com o operador Δ, observando atrito, diferença e capacidade de reorganização.\nA Lente dos Três Corpos observa estabilidade dinâmica, relacionando massa, coerência (C) e acoplamento (λ).\n\nJuntas, as três lentes ampliam a capacidade de observar tradução, diferença, estabilidade, coerência e reorganização estrutural no chassi operacional ao longo do tempo.",
    objective: "Integrar as análises de continuidade, diferença e coexistência de múltiplos polos em um diagnóstico holístico e dinâmico de sistemas complexos.",
    functioning: "O operador aplica a Pedra de Prometheus para acompanhar transformações de longo prazo, a CMR para medir tolerância à diferença no contato operacional direto, e a Lente dos Três Corpos para compreender as dinâmicas de órbita e atração entre os centros vitais do sistema.",
    limitations: "Ambas as lentes dependem da neutralidade amoral do observador; distorções sentimentais invalidam as coordenadas de campo."
  }
];
