/**
 * Fonte única de encaminhamento comercial e prático (Loja Oficial InfinitePay / F.A.C.I.)
 * da Interface N.O.V.A. Mínima.
 *
 * Sincronizado com a vitrine oficial em https://loja.infinitepay.io/teoria-nova
 * Data da verificação oficial: 2026-12-23
 *
 * Regras preservadas:
 * - E-mail oficial único (contato e Chave Pix): treorianova@gmail.com
 * - URLs públicas originais preservadas integralmente.
 * - F.A.C.I. = Faça Algo Com Isso.
 * - F.A.S.E. = Ferramenta de Arquitetura Sistêmica Estrutural (citada na área de acesso à InfinitePay).
 */

export interface CommercialOffer {
  id: string;
  nome: string;
  nomeLojaOficial: string;
  categoria: "Kit" | "Serviço" | "F.A.C.I.";
  paraQuem: string;
  oqueRecebe: string;
  preco: string;
  prazo: string;
  formatoEntrega: string;
  condicoesEMateria?: string;
  naoPromete: string;
  ctaLabel: string;
  ctaUrl: string;
}

export interface FaciPreviewField {
  ordem: string;
  campo: string;
  descricao: string;
}

export const COMMERCIAL_CATALOG_META = {
  regimeDeclaration: "N.O.V.A. · APLICAÇÃO · CIRCULAÇÃO",
  verifiedDate: "2026-12-23",
  faciAcronym: "F.A.C.I.",
  faciMeaning: "Faça Algo Com Isso",
  faseAcronym: "F.A.S.E.",
  faseMeaning: "Ferramenta de Arquitetura Sistêmica Estrutural",
  storeName: "Loja Oficial InfinitePay",
  storeUrl: "https://loja.infinitepay.io/teoria-nova",
  storeCategories: [
    "F.A.C.I. — Faça Algo Com Isso",
    "Documentação",
    "F.A.S.E. — Ferramenta de Arquitetura Sistêmica Estrutural",
  ],
  faciFormUrl: "https://forms.gle/gci1pAMAMTLTL5fd9",
  faciFormRequiresGoogleLogin: true,
  faciLoginNote:
    "Exige login Google para envio. Consulte a prévia pública dos campos abaixo antes de sair desta página.",
  formsEntradaUrl: "https://forms.gle/vhhzLTRmc7g5uP938",
  formsEntradaRequiresGoogleLogin: false,
  contactEmail: "treorianova@gmail.com",
  pixKeyEmail: "treorianova@gmail.com",
  whatsappNumber: "11 94833-9107",
  pricingSourceNote:
    "Valores, prazos e condições abaixo refletem o catálogo público da loja oficial InfinitePay (loja.infinitepay.io/teoria-nova) consultado em 2026-12-23. Confirme sempre as condições vigentes na página de cada item antes da contratação.",
  postPaymentPathNote:
    "Kits digitais possuem acesso automático pela área de membros Kiwify ou envio manual nas compras diretas pela InfinitePay mediante comprovante para treorianova@gmail.com. Modalidades F.A.C.I. e Oficina seguem via Formulário de Entrada após o pagamento.",
  copyrightAndTermsNote:
    "Titularidade e direitos autorais do material enviado permanecem com o cliente (sem cessão de direitos). No F.A.C.I., você pode optar por autorizar ou não o estudo da intervenção realizada para evolução do Ecossistema N.O.V.A.",
  faciPreviewFields: [
    {
      ordem: "1",
      campo: "Identificação e contato de retorno",
      descricao: "Nome/referência do solicitante e canal preferencial para envio da devolutiva.",
    },
    {
      ordem: "2",
      campo: "Matéria enviada (1 unidade delimitada)",
      descricao:
        "Ideia, conceito, texto, imagem, projeto, teoria, problema ou situação ainda não organizada.",
    },
    {
      ordem: "3",
      campo: "Objetivo prático e restrições reais",
      descricao: "O que deseja examinar, limites disponíveis e contexto relevante da matéria.",
    },
    {
      ordem: "4",
      campo: "Modalidade contratada (1 Conceito / 1, 2 ou 3 Marchas)",
      descricao:
        "Seleção compatível com o item adquirido na loja (ou opção de composição/D8 conforme modalidade).",
    },
  ] as FaciPreviewField[],
};

export const COMMERCIAL_OFFERS: CommercialOffer[] = [
  {
    id: "kit-navegacao",
    nome: "Kit de Navegação N.O.V.A.",
    nomeLojaOficial: "Kit de Navegação N.O.V.A.",
    categoria: "Kit",
    paraQuem:
      "Quem está iniciando e deseja compreender a proposta da RRC, relações causais e instrumentos de leitura.",
    oqueRecebe:
      "Três documentos digitais em PDF: Protocolo de Saída, Guia de Navegação e Manifesto 02.",
    preco: "R$ 29,99",
    prazo: "Acesso digital após confirmação",
    formatoEntrega:
      "Área de membros Kiwify (automática) ou envio manual via InfinitePay mediante comprovante para treorianova@gmail.com.",
    condicoesEMateria: "Produto digital em PDF — acesso mediante aquisição.",
    naoPromete: "Não inclui sessão individual ao vivo, consultoria nem certificação.",
    ctaLabel: "Abrir Kit de Navegação na loja",
    ctaUrl: "https://loja.infinitepay.io/teoria-nova/mwn4934-kit-de-navegacao-causal-e-leitura-reflexiv",
  },
  {
    id: "kit-aplicacao",
    nome: "Kit de Aplicação N.O.V.A.",
    nomeLojaOficial: "Kit de Aplicação N.O.V.A.",
    categoria: "Kit",
    paraQuem:
      "Quem deseja avançar da familiarização inicial para o contato com instrumentos de observação e aplicação.",
    oqueRecebe:
      "Três documentos complementares: Habilidades Condicionadas, Atlas N.O.V.A. e Lentes Gravitacionais Informacionais.",
    preco: "R$ 49,99 (pagamento único)",
    prazo: "Acesso digital após confirmação",
    formatoEntrega:
      "Área de membros Kiwify (automática) ou envio manual via InfinitePay mediante comprovante para treorianova@gmail.com.",
    condicoesEMateria: "Produto digital — pagamento único.",
    naoPromete: "Não inclui sessão individual ao vivo nem acompanhamento contínuo.",
    ctaLabel: "Abrir Kit de Aplicação na loja",
    ctaUrl: "https://loja.infinitepay.io/teoria-nova/hwf1966-kit-de-aplicacao-nova",
  },
  {
    id: "sessao-clareza-decisao",
    nome: "Seção de Clareza e Decisão",
    nomeLojaOficial: "Seção de Clareza e Decisão",
    categoria: "Serviço",
    paraQuem:
      "Quem precisa organizar um problema delimitado, comparar alternativas e identificar caminhos de ação.",
    oqueRecebe:
      "Sessão individual de até 1 hora (Abordagem Sintetista N.O.V.A.) + análise estrutural + devolutiva escrita com síntese e ação recomendada.",
    preco: "R$ 150,00",
    prazo: "Agendamento após contratação",
    formatoEntrega: "Sessão individual de até 1h e devolutiva escrita.",
    condicoesEMateria:
      "Foco em um problema ou situação delimitada; inclui uma sessão individual e sua devolutiva.",
    naoPromete:
      "Não inclui acompanhamento contínuo ou execução das ações recomendadas; não é terapia nem consultoria médica/jurídica.",
    ctaLabel: "Abrir Seção de Clareza na loja",
    ctaUrl: "https://loja.infinitepay.io/teoria-nova/jsv6438-assessoria-personalizada",
  },
  {
    id: "oficina-lentes-informacionais",
    nome: "Oficina de Lentes Informacionais N.O.V.A. (1 Lente)",
    nomeLojaOficial: "Oficina de Lentes Informacionais N.O.V.A.",
    categoria: "Serviço",
    paraQuem:
      "Quem traz uma situação, problema, texto, projeto ou conflito e precisa reorganizar o campo de observação com uma Lente.",
    oqueRecebe:
      "Operação estruturada sobre 1 unidade de matéria aplicando uma Lente Gravitacional Informacional pertinente à situação.",
    preco: "A partir de R$ 200,00",
    prazo: "Entrega e valor final variam conforme complexidade",
    formatoEntrega:
      "Após pagamento, envio da matéria pelo Formulário de Entrada da Oficina.",
    condicoesEMateria:
      "1 Lente sobre 1 unidade de matéria. Materiais muito extensos ou múltiplos documentos podem exigir avaliação prévia.",
    naoPromete:
      "Não promete resposta específica, solução predeterminada ou resultado garantido; altera o campo de observação sem substituir sua decisão (λ > 0).",
    ctaLabel: "Abrir Oficina de Lentes na loja",
    ctaUrl: "https://loja.infinitepay.io/teoria-nova/btc1758-oficina-de-lentes-informacionais-nova",
  },
  {
    id: "faci-rapido-1-conceito",
    nome: "F.A.C.I. Rápido — 1 Conceito (Faça Algo Com Isso)",
    nomeLojaOficial: "Faça Algo Com Isso — 1 Conceito",
    categoria: "F.A.C.I.",
    paraQuem:
      "Primeira intervenção focal sobre uma ideia, conceito, pergunta, texto, argumento ou situação delimitada.",
    oqueRecebe:
      "Intervenção conceitual estruturada trabalhando 1 Conceito (unidade delimitada de entrada) com devolutiva correspondente.",
    preco: "R$ 30,00",
    prazo: "Até 24h após envio do formulário preenchido",
    formatoEntrega:
      "Devolutiva estruturada após envio da matéria pelo formulário indicado na compra.",
    condicoesEMateria:
      "Trabalha com 1 Conceito (não exige conhecimento prévio da N.O.V.A. ou das Marchas).",
    naoPromete:
      "Não promete solução predeterminada nem substitui acompanhamento contínuo ou decisão humana (λ > 0).",
    ctaLabel: "Abrir F.A.C.I. Rápido (1 Conceito)",
    ctaUrl: "https://loja.infinitepay.io/teoria-nova/ecn1894-faca-algo-com-isso-1-conceito",
  },
  {
    id: "faci-1-marcha",
    nome: "F.A.C.I. 1 Marcha — Deixa acontecer",
    nomeLojaOficial: "Faça Algo Com Isso— 1 Marcha, Deixa acontecer",
    categoria: "F.A.C.I.",
    paraQuem:
      "Quem traz uma unidade de matéria (ideia, texto, imagem, projeto, teoria ou impasse) e busca leitura ou reorganização sob 1 Marcha.",
    oqueRecebe:
      "Intervenção estruturada definida por 1 Marcha (escolhida por você, por D8 ou automática): leitura, síntese, conexão, provocação ou reorganização.",
    preco: "R$ 50,00",
    prazo: "Entrega em até 48h",
    formatoEntrega:
      "Após pagamento, envio da matéria pelo Formulário de Entrada F.A.C.I. ou canais oficiais.",
    condicoesEMateria:
      "1 unidade de matéria. Conteúdos muito extensos ou múltiplos documentos podem exigir outra modalidade ou avaliação prévia.",
    naoPromete:
      "Não promete resposta específica, solução predeterminada ou resultado garantido; a Marcha define o regime, não o objetivo.",
    ctaLabel: "Abrir F.A.C.I. 1 Marcha na loja",
    ctaUrl: "https://loja.infinitepay.io/teoria-nova/uux2341-faci-1-marcha",
  },
  {
    id: "faci-2-marchas",
    nome: "F.A.C.I. 2 Marchas — Brinca com a Composição",
    nomeLojaOficial: "Faça Algo Com Isso — 2 Marchas, Brinca com a Composição",
    categoria: "F.A.C.I.",
    paraQuem:
      "Quem precisa relacionar forças e tensões combinando até 2 Marchas (+ - * / ou D8) sobre uma matéria.",
    oqueRecebe:
      "Intervenção estruturada com até 2 Marchas participantes e a relação composicional entre elas sobre a matéria enviada.",
    preco: "R$ 70,00",
    prazo: "Entrega em até 48h",
    formatoEntrega:
      "Após pagamento, envio da matéria pelo Formulário de Entrada F.A.C.I.",
    condicoesEMateria:
      "1 unidade de matéria. Materiais muito extensos ou múltiplos documentos podem exigir outra modalidade ou avaliação prévia.",
    naoPromete:
      "Não promete solução predeterminada nem resultado garantido; não substitui responsabilidade decisória do solicitante.",
    ctaLabel: "Abrir F.A.C.I. 2 Marchas na loja",
    ctaUrl: "https://loja.infinitepay.io/teoria-nova/ghw8122-faci-2-marchas",
  },
  {
    id: "faci-3-marchas",
    nome: "F.A.C.I. 3 Marchas — Abre o Campo",
    nomeLojaOficial: "Faça Algo Com Isso — 3 Marchas, Abre o Campo",
    categoria: "F.A.C.I.",
    paraQuem:
      "Demandas que pedem ampliação de campo e composição entre até 3 Marchas (+ - * /, D8 ou composição aberta).",
    oqueRecebe:
      "Intervenção estruturada ampliada com até 3 Marchas atuando em relação sobre a matéria enviada.",
    preco: "R$ 90,00",
    prazo: "Entrega em até 48h",
    formatoEntrega:
      "Após pagamento, envio da matéria pelo Formulário de Entrada F.A.C.I.",
    condicoesEMateria:
      "1 unidade de matéria. Conteúdos muito extensos ou múltiplos documentos podem exigir avaliação prévia.",
    naoPromete:
      "Não promete resposta específica ou resultado garantido; não substitui decisão humana nem suporte médico/jurídico.",
    ctaLabel: "Abrir F.A.C.I. 3 Marchas na loja",
    ctaUrl: "https://loja.infinitepay.io/teoria-nova/kpd3880-faci-3-marchas",
  },
];
