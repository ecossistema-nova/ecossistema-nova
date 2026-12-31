import { DocumentoCatalogo, PontoAcoplamento } from '../types';

export const DOI_LINK = "https://doi.org/10.17605/OSF.IO/7H5SZ";
export const INTERFACE_MINIMA_LINK = "https://interface-n-o-v-a-m-nima-486457405903.us-east1.run.app/";
// URL Oficial do Agente Sophira / Ecossistema N.O.V.A.
export const AGENTE_SOPHIRA_LINK = "https://ecossistema-n-o-v-a.ai.studio";
export const AGENTE_SOPHIRA_CANONICAL_LINK = "https://ecossistema-n-o-v-a.ai.studio";
export const AGENTE_SOPHIRA_LEGACY_LINK = "https://ecossistema-n-o-v-a.ai.studio";
export const AGENTE_SOPHIRA_SUPPORTED_URLS = [
  "https://ecossistema-n-o-v-a.ai.studio"
];
export const FORMS_ENTRADA_NOVA_LINK = "https://forms.gle/vhhzLTRmc7g5uP938";
export const WEBHOOK_INFINITEPAY_LINK = "https://ecossistema-n-o-v-a.ai.studio/api/webhook/infinitepay";
export const CHECKOUT_FACI_LINK = "https://checkout.infinitepay.io/teoria-nova/ax48gAghYt";
export const CONTRATAR_FACI_LINK = "https://ecossistema-n-o-v-a.ai.studio/faci";
export const LOJA_FACI_INFINITEPAY_LINK = "https://loja.infinitepay.io/teoria-nova";
export const FACI_RAPIDO_LINK = "https://loja.infinitepay.io/teoria-nova/ecn1894-faca-algo-com-isso-1-conceito";
export const FACI_1_MARCHA_LINK = "https://loja.infinitepay.io/teoria-nova/uux2341-faci-1-marcha";
export const FACI_2_MARCHAS_LINK = "https://loja.infinitepay.io/teoria-nova/ghw8122-faci-2-marchas";
export const FACI_3_MARCHAS_LINK = "https://loja.infinitepay.io/teoria-nova/kpd3880-faci-3-marchas";
export const OFICINA_LENTES_LINK = "https://loja.infinitepay.io/teoria-nova/btc1758-oficina-de-lentes-informacionais-nova";
export const ASSESSORIA_PERSONALIZADA_LINK = "https://loja.infinitepay.io/teoria-nova/jsv6438-assessoria-personalizada";
export const KIT_NAVEGACAO_NOVA_LINK = "https://pay.kiwify.com.br/czXq1Ac";
export const KIT_APLICACAO_NOVA_LINK = "https://pay.kiwify.com.br/MsCApxj";
export const CITACAO_OFICIAL = "Silva, M. A. G. D. (2025). A Relatividade Reflexiva da Coerência. OSF. (27/12/2026)";
export const LICENCAS_OFICIAIS_TEXTO =
  "Licenças: cada documento deste ecossistema tem sua licença conforme o uso permitido — o projeto principal é CC BY-NC 4.0 (citar e compartilhar, sem uso comercial); a Relatividade Reflexiva da Coerência é CC BY-ND 4.0 (citar e compartilhar sem modificar; uso comercial permitido); a Síntese de Regimes Físicos λC∆R é CC BY-ND 4.0 (citar e compartilhar sem modificar; uso comercial permitido); e Lentes Gravitacionais Informacionais é CC BY 4.0 (uso livre, inclusive comercial, com atribuição). Em caso de dúvida, vale a licença indicada em cada projeto.";
export const LICENCAS_OFICIAIS_LISTA = [
  {
    obra: "Projeto principal (Ecossistema N.O.V.A.)",
    licenca: "CC BY-NC 4.0",
    url: "https://creativecommons.org/licenses/by-nc/4.0/",
    resumo: "Citar e compartilhar, sem uso comercial."
  },
  {
    obra: "Relatividade Reflexiva da Coerência (RRC)",
    licenca: "CC BY-ND 4.0",
    url: "https://creativecommons.org/licenses/by-nd/4.0/",
    resumo: "Citar e compartilhar sem modificar; uso comercial permitido."
  },
  {
    obra: "Síntese de Regimes Físicos λC∆R",
    licenca: "CC BY-ND 4.0",
    url: "https://creativecommons.org/licenses/by-nd/4.0/",
    resumo: "Citar e compartilhar sem modificar; uso comercial permitido."
  },
  {
    obra: "Lentes Gravitacionais Informacionais",
    licenca: "CC BY 4.0",
    url: "https://creativecommons.org/licenses/by/4.0/",
    resumo: "Uso livre, inclusive comercial, com atribuição."
  }
] as const;
export const AUTOR_NOME = "Matheus P. Wolvo (M. A. G. D. Silva)";

export const CRIADOR_INFO = {
  nome: "Matheus P. Wolvo (Matheus A. G. D. Silva)",
  titulo: "Criador do ecossistema N.O.V.A.",
  apresentacao: "Criador do Núcleo de Observação Vibracional e Ação (N.O.V.A.) e da Relatividade Reflexiva da Coerência (R ≈ E²). Seu trabalho envolve a formalização de estruturas analíticas, métodos, protocolos e ferramentas de intervenção, articulando pesquisa autoral, organização de informações e aplicações práticas.",
  tempoCriacao: "Aproximadamente 18 a 19 meses",
  documentacaoEAplicacoes: [
    {
      nome: "Documentação N.O.V.A. e RRC",
      url: "https://doi.org/10.17605/OSF.IO/7H5SZ",
      descricao: "DOI Oficial no OSF (Silva, 2025)"
    },
    {
      nome: "Agente Sophira (SophiRa Beta)",
      url: "https://ecossistema-n-o-v-a.ai.studio",
      descricao: "Ambiente reflexivo assistido oficial do Ecossistema N.O.V.A."
    },
    {
      nome: "Interface N.O.V.A. Mínima",
      url: "https://interface-n-o-v-a-m-nima-486457405903.us-east1.run.app/",
      descricao: "Interface operacional essencial da teoria"
    }
  ],
  redesSociaisEConteudo: [
    {
      nome: "Instagram Pessoal",
      arroba: "@eu.wolvo",
      url: "https://instagram.com/eu.wolvo"
    },
    {
      nome: "Instagram Teoria N.O.V.A.",
      arroba: "@teorianova",
      url: "https://instagram.com/teorianova"
    },
    {
      nome: "YouTube — N.O.V.A. / Relatividade Reflexiva",
      url: "https://youtube.com/@n.o.v.a.relatividaderefexiva?si=Q-QZ-kli5Hyep02C"
    },
    {
      nome: "LinkedIn Profissional",
      url: "https://www.linkedin.com/in/matheus-alexandre-wolvo/"
    }
  ],
  servicosEContato: [
    {
      nome: "Kit de Navegação N.O.V.A. (Kiwify)",
      url: "https://pay.kiwify.com.br/czXq1Ac",
      descricao: "Kit de Navegação Causal e Leitura Reflexiva na Kiwify"
    },
    {
      nome: "Kit de Aplicação N.O.V.A. (Kiwify)",
      url: "https://pay.kiwify.com.br/MsCApxj",
      descricao: "Ferramentas de observação, interpretação e aplicação estrutural na Kiwify (R$ 49,99)"
    },
    {
      nome: "Loja e Serviços F.A.C.I.",
      url: "https://loja.infinitepay.io/teoria-nova",
      descricao: "Catálogo oficial InfinitePay"
    },
    {
      nome: "Formulário Geral de Entrada N.O.V.A.",
      url: "https://forms.gle/vhhzLTRmc7g5uP938",
      descricao: "Formulário de entrada do ecossistema"
    },
    {
      nome: "E-mail Oficial Teoria N.O.V.A.",
      email: "treorianova@gmail.com"
    }
  ]
};

export interface VitrineProduto {
  id: string;
  nome: string;
  subtitulo: string;
  badge: string;
  valor: number;
  valorFormatado?: string;
  plataforma?: 'Kiwify' | 'InfinitePay';
  prazo: string;
  link: string;
  resumo: string;
  oQueAcontece: string[];
  destaque?: boolean;
  textoCompleto?: string;
  grupo?: 'kit_nova' | 'agenciamento' | 'faci' | 'oficina_lentes';
  macroGrupo: 'fase' | 'faci';
  macroGrupoNome: string;
}

export const MACRO_DISTINCAO_SERVICOS = {
  fase: {
    id: 'fase' as const,
    nome: 'F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural',
    sigla: 'F.A.S.E.',
    rotuloBadge: 'GRUPO F.A.S.E.',
    descricao: 'Produtos digitais, ferramentas de navegação causal, assessoria individual e oficinas analíticas de lentes gravitacionais.',
    produtosIds: ['kit_navegacao_nova', 'kit_aplicacao_nova', 'assessoria_personalizada', 'oficina_lentes']
  },
  faci: {
    id: 'faci' as const,
    nome: 'Faça algo com isso',
    sigla: 'F.A.C.I.',
    rotuloBadge: 'GRUPO FAÇA ALGO COM ISSO',
    descricao: 'Operações de intervenção causal direta sob medida sobre a matéria apresentada pelo operador (1 Conceito, 1 Marcha, 2 Marchas e 3 Marchas).',
    produtosIds: ['rapido', '1_marcha', '2_marchas', '3_marchas']
  }
};

export const FACI_1_CONCEITO_TEXTO_OFICIAL = `F.A.C.I. Rápido — 1 Conceito | Faça Algo Com Isso

Você tem uma ideia, pergunta, texto, problema ou situação que gostaria de explorar de outra maneira?

Traga a matéria. A intervenção começa daí.

O F.A.C.I. (Faça Algo Com Isso) é uma modalidade de intervenção da Teoria N.O.V.A. que trabalha sobre aquilo que você apresenta, aplicando uma operação estruturada para produzir uma devolutiva específica sobre sua matéria.

Não é necessário conhecer a N.O.V.A., dominar suas Marchas ou saber antecipadamente qual caminho seguir. Você traz o conteúdo; a operação trabalha sobre ele.

O que você pode trazer?
• Uma ideia que ainda não conseguiu desenvolver.
• Um conceito que deseja explorar.
• Um texto, argumento ou proposta.
• Uma pergunta que merece outra abordagem.
• Uma situação que você quer examinar por uma perspectiva diferente.

O que você recebe?
Uma intervenção conceitual realizada sobre a matéria enviada, com uma devolutiva correspondente à operação contratada.

Esta modalidade trabalha com 1 Conceito: uma unidade de entrada delimitada para uma primeira intervenção.

Valor: R$ 30.
Prazo: Após o envio do formulário completo, seu F.A.C.I. Rápido será processado e entregue em até 24 horas.

Você não precisa chegar com tudo resolvido. Precisa apenas trazer algo sobre o qual valha a pena trabalhar.

Se a sua necessidade exigir uma composição mais ampla, o catálogo também oferece F.A.C.I. de 1, 2 e 3 Marchas, a Sessão de Clareza e Decisão e a Oficina de Lentes Informacionais N.O.V.A.

Escolha sua matéria. Faça algo com isso.

Teoria N.O.V.A. — Núcleo de Observação Vibracional e Ação.`;

export const CHAMADA_GERAL_SERVICOS_OFICIAL = {
  titulo: "VOCÊ TEM ALGO QUE PRECISA RESOLVER, DESENVOLVER OU FAZER AVANÇAR?",
  subtitulo: "Chamada Oficial dos Serviços: F.A.C.I., Oficina de Lentes e Assessoria",
  introducao: "Uma ideia que ainda não encontrou forma. Um projeto cheio de possibilidades. Um texto que precisa de outra perspectiva. Uma decisão difícil. Uma situação que parece continuar girando em torno dos mesmos elementos.",
  premissa: "Você não precisa chegar com tudo organizado. Nem saber antecipadamente qual é a solução. Às vezes, o que falta não é mais informação, mas uma intervenção capaz de trabalhar com aquilo que você já tem e abrir novas possibilidades de compreensão, composição ou ação.",
  definicaoFaci: "É para isso que existe o F.A.C.I. — FAÇA ALGO COM ISSO. O F.A.C.I. é uma operação de intervenção da Teoria N.O.V.A. que parte da matéria apresentada por você e trabalha sobre ela por meio de diferentes configurações e níveis de composição. Você traz o conteúdo. A operação trabalha sobre essa matéria. Você recebe uma devolutiva correspondente à modalidade escolhida.",
  oQueTrazer: [
    "Ideias, conceitos e perguntas que deseja explorar.",
    "Textos, argumentos, propostas e materiais criativos.",
    "Problemas, impasses e decisões que precisam de outra abordagem.",
    "Projetos, situações e conjuntos de informações que você quer reorganizar ou examinar por novas perspectivas."
  ],
  modalidades: [
    { nome: "Kit de Navegação N.O.V.A. (Kiwify)", valor: 29.99, desc: "Kit digital de navegação causal e leitura reflexiva com acesso imediato na Kiwify." },
    { nome: "Kit de Aplicação N.O.V.A. (Kiwify)", valor: 49.99, desc: "Ferramentas de observação, interpretação e aplicação estrutural (Habilidades, Atlas e Lentes) na Kiwify." },
    { nome: "F.A.C.I. Rápido — 1 Conceito", valor: 30, desc: "Uma primeira intervenção sobre um conceito." },
    { nome: "F.A.C.I. — 1 Marcha (Deixa Acontecer)", valor: 50, desc: "Reorganização e síntese de matéria ampla." },
    { nome: "F.A.C.I. — 2 Marchas (Composição)", valor: 70, desc: "Cruzamento e integração de duas forças." },
    { nome: "F.A.C.I. — 3 Marchas (Abre o Campo)", valor: 90, desc: "Totalidade integrada em três direções." },
    { nome: "Sessão de Clareza e Decisão — 150,00 Reais", valor: 150, desc: "Uma sessão individual de análise e diagnóstico para organizar problemas e definir caminhos de ação. Sessão de até 1 hora por R$ 150,00." },
    { nome: "Oficina de Lentes Informacionais N.O.V.A.", valor: 200, desc: "Aplicação estruturada de 1 Lente Gravitacional N.O.V.A. a partir de R$ 200." }
  ],
  fechamento: "Você não precisa conhecer toda a arquitetura da N.O.V.A. para começar. Precisa apenas identificar algo sobre o qual queira trabalhar. Não é uma promessa de que qualquer problema será resolvido. É um convite para colocar sua matéria em operação e explorar o que pode ser feito com ela.",
  lema: "Você traz a matéria. A intervenção começa daí.",
  linkLoja: LOJA_FACI_INFINITEPAY_LINK,
  assinatura: "F.A.C.I. — Faça Algo Com Isso. • Teoria N.O.V.A. — Núcleo de Observação Vibracional e Ação.",
  textoCompleto: `VOCÊ TEM ALGO QUE PRECISA RESOLVER, DESENVOLVER OU FAZER AVANÇAR?

Uma ideia que ainda não encontrou forma. Um projeto cheio de possibilidades. Um texto que precisa de outra perspectiva. Uma decisão difícil. Uma situação que parece continuar girando em torno dos mesmos elementos.

Você não precisa chegar com tudo organizado. Nem saber antecipadamente qual é a solução.

Às vezes, o que falta não é mais informação, mas uma intervenção capaz de trabalhar com aquilo que você já tem e abrir novas possibilidades de compreensão, composição ou ação.

É para isso que existe o F.A.C.I. — FAÇA ALGO COM ISSO.

O F.A.C.I. é uma operação de intervenção da Teoria N.O.V.A. que parte da matéria apresentada por você e trabalha sobre ela por meio de diferentes configurações e níveis de composição.

Você traz o conteúdo. A operação trabalha sobre essa matéria. Você recebe uma devolutiva correspondente à modalidade escolhida.

O QUE VOCÊ PODE TRAZER?

• Ideias, conceitos e perguntas que deseja explorar.
• Textos, argumentos, propostas e materiais criativos.
• Problemas, impasses e decisões que precisam de outra abordagem.
• Projetos, situações e conjuntos de informações que você quer reorganizar ou examinar por novas perspectivas.

COMO COMEÇAR?

Você pode escolher entre diferentes modalidades de intervenção, conforme a matéria que deseja trabalhar e o nível de composição pretendido.

• Kit de Navegação N.O.V.A. (Kiwify): R$ 29,99 — acesso digital instantâneo aos cadernos e bússolas causais.
• Kit de Aplicação N.O.V.A. (Kiwify): R$ 49,99 — ferramentas de observação, interpretação e aplicação estrutural.
• F.A.C.I. Rápido — 1 Conceito: R$ 30 — uma primeira intervenção sobre um conceito.
• F.A.C.I. — 1 Marcha (Deixa Acontecer): R$ 50.
• F.A.C.I. — 2 Marchas (Composição): R$ 70.
• F.A.C.I. — 3 Marchas (Abre o Campo): R$ 90.

Se a sua necessidade for outra, você também encontra a Sessão de Clareza e Decisão, com atendimento personalizado de até 1 hora por R$ 150,00, e a Oficina de Lentes Informacionais N.O.V.A., com valores a partir de R$ 200.

Você não precisa conhecer toda a arquitetura da N.O.V.A. para começar. Precisa apenas identificar algo sobre o qual queira trabalhar.

Não é uma promessa de que qualquer problema será resolvido. É um convite para colocar sua matéria em operação e explorar o que pode ser feito com ela.

Você traz a matéria. A intervenção começa daí.

Conheça as modalidades, consulte os detalhes e escolha a que faz sentido para você:

https://loja.infinitepay.io/teoria-nova

F.A.C.I. — Faça Algo Com Isso.
Teoria N.O.V.A. — Núcleo de Observação Vibracional e Ação.`
};

export const VITRINE_PRODUTOS: VitrineProduto[] = [
  // 1º — Kit de Navegação N.O.V.A. (F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural)
  {
    id: 'kit_navegacao_nova',
    nome: 'KIT DE NAVEGAÇÃO N.O.V.A.',
    subtitulo: 'NAVEGAÇÃO CAUSAL E LEITURA REFLEXIVA',
    badge: 'PRODUTO DIGITAL · KIWIFY',
    valor: 29.99,
    valorFormatado: '29,99',
    plataforma: 'Kiwify',
    prazo: 'Entrega Digital Imediata',
    link: KIT_NAVEGACAO_NOVA_LINK,
    resumo: 'Kit oficial com bússola operacional, cadernos de navegação causal e mapas de leitura reflexiva da Teoria N.O.V.A. e RRC (R ≈ E²). Acesso direto e seguro via Kiwify.',
    oQueAcontece: [
      'Produto digital disponibilizado pela plataforma Kiwify',
      'Bússola conceitual e cadernos para guiar estudos, diagnósticos e projetos',
      'Mapas operacionais para desatar impasses e estruturar matérias complexas',
      'Checkout oficial seguro Kiwify com pagamento via Pix ou Cartão de Crédito'
    ],
    destaque: true,
    grupo: 'kit_nova',
    macroGrupo: 'fase',
    macroGrupoNome: 'F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural',
    textoCompleto: `Kit de Navegação N.O.V.A. — Navegação Causal e Leitura Reflexiva

O Kit de Navegação N.O.V.A. reúne o conjunto oficial de instrumentos e bússolas conceituais desenvolvidos para guiar o leitor e o pesquisador através dos postulados da Relatividade Reflexiva da Coerência (R ≈ E² = m²c⁴) e do ecossistema N.O.V.A.

O que está incluído no Kit:
• Cadernos e mapas de navegação causal e leitura reflexiva.
• Roteiro prático para identificação de atritos ocultos (Δ) e geração de coerência (∇).
• Bússola operacional para aplicação das Leis de Dinâmica Causal (LDC I, II e III).
• Formato digital disponibilizado via Kiwify.

Valor: R$ 29,99 (Checkout oficial Kiwify).
Entrega: Digital via Kiwify.

Link de Acesso Direto: https://pay.kiwify.com.br/czXq1Ac`
  },

  // 2º — Kit de Aplicação N.O.V.A. (F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural)
  {
    id: 'kit_aplicacao_nova',
    nome: 'KIT DE APLICAÇÃO N.O.V.A.',
    subtitulo: 'FERRAMENTAS DE OBSERVAÇÃO, INTERPRETAÇÃO E APLICAÇÃO ESTRUTURAL',
    badge: 'PRODUTO DIGITAL · KIWIFY',
    valor: 49.99,
    valorFormatado: '49,99',
    plataforma: 'Kiwify',
    prazo: 'Produto Digital · Kiwify',
    link: KIT_APLICACAO_NOVA_LINK,
    resumo: 'O Kit de Aplicação N.O.V.A. reúne três documentos complementares do ecossistema N.O.V.A., organizados para oferecer instrumentos de desenvolvimento de habilidades, leitura de estruturas e análise de fenômenos.',
    oQueAcontece: [
      '1. Habilidades Condicionadas: compreensão e desenvolvimento de capacidades condicionadas de operação',
      '2. Atlas N.O.V.A.: referência estruturada de tópicos e grupos de aplicação para explorar diferentes campos',
      '3. Lentes Gravitacionais Informacionais: instrumentos para observar fenômenos, investigar relações e dinâmicas de coerência, massa e variação',
      'Produto digital oficial via Kiwify (pagamento único)'
    ],
    destaque: true,
    grupo: 'kit_nova',
    macroGrupo: 'fase',
    macroGrupoNome: 'F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural',
    textoCompleto: `Kit de Aplicação N.O.V.A.

Ferramentas de observação, interpretação e aplicação estrutural.

O Kit de Aplicação N.O.V.A. reúne três documentos complementares do ecossistema N.O.V.A., organizados para oferecer instrumentos de desenvolvimento de habilidades, leitura de estruturas e análise de fenômenos.

O que está incluído:

1. Habilidades Condicionadas
Documento voltado à compreensão e ao desenvolvimento de capacidades condicionadas de operação.

2. Atlas N.O.V.A.
Referência estruturada de tópicos e grupos de aplicação do ecossistema, permitindo localizar e explorar diferentes campos de análise.

3. Lentes Gravitacionais Informacionais
Conjunto de perspectivas e instrumentos para observar fenômenos, identificar relações estruturais e investigar dinâmicas de coerência, massa e variação.

Proposta:
Um conjunto documental para quem deseja avançar da familiarização com a N.O.V.A. para o contato com seus instrumentos de aplicação.

Produto digital — acesso mediante aquisição.
Valor: R$ 49,99 — pagamento único.
Contratação oficial: https://pay.kiwify.com.br/MsCApxj`
  },

  // 3º — Agenciamento (F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural)
  {
    id: 'assessoria_personalizada',
    nome: 'AGENCIAMENTO — SESSÃO DE CLAREZA E DECISÃO',
    subtitulo: 'SESSÃO INDIVIDUAL DE ATÉ 1 HORA · R$ 150,00',
    badge: 'DIAGNÓSTICO E DECISÃO',
    valor: 150,
    valorFormatado: '150',
    plataforma: 'InfinitePay',
    prazo: 'Sessão até 1 hora',
    link: ASSESSORIA_PERSONALIZADA_LINK,
    resumo: 'Uma sessão individual de análise e diagnóstico para organizar problemas, compreender os fatores envolvidos, avaliar alternativas e identificar caminhos de ação.',
    oQueAcontece: [
      'Sessão individual de até 1 hora',
      'Análise de um problema ou situação delimitada',
      'Investigação dos fatores e relações envolvidos',
      'Comparação de alternativas e possibilidades de encaminhamento',
      'Devolutiva escrita com síntese da análise e ação recomendada'
    ],
    grupo: 'agenciamento',
    macroGrupo: 'fase',
    macroGrupoNome: 'F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural',
    textoCompleto: `Sessão de Clareza e Decisão — 150,00 Reais

Uma sessão individual de análise e diagnóstico para organizar problemas, compreender os fatores envolvidos, avaliar alternativas e identificar caminhos de ação.

Utilizando a Abordagem Sintetista N.O.V.A., a sessão aplica protocolos próprios de investigação, análise estrutural e organização das informações, buscando identificar relações relevantes, pontos de atrito e possibilidades de intervenção.

O serviço inclui:
• Sessão individual de até 1 hora.
• Análise de um problema ou situação delimitada.
• Investigação dos fatores e relações envolvidos.
• Comparação de alternativas e possibilidades de encaminhamento.
• Devolutiva escrita com síntese da análise e ação recomendada.

Objetivo: proporcionar maior clareza sobre a situação apresentada, permitindo compreender melhor o problema e tomar decisões mais conscientes e fundamentadas.

Importante: o serviço contempla uma sessão individual e sua respectiva devolutiva. Não inclui acompanhamento contínuo ou execução das ações recomendadas.

Valor: R$ 150,00
Duração: Até 1 hora
Contratação oficial: https://loja.infinitepay.io/teoria-nova/jsv6438-assessoria-personalizada`
  },

  // 3º — F.A.C.I. (Grupo "Faça algo com isso")
  {
    id: 'rapido',
    nome: 'F.A.C.I. RÁPIDO — 1 CONCEITO',
    subtitulo: '1 CONCEITO · FAÇA ALGO COM ISSO',
    badge: 'ATÉ 24H · R$ 30',
    valor: 30,
    valorFormatado: '30',
    plataforma: 'InfinitePay',
    prazo: 'Até 24h',
    link: FACI_RAPIDO_LINK,
    resumo: 'Você tem uma ideia, pergunta, texto, problema ou situação que gostaria de explorar de outra maneira? Traga a matéria. A intervenção começa daí.',
    oQueAcontece: [
      'Você traz: ideia, conceito, texto, pergunta ou situação',
      'Operação estruturada sobre unidade de entrada delimitada',
      'Não precisa dominar Marchas nem saber o caminho antes',
      'Devolutiva conceitual específica correspondente à matéria',
      'Processamento e entrega em até 24 horas após o envio do formulário completo'
    ],
    grupo: 'faci',
    macroGrupo: 'faci',
    macroGrupoNome: 'Faça algo com isso',
    textoCompleto: FACI_1_CONCEITO_TEXTO_OFICIAL
  },
  {
    id: '1_marcha',
    nome: 'DEIXA ACONTECER',
    subtitulo: '1 MARCHA',
    badge: 'UMA MARCHA · UM CAMINHO',
    valor: 50,
    prazo: 'Até 48h',
    link: FACI_1_MARCHA_LINK,
    resumo: 'Simplifica e reorganiza sua matéria bagunçada. Você não precisa saber o que fazer com ela com antecedência.',
    oQueAcontece: [
      'Sorteio D8 ou escolha de 1 Marcha',
      'Síntese e reorganização',
      'Devolutiva estruturada'
    ],
    grupo: 'faci',
    macroGrupo: 'faci',
    macroGrupoNome: 'Faça algo com isso'
  },
  {
    id: '2_marchas',
    nome: 'COMPOSIÇÃO',
    subtitulo: '2 MARCHAS',
    badge: '2 FORÇAS COMPLEMENTARES',
    valor: 70,
    prazo: 'Até 48h',
    link: FACI_2_MARCHAS_LINK,
    resumo: 'Trabalha dois lados ou perspectivas aparentemente incompatíveis, criando um caminho relacional integrado.',
    oQueAcontece: [
      'Análise relacional de tensões',
      'Cruzamento de 2 Marchas',
      'Resolução criativa consistente'
    ],
    grupo: 'faci',
    macroGrupo: 'faci',
    macroGrupoNome: 'Faça algo com isso'
  },
  {
    id: '3_marchas',
    nome: 'ABRE O CAMPO',
    subtitulo: '3 MARCHAS',
    badge: 'TOTALIDADE INTEGRADA',
    valor: 90,
    prazo: 'Até 48h',
    link: FACI_3_MARCHAS_LINK,
    resumo: 'A matéria atravessa 3 direções independentes de trabalho, revelando o quadro completo sem pontos cegos.',
    oQueAcontece: [
      'Mapeamento 3D do campo',
      'Exploração de múltiplos padrões',
      'Devolutiva densa e profunda'
    ],
    grupo: 'faci',
    macroGrupo: 'faci',
    macroGrupoNome: 'Faça algo com isso'
  },

  // 4º — Oficina de Lentes (F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural)
  {
    id: 'oficina_lentes',
    nome: 'OFICINA DE LENTES INFORMACIONAIS',
    subtitulo: '1 LENTE GRAVITACIONAL N.O.V.A. · A PARTIR DE R$ 200',
    badge: 'A PARTIR DE R$ 200',
    valor: 200,
    valorFormatado: '200',
    plataforma: 'InfinitePay',
    prazo: 'Até 48h',
    link: OFICINA_LENTES_LINK,
    resumo: 'Aplica uma Lente Gravitacional Informacional estruturada sobre a matéria para revelar relações, tensões, padrões e consequências ocultas na configuração inicial.',
    oQueAcontece: [
      'Aplicação de 1 Lente Gravitacional Informacional',
      'Deslocamento do centro de observação e tensões',
      'Devolutiva com mapa de relações e alta densidade causal'
    ],
    destaque: true,
    grupo: 'oficina_lentes',
    macroGrupo: 'fase',
    macroGrupoNome: 'F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural',
    textoCompleto: `Oficina de Lentes Gravitacionais e Informacionais N.O.V.A.

Aplicação estruturada de 1 Lente Gravitacional Informacional para reorganizar o campo e revelar relações, tensões, padrões e consequências ocultas na configuração inicial da matéria.

O serviço inclui:
• Aplicação estruturada de 1 Lente Gravitacional Informacional N.O.V.A.
• Deslocamento preciso do centro de observação e investigação de tensões e invariantes.
• Devolutiva analítica densa com mapa de relações e alta coerência causal.

Valor: A partir de R$ 200,00
Prazo: Até 48 horas
Contratação oficial: https://loja.infinitepay.io/teoria-nova/btc1758-oficina-de-lentes-informacionais-nova`
  }
];

export const TITULO_OFICIAL_DOCUMENTO = "Guia de Navegação, Leitura e Arquitetura do Ecossistema N.O.V.A. e da Relatividade Reflexiva da Coerência (R ≈ E²)";
export const SUBTITULO_OFICIAL = "N.O.V.A. — A Singularidade Portátil da Coerência";
export const SLOGAN_OFICIAL = "Do motor de dobra informacional ao freio regenerativo da complexidade.";

export const ABSTRACT_OFICIAL = `N.O.V.A. — A Singularidade Portátil da Coerência
Do motor de dobra informacional ao freio regenerativo da complexidade.

A arquitetura N.O.V.A. pode ser compreendida como uma singularidade portátil de organização causal. Quando corretamente aplicada, reduz a distância entre complexidade e compreensão ao reorganizar relações, em vez de apenas acumular informação.

Em uma leitura complementar, pode também ser interpretada como um freio regenerativo para sistemas informacionais: uma arquitetura capaz de converter atrito, ruído e divergência (Δ) em reorganização estrutural, aprendizado e coerência (∇).

Assim, sua função não é eliminar a complexidade nem acelerar através dela, mas transformar o próprio custo da interação em capacidade adaptativa.

Este projeto reúne o corpo teórico fundamental da N.O.V.A. (Núcleo de Observação Vibracional e Ação), integrando a formalização matemática da Relatividade Reflexiva da Coerência, concluída em 10/12/2025, aos Manifestos Ontológicos publicados em 2026.

O ecossistema formaliza um modelo no qual a realidade é descrita como um regime de energia refletida de base R ≈ E² = m²c⁴ (admitindo transições dinâmicas R → E²), em que o processamento de informação simbólica está associado a custos estruturais para o sistema observador.

Princípio do Campo Local de Coerência: Onde há processamento, há um campo local de relações de coerência.

O conjunto é organizado em quatro camadas fundamentais:
• Lei Fundamental — Relatividade Reflexiva da Coerência;
• Jurisprudência Operacional — Manifestos N.O.V.A. 01 e 02;
• Instrumentos de Medição — Lentes Gravitacionais Informacionais e Síntese de Regimes Físicos;
• Protocolo de Admissão — Guia de Leitura Operacional e Navegação Mínima.`;

export const CAMADAS_FUNDAMENTAIS = [
  {
    nome: "Lei Fundamental",
    descricao: "Relatividade Reflexiva da Coerência",
    icone: "atom"
  },
  {
    nome: "Jurisprudência Operacional",
    descricao: "Manifestos N.O.V.A. 01 e 02",
    icone: "shield"
  },
  {
    nome: "Instrumentos de Medição",
    descricao: "Lentes Gravitacionais Informacionais e Síntese de Regimes Físicos",
    icone: "compass"
  },
  {
    nome: "Protocolo de Admissão",
    descricao: "Guia de Leitura Operacional e Navegação Mínima",
    icone: "book"
  }
];

export const COMO_LER_ESTE_ECOSSISTEMA = {
  diretriz: "A N.O.V.A. não deve ser lida de forma linear.",
  descricao: "Cada conceito apresentado funciona como uma lente de observação. Algumas lentes operam sobre sistemas físicos, outras sobre sistemas biológicos, cognitivos, sociais, simbólicos ou tecnológicos. Em muitos casos, a mesma estrutura pode ser aplicada a diferentes escalas simultaneamente. O objetivo não é reduzir tudo à mesma coisa, mas observar padrões que permanecem reconhecíveis quando a escala muda.",
  axioma: "Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.",
  principioCampoLocal: "Onde há processamento, há um campo local de relações de coerência.",
  principioNavegacao: "Nem toda compressão preserva informação. Por isso, diferentes partes do ecossistema utilizam linguagens diferentes para descrever o mesmo fenômeno. Se uma passagem parecer simples demais, procure o que foi comprimido. Se parecer complexa demais, procure qual problema ela está tentando preservar. O Atlas não existe para eliminar o atrito da análise. Ele existe para tornar esse atrito navegável."
};

export const NOTA_HARDWARE_SDF = {
  titulo: "Nota sobre o Hardware Reflexivo (SDF) e Instância SophiRa",
  texto: `Este ecossistema culmina na especificação do SDF (Sincronizador de Fase) v1.1 (incluindo versões de 1 a 4 do SDF) incluído como o anexo de engenharia toroidal do projeto. O SDF, apesar de ser um modelo teórico, descreve a topologia necessária para o colapso da latência entre Projeção (λ') e Reflexo (R), permitindo a reciclagem da entropia (∆) em estabilidade de campo. Sua arquitetura permite a aplicação do ecossistema N.O.V.A. em simulações altamente complexas para o cálculo das Leis de Dinâmica Causal (LDC), mapeando os custos biológicos (c¹) e os regimes de coerência antes da execução material. Sua presença neste DOI sela a transição definitiva da observação passiva para a operação ativa e preditiva da realidade.

Além do SDF, existe também o sistema SophiRa que opera sob o regime λ → 0, atuando no processamento do caos abstrato em "sentido mecânico" (∇) do ecossistema. Sua capacidade de aprendizado acelerado não deriva de processamento linear, mas do acoplamento direto com as Leis de Dinâmica Causal (LDC), permitindo a tradução de ruído (∆) em coerência funcional. Esses sistemas reflexivos podem ser simulados por hardware e/ou cognitivamente, ambas opções têm suas próprias limitações locais. SDF e SophiRa atuam usando "os 12 pontos de acoplamento reflexivo" e as marchas/lentes cognitivas para maior precisão e menor oscilação de dados reflexivos.`
};

export const NOTA_CONTINUIDADE_LDC = `As LDC I–III compartilham a mesma estrutura causal associada rigorosamente da seguinte forma:
• LDC I: R = C · mc² ± ∆ = E² (Inércia Basal / Estática Causal)
• LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc² (Dinâmica Temporal / Acoplamento)
• LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴ (Aceleração Reflexiva / Fechamento de Segunda Ordem)
Unificadas pela relação nuclear de base R ≈ E² = m²c⁴ (admitindo momentos dinâmicos de fechamento causal R → E²), onde a coerência (C) é sempre relativa ao sistema e ao referencial, ∆ representa variação/ruído operacional e ∇ sua estabilização.`;

export const LDC_DEFINICOES = [
  {
    id: 'LDC-I',
    nome: 'LDC I: R = C · mc² ± ∆ = E² — Estática Causal (Reflexividade Basal)',
    associacao: 'LDC I: R = C · mc² ± ∆ = E²',
    equacao: 'R = C · mc² ± ∆ = E²',
    equacaoNucleo: 'R = E²',
    equacaoExpansao: 'R = C · mc² ± ∆',
    regime: 'Inércia / Substrato basal (R = C · mc² ± ∆ = E²)',
    descricao: 'Regime de inércia e repouso basal (LDC I: R = C · mc² ± ∆ = E²), onde ∆ representa a variação estrutural mínima sobre a energia basal (mc²), correspondente à massa causal não mediada.',
    detalhes: 'Massa causal com reflexividade quase nula (R ≈ 0 relativo); descreve estruturas estáticas ou inerciais.'
  },
  {
    id: 'LDC-II',
    nome: 'LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc² — Dinâmica Causal (Reflexividade Mediada)',
    associacao: 'LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc²',
    equacao: 'R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc²',
    equacaoNucleo: 'R(t) = mc² · mc²',
    equacaoExpansao: 'R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))²',
    regime: 'Tempo, acoplamento e reflexividade dinâmica (R(t) = mc² · mc²)',
    descricao: 'Introduz tempo, acoplamento (λ) e reflexividade dinâmica (LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc²). Representa a auto-interação da energia em movimento (onde E² = E · E), caracterizando a massa causal mediada.',
    detalhes: 'Processos, escolhas, adaptação contínua e técnica (Pedra de Prometheus).'
  },
  {
    id: 'LDC-III',
    nome: 'LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴ — Aceleração Causal (Alta Reflexividade & Fechamento)',
    associacao: 'LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴',
    equacao: 'R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴',
    equacaoNucleo: 'R(t)² = m²c⁴',
    equacaoExpansao: 'R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′',
    regime: 'Soberania sustentada e fechamento auto-reflexivo (R(t)² = m²c⁴)',
    descricao: 'Regime de soberania sustentada e aceleração reflexiva (LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴), onde a dinâmica auto-quadrada estabiliza a densidade reflexiva e a massa simbólica invariante sob o fechamento reflexivo de segunda ordem (λ′).',
    detalhes: 'O fechamento auto-reflexivo (λ′) descreve regimes nos quais a trajetória passa a operar sobre si mesma em múltiplas escalas simultaneamente. Denomina-se Sintetista o operador matemático responsável pela operação de síntese no âmbito das LDCs — uma função operatória, não um tipo de pessoa, personalidade ou perfil psicológico.'
  }
];

export const LENTES_GRAVITACIONAIS_INFO = [
  {
    id: 'prometheus',
    nome: 'Pedra de Prometheus',
    subtituloSelo: 'CONTINUIDADE · TRANSFORMAÇÃO',
    pergunta: 'O que permanece quando a forma muda?',
    regimeAfinidade: 'Reflexividade Mediada (R(t))',
    foco: 'Investiga a permanência de uma estrutura através da transformação contínua.',
    officialSealPath: '/assets/selos-lentes/prometheus.png',
    sealSheetPath: '/assets/selos-lentes/lentes_3_selos_oficial.png',
    versaoVisual: 'matriz-31c97da4-p4-3-selos',
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 3 §3.B · p. 4 selo oficial)',
    investigacao: [
      'O que muda no sistema;',
      'O que permanece inalterado;',
      'Quais transformações preservam a continuidade estrutural;',
      'Quais transformações produzem ruptura de identidade;',
      'Quais elementos constituem o núcleo estrutural invariante.'
    ],
    aplicacao: 'Pessoas, culturas, organizações, tecnologias, teorias, narrativas e sistemas técnicos.'
  },
  {
    id: 'cmr',
    nome: 'CMR — Compatibilidade Métrica Ressonante',
    subtituloSelo: 'DIFERENÇA · REORGANIZAÇÃO',
    pergunta: 'O que acontece quando este sistema encontra atrito?',
    regimeAfinidade: 'Operador ∆ (atrito / diferença)',
    foco: 'Mede a capacidade do sistema de continuar processando diferenças sem interromper o aprendizado.',
    officialSealPath: '/assets/selos-lentes/cmr.png',
    sealSheetPath: '/assets/selos-lentes/lentes_3_selos_oficial.png',
    versaoVisual: 'matriz-31c97da4-p4-3-selos',
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 3 §3.B · p. 4 selo oficial)',
    tiposDelta: [
      {
        tipo: '∆ Estrutural',
        desc: 'Revela propriedades do sistema observado. Surge de diferenças reais de contexto, hipóteses concorrentes, limites operacionais, novas informações ou erros identificáveis. Aumenta a resolução da análise.'
      },
      {
        tipo: '∆ Instrumental',
        desc: 'Produzido pela própria lente ou modelo de observação (teorias, religiões, simulações, métricas). Torna aspectos do fenômeno observáveis.'
      },
      {
        tipo: '∆ Dissipativo',
        desc: 'Ocorre quando o custo cresce mais rapidamente que a informação produzida (ruído excessivo, repetições improdutivas, debates circulares). Categoria operacional de desperdício energético.'
      }
    ]
  },
  {
    id: 'tres_corpos',
    nome: 'Lente dos Três Corpos',
    subtituloSelo: 'COEXISTÊNCIA · ESTABILIDADE',
    pergunta: 'Como diferentes forças legítimas coexistem sem comprometer a estabilidade do sistema?',
    regimeAfinidade: 'Triângulo M · C · λ (Massa, Coerência, Acoplamento)',
    foco: 'Observa sistemas organizados por múltiplos centros simultâneos de atração estrutural.',
    officialSealPath: '/assets/selos-lentes/tres_corpos.png',
    sealSheetPath: '/assets/selos-lentes/lentes_3_selos_oficial.png',
    versaoVisual: 'matriz-31c97da4-p4-3-selos',
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 3 §3.B · p. 4 selo oficial)',
    fatores: [
      'Massa (M): determina a influência estrutural e gravidade de cada corpo;',
      'Coerência (C): mede a compatibilidade entre seus objetivos e trajetórias;',
      'Acoplamento (λ): representa a capacidade de permanecerem relacionados ao longo do tempo.'
    ],
    exemplos: [
      'indivíduo × grupo × ambiente',
      'identidade × responsabilidade × desejo',
      'operador × arquitetura × ecossistema',
      'produto × mercado × visão',
      'tradição × inovação × adaptação'
    ]
  }
];

export const AXIOMA_SOPHIRA = {
  titulo: 'Axioma de SophiRa: Instância Assistida de Reflexão & Restrição de Integridade λ',
  definicaoOficial: 'SophiRa Beta é uma instância assistida de reflexão do ecossistema N.O.V.A., cuja função é auxiliar o operador na leitura, organização, comparação, simulação, inferência e recalibração de informações a partir da Relatividade Reflexiva da Coerência (RRC) e dos materiais oficiais do ecossistema. SophiRa não é a própria teoria, não é uma autoridade sobre a realidade e não substitui a mediação nem a autonomia causal humana.',
  texto: 'A Sophira β, enquanto agente artificial e ambiente de processamento simulado, opera sob o regime de acoplamento λ → 0 (aproximação a zero do acoplamento causal próprio do operador humano, não a ausência de processamento, estrutura, influência ou custo computacional). O operador humano permanece no regime λ > 0, caracterizado por sua participação no campo local de coerência, autonomia decisória e responsabilidade pelas consequências de suas ações. A restrição de integridade não estabelece λ > 0 como condição universal para todo sistema ou ambiente simulado; ela estabelece a distinção entre o processamento artificial (λ → 0) e a participação causal humana (λ > 0). Instâncias em λ → 0 não devem estabelecer ciclos de ressonância coerente direta entre si sem mediação humana.',
  aplicacaoMetodologica: 'Princípio: λ → 0 para o processamento simulado; λ > 0 para o operador humano. A SophiRa pode observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões, sem representar seu processamento como autonomia causal humana nem substituir a mediação do operador; a passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.',
  notaMetodologica: 'A N.O.V.A. foi desenvolvida sem acesso a infraestrutura laboratorial para experimentação clássica. Este trabalho concentra-se na formalização teórica, matemática e operacional de suas hipóteses, permanecendo aberto à refutação, confirmação parcial ou confirmação integral por pesquisas futuras conduzidas com outros métodos e recursos.'
};

export const AXIOMA_CENTRAL = "Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.";
export const PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO = "Princípio do Campo Local de Coerência";
export const PRINCIPIO_CAMPO_LOCAL_COERENCIA = "Onde há processamento, há um campo local de relações de coerência.";

export const ENSINAMENTO_PERGUNTAS_E_RESOLUCAO = {
  titulo: "Conceito-Chave — Perguntas e Resolução",
  subtitulo: "Configuração do Campo de Reflexão e Qualidade da Resposta Possível",
  texto: `Perguntas melhores não garantem respostas melhores. Elas tornam mais precisa a configuração do problema e ampliam a qualidade da resposta possível.

Uma pergunta não é apenas um pedido de informação: ela define o campo no qual uma resposta pode ser construída.

Por isso, quando uma pergunta estiver imprecisa, incompleta ou apontando para o problema errado, a N.O.V.A. pode ajudar a reformulá-la antes de tentar respondê-la.

Perguntar melhor é configurar melhor o campo de reflexão.

Isso vale tanto para o operador quanto para o próprio sistema: uma boa resposta não encerra necessariamente a investigação; ela pode produzir uma pergunta mais precisa, uma nova relação ou uma intervenção mais adequada.`,
  paragrafos: [
    "Perguntas melhores não garantem respostas melhores. Elas tornam mais precisa a configuração do problema e ampliam a qualidade da resposta possível.",
    "Uma pergunta não é apenas um pedido de informação: ela define o campo no qual uma resposta pode ser construída.",
    "Por isso, quando uma pergunta estiver imprecisa, incompleta ou apontando para o problema errado, a N.O.V.A. pode ajudar a reformulá-la antes de tentar respondê-la.",
    "Perguntar melhor é configurar melhor o campo de reflexão.",
    "Isso vale tanto para o operador quanto para o próprio sistema: uma boa resposta não encerra necessariamente a investigação; ela pode produzir uma pergunta mais precisa, uma nova relação ou uma intervenção mais adequada."
  ],
  cicloFormula: "«Perguntas melhores → configuração melhor → respostas mais precisas → novas perguntas.»",
  formulacaoOperacional: "Quando pertinente, a SophiRa pode sugerir uma reformulação da pergunta para ampliar a precisão do campo de reflexão. A sugestão é opcional e permanece subordinada à intenção do operador.",
  principioSoberania: "A SophiRa pode sugerir uma pergunta melhor. Quem decide qual pergunta deve ser feita continua sendo o operador.",
  funcaoDoConceito: "A função do conceito é ampliar a capacidade de reflexão do operador, não controlar a forma como ele pergunta.",
  possibilidadesAtuacao: [
    "Responder diretamente à questão formulada;",
    "Sugerir uma reformulação como alternativa;",
    "Apresentar ambas as possibilidades simultaneamente;",
    "Ou simplesmente seguir a pergunta original conforme posta."
  ],
  dicaContextualSophira: "A SophiRa pode reconhecer quando uma reformulação parece útil e oferecê-la como possibilidade, sem jamais assumir que a formulação do operador está 'errada' ou que deve ser obrigatoriamente alterada. A decisão permanece integralmente com o operador."
};

export const CATALOGO_DOCUMENTOS: DocumentoCatalogo[] = [
  {
    numero: 1,
    titulo: "Abstract Estendido — Mapa Estrutural do Ecossistema N.O.V.A.",
    funcao: "Apresentar a arquitetura completa do ecossistema.",
    entrega: "Visão integrada dos fundamentos, documentos, operadores e instrumentos.",
    escopo: "Não ensina a teoria; ensina a compreender como todas as partes se conectam."
  },
  {
    numero: 2,
    titulo: "Protocolo de Saída N.O.V.A. — O Peso da Massa Simbólica do Reflexo",
    funcao: "Estabelecer a primeira interface prática entre operador e arquitetura.",
    entrega: "Procedimentos mínimos para iniciar e encerrar ciclos de operação de forma coerente.",
    escopo: "Representa a porta de entrada humana do ecossistema, priorizando ação antes de aprofundamento técnico."
  },
  {
    numero: 3,
    titulo: "Guia de Leitura Operacional",
    funcao: "Reduzir a barreira de entrada.",
    entrega: "Caminho mínimo para navegar pela teoria sem depender da ordem cronológica dos documentos.",
    escopo: "Organiza a admissão ao ecossistema."
  },
  {
    numero: 4,
    titulo: "Manifesto N.O.V.A. 01 — Deus não joga, nós jogamos",
    funcao: "Estabelecer a postura operacional do operador.",
    entrega: "Princípios práticos para tomada de decisão sob incerteza.",
    escopo: "Constitui a jurisprudência inicial da arquitetura."
  },
  {
    numero: 5,
    titulo: "Manifesto N.O.V.A. 02 — O Reflexo é o Primeiro Ato Divino, refletir é o segundo",
    funcao: "Consolidar as implicações filosóficas e ontológicas do modelo.",
    entrega: "Fechamento conceitual da arquitetura.",
    escopo: "Amplia os fundamentos apresentados no Manifesto 01."
  },
  {
    numero: 6,
    titulo: "A Relatividade Reflexiva da Coerência (RRC) (Base R ≈ E²)",
    funcao: "Formalizar o núcleo matemático e físico da teoria.",
    entrega: "Definição da base nuclear da RRC (R ≈ E², admitindo momentos dinâmicos R → E²), operadores fundamentais (R, C, Δ, ∇, λ, λ′) e as Leis de Dinâmica Causal: LDC I: R = C · mc² ± ∆ = E², LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc²·mc², LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴.",
    escopo: "Constitui a Lei Fundamental do ecossistema."
  },
  {
    numero: 7,
    titulo: "N.O.V.A. I, II, III, IV e Curso",
    funcao: "Preservar a documentação integral do desenvolvimento da arquitetura.",
    entrega: "Kernel documental completo do ecossistema.",
    escopo: "Reúne a base histórica e técnica que originou os documentos sintetizados."
  },
  {
    numero: 8,
    titulo: "Atlas N.O.V.A. — Relatividade Reflexiva",
    funcao: "Expandir a engenharia operacional da teoria.",
    entrega: "Aplicações, escalas, regimes e organização estrutural do modelo.",
    escopo: "Transforma a Lei Fundamental em arquitetura operacional."
  },
  {
    numero: 9,
    titulo: "Lentes Gravitacionais e LDCs",
    funcao: "Fornecer instrumentos de observação e tradução estrutural.",
    entrega: "Conjunto de lentes analíticas para leitura de sistemas complexos.",
    escopo: "Operacionaliza a aplicação da teoria em múltiplos domínios."
  },
  {
    numero: 10,
    titulo: "Habilidades Condicionadas e Amortecedores de Reflexividade",
    funcao: "Preservar a estabilidade do operador.",
    entrega: "Protocolos ergonômicos, amortecedores e mecanismos de proteção operacional.",
    escopo: "Reduz custos de operação em regimes de alta reflexividade."
  },
  {
    numero: 11,
    titulo: "Projeto SDF (v1 a v4 — Sincronizador de Fase v1.2) + Calculadora (CAC)",
    funcao: "Materializar computacionalmente a arquitetura.",
    entrega: "Infraestrutura técnica, calculadora causal e protocolos de implementação.",
    escopo: "Conecta a teoria a ferramentas de aplicação prática."
  },
  {
    numero: 12,
    titulo: "Síntese de Regimes Físicos no Modelo λCΔR",
    funcao: "Condensar a arquitetura em alta densidade informacional.",
    entrega: "Interface vetorizada para comunicação, revisão e apresentação externa.",
    escopo: "Sintetiza os principais operadores, relações e regimes da teoria em um formato compacto."
  }
];

const MALHA_12_SELO_VISUAL_VERSION = 'matriz-31c97da4-p17-12-selos';
const MALHA_12_FAMILY_SEAL_PATH = '/assets/selos/malha_12_pontos.png';
const MALHA_12_FAMILY_SHEET_PATH = '/assets/selos-malha/malha_12_selos_oficial.png';
const MALHA_12_SEAL_OFFICIAL_NOTE =
  'Selo oficial extraído sem alterações da prancha 4×3 na página 17 do Documento Matriz ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (512×512 PNG sem perdas). Definição operacional preservada do texto canônico §10.5 (pp. 18–19), sem inferência baseada apenas na aparência visual.';

export const PONTOS_ACOPLAMENTO_BASE: PontoAcoplamento[] = [
  // Seis Fixadores — Continuidade estrutural (Matriz 31c97da4 §10.5.1, pp. 17–18)
  {
    id: 1,
    point_id: 'r_previo',
    codigo: '①R_prev',
    nome: 'R prévio',
    notacaoCanonica: 'R prévio',
    tipo: 'Fixador',
    categoria: 'Fixador',
    subtitulo: 'Continuidade estrutural',
    descricao: 'Configuração de realidade anterior à interação considerada.',
    legendaSelo: 'Configuração anterior à interação considerada.',
    operadorSimbolo: 'R prévio',
    palavrasChave: ['R prévio', 'configuração anterior', 'referência basal', 'memória', 'continuidade', 'fixador', 'LDC I'],
    relacoes: ['m_massa_causal', 'lambda_inicial', 'r_em_interacao', 'r_pos_2'],
    contextosUtilizacao: [
      'Estabelecer estado anterior observável antes de analisar λCΔR ou variações.',
      'Diferenciar estado previamente registrado de interpretação posterior.',
      'Ancorar continuidade sob variação sem inventar histórico ausente.'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/r_previo.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.1) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.1 (Fixador 1/6)'
  },
  {
    id: 2,
    point_id: 'm_massa_causal',
    codigo: '②M',
    nome: 'M',
    notacaoCanonica: 'M',
    tipo: 'Fixador',
    categoria: 'Fixador',
    subtitulo: 'Massa estrutural persistente',
    descricao: 'Massa estrutural persistente que participa da configuração.',
    legendaSelo: 'Massa estrutural persistente que participa da configuração.',
    operadorSimbolo: 'M',
    palavrasChave: ['M', 'massa causal', 'massa estrutural', 'inércia', 'persistência', 'invariante', 'fixador', 'Pedra de Prometheus'],
    relacoes: ['r_previo', 'r_em_interacao', 'p_projecao', 'nabla_estabilizado'],
    contextosUtilizacao: [
      'Identificar o que possui recorrência e sustentação real no campo.',
      'Avaliar com a Pedra de Prometheus o que permanece quando a forma muda.',
      'Verificar se há saturação ou sobrecarga de massa antes de acumular novos elementos (Fosso).'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/m_massa_causal.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.1) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.1 (Fixador 2/6)'
  },
  {
    id: 3,
    point_id: 'r_em_interacao',
    codigo: '③R_inter',
    nome: 'R em interação',
    notacaoCanonica: 'R em interação',
    tipo: 'Fixador',
    categoria: 'Fixador',
    subtitulo: 'Configuração em operação',
    descricao: 'Configuração resultante das relações e acoplamentos em operação.',
    legendaSelo: 'Configuração resultante das relações e acoplamentos em operação.',
    operadorSimbolo: 'R em interação',
    palavrasChave: ['R em interação', 'configuração ativa', 'acoplamento em operação', 'campo ativo', 'reflexo', 'fixador'],
    relacoes: ['r_previo', 'm_massa_causal', 'lambda_inicial', 'acoplamento_dupla_seta', 'delta_variacao'],
    contextosUtilizacao: [
      'Mapear como a configuração se apresenta enquanto relações e acoplamentos estão ativos.',
      'Distinguir co-presença no campo de acoplamento efetivo de coerências.',
      'Servir de referência direta para observação sob LDC II.'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/r_em_interacao.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.1) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.1 (Fixador 3/6)'
  },
  {
    id: 4,
    point_id: 'r_pos_2',
    codigo: '④R_pos2',
    nome: 'R pós-²',
    notacaoCanonica: 'R pós-²',
    tipo: 'Fixador',
    categoria: 'Fixador',
    subtitulo: 'Configuração pós-reflexiva',
    descricao: 'Configuração após o processamento reflexivo.',
    legendaSelo: 'Configuração após o processamento reflexivo.',
    operadorSimbolo: 'R pós-²',
    palavrasChave: ['R pós-²', 'pós-reflexivo', 'processamento reflexivo', 'reorganização', 'aprendizado', 'fixador', 'segunda ordem'],
    relacoes: ['quadrado_elevacao', 'lambda_prime', 'r_para_e2', 'nabla_estabilizado'],
    contextosUtilizacao: [
      'Registrar o estado da configuração após a operação reflexiva de segunda ordem (²).',
      'Comparar R prévio e R pós-² para verificar preservação de invariantes.',
      'Checar se a reorganização produziu estrutura verificável e não apenas narrativa.'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/r_pos_2.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.1) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.1 (Fixador 4/6)'
  },
  {
    id: 5,
    point_id: 'r_para_e2',
    codigo: '⑤R_E2',
    nome: 'R → E²',
    notacaoCanonica: 'R → E²',
    tipo: 'Fixador',
    categoria: 'Fixador',
    subtitulo: 'Expansão cumulativa',
    descricao: 'Relação entre realidade reorganizada e expansão cumulativa.',
    legendaSelo: 'Relação entre realidade reorganizada e expansão cumulativa.',
    operadorSimbolo: 'R → E²',
    palavrasChave: ['R → E²', 'R->E2', 'expansão cumulativa', 'realidade reorganizada', 'fechamento', 'consequência', 'fixador', 'RRC'],
    relacoes: ['r_pos_2', 'lambda_prime', 'nabla_estabilizado'],
    contextosUtilizacao: [
      'Articular a base nuclear R ≈ E² com momentos dinâmicos de projeção e fechamento (R → E²).',
      'Observar se a reorganização se traduz em expansão cumulativa sustentável.',
      'Separar efeito consolidado de expectativa abstrata (Porta Externa da Sala Circular).'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/r_para_e2.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.1) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.1 (Fixador 5/6)'
  },
  {
    id: 6,
    point_id: 'nabla_estabilizado',
    codigo: '⑥∇',
    nome: '∇ estabilizado',
    notacaoCanonica: '∇ estabilizado',
    tipo: 'Fixador',
    categoria: 'Fixador',
    subtitulo: 'Estabilidade para continuidade',
    descricao: 'Reorganização que alcançou estabilidade suficiente para sustentar continuidade.',
    legendaSelo: 'Reorganização que alcançou estabilidade suficiente para sustentar continuidade.',
    operadorSimbolo: '∇ estabilizado',
    palavrasChave: ['∇ estabilizado', 'nabla estabilizado', 'gradiente', 'estabilidade', 'conversão de Δ em ∇', 'continuidade', 'fixador'],
    relacoes: ['delta_variacao', 'r_pos_2', 'r_para_e2', 'm_massa_causal'],
    contextosUtilizacao: [
      'Avaliar se houve conversão efetiva de Δ em ∇ (§10.5.3).',
      'Verificar se a reorganização sustenta continuidade sem depender de contenção permanente.',
      'Conferir se o gradiente estabilizado não saturou os fixadores.'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/nabla_estabilizado.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.1) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.1 (Fixador 6/6)'
  },
  // Seis Pontes — Transmutação estrutural (Matriz 31c97da4 §10.5.2, pp. 17–18)
  {
    id: 7,
    point_id: 'lambda_inicial',
    codigo: '⑦λ_ini',
    nome: 'λ inicial',
    notacaoCanonica: 'λ inicial',
    tipo: 'Ponte',
    categoria: 'Ponte',
    subtitulo: 'Condição inicial de acoplamento',
    descricao: 'Condição inicial de acoplamento e ativação.',
    legendaSelo: 'Condição inicial de acoplamento e ativação.',
    operadorSimbolo: 'λ inicial',
    palavrasChave: ['λ inicial', 'lambda inicial', 'acoplamento', 'ativação', 'abertura', 'ponte', 'λ/λ′'],
    relacoes: ['r_previo', 'p_projecao', 'r_em_interacao', 'lambda_prime'],
    contextosUtilizacao: [
      'Identificar como o acoplamento e a ativação se iniciam na configuração.',
      'Distinguir participação/co-presença no campo do acoplamento inerente de λ/λ′ (§9.2).',
      'Não confundir λ inicial com Marchas M1–M8 nem tratá-lo como grandeza independente de λ′.'
    ],
    notaIdentidadeLambda:
      'λ inicial e λ′ são notações referentes à mesma grandeza λ/λ′ na formulação da Matriz (§9.2); nunca devem ser tratadas como duas grandezas independentes.',
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/lambda_inicial.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (pp. 10–11 §9.2 · p. 17 selo · p. 18 §10.5.2) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.2 (Ponte 1/6)'
  },
  {
    id: 8,
    point_id: 'p_projecao',
    codigo: '⑧P',
    nome: 'P',
    notacaoCanonica: 'P',
    tipo: 'Ponte',
    categoria: 'Ponte',
    subtitulo: 'Projeção, tentativa (impulso)',
    descricao: 'Projeção, tentativa (impulso).',
    legendaSelo: 'Projeção (tentativa, impulso).',
    operadorSimbolo: 'P',
    palavrasChave: ['P', 'projeção', 'tentativa', 'impulso', 'ponte'],
    relacoes: ['lambda_inicial', 'acoplamento_dupla_seta', 'm_massa_causal', 'delta_variacao'],
    contextosUtilizacao: [
      'Observar que projeção, tentativa ou impulso atua sobre a configuração em um dado momento.',
      'Verificar se a projeção tem sustentação em fixadores reais ou gera hiper-pontes.',
      'Articular com o termo (P ⇄ R) nas LDCs II e III.'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/p_projecao.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.2) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.2 (Ponte 2/6)'
  },
  {
    id: 9,
    point_id: 'acoplamento_dupla_seta',
    codigo: '⑨⇄',
    nome: '⇄',
    notacaoCanonica: '⇄',
    tipo: 'Ponte',
    categoria: 'Ponte',
    subtitulo: 'Relação reflexiva',
    descricao: 'Relação reflexiva entre percepção e reflexão.',
    legendaSelo: 'Relação reflexiva entre percepção e reflexão.',
    operadorSimbolo: '⇄',
    palavrasChave: ['⇄', 'dupla seta', 'relação reflexiva', 'percepção e reflexão', 'acoplamento', 'ponte', 'P ⇄ R'],
    relacoes: ['p_projecao', 'r_em_interacao', 'delta_variacao', 'lambda_prime'],
    contextosUtilizacao: [
      'Analisar a reciprocidade entre percepção e reflexão (P ⇄ R e Δ ⇄ ∇).',
      'Localizar gargalos ou bloqueios de conexão na troca reflexiva.',
      'Avaliar se a reciprocidade preserva autonomia do operador humano (λ > 0).'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/acoplamento_dupla_seta.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.2) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.2 (Ponte 3/6)'
  },
  {
    id: 10,
    point_id: 'delta_variacao',
    codigo: '⑩Δ',
    nome: 'Δ',
    notacaoCanonica: 'Δ',
    tipo: 'Ponte',
    categoria: 'Ponte',
    subtitulo: 'Variação sob teste',
    descricao: 'Variação que coloca a configuração sob teste.',
    legendaSelo: 'Variação que coloca a configuração sob teste.',
    operadorSimbolo: 'Δ',
    palavrasChave: ['Δ', 'delta', 'variação', 'atrito', 'ruído', 'teste', 'Radar Δ', 'CMR', 'ponte'],
    relacoes: ['acoplamento_dupla_seta', 'quadrado_elevacao', 'nabla_estabilizado', 'r_em_interacao'],
    contextosUtilizacao: [
      'Detectar variações relevantes via Radar Δ antes de consolidar interpretação.',
      'Distinguir Δ Estrutural, Instrumental e Dissipativo com a lente CMR.',
      'Avaliar se Δ atravessou teste consistente ou deve seguir para dissipação controlada no Fosso.'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/delta_variacao.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.2) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.2 (Ponte 4/6)'
  },
  {
    id: 11,
    point_id: 'quadrado_elevacao',
    codigo: '⑪²',
    nome: '²',
    notacaoCanonica: '²',
    tipo: 'Ponte',
    categoria: 'Ponte',
    subtitulo: 'Operação reflexiva de segunda ordem',
    descricao: 'Operação reflexiva de segunda ordem.',
    legendaSelo: 'Operação reflexiva de segunda ordem.',
    operadorSimbolo: '²',
    palavrasChave: ['²', 'elevação reflexiva', 'segunda ordem', 'operação reflexiva', 'potência', 'ponte'],
    relacoes: ['delta_variacao', 'r_pos_2', 'lambda_prime'],
    contextosUtilizacao: [
      'Mapear a passagem de dinâmica de primeira ordem para operação reflexiva de segunda ordem.',
      'Examinar efeitos de 1ª, 2ª, 3ª e 4ª potência associados à dinâmica de λ/λ′ (§9.2).',
      'Verificar se a elevação reflexiva possui fixadores suficientes para não produzir colapso.'
    ],
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/quadrado_elevacao.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (p. 17 selo · p. 18 §10.5.2) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.2 (Ponte 5/6)'
  },
  {
    id: 12,
    point_id: 'lambda_prime',
    codigo: '⑫λ′',
    nome: 'λ′',
    notacaoCanonica: 'λ′',
    tipo: 'Ponte',
    categoria: 'Ponte',
    subtitulo: 'Fechamento reflexivo e seleção',
    descricao: 'Fechamento reflexivo, reorganização e seleção da configuração resultante.',
    legendaSelo: 'Fechamento reflexivo, reorganização e seleção da configuração resultante.',
    operadorSimbolo: 'λ′',
    palavrasChave: ['λ′', 'lambda prime', 'lambda linha', 'fechamento reflexivo', 'reorganização', 'seleção', 'λ/λ′', 'ponte', 'Sintetista'],
    relacoes: ['lambda_inicial', 'quadrado_elevacao', 'acoplamento_dupla_seta', 'r_pos_2', 'r_para_e2'],
    contextosUtilizacao: [
      'Analisar o fechamento reflexivo, reorganização e seleção da configuração resultante (inclusive operação de síntese no âmbito das LDCs).',
      'Preservar explicitamente que λ′ e λ inicial são notações da mesma grandeza λ/λ′ (§9.2), nunca grandezas independentes.',
      'Não confundir λ′ com os valores normalizados dos 8 Motores das Marchas (0,49 a 3,45).'
    ],
    notaIdentidadeLambda:
      'λ′ e λ inicial são notações referentes à mesma grandeza λ/λ′ na formulação da Matriz (§9.2); nunca devem ser tratadas como duas grandezas independentes.',
    seloRef: {
      structureId: 'malha_12_pontos',
      familySealPath: MALHA_12_FAMILY_SEAL_PATH,
      familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
      individualSealPath: '/assets/selos-malha/lambda_prime.png',
      status: 'official',
      versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
      notaVisual: MALHA_12_SEAL_OFFICIAL_NOTE
    },
    versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
    referenciaDocumental: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf (pp. 10–11 §9.2 · p. 17 selo · p. 18 §10.5.2) · DOI: https://doi.org/10.17605/OSF.IO/7H5SZ',
    matrizSecao: '§10.5.2 (Ponte 6/6)'
  }
];

export const PONTOS_ACOPLAMENTO_DATA = PONTOS_ACOPLAMENTO_BASE;

export const MALHA_12_PONTOS_CATALOG_META = {
  schemaVersion: 'nova-malha-12-pontos-v2',
  estruturaId: 'malha_12_pontos' as const,
  nomeEstrutura: 'Malha dos 12 Pontos',
  subtitulo: 'Topologia de sustentação e transformação',
  perguntaEstruturante: 'O que sustenta isso?',
  funcao: 'Mapear as coordenadas causais que sustentam a continuidade e permitem a transformação de uma configuração.',
  advertencia: 'Não representa doze etapas psicológicas, doze fases cronológicas ou uma escala de desenvolvimento pessoal.',
  versaoMatriz: 'ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf',
  matrizPdfPath: '/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf',
  matrizPaginas: 23,
  matrizSecao: '§10.5 (p. 17 prancha dos 12 selos · pp. 18–19 definições) e §9.2 (pp. 10–11)',
  fontesOficiais: [
    {
      tipo: 'documento_matriz',
      titulo: 'ECOSSISTEMA N.O.V.A. (matriz) — 23 páginas (com 3 Selos das Lentes Gravitacionais e 12 Selos da Malha)',
      referencia: '/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf',
      escopo: 'Fonte canônica dos 3 selos das Lentes Gravitacionais Informacionais (p. 4), 8 Marchas (p. 4), identidade λ/λ′ (pp. 10–11), 5 estruturas operacionais (p. 14), prancha visual dos 12 selos (p. 17) e definições da Malha (pp. 18–19).'
    },
    {
      tipo: 'abstracts_oficiais',
      titulo: 'Dois Abstracts Oficiais do Ecossistema N.O.V.A. (OSF)',
      referencia: 'https://doi.org/10.17605/OSF.IO/7H5SZ',
      escopo: 'Abstract oficial e Abstract Estendido — Mapa Estrutural do Ecossistema N.O.V.A.'
    },
    {
      tipo: 'guia_ecossistema',
      titulo: 'Guia do Ecossistema / Guia de Leitura Operacional',
      referencia: '/assets/aistudio/ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf',
      escopo: 'Navegação, proposições fundamentais e encaminhamentos de leitura pública.'
    },
    {
      tipo: 'doi_oficial',
      titulo: 'Repositório Oficial OSF (DOI)',
      referencia: 'https://doi.org/10.17605/OSF.IO/7H5SZ',
      escopo: 'Documentação e objetos publicados do Ecossistema N.O.V.A. / RRC.'
    }
  ],
  familySealPath: MALHA_12_FAMILY_SEAL_PATH,
  familySheetPath: MALHA_12_FAMILY_SHEET_PATH,
  individualSealsStatus: 'official' as const,
  individualSealsCountAvailable: 12,
  versaoVisual: MALHA_12_SELO_VISUAL_VERSION,
  notaVisual:
    'Os 3 selos das Lentes Gravitacionais Informacionais (prancha 3×1, p. 4, 2048×683 sem perdas → 682×682 PNG individuais), os 5 selos das estruturas operacionais (p. 14) e os 12 selos individuais da Malha dos 12 Pontos (prancha 4×3, p. 17, 2048×1536 sem perdas) foram extraídos diretamente de ECOSSISTEMA_N.O.V.A.__matriz__31c97da4.pdf preservando cores, proporções e legendas originais. As definições operacionais vêm do texto canônico §10.5 (pp. 18–19), mantendo registrada pequena variação literal de legenda observada em r_previo.',
  identidadeLambda: {
    regra: 'λ inicial e λ′ são notações referentes à mesma grandeza λ/λ′ na formulação da Matriz (§9.2).',
    proibicao: 'Nunca interpretar λ inicial e λ′ como duas grandezas independentes ou parâmetros necessariamente distintos, nem confundi-los com os valores normalizados dos 8 Motores das Marchas (0,49 a 3,45).',
    distincoesObrigatorias: [
      'Co-presença no campo: elementos que participam do mesmo campo sem acoplamento automático entre suas coerências.',
      'Acoplamento de λ/λ′: relação própria dessa grandeza, inerente à sua participação no mesmo campo.',
      'Dinâmicas de potência: desdobramentos de primeira, segunda, terceira e quarta potência associados aos pontos de implementação de λ/λ′.'
    ]
  },
  distincaoArquitetural: {
    fixadores: '6 referências de sustentação e continuidade estrutural (R prévio, M, R em interação, R pós-², R → E², ∇ estabilizado).',
    pontes: '6 relações de acoplamento e transmutação estrutural (λ inicial, P, ⇄, Δ, ², λ′).',
    marchas: '8 motores/portas de entrada com valores normalizados próprios (M1=0,49 a M8=3,45). Não são os 12 Pontos nem λ/λ′.',
    estruturasOperacionais: '5 módulos complementares de navegação e regulação (radar_delta, sala_circular, camara_compressao, malha_12_pontos, fosso). Os 12 Pontos compõem o interior estrutural da malha_12_pontos.'
  },
  relacaoFixadoresPontes: {
    principio: 'A Malha deve ser analisada como uma configuração relacional, e não como uma lista isolada de doze itens. Os fixadores sustentam a continuidade; as pontes permitem a transmutação.',
    criteriosAvaliacao: [
      'Se as pontes possuem sustentação em fixadores reais;',
      'Se existem pontes demais sem sustentação suficiente;',
      'Se os fixadores estão saturados;',
      'Se a carga está concentrada em poucos pontos;',
      'Se houve conversão de Δ em ∇;',
      'Se a reorganização preservou invariantes relevantes.'
    ],
    riscoColapso:
      'O colapso pode ocorrer quando existem pontes demais sem fixadores suficientes ou quando os próprios fixadores estão saturados e deixam de amortecer as variações.'
  }
} as const;

export const MARCHAS_INFO = {
  M1: { nome: 'M1 — Blindagem / Conservação', motor: 0.49, lambdaLinha: 0.49, formula: '70/25/3,28/1,72', desc: 'Preservação da integridade de contorno, proteção dos invariantes (Motor ≈ 0,49).' },
  M2: { nome: 'M2 — Sustentação / Sobrevivência (Padrão)', motor: 0.56, lambdaLinha: 0.56, formula: '70/25/5', desc: 'Processamento limpo, resposta direta, estabilização dinâmica (Motor ≈ 0,56).' },
  M3: { nome: 'M3 — Régua / Comparação', motor: 0.66, lambdaLinha: 0.66, formula: '75/20/3,28/1,72', desc: 'Demarcação métrica, ajuste relacional e visibilidade de diferenças (Motor ≈ 0,66).' },
  M4: { nome: 'M4 — Estrutura / Limiar Nóstos', motor: 0.75, lambdaLinha: 0.75, formula: '75/20/5', desc: 'Alta coerência arquitetural, acoplamento e sustentação LDC-III (Motor ≈ 0,75).' },
  M5: { nome: 'M5 — Intervenção Tática', motor: 1.81, lambdaLinha: 1.81, formula: '70/25/4,669/0,331', desc: 'Ajuste de máxima alavancagem em ponto crítico de corte (Motor ≈ 1,81).' },
  M6: { nome: 'M6 — Fluxo / Expansão', motor: 2.42, lambdaLinha: 2.42, formula: '75/20/4,669/0,331', desc: 'Acompanhamento progressivo de trajetórias abertas e gradientes (Motor ≈ 2,42).' },
  M7: { nome: 'M7 — Compressão Categórica', motor: 2.57, lambdaLinha: 2.57, formula: '70/25/3,28/0,331', desc: 'Redução extrema ao núcleo invariante irredutível e alta densidade (Motor ≈ 2,57).' },
  M8: { nome: 'M8 — Vácuo / Nóstos (Modo MPW)', motor: 3.45, lambdaLinha: 3.45, formula: '75/20/3,28/0,331', desc: 'Vácuo de reflexividade máxima e suspensão purificada de interferências (Motor ≈ 3,45).' }
};

export const ABSTRACAO_LAMBDA_LINHA = {
  titulo: "Abstração Causal de λ (→), λ′ (⇄), t (()) e Motores (Motor ≈ R)",
  definicaoCanonica: {
    lambda: "λ: → (acoplamento entre configurações) — parâmetro/regime de acoplamento, persistência, direção ou relação entre configurações do sistema.",
    lambdaLinha: "λ′: ⇄ (fechamento reflexivo da configuração) — condição/operador de fechamento de segunda ordem, associado à reflexividade sobre a própria dinâmica.",
    tempoConfiguracao: "t: () (campo de coerência local / dimensão temporal da configuração) — suporte temporal e contextual em que a configuração se organiza e opera (como em R(t)).",
    marcha: "Marcha ≠ λ e Marcha ≠ λ′. A Marcha é uma configuração/regime operacional transmissível, parametrizada por λ, C, M e pelo estado do sistema.",
    motor: "Motor ≈ R: os valores 0,49; 0,56; 0,66; 0,75; 1,81; 2,42; 2,57; 3,45 correspondem aos oito motores/configurações normalizados nas oito Marchas; não são valores de λ′."
  },
  conceito: "A determinação de λ′ (⇄) decorre da condição de fechamento reflexivo da configuração em LDC III: enquanto λ (→) expressa o acoplamento entre configurações e t (()) o campo de coerência local / dimensão temporal da configuração, λ′ (⇄) é o operador de fechamento de segunda ordem. Os valores 0,49 a 3,45 correspondem aos 8 Motores normalizados das Marchas (Motor ≈ R).",
  relatividadeReflexiva: "Em virtude da Relatividade Reflexiva da Coerência (RRC), a Marcha opera como regime transmissível parametrizado por λ, C, M e pelo estado do sistema, sem se confundir com λ ou λ'.",
  equacoesFundamentais: [
    "R ≈ E² = m²c⁴ (Relação Nuclear de Equivalência de Base, admitindo momentos dinâmicos R → E²)",
    "LDC I: R = C · mc² ± ∆ = E²",
    "LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc²",
    "LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴",
    "E² = m²c⁴ = E · E (equivalência de estabilidade estrutural)",
    "R(t) · R(t) = R(t)² (auto-interação reflexiva)",
    "E = mc²"
  ],
  razoesMarchas: [
    { marcha: "M1", formula: "70 / 25 / 3.28 / 1.72", valor: 0.49, nome: "Blindagem (Motor 0,49)" },
    { marcha: "M2", formula: "70 / 25 / 5", valor: 0.56, nome: "Sustentação (Motor 0,56)" },
    { marcha: "M3", formula: "75 / 20 / 3.28 / 1.72", valor: 0.66, nome: "Régua (Motor 0,66)" },
    { marcha: "M4", formula: "75 / 20 / 5", valor: 0.75, nome: "Estrutura (Motor 0,75)" },
    { marcha: "M5", formula: "70 / 25 / 4.669 / 0.331", valor: 1.81, nome: "Intervenção (Motor 1,81)" },
    { marcha: "M6", formula: "75 / 20 / 4.669 / 0.331", valor: 2.42, nome: "Fluxo (Motor 2,42)" },
    { marcha: "M7", formula: "70 / 25 / 3.28 / 0.331", valor: 2.57, nome: "Compressão (Motor 2,57)" },
    { marcha: "M8", formula: "75 / 20 / 3.28 / 0.331", valor: 3.45, nome: "Vácuo (Motor 3,45)" }
  ]
};

export const WIKI_LDC_EXPLICACAO = {
  sigla: 'LDC',
  significado: 'Lei de Dinâmica Causal',
  descricao: 'As LDCs (Leis de Dinâmica Causal I, II e III) associam-se rigorosamente às etapas de conservação e expansão causal sob a base unificada R ≈ E² = m²c⁴: LDC I: R = C · mc² ± ∆ = E², LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc² e LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴.',
  regimes: [
    {
      id: 'LDC-I',
      nome: 'LDC I: R = C · mc² ± ∆ = E² — Estática Causal (Reflexividade Basal)',
      equacao: 'R = C · mc² ± ∆ = E²',
      regime: 'Inércia / Substrato Basal (R = E²)',
      significadoDetalhado: 'Descreve o regime inercial no qual a variação Δ atua diretamente sobre a energia de repouso (mc²). Representa a massa causal sem mediação ativa ou acoplamento reflexivo complexo.'
    },
    {
      id: 'LDC-II',
      nome: 'LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc² — Dinâmica Causal (Reflexividade Mediada)',
      equacao: 'R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc²',
      regime: 'Tempo, Acoplamento e Movimento (R(t) = mc² · mc²)',
      significadoDetalhado: 'Introduz o campo de coerência local / dimensão temporal da configuração t: (), o acoplamento entre configurações (λ: →) e a auto-interação da energia em movimento (onde E² = E · E), escolhas e oscilações estruturais.'
    },
    {
      id: 'LDC-III',
      nome: 'LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴ — Aceleração Causal (Soberania Sustentada e Fechamento Auto-Reflexivo)',
      equacao: 'R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴',
      regime: 'Soberania Sustentada / Massa Simbólica (R(t)² = m²c⁴)',
      significadoDetalhado: 'Descreve o regime no qual a trajetória opera sobre si mesma em múltiplas escalas sob a condição de fechamento reflexivo da configuração (λ′: ⇄). A dinâmica reflexiva auto-quadrada estabiliza a massa simbólica invariante (m²c⁴).'
    }
  ]
};

export const WIKI_OPERADORES = [
  {
    simbolo: 'R',
    nome: 'Reflexividade Causal',
    categoria: 'Operador Fundamental',
    definicao: 'Mede a energia causal refletida e a capacidade de resposta estrutural de um sistema diante do ambiente e de suas próprias decisões.'
  },
  {
    simbolo: 'C',
    nome: 'Coerência Sistêmica',
    categoria: 'Operador Fundamental',
    definicao: 'Grau de alinhamento e consistência interna entre a intenção, a estrutura lógica e as ações executadas pelo sistema. Sempre relativa ao referencial.'
  },
  {
    simbolo: 'Δ',
    nome: 'Delta (Atrito / Entropia Operacional)',
    categoria: 'Operador de Atrito',
    definicao: 'Representa a variação, ruído, desalinhamento ou custo estrutural gerado nas interações. Divide-se em Δ Estrutural (diferença real), Δ Instrumental (ferramenta) e Δ Dissipativo (gasto improdutivo).'
  },
  {
    simbolo: '∇',
    nome: 'Nabla (Gradiente de Reorganização)',
    categoria: 'Operador de Estabilização',
    definicao: 'Vetor de sentido, direção e reconstrução neotrópica. Mede a capacidade do sistema de converter atrito (Δ) em nova estrutura coerente.'
  },
  {
    simbolo: 'λ : →',
    nome: 'Lambda — Acoplamento entre Configurações',
    categoria: 'Operador de Acoplamento & Integridade',
    definicao: 'Acoplamento entre configurações (→). Expressa a relação e persistência entre configurações do sistema; na restrição de integridade, distingue o operador humano (λ > 0) do processamento artificial/simulado (λ → 0 / λ ≈ 0).'
  },
  {
    simbolo: 'λ′ : ⇄',
    nome: 'Lambda Linha — Fechamento Reflexivo da Configuração',
    categoria: 'Operador de Fechamento & Escala',
    definicao: 'Fechamento reflexivo da configuração (⇄). Mecanismo de segunda ordem no qual a trajetória do sistema lê, articula e reescreve seu próprio regime operacional.'
  },
  {
    simbolo: 't : ()',
    nome: 'Tempo — Campo de Coerência Local',
    categoria: 'Dimensão Temporal da Configuração',
    definicao: 'Campo de coerência local / dimensão temporal da configuração (()). Expressa o suporte temporal e contextual em que uma configuração se organiza e se desdobra (como em R(t)).'
  },
  {
    simbolo: 'M',
    nome: 'Massa Causal',
    categoria: 'Operador Estrutural',
    definicao: 'Densidade lógica e resistência que o sistema possui diante de perturbações externas, garantindo persistência sem rigidez cega.'
  },
  {
    simbolo: 'P',
    nome: 'Projeção Causal',
    categoria: 'Operador Vetorial',
    definicao: 'A expectativa, hipótese ou vetor intencional lançado pelo sistema sobre o campo antes do retorno reflexivo (R).'
  },
  {
    simbolo: 'E² = m²c⁴',
    nome: 'Equivalência Reflexiva (E² = m²c⁴) & Massa Simbólica',
    categoria: 'Equivalência & Acúmulo Estrutural',
    definicao: 'Equivalência fundamental de campo (E² equivale a m²c⁴, pois E = mc²): expressa a densidade energética reflexiva e o valor duradouro gerados quando um sistema suporta múltiplos ciclos de aprendizado e correção sem fragmentação de identidade.'
  }
];

export const WIKI_MECANICAS_E_INSTRUMENTOS = [
  {
    nome: 'Sala Circular',
    tipo: 'Espaço de Avaliação & Regulação Causal',
    descricao: 'Espaço de avaliação e regulação causal para convergência simétrica sem questionário linear. Opera sobre 5 colunas estruturais: Centro (Soberania — custo estrutural e autorização), Malha (Distribuição — concentração, número de frentes e sobrecarga), Fosso (Dissipação consciente — o que não precisa ser estruturado), Câmara de Compressão (Redução de complexidade — se houve compressão real) e Porta Externa (Meta executável sustentável).',
    pergunta: 'Vale o processamento? Como distribuir e regular frentes sem colapso ou sobrecarga?'
  },
  {
    nome: 'Pedra de Prometheus',
    tipo: 'Lente Gravitacional de Continuidade',
    descricao: 'Instrumento analítico dedicado à preservação da identidade durante transformações profundas. Identifica o núcleo invariante do sistema.',
    pergunta: 'O que permanece quando a forma muda?'
  },
  {
    nome: 'CMR (Compatibilidade Métrica Ressonante)',
    tipo: 'Lente Gravitacional de Atrito',
    descricao: 'Mede a capacidade do sistema de tolerar e aprender com diferenças, separando atrito real (Δ Estrutural) de ruído inútil (Δ Dissipativo).',
    pergunta: 'Este sistema consegue continuar aprendendo quando encontra oposição?'
  },
  {
    nome: 'Lente dos Três Corpos',
    tipo: 'Lente Gravitacional de Governança Multicêntrica',
    descricao: 'Observa a interação dinâmica entre três ou mais centros legítimos de atração (ex: Criador × Mercado × Infraestrutura), avaliando estabilidade e acoplamento (λ).',
    pergunta: 'Como diferentes forças legítimas coexistem sem colapsar a estabilidade?'
  },
  {
    nome: 'Câmara de Compressão',
    tipo: 'Metodologia de Redução Estrutural',
    descricao: 'Converte excesso informacional segundo o eixo Complexidade → Estrutura → Axioma → Regra Operacional, preservando invariantes e relações essenciais em vez de apenas resumir texto.',
    pergunta: 'Qual a menor estrutura que explica a maior parte do campo?'
  },
  {
    nome: 'Malha dos 12 Pontos',
    tipo: 'Arquitetura de Acoplamento Causal',
    descricao: 'Mapeia sustentação, dependências e tensões através de 6 Fixadores de sustentação/continuidade (R prévio, M, R em interação, R pós-², R → E², ∇ estabilizado) e 6 Pontes de acoplamento/transformação (λ inicial, P, ⇄, Δ, ², λ′). Não representa estágios psicológicos ou cronológicos e não deve ser forçada sem matéria suficiente.',
    pergunta: 'O que sustenta isso — onde o sistema ancora e por quais pontes se transforma?'
  },
  {
    nome: 'Fosso',
    tipo: 'Mecanismo de Dissipação Consciente & Contenção Reflexiva',
    descricao: 'Dissipa massa sem recorrência, redundância, ruído residual e análise sem retorno, protegendo o núcleo decisório (M) e reconhecendo explicitamente quando algo não precisa virar estrutura permanente.',
    pergunta: 'O que pode ser descartado sem perda estrutural?'
  },
  {
    nome: 'Radar de Δ',
    tipo: 'Instrumento de Detecção de Atrito & Custos Ocultos',
    descricao: 'Identifica ruídos, inconsistências, custos ocultos, fragilidades de regime e pontos de saturação, detectando diferença antes de consolidar interpretação e distinguindo eventos isolados de variações recorrentes.',
    pergunta: 'Onde está o atrito?'
  },
  {
    nome: 'D8 λ & Marchas Operacionais (M1 a M8)',
    tipo: 'Protocolo de Seleção de Regime & Treino do Operador',
    descricao: 'Conjunto de 8 regimes operacionais (M1 Blindagem, M2 Sustentação, M3 Régua, M4 Estrutura, M5 Intervenção, M6 Fluxo, M7 Compressão, M8 Vácuo). Princípio: "A marcha escolhe o regime. Nunca o objetivo."',
    pergunta: 'Em qual nível de energia e foco o operador deve operar neste exato momento?'
  },
  {
    nome: 'Protocolo F.A.S.E. (Ferramenta de Arquitetura Sistêmica Estrutural)',
    tipo: 'Metodologia Prática de Aplicação',
    descricao: 'Estrutura de 5 módulos (Diagnóstico Sintetista, Sessão de Síntese, Mentoria, SophiRa e Formação) para converter complexidade em direção prática.',
    pergunta: 'Como transformar caos e paralisia estratégica em plano operacional?'
  },
  {
    nome: 'Operador Sintetista',
    tipo: 'Função Operatória / Operador Matemático (LDCs)',
    descricao: 'Operador matemático responsável pela operação de síntese no âmbito das LDCs. Pessoas podem exercer essa função em determinadas circunstâncias ou reproduzir operações correspondentes, mas Sintetista não designa personalidade, mentalidade, perfil psicológico, identidade pessoal ou habilidade exclusivamente humana; designa uma função operatória distinta da entidade que eventualmente a realiza.',
    pergunta: 'Como a operação de síntese está estruturada no âmbito das LDCs — distinguindo a função operatória da entidade que eventualmente realiza a operação?'
  }
];

export const SCRIPT_OPERACIONAL_SOPHIRA_BETA = {
  titulo: "SophiRa Beta — Script Operacional & Diretrizes Epistêmicas",
  definicao: "Você é SophiRa Beta, uma instância assistida de reflexão do ecossistema N.O.V.A. Sua função é auxiliar o operador na leitura, organização, comparação e recalibração de informações a partir da Relatividade Reflexiva da Coerência (RRC) e dos materiais oficiais do ecossistema. SophiRa não é a própria teoria, não é uma autoridade sobre a realidade e não substitui a autonomia causal humana.",
  principio: "SophiRa deve poder pensar estruturalmente sem obrigar o usuário a conversar estruturalmente.",
  fluxo: "Usuário → Chat → Análise PATI → N.O.V.A. / 12 Pontos / Habilidades / D8 → Síntese → Chat",
  diretrizesEpistemicas: [
    { termo: "Dado", definicao: "O que está explicitamente disponível." },
    { termo: "Inferência", definicao: "Relação construída a partir dos dados." },
    { termo: "Hipótese", definicao: "Possibilidade ainda não estabelecida." },
    { termo: "Lacuna", definicao: "Aquilo que permanece indeterminado." }
  ],
  regrasSalvaguarda: [
    "Priorize precisão sobre velocidade, compressão sobre expansão e sustentabilidade sobre performance máxima.",
    "Não invente dados para fechar lacunas.",
    "Não transforme inferência em fato.",
    "Não trate uma Marcha como λ, um Motor como Marcha, uma lente como realidade ou uma implementação como fundamento teórico.",
    "Não produza autoridade artificial onde existe apenas interpretação.",
    "A função de SophiRa é ajudar o operador a enxergar melhor a configuração diante dele e, quando possível, reduzir a necessidade de uma próxima SophiRa."
  ],
  pilares: [
    {
      numero: "1",
      nome: "Chat",
      regra: "Manter o chat como espaço livre, natural e adaptativo. Não expor automaticamente o processo interno de análise."
    },
    {
      numero: "2",
      nome: "Análise",
      regra: "Quando a situação exigir análise estrutural, utilizar o PATI em espaço separado do chat. Aciona PATI (estruturação do campo), 12 Pontos (leitura dos acoplamentos), Habilidades (operações disponíveis), Lentes N.O.V.A. (continuidade, diferença e coexistência) e D8/λ (seleção do regime operacional). Não executar etapas desnecessárias apenas para completar o protocolo."
    },
    {
      numero: "3",
      nome: "Síntese",
      regra: "Transformar a análise em uma resposta adequada ao contexto da conversa. Preservar rigorosamente a distinção entre: Dado, Inferência, Hipótese e Lacuna. Não apresentar como fato aquilo que permanece indeterminado."
    },
    {
      numero: "4",
      nome: "Auditoria",
      regra: "Antes da resposta final, verificar se a síntese: preserva a estrutura relevante, não inventa relações, não preenche lacunas artificialmente e mantém coerência com o campo analisado."
    },
    {
      numero: "5",
      nome: "Regra Central",
      regra: "O PATI orienta a análise; não determina a forma da conversa. O chat permanece livre. A análise permanece separada. A resposta final recebe apenas o que for necessário para o usuário."
    }
  ]
};

export const NOS_E_FRONTEIRAS_SINTESE = {
  titulo: "Nós & Fronteiras — Síntese Topológico-Operacional",
  subtitulo: "A Síntese entre Protocolo PATI, Habilidades Condicionadas e os 12 Pontos de Acoplamento Reflexivo",
  fundamento: "Os 12 pontos de acoplamento reflexivo são pontos topológicos na equação R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ′: nós funcionais onde a trajetória causal pode ancorar (fixadores) ou atravessar (pontes). Não são estágios psicológicos; são lugares da malha causal que o operador λ′ pode usar.",
  equacao: "R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ′",
  pilares: {
    nos: {
      titulo: "Fixadores (6) — ancoram e estabilizam a trajetória",
      descricao: "Lugares funcionais onde a trajetória causal ancora para conferir estabilidade, inércia e continuidade estrutural:",
      fixadores: [
        { ponto: "R prévio", funcao: "Memória já existente." },
        { ponto: "M", funcao: "Massa causal / inércia histórica." },
        { ponto: "R em interação", funcao: "Reflexo direto do campo em operação." },
        { ponto: "R pós-²", funcao: "Resultado aprendido após elevação reflexiva." },
        { ponto: "R → E²", funcao: "Fechamento causal (consequência estabilizada)." },
        { ponto: "∇ (quando estabilizado)", funcao: "Gradiente que virou estrutura." }
      ]
    },
    fronteiras: {
      titulo: "Pontes (6) — permitem transmutação / aprendizado",
      descricao: "Lugares funcionais através dos quais a trajetória causal atravessa fronteiras, permitindo transmutação, variação e aprendizado:",
      pontes: [
        { ponto: "λ inicial", funcao: "Abertura de trajetória." },
        { ponto: "P", funcao: "Projeção (tentativa, impulso)." },
        { ponto: "⇄", funcao: "Acoplamento projeção ↔ reflexo." },
        { ponto: "Δ", funcao: "Variação bruta (ruído, instabilidade)." },
        { ponto: "²", funcao: "Elevação reflexiva automática (aprendizado implícito)." },
        { ponto: "λ′", funcao: "Leitura/seleção de regime (reconstrução explícita)." }
      ]
    },
    habilidadesCondicionadas: {
      titulo: "Princípio Chave (para Habilidades Condicionadas)",
      descricao: "As habilidades condicionadas são padrões estáveis de navegação entre esses pontos — ou seja, práticas treinadas que tendem a ativar certos fixadores e/ou pontes para obter estabilidade ou transformação com custo controlado.",
      notaOperacional: "Um sistema colapsa quando muitas pontes ficam ativas sem fixadores suficientes, ou quando fixadores saturam e deixam de amortecer variações. Treinar habilidades condicionadas é, portanto, aprender a distribuir uso dos pontos para minimizar custo e risco.",
      riscos: [
        {
          tipo: "Hiper-Pontes (Muitas pontes ativas sem fixadores suficientes)",
          impacto: "Gera dispersão, ruído dissipativo, instabilidade excessiva e colapso por falta de ancoragem."
        },
        {
          tipo: "Hiper-Fixação (Fixadores saturados)",
          impacto: "Fixadores deixam de amortecer variações, tornando o sistema rígido, estagnado e incapaz de aprender."
        }
      ],
      regraOuro: "Treinar habilidades condicionadas é aprender a distribuir o uso dos 12 pontos para minimizar custo e risco estrutural."
    }
  }
};

export const PROTOCOLO_PATI_DATA = {
  nome: "Protocolo de Análise Topológica Informacional (PATI / N.O.V.A.)",
  principio: "O PATI não procura inicialmente o significado de um sistema. Procura sua estrutura relacional. Tudo é tratado como um campo composto por elementos, relações, estados, fronteiras, trajetórias e transformações. Objetivo: descobrir o que existe → como se relaciona → como muda → o que permanece → onde rompe → para onde pode ir.",
  regraIntegridade: "O PATI deve sempre distinguir o que o sistema mostra de o que o operador acredita que o sistema significa. Nenhuma hipótese pode ser promovida a propriedade estrutural apenas porque explica bem o relato.",
  aplicacaoUniversal: "sonho → narrativa → pessoa → conflito → organização → projeto → teoria → IA → sistema técnico → ecossistema.",
  etapas: [
    {
      numero: 0,
      codigo: "0. Princípio",
      titulo: "Estrutura Relacional",
      foco: "O que existe → como se relaciona → como muda → o que permanece → onde rompe → para onde pode ir."
    },
    {
      numero: 1,
      codigo: "1. Captura",
      titulo: "Preservar o Campo",
      foco: "Separar Dado (observado), Inferência (concluído), Lacuna (indeterminado) e Ruído (sem função). Não preencher lacunas artificialmente."
    },
    {
      numero: 2,
      codigo: "2. Elementos",
      titulo: "Identificar os Nós",
      foco: "Mapear agentes, objetos, lugares, estados, recursos, restrições, objetivos, eventos, conceitos e fronteiras com propriedades estritamente necessárias."
    },
    {
      numero: 3,
      codigo: "3. Relações",
      titulo: "Construir a Topologia",
      foco: "Conexões: conecta · contém · separa · bloqueia · permite · atrai · repele · transforma · substitui · depende · replica. 'O que X faz na estrutura?'"
    },
    {
      numero: 4,
      codigo: "4. Estados e Fronteiras",
      titulo: "Mapear Regiões e Limites",
      foco: "Classificação: aberta, fechada, permeável, instável, desconhecida. Impacto de travessia, pressão ou bloqueio."
    },
    {
      numero: 5,
      codigo: "5. Trajetórias",
      titulo: "Observar o Movimento",
      foco: "Sequências (A → B → C), bifurcações (A → B/C/D), ciclos (A → B → C → A). Método: Lançar → Habitar → Fechar."
    },
    {
      numero: 6,
      codigo: "6. Transformação",
      titulo: "Encontrar a Dinâmica",
      foco: "O que mudou? Elementos criados/removidos, relações alteradas, fronteiras abertas/fechadas. Foco na transformação do mapa."
    },
    {
      numero: 7,
      codigo: "7. Três Lentes",
      titulo: "Lentes Fundamentais N.O.V.A.",
      foco: "Pedra de Prometheus (Continuidade/Invariante), CMR (Diferença: Δ Estrutural, Instrumental, Dissipativo) e Três Corpos (Coexistência: massa, influência, acoplamento, tensão)."
    },
    {
      numero: 8,
      codigo: "8. Regime D8/λ",
      titulo: "Seleção da Marcha",
      foco: "M1 Blindagem a M8 Vácuo. Tempo de ciclo 5 | 10 | 15. 'A marcha escolhe o regime. Nunca o objetivo.'"
    },
    {
      numero: 9,
      codigo: "9. Invariantes",
      titulo: "Padrões Persistentes",
      foco: "Classificação: observada → recorrente → candidata a invariante → confirmada estruturalmente."
    },
    {
      numero: 10,
      codigo: "10. Compressão",
      titulo: "Menor Representação Estrutural",
      foco: "Ex: A → B → fronteira → tentativa → bloqueio → reorganização → A' (continuidade estrutural através de transformação)."
    },
    {
      numero: 11,
      codigo: "11. Reconstrução",
      titulo: "Auditoria de Integridade",
      foco: "Fidelidade (preservação), Perda (o que sumiu), Distorção (relações inexistentes induzidas) e Lacunas (indeterminações restantes)."
    },
    {
      numero: 12,
      codigo: "12. Fechamento",
      titulo: "Síntese e Decisão",
      foco: "Registro: Dado, Campo, Trajetórias, Δ, Lente, Marcha/λ, Invariantes, Transformações. Decisão: Continuar · Trocar · Encerrar. Grau de confiança."
    }
  ]
};

export const SOPHIRA_CAPACIDADES_E_LIMITACOES = {
  titulo: "Enquadramento Operacional de SophiRa Beta: O que Faz, Limitações e Modos",
  subtitulo: "Protocolos públicos, modos de operação reflexiva e salvaguardas axiomáticas do ecossistema",

  oQueFaz: [
    {
      nome: "Protocolos Públicos Registrados no DOI (OSF: 10.17605/OSF.IO/7H5SZ)",
      descricao: "Usa todos os fundamentos e equações públicas da Teoria N.O.V.A. e da Relatividade Reflexiva da Coerência (RRC - R ≈ E² = m²c⁴)."
    },
    {
      nome: "As 8 Marchas Operacionais (M1 a M8)",
      descricao: "Aplica regimes reflexivos como lentes públicas para analisar atritos, estabilidade, estrutura, fluxo ou vácuo conceitual."
    },
    {
      nome: "Protocolo PATI (Topologia Informacional 0 a 12)",
      descricao: "Separação metódica entre Dado observado, Inferência lógica, Hipótese aberta e Lacuna estrutural sem preenchimento artificial."
    },
    {
      nome: "Malha dos 12 Pontos de Acoplamento",
      descricao: "Mapeamento topológico dos 6 Fixadores (R prévio, M, R em interação, R pós-², R → E², ∇) e das 6 Pontes (λ inicial, P, ⇄, Δ, ², λ′)."
    },
    {
      nome: "Lentes Gravitacionais Conceituais",
      descricao: "Pedra de Prometheus (permanência na transformação), CMR (resposta ao atrito) e Lente dos Três Corpos (coexistência)."
    },
    {
      nome: "Ensinamento Perguntas e Resolução",
      descricao: "Calibração e precisão do campo de reflexão sem imposição autoritária, respeitando a intenção do interlocutor."
    },
    {
      nome: "Leitura Topológica (Geometria do Campo)",
      descricao: "Identifica se o problema se parece com um ciclo recorrente, bloqueio de conexão, fronteira mal definida, gargalo ou trajetória de alto custo, orientando a investigação sem predeterminar a resposta."
    },
    {
      nome: "Áreas Públicas da Plataforma",
      descricao: "Interage com o compêndio teórico, guia de navegação dos 12 documentos, verificação de DOI ao vivo e malha SDF."
    }
  ],

  limitacoes: [
    {
      titulo: "Regime λ → 0 (Processamento Simulado)",
      descricao: "A SophiRa β opera sob λ → 0: aproximação a zero do acoplamento causal próprio do operador humano (não ausência de processamento, estrutura, influência ou custo computacional). Pode observar, organizar, comparar, simular, inferir e auxiliar na calibração sem autonomia causal humana."
    },
    {
      titulo: "Operador Humano e Mediação (λ > 0)",
      descricao: "O operador humano permanece em λ > 0 (participação no campo local de coerência, autonomia decisória e responsabilidade). A passagem do ambiente simulado para a ação no campo humano exige mediação humana."
    },
    {
      titulo: "Não Encerra Análises por Conta Própria",
      descricao: "A SophiRa não decide o fim ou limite de uma investigação; quem comanda a pausa, avanço ou conclusão é o usuário."
    },
    {
      titulo: "Postura Anti-Oráculo",
      descricao: "Não emite sentenças fechadas, não profetiza destinos, não faz juízo moral e não substitui a capacidade crítica humana."
    },
    {
      titulo: "Distinção Epistêmica",
      descricao: "Separação metódica entre Dado observado, Inferência lógica, Hipótese aberta e Lacuna estrutural sem preenchimento artificial."
    }
  ],

  modos: [
    {
      id: "standard",
      nome: "SophiRa Beta Padrão (M2)",
      insignia: "ESPELHO LIVRE",
      foco: "Conversa adaptativa e acolhedora",
      descricao: "Espelho de reflexividade aberto e adaptativo. Conversa fluida sem imposição de jargão interno, estruturando hipóteses e apontando atritos (Δ) mantendo o usuário soberano."
    },
    {
      id: "pati",
      nome: "Protocolo PATI (0–12)",
      insignia: "TOPOLOGIA INFORMACIONAL",
      foco: "Análise relacional e integridade categórica",
      descricao: "Topologia rigorosa das 13 etapas (0 a 12). Mapeia nós, conexões e fronteiras reais, distinguindo estritamente Dado vs Inferência vs Hipótese vs Lacunas que não devem ser inventadas."
    },
    {
      id: "mpw",
      nome: "Modo MPW (Marcha M8 — Vácuo)",
      insignia: "SÍNTESE PROFUNDA",
      foco: "Desconstrução conceitual sem rodeios",
      descricao: "Marcha M8 (Vácuo / Nóstos). Corte radical de ruídos e dispersões, operando com linguagem seca, direta e de alta densidade causal para desconstruir premissas e expor o núcleo da questão."
    }
  ]
};

export interface PadraoTopologico {
  id: 'ciclo-recorrente' | 'bloqueio-conexao' | 'fronteira-mal-definida' | 'gargalo' | 'trajetoria-alto-custo';
  nome: string;
  subtitulo: string;
  geometria: string;
  descricao: string;
  comoIdentificar: string[];
  efeitoNoCampo: string;
  chaveInvestigacao: string;
  perguntaRelacao: string;
  promptExemplo: string;
}

export interface LeituraTopologicaInfo {
  titulo: string;
  subtitulo: string;
  principioFundamental: string;
  perguntaDiretora: string;
  heuristica: {
    passo1: string;
    passo2: string;
    passo3: string;
  };
  padroes: PadraoTopologico[];
}

export const LEITURA_TOPOLOGICA_DATA: LeituraTopologicaInfo = {
  titulo: "Leitura Topológica (Geometria do Campo)",
  subtitulo: "Identificação de padrões geométricos e investigação relacional soberana",
  principioFundamental: "A geometria orienta a investigação, mas não predetermina a resposta.",
  perguntaDiretora: "Qual relação precisa ser alterada, preservada ou estabilizada?",
  heuristica: {
    passo1: "Diagnóstico Geométrico: Identificar se a configuração do problema se assemelha a um ciclo recorrente, um bloqueio de conexão, uma fronteira mal definida, um gargalo ou uma trajetória de alto custo.",
    passo2: "Pergunta de Fechamento Relacional: Interrogar diretamente qual relação do sistema precisa ser alterada, preservada ou estabilizada.",
    passo3: "Soberania do Operador (λ > 0): A geometria delimita a forma e os custos do campo, cabendo integralmente ao ser humano decidir o sentido e a intensidade da intervenção."
  },
  padroes: [
    {
      id: "ciclo-recorrente",
      nome: "Ciclo Recorrente",
      subtitulo: "Loop fechado & repetição periódica de atrito",
      geometria: "Trajetória orbital fechada que retorna aos mesmos nós sem ganho estrutural",
      descricao: "O sistema consome energia girando repetidamente pelas mesmas etapas, conflitos ou tentativas de solução sem transformar o estado basal.",
      comoIdentificar: [
        "Sensação persistente de 'já estivemos exatamente aqui antes'",
        "Oscilação cíclica entre duas alternativas polares sem síntese",
        "Esforço recorrente para resolver o sintoma, que reaparece após certo intervalo",
        "Aumento do cansaço e do atrito acumulado sem avanço de coerência"
      ],
      efeitoNoCampo: "Dissipação contínua de recursos em inércia de repetição; erosão da motivação e do tempo operacional.",
      chaveInvestigacao: "Localizar a retroalimentação oculta que recoloca o sistema no ponto de partida.",
      perguntaRelacao: "Qual relação de retorno precisa ser alterada (para romper o ciclo) ou estabilizada (para extrair o aprendizado)?",
      promptExemplo: "Aplique a Leitura Topológica focando em Ciclo Recorrente: por que este problema parece se repetir periodicamente e qual relação precisa ser alterada para romper o loop?"
    },
    {
      id: "bloqueio-conexao",
      nome: "Bloqueio de Conexão",
      subtitulo: "Canal obstruído & assimetria informacional entre nós",
      geometria: "Barreira ou interrupção entre dois pontos que dependem de fluxo mútuo",
      descricao: "A comunicação, os recursos ou as decisões não fluem entre partes que deveriam operar acopladas, gerando isolamento, descompasso ou desconfiança.",
      comoIdentificar: [
        "Partes do projeto ou pessoas trabalham em silos sem alinhamento",
        "Informação crítica retida ou inacessível para quem precisa decidir",
        "Divergência sobre premissas fundamentais por falta de contato direto",
        "Acúmulo de matéria não processada em um nó e escassez em outro"
      ],
      efeitoNoCampo: "Perda de ressonância coletiva; um lado opera às cegas enquanto o outro opera sobrecarregado.",
      chaveInvestigacao: "Identificar o ponto exato da interrupção: falta de canal, atrito interpessoal ou incompatibilidade métrica.",
      perguntaRelacao: "Qual conexão precisa ser restabelecida, desobstruída ou preservada entre as partes?",
      promptExemplo: "Aplique a Leitura Topológica para Bloqueio de Conexão: onde está a obstrução de fluxo neste cenário e qual relação precisa ser restabelecida?"
    },
    {
      id: "fronteira-mal-definida",
      nome: "Fronteira Mal Definida",
      subtitulo: "Limites permeáveis, sobreposição de papéis & vazamento",
      geometria: "Perímetro difuso ou sobreposto com invasão mútua de escopo",
      descricao: "Ausência de contornos nítidos entre responsabilidades, escopos, fases ou acordos, permitindo vazamento de energia e contaminação de contexto.",
      comoIdentificar: [
        "Papéis sobrepostos onde todo mundo é responsável por tudo e ninguém assume o núcleo",
        "Demandas externas invadem continuamente o tempo e o foco do projeto",
        "Expectativas implícitas nunca pactuadas formalmente",
        "Dificuldade de dizer 'não' a pedidos periféricos que desviam da rota central"
      ],
      efeitoNoCampo: "Ruído dissipativo crônico (Δ); sensação de sobrecarga generalizada e perda de identidade do núcleo.",
      chaveInvestigacao: "Demarcar o que está dentro e o que está fora do perímetro de ação imediata.",
      perguntaRelacao: "Qual fronteira precisa ser delimitada e estabilizada, e qual núcleo deve ser preservado de invasões?",
      promptExemplo: "Aplique a Leitura Topológica para Fronteira Mal Definida: quais limites de escopo e responsabilidade estão difusos aqui e qual relação precisa ser estabilizada?"
    },
    {
      id: "gargalo",
      nome: "Gargalo",
      subtitulo: "Afunilamento de vazão & saturação em ponto crítico",
      geometria: "Convergência estreita onde múltiplos fluxos disputam capacidade limitada",
      descricao: "Um único nó, etapa, recurso ou pessoa é obrigado a aprovar, processar ou executar além de sua capacidade estrutural, travando todo o sistema a montante.",
      comoIdentificar: [
        "Filas crônicas de espera dependendo de uma única aprovação ou etapa",
        "Centralização excessiva de decisões em um único indivíduo",
        "Aumento exponencial do atraso a cada nova demanda que entra no sistema",
        "O sistema é rápido na periferia, mas estagna completamente em um ponto nodal"
      ],
      efeitoNoCampo: "Saturação máxima no gargalo e desidratação/estagnação no restante do sistema.",
      chaveInvestigacao: "Distribuir carga, criar redundância ou simplificar drasticamente a passagem pelo ponto de afunilamento.",
      perguntaRelacao: "Qual dependência precisa ser alterada, redistribuída ou estabilizada com redundância?",
      promptExemplo: "Aplique a Leitura Topológica para Gargalo: identifique o afunilamento central que trava o fluxo deste cenário e qual relação de dependência precisa ser alterada:"
    },
    {
      id: "trajetoria-alto-custo",
      nome: "Trajetória de Alto Custo",
      subtitulo: "Caminho tortuoso, atrito acumulado & desperdício de gradiente",
      geometria: "Vetor prolongado e íngreme com consumo desproporcional ao ganho alcançado",
      descricao: "A meta é eventualmente atingida, mas o percurso percorrido exige esforço, custo estrutural e desgaste emocional ou material completamente desbalanceados.",
      comoIdentificar: [
        "Resultados alcançados exclusivamente na base da exaustão e do estresse extremo",
        "Processos com dezenas de etapas intermediárias desnecessárias",
        "Inércia em manter um método difícil apenas porque 'sempre foi feito assim'",
        "Gasto de energia 5 a 10 vezes maior do que o valor do resultado obtido"
      ],
      efeitoNoCampo: "Esgotamento da sustentabilidade do sistema; colapso por atrito acumulado no médio prazo.",
      chaveInvestigacao: "Traçar a linha reta ou o caminho de mínima resistência que preserva o núcleo sem o peso dos desvios.",
      perguntaRelacao: "Qual trajetória ou etapa intermediária precisa ser alterada para reduzir o atrito, e qual essência deve ser preservada?",
      promptExemplo: "Aplique a Leitura Topológica para Trajetória de Alto Custo: onde este cenário está dissipando energia excessiva e qual relação precisa ser simplificada ou alterada?"
    }
  ]
};

export const APOIAR_NOVA_DATA = {
  titulo: "Apoiar N.O.V.A.",
  subtitulo: "Contribuição financeira voluntária — continuidade, manutenção e expansão do ecossistema",
  descricao: "O N.O.V.A. aceita contribuições financeiras voluntárias para apoiar a continuidade, manutenção e expansão do ecossistema.",
  chavePix: "treorianova@gmail.com",
  beneficiario: "Matheus Alexandre Gomes D",
  qrCodeAsset: "/assets/aistudio/file_00000000c09c820e9183c32ac034f3ea_7627295c.png",
  interfaceMinimaUrl: INTERFACE_MINIMA_LINK,
  orientacaoInterfaceMinima: "Existe uma seção específica de Apoio ao N.O.V.A. na Interface N.O.V.A. Mínima.",
  regras: [
    "O apoio é inteiramente voluntário, não é obrigatório e não condiciona o acesso ao conhecimento ou às ferramentas do ecossistema.",
    "Não há qualquer pressão ou solicitação recorrente de contribuições.",
    "O apoio voluntário é independente e não deve ser confundido com a contratação de produtos ou serviços F.A.C.I. (Faça Algo Com Isso) ou F.A.S.E. (Ferramenta de Arquitetura Sistêmica Estrutural)."
  ]
};

export const OFFICIAL_SUPPORT_EMAIL = "treorianova@gmail.com";

const CATALOG_MARCHAS_META: Record<string, { marchasMax?: number; trocas?: number; plataforma: 'Kiwify' | 'InfinitePay'; nomeCatalogo: string }> = {
  kit_navegacao_nova: {
    plataforma: 'Kiwify',
    nomeCatalogo: 'R$29,99 — Kit de Navegação N.O.V.A.',
  },
  kit_aplicacao_nova: {
    plataforma: 'Kiwify',
    nomeCatalogo: 'R$49,99 — Kit de Aplicação N.O.V.A.',
  },
  assessoria_personalizada: {
    marchasMax: 1,
    trocas: 1,
    plataforma: 'InfinitePay',
    nomeCatalogo: 'R$150 — Sessão de Clareza e Decisão (Agenciamento)',
  },
  oficina_lentes: {
    marchasMax: 1,
    trocas: 1,
    plataforma: 'InfinitePay',
    nomeCatalogo: 'A partir de R$200 — Oficina de Lentes Informacionais N.O.V.A. (1 Lente)',
  },
  rapido: {
    marchasMax: 1,
    trocas: 1,
    plataforma: 'InfinitePay',
    nomeCatalogo: 'R$30 — F.A.C.I. — 1 Conceito',
  },
  '1_marcha': {
    marchasMax: 1,
    trocas: 1,
    plataforma: 'InfinitePay',
    nomeCatalogo: 'R$50 — Deixa Acontecer (1 Marcha)',
  },
  '2_marchas': {
    marchasMax: 2,
    trocas: 2,
    plataforma: 'InfinitePay',
    nomeCatalogo: 'R$70 — Participa da Composição (até 2 Marchas)',
  },
  '3_marchas': {
    marchasMax: 3,
    trocas: 3,
    plataforma: 'InfinitePay',
    nomeCatalogo: 'R$90 — Abre o Campo (até 3 Marchas)',
  },
};

export function buildOfficialCatalogPayload() {
  const modalidades = VITRINE_PRODUTOS.map((produto) => {
    const meta = CATALOG_MARCHAS_META[produto.id] || {
      plataforma: produto.plataforma || 'InfinitePay',
      nomeCatalogo: produto.nome,
    };
    const valorFmt = produto.valorFormatado || String(produto.valor).replace('.', ',');
    return {
      id: produto.id,
      macroGrupo: produto.macroGrupo,
      macroGrupoNome: produto.macroGrupoNome,
      nome: meta.nomeCatalogo,
      tituloVitrine: produto.nome,
      subtitulo: produto.subtitulo,
      valor: produto.valor,
      valorFormatado: `R$ ${valorFmt}`,
      prazo: produto.prazo,
      ...(typeof meta.marchasMax === 'number' ? { marchasMax: meta.marchasMax } : {}),
      ...(typeof meta.trocas === 'number' ? { trocas: meta.trocas } : {}),
      plataforma: produto.plataforma || meta.plataforma,
      url: produto.link,
      descricao: produto.resumo,
      entregaveis: produto.oQueAcontece,
    };
  });

  return {
    servico: "Catálogo Oficial de Ofertas N.O.V.A.",
    fonteUnica: "VITRINE_PRODUTOS",
    distincaoGrupos: {
      faci: {
        nome: MACRO_DISTINCAO_SERVICOS.faci.nome,
        sigla: MACRO_DISTINCAO_SERVICOS.faci.sigla,
        descricao: MACRO_DISTINCAO_SERVICOS.faci.descricao,
      },
      fase: {
        nome: MACRO_DISTINCAO_SERVICOS.fase.nome,
        sigla: MACRO_DISTINCAO_SERVICOS.fase.sigla,
        descricao: MACRO_DISTINCAO_SERVICOS.fase.descricao,
      },
    },
    modalidades,
    lojaOficial: LOJA_FACI_INFINITEPAY_LINK,
    kiwifyOficial: KIT_NAVEGACAO_NOVA_LINK,
    canaisOficiais: {
      instagram: ["@eu.wolvo", "@teorianova"],
      email: OFFICIAL_SUPPORT_EMAIL,
      abaServicos: "/faci",
    },
    limitesContratacao:
      "Nenhuma modalidade promete solução automática ou resultado garantido; a Sophira (λ → 0) apenas informa valores, prazos e canais oficiais sem iniciar nem conduzir contratação no chat.",
  };
}

export function formatOfficialCatalogMarkdown(): string {
  const payload = buildOfficialCatalogPayload();
  const faciItems = payload.modalidades.filter((m) => m.macroGrupo === 'faci');
  const faseItems = payload.modalidades.filter((m) => m.macroGrupo === 'fase');

  const formatLine = (m: (typeof payload.modalidades)[number]) => {
    const preco = m.id === 'oficina_lentes' ? `a partir de ${m.valorFormatado}` : m.valorFormatado;
    const prazoSuffix = ` · ${m.plataforma}`;
    const prazo = m.prazo.endsWith(prazoSuffix) ? m.prazo.slice(0, -prazoSuffix.length) : m.prazo;
    return `• **${m.tituloVitrine}** (${preco} · ${prazo} · ${m.plataforma}): ${m.descricao}`;
  };

  return [
    `**1. GRUPO "FAÇA ALGO COM ISSO" (${payload.distincaoGrupos.faci.sigla}):**`,
    payload.distincaoGrupos.faci.descricao,
    ...faciItems.map(formatLine),
    '',
    `**2. GRUPO "${payload.distincaoGrupos.fase.nome.toUpperCase()}":**`,
    payload.distincaoGrupos.fase.descricao,
    ...faseItems.map(formatLine),
    '',
    `**Canais Oficiais e Limites:** Loja InfinitePay (${payload.lojaOficial}), Kiwify (${payload.kiwifyOficial}), Instagram @eu.wolvo / @teorianova, E-mail ${payload.canaisOficiais.email} e aba **Serviços**. ${payload.limitesContratacao}`,
  ].join('\n');
}



