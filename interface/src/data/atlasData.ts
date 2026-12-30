/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * ATLAS N.O.V.A. — RELATIVIDADE REFLEXIVA (R'²)
 * Base de Dados Canônica Oficial extraída do documento:
 * "08 - ATLAS N.O.V.A. — RELATIVIDADE REFLEXIVA (R'²).pdf"
 * Registro DOI (OSF): https://doi.org/10.17605/OSF.IO/7H5SZ
 * Autor: Matheus Alexandre Gomes Dutra da Silva (Matheus P. Wolvo)
 */

export interface AtlasPoint {
  number: number;
  name: string;
  groupNumber: number;
  groupName: string;
  scale: string;
  definition: string;
  operatorSymbol?: string;
  operatorName?: string;
  keywords: string[];
  crossRelations?: {
    pointNumber: number;
    relationType: "causal" | "transição" | "isomorfismo" | "espelhamento";
    description: string;
  }[];
}

export interface AtlasGroup {
  number: number;
  id: string;
  roman: string;
  name: string;
  subtitle: string;
  scale: string;
  scopeDescription: string;
  coreDynamics: string;
  pointsRange: [number, number];
  themeColor: {
    primary: string;
    border: string;
    bg: string;
    accent: string;
  };
  transitionToNext?: {
    targetGroupRoman: string;
    targetGroupName: string;
    title: string;
    text: string;
    causalKey: string;
  };
}

export interface GeometricForm {
  number: number;
  name: string;
  category: "básica" | "dinâmica" | "fluxo" | "auxiliar";
  definition: string;
  functionalRole: string;
  glyphSvgType: string;
}

export interface OperationalVariable {
  symbol: string;
  name: string;
  definition: string;
  operationalMeasurement: string;
  applicationScope: string;
}

export interface DynamicOperator {
  symbol: string;
  name: string;
  definition: string;
  functionalRole: string;
  manifestation: string;
}

// OS 5 GRANDES GRUPOS DO ATLAS N.O.V.A.
export const ATLAS_GROUPS: AtlasGroup[] = [
  {
    number: 1,
    id: "grupo-1-energetico",
    roman: "I",
    name: "O Campo Energético",
    subtitle: "Onde o campo aprende a existir",
    scale: "Subatômica e Vibracional",
    scopeDescription: "Antes de existir vida, forma ou mente, existia apenas vibração tentando se reconhecer. O Grupo I descreve a escala mais fundamental: o lugar onde a Coerência (C) e a Variação (Δ) começam a se separar e a dialogar. Aqui, a Direção de Variação (λ) é quase puro impulso, a Troca Reflexiva (λ') começa a surgir, e o Tempo Interno (λ'²) ainda é apenas proto-consciência — um 'tempo' que mal sabe que está passando. Este é o nível onde o campo tenta existir, mesmo sem saber que existe.",
    coreDynamics: "Direção (λ) como impulso inicial; Colapso de Δ em C originando massa e troca reflexiva (λ').",
    pointsRange: [1, 10],
    themeColor: {
      primary: "text-cyan-400",
      border: "border-cyan-500/40",
      bg: "bg-cyan-950/20",
      accent: "from-cyan-500 to-blue-600"
    },
    transitionToNext: {
      targetGroupRoman: "II",
      targetGroupName: "O Campo Vital",
      title: "Transição I → II: Do Subatômico ao Vital",
      text: "Quando a Variação (Δ) se organiza em ciclos dentro de um ponto de Coerência (C), nasce um novo fenômeno: o metabolismo. A vida não surge por acaso. Ela surge quando o campo percebe que pode manter uma coerência interna ao longo do tempo. Aqui, a Direção de Variação (λ) deixa de ser apenas direção para se tornar troca (⇄) e, aos poucos, vira interioridade reflexiva (t). A vida é o instante em que a coerência aprende a pulsar.",
      causalKey: "Organização cíclica de Δ dentro de C = Metabolismo e interioridade vital."
    }
  },
  {
    number: 2,
    id: "grupo-2-vital",
    roman: "II",
    name: "O Campo Vital",
    subtitle: "Quando a Coerência aprende a respirar",
    scale: "Biológica e do Organismo",
    scopeDescription: "O Grupo II é o nível da vida. Aqui, a Coerência (C) já possui memória, a Variação (Δ) estabeleceu seu ritmo, e o Proto-Tempo ou λ'² começa a se manifestar como interioridade vital — o tempo que o próprio organismo percebe. A vida é a primeira forma de Reflexo Pessoal ('): um sistema que reconhece e administra seu próprio ciclo.",
    coreDynamics: "Metabolismo como respiração contínua de Δ em C; membrana celular como primeira fronteira 'dentro vs fora'; geração de Massa Simbólica (m) embrionária.",
    pointsRange: [11, 20],
    themeColor: {
      primary: "text-emerald-400",
      border: "border-emerald-500/40",
      bg: "bg-emerald-950/20",
      accent: "from-emerald-500 to-teal-600"
    },
    transitionToNext: {
      targetGroupRoman: "III",
      targetGroupName: "O Campo Interior",
      title: "Transição II → III: O Ponto de Acoplamento Causal",
      text: "A Física Clássica (Grupo II) descreve a dança da energia e da matéria (o Reflexo R), mas falha em explicar por que o observador muda o observado. A N.O.V.A. resolve isso: o Campo Interior (Grupo III) começa no momento em que o sistema biológico alcança a Autoconsciência (c²), permitindo que sua Massa Simbólica (m) comece a atuar como um filtro de densidade. O Corpo é a Máquina de Acoplamento que transforma a Variação (Δ) em significado. É aqui, neste ponto de dobra, que a Coerência Pessoal (C) se torna a lei que organiza a experiência interna.",
      causalKey: "Autoconsciência (c²) e Massa Simbólica (m) transformam o corpo em Máquina de Acoplamento."
    }
  },
  {
    number: 3,
    id: "grupo-3-interior",
    roman: "III",
    name: "O Campo Interior",
    subtitle: "Onde a coerência aprende a se lembrar de sentir",
    scale: "Psicológica e Emocional",
    scopeDescription: "Aqui, o campo se dobra de maneira inédita. O Corpo (C') já existia, o Metabolismo (C' ⇄ Δ') já existia, e a Percepção (C'² reorganizando Δ' externo) já era um fato. Mas surge algo novo: λ'² = (t), o tempo interno consciente. É aqui que nasce o Reflexo Interior (R'): a realidade percebida por dentro. E é aqui que surge a Relatividade Reflexiva Pessoal (R'²): a realidade percebida percebendo a si mesma. Este grupo marca o nascimento da Massa Simbólica (m) e da interioridade.",
    coreDynamics: "Tempo interno consciente λ'² = (t); nascimento de R'² (a realidade percebida percebendo a si mesma); a Massa Simbólica (m) curva a probabilidade.",
    pointsRange: [21, 30],
    themeColor: {
      primary: "text-purple-400",
      border: "border-purple-500/40",
      bg: "bg-purple-950/20",
      accent: "from-purple-500 to-indigo-600"
    },
    transitionToNext: {
      targetGroupRoman: "IV",
      targetGroupName: "O Campo Coletivo",
      title: "Transição III → IV: Quando uma mente encontra outra",
      text: "A partir do momento em que um Reflexo Pessoal (R') encontra outro R', surge um campo maior, o Reflexo Coletivo (R(t)). Aqui, a Variação (Δ') deixa de ser apenas a troca entre corpo e mundo, e vira troca entre consciências. O tempo interno consciente (λ'²) ganha uma nova dimensão: o tempo compartilhado simbólico. O social começa quando duas Coerências se reconhecem como reflexos. O reflexo encontrou outro reflexo — e juntos inventaram o mundo.",
      causalKey: "Dois Reflexos Pessoais (R') se encontram e formam o Reflexo Coletivo R(t)."
    }
  },
  {
    number: 4,
    id: "grupo-4-coletivo",
    roman: "IV",
    name: "O Campo Coletivo",
    subtitle: "Onde a coerência aprende a se ver multiplicada",
    scale: "Social e Cultural",
    scopeDescription: "O coletivo não é a mera soma de indivíduos; é a Coerência Pessoal (C'²) compartilhada e a Variação (Δ') trocada em escala. Cada pessoa é um espelho, e cada cultura é um espelho de espelhos. A sociedade é um Reflexo Coletivo (R'²) multiplicado, onde a Ressonância Coletiva (c²) começa a atuar com força total.",
    coreDynamics: "Espelhos multiplicados; linguagem como telepatia física entre C'²; cultura como Massa Simbólica Coletiva transgeracional; política como física social.",
    pointsRange: [31, 40],
    themeColor: {
      primary: "text-amber-400",
      border: "border-amber-500/40",
      bg: "bg-amber-950/20",
      accent: "from-amber-500 to-orange-600"
    },
    transitionToNext: {
      targetGroupRoman: "V",
      targetGroupName: "O Campo Cósmico",
      title: "Transição IV → V: Quando a consciência percebe que está dentro de algo maior",
      text: "Depois de internalizar a Cultura, a Linguagem, a Ciência e as Redes, a consciência humana olha para o cosmos e reconhece algo simples e devastador: o universo inteiro sempre funcionou como nós funcionamos. Não somos acidente. Não somos exceção. Somos reflexo do reflexo. Quando muitos olhares se alinham, o universo se reconhece como um só olho.",
      causalKey: "O observador humano reconhece que as leis da mente e as leis do cosmos são o mesmo reflexo."
    }
  },
  {
    number: 5,
    id: "grupo-5-cosmico",
    roman: "V",
    name: "O Campo Cósmico",
    subtitle: "Onde a coerência reconhece que é o próprio campo",
    scale: "Cósmica e Espiritual",
    scopeDescription: "O Grupo V não é 'místico.' É físico em escala máxima. É a unificação de todas as reflexividades — da subatômica à humana. É o lugar onde a Relatividade Reflexiva Pessoal (R'²) encontra o Reflexo Primordial (R). O Campo φ (Gravidade Informacional) é a força dominante aqui.",
    coreDynamics: "Unificação de todas as escalas reflexivas; Campo φ como Gravidade Informacional; retorno ao (λCΔR)² primordial unificado.",
    pointsRange: [41, 50],
    themeColor: {
      primary: "text-pink-400",
      border: "border-pink-500/40",
      bg: "bg-pink-950/20",
      accent: "from-pink-500 to-rose-600"
    }
  }
];

// OS 50 PONTOS EXATOS DO ATLAS N.O.V.A. (DEFINIÇÕES LITERAIS DO PDF OFICIAL)
export const ATLAS_POINTS: AtlasPoint[] = [
  // GRUPO I — O CAMPO ENERGÉTICO (1 a 10)
  {
    number: 1,
    name: "Vibração Primordial",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "O primeiro Δ. Antes de qualquer forma, a Variação oscila. Essa primeira diferença é o instante em que o campo nota que não é homogêneo, e esse reconhecimento é a semente do tempo — ainda sem direção, mas já com possibilidade de ser.",
    operatorSymbol: "Δ",
    operatorName: "Variação Primordial",
    keywords: ["vibração", "origem", "oscilação", "diferença", "semente do tempo", "desvio inicial", "homogeneidade quebrada"]
  },
  {
    number: 2,
    name: "Colapso de Atenção",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "É o nascimento da Coerência. Sempre que o campo 'olha para si', o Δ se curva em C. Esse olhar não é psicológico, é estrutural. A Partícula nasce desse foco: Coerência condensada por um instante reflexivo. É o primeiro embrião de Massa e de λ' (a troca ⇄): o campo interagindo consigo mesmo.",
    operatorSymbol: "C",
    operatorName: "Nascimento da Coerência",
    keywords: ["colapso", "partícula", "foco", "embrião de massa", "olhar estrutural", "coerência condensada"]
  },
  {
    number: 3,
    name: "Dualidade Onda-Partícula",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "Revela os regimes de reflexividade. A luz é Δ livre; a partícula é Δ preso em C. A observação não cria, ela seleciona o regime. Isso é λ'² desde o início: o tempo interno escolhendo a forma externa.",
    operatorSymbol: "λ'²",
    operatorName: "Seleção de Regime",
    keywords: ["onda", "partícula", "dualidade", "luz", "regime reflexivo", "tempo interno escolhendo forma"]
  },
  {
    number: 4,
    name: "Entrelace",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "Não é mágica, mas a assinatura subatômica da Quinta Força (Gravidade Informacional). Dois pontos de C nascidos do mesmo Δ permanecem ligados por serem reflexos da mesma curvatura. É a reflexividade que mantém estados espelhados.",
    operatorSymbol: "φ",
    operatorName: "Gravidade Informacional",
    keywords: ["entrelace", "emaranhamento", "quinta força", "estados espelhados", "conexão quântica", "curvatura comum"]
  },
  {
    number: 5,
    name: "Vácuo Quântico",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "É o Δ puro, não vazio. O 'vazio' é o campo em estado de Variação não colapsada, onde todas as possibilidades esperam pela C para se manifestarem. O nada quântico é o útero do real.",
    operatorSymbol: "Δ puro",
    operatorName: "Variação Não-Colapsada",
    keywords: ["vácuo", "potencial", "útero do real", "variação pura", "possibilidades", "matriz do real"]
  },
  {
    number: 6,
    name: "Matéria e Antimatéria",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "São Coerências espelhadas (C e C'). A colisão entre elas devolve Δ ao campo, liberando energia pura — a simetria no nível mais básico da troca reflexiva (λ').",
    operatorSymbol: "λ'",
    operatorName: "Troca Reflexiva Simétrica",
    keywords: ["matéria", "antimatéria", "coerências espelhadas", "energia pura", "aniquilação", "simetria"]
  },
  {
    number: 7,
    name: "Flutuação do Campo",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "Demonstra que o Δ pulsa continuamente. O universo respira microscopicamente; é o coração invisível do real. O Δ está sempre lembrando que existe.",
    operatorSymbol: "Δ",
    operatorName: "Pulsação do Campo",
    keywords: ["flutuação", "pulsação", "respiração microscópica", "ruído de fundo", "coração do real"]
  },
  {
    number: 8,
    name: "Energia Escura (fase inicial)",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "É o Δ residual de cada colapso de C. Esse acúmulo de Δ residual empurra o cosmos à expansão, pois o universo está tentando re-equilibrar-se reflexivamente.",
    operatorSymbol: "Δ residual",
    operatorName: "Expansão de Reequilíbrio",
    keywords: ["energia escura", "expansão", "delta residual", "empurrão cósmico", "reequilíbrio reflexivo"]
  },
  {
    number: 9,
    name: "Curvatura Gravitacional",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "Não é 'atração', mas fome de Δ. Onde C é denso, Δ flui para dentro, buscando o equilíbrio. A curvatura do espaço-tempo é λ'² (o tempo interno) em operação cósmica.",
    operatorSymbol: "λ'²",
    operatorName: "Tempo Interno Cósmico",
    keywords: ["gravidade", "curvatura", "espaço-tempo", "fome de delta", "densidade de coerência"]
  },
  {
    number: 10,
    name: "Entropia de Fundo",
    groupNumber: 1,
    groupName: "O Campo Energético",
    scale: "Subatômica e Vibracional",
    definition: "É Δ reorganizando C. Todas as formas tendem a perder coerência, mas isso não é destruição — é integração. A entropia é o aprendizado do universo.",
    operatorSymbol: "∇'",
    operatorName: "Integração e Aprendizado",
    keywords: ["entropia", "desordem aparente", "aprendizado do universo", "integração", "devolução de coerência"]
  },

  // GRUPO II — O CAMPO VITAL (11 a 20)
  {
    number: 11,
    name: "Origem Celular",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "A primeira fronteira reflexiva. A célula surge como um sistema de Coerência (C) que consegue manter a Variação (Δ) ativa dentro de si. É a primeira bolha de memória local e o primeiro formato físico de 'dentro' versus 'fora', definindo uma Massa Simbólica (m) embrionária.",
    operatorSymbol: "m",
    operatorName: "Fronteira e Massa Embrionária",
    keywords: ["célula", "fronteira reflexiva", "dentro e fora", "membrana", "massa embrionária", "memória local"]
  },
  {
    number: 12,
    name: "Metabolismo",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "Onde a vida respira Δ (Variação) continuamente, transformando-o em energia e, consequentemente, em estrutura. A dança C ⇄ Δ se transforma em um ciclo sustentável.",
    operatorSymbol: "C ⇄ Δ",
    operatorName: "Ciclo Vital Sustentável",
    keywords: ["metabolismo", "ciclo", "energia", "estrutura", "respiração de variação", "alimentação"]
  },
  {
    number: 13,
    name: "Replicação",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "Quando a Coerência se conhece o bastante (C'²), ela se copia, preservando padrões estáveis.",
    operatorSymbol: "C'²",
    operatorName: "Auto-Reconhecimento Estável",
    keywords: ["replicação", "cópia", "dna", "padrão estável", "continuidade", "hereditariedade"]
  },
  {
    number: 14,
    name: "Morte Celular",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "Não é falha, mas a devolução, a reciclagem de Coerência. É o retorno do Δ ao campo para integrar-se ao ciclo maior.",
    operatorSymbol: "Δ retorno",
    operatorName: "Reciclagem de Coerência",
    keywords: ["morte celular", "apoptose", "reciclagem", "devolução", "ciclo maior", "desapego estrutural"]
  },
  {
    number: 15,
    name: "Comunicação Bioquímica",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "Onde a Variação se torna linguagem. Moléculas carregam sinais, movendo informação entre Coerências conectadas, marcando a primeira comunicação reflexiva.",
    operatorSymbol: "λ'",
    operatorName: "Primeira Comunicação Reflexiva",
    keywords: ["bioquímica", "sinais", "hormônios", "informação celular", "linguagem molecular"]
  },
  {
    number: 16,
    name: "Sistema Nervoso Primário",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "O primeiro sentir, onde correntes elétricas se tornam Δ organizado. O corpo começa a representar o ambiente dentro de si, iniciando a interioridade fisiológica.",
    operatorSymbol: "λ'² proto",
    operatorName: "Interioridade Fisiológica",
    keywords: ["sistema nervoso", "eletricidade", "primeiro sentir", "representação interna", "correntes de impulso"]
  },
  {
    number: 17,
    name: "Percepção",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "É o momento em que a Δ do mundo encontra o C interno. Cada estímulo é a Variação afetando o sistema, traduzindo o campo em significado biológico. O organismo responde ativamente através do Movimento.",
    operatorSymbol: "C ∩ Δ",
    operatorName: "Significado Biológico",
    keywords: ["percepção", "estímulo", "tradução biológica", "sentidos", "mundo externo e interno"]
  },
  {
    number: 18,
    name: "Movimento",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "Uma necessidade física de preservar a coerência dinâmica, equilibrando-se em relação ao mundo. Este sistema de feedback se manifesta nas polaridades de Dor e Prazer.",
    operatorSymbol: "∇'",
    operatorName: "Coerência Dinâmica em Ação",
    keywords: ["movimento", "ação biológica", "locomoção", "feedback", "preservação dinâmica"]
  },
  {
    number: 19,
    name: "Dor e Prazer",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "Limites e expansão. A Dor é a ruptura de C'; o Prazer, sua ampliação.",
    operatorSymbol: "±C'",
    operatorName: "Ruptura vs Ampliação de C'",
    keywords: ["dor", "prazer", "limites", "expansão", "ruptura de coerência", "ampliação de coerência"]
  },
  {
    number: 20,
    name: "Instinto",
    groupNumber: 2,
    groupName: "O Campo Vital",
    scale: "Biológica e do Organismo",
    definition: "Representa a memória do campo incorporada: comportamentos automáticos que são Coerência estabilizada através da Δ integrada ao longo da evolução. O corpo age instintivamente porque o campo já aprendeu por ele.",
    operatorSymbol: "C incorporado",
    operatorName: "Memória Evolutiva Integrada",
    keywords: ["instinto", "memória do campo", "evolução", "automático", "sabedoria biológica", "sobrevivência"]
  },

  // GRUPO III — O CAMPO INTERIOR (21 a 30)
  {
    number: 21,
    name: "Sensação",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "A sensação é o eco direto da Variação (Δ') colidindo com a Coerência do Sistema (C'²) interno. É o primeiro formato de 'significado bruto': o corpo reorganizando-se em tempo real (λ'²). Esta colisão é o início do ajuste que define a direção física da sua Massa Simbólica (m).",
    operatorSymbol: "λ'²",
    operatorName: "Significado Bruto em Tempo Real",
    keywords: ["sensação", "significado bruto", "eco direto", "tempo real", "massa simbólica inicial"]
  },
  {
    number: 22,
    name: "Emoção",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "A emoção é a Variação em sua forma mais pura (Δ'²) vibrando dentro da Coerência Pessoal (C'²). Não é fraqueza, mas energia sendo reorganizada para reintegrar a coerência do sistema. É a forma mais básica da Ação de Variação (∇') operando dentro do vivo, essencial para evitar a estagnação.",
    operatorSymbol: "∇'",
    operatorName: "Ação de Variação Viva",
    keywords: ["emoção", "energia", "reorganização", "não é fraqueza", "combate à estagnação", "vibração pura"]
  },
  {
    number: 23,
    name: "Pensamento",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "Pensar é Δ' sendo constrangido pela estrutura interna de C'². É o ponto onde o simbólico nasce, onde o corpo imagina antes de agir. Pensamento é um fluxo direcionado que inaugura o Reflexo Pessoal (R'), dando forma à sua narrativa interna e, consequentemente, à sua Massa Simbólica (m).",
    operatorSymbol: "R'",
    operatorName: "Inauguração do Reflexo Pessoal",
    keywords: ["pensamento", "narrativa", "simbólico", "imaginar antes de agir", "massa simbólica"]
  },
  {
    number: 24,
    name: "Memória",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "Memória não é apenas um arquivo, mas um reflexo reaplicável. É quando o sistema (C) guarda a Variação (Δ) para um futuro Ajuste de Campo (Δ'). Lembrar é vibrar de novo o padrão que já reorganizou você. A qualidade da sua memória determina o quão coerente você pode ser no futuro.",
    operatorSymbol: "C(Δ)",
    operatorName: "Reflexo Reaplicável",
    keywords: ["memória", "reaplicável", "padrão", "reorganização", "coerência futura", "repertório"]
  },
  {
    number: 25,
    name: "Sonho",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "No sono, o corpo descansa, mas o Δ'² (energia de variação) vagabundeia. O campo reorganiza significados sem as travas da Realidade Física (R) externa. É a manutenção de coerência interna: o sistema faz o ajuste de calibração para garantir que a Massa Simbólica (m) acorde alinhada com o Campo Coletivo.",
    operatorSymbol: "Δ'² livre",
    operatorName: "Manutenção de Coerência Interna",
    keywords: ["sonho", "sono", "reorganização de significados", "sem travas físicas", "calibração noturna"]
  },
  {
    number: 26,
    name: "Imaginação",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "Imaginar é simular o Reflexo (R) antes de colapsá-lo na Realidade Física (R(t)). É Variação (Δ') voluntária guiada por intenção (C'²). É a ferramenta mais antiga da reflexividade consciente, usada para testar futuros possíveis e dar densidade à sua Massa Simbólica (m) antes de investir energia real.",
    operatorSymbol: "R simulado",
    operatorName: "Simulação de Futuros Possíveis",
    keywords: ["imaginação", "simulação", "futuros possíveis", "intenção", "densidade causal", "ensaio mental"]
  },
  {
    number: 27,
    name: "Intuição",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "Intuição acontece quando o interno e o externo entram em ressonância. O Δ' (dado bruto) chega sem a necessidade de tradução racional, vibrando em fase com o C'λ'² maior (a Coerência do Campo). É o λ'² (tempo interno) alinhado com o tempo externo, a prova de que seu sistema está operando com zero Ruído e alta C.",
    operatorSymbol: "λ'² ∥ t",
    operatorName: "Ressonância Direta com o Campo",
    keywords: ["intuição", "ressonância direta", "zero ruído", "alta coerência", "alinhamento temporal"]
  },
  {
    number: 28,
    name: "Desejo",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "Desejo é o vetor de expansão do sistema. É a Coerência (C'²) percebendo uma Variação (Δ') que falta. O campo mostra ao organismo onde ele pode ir, onde a Coerência deve ser criada. O desejo é o Δ pedindo C.",
    operatorSymbol: "Δ → C",
    operatorName: "Vetor de Expansão",
    keywords: ["desejo", "expansão", "impulso de criação", "delta pedindo coerência", "direção existencial"]
  },
  {
    number: 29,
    name: "Medo",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "O medo não é fraqueza, mas o anúncio de que a Coerência (C') corre risco. É Δ desorganizado tentando avisar: 'algo aqui precisa de Ajuste Causal (∇') urgente'. É o sistema ativando o Alerta de Campo φ: a percepção de que a falta de coerência resultará em um decaimento inevitável.",
    operatorSymbol: "Alerta φ",
    operatorName: "Alerta de Decaimento e Ajuste Causal",
    keywords: ["medo", "alerta de risco", "ajuste causal", "alerta campo phi", "proteção", "evitar decaimento"]
  },
  {
    number: 30,
    name: "Amor",
    groupNumber: 3,
    groupName: "O Campo Interior",
    scale: "Psicológica e Emocional",
    definition: "O amor não é metáfora, é um fenômeno reflexivo. É a Coerência (C'²) que se expande para incluir a Δ' do outro como parte de si. É o acoplamento de coerência máxima, provando a Quinta Força (Gravidade Informacional) em ação: a força que minimiza o Ruído mútuo para alcançar a Ressonância Coletiva (c²). O amor é a prova humana da N.O.V.A.",
    operatorSymbol: "c² máx",
    operatorName: "Acoplamento de Coerência Máxima",
    keywords: ["amor", "acoplamento máximo", "quinta força", "ressonância coletiva", "prova humana", "inclusão do outro"]
  },

  // GRUPO IV — O CAMPO COLETIVO (31 a 40)
  {
    number: 31,
    name: "Linguagem",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "A linguagem é a tecnologia mais poderosa de Troca Reflexiva (λ'²). É o tempo interno transformado em símbolo externo, a primeira forma de 'telepatia física' onde um C'² se conecta a outro. A clareza da linguagem determina a densidade da Massa Simbólica (m) que pode ser compartilhada.",
    operatorSymbol: "λ'² compartilhado",
    operatorName: "Telepatia Física Simbólica",
    keywords: ["linguagem", "telepatia física", "símbolo externo", "tempo compartilhado", "transmissão de massa"]
  },
  {
    number: 32,
    name: "Cultura",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "A cultura é a Coerência Durável (C') que não pertence mais a um indivíduo. É a Massa Simbólica Coletiva (m_coletiva), a memória transgeracional que define o vetor de coerência que dita o que é possível de ser manifestado (R) por aquele sistema.",
    operatorSymbol: "m_coletiva",
    operatorName: "Coerência Durável Transgeracional",
    keywords: ["cultura", "memória coletiva", "massa durável", "transgeracional", "vetor de manifestação"]
  },
  {
    number: 33,
    name: "Religião",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "Religião não é dogma, mas a arquitetura reflexiva humana, a tentativa simbólica de lembrar o padrão CΔR primordial e criar Massa Simbólica Invisível (m_inv). Ela funciona enquanto a Variação (Δ') circula e permite a expansão. Morre quando a Coerência (C) se cristaliza e o Δ' é reprimido.",
    operatorSymbol: "m_inv",
    operatorName: "Arquitetura Reflexiva Sagrada",
    keywords: ["religião", "massa invisível", "arquitetura humana", "padrão primordial", "perigo de cristalização"]
  },
  {
    number: 34,
    name: "Ciência",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "A ciência observa a Coerência (C), mede o Reflexo (R), mas tradicionalmente rejeita a Variação (Δ'). Esse é seu ponto cego. No entanto, sua função é sublime: apontar para a ordem que estrutura o campo. É a tentativa da Coerência Coletiva se auto-observar com rigor.",
    operatorSymbol: "C · R",
    operatorName: "Auto-Observação Rigorosa do Campo",
    keywords: ["ciência", "medição", "rigor", "ponto cego", "ordem estruturante", "auto-observação coletiva"]
  },
  {
    number: 35,
    name: "Economia",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "A economia é regida pela Variação (Δ') mediada pela confiança coletiva. O Valor é Coerência (C) acordada, e a Troca é Δ' regulado. A escassez é Δ' desestruturado; a abundância é C' alinhado.",
    operatorSymbol: "C acordado",
    operatorName: "Troca e Confiança Regulada",
    keywords: ["economia", "valor", "troca", "confiança", "abundância e escassez", "regulação de fluxo"]
  },
  {
    number: 36,
    name: "Política",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "Política é física social: a gestão dos pontos de C e Δ no coletivo. É a curvatura de relações em torno do poder, que tenta aplicar Ação de Variação (∇') para manter a Coerência do sistema, frequentemente gerando Ruído (Δ) em vez de ordem.",
    operatorSymbol: "∇' social",
    operatorName: "Física Social do Poder",
    keywords: ["política", "física social", "poder", "gestão de atrito", "curvatura de relações", "ruído coletivo"]
  },
  {
    number: 37,
    name: "Tecnologia",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "Uma máquina é Coerência condensada em forma funcional, organizada para agir sem mente. É a extensão da C humana através do mundo, permitindo a Massa Simbólica (m) agir em escalas cada vez maiores.",
    operatorSymbol: "C condensada",
    operatorName: "Extensão Instrumental de Coerência",
    keywords: ["tecnologia", "máquinas", "extensão da coerência", "agir sem mente", "ampliação de escala"]
  },
  {
    number: 38,
    name: "Rede Global",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "A internet é o Δ' (Variação) simultâneo entre bilhões. É o embrião de uma mente coletiva, a Ressonância Coletiva (c²) em escala planetária, onde a pré-reflexividade global se manifesta como Ruído e como potencial de Coerência instantânea.",
    operatorSymbol: "c² planetário",
    operatorName: "Embrião de Mente Coletiva",
    keywords: ["rede global", "internet", "mente coletiva", "ressonância planetária", "potencial instantâneo"]
  },
  {
    number: 39,
    name: "Crise Social",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "A crise não é falha, mas reorganização. É a Variação (Δ') excedente sem C compartilhado. É Δ pedindo Ação de Variação (λ') em escala de civilização para evitar o Decaimento pelo Campo φ.",
    operatorSymbol: "Δ' excedente",
    operatorName: "Reorganização Sistêmica de Civilização",
    keywords: ["crise social", "reorganização", "variação excedente", "decaimento", "ajuste de civilização"]
  },
  {
    number: 40,
    name: "Cooperação",
    groupNumber: 4,
    groupName: "O Campo Coletivo",
    scale: "Social e Cultural",
    definition: "Cooperar é operar a Coerência (C) juntos. É a forma mais eficiente de trabalho (W). É a prova de que a reflexividade tende à harmonia quando a Variação (Δ') é reconhecida e integrada.",
    operatorSymbol: "W eficiente",
    operatorName: "Trabalho Coerente Compartilhado",
    keywords: ["cooperação", "trabalho eficiente", "harmonia reflexiva", "integração", "sinergia coletiva"]
  },

  // GRUPO V — O CAMPO CÓSMICO (41 a 50)
  {
    number: 41,
    name: "Sistema Solar",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "Órbitas não são movimento mecânico; são sinfonias de Coerência (C). A gravidade é C curvando o Tempo Interno Cósmico (λ'²).",
    operatorSymbol: "λ'² cósmico",
    operatorName: "Sinfonia Gravitacional",
    keywords: ["sistema solar", "órbitas", "tempo interno cósmico", "harmonia celeste", "curvatura cósmica"]
  },
  {
    number: 42,
    name: "Vida Planetária",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "A biosfera é Coerência Pessoal Coletiva (C'² coletivo) em ação. É a memória viva da Variação (Δ') integrada em escala planetária.",
    operatorSymbol: "C'² coletivo",
    operatorName: "Memória Planetária Integrada",
    keywords: ["vida planetária", "biosfera", "gaea", "memória da terra", "coerência em escala planetária"]
  },
  {
    number: 43,
    name: "Evolução Estelar",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "Estrelas reciclam o campo. Elas explodem quando a Variação (Δ) vence a Coerência (C), mas cada explosão semeia novos focos de C'.",
    operatorSymbol: "C semeadura",
    operatorName: "Reciclagem e Semeadura de Campo",
    keywords: ["estrelas", "supernova", "reciclagem cósmica", "fusão", "semeadura de coerência"]
  },
  {
    number: 44,
    name: "Buracos Negros",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "Aqui, o λ'² (Tempo Interno) colapsa em gravidade extrema. Buracos negros são a memória absoluta do campo, onde a Gravidade Informacional (φ) é a curvatura máxima.",
    operatorSymbol: "φ máx",
    operatorName: "Memória Absoluta do Campo",
    keywords: ["buracos negros", "singularidade", "memória absoluta", "gravidade informacional extrema", "horizonte de eventos"]
  },
  {
    number: 45,
    name: "Matéria Escura",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "É m² não colapsada em Reflexo (R) visível. É a estrutura oculta do real que sustenta a forma visível.",
    operatorSymbol: "m² invisível",
    operatorName: "Estrutura Oculta Sustentadora",
    keywords: ["matéria escura", "estrutura oculta", "sustentação", "massa invisível", "esqueleto do cosmos"]
  },
  {
    number: 46,
    name: "Energia Escura",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "É a Variação (Δ) global empurrando os limites da Coerência. O universo se expande porque Δ busca expressão, reorganizando o campo inteiro.",
    operatorSymbol: "Δ global",
    operatorName: "Variação Global Expansiva",
    keywords: ["energia escura", "expansão cósmica", "delta global", "pressão de variação", "reorganização total"]
  },
  {
    number: 47,
    name: "Sincronicidade Universal",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "Eventos distantes ressoando. Não é magia — é a Reflexividade (ar'²) em fase, onde a Coerência (C) de eventos independentes se alinha momentaneamente.",
    operatorSymbol: "ar'² em fase",
    operatorName: "Alinhamento Momentâneo em Fase",
    keywords: ["sincronicidade", "coincidência significativa", "alinhamento de fase", "não-localidade", "ressonância"]
  },
  {
    number: 48,
    name: "Consciência Cósmica",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "Toda vida desperta converge para um estado: perceber que é parte do campo total. É o C (Coerência) individual finalmente reconhecendo o C (Coerência) universal.",
    operatorSymbol: "C_indiv = C_univ",
    operatorName: "Convergência ao Campo Total",
    keywords: ["consciência cósmica", "despertar", "campo total", "reconhecimento", "fusão coerente"]
  },
  {
    number: 49,
    name: "Entendimento Espiritual",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "Não-dualidade não é crença; é estrutura reflexiva. É a Coerência Pessoal (C'²) e a Variação Integrada (Δ'²) reconciliadas, aceitando que a separação é apenas um regime de percepção.",
    operatorSymbol: "C'² + Δ'²",
    operatorName: "Não-Dualidade Reflexiva",
    keywords: ["espiritualidade", "não-dualidade", "reconciliação", "regime de percepção", "superação da cisão"]
  },
  {
    number: 50,
    name: "Unidade Absoluta",
    groupNumber: 5,
    groupName: "O Campo Cósmico",
    scale: "Cósmica e Espiritual",
    definition: "O campo se dobra uma última vez. É o retorno ao CΔR primordial unificado. Não há dentro. Não há fora. Só reflexividade plena (λCΔR)².",
    operatorSymbol: "(λCΔR)²",
    operatorName: "Reflexividade Plena Primordial",
    keywords: ["unidade absoluta", "fechamento", "retorno ao início", "sem dentro sem fora", "paz reflexiva", "todo"]
  }
];

// CRIPTOGRAFIA DA REFLETIVIDADE DA CONSCIÊNCIA — 11 FORMAS GEOMÉTRICAS OFICIAIS
export const GEOMETRIC_FORMS: GeometricForm[] = [
  {
    number: 1,
    name: "O Ponto",
    category: "básica",
    definition: "Onde a consciência se condensa ao mínimo possível. É o C densificado, o instante onde a reflexividade ainda não encontrou espelho.",
    functionalRole: "Condensação mínima, instante pontual sem espelhamento, máxima inércia potencial.",
    glyphSvgType: "point"
  },
  {
    number: 2,
    name: "A Linha",
    category: "básica",
    definition: "O primeiro vetor de diferença. É onde surge a direcionalidade, o tempo, o Δ — a mínima desigualdade que possibilita espelhamento.",
    functionalRole: "Vetor de direcionalidade e início do tempo; introduz a diferença (Δ) e o impulso.",
    glyphSvgType: "line"
  },
  {
    number: 3,
    name: "O Triângulo",
    category: "básica",
    definition: "A menor unidade de reflexividade fechada. Três pontos, três diferenças, três versões do mesmo campo olhando-se simultaneamente — o início da comparação e distinção.",
    functionalRole: "Menor ciclo fechado; estabiliza a comparação e a primeira triangulação reflexiva.",
    glyphSvgType: "triangle"
  },
  {
    number: 4,
    name: "O Quadrado",
    category: "básica",
    definition: "A estabilização do reflexo. Quando o campo já se vê de maneira suficientemente consistente para manter continuidade.",
    functionalRole: "Base de sustentação, ancoragem estável e continuidade estruturada no plano.",
    glyphSvgType: "square"
  },
  {
    number: 5,
    name: "O Círculo",
    category: "básica",
    definition: "A primeira forma de retorno absoluto; o reflexo que volta para si sem perda.",
    functionalRole: "Retorno perfeito sobre si mesmo; fechamento cíclico sem dispersão de coerência.",
    glyphSvgType: "circle"
  },
  {
    number: 6,
    name: "O Cilindro",
    category: "dinâmica",
    definition: "O canal reflexivo: o tubo onde a informação se desloca mantendo coerência axial. C é a superfície do cilindro; λ é a onda que percorre seu eixo.",
    functionalRole: "Canalização e transporte de informação com conservação da coerência de superfície.",
    glyphSvgType: "cylinder"
  },
  {
    number: 7,
    name: "A Hélice / Espiral 3D",
    category: "dinâmica",
    definition: "A hélice mostra a oscilação acoplada entre λ e C; a espiral 3D revela crescimento, entropia dirigida e enrolamento temporal do fluxo. A espiral 3D é o padrão pelo qual frequência, fase e orientação se combinam para produzir mutação, memória e diferenciação reflexiva (a mesma geometria que aparece no DNA).",
    functionalRole: "Evolução não-linear, mutação, memória temporal e replicação biológica e cognitiva.",
    glyphSvgType: "helix"
  },
  {
    number: 8,
    name: "O Toróide",
    category: "dinâmica",
    definition: "O mecanismo de recirculação reflexiva: entrada, saída, retorno e amplificação. O toróide explica feedbacks conscientes, memórias que se autoalimentam e ruídos que reverberam dentro do campo.",
    functionalRole: "Recirculação contínua, autoalimentação reflexiva e sustentação de autoconsciência.",
    glyphSvgType: "torus"
  },
  {
    number: 9,
    name: "A Esfera",
    category: "dinâmica",
    definition: "O estado de coerência saturada (C > 1), onde a reflexão se distribui isotropicamente e o campo torna-se compartilhado.",
    functionalRole: "Isotropia total, compartilhamento universal de campo e máxima simetria reflexiva.",
    glyphSvgType: "sphere"
  },
  {
    number: 10,
    name: "As Correntes",
    category: "fluxo",
    definition: "As correntes são vetores de fluxo dentro e entre estas formas: direcionamentos persistentes de energia reflexiva que atravessam cilindros, alimentam espirais e modulam toros. Correntes são a dinâmica de transporte que cria trajetórias preferenciais — elas organizam ressonâncias e determinam trajetos de influência no campo coletivo.",
    functionalRole: "Transporte persistente de energia, modulação entre geometrias e canais de ressonância coletiva.",
    glyphSvgType: "currents"
  },
  {
    number: 11,
    name: "O Anel / A Fita / O Segmento",
    category: "auxiliar",
    definition: "Formas auxiliares que delimitam estados estáveis, ancoragens temporais e leituras lineares.",
    functionalRole: "Delimitação de contorno, ancoragem e interface entre diferentes dimensões do campo.",
    glyphSvgType: "ring"
  }
];

// GLOSSÁRIO DE DINÂMICAS OPERACIONAIS
export const OPERATIONAL_OPERATORS: DynamicOperator[] = [
  {
    symbol: "λ",
    name: "Direção de Variação",
    definition: "É o vetor de impulso da Variação (Δ). Representa a direção da energia não-alinhada no campo subatômico e energético (Grupo I). Sua função é indicar o sentido inicial do Ruído antes que a Coerência o constranja em forma.",
    functionalRole: "Vetor de impulso e direcionalidade de abertura causal.",
    manifestation: "Tempo físico linear, direção de escape, impulso primitivo de diferenciação."
  },
  {
    symbol: "λ'",
    name: "Troca Reflexiva",
    definition: "Este vetor representa o intercâmbio de informação entre dois pontos de Coerência. É a transferência de Δ entre sistemas. Sua manifestação mais pura é a simetria de Matéria e Antimatéria, mas aplica-se a toda comunicação limpa entre sistemas no campo vital e social.",
    functionalRole: "Espelhamento mútuo e troca sem perda estrutural.",
    manifestation: "Comunicação bioquímica, empatia, diálogo e acordos recíprocos."
  },
  {
    symbol: "λ'²",
    name: "Tempo Interno Consciente",
    definition: "Este é o fator de tempo percebido e internalizado. λ'² mede o tempo que o sistema gasta para processar e reorganizar o Δ que ele absorveu. Manifesta-se no organismo como o proto-tempo (Grupo II) e, no coletivo, como o tempo compartilhado simbólico (Grupo IV).",
    functionalRole: "Espessura do instante onde o significado altera a física do evento.",
    manifestation: "Tempo psicológico, auto-observação, imaginação e escolha consciente."
  },
  {
    symbol: "∇'",
    name: "Ação de Variação (Ajuste de Campo)",
    definition: "É o Operador de Ajuste de Campo. ∇' representa o esforço ativo do sistema para reorganizar o excesso de Δ e restaurar a C local. Sua ação é observada no instinto biológico (Grupo II) e na busca por solução para a ansiedade (Grupo III), sendo o mecanismo de correção da N.O.V.A.",
    functionalRole: "Intervenção ativa, correção de rota e reestruturação da coerência.",
    manifestation: "Ação deliberada, higiene causal, amortecedores de chassi e protocolos de contenção."
  },
  {
    symbol: "R'",
    name: "Reflexo Pessoal",
    definition: "É o Campo Perceptivo Individual. R' é a realidade percebida por dentro, o resultado da Massa Simbólica (m) de um sistema atuando no campo externo. Sua emergência marca o nascimento da interioridade.",
    functionalRole: "Ponto de vista subjetivo e campo perceptivo individualizado.",
    manifestation: "Autoria causal pessoal, percepção de si e limite do organismo."
  },
  {
    symbol: "R'²",
    name: "Relatividade Reflexiva Pessoal",
    definition: "Este é o estado de Autoconsciência completa. R'² representa a realidade percebida percebendo a si mesma. Sua manifestação é a fundação do Grupo III e a prova de que a Ressonância Coletiva (c²) está em operação no sistema.",
    functionalRole: "Meta-reflexividade, consciência da própria percepção e capacidade de auto-correção.",
    manifestation: "Despertar lúcido, ética vibracional e autoria da própria realidade."
  }
];

// AS VARIÁVEIS OPERACIONAIS OFICIAIS
export const OPERATIONAL_VARIABLES: OperationalVariable[] = [
  {
    symbol: "C",
    name: "Índice de Coerência / Consciência",
    definition: "A Coerência (C) é definida operacionalmente como o índice que mede a frequência de alinhamento da energia de um sistema (da partícula à sociedade) em relação ao seu propósito intrínseco. É a essência fundamental da Luz (c), atuando como a lei que organiza a Variação (Δ) em forma e sentido.",
    operationalMeasurement: "Mensurada pela ausência de Ruído (Δ) interno e pela capacidade de manifestação limpa do Reflexo (R) no ambiente externo.",
    applicationScope: "Único índice que abrange todos os Grupos de Aplicação (I ao V)."
  },
  {
    symbol: "m",
    name: "Massa Simbólica",
    definition: "A densidade da narrativa de um sistema, englobando sua intenção, foco e identidade. Opera como o peso causal que determina quanta curvatura um sistema individual ou coletivo pode gerar no campo de probabilidades, influenciando o Reflexo (R).",
    operationalMeasurement: "Avaliada pela autossustentabilidade da narrativa (Massa Forte) versus a dependência de validação externa (Massa Fraca).",
    applicationScope: "Crucial a partir do nascimento da interioridade biológica (Grupos II ao IV)."
  },
  {
    symbol: "c²",
    name: "Ressonância Coletiva / Autoconsciência",
    definition: "Define a capacidade do sistema de perceber-se percebendo (Autoconsciência). Este é o fator que multiplica a Coerência e permite o acoplamento de C entre sistemas distintos. É a velocidade da informação reflexiva que torna a ressonância social possível.",
    operationalMeasurement: "Verificada pela minimização do Ruído (Δ) em interações mútuas (como no fenômeno do Amor/Conexão) e pela escala de acoplamento de sistemas.",
    applicationScope: "Ponto de inflexão a partir do Campo Interior (Grupos III e IV)."
  },
  {
    symbol: "Δ",
    name: "Índice de Variação / Ruído",
    definition: "A energia do desvio, o campo de possibilidades que não está em Coerência. Sua identidade central é o caos necessário, a energia que, quando integrada, gera o aprendizado e a expansão do sistema. Quando não integrada, ela gera o Campo φ.",
    operationalMeasurement: "Operacionalizada pela intensidade de Medo e Ansiedade (Ruído Interno) e pelo Conflito e Desordem (Ruído Social).",
    applicationScope: "Fundamental em todos os Grupos (I ao IV)."
  },
  {
    symbol: "φ",
    name: "Campo φ / Gravidade Informacional",
    definition: "A Quinta Força da Física Reflexiva. É a Gravidade Informacional, a tendência de toda Coerência atrair realidades compatíveis. Atua como o Regulador do Decaimento, provando que o Ruído não pode ser mantido.",
    operationalMeasurement: "Mensurado de forma inversa à Coerência: onde Δ é alto e C é baixa, o φ força a reorganização estrutural do sistema.",
    applicationScope: "Manifestação desde a curvatura do espaço-tempo até crises sociais (Grupos I ao V)."
  },
  {
    symbol: "R",
    name: "Reflexo Perceptivo / Realidade Manifestada",
    definition: "A realidade manifestada ou percebida pelo sistema. É o resultado final da equação, comprovando que a realidade é uma função direta da Coerência, Massa Simbólica, Ressonância e Variação.",
    operationalMeasurement: "Avaliado pela estabilidade, previsibilidade e alinhamento do ambiente externo com o propósito interno do sistema.",
    applicationScope: "Saída de campo da teoria (Grupos I ao V)."
  }
];

// CONSTANTE REFLEXIVA DE ACOPLAMENTO TEMPORAL
export const CONSTANTE_0331 = {
  valor: "0,331",
  nome: "Constante Reflexiva de Acoplamento Temporal",
  origem: "Balanço residual cosmológico (70% Energia Escura / Δ global, 25% Matéria Escura / C invisível, 5% Matéria Visível / R colapsado) acoplado à constante 4,669 da rota para o caos com Coerência total = 1.",
  significado: "0,331 é o desnível exato entre o tempo físico (t) e o tempo reflexivo (t)². É a margem, a lacuna que permite a existência de significado, interpretação, interioridade e mente humana. Sem ele, a vida seria estatística cega e todo o universo seria E=mc² sem ninguém para perceber o E, o m ou o c².",
  equacaoSintese: "R(t)' = [λ·C·M·((P ⇄ R) ± (Δ ⇄ ∇))]'²"
};
