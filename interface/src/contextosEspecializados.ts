export interface ContextoEspecializado {
  id: string;
  nome: string;
  descricao: string;
  focoOperacional: string;
  questoesChave: string[];
  instrumentosSugeridos: {
    radarDeltaFoco: string[]; // ex: ['projeto', 'tempo', 'energia']
    lenteRecomendada: { id: string; nome: string; motivo: string };
    marchasD8Recomendadas: { id: string; nome: string; motivo: string }[];
    pontosChaveMalha: { numero: number; nome: string; orientacao: string }[];
    nivelChassi: { nivel: "c1" | "c2" | "c3" | "c4"; nome: string; atencao: string };
    passosFormularioRelevantes: number[]; // 1=Radar, 2=Sala Circular, 3=Compressão, 4=Malha, 5=Fosso, 6=Travessia
    etapasSugeridas: string[];
  };
}

export const CONTEXTOS_ESPECIALIZADOS: ContextoEspecializado[] = [
  {
    id: "analise_projetos",
    nome: "1. Análise de Projetos",
    descricao: "Auditoria estrutural de escopo, viabilidade, prazos, riscos ocultos e dependências críticas em projetos.",
    focoOperacional: "Mapear o atrito operacional real (Δ) vs coerência de entrega (C) e verificar a viabilidade de sustentação.",
    questoesChave: [
      "Quais premissas do projeto são fixadores inerciais e quais são pontes de entrega?",
      "Onde está ocorrendo vazamento de esforço que não gera avanço mensurável?",
      "O cronograma possui amortecedores táticos contra imprevistos?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["projeto", "tempo", "dinheiro"],
      lenteRecomendada: {
        id: "l2_cmr",
        nome: "Lente 2: CMR (Compatibilidade Métrica Ressonante)",
        motivo: "Diferencia o atrito estrutural legítimo do atrito dissipativo que apenas consome recursos sem gerar tração."
      },
      marchasD8Recomendadas: [
        { id: "M3", nome: "M3 Régua (Motor 0.66)", motivo: "Para dimensionamento exato de entregas e eliminação de escopo redundante." },
        { id: "M4", nome: "M4 Estrutura (Motor 0.75)", motivo: "Para alinhamento de cronogramas e integração com múltiplos stakeholders." }
      ],
      pontosChaveMalha: [
        { numero: 2, nome: "Massa M / Inércia", orientacao: "Avaliar o peso dos compromissos contratuais e prazos assumidos." },
        { numero: 9, nome: "⇄ Acoplamento", orientacao: "Verificar a integração real entre as equipes e sistemas dependentes." },
        { numero: 10, nome: "Δ Variação", orientacao: "Dimensionar a tolerância a desvios de rota e mudanças de escopo." }
      ],
      nivelChassi: {
        nivel: "c2",
        nome: "c² Habilidade Simbólica",
        atencao: "Monitore a dispersão de tempo em reuniões sem pauta ou alinhamentos cíclicos sem decisão."
      },
      passosFormularioRelevantes: [1, 2, 4, 5],
      etapasSugeridas: [
        "1. Calibre o atrito em 'Projeto' e 'Tempo' no Radar de Δ.",
        "2. Valide na Sala Circular se o desvio identificado justifica renegociação formal.",
        "3. Mapeie na Malha os nós 2 (Massa M) e 9 (Acoplamento).",
        "4. Drene no Fosso as tarefas secundárias sem impacto direto nas entregas."
      ]
    }
  },
  {
    id: "estrategia_empresarial",
    nome: "2. Estratégia Empresarial",
    descricao: "Posicionamento competitivo, alocação de capital, governança, soberania de mercado e modelagem de riscos.",
    focoOperacional: "Preservar a soberania e capacidade de manobra (λ') enquanto se gerenciam múltiplos centros de atração e pressões externas.",
    questoesChave: [
      "Quais linhas de receita são âncoras estáveis (Fixadores) e quais são apostas de transmutação (Pontes)?",
      "Como o negócio coexiste com concorrentes e parceiros sem colapso de margem?",
      "Qual é o custo biológico/financeiro de sustentar o modelo operacional atual?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["dinheiro", "projeto", "relacionamentos"],
      lenteRecomendada: {
        id: "l3_tres_corpos",
        nome: "Lente 3: Três Corpos (Gravitação de Múltiplos Centros)",
        motivo: "Equilibra as forças entre Clientes, Sócios/Investidores e Operação Interna sem ruptura do núcleo."
      },
      marchasD8Recomendadas: [
        { id: "M1", nome: "M1 Blindagem (Motor 0.49)", motivo: "Para proteção de caixa e preservação de reservas estratégicas." },
        { id: "M7", nome: "M7 Compressão (Motor 2.57)", motivo: "Para sintetizar diretrizes corporativas em axiomas claros de execução." }
      ],
      pontosChaveMalha: [
        { numero: 5, nome: "E² Fechamento", orientacao: "Garantir a preservação da margem de segurança financeira e solvência." },
        { numero: 8, nome: "P Projeção", orientacao: "Planejar a expansão futura com base em capacidade instalada real." },
        { numero: 12, nome: "λ' Escolha Soberana", orientacao: "Definir a tese estratégica sem subserviência a pressões de curto prazo." }
      ],
      nivelChassi: {
        nivel: "c4",
        nome: "c⁴ Habilidade Estrutural",
        atencao: "Alta responsabilidade sistêmica. Ative amortecedores de governança para evitar sobrecarga decisória na liderança."
      },
      passosFormularioRelevantes: [1, 3, 4, 6],
      etapasSugeridas: [
        "1. Avalie no Radar de Δ as tensões financeiras e de relacionamentos societários.",
        "2. Sintetize na Câmara de Compressão o axioma que guiará a tese do próximo trimestre.",
        "3. Audite o ponto 12 (Escolha Soberana) da Malha para firmar as fronteiras de atuação.",
        "4. Rode o Simulador de Chassi para assegurar amortecedores de descanso e regras claras."
      ]
    }
  },
  {
    id: "desenvolvimento_produtos",
    nome: "3. Desenvolvimento de Produtos",
    descricao: "Concepção, arquitetura de funcionalidades, validação de valor, redução de dívida técnica e UX.",
    focoOperacional: "Identificar o núcleo invariante do produto (o que resolve a dor) e eliminar o atrito de fricção que polui a experiência.",
    questoesChave: [
      "Qual é o núcleo funcional invariante do produto que permanece se todas as perfumarias forem removidas?",
      "Onde os usuários encontram atrito dissipativo na jornada de uso?",
      "Quais features são massa morta que devem ser drenadas para o Fosso Operativo?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["projeto", "energia", "tempo"],
      lenteRecomendada: {
        id: "l1_prometheus",
        nome: "Lente 1: Pedra de Prometheus (Identidade e Invariância)",
        motivo: "Isola a essência do valor entregue pelo produto através das sucessivas versões e refatorações."
      },
      marchasD8Recomendadas: [
        { id: "M3", nome: "M3 Régua (Motor 0.66)", motivo: "Para especificação de requisitos e testes de usabilidade rigorosos." },
        { id: "M6", nome: "M6 Fluxo (Motor 2.42)", motivo: "Para lançamento e iteração de novas capacidades de alto impacto." }
      ],
      pontosChaveMalha: [
        { numero: 1, nome: "R Prévio / Memória", orientacao: "Analisar o feedback histórico e os dados de retenção dos usuários." },
        { numero: 4, nome: "R² Aprendizado", orientacao: "Incorporar os insights de testes anteriores na nova arquitetura." },
        { numero: 8, nome: "P Projeção", orientacao: "Desenhar a nova interface e os fluxos com clareza e previsibilidade." }
      ],
      nivelChassi: {
        nivel: "c2",
        nome: "c² Habilidade Simbólica",
        atencao: "Evite a armadilha de adicionar funcionalidades que aumentem o custo de manutenção sem receita proporcional."
      },
      passosFormularioRelevantes: [1, 3, 4, 5],
      etapasSugeridas: [
        "1. Drene no Fosso as ideias e features que não pertencem ao MVP ou núcleo atual.",
        "2. Utilize a Câmara de Compressão para derivar a 'Regra Prática' da interface.",
        "3. Mapeie na Malha os nós de Projeção (8) e Aprendizado (4).",
        "4. Calibre a Sincronia de Fase (SDF) para alinhar design, engenharia e negócio."
      ]
    }
  },
  {
    id: "gestao_projetos_complexos",
    nome: "4. Gestão de Projetos Complexos",
    descricao: "Coordenação multiparalela, gestão de stakeholders, modulação de atrito de comunicação e sustentação de prazos.",
    focoOperacional: "Garantir sincronia de fase entre múltiplos fluxos de trabalho sem que a complexidade cause colapso por atrito.",
    questoesChave: [
      "Como calibrar a velocidade entre frentes de trabalho com ritmos diferentes?",
      "Quais pontos de bloqueio estão gerando estagnação na cadeia de dependências?",
      "O sistema possui redundâncias e canais de comunicação eficientes?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["tempo", "relacionamentos", "projeto"],
      lenteRecomendada: {
        id: "l3_tres_corpos",
        nome: "Lente 3: Três Corpos (Gravitação e Equilíbrio)",
        motivo: "Permite monitorar a atração de múltiplos polos de interesse (clientes, fornecedores, diretoria) sem desestabilizar o núcleo."
      },
      marchasD8Recomendadas: [
        { id: "M2", nome: "M2 Sustentação (Motor 0.56)", motivo: "Para sustentar cadência previsível e entregas iterativas sem sobressaltos." },
        { id: "M4", nome: "M4 Estrutura (Motor 0.75)", motivo: "Para governança de ritos de entrega e alinhamento de bloqueios." }
      ],
      pontosChaveMalha: [
        { numero: 6, nome: "∇ Estabilizado", orientacao: "Manter processos documentados e cerimônias ágeis como amortecedores." },
        { numero: 9, nome: "⇄ Acoplamento", orientacao: "Auditar a sincronia de transferências de responsabilidade (hand-offs)." },
        { numero: 10, nome: "Δ Variação", orientacao: "Calcular a folga crítica diante de atrasos em nós dependentes." }
      ],
      nivelChassi: {
        nivel: "c3",
        nome: "c³ Habilidade Reflexiva",
        atencao: "Fique atento ao estresse de coordenação. Recomenda-se adicionar amortecedores de tolerância a erro e cobertura de equipe."
      },
      passosFormularioRelevantes: [1, 2, 4, 6],
      etapasSugeridas: [
        "1. Realize o diagnóstico no Radar de Δ com foco em 'Relacionamentos' e 'Tempo'.",
        "2. Utilize a Sala Circular para testar a taxa de coerência (TCF) do plano integrado.",
        "3. Verifique na Malha o nó 6 (∇ Estabilizado) para firmar os acordos de trabalho.",
        "4. No Sincronizador de Fase (SDF), verifique se a latência entre fases está sob controle."
      ]
    }
  },
  {
    id: "processos_criativos",
    nome: "5. Processos Criativos",
    descricao: "Desenvolvimento de obras autorais, escrita, concepção conceitual, superação de bloqueios e síntese artística.",
    focoOperacional: "Alternar de forma fluida entre o vácuo de espontaneidade criativa e a condensação estruturada em formato final.",
    questoesChave: [
      "O bloqueio criativo é falta de material bruto ou excesso de autocrítica prematura?",
      "Qual é a invariante conceitual que dá alma e identidade à obra?",
      "Como transmutar ideias dispersas em um axioma estético consistente?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["energia", "saude", "tempo"],
      lenteRecomendada: {
        id: "l1_prometheus",
        nome: "Lente 1: Pedra de Prometheus (Identidade e Permanência)",
        motivo: "Identifica a verdade interior que dá sustentação à obra, independentemente da mídia ou suporte escolhido."
      },
      marchasD8Recomendadas: [
        { id: "M6", nome: "M6 Fluxo (Motor 2.42)", motivo: "Para geração livre de ideias, experimentos e associações conceituais." },
        { id: "M8", nome: "M8 Vácuo (Motor 3.45)", motivo: "Para descompressão mental, integração sistêmica ampla e conexão intuitiva sem ruído externo." }
      ],
      pontosChaveMalha: [
        { numero: 7, nome: "λ Inicial / Vontade", orientacao: "Expressar a intenção visceral original sem censura lógica imediata." },
        { numero: 11, nome: "² Elevação / Aprendizado", orientacao: "Refinar a técnica e transmutar o rascunho em peça polida." },
        { numero: 12, nome: "λ' Escolha Soberana", orientacao: "Assumir a assinatura autoral e encerrar a obra sem eterno retrabalho." }
      ],
      nivelChassi: {
        nivel: "c3",
        nome: "c³ Habilidade Reflexiva",
        atencao: "Evite esgotamento por auto-exigência excessiva. Preserve margem de espontaneidade acima de 6.0 no simulador de chassi."
      },
      passosFormularioRelevantes: [1, 3, 4, 5],
      etapasSugeridas: [
        "1. Despeje ruídos mentais e expectativas alheias no Fosso de Drenagem.",
        "2. Sintetize na Câmara de Compressão a frase-mestra da obra.",
        "3. Conecte os nós 7 (Vontade) e 11 (Elevação) na Malha dos 12 Pontos.",
        "4. Utilize a marcha M8 (Vácuo) para consolidar o estado de presença."
      ]
    }
  },
  {
    id: "analise_decisoes",
    nome: "6. Análise de Decisões",
    descricao: "Dilemas de escolha, encruzilhadas profissionais, resolução de conflitos, arbitragem de riscos e trade-offs.",
    focoOperacional: "Separar os custos de curto prazo do ganho de coerência de longo prazo, eliminando o atrito da indecisão crônica.",
    questoesChave: [
      "Quais opções preservam a soberania e a agência do operador a longo prazo?",
      "Qual opção possui o menor custo biológico/energético (c¹) sustentável?",
      "O que se perde de irrecuperável ao escolher cada um dos caminhos?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["energia", "tempo", "relacionamentos", "dinheiro"],
      lenteRecomendada: {
        id: "l2_cmr",
        nome: "Lente 2: CMR (Compatibilidade Métrica Ressonante)",
        motivo: "Examina se o atrito previsto em cada opção é estruturante (ajuda a crescer) ou meramente destrutivo."
      },
      marchasD8Recomendadas: [
        { id: "M3", nome: "M3 Régua (Motor 0.66)", motivo: "Para análise objetiva e criteriosa dos prós, custos e critérios de decisão." },
        { id: "M5", nome: "M5 Intervenção (Motor 1.81)", motivo: "Para tomar a atitude necessária de transição sem hesitação paralisante." }
      ],
      pontosChaveMalha: [
        { numero: 3, nome: "R Interação / Campo", orientacao: "Avaliar as expectativas e reações das pessoas impactadas pela decisão." },
        { numero: 5, nome: "E² Fechamento", orientacao: "Verificar o fechamento de ciclo e a proteção das reservas de segurança." },
        { numero: 12, nome: "λ' Escolha Soberana", orientacao: "Exercer a deliberação voluntária final assumindo a responsabilidade do rumo." }
      ],
      nivelChassi: {
        nivel: "c2",
        nome: "c² Habilidade Simbólica",
        atencao: "Desative travas de 'urgência moral' que forçam decisões precipitadas sem ancoragem de dados."
      },
      passosFormularioRelevantes: [1, 2, 3, 4],
      etapasSugeridas: [
        "1. Avalie na Sala Circular a 'Lucidez de Processamento' (vale gastar energia nisso agora?).",
        "2. Identifique na Malha o nó de Escolha Soberana (12) em relação aos Compromissos (2).",
        "3. Compacte na Câmara de Compressão a 'Medida Crítica Imediata'.",
        "4. Execute a marcha M5 para selar a transição com clareza."
      ]
    }
  },
  {
    id: "pesquisa_investigacao",
    nome: "7. Pesquisa e Investigação",
    descricao: "Estudos acadêmicos, levantamento científico, formulação de hipóteses, busca de evidências e checagem de premissas.",
    focoOperacional: "Testar hipóteses contra evidências empíricas, mantendo rigor metodológico sem paralisia por saturação informacional.",
    questoesChave: [
      "Quais fontes são ruído residual e quais são fundamentos verificáveis?",
      "A hipótese resiste quando submetida a atrito e contra-exemplos?",
      "Quais perguntas não investigadas representam o verdadeiro gargalo epistemológico?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["tempo", "energia", "projeto"],
      lenteRecomendada: {
        id: "l1_prometheus",
        nome: "Lente 1: Pedra de Prometheus (Identidade e Princípios)",
        motivo: "Verifica se os axiomas e dados permanecem válidos sob diferentes métodos e transformações."
      },
      marchasD8Recomendadas: [
        { id: "M3", nome: "M3 Régua (Motor 0.66)", motivo: "Para coleta de dados rigorosa, revisão de literatura e deduções lógicas." },
        { id: "M7", nome: "M7 Compressão (Motor 2.57)", motivo: "Para síntese de conclusões em teoremas, artigos ou relatórios de pesquisa." }
      ],
      pontosChaveMalha: [
        { numero: 1, nome: "R Prévio / Memória", orientacao: "Revisar o estado da arte e teorias consolidadas no campo de estudo." },
        { numero: 4, nome: "R² Aprendizado", orientacao: "Integrar dados novos e anomalias encontradas durante a observação." },
        { numero: 10, nome: "Δ Variação", orientacao: "Documentar as margens de incerteza e limitações metodológicas." }
      ],
      nivelChassi: {
        nivel: "c3",
        nome: "c³ Habilidade Reflexiva",
        atencao: "Evite acúmulo de PDFs e anotações sem sistematização periódica. Monitore o atrito de saturação informacional."
      },
      passosFormularioRelevantes: [1, 3, 4, 5],
      etapasSugeridas: [
        "1. Drene no Fosso leituras periféricas e papers que não respondem à questão central.",
        "2. Utilize a Enciclopédia N.O.V.A. e o endpoint /api/tools/search-wiki para ancorar termos.",
        "3. Mapeie na Malha o nó de Aprendizado R² (4) e Variação Δ (10).",
        "4. Sintetize os achados no Sincronizador de Fase (SDF)."
      ]
    }
  },
  {
    id: "planejamento_mudancas",
    nome: "8. Planejamento de Mudanças",
    descricao: "Transições de vida/carreira, reestruturação organizacional, novos hábitos, desmame de rotinas obsoletas.",
    focoOperacional: "Conduzir a transição de fase sem choque térmico no chassi biológico e sem estilhaço dos acordos vigentes.",
    questoesChave: [
      "Como manter a estabilidade basal enquanto a nova estrutura está sendo construída?",
      "Quais resistências e atritos de transição são normais e esperados?",
      "O sistema possui amortecedores suficientes para absorver a curva de aprendizado?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["saude", "energia", "tempo", "relacionamentos"],
      lenteRecomendada: {
        id: "l2_cmr",
        nome: "Lente 2: CMR (Compatibilidade Métrica Ressonante)",
        motivo: "Avalia a capacidade de adaptação do operador diante da turbulência temporária da mudança."
      },
      marchasD8Recomendadas: [
        { id: "M1", nome: "M1 Blindagem (Motor 0.49)", motivo: "Para resguardar a saúde física e mental durante o pico de transição." },
        { id: "M5", nome: "M5 Intervenção (Motor 1.81)", motivo: "Para realizar o movimento de transição no momento oportuno." }
      ],
      pontosChaveMalha: [
        { numero: 6, nome: "∇ Estabilizado", orientacao: "Preservar rotinas âncoras que garantam previsibilidade básica." },
        { numero: 7, nome: "λ Inicial / Vontade", orientacao: "Relembrar a motivação soberana que disparou a decisão da mudança." },
        { numero: 10, nome: "Δ Variação", orientacao: "Aceitar a oscilação inicial sem concluir prematuramente por fracasso." }
      ],
      nivelChassi: {
        nivel: "c1",
        nome: "c¹ Habilidade Operacional",
        atencao: "Crucial! Instale amortecedores de descanso, limites claros e tolerância a erro para evitar burnout."
      },
      passosFormularioRelevantes: [1, 2, 4, 6],
      etapasSugeridas: [
        "1. Calibre o Radar de Δ com atenção especial aos vetores 'Saúde' e 'Energia'.",
        "2. Rode o Simulador de Chassi para checar o déficit de amortecedores táticos.",
        "3. Mapeie na Malha o nó 6 (Rotinas Âncoras) e o nó 10 (Variação Aceitável).",
        "4. Ative a marcha M1 ou M2 até que a nova fase atinja estabilidade."
      ]
    }
  },
  {
    id: "educacao_formacao",
    nome: "9. Educação e Formação",
    descricao: "Design instrucional, mentoria, transmissão de conhecimento, desenvolvimento de competências e retenção.",
    focoOperacional: "Ajustar o nível de desafio e carga cognitiva à capacidade do aprendiz, maximizando a taxa de coerência estrutural.",
    questoesChave: [
      "A complexidade do conteúdo está calibrada com o nível atual do aluno?",
      "Onde ocorrem os principais nós de ruído ou incompreensão conceitual?",
      "Quais exercícios práticos atuam como pontes reais de fixação de conhecimento?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["tempo", "energia", "projeto"],
      lenteRecomendada: {
        id: "l2_cmr",
        nome: "Lente 2: CMR (Compatibilidade Métrica Ressonante)",
        motivo: "Verifica se o atrito do aprendizado é construtivo (zona de desenvolvimento proximal) ou paralisante."
      },
      marchasD8Recomendadas: [
        { id: "M2", nome: "M2 Sustentação (Motor 0.56)", motivo: "Para ritmo pedagógico contínuo e sustentável aula após aula." },
        { id: "M7", nome: "M7 Compressão (Motor 2.57)", motivo: "Para criar mapas mentais, resumos axiológicos e playbooks de estudo." }
      ],
      pontosChaveMalha: [
        { numero: 1, nome: "R Prévio / Memória", orientacao: "Diagnosticar a bagagem e os pré-requisitos dos estudantes." },
        { numero: 4, nome: "R² Aprendizado", orientacao: "Criar ciclos de feedback ativo e resolução prática de problemas." },
        { numero: 11, nome: "² Elevação", orientacao: "Elevar o grau de autonomia do aprendiz para aplicar o saber de forma independente." }
      ],
      nivelChassi: {
        nivel: "c2",
        nome: "c² Habilidade Simbólica",
        atencao: "Evite sobrecarga por excesso de jargões técnicos. Decomponha conceitos complexos em analogias intuitivas."
      },
      passosFormularioRelevantes: [1, 3, 4, 5],
      etapasSugeridas: [
        "1. Drene no Fosso explicações prolixas e detalhes irrelevantes para o objetivo de aprendizagem.",
        "2. Sintetize na Câmara de Compressão o axioma central da aula.",
        "3. Estruture na Malha a ponte do R Prévio (1) até a Elevação (11).",
        "4. Consulte a Enciclopédia N.O.V.A. para enriquecer a base de definições."
      ]
    }
  },
  {
    id: "arquitetura_sistemas",
    nome: "10. Arquitetura de Sistemas",
    descricao: "Design de software, infraestrutura de microsserviços, desacoplamento, tolerância a falhas e contratos de API.",
    focoOperacional: "Minimizar o acoplamento desnecessário entre módulos e garantir resiliência e integridade dos fluxos de dados.",
    questoesChave: [
      "Quais componentes possuem acoplamento excessivo gerando atrito em cascata?",
      "Os contratos e limites entre serviços estão delimitados com clareza?",
      "O sistema possui mecanismos de isolamento (circuit breakers / amortecedores) contra falhas parciais?"
    ],
    instrumentosSugeridos: {
      radarDeltaFoco: ["projeto", "tempo", "energia"],
      lenteRecomendada: {
        id: "l3_tres_corpos",
        nome: "Lente 3: Três Corpos (Interação de Módulos)",
        motivo: "Analisa o equilíbrio entre serviços concorrentes, bancos de dados e interfaces externas sem colapso de latência."
      },
      marchasD8Recomendadas: [
        { id: "M3", nome: "M3 Régua (Motor 0.66)", motivo: "Para modelagem de esquemas, tipagem estrita e cobertura de testes de integração." },
        { id: "M8", nome: "M8 Vácuo (Motor 3.45)", motivo: "Para integração sistêmica ampla e fluxos assíncronos de mínimo atrito interno." }
      ],
      pontosChaveMalha: [
        { numero: 6, nome: "∇ Estabilizado", orientacao: "Garantir logs, monitoramento e pipelines de CI/CD confiáveis." },
        { numero: 9, nome: "⇄ Acoplamento", orientacao: "Refatorar interfaces para comunicação desacoplada via contratos bem definidos." },
        { numero: 10, nome: "Δ Variação", orientacao: "Modelar tratamento de erros e fallbacks graciosos para dependências externas." }
      ],
      nivelChassi: {
        nivel: "c4",
        nome: "c⁴ Habilidade Estrutural",
        atencao: "Exige governança rigorosa. Adicione amortecedores de regras claras e redundância de nós críticos."
      },
      passosFormularioRelevantes: [1, 2, 4, 6],
      etapasSugeridas: [
        "1. Avalie no Radar de Δ as dores de manutenção e dívida técnica no vetor 'Projeto'.",
        "2. Verifique na Malha o nó 9 (Acoplamento ⇄) para identificar dependências circulares.",
        "3. Utilize a Câmara de Compressão para derivar a regra de arquitetura do sistema.",
        "4. Rode a auditoria do Sincronizador de Fase (SDF) para verificar a coerência entre módulos."
      ]
    }
  }
];
