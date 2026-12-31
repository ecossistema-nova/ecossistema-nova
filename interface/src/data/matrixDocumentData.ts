import { DOI_CANONICO, DOI_URL } from "../config/doiConfig.ts";
import { MATRIX_SOURCE_VERSION } from "./mesh12Catalog.ts";

export type MatrixConnectionTarget =
  | {
      kind: "tab";
      label: string;
      tab: "home" | "modules" | "specialized" | "wiki" | "doi" | "criador" | "interop" | "atlas" | "apoiar";
    }
  | {
      kind: "moduleStep";
      label: string;
      step: number;
    }
  | {
      kind: "wiki";
      label: string;
      layer: "camada1" | "camada2" | "camada3" | "protocols" | "catalog" | "lenses";
      pageId?: string;
    }
  | {
      kind: "homeBlock";
      label: string;
      elementId: string;
      expandKind:
        | "theory"
        | "simulator"
        | "prometheus"
        | "acronym"
        | "five-modules"
        | "quick-actions"
        | "permanent-rules"
        | "intent-paths"
        | "none";
    }
  | {
      kind: "sophira";
      label: string;
      promptTitle?: string;
      promptSummary?: string;
    };

export interface MatrixSectionItem {
  id: string;
  number: string;
  title: string;
  pageRange: string;
  category: "fundamento" | "arquitetura" | "operacao";
  categoryLabel: string;
  summary: string;
  keyItems: string[];
  connections: MatrixConnectionTarget[];
}

export const MATRIX_DOCUMENT_META = {
  title: "ECOSSISTEMA N.O.V.A.",
  subtitle: "O que tentamos demonstrar, como fazemos e onde aprofundar",
  versionId: MATRIX_SOURCE_VERSION.id,
  sha256Prefix: MATRIX_SOURCE_VERSION.sha256Prefix,
  pdfPath: MATRIX_SOURCE_VERSION.pdfPath,
  totalPages: MATRIX_SOURCE_VERSION.totalPages,
  doi: DOI_CANONICO,
  doiUrl: DOI_URL,
  authorRef: "Silva, Matheus A. G. D. (2025). A Relatividade Reflexiva da Coerência. OSF.",
  canonicalNote:
    "Referência estrutural central fora da numeração 1–12 (edição ativa de 23 páginas · versão 31c97da4, Seções 1–10 + Logos oficiais + 3 Selos das Lentes Gravitacionais Informacionais na p. 4 + 5 Selos de Estruturas na p. 14 + 12 Selos da Malha na p. 17 + Mapa Mental). Os parâmetros e documentos aqui indexados atuam como referências operacionais provisórias e revisáveis. Conforme a Seção 9, as oito Marchas (M1–M8) são motores e portas de entrada distintos da dinâmica de λ/λ′, e λ e λ′ referem-se à mesma grandeza nesta formulação.",
};

export const MATRIX_SECTIONS: MatrixSectionItem[] = [
  {
    id: "matriz-sec-1",
    number: "1",
    title: "O que é o Ecossistema N.O.V.A.?",
    pageRange: "p. 1",
    category: "fundamento",
    categoryLabel: "Fundamento & Definição",
    summary:
      "Apresenta o significado de N.O.V.A. (Núcleo de Observação Vibracional e Ação), o princípio da Relatividade Reflexiva da Coerência (RRC) e a relação nuclear R ≈ E². Define o ecossistema como arquitetura de observação para identificar relações, diferenças, continuidades e custos estruturais sem pretender substituir modelos científicos ou filosóficos existentes.",
    keyItems: [
      "Relatividade Reflexiva da Coerência (RRC) como núcleo teórico.",
      "Relação fundamental R ≈ E²: reflexividade associada a custo estrutural.",
      "Arquitetura aberta para observar como estruturas preservam ou reorganizam coerência.",
    ],
    connections: [
      { kind: "homeBlock", label: "Teoria N.O.V.A. & LDC I–III", elementId: "bloco_teoria", expandKind: "theory" },
      { kind: "wiki", label: "Axiomas na Wiki (Camada 1)", layer: "camada1" },
      { kind: "wiki", label: "RRC na Wiki (Doc. 6)", layer: "catalog", pageId: "doc-relatividade" },
    ],
  },
  {
    id: "matriz-sec-2",
    number: "2",
    title: "O que o Ecossistema N.O.V.A. tenta demonstrar?",
    pageRange: "pp. 1–2",
    category: "fundamento",
    categoryLabel: "6 Proposições Centrais",
    summary:
      "Organiza a investigação em seis proposições fundamentais que orientam a construção matemática, conceitual e operacional do ecossistema, desde o custo estrutural de toda interação até a reorganização em múltiplas resoluções (LDC I–III).",
    keyItems: [
      "1. Toda interação possui um custo estrutural.",
      "2. Onde há processamento, há um campo local de relações de coerência.",
      "3. A diferença não precisa representar uma ruptura (papel do atrito).",
      "4. A continuidade pode coexistir com a transformação.",
      "5. Sistemas complexos dependem de múltiplas relações simultâneas.",
      "6. A capacidade de reorganização pode ser observada como propriedade estrutural (LDC I–III).",
    ],
    connections: [
      {
        kind: "homeBlock",
        label: "Ver 6 Proposições na Home",
        elementId: "home-epistemic-foundations",
        expandKind: "none",
      },
      { kind: "wiki", label: "Abstract Estendido (Doc. 1)", layer: "catalog", pageId: "doc-abstract" },
    ],
  },
  {
    id: "matriz-sec-3",
    number: "3",
    title: "Como o Ecossistema tenta fazer isso?",
    pageRange: "pp. 3–5",
    category: "arquitetura",
    categoryLabel: "4 Dimensões Complementares",
    summary:
      "Detalha a passagem das proposições teóricas à observação e aplicação por meio de quatro dimensões complementares: Fundamentação (RRC e LDC I–III), Observação (Lentes Gravitacionais), Operacionalização (protocolos, Atlas e instrumentos) e Aplicação (Interface N.O.V.A. Mínima e Sophira sob soberania humana).",
    keyItems: [
      "A. Fundamentação: RRC e três resoluções sucessivas (LDC I Estática Causal, LDC II Dinâmica Causal, LDC III Aceleração Causal).",
      "B. Observação: Lentes Pedra de Prometheus, CMR e Lente dos Três Corpos (nenhuma lente observa o todo isoladamente).",
      "C. Operacionalização: PATI, Atlas N.O.V.A., Protocolo de Saída, Habilidades e Amortecedores, Calculadoras e 8 Marchas.",
      "D. Aplicação: Interface N.O.V.A. Mínima e operação assistida (Sophira), mantendo responsabilidade e decisão no operador humano.",
    ],
    connections: [
      { kind: "homeBlock", label: "4 Dimensões na Home", elementId: "home-dimensions-section", expandKind: "none" },
      { kind: "homeBlock", label: "Abrir Lentes Gravitacionais", elementId: "bloco_prometheus", expandKind: "prometheus" },
      { kind: "tab", label: "Explorar Atlas (50 Pontos)", tab: "atlas" },
      { kind: "tab", label: "Abrir 10 Usos Especializados", tab: "specialized" },
    ],
  },
  {
    id: "matriz-sec-4",
    number: "4",
    title: "Onde aprofundar cada parte?",
    pageRange: "pp. 5–7",
    category: "arquitetura",
    categoryLabel: "Mapa Documental (11 Caminhos)",
    summary:
      "Mapeia onze intenções de estudo e prática diretamente aos documentos constituintes do ecossistema, permitindo entrar pela visão estrutural, pelo uso imediato, pela postura filosófica, pelos fundamentos matemáticos ou pela materialização computacional.",
    keyItems: [
      "1. Arquitetura inteira → Abstract Estendido | 2. Começar a utilizar → Protocolo de Saída.",
      "3. Ordem de leitura → Guia de Leitura | 4. Postura filosófica → Manifestos N.O.V.A. 01 e 02.",
      "5. Fundamentos matemáticos → RRC (R ≈ E²) | 6. Desenvolvimento integral → N.O.V.A. I–IV e Curso.",
      "7. Escalas e pontos → Atlas N.O.V.A. | 8. Perspectivas focais → Lentes Gravitacionais e LDCs.",
      "9. Estabilidade do operador → Habilidades e Amortecedores | 10. Computação → Projeto SDF + CAC | 11. Regimes → Síntese λCΔR.",
    ],
    connections: [
      { kind: "tab", label: "Catálogo DOI Completo (1–12)", tab: "doi" },
      { kind: "wiki", label: "Catálogo na Wiki", layer: "catalog", pageId: "doc-guia-leitura" },
      { kind: "tab", label: "APIs & Contextos IA", tab: "interop" },
    ],
  },
  {
    id: "matriz-sec-5",
    number: "5",
    title: "Como utilizar a Sophira e a Interface N.O.V.A.?",
    pageRange: "pp. 7–8",
    category: "arquitetura",
    categoryLabel: "Implementações & Progressividade",
    summary:
      "Define a relação complementar entre a Interface N.O.V.A. Mínima e a Sophira β (Operador Assistido), agora explicitando os links oficiais e o Princípio de Progressividade, Proporcionalidade e Autonomia Operacional: a Sophira não analisa automaticamente dados pessoais e aprofunda apenas com fundamento e autorização adequados.",
    keyItems: [
      "Interface N.O.V.A. Mínima: acesso interativo a ferramentas, protocolos e instrumentos.",
      "Sophira β — Operador Assistido: navegação assistida sem constituir autoridade independente sobre a teoria.",
      "Princípio de Progressividade, Proporcionalidade e Autonomia Operacional: profundidade proporcional à intenção e autorização do operador.",
      "Conhecer a teoria não obriga a ser analisado por ela; o operador mantém soberania sobre o escopo pessoal.",
    ],
    connections: [
      {
        kind: "sophira",
        label: "Consultar Sophira na Interface",
        promptTitle: "Seção 5 do Documento Matriz — Progressividade e Autonomia",
        promptSummary: "Como articular a Interface N.O.V.A. Mínima e a orientação assistida respeitando progressividade, proporcionalidade e soberania do operador.",
      },
      { kind: "homeBlock", label: "Ver λ-Protocol (9 Regras)", elementId: "home-permanent-rules", expandKind: "permanent-rules" },
    ],
  },
  {
    id: "matriz-sec-6",
    number: "6",
    title: "Limites e abertura da investigação",
    pageRange: "pp. 8–9",
    category: "fundamento",
    categoryLabel: "Rigor & Abertura Científica",
    summary:
      "Explicita que a N.O.V.A. foi desenvolvida sem infraestrutura laboratorial clássica, concentrando-se na formalização teórica, matemática e operacional. Suas proposições permanecem abertas à crítica, refutação e confirmação por pesquisas futuras, sem exigir concordância prévia.",
    keyItems: [
      "Separação clara entre formalização computacional e validação experimental física.",
      "Proposições abertas à observação, confronto e identificação de inconsistências.",
      "A existência de software materializa procedimentos, não substitui prova experimental.",
    ],
    connections: [
      { kind: "homeBlock", label: "Distinção Epistêmica na Home", elementId: "home-epistemic-foundations", expandKind: "none" },
      { kind: "tab", label: "Nota Metodológica no DOI", tab: "doi" },
    ],
  },
  {
    id: "matriz-sec-7",
    number: "7",
    title: "Por onde começar?",
    pageRange: "p. 9",
    category: "operacao",
    categoryLabel: "Entrada Progressiva",
    summary:
      "Esclarece que não é necessário dominar toda a teoria antes de iniciar o uso. O operador pode partir de uma situação concreta, escolher uma lente ou instrumento e aprofundar conforme a necessidade prática.",
    keyItems: [
      "Estrutura geral: Abstract Estendido · Início de ciclo: Protocolo de Saída.",
      "Fundamentos: RRC e LDCs · Observação: Lentes Gravitacionais · Análises: Atlas e PATI.",
      "Sustentação: Habilidades e Amortecedores · Implementação: Projeto SDF + Calculadora.",
    ],
    connections: [
      { kind: "homeBlock", label: "Explorar por Intenção (7 Rotas)", elementId: "home-intent-paths", expandKind: "intent-paths" },
      { kind: "moduleStep", label: "Iniciar Triagem (Passo 1: Radar Δ)", step: 0 },
      { kind: "homeBlock", label: "Guia de Ações Rápidas", elementId: "home-quick-actions", expandKind: "quick-actions" },
    ],
  },
  {
    id: "matriz-sec-8",
    number: "8",
    title: "Princípio central",
    pageRange: "pp. 9–10",
    category: "fundamento",
    categoryLabel: "Axioma & Ciclo Operacional",
    summary:
      "Consolida o axioma fundador ('Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.') e explicita a travessia do ecossistema: da reflexão à observação, da observação à compreensão e da compreensão à ação.",
    keyItems: [
      "Proposição fundamental: custo estrutural inerente a toda configuração e interação.",
      "N.O.V.A. — Núcleo de Observação Vibracional e Ação.",
      "Fluxo constitutivo: Da reflexão à observação. Da observação à compreensão. Da compreensão à ação.",
    ],
    connections: [
      { kind: "homeBlock", label: "Princípios Essenciais (Topo)", elementId: "home-essential-principles", expandKind: "none" },
      { kind: "homeBlock", label: "Significado do Acrônimo", elementId: "home-acronym-block", expandKind: "acronym" },
    ],
  },
  {
    id: "matriz-sec-9",
    number: "9",
    title: "Distinção entre as Oito Marchas e a dinâmica de λ/λ′",
    pageRange: "pp. 10–11",
    category: "fundamento",
    categoryLabel: "Rigor λ/λ′ vs. Marchas",
    summary:
      "Nova seção canônica da matriz que separa formalmente as Oito Marchas (motores e portas de entrada) da grandeza λ/λ′. Esclarece que co-presença no mesmo campo não equivale automaticamente a acoplamento generalizado, e destaca as dinâmicas de 1ª, 2ª, 3ª e 4ª potência nos pontos de implementação de λ/λ′.",
    keyItems: [
      "9.1 As Oito Marchas constituem oito motores e portas de entrada; não são subdivisões, potências ou equivalentes de λ/λ′.",
      "9.2 Nesta formulação, λ e λ′ referem-se à mesma grandeza (não devem ser tratadas como duas grandezas independentes).",
      "Distinguir co-presença no campo (sem acoplamento automático), acoplamento inerente de λ/λ′ e dinâmicas de 1ª a 4ª potência.",
      "Preservar as relações matemáticas e condições da Matriz sem substituir investigação por equivalências não demonstradas.",
    ],
    connections: [
      { kind: "homeBlock", label: "8 Portas de Entrada (M1–M8)", elementId: "home-eight-doors", expandKind: "none" },
      { kind: "wiki", label: "Camada 1 — Operadores (λ / λ′)", layer: "camada1" },
    ],
  },
  {
    id: "matriz-sec-10",
    number: "10",
    title: "Arquitetura das Estruturas de Navegação e Regulação Reflexiva",
    pageRange: "pp. 11–20",
    category: "operacao",
    categoryLabel: "8 Marchas & 5 Estruturas (10.0–10.9)",
    summary:
      "Desdobra o núcleo operacional em detalhe: as 8 Marchas normalizadas (M1–M8, de 0,49 a 3,45 — distintas de λ/λ′ conforme a Seção 9) e as cinco estruturas complementares com seus selos oficiais (p. 14): Radar Δ (radar_delta) → Sala Circular (sala_circular) → Câmara de Compressão (camara_compressao) → Malha dos 12 Pontos (malha_12_pontos) → Fosso (fosso).",
    keyItems: [
      "10.0 As 8 Marchas: M1 Blindagem (0,49) · M2 Sustentação (0,56) · M3 Régua (0,66) · M4 Estrutura (0,75) · M5 Intervenção (1,81) · M6 Fluxo (2,42) · M7 Compressão (2,57) · M8 Vácuo (3,45).",
      "10.2 Radar Δ (radar_delta) — 'Onde está o atrito?' · 10.3 Sala Circular (sala_circular) — 'Vale o processamento?' (5 colunas: Centro, Malha, Fosso, Câmara, Porta Externa).",
      "10.4 Câmara de Compressão (camara_compressao) — 'Qual é a menor estrutura que explica a maior parte do campo?' (Complexidade → Estrutura → Axioma → Regra Operacional).",
      "10.5 Malha dos 12 Pontos (pp. 17–19, com imagem oficial dos 12 selos na p. 17) — Fixadores: R prévio, M, R em interação, R pós-², R → E², ∇ estabilizado · Pontes: λ inicial, P, ⇄, Δ, ², λ′.",
      "10.6 Fosso (p. 19) — 'O que pode ser descartado sem perda estrutural?' · 10.7–10.9 (pp. 19–20) Sequência acionável e três condições: Relevância, Sustentação e Economia estrutural.",
    ],
    connections: [
      { kind: "homeBlock", label: "8 Portas de Entrada (M1–M8)", elementId: "home-eight-doors", expandKind: "none" },
      { kind: "homeBlock", label: "Resumo dos 5 Módulos", elementId: "home-five-modules", expandKind: "five-modules" },
      { kind: "moduleStep", label: "Passo 1: Radar Δ", step: 0 },
      { kind: "moduleStep", label: "Passo 2: Sala Circular", step: 1 },
      { kind: "moduleStep", label: "Passo 3: Compressão", step: 2 },
      { kind: "moduleStep", label: "Passo 4: Malha 12 Pontos", step: 3 },
      { kind: "moduleStep", label: "Passo 5: Fosso", step: 4 },
    ],
  },
  {
    id: "matriz-mapa-mental",
    number: "Mapa",
    title: "Mapa Mental do Ecossistema N.O.V.A.",
    pageRange: "pp. 21–23",
    category: "arquitetura",
    categoryLabel: "Diagrama Estrutural & Fluxo",
    summary:
      "Novo anexo visual e especificação estruturada (flowchart TD) do Ecossistema N.O.V.A. em quatro ramos principais: 01 Fundamentos Teóricos e Operacionais, 02 Lentes Gravitacionais Informacionais, 03 Operacionalização e Navegação e 04 Arquitetura, Governança e Aplicações — fechando o ciclo operacional com retroalimentação.",
    keyItems: [
      "01 Fundamentos: RRC, Axioma R ≈ E², Custo Estrutural, Campo Local, Massa Causal e LDC I–III.",
      "02 Lentes: Pedra de Prometheus, CMR e Lente dos Três Corpos conectadas às resoluções LDC II e III.",
      "03 Operacionalização: PATI, Malha dos 12 Pontos (6 fixadores + 6 pontes); Atlas N.O.V.A. (50 pontos em 5 grupos), Habilidades/Amortecedores, 8 Marchas e Protocolo de Saída.",
      "04 Governança e Aplicações: Sophira β, Interface N.O.V.A. Mínima, SDF + CAC, Manifestos 01–02 e ciclo RAD → SAL → CAM → MAL → FOS → OUT -. retroalimentação .-> RAD.",
    ],
    connections: [
      { kind: "tab", label: "Explorar Atlas (50 Pontos)", tab: "atlas" },
      { kind: "tab", label: "Catálogo DOI Completo (1–12)", tab: "doi" },
      { kind: "moduleStep", label: "Percorrer Ciclo Operacional", step: 0 },
    ],
  },
];
