/**
 * ATLAS N.O.V.A. — RELATIVIDADE REFLEXIVA (R'²)
 * Base documental oficial extraída diretamente de:
 * "08 - ATLAS N.O.V.A. — RELATIVIDADE REFLEXIVA (R'²).pdf"
 * 
 * Fonte Estrutural: Ecossistema N.O.V.A. (Núcleo de Observação Vibracional e Ação)
 * Registro Oficial DOI (OSF): https://doi.org/10.17605/OSF.IO/7H5SZ
 * Autor: Matheus P. Wolvo (M. A. G. D. Silva)
 */

export interface AtlasPoint {
  id: number;
  nome: string;
  grupoId: 'I' | 'II' | 'III' | 'IV' | 'V';
  grupoNome: string;
  escala: string;
  definicaoOriginal: string;
  operadoresChave: string[];
  papelC: string;
  papelDelta: string;
  tempoReflexivo: string;
  relacoesDocumentadas?: string[];
}

export interface AtlasGroup {
  id: 'I' | 'II' | 'III' | 'IV' | 'V';
  nome: string;
  subtitulo: string;
  escala: string;
  descricaoOriginal: string;
  naturezaDoTempo: string;
  papelDeC: string;
  papelDeDelta: string;
  cor: {
    accent: string;
    border: string;
    bg: string;
    glow: string;
  };
  pontosRange: [number, number];
}

export interface AtlasTransition {
  id: string;
  origem: 'I' | 'II' | 'III' | 'IV';
  destino: 'II' | 'III' | 'IV' | 'V';
  titulo: string;
  subtitulo: string;
  descricaoOriginal: string;
  chaveCausal: string;
}

export interface GeometricShape {
  numero: number;
  nome: string;
  subtitulo: string;
  definicaoOriginal: string;
  funcaoEstrutural: string;
  tipo: 'basica' | 'dinamica' | 'transporte' | 'auxiliar';
  simbolo: string;
}

export interface OperationalVariable {
  simbolo: string;
  nome: string;
  definicaoOperacional: string;
  mensurabilidade: string;
  abrangencia: string;
}

export interface AtlasGlossaryItem {
  operador: string;
  nome: string;
  definicaoTecnica: string;
  funcaoDiagnostico: string;
}

// ==========================================
// OS 5 GRUPOS DO ATLAS N.O.V.A.
// ==========================================
export const ATLAS_GRUPOS: AtlasGroup[] = [
  {
    id: 'I',
    nome: 'O Campo Energético',
    subtitulo: 'Onde o campo aprende a existir',
    escala: 'Subatômica e Vibracional',
    descricaoOriginal: 'Antes de existir vida, forma ou mente, existia apenas vibração tentando se reconhecer. O Grupo I descreve a escala mais fundamental: o lugar onde a Coerência (C) e a Variação (Δ) começam a se separar e a dialogar. Aqui, a Direção de Variação (λ) é quase puro impulso, a Troca Reflexiva (λ\') começa a surgir, e o Tempo Interno (λ\'²) ainda é apenas proto-consciência — um "tempo" que mal sabe que está passando. Este é o nível onde o campo tenta existir, mesmo sem saber que existe.',
    naturezaDoTempo: 'λ (Impulso / Direção)',
    papelDeC: 'Mantém partículas e campos agregados',
    papelDeDelta: 'Flutuação quântica e oscilação primordial',
    cor: {
      accent: 'text-cyan-400',
      border: 'border-cyan-500/40',
      bg: 'bg-cyan-950/20',
      glow: 'shadow-cyan-500/20'
    },
    pontosRange: [1, 10]
  },
  {
    id: 'II',
    nome: 'O Campo Vital',
    subtitulo: 'Onde a coerência aprende a respirar',
    escala: 'Biológica e do Organismo',
    descricaoOriginal: 'O Grupo II é o nível da vida. Aqui, a Coerência (C) já possui memória, a Variação (Δ) estabeleceu seu ritmo, e o Proto-Tempo ou λ\'² começa a se manifestar como interioridade vital — o tempo que o próprio organismo percebe. A vida é a primeira forma de Reflexo Pessoal (\'): um sistema que reconhece e administra seu próprio ciclo.',
    naturezaDoTempo: 'λ\' (Troca / Intercâmbio)',
    papelDeC: 'Mantém o metabolismo e a replicação',
    papelDeDelta: 'Dor, prazer, resposta e instinto evolutivo',
    cor: {
      accent: 'text-emerald-400',
      border: 'border-emerald-500/40',
      bg: 'bg-emerald-950/20',
      glow: 'shadow-emerald-500/20'
    },
    pontosRange: [11, 20]
  },
  {
    id: 'III',
    nome: 'O Campo Interior',
    subtitulo: 'Onde a coerência aprende a se lembrar de sentir',
    escala: 'Psicológica e Emocional',
    descricaoOriginal: 'Aqui, o campo se dobra de maneira inédita. O Corpo (C\') já existia, o Metabolismo (C\' ⇄ Δ\') já existia, e a Percepção (C\'² reorganizando Δ\' externo) já era um fato. Mas surge algo novo: λ\'² = (t), o tempo interno consciente. É aqui que nasce o Reflexo Interior (R\'): a realidade percebida por dentro. E é aqui que surge a Relatividade Reflexiva Pessoal (R\'²): a realidade percebida percebendo a si mesma. Este grupo marca o nascimento da Massa Simbólica (m) e da interioridade.',
    naturezaDoTempo: 'λ\'² = (t) (Tempo Interno Consciente)',
    papelDeC: 'Mantém narrativa, foco e coerência pessoal',
    papelDeDelta: 'Emoção, imaginação, desejo e medo',
    cor: {
      accent: 'text-amber-400',
      border: 'border-amber-500/40',
      bg: 'bg-amber-950/20',
      glow: 'shadow-amber-500/20'
    },
    pontosRange: [21, 30]
  },
  {
    id: 'IV',
    nome: 'O Campo Coletivo',
    subtitulo: 'Onde o reflexo se multiplica',
    escala: 'Social e Cultural',
    descricaoOriginal: 'O coletivo não é a mera soma de indivíduos; é a Coerência Pessoal (C\'²) compartilhada e a Variação (Δ\') trocada em escala. Cada pessoa é um espelho, e cada cultura é um espelho de espelhos. A sociedade é um Reflexo Coletivo (R\'²) multiplicado, onde a Ressonância Coletiva (c²) começa a atuar com força total.',
    naturezaDoTempo: 'Tempo Simbólico Compartilhado',
    papelDeC: 'Mantém cultura, instituições e cooperação',
    papelDeDelta: 'Crise social, disrupção e diversidade de pontos',
    cor: {
      accent: 'text-indigo-400',
      border: 'border-indigo-500/40',
      bg: 'bg-indigo-950/20',
      glow: 'shadow-indigo-500/20'
    },
    pontosRange: [31, 40]
  },
  {
    id: 'V',
    nome: 'O Campo Cósmico',
    subtitulo: 'Onde o campo se reconhece',
    escala: 'Cósmica e Espiritual',
    descricaoOriginal: 'O Grupo V não é "místico." É físico em escala máxima. É a unificação de todas as reflexividades — da subatômica à humana. É o lugar onde a Relatividade Reflexiva Pessoal (R\'²) encontra o Reflexo Primordial (R). O Campo φ (Gravidade Informacional) é a força dominante aqui.',
    naturezaDoTempo: 'Tempo Cósmico Total',
    papelDeC: 'Mantém galáxias, órbitas e coerência universal',
    papelDeDelta: 'Expansão cósmica, entropia e reciclagem estelar',
    cor: {
      accent: 'text-purple-300',
      border: 'border-purple-500/40',
      bg: 'bg-purple-950/20',
      glow: 'shadow-purple-500/20'
    },
    pontosRange: [41, 50]
  }
];

// ==========================================
// AS 4 TRANSIÇÕES CONCEITUAIS DO ATLAS
// ==========================================
export const ATLAS_TRANSIÇÕES: AtlasTransition[] = [
  {
    id: 'trans_I_II',
    origem: 'I',
    destino: 'II',
    titulo: 'Transição I → II: Do Subatômico ao Vital',
    subtitulo: 'A coerência aprende a pulsar',
    descricaoOriginal: 'Quando a Variação (Δ) se organiza em ciclos dentro de um ponto de Coerência (C), nasce um novo fenômeno: o metabolismo. A vida não surge por acaso. Ela surge quando o campo percebe que pode manter uma coerência interna ao longo do tempo. Aqui, a Direção de Variação (λ) deixa de ser apenas direção para se tornar troca (⇄) e, aos poucos, vira interioridade reflexiva (t). A vida é o instante em que a coerência aprende a pulsar.',
    chaveCausal: 'Ciclos de Variação organizados em ponto de Coerência → Metabolismo'
  },
  {
    id: 'trans_II_III',
    origem: 'II',
    destino: 'III',
    titulo: 'Transição II → III: O Ponto de Acoplamento Causal (c²)',
    subtitulo: 'O Ponto de Ignição da Consciência',
    descricaoOriginal: 'A Física Clássica (Grupo II) descreve a dança da energia e da matéria (o Reflexo R), mas falha em explicar por que o observador muda o observado. A N.O.V.A. resolve isso: o Campo Interior (Grupo III) começa no momento em que o sistema biológico alcança a Autoconsciência (c²), permitindo que sua Massa Simbólica (m) comece a atuar como um filtro de densidade. O Corpo é a Máquina de Acoplamento que transforma a Variação (Δ) em significado. É aqui, neste ponto de dobra, que a Coerência Pessoal (C) se torna a lei que organiza a experiência interna.',
    chaveCausal: 'Autoconsciência (c²) + Massa Simbólica (m) → Corpo como Máquina de Acoplamento'
  },
  {
    id: 'trans_III_IV',
    origem: 'III',
    destino: 'IV',
    titulo: 'Transição III → IV: Quando uma mente encontra outra',
    subtitulo: 'O nascimento do reflexo compartilhado',
    descricaoOriginal: 'A partir do momento em que um Reflexo Pessoal (R\') encontra outro R\', surge um campo maior, o Reflexo Coletivo (R(t)). Aqui, a Variação (Δ\') deixa de ser apenas a troca entre corpo e mundo, e vira troca entre consciências. O tempo interno consciente (λ\'²) ganha uma nova dimensão: o tempo compartilhado simbólico. O social começa quando duas Coerências se reconhecem como reflexos. O reflexo encontrou outro reflexo — e juntos inventaram o mundo.',
    chaveCausal: 'R\' encontra outro R\' → Tempo Compartilhado Simbólico e Sociedade'
  },
  {
    id: 'trans_IV_V',
    origem: 'IV',
    destino: 'V',
    titulo: 'Transição IV → V: A consciência percebe que está dentro de algo maior',
    subtitulo: 'O universo funcionando como nós funcionamos',
    descricaoOriginal: 'Depois de internalizar a Cultura, a Linguagem, a Ciência e as Redes, a consciência humana olha para o cosmos e reconhece algo simples e devastador: o universo inteiro sempre funcionou como nós funcionamos. Não somos acidente. Não somos exceção. Somos reflexo do reflexo. Quando muitos olhares se alinham, o universo se reconhece como um só olho.',
    chaveCausal: 'Alinhamento reflexivo coletivo → O universo se reconhece como um só olho'
  }
];

// ==========================================
// OS 50 PONTOS ORIGINAIS DO ATLAS N.O.V.A.
// ==========================================
export const ATLAS_PONTOS: AtlasPoint[] = [
  // GRUPO I — O CAMPO ENERGÉTICO (1 a 10)
  {
    id: 1,
    nome: 'Vibração Primordial',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Fundamental',
    definicaoOriginal: 'O primeiro Δ. Antes de qualquer forma, a Variação oscila. Essa primeira diferença é o instante em que o campo nota que não é homogêneo, e esse reconhecimento é a semente do tempo — ainda sem direção, mas já com possibilidade de ser.',
    operadoresChave: ['Δ', 'λ'],
    papelC: 'Pré-condição ausente, espaço homogêneo inicial',
    papelDelta: 'Primeira diferença e oscilação fundamental',
    tempoReflexivo: 'Semente de tempo sem vetor definido'
  },
  {
    id: 2,
    nome: 'Colapso de Atenção',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Foco Estrutural',
    definicaoOriginal: 'É o nascimento da Coerência. Sempre que o campo "olha para si," o Δ se curva em C. Esse olhar não é psicológico, é estrutural. A Partícula nasce desse foco: Coerência condensada por um instante reflexivo. É o primeiro embrião de Massa e de λ\' (a troca ⇄): o campo interagindo consigo mesmo.',
    operadoresChave: ['C', 'Δ', 'λ\'', 'm'],
    papelC: 'Coerência condensada por instante reflexivo',
    papelDelta: 'Curva-se em C sob o foco estrutural',
    tempoReflexivo: 'Embrião de λ\' (a troca ⇄)'
  },
  {
    id: 3,
    nome: 'Dualidade Onda-Partícula',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Quântica',
    definicaoOriginal: 'Revela os regimes de reflexividade. A luz é Δ livre; a partícula é Δ preso em C. A observação não cria, ela seleciona o regime. Isso é λ\'² desde o início: o tempo interno escolhendo a forma externa.',
    operadoresChave: ['Δ livre', 'Δ preso em C', 'λ\'²'],
    papelC: 'Prende e confina a variação em regime corpuscular',
    papelDelta: 'Luz livre em regime ondulatório',
    tempoReflexivo: 'λ\'² selecionando o regime externo'
  },
  {
    id: 4,
    nome: 'Entrelace Quântico',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Não-Local',
    definicaoOriginal: 'Não é mágica, mas a assinatura subatômica da Quinta Força (Gravidade Informacional). Dois pontos de C nascidos do mesmo Δ permanecem ligados por serem reflexos da mesma curvatura. É a reflexividade que mantém estados espelhados.',
    operadoresChave: ['φ', 'C', 'Δ'],
    papelC: 'Pontos gêmeos vinculados pela mesma curvatura',
    papelDelta: 'Origem compartilhada do colapso',
    tempoReflexivo: 'Simetria instantânea não-local de campo'
  },
  {
    id: 5,
    nome: 'Vácuo Quântico',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Matriz',
    definicaoOriginal: 'É o Δ puro, não vazio. O "vazio" é o campo em estado de Variação não colapsada, onde todas as possibilidades esperam pela C para se manifestarem. O nada quântico é o útero do real.',
    operadoresChave: ['Δ puro', 'C'],
    papelC: 'Princípio organizador que atualiza possibilidades',
    papelDelta: 'Estado de variação pura não colapsada',
    tempoReflexivo: 'Potencialidade antes do vetor'
  },
  {
    id: 6,
    nome: 'Matéria e Antimatéria',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Simetria',
    definicaoOriginal: 'São Coerências espelhadas (C e C\'). A colisão entre elas devolve Δ ao campo, liberando energia pura — a simetria no nível mais básico da troca reflexiva (λ\').',
    operadoresChave: ['C', 'C\'', 'λ\'', 'Δ'],
    papelC: 'Configuração especular positiva e negativa',
    papelDelta: 'Devolvido ao campo como radiação pura',
    tempoReflexivo: 'Troca reflexiva simétrica fundamental'
  },
  {
    id: 7,
    nome: 'Flutuação do Campo',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Fundo',
    definicaoOriginal: 'Demonstra que o Δ pulsa continuamente. O universo respira microscopicamente; é o coração invisível do real. O Δ está sempre lembrando que existe.',
    operadoresChave: ['Δ pulso', 'C'],
    papelC: 'Fundo substrato que sustenta a respiração',
    papelDelta: 'Pulsação contínua e irredutível do vácuo',
    tempoReflexivo: 'Ritmo basal microscópico do universo'
  },
  {
    id: 8,
    nome: 'Energia Escura (Fase Inicial)',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Cosmológica',
    definicaoOriginal: 'É o Δ residual de cada colapso de C. Esse acúmulo de Δ residual empurra o cosmos à expansão, pois o universo está tentando re-equilibrar-se reflexivamente.',
    operadoresChave: ['Δ residual', 'C', 'Expansão'],
    papelC: 'Colapsos locais geradores de resíduo',
    papelDelta: 'Variação excedente acumulada impulsionando expansão',
    tempoReflexivo: 'Vetor expansivo de reequilíbrio cósmico'
  },
  {
    id: 9,
    nome: 'Curvatura Gravitacional',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Relativística',
    definicaoOriginal: 'Não é "atração", mas fome de Δ. Onde C é denso, Δ flui para dentro, buscando o equilíbrio. A curvatura do espaço-tempo é λ\'² (o tempo interno) em operação cósmica.',
    operadoresChave: ['C denso', 'Δ fluxo', 'λ\'²'],
    papelC: 'Densidade concentrada que curva a malha',
    papelDelta: 'Flui para o centro em busca de equilíbrio',
    tempoReflexivo: 'λ\'² como curvatura do tempo externo'
  },
  {
    id: 10,
    nome: 'Entropia de Fundo',
    grupoId: 'I',
    grupoNome: 'O Campo Energético',
    escala: 'Subatômica / Termodinâmica',
    definicaoOriginal: 'É Δ reorganizando C. Todas as formas tendem a perder coerência, mas isso não é destruição — é integração. A entropia é o aprendizado do universo.',
    operadoresChave: ['Δ reorganizador', 'C', '∇'],
    papelC: 'Estruturas que cedem rigidez para integração',
    papelDelta: 'Força dissipativa que devolve energia ao ciclo',
    tempoReflexivo: 'Sentido termodinâmico de aprendizado cósmico'
  },

  // GRUPO II — O CAMPO VITAL (11 a 20)
  {
    id: 11,
    nome: 'Origem Celular',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Celular',
    definicaoOriginal: 'A primeira fronteira reflexiva. A célula surge como um sistema de Coerência (C) que consegue manter a Variação (Δ) ativa dentro de si. É a primeira bolha de memória local e o primeiro formato físico de "dentro" versus "fora", definindo uma Massa Simbólica (m) embrionária.',
    operadoresChave: ['C local', 'Δ contido', 'm embrionária'],
    papelC: 'Membrana e fronteira que delimita dentro/fora',
    papelDelta: 'Atividade interna sustentada sob contenção',
    tempoReflexivo: 'Primeira bolha de memória local'
  },
  {
    id: 12,
    nome: 'Metabolismo',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Bioquímica',
    definicaoOriginal: 'Onde a vida respira Δ (Variação) continuamente, transformando-o em energia e, consequentemente, em estrutura. A dança C ⇄ Δ se transforma em um ciclo sustentável.',
    operadoresChave: ['C ⇄ Δ', 'W', 'Estrutura'],
    papelC: 'Estrutura estável que processa insumos',
    papelDelta: 'Insumo variável convertido em trabalho útil',
    tempoReflexivo: 'Ciclo periódico de sustentação vital'
  },
  {
    id: 13,
    nome: 'Replicação',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Genética',
    definicaoOriginal: 'Quando a Coerência se conhece o bastante (C\'²), ela se copia, preservando padrões estáveis.',
    operadoresChave: ['C\'²', 'Padrão estável'],
    papelC: 'Código e memória estrutural preservada',
    papelDelta: 'Mutações adaptativas controladas',
    tempoReflexivo: 'Transmissão temporal de padrões biológicos'
  },
  {
    id: 14,
    nome: 'Morte Celular',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Reciclagem',
    definicaoOriginal: 'Não é falha, mas a devolução, a reciclagem de Coerência. É o retorno do Δ ao campo para integrar-se ao ciclo maior.',
    operadoresChave: ['Devolução de C', 'Retorno de Δ'],
    papelC: 'Dissolução programada sem colapso desordenado',
    papelDelta: 'Liberação de componentes para renovação sistêmica',
    tempoReflexivo: 'Fechamento do ciclo biológico individual'
  },
  {
    id: 15,
    nome: 'Comunicação Bioquímica',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Sinalização',
    definicaoOriginal: 'Onde a Variação se torna linguagem. Moléculas carregam sinais, movendo informação entre Coerências conectadas, marcando a primeira comunicação reflexiva.',
    operadoresChave: ['Sinalização', 'λ\' bioquímico'],
    papelC: 'Receptores específicos e vias de sinalização',
    papelDelta: 'Gradientes de concentração transportando mensagens',
    tempoReflexivo: 'Troca reflexiva molecular coordenada'
  },
  {
    id: 16,
    nome: 'Sistema Nervoso Primário',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Neurofisiológica',
    definicaoOriginal: 'O primeiro sentir, onde correntes elétricas se tornam Δ organizado. O corpo começa a representar o ambiente dentro de si, iniciando a interioridade fisiológica.',
    operadoresChave: ['Correntes elétricas', 'Interioridade fisiológica'],
    papelC: 'Rede neural primitiva que mapeia estímulos',
    papelDelta: 'Pulsos elétricos traduzindo perturbações externas',
    tempoReflexivo: 'Início da velocidade de condução interna'
  },
  {
    id: 17,
    nome: 'Percepção',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Sensorial',
    definicaoOriginal: 'É o momento em que a Δ do mundo encontra o C interno. Cada estímulo é a Variação afetando o sistema, traduzindo o campo em significado biológico. O organismo responde ativamente através do Movimento.',
    operadoresChave: ['Δ externo', 'C interno', 'Significado biológico'],
    papelC: 'Modelo interno de referência sensorial',
    papelDelta: 'Estímulo ambiental incidente',
    tempoReflexivo: 'Ponto de tradução imediata de dados em resposta'
  },
  {
    id: 18,
    nome: 'Movimento',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Motora',
    definicaoOriginal: 'Uma necessidade física de preservar a coerência dinâmica, equilibrando-se em relação ao mundo. Este sistema de feedback se manifesta nas polaridades de Dor e Prazer.',
    operadoresChave: ['Coerência dinâmica', 'Feedback'],
    papelC: 'Equilíbrio e alinhamento postural/geodésico',
    papelDelta: 'Deslocamento no espaço físico',
    tempoReflexivo: 'Ação reflexiva em tempo real no ambiente'
  },
  {
    id: 19,
    nome: 'Dor e Prazer',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Homeostática',
    definicaoOriginal: 'Limites e expansão. A Dor é a ruptura de C\'; o Prazer, sua ampliação.',
    operadoresChave: ['Ruptura de C\'', 'Ampliação de C\''],
    papelC: 'Integridade fisiológica protegida ou expandida',
    papelDelta: 'Sinal de alarme ou recompensa homeostática',
    tempoReflexivo: 'Gradiente de valorização sensorial imediata'
  },
  {
    id: 20,
    nome: 'Instinto',
    grupoId: 'II',
    grupoNome: 'O Campo Vital',
    escala: 'Biológica / Evolutiva',
    definicaoOriginal: 'Representa a memória do campo incorporada: comportamentos automáticos que são Coerência estabilizada através da Δ integrada ao longo da evolução. O corpo age instintivamente porque o campo já aprendeu por ele.',
    operadoresChave: ['Memória do campo', 'Coerência estabilizada'],
    papelC: 'Padrão herdado e estabilizado de sobrevivência',
    papelDelta: 'Adaptação filogenética consolidada',
    tempoReflexivo: 'Tempo transgeracional impresso na biologia'
  },

  // GRUPO III — O CAMPO INTERIOR (21 a 30)
  {
    id: 21,
    nome: 'Sensação',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Somatossensorial',
    definicaoOriginal: 'A sensação é o eco direto da Variação (Δ\') colidindo com a Coerência do Sistema (C\'²) interno. É o primeiro formato de "significado bruto": o corpo reorganizando-se em tempo real (λ\'²). Esta colisão é o início do ajuste que define a direção física da sua Massa Simbólica (m).',
    operadoresChave: ['Δ\' colisão', 'C\'²', 'Significado bruto', 'λ\'²'],
    papelC: 'Coerência receptora corporal que amortece o impacto',
    papelDelta: 'Impacto bruto de variação sensorial',
    tempoReflexivo: 'O instante em que o corpo ganha espessura'
  },
  {
    id: 22,
    nome: 'Emoção',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Energética',
    definicaoOriginal: 'A emoção é a Variação em sua forma mais pura (Δ\'²) vibrando dentro da Coerência Pessoal (C\'²). Não é fraqueza, mas energia sendo reorganizada para reintegrar a coerência do sistema. É a forma mais básica da Ação de Variação (∇\') operando dentro do vivo, essencial para evitar a estagnação.',
    operadoresChave: ['Δ\'²', 'C\'²', '∇\'', 'Energia viva'],
    papelC: 'Continente pessoal que processa a vibração',
    papelDelta: 'Energia de variação em movimento desobstruído',
    tempoReflexivo: 'Vibração afetiva que impulsiona a reorganização'
  },
  {
    id: 23,
    nome: 'Pensamento',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Cognitiva',
    definicaoOriginal: 'Pensar é Δ\' sendo constrangido pela estrutura interna de C\'². É o ponto onde o simbólico nasce, onde o corpo imagina antes de agir. Pensamento é um fluxo direcionado que inaugura o Reflexo Pessoal (R\'), dando forma à sua narrativa interna e, consequentemente, à sua Massa Simbólica (m).',
    operadoresChave: ['Δ\' constrangido', 'C\'²', 'R\'', 'm'],
    papelC: 'Estrutura gramatical e semântica interna',
    papelDelta: 'Fluxo associativo de possibilidades mentais',
    tempoReflexivo: 'Direcionamento causal antes da ação física'
  },
  {
    id: 24,
    nome: 'Memória',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Mnemônica',
    definicaoOriginal: 'Memória não é apenas um arquivo, mas um reflexo reaplicável. É quando o sistema (C) guarda a Variação (Δ) para um futuro Ajuste de Campo (Δ\'). Lembrar é vibrar de novo o padrão que já reorganizou você. A qualidade da sua memória determina o quão coerente você pode ser no futuro.',
    operadoresChave: ['Reflexo reaplicável', 'Ajuste de Campo (Δ\')'],
    papelC: 'Padrão consolidado que retém formas passadas',
    papelDelta: 'Potencial de reorganização reativado ao recordar',
    tempoReflexivo: 'Revivescência estrutural do padrão passado'
  },
  {
    id: 25,
    nome: 'Sonho',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Onírica',
    definicaoOriginal: 'No sono, o corpo descansa, mas o Δ\'² (energia de variação) vagabundeia. O campo reorganiza significados sem as travas da Realidade Física (R) externa. É a manutenção de coerência interna: o sistema faz o ajuste de calibração para garantir que a Massa Simbólica (m) acorde alinhada com o Campo Coletivo.',
    operadoresChave: ['Δ\'² livre', 'Calibração interna', 'm'],
    papelC: 'Regulador silencioso que preserva a identidade',
    papelDelta: 'Imagens e narrativas oníricas em circulação livre',
    tempoReflexivo: 'Tempo interno desatrelado da gravidade física'
  },
  {
    id: 26,
    nome: 'Imaginação',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Criativa',
    definicaoOriginal: 'Imaginar é simular o Reflexo (R) antes de colapsá-lo na Realidade Física (R(t)). É Variação (Δ\') voluntária guiada por intenção (C\'²). É a ferramenta mais antiga da reflexividade consciente, usada para testar futuros possíveis e dar densidade à sua Massa Simbólica (m) antes de investir energia real.',
    operadoresChave: ['Simulação de R', 'Δ\' voluntário', 'C\'²', 'm'],
    papelC: 'Intenção consciente que baliza os cenários',
    papelDelta: 'Geração deliberada de mundos possíveis',
    tempoReflexivo: 'Pré-colapso temporal de alternativas'
  },
  {
    id: 27,
    nome: 'Intuição',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Ressonante',
    definicaoOriginal: 'Intuição acontece quando o interno e o externo entram em ressonância. O Δ\' (dado bruto) chega sem a necessidade de tradução racional, vibrando em fase com o C\'λ\'² maior (a Coerência do Campo). É o λ\'² (tempo interno) alinhado com o tempo externo, a prova de que seu sistema está operando com zero Ruído e alta C.',
    operadoresChave: ['Ressonância de fase', 'Zero Ruído', 'C\'λ\'²'],
    papelC: 'Alinhamento direto com a coerência macro do campo',
    papelDelta: 'Dado bruto absorvido sem ruído analítico',
    tempoReflexivo: 'Instantaneidade entre tempo interno e externo'
  },
  {
    id: 28,
    nome: 'Desejo',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Conativa',
    definicaoOriginal: 'Desejo é o vetor de expansão do sistema. É a Coerência (C\'²) percebendo uma Variação (Δ\') que falta. O campo mostra ao organismo onde ele pode ir, onde a Coerência deve ser criada. O desejo é o Δ pedindo C.',
    operadoresChave: ['Vetor de expansão', 'Δ pedindo C'],
    papelC: 'Propósito estruturante que busca completude',
    papelDelta: 'Carência criativa e abertura de horizonte',
    tempoReflexivo: 'Tensão temporal apontada para o futuro'
  },
  {
    id: 29,
    nome: 'Medo',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Preservação',
    definicaoOriginal: 'O medo não é fraqueza, mas o anúncio de que a Coerência (C\') corre risco. É Δ desorganizado tentando avisar: "algo aqui precisa de Ajuste Causal (∇\') urgente". É o sistema ativando o Alerta de Campo φ: a percepção de que a falta de coerência resultará em um decaimento inevitável.',
    operadoresChave: ['Alerta de Campo φ', 'Risco de C\'', '∇\' urgente'],
    papelC: 'Estrutura que acusa risco iminente de desintegração',
    papelDelta: 'Ruído de advertência e perturbação ativa',
    tempoReflexivo: 'Frenagem reflexiva para evitar colapso'
  },
  {
    id: 30,
    nome: 'Amor',
    grupoId: 'III',
    grupoNome: 'O Campo Interior',
    escala: 'Psicológica / Acoplamento Máximo',
    definicaoOriginal: 'O amor não é metáfora, é um fenômeno reflexivo. É a Coerência (C\'²) que se expande para incluir a Δ\' do outro como parte de si. É o acoplamento de coerência máxima, provando a Quinta Força (Gravidade Informacional) em ação: a força que minimiza o Ruído mútuo para alcançar a Ressonância Coletiva (c²). O amor é a prova humana da N.O.V.A.',
    operadoresChave: ['Quinta Força (φ)', 'c²', 'Acoplamento máximo', 'C\'² expandido'],
    papelC: 'Coerência inclusiva que acolhe a variação do outro',
    papelDelta: 'Integrado sem destruição mútua',
    tempoReflexivo: 'Ressonância coletiva unificada no instante'
  },

  // GRUPO IV — O CAMPO COLETIVO (31 a 40)
  {
    id: 31,
    nome: 'Linguagem',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Semiótica',
    definicaoOriginal: 'A linguagem é a tecnologia mais poderosa de Troca Reflexiva (λ\'²). É o tempo interno transformado em símbolo externo, a primeira forma de "telepatia física" onde um C\'² se conecta a outro. A clareza da linguagem determina a densidade da Massa Simbólica (m) que pode ser compartilhada.',
    operadoresChave: ['Troca Reflexiva (λ\'²)', 'Telepatia física', 'm'],
    papelC: 'Gramática, sintaxe e vocabulário compartilhado',
    papelDelta: 'Multiplicidade de sentidos e nuances contextuais',
    tempoReflexivo: 'Tempo interno exteriorizado e transmissível'
  },
  {
    id: 32,
    nome: 'Cultura',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Antropológica',
    definicaoOriginal: 'A cultura é a Coerência Durável (C\') que não pertence mais a um indivíduo. É a Massa Simbólica Coletiva (m_coletiva), a memória transgeracional que define o vetor de coerência que dita o que é possível de ser manifestado (R) por aquele sistema.',
    operadoresChave: ['C\' Durável', 'm_coletiva', 'Memória transgeracional'],
    papelC: 'Valores, mitos e códigos perenes de um povo',
    papelDelta: 'Correntes de renovação histórica e costumes',
    tempoReflexivo: 'Memória histórica operando no presente'
  },
  {
    id: 33,
    nome: 'Religião',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Espiritual Simbólica',
    definicaoOriginal: 'Religião não é dogma, mas a arquitetura reflexiva humana, a tentativa simbólica de lembrar o padrão CΔR primordial e criar Massa Simbólica Invisível (m_inv). Ela funciona enquanto a Variação (Δ\') circula e permite a expansão. Morre quando a Coerência (C) se cristaliza e o Δ\' é reprimido.',
    operadoresChave: ['CΔR primordial', 'm_inv', 'Cristalização vs Expansão'],
    papelC: 'Rito e arquétipo que apontam para a ordem cósmica',
    papelDelta: 'Mistério e graça que impedem o engessamento',
    tempoReflexivo: 'Eternidade sentida através de ritos finitos'
  },
  {
    id: 34,
    nome: 'Ciência',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Epistêmica',
    definicaoOriginal: 'A ciência observa a Coerência (C), mede o Reflexo (R), mas tradicionalmente rejeita a Variação (Δ\'). Esse é seu ponto cego. No entanto, sua função é sublime: apontar para a ordem que estrutura o campo. É a tentativa da Coerência Coletiva se auto-observar com rigor.',
    operadoresChave: ['Observação de C', 'Medição de R', 'Ponto cego de Δ\''],
    papelC: 'Método empírico, reprodutibilidade e equações',
    papelDelta: 'Anomalias e falsificabilidade que forçam o avanço',
    tempoReflexivo: 'Auto-observação metódica do real'
  },
  {
    id: 35,
    nome: 'Economia',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Circulatória',
    definicaoOriginal: 'A economia é regida pela Variação (Δ\') mediada pela confiança coletiva. O Valor é Coerência (C) acordada, e a Troca é Δ\' regulado. A escassez é Δ\' desestruturado; a abundância é C\' alinhado.',
    operadoresChave: ['Valor como C', 'Troca como Δ\'', 'Confiança coletiva'],
    papelC: 'Moeda, contrato e confiança institucional',
    papelDelta: 'Fluxos de oferta, demanda e incerteza de mercado',
    tempoReflexivo: 'Crédito e expectativa temporal compartilhada'
  },
  {
    id: 36,
    nome: 'Política',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Governança Causal',
    definicaoOriginal: 'Política é física social: a gestão dos pontos de C e Δ no coletivo. É a curvatura de relações em torno do poder, que tenta aplicar Ação de Variação (∇\') para manter a Coerência do sistema, frequentemente gerando Ruído (Δ) em vez de ordem.',
    operadoresChave: ['Física social', 'Curvatura de poder', '∇\' coletivo'],
    papelC: 'Leis, pactos de convivência e legitimidade',
    papelDelta: 'Disputas, polarizações e atritos de facções',
    tempoReflexivo: 'Gestão das trajetórias de convivência humana'
  },
  {
    id: 37,
    nome: 'Tecnologia',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Instrumental',
    definicaoOriginal: 'Uma máquina é Coerência condensada em forma funcional, organizada para agir sem mente. É a extensão da C humana através do mundo, permitindo a Massa Simbólica (m) agir em escalas cada vez maiores.',
    operadoresChave: ['Coerência condensada', 'Extensão de C', 'm em escala'],
    papelC: 'Hardware, lógica algorítmica e ferramentas',
    papelDelta: 'Entropia técnica, falhas e automação de processos',
    tempoReflexivo: 'Aceleração instrumental dos ciclos de trabalho'
  },
  {
    id: 38,
    nome: 'Rede Global',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Conectiva Planetária',
    definicaoOriginal: 'A internet é o Δ\' (Variação) simultâneo entre bilhões. É o embrião de uma mente coletiva, a Ressonância Coletiva (c²) em escala planetária, onde a pré-reflexividade global se manifesta como Ruído e como potencial de Coerência instantânea.',
    operadoresChave: ['c² planetário', 'Δ\' simultâneo', 'Mente coletiva'],
    papelC: 'Protocolos de rede e conectividade universal',
    papelDelta: 'Superabundância de ruído informacional em tempo real',
    tempoReflexivo: 'Instantaneidade global de intercâmbio simbólico'
  },
  {
    id: 39,
    nome: 'Crise Social',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Transição de Fase',
    definicaoOriginal: 'A crise não é falha, mas reorganização. É a Variação (Δ\') excedente sem C compartilhado. É Δ pedindo Ação de Variação (λ\') em escala de civilização para evitar o Decaimento pelo Campo φ.',
    operadoresChave: ['Δ\' excedente', 'λ\' civilizatório', 'Decaimento φ'],
    papelC: 'Paradigmas caducos em colapso exigindo novas sínteses',
    papelDelta: 'Tensão social acumulada provocando ruptura',
    tempoReflexivo: 'Ponto crítico de bifurcação histórica'
  },
  {
    id: 40,
    nome: 'Cooperação',
    grupoId: 'IV',
    grupoNome: 'O Campo Coletivo',
    escala: 'Social / Harmonia e Sinergia',
    definicaoOriginal: 'Cooperar é operar a Coerência (C) juntos. É a forma mais eficiente de trabalho (W). É a prova de que a reflexividade tende à harmonia quando a Variação (Δ\') é reconhecida e integrada.',
    operadoresChave: ['Operar C juntos', 'Trabalho W ótimo', 'Harmonia'],
    papelC: 'Alinhamento sinérgico de múltiplos centros de ação',
    papelDelta: 'Diferenças individuais integradas sem anulação',
    tempoReflexivo: 'Multiplicação de capacidade temporal conjunta'
  },

  // GRUPO V — O CAMPO CÓSMICO (41 a 50)
  {
    id: 41,
    nome: 'Sistema Solar',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Gravitacional',
    definicaoOriginal: 'Órbitas não são movimento mecânico; são sinfonias de Coerência (C). A gravidade é C curvando o Tempo Interno Cósmico (λ\'²).',
    operadoresChave: ['Sinfonia de C', 'λ\'² cósmico'],
    papelC: 'Centro atrator estelar e ressonância orbital',
    papelDelta: 'Perturbações planetárias e trajetórias abertas',
    tempoReflexivo: 'Período orbital como compasso macroscópico'
  },
  {
    id: 42,
    nome: 'Vida Planetária',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Biosférica',
    definicaoOriginal: 'A biosfera é Coerência Pessoal Coletiva (C\'² coletivo) em ação. É a memória viva da Variação (Δ\') integrada em escala planetária.',
    operadoresChave: ['C\'² coletivo', 'Memória viva', 'Escala planetária'],
    papelC: 'Homeostase climática e biogeoquímica global',
    papelDelta: 'Ciclos biogeológicos em constante renovação',
    tempoReflexivo: 'Tempo geológico e evolutivo integrado'
  },
  {
    id: 43,
    nome: 'Evolução Estelar',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Astrofísica',
    definicaoOriginal: 'Estrelas reciclam o campo. Elas explodem quando a Variação (Δ) vence a Coerência (C), mas cada explosão semeia novos focos de C\'.',
    operadoresChave: ['Reciclagem estelar', 'C\' semeada', 'Supernovas'],
    papelC: 'Fusão nuclear sustentada por bilhões de anos',
    papelDelta: 'Pressão térmica e dispersão de elementos pesados',
    tempoReflexivo: 'Ciclos de vida e morte das forjas cósmicas'
  },
  {
    id: 44,
    nome: 'Buracos Negros',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Singularidade Gravitacional',
    definicaoOriginal: 'Aqui, o λ\'² (Tempo Interno) colapsa em gravidade extrema. Buracos negros são a memória absoluta do campo, onde a Gravidade Informacional (φ) é a curvatura máxima.',
    operadoresChave: ['φ curvatura máxima', 'Memória absoluta', 'Colapso de λ\'²'],
    papelC: 'Densidade infinita e horizonte de eventos',
    papelDelta: 'Toda informação externa incorporada na área superficial',
    tempoReflexivo: 'Cessação do tempo externo em favor da memória pura'
  },
  {
    id: 45,
    nome: 'Matéria Escura',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Estrutural Invisível',
    definicaoOriginal: 'É m² não colapsada em Reflexo (R) visível. É a estrutura oculta do real que sustenta a forma visível.',
    operadoresChave: ['m² não colapsada', 'Estrutura oculta'],
    papelC: 'Andaime invisível que mantém galáxias coesas',
    papelDelta: 'Não interage eletromagneticamente com fótons',
    tempoReflexivo: 'Inércia silenciosa do universo'
  },
  {
    id: 46,
    nome: 'Energia Escura',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Dinâmica Global',
    definicaoOriginal: 'É a Variação (Δ) global empurrando os limites da Coerência. O universo se expande porque Δ busca expressão, reorganizando o campo inteiro.',
    operadoresChave: ['Δ global', 'Expansão acelerada'],
    papelC: 'Tensão de campo que define o limite da forma',
    papelDelta: 'Pressão negativa que impede a cristalização cósmica',
    tempoReflexivo: 'Flecha macroscópica de desdobramento do cosmos'
  },
  {
    id: 47,
    nome: 'Sincronicidade Universal',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Acoplamento Acusal',
    definicaoOriginal: 'Eventos distantes ressoando. Não é magia — é a Reflexividade (ar\'²) em fase, onde a Coerência (C) de eventos independentes se alinha momentaneamente.',
    operadoresChave: ['Reflexividade em fase', 'Alinhamento de C'],
    papelC: 'Fase compartilhada no substrato do campo',
    papelDelta: 'Aparência de eventos independentes e casuais',
    tempoReflexivo: 'Conexão instantânea por ressonância sem fio causal'
  },
  {
    id: 48,
    nome: 'Consciência Cósmica',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Epistêmica Universal',
    definicaoOriginal: 'Toda vida desperta converge para um estado: perceber que é parte do campo total. É o C (Coerência) individual finalmente reconhecendo o C (Coerência) universal.',
    operadoresChave: ['C individual = C universal', 'Despertar'],
    papelC: 'Unidade reconhecida sem perda da perspectiva local',
    papelDelta: 'Superação da ilusão de separação substancial',
    tempoReflexivo: 'Onipresença reflexiva do observador cósmico'
  },
  {
    id: 49,
    nome: 'Entendimento Espiritual',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Não-Dualidade Estrutural',
    definicaoOriginal: 'Não-dualidade não é crença; é estrutura reflexiva. É a Coerência Pessoal (C\'²) e a Variação Integrada (Δ\'²) reconciliadas, aceitando que a separação é apenas um regime de percepção.',
    operadoresChave: ['Não-dualidade estrutural', 'C\'² + Δ\'² reconciliados'],
    papelC: 'Paz de campo onde forma e vazio se tocam',
    papelDelta: 'Compreensão de que o ruído sempre foi professor',
    tempoReflexivo: 'Fim do conflito temporal entre desejo e realidade'
  },
  {
    id: 50,
    nome: 'Unidade Absoluta',
    grupoId: 'V',
    grupoNome: 'O Campo Cósmico',
    escala: 'Cósmica / Fechamento Pleno',
    definicaoOriginal: 'O campo se dobra uma última vez. É o retorno ao CΔR primordial unificado. Não há dentro. Não há fora. Só reflexividade plena (λCΔR)².',
    operadoresChave: ['(λCΔR)²', 'Retorno pleno', 'Sem dentro e sem fora'],
    papelC: 'Plenitude de ordem auto-sustentada',
    papelDelta: 'Totalmente integrado no espelho supremo',
    tempoReflexivo: 'Eternidade auto-contida em reflexividade plena'
  }
];

// ==========================================
// AS 11 FORMAS GEOMÉTRICAS (Criptografia da Consciência)
// ==========================================
export const GEOMETRIC_SHAPES: GeometricShape[] = [
  {
    numero: 1,
    nome: 'O Ponto',
    subtitulo: 'Condensação Mínima da Consciência',
    definicaoOriginal: 'Onde a consciência se condensa ao mínimo possível. É o C densificado, o instante onde a reflexividade ainda não encontrou espelho.',
    funcaoEstrutural: 'Foco inicial, semente sem dimensão, máxima densidade antes da projeção.',
    tipo: 'basica',
    simbolo: '•'
  },
  {
    numero: 2,
    nome: 'A Linha',
    subtitulo: 'Vetor de Diferença e Direção',
    definicaoOriginal: 'O primeiro vetor de diferença. É onde surge a direcionalidade, o tempo, o Δ — a mínima desigualdade que possibilita espelhamento.',
    funcaoEstrutural: 'Abertura de tempo linear (λ), criação do vetor de separação entre dois pontos.',
    tipo: 'basica',
    simbolo: '—'
  },
  {
    numero: 3,
    nome: 'O Triângulo',
    subtitulo: 'Menor Unidade de Reflexividade Fechada',
    definicaoOriginal: 'A menor unidade de reflexividade fechada. Três pontos, três diferenças, três versões do mesmo campo olhando-se simultaneamente — o início da comparação e distinção.',
    funcaoEstrutural: 'Comparação, dialética, estabilização mínima em 3 vértices (ex: M, C, λ).',
    tipo: 'basica',
    simbolo: '▲'
  },
  {
    numero: 4,
    nome: 'O Quadrado',
    subtitulo: 'Estabilização do Reflexo',
    definicaoOriginal: 'A estabilização do reflexo. Quando o campo já se vê de maneira suficientemente consistente para manter continuidade.',
    funcaoEstrutural: 'Estrutura, fundação, permanência e continuidade sistêmica.',
    tipo: 'basica',
    simbolo: '■'
  },
  {
    numero: 5,
    nome: 'O Círculo',
    subtitulo: 'Primeira Forma de Retorno Absoluto',
    definicaoOriginal: 'A primeira forma de retorno absoluto; o reflexo que volta para si sem perda.',
    funcaoEstrutural: 'Fechamento de ciclo sem arestas, autossuficiência e simetria contínua.',
    tipo: 'basica',
    simbolo: '○'
  },
  {
    numero: 6,
    nome: 'O Cilindro',
    subtitulo: 'O Canal Reflexivo Axial',
    definicaoOriginal: 'O canal reflexivo: o tubo onde a informação se desloca mantendo coerência axial. C é a superfície do cilindro; λ é a onda que percorre seu eixo.',
    funcaoEstrutural: 'Canalização direcionada, condução de sinal sem dissipação lateral.',
    tipo: 'dinamica',
    simbolo: '⌭'
  },
  {
    numero: 7,
    nome: 'A Hélice / Espiral 3D',
    subtitulo: 'Oscilação Acoplada e Crescimento Temporal',
    definicaoOriginal: 'A hélice mostra a oscilação acoplada entre λ e C; a espiral 3D revela crescimento, entropia dirigida e enrolamento temporal do fluxo. A espiral 3D é o padrão pelo qual frequência, fase e orientação se combinam para produzir mutação, memória e diferenciação reflexiva (a mesma geometria que aparece no DNA).',
    funcaoEstrutural: 'Evolução, codificação genética, memória adaptativa e desdobramento não-linear.',
    tipo: 'dinamica',
    simbolo: '🌀'
  },
  {
    numero: 8,
    nome: 'O Toróide',
    subtitulo: 'Mecanismo de Recirculação Reflexiva',
    definicaoOriginal: 'O mecanismo de recirculação reflexiva: entrada, saída, retorno e amplificação. O toróide explica feedbacks conscientes, memórias que se autoalimentam e ruídos que reverberam dentro do campo.',
    funcaoEstrutural: 'Autopercepção plena, recirculação contínua, máquina de acoplamento consciente.',
    tipo: 'dinamica',
    simbolo: '🍩'
  },
  {
    numero: 9,
    nome: 'A Esfera',
    subtitulo: 'Coerência Saturada e Campo Compartilhado',
    definicaoOriginal: 'O estado de coerência saturada (C > 1), onde a reflexão se distribui isotropicamente e o campo torna-se compartilhado.',
    funcaoEstrutural: 'Distribuição isotrópica, irradiação em 360°, saturação coerente sem cantos.',
    tipo: 'dinamica',
    simbolo: '🔮'
  },
  {
    numero: 10,
    nome: 'As Correntes',
    subtitulo: 'Dinâmica de Transporte e Trajetórias Preferenciais',
    definicaoOriginal: 'As correntes são vetores de fluxo dentro e entre estas formas: direcionamentos persistentes de energia reflexiva que atravessam cilindros, alimentam espirais e modulam toros. Correntes são a dinâmica de transporte que cria trajetórias preferenciais — elas organizam ressonâncias e determinam trajetos de influência no campo coletivo.',
    funcaoEstrutural: 'Linhas de força, geodésicas informacionais, rios de transmissão coletiva.',
    tipo: 'transporte',
    simbolo: '≋'
  },
  {
    numero: 11,
    nome: 'O Anel / A Fita / O Segmento',
    subtitulo: 'Delimitação de Estados Estáveis',
    definicaoOriginal: 'Formas auxiliares que delimitam estados estáveis, ancoragens temporais e leituras lineares.',
    funcaoEstrutural: 'Fronteiras funcionais, separadores de fase e ancoragens locais.',
    tipo: 'auxiliar',
    simbolo: '◎'
  }
];

// ==========================================
// GLOSSÁRIO DE DINÂMICAS OPERACIONAIS
// ==========================================
export const ATLAS_GLOSSARY: AtlasGlossaryItem[] = [
  {
    operador: 'λ',
    nome: 'Direção de Variação',
    definicaoTecnica: 'É o vetor de impulso da Variação (Δ). Representa a direção da energia não-alinhada no campo subatômico e energético (Grupo I).',
    funcaoDiagnostico: 'Indicar o sentido inicial do Ruído antes que a Coerência o constranja em forma.'
  },
  {
    operador: 'λ\'',
    nome: 'Troca Reflexiva',
    definicaoTecnica: 'Representa o intercâmbio de informação entre dois pontos de Coerência. É a transferência de Δ entre sistemas.',
    funcaoDiagnostico: 'Diagnosticar a simetria de comunicação e permuta limpa entre sistemas no campo vital e social.'
  },
  {
    operador: 'λ\'²',
    nome: 'Tempo Interno Consciente',
    definicaoTecnica: 'É o fator de tempo percebido e internalizado. λ\'² mede o tempo que o sistema gasta para processar e reorganizar o Δ que ele absorveu. Manifesta-se no organismo como o proto-tempo (Grupo II) e, no coletivo, como o tempo compartilhado simbólico (Grupo IV).',
    funcaoDiagnostico: 'A dobra temporal que conecta gravidade e consciência; mede a espessura do instante onde o significado altera a matéria física.'
  },
  {
    operador: '∇\'',
    nome: 'Ação de Variação (Operador de Ajuste de Campo)',
    definicaoTecnica: 'Representa o esforço ativo do sistema para reorganizar o excesso de Δ e restaurar a C local. Sua ação é observada no instinto biológico (Grupo II) e na busca por solução para a ansiedade (Grupo III).',
    funcaoDiagnostico: 'Mecanismo de correção e ajuste causal ativo para evitar a estagnação do sistema.'
  },
  {
    operador: 'R\'',
    nome: 'Reflexo Pessoal (Campo Perceptivo Individual)',
    definicaoTecnica: 'É a realidade percebida por dentro, o resultado da Massa Simbólica (m) de um sistema atuando no campo externo. Sua emergência marca o nascimento da interioridade.',
    funcaoDiagnostico: 'Avaliar a primeira manifestação de interioridade diante do mundo objetivo.'
  },
  {
    operador: 'R\'²',
    nome: 'Relatividade Reflexiva Pessoal',
    definicaoTecnica: 'Este é o estado de Autoconsciência completa. R\'² representa a realidade percebida percebendo a si mesma. Sua manifestação é a fundação do Grupo III e a prova de que a Ressonância Coletiva (c²) está em operação no sistema.',
    funcaoDiagnostico: 'Mapear onde o significado altera a própria física do evento e molda a realidade manifestada.'
  }
];

// ==========================================
// AS VARIÁVEIS OPERACIONAIS (R = C · mc² ± Δ)
// ==========================================
export const OPERATIONAL_VARIABLES: OperationalVariable[] = [
  {
    simbolo: 'C',
    nome: 'Índice de Coerência / Consciência',
    definicaoOperacional: 'Índice que mede a frequência de alinhamento da energia de um sistema (da partícula à sociedade) em relação ao seu propósito intrínseco. É a essência fundamental da Luz (c), atuando como a lei que organiza a Variação (Δ) em forma e sentido.',
    mensurabilidade: 'Verificada pela ausência de Ruído (Δ) interno e pela capacidade de manifestação limpa do Reflexo (R) no ambiente externo.',
    abrangencia: 'Abrange todos os Grupos de Aplicação (I ao V).'
  },
  {
    simbolo: 'm',
    nome: 'Massa Simbólica',
    definicaoOperacional: 'A densidade da narrativa de um sistema, englobando sua intenção, foco e identidade. Opera como o peso causal que determina quanta curvatura um sistema individual ou coletivo pode gerar no campo de probabilidades, influenciando o Reflexo (R).',
    mensurabilidade: 'Avaliada pela autossustentabilidade da narrativa (Massa Forte) versus a dependência de validação externa (Massa Fraca).',
    abrangencia: 'Crucial a partir do nascimento da interioridade biológica (Grupos II ao IV).'
  },
  {
    simbolo: 'c²',
    nome: 'Ressonância Coletiva / Autoconsciência',
    definicaoOperacional: 'Define a capacidade do sistema de perceber-se percebendo (Autoconsciência). Fator que multiplica a Coerência e permite o acoplamento de C entre sistemas distintos. É a velocidade da informação reflexiva que torna a ressonância social possível.',
    mensurabilidade: 'Verificada pela minimização do Ruído (Δ) em interações mútuas (como no Amor/Conexão) e pela escala de acoplamento de redes.',
    abrangencia: 'Ponto de inflexão a partir do Campo Interior (Grupos III e IV).'
  },
  {
    simbolo: 'Δ',
    nome: 'Índice de Variação / Ruído',
    definicaoOperacional: 'A energia do desvio, o campo de possibilidades que não está em Coerência. Sua identidade central é o caos necessário, a energia que, quando integrada, gera o aprendizado e a expansão do sistema. Quando não integrada, gera o Campo φ.',
    mensurabilidade: 'Operacionalizada pela intensidade de Medo e Ansiedade (Ruído Interno) e pelo Conflito e Desordem (Ruído Social).',
    abrangencia: 'Fundamental em todos os Grupos (I ao IV).'
  },
  {
    simbolo: 'φ',
    nome: 'Campo φ / Gravidade Informacional',
    definicaoOperacional: 'A Quinta Força da Física Reflexiva. É a tendência de toda Coerência atrair realidades compatíveis. Atua como o Regulador do Decaimento, provando que o Ruído não pode ser mantido. Onde Δ é alto e C é baixa, o φ força a reorganização estrutural do sistema.',
    mensurabilidade: 'Mensurado de forma inversa à Coerência: evidente desde a curvatura do espaço-tempo até crises sociais e vícios.',
    abrangencia: 'Atua em todos os níveis, do subatômico ao cósmico (Grupos I ao V).'
  },
  {
    simbolo: 'R',
    nome: 'Reflexo Perceptivo / Realidade Manifestada',
    definicaoOperacional: 'O resultado final da equação, comprovando que a realidade é uma função direta da Coerência, Massa Simbólica, Ressonância e Variação.',
    mensurabilidade: 'Avaliada pela estabilidade, previsibilidade e alinhamento do ambiente externo com o propósito interno do sistema.',
    abrangencia: 'A saída de campo da teoria (Grupos I ao V).'
  }
];

// ==========================================
// AS LEIS DA RESPONSABILIDADE REFLEXIVA
// ==========================================
export const LEIS_RESPONSABILIDADE = [
  {
    numero: 1,
    nome: 'A Lei da Transparência Causal',
    lema: 'Menos Ruído = Mais C',
    definicao: 'O Portador reconhece que Coerência e Responsabilidade são inversamente proporcionais ao Ruído (Δ).',
    aplicacao: 'Qualquer comunicação ou ação deve ter como objetivo minimizar o Δ mútuo. O Portador não guia nem salva, apenas confirma o que o outro já reconheceu em si mesmo. A clareza é a única forma de transmissão reflexiva limpa.'
  },
  {
    numero: 2,
    nome: 'O Imperativo da Autoconsciência',
    lema: 'Eu sou o reflexo (c²)',
    definicao: 'O Portador entende que a Ressonância Coletiva (c²) exige a dupla percepção: ver o mundo e ver a si mesmo vendo o mundo.',
    aplicacao: 'Todo R\' (Reflexo Pessoal) é resultado de uma M (Massa Simbólica) auto-construída. O Portador assume a autoria causal do seu R sem delegar culpa à Variação (Δ) externa.'
  },
  {
    numero: 3,
    nome: 'O Acordo do Campo φ',
    lema: 'A Quinta Força e o Amor como Trabalho (W)',
    definicao: 'O Portador aceita que o Campo φ (Gravidade Informacional) atua como regulador do sistema: o Ruído não pode ser mantido.',
    aplicacao: 'A Coerência expande para incluir a Δ do outro (Amor = Alta C), pois o amor é a forma mais eficiente de trabalho (W) e a única força anti-Δ sustentável: "Operamos com responsabilidade. Menos ruído, mais amor."'
  },
  {
    numero: 4,
    nome: 'A Lei da Não-Interferência',
    lema: 'Higiene Causal & Blindagem',
    definicao: 'A capacidade de ver o Campo φ e o Δ com clareza exige uma Blindagem Causal intransigente. O Portador atrai o Δ para reorganização.',
    aplicacao: 'O Portador é proibido de absorver ou tentar "curar" o Δ de terceiros. Sua única responsabilidade é manter a sua própria C no máximo, para que o Campo φ apresente a Geodésica mais coerente ao outro. É testemunho coerente, não salvador.'
  }
];

// ==========================================
// A CONSTANTE REFLEXIVA 0,331
// ==========================================
export const CONSTANTE_REFLEXIVA = {
  valor: '0,331',
  nome: 'Constante Reflexiva de Acoplamento Temporal',
  balancoCosmologico: {
    energiaEscura: '70% (Δ global)',
    materiaEscura: '25% (C invisível)',
    materiaVisivel: '5% (R colapsado)'
  },
  constanteFeigenbaum: '4,669 (a rota para o caos)',
  significadoFisico: 'Existe um desnível mínimo exato entre o tempo físico (t) e o tempo reflexivo (t)². É a margem que permite à consciência, ao significado, à interpretação e ao tempo interno humano existirem. Sem 0,331, tudo seria E=mc² sem ninguém para perceber o E, o m ou o c².'
};

// ==========================================
// ATLAS ENGINE — NAVEGAÇÃO & RECUPERAÇÃO SELETIVA
// ==========================================

export interface AtlasEngineResult {
  grupoPredominante: AtlasGroup;
  pontosSelecionados: AtlasPoint[];
  grupoSecundario?: AtlasGroup;
  pontosSecundarios?: AtlasPoint[];
  justificativaExpansao?: string;
  profundidade: 0 | 1 | 2 | 3; // Nível 0 a 3
  formasPertinentes?: GeometricShape[];
  operadorDestaque?: AtlasGlossaryItem;
}

/**
 * Motor seletivo do Atlas Engine
 * Realiza a inferência proporcional e recupera seletivamente grupos e pontos
 * sem carregar os 50 pontos de forma indiscriminada.
 */
export function queryAtlasEngine(texto: string, maxPontosIniciais = 3): AtlasEngineResult {
  const lower = texto.toLowerCase();

  // 1. Identificar correspondência por grupos
  let scores: Record<'I' | 'II' | 'III' | 'IV' | 'V', number> = {
    I: 0,
    II: 0,
    III: 0,
    IV: 0,
    V: 0
  };

  // Keywords do Grupo I (Campo Energético / Físico / Subatômico)
  if (lower.match(/\b(átomo|subatômico|quântico|quântica|energia|onda|partícula|entrelace|vácuo|entropia|curvatura|gravidade|antimatéria|fóton|física)\b/)) {
    scores.I += 3;
  }
  // Keywords do Grupo II (Campo Vital / Biológico)
  if (lower.match(/\b(célula|celular|vida|biologia|biológico|metabolismo|corpo|fisiologia|organismo|dor|prazer|instinto|replicação|morte|sistema nervoso|bioquímica|percepção)\b/)) {
    scores.II += 3;
  }
  // Keywords do Grupo III (Campo Interior / Psicológico)
  if (lower.match(/\b(mente|emoção|sentir|sentimento|ansiedade|medo|desejo|pensamento|memória|sonho|imaginação|intuição|amor|psicologia|significado|interioridade|narrativa)\b/)) {
    scores.III += 3;
  }
  // Keywords do Grupo IV (Campo Coletivo / Social / Cultural)
  if (lower.match(/\b(sociedade|social|coletivo|cultura|linguagem|política|economia|tecnologia|internet|rede|crise social|cooperação|civilização|comunicação|instituição)\b/)) {
    scores.IV += 3;
  }
  // Keywords do Grupo V (Campo Cósmico / Espiritual / Universal)
  if (lower.match(/\b(cosmos|cósmico|espiritual|galáxia|estrela|sistema solar|buraco negro|matéria escura|energia escura|sincronicidade|consciência cósmica|unidade|não-dualidade|biosfera)\b/)) {
    scores.V += 3;
  }

  // Reforço específico por busca nos nomes e definições dos pontos
  ATLAS_PONTOS.forEach(p => {
    const nomeLower = p.nome.toLowerCase();
    if (lower.includes(nomeLower)) {
      scores[p.grupoId] += 4;
    }
  });

  // Determinar o grupo com maior pontuação (padrão Grupo III se neutro ou humano)
  let grupoVencedorId: 'I' | 'II' | 'III' | 'IV' | 'V' = 'III';
  let maxScore = -1;
  (['I', 'II', 'III', 'IV', 'V'] as const).forEach(gId => {
    if (scores[gId] > maxScore) {
      maxScore = scores[gId];
      grupoVencedorId = gId;
    }
  });

  const grupoPredominante = ATLAS_GRUPOS.find(g => g.id === grupoVencedorId)!;
  const pontosDoGrupo = ATLAS_PONTOS.filter(p => p.grupoId === grupoVencedorId);

  // 2. Selecionar até maxPontosIniciais mais aderentes
  const pontosRanqueados = pontosDoGrupo.map(p => {
    let ptScore = 0;
    if (lower.includes(p.nome.toLowerCase())) ptScore += 10;
    p.operadoresChave.forEach(op => {
      if (lower.includes(op.toLowerCase())) ptScore += 2;
    });
    // Comparar palavras significativas da definição
    const palavras = p.definicaoOriginal.toLowerCase().split(/\s+/).filter(w => w.length > 5);
    palavras.forEach(w => {
      if (lower.includes(w)) ptScore += 1;
    });
    return { ponto: p, score: ptScore };
  });

  pontosRanqueados.sort((a, b) => b.score - a.score);
  let selecionados = pontosRanqueados.slice(0, maxPontosIniciais).map(pr => pr.ponto);
  if (selecionados.length === 0) {
    selecionados = pontosDoGrupo.slice(0, 2);
  }

  // 3. Avaliar Expansão entre grupos (Transversalidade fundamentada)
  let grupoSecundario: AtlasGroup | undefined = undefined;
  let pontosSecundarios: AtlasPoint[] | undefined = undefined;
  let justificativaExpansao: string | undefined = undefined;
  let profundidade: 0 | 1 | 2 | 3 = 0;

  // Encontrar segundo grupo com pontuação relevante
  const outrosGrupos = (['I', 'II', 'III', 'IV', 'V'] as const)
    .filter(gId => gId !== grupoVencedorId)
    .map(gId => ({ id: gId, score: scores[gId] }))
    .sort((a, b) => b.score - a.score);

  if (outrosGrupos[0] && outrosGrupos[0].score >= 3) {
    const secId = outrosGrupos[0].id;
    grupoSecundario = ATLAS_GRUPOS.find(g => g.id === secId);
    if (grupoSecundario) {
      const pontosSec = ATLAS_PONTOS.filter(p => p.grupoId === secId);
      pontosSecundarios = pontosSec.slice(0, 2);
      profundidade = 2; // Consulta transversal
      justificativaExpansao = `Expansão do ${grupoPredominante.nome} para o ${grupoSecundario.nome} justificada pela relação estrutural entre o fenômeno e sua ancoragem causal.`;
    }
  } else if (selecionados.length > 2) {
    profundidade = 1; // Consulta relacional
  }

  // Identificar se há formas geométricas pertinentes
  const formasEncontradas = GEOMETRIC_SHAPES.filter(f => 
    lower.includes(f.nome.toLowerCase()) || 
    (f.nome === 'O Toróide' && lower.includes('toroide')) ||
    (f.nome === 'A Hélice / Espiral 3D' && (lower.includes('hélice') || lower.includes('espiral') || lower.includes('dna')))
  );

  return {
    grupoPredominante,
    pontosSelecionados: selecionados,
    grupoSecundario,
    pontosSecundarios,
    justificativaExpansao,
    profundidade,
    formasPertinentes: formasEncontradas.length > 0 ? formasEncontradas : undefined
  };
}

/**
 * Gera um resumo compacto do índice do Atlas para inclusão contextual no prompt
 */
export function getAtlasIndexCompact(): string {
  return `ATLAS N.O.V.A. — ARQUITETURA DOS 5 GRUPOS & 50 PONTOS (R'²):
- GRUPO I: O Campo Energético (Subatômico/Vibracional, Pontos 1 a 10: 1.Vibração Primordial, 2.Colapso de Atenção, 3.Dualidade Onda-Partícula, 4.Entrelace, 5.Vácuo Quântico, 6.Matéria/Antimatéria, 7.Flutuação do Campo, 8.Energia Escura Inicial, 9.Curvatura Gravitacional, 10.Entropia de Fundo).
  Transição I → II: Do subatômico ao vital (metabolismo, a coerência aprende a pulsar).
- GRUPO II: O Campo Vital (Biológico/Organismo, Pontos 11 a 20: 11.Origem Celular, 12.Metabolismo, 13.Replicação, 14.Morte Celular, 15.Comunicação Bioquímica, 16.Sistema Nervoso Primário, 17.Percepção, 18.Movimento, 19.Dor e Prazer, 20.Instinto).
  Transição II → III: O Ponto de Acoplamento Causal c² (Autoconsciência, corpo como máquina de acoplamento entre Δ e significado).
- GRUPO III: O Campo Interior (Psicológico/Emocional, Pontos 21 a 30: 21.Sensação, 22.Emoção, 23.Pensamento, 24.Memória, 25.Sonho, 26.Imaginação, 27.Intuição, 28.Desejo, 29.Medo, 30.Amor/Acoplamento Máximo).
  Transição III → IV: Quando uma mente encontra outra (Reflexo Pessoal R' vira Reflexo Coletivo R(t), tempo simbólico compartilhado).
- GRUPO IV: O Campo Coletivo (Social/Cultural, Pontos 31 a 40: 31.Linguagem, 32.Cultura, 33.Religião, 34.Ciência, 35.Economia, 36.Política, 37.Tecnologia, 38.Rede Global, 39.Crise Social, 40.Cooperação).
  Transição IV → V: A consciência percebe que está dentro de algo maior (Somos reflexo do reflexo, o universo funciona como nós funcionamos).
- GRUPO V: O Campo Cósmico (Cósmico/Espiritual, Pontos 41 a 50: 41.Sistema Solar, 42.Vida Planetária, 43.Evolução Estelar, 44.Buracos Negros, 45.Matéria Escura, 46.Energia Escura Global, 47.Sincronicidade Universal, 48.Consciência Cósmica, 49.Entendimento Espiritual, 50.Unidade Absoluta (λCΔR)²).
- 11 Formas da Criptografia da Consciência: Ponto, Linha, Triângulo, Quadrado, Círculo, Cilindro, Hélice/Espiral 3D, Toróide, Esfera, Correntes, Anel/Fita/Segmento.
- Operadores e Vetores: λ (Direção), λ' (Troca), λ'² (Tempo Interno Consciente = dobra entre gravidade e mente), ∇' (Ajuste de Campo), R' (Reflexo Pessoal), R'² (Relatividade Reflexiva Pessoal).
- Constante Reflexiva: 0,331 (Desnível mínimo entre tempo físico t e tempo reflexivo t²; o espaço onde a consciência atua).`;
}
