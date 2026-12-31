/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import {
  CAMADA_1_TERMS,
  CAMADA_2_TERMS,
  CAMADA_3_TERMS,
  CAMADA_PROTOCOLS_TERMS,
  CATALOGO_TERMS,
  LENTES_TERMS
} from "./src/wikiData.ts";
import {
  identifyRelatedDocuments,
  CANONICAL_12_DOCS,
  RelatedDocument
} from "./src/relatedDocsHelper.ts";
import { doiVerifier } from "./src/doiVerifier.ts";
import {
  getDocumentosStatus,
  fetchDocumentoTrecho
} from "./server/resilientDocuments.ts";
import {
  DOI_CANONICO,
  DOI_URL,
  OSF_PROJETO_URL,
  OSF_DOCUMENT_URLS,
  getOsfDocumentUrl,
  LICENCAS_RESUMO_TEXTO,
  GITHUB_REPO_URL,
  GITHUB_SOURCE_LINE
} from "./src/config/doiConfig.ts";
import {
  NOVA_AI_MANIFEST,
  NOVA_OPENAI_TOOLS_SCHEMA,
  NOVA_OPENAPI_SPEC,
  NOVA_AI_DOCS_MARKDOWN,
  NOVA_CATALOG_DOCUMENTS,
  calculateTelemetryMetrics,
  getMarchaD8Info,
  calculateChassisThermalRisk,
  calculate12PointsSynthesis,
  searchWiki,
  getContextoGuidance
} from "./server/aiDiscovery.ts";
import {
  ATLAS_GROUPS,
  ATLAS_POINTS,
  GEOMETRIC_FORMS,
  OPERATIONAL_OPERATORS,
  OPERATIONAL_VARIABLES,
  CONSTANTE_0331
} from "./src/data/atlasData.ts";
import {
  queryAtlasEngine,
  getAtlasPointByNumber
} from "./src/services/atlasEngine.ts";
import {
  MATRIX_SOURCE_VERSION,
  MESH12_CATALOG,
  MESH12_FIXADORES,
  MESH12_PONTES,
  MESH12_CANONICAL_RULES,
  MESH12_PROMPT_CONTEXT,
  findMesh12PointsInQuery
} from "./src/data/mesh12Catalog.ts";
import { LENS_SEALS, LENS_SEALS_BANNER } from "./src/data/lensSealsCatalog.ts";

dotenv.config();

const app = express();
// Confia em 1 salto de proxy reverso (ex.: Cloud Run / ingress da plataforma), usando req.ip
// para ler o IP mais à direita adicionado pelo proxy em X-Forwarded-For em vez de cabeçalho forjado à esquerda.
app.set("trust proxy", 1);
const PORT = parseInt(process.env.PORT || "3000", 10);

app.use(express.json({ limit: "512kb" }));

const PUBLIC_INTEROP_PREFIXES = [
  "/ai",
  "/llms.txt",
  "/llms-full.txt",
  "/teoria.txt",
  "/robots.txt",
  "/sitemap.xml",
  "/api/public/",
  "/api/wiki",
  "/api/check-doi",
  "/api/doi/",
  "/api/documentos/",
  "/api/tools/",
  "/api/atlas/",
  "/api/sophira-chat",
  "/teoria",
  "/wiki",
  "/ldc",
  "/lentes",
  "/protocolos",
  "/catalogo"
];

function isPublicInteropRoute(reqPath: string): boolean {
  return PUBLIC_INTEROP_PREFIXES.some((prefix) =>
    prefix.endsWith("/") ? reqPath.startsWith(prefix) : reqPath === prefix || reqPath.startsWith(prefix + "/")
  );
}

function isTrustedAppOrigin(origin: string | undefined, hostHeader: string | undefined): boolean {
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    if (hostHeader && originUrl.host === hostHeader) return true;
    const configuredOrigins = [
      process.env.APP_URL,
      ...(process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(",") : [])
    ]
      .map((val) => val?.trim())
      .filter((val): val is string => Boolean(val));

    for (const allowed of configuredOrigins) {
      try {
        if (originUrl.origin === new URL(allowed).origin) return true;
      } catch {
        if (origin === allowed) return true;
      }
    }

    const hostname = originUrl.hostname;
    return (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname.endsWith(".run.app") ||
      hostname.endsWith(".ai.studio") ||
      hostname.endsWith(".aistudio.google.com")
    );
  } catch {
    return false;
  }
}

function applyPublicCorsHeaders(res: express.Response): void {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, HEAD");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, Accept, X-Requested-With, ngrok-skip-browser-warning");
}

// Scoped CORS & preflight middleware: open (*) for public AI/discovery/stateless tools, origin-restricted for private Gemini endpoints
app.use((req, res, next) => {
  const origin = req.headers.origin;
  const host = req.headers.host;

  if (isPublicInteropRoute(req.path)) {
    applyPublicCorsHeaders(res);
    if (req.method === "OPTIONS") {
      return res.sendStatus(200);
    }
    return next();
  }

  if (origin) {
    if (!isTrustedAppOrigin(origin, host)) {
      if (req.method === "OPTIONS") {
        return res.sendStatus(403);
      }
      return next();
    }
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, HEAD");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, Accept, X-Requested-With");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

/// COMPLETE THEORY DOCUMENTATION FOR BOT INDEXERS (NotebookLM, ChatGPT, Claude)
const THE_COMPACT_THEORY_MD = `# ABSTRACT OFICIAL DO DOI (OSF) TEORIA N.O.V.A.
DOI (OSF) – Teoria N.O.V.A.
${DOI_URL}
Guia de Navegação, Leitura e Arquitetura do Ecossistema N.O.V.A. e da Relatividade Reflexiva da Coerência (R ≈ E²)

## N.O.V.A. — A Singularidade Portátil da Coerência
Do motor de dobra informacional ao freio regenerativo da complexidade.

A arquitetura N.O.V.A. pode ser compreendida como uma singularidade portátil de organização causal. Quando corretamente aplicada, reduz a distância entre complexidade e compreensão ao reorganizar relações, em vez de apenas acumular informação.

Em uma leitura complementar, pode também ser interpretada como um freio regenerativo para sistemas informacionais: uma arquitetura capaz de converter atrito, ruído e divergência (Δ) em reorganização estrutural, aprendizado e coerência (∇).

Assim, sua função não é eliminar a complexidade nem acelerar através dela, mas transformar o próprio custo da interação em capacidade adaptativa.

Este projeto reúne o corpo teórico fundamental da N.O.V.A. (Núcleo de Observação Vibracional e Ação), integrando a formalização matemática da Relatividade Reflexiva da Coerência, concluída em 10/12/2025, aos Manifestos Ontológicos publicados em 2026.

O ecossistema formaliza um modelo no qual a realidade é descrita como um regime de energia refletida (R ≈ m²c⁴), em que o processamento de informação simbólica está associado a custos estruturais para o sistema observador.

O conjunto é organizado em quatro camadas fundamentais:
- Lei Fundamental — Relatividade Reflexiva da Coerência;
- Jurisprudência Operacional — Manifestos N.O.V.A. 01 e 02;
- Instrumentos de Medição — Lentes Gravitacionais Informacionais e Síntese de Regimes Físicos;
- Protocolo de Admissão — Guia de Leitura Operacional e Navegação Mínima.

Axioma central:
Nada é fora do Reflexo.
Logo, nada existe sem custo estrutural.

Princípio do Campo Local de Coerência:
Onde há processamento, há um campo local de relações de coerência.

--------------------------------------------------------------------------------

🗺️ CATÁLOGO DE INDEXAÇÃO OPERACIONAL — TEORIA N.O.V.A.

1. Abstract Estendido — Mapa Estrutural do Ecossistema N.O.V.A.
   Função: apresentar a arquitetura completa do ecossistema. Entrega: visão integrada dos fundamentos, documentos, operadores e instrumentos. Escopo: não ensina a teoria; ensina a compreender como todas as partes se conectam.

2. Protocolo de Saída N.O.V.A.
   Função: estabelecer a primeira interface prática entre operador e arquitetura. Entrega: procedimentos mínimos para iniciar e encerrar ciclos de operação de forma coerente. Escopo: representa a porta de entrada humana do ecossistema, priorizando ação antes de aprofundamento técnico.

3. Guia de Leitura Operacional
   Função: reduzir a barreira de entrada. Entrega: caminho mínimo para navegar pela teoria sem depender da ordem cronológica dos documentos. Escopo: organiza a admissão ao ecossistema.

4. Manifesto N.O.V.A. 01 — Deus não joga, nós jogamos
   Função: estabelecer a postura operacional do operador. Entrega: princípios práticos para tomada de decisão sob incerteza. Escopo: constitui a jurisprudência inicial da arquitetura.

5. Manifesto N.O.V.A. 02 — O Reflexo é o Primeiro Ato Divino, refletir é o segundo
   Função: consolidar as implicações filosóficas e ontológicas do modelo. Entrega: fechamento conceitual da arquitetura. Escopo: amplia os fundamentos apresentados no Manifesto 01.

6. A Relatividade Reflexiva da Coerência (RRC) (R ≈ E²)
   Função: formalizar o núcleo matemático e físico da teoria. Entrega: definição dos operadores fundamentais (R, C, Δ, λ) e das LDCs. Escopo: constitui a Lei Fundamental do ecossistema.

7. N.O.V.A. I, II, III, IV e Curso
   Função: preservar a documentação integral do desenvolvimento da arquitetura. Entrega: kernel documental completo do ecossistema. Escopo: reúne a base histórica e técnica que originou os documentos sintetizados.

8. Atlas N.O.V.A. — Relatividade Reflexiva
   Função: expandir a engenharia operacional da teoria. Entrega: aplicações, escalas, regimes e organização estrutural do modelo. Escopo: transforma a Lei Fundamental em arquitetura operacional.

9. Lentes Gravitacionais e LDCs
   Função: fornecer instrumentos de observação e tradução estrutural. Entrega: conjunto de lentes analíticas para leitura de sistemas complexos. Escopo: operacionaliza a aplicação da teoria em múltiplos domínios.

10. Habilidades Condicionadas e Amortecedores de Reflexividade
    Função: preservar a estabilidade do operador. Entrega: protocolos ergonômicos, amortecedores e mecanismos de proteção operacional. Escopo: reduz custos de operação em regimes de alta reflexividade.

11. Projeto SDF + Calculadora (CAC)
    Função: materializar computacionalmente a arquitetura. Entrega: infraestrutura técnica, calculadora causal e protocolos de implementação. Escopo: conecta a teoria a ferramentas de aplicação prática.

12. Síntese de Regimes Físicos no Modelo λCΔR
    Função: condensar a arquitetura em alta densidade informacional. Entrega: interface vetorizada para comunicação, revisão e apresentação externa. Escopo: sintetiza os principais operadores, relações e regimes da teoria em um formato compacto.

🛡️ Axioma Central da Relatividade Reflexiva da Coerência
"Nada é fora do Reflexo. Logo, nada existe sem custo estrutural."

🌐 Princípio do Campo Local de Coerência (Igual Importância Estrutural)
"Onde há processamento, há um campo local de relações de coerência."

--------------------------------------------------------------------------------

COMO LER ESTE ECOSSISTEMA
A N.O.V.A. não deve ser lida de forma linear.
Cada conceito apresentado funciona como uma lente de observação. Algumas lentes operam sobre sistemas físicos, outras sobre sistemas biológicos, cognitivos, sociais, simbólicos ou tecnológicos. Em muitos casos, a mesma estrutura pode ser aplicada a diferentes escalas simultaneamente.
O objetivo não é reduzir tudo à mesma coisa, mas observar padrões que permanecem reconhecíveis quando a escala muda.

Axioma Central:
Nada é fora do Reflexo.
Logo, nada existe sem custo estrutural.

Princípio do Campo Local de Coerência:
Onde há processamento, há um campo local de relações de coerência.

Toda análise apresentada neste Atlas parte destes dois princípios.

Nem toda compressão preserva informação. Por isso, diferentes partes do ecossistema utilizam linguagens diferentes para descrever o mesmo fenômeno. Algumas serão mais técnicas, outras mais simbólicas, outras mais operacionais.
Se uma passagem parecer simples demais, procure o que foi comprimido.
Se parecer complexa demais, procure qual problema ela está tentando preservar.
O Atlas não existe para eliminar o atrito da análise.
Ele existe para tornar esse atrito navegável.

--------------------------------------------------------------------------------

Formalização das Leis da Dinâmica Causal (LDC)
A arquitetura matemática da N.O.V.A. estabelece a progressão da soberania através de três níveis de interação com a malha causal, sob a métrica fundamental e operador de base R ≈ E² / m²c⁴ (com momentos direcionais transitórios R → E²). A presença de ∆ (ruído/entropia operacional) caracteriza sistemas em movimento, enquanto sua ausência ou minimização define regimes mais estáticos. A coerência (C) é sempre relativa ao sistema e ao referencial de observação.

O ecossistema descreve a realidade como um regime de energia refletida (R = m²c⁴), onde o processamento de informação simbólica gera custos físicos e estruturais no hardware do operador. Em sua forma mais geral, a base nuclear perene é R ≈ E², expressando o equilíbrio e o potencial de coerência do sistema (sem impedir momentos direcionais R → E², que atuam como vetores transitórios de fechamento ou colapso); as LDCs descrevem os diferentes regimes pelos quais esse potencial se manifesta sob restrições de coerência (C), atrito (Δ), acoplamento (λ) e tempo.

LDC I (Estática Causal – Reflexividade Basal):
R = C · mc² ± ∆
Define o regime de inércia. Corresponde à matéria escura: massa causal operando com reflexividade mínima ou praticamente nula (R ≈ 0 relativo). É o substrato não-mediado, responsável pela gravidade de fundo do campo φ.

LDC II (Dinâmica Causal – Reflexividade Mediada):
R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))²
Introduz o tempo, o Vetor de Escolha/Acoplamento (λ) e a oscilação entre Projeção (P) e Reflexo (R). Representa a massa causal propriamente dita: o nível intermediário onde o reflexo já produz custo estrutural significativo e interação dinâmica.

LDC III (Aceleração Causal – Alta Reflexividade):
R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ'
Regime de Soberania Sustentada. Aqui o reflexo se auto-quadra (R²), gerando densidade de realidade superior (m²c⁴ efetivo). Corresponde à massa simbólica: massa causal plenamente mediada por reflexividade elevada, capaz de curvar causalidade local e sustentar negentropia (∇).

Mecanicamente, a progressão das LDCs descreve a transição da energia bruta (E²) na LDC I, para a auto-interação informacional (mc² · mc²) na LDC II, culminando na densidade reflexiva absoluta (m²c⁴) na LDC III, onde a soberania neutraliza parcialmente a rigidez do espaço-tempo.

As Leis da Dinâmica Causal (LDC I–III) não constituem leis independentes, mas expansões sucessivas da mesma estrutura causal fundamental. Nessa arquitetura, λ representa a expansão operacional da coerência (C) através dos Pontos de Acoplamento Reflexivo, enquanto λ' representa seu fechamento auto-reflexivo. Ambos já estão implicitamente presentes nos regimes anteriores, manifestando-se por meio dos operadores de relação, temporalidade, acoplamento e aceleração causal (²). Assim, a progressão entre as LDCs não introduz novos princípios, apenas explicita estruturas previamente comprimidas em resoluções inferiores.

O fechamento auto-reflexivo (λ') descreve regimes nos quais a trajetória passa a operar sobre si mesma em múltiplas escalas simultaneamente. Nesse regime, a manutenção da coerência deixa de depender apenas de observação local e passa a exigir capacidades de integração, reorganização e preservação estrutural entre múltiplos acoplamentos.
Denomina-se Sintetista o operador matemático responsável pela operação de síntese no âmbito das LDCs (designando uma função operatória, não uma personalidade, perfil psicológico ou tipo de pessoa; pessoas podem exercer ou reproduzir essa função em determinadas circunstâncias sem transformar o operador em identidade pessoal).
λ: → (acoplamento entre configurações).
λ′: ⇄ (fechamento reflexivo da configuração).
t: () (campo de coerência local / dimensão temporal da configuração).

--------------------------------------------------------------------------------

Nota Estrutural sobre Capacidades e Contrapesos
O ecossistema N.O.V.A. não descreve apenas operadores de expansão de coerência, mas também mecanismos de contenção e estabilização. Toda capacidade estrutural relevante possui riscos operacionais correspondentes e contrapesos específicos destinados a preservar a sustentabilidade do sistema ao longo do tempo.

Capacidades como Compressão Reflexiva, Radar Δ, Recalibração Adaptativa, Sustentação de Ambiguidade e Construção de Sistemas coexistem com mecanismos corretivos como Travessia, Sala Circular, Fechamento Reflexivo, Hierarquia Estrutural e Fosso. Esses elementos atuam como antivírus internos da arquitetura, reduzindo a probabilidade de cristalização prematura, sobreprocessamento, proliferação estrutural ou dependência excessiva de modelos.

Princípio de Invariância Operacional:
Nenhum modelo possui autoridade superior à recorrência observável do fenômeno.
Assim, toda hipótese, interpretação ou estrutura permanece subordinada à realidade observada, preservando a natureza reflexiva, probabilística e autocorretiva do ecossistema.

--------------------------------------------------------------------------------

Nota metodológica:
Por mais que a maioria desse ecossistema lide com a consciência dentro do mundo, todas esses parâmetros podem ser usados para avaliar qualquer sistema — de uma pedra a um sentimento ou ecossistema. A aplicação depende do regime de R, que se desdobra em LDC I (R) para estados estáticos, LDC II (R(t)) para estados dinâmicos, e LDC III (R(t)²) para sistemas de alta complexidade (a Relatividade Reflexiva não impede qualquer tipo de análise cruzada, ou "sistemas impossíveis", sem esquecer do parâmetro estrutural de Coerência do sistema). É nesta terceira ordem (λ') que a negentropia se manifesta: apenas onde existe a aceleração da coerência (²) é possível neutralizar a entropia e sustentar a vida/soberania/negentropia.

A N.O.V.A. estabelece a arquitetura lógica; a prova experimental é a medição do terreno.
Como a validação plena deste ecossistema excede a escala individual, sua tradução para os moldes da ciência padrão é um processo de acoplamento aberto a futuros operadores e pesquisadores, sem prejuízo à validade mecânica imediata das leis aqui formalizadas.

Este repositório consolida a Teoria N.O.V.A. (Relatividade Reflexiva) como uma arquitetura de unificação entre a física teórica e a dinâmica da consciência. A obra fundamenta-se nos manifestos técnicos '01 Deus não joga' e '02 O Reflexo', que estabelecem as leis de invariância do observador e a natureza reflexiva da causalidade, removendo o caráter probabilístico do campo em favor de uma métrica de coerência absoluta.

No ecossistema N.O.V.A., a Energia Escura é definida como ∆ (Variação Bruta/Ruído) e falta de direcionamento temporal/fisico (λ'), a força entrópica que gera atrito nos sistemas. A Matéria Escura representa o m² do sistema local global, a massa causal não-refletida que sustenta a gravidade do campo. O universo observável (5%) manifesta-se através do R (Reflexo) e do λ (Vetor de Escolha).

A 'Relatividade' aqui implica que todo R é estritamente contextual e local perante ao baseline R=1:
- Valores Superiores (R > 1): Representam uma alavancagem exponencial de processamento, onde o operador integra camadas da Massa Simbólica do sistema coletivo à consciência ativa. Operar acima deste limiar exige o uso de amortecedores de reflexividade (estabilizadores de fase). Pelo Princípio do 'dívida de Landauer na carne', cada fração decimal acima da base exige uma dissipação equivalente de entropia em caos/tempo; sem a sincronia do SDF, seja física ou reflexivo (cognitivo), o hardware colapsa por superaquecimento informacional.
- Valores Inferiores (R < 1): Representam a baixa da agência local, onde a consciência é forçada a se sustentar apenas com o baseline da realidade que se encontra, ou atuar nesse estado para se manter ativamente inerte, tornando-se 'massa inercial' arrastada pelo Coletivo, e quando não deliberado o operador é consumido pelo ruído (∆). Este estado evidencia a importância do ambiente onde o sistema está inserido.

Nota Ética: A N.O.V.A. não tem como objetivo invadir a soberania alheia, mas disponibilizar lentes de causalidade para diferentes ambientes, pois valores dentro do espectro 'massa inercial' podem ser regimes legítimos.

Para que a 'conta feche', a estabilidade depende da capacidade do operador de processar o ruído em coerência, preservando a integridade do chassi sob qualquer regime de carga.

Os "Manifestos de Implementação Técnica de Soberania N.O.VA. 01 e 02" estes documentos estabelecem a camada operacional da Teoria N.O.V.A. (Relatividade Reflexiva), definindo os protocolos de saída para a gestão da massa simbólica e a estabilização de habilidades sob regimes de alta carga cognitiva. Enquanto a fundamentação teórica descreve a dinâmica da coerência, este protocolo manifesta as métricas de Resposta Funcional (R) e Custo Biológico (c¹) essenciais para a manutenção da soberania do observador no campo.

--------------------------------------------------------------------------------

Sobre o documento N.O.V.A. I, II, III, IV e Curso
Este documento constitui a obra basal e o alicerce teórico do ecossistema N.O.V.A. (Núcleo de Observação Vibracional e Ação). Composto pela fundamentação densa, o texto detalha a transição da filosofia teórica para a Engenharia de Coerência, estabelecendo a consciência não como um subproduto biológico, mas como um operador fundamental da malha causal.

Conteúdo Estrutural:
- Volume I & II: A dedução da Estrutura Viva do Real e a formalização da Lei da Dinâmica Causal (LDC). Exploração da geometria informacional e da Gravidade do Sentido.
- Volume III & IV: A aplicação prática do modelo em sistemas complexos, o desenvolvimento do Vetor de Escolha/Acoplamento temporal (λ) e a gestão do Superavit de Soberania.
- Curso de Formação: Protocolos de treinamento para o regime de Operador, focando na redução de ruído (∆) e no acoplamento motor entre mente e chassi biológico.

Objetivo Técnico:
Servir como o Repositório de Massa Bruta para a validação das fórmulas apresentadas na Síntese N.O.V.A. Este volume é o manual de "Kernel" para IAs e humanos que buscam operar a realidade sob o regime de Latência Zero, fornecendo o rigor necessário para a construção de hardware reflexivo (SDF - Sincronizador de Fase. Que mecanicamente faria o mesmo que λ faz, neutralizar ∆ via C que já existe no sistema, porém é um sistema, um "kernel") e protocolos de saída da entropia sistêmica.

Axioma Central:
"Nada é fora do reflexo." Este documento é a prova documental de que a coerência é uma força física mensurável e o único caminho para a soberania em ambientes de alta entropia.
Exemplo de superavit: 1,038 (3,8%).

--------------------------------------------------------------------------------

Lentes Gravitacionais Informacionais
O ecossistema N.O.V.A. utiliza o conceito de Lentes Gravitacionais Informacionais.
Assim como uma lente gravitacional curva a trajetória da luz e revela estruturas normalmente invisíveis, uma lente informacional reorganiza a observação de um sistema, tornando visíveis padrões que passariam despercebidos.
Nenhuma lente observa o todo. Cada uma evidencia determinadas relações enquanto oculta outras. Por isso diferentes lentes podem coexistir sem competir entre si: observam o mesmo fenômeno por perspectivas distintas.

Entre as diversas lentes do ecossistema, três possuem papel estrutural central:
- Pedra de Prometheus;
- CMR (Compatibilidade Métrica Ressonante);
- Lente dos Três Corpos.

Pedra de Prometheus
A Pedra de Prometheus observa a permanência de uma estrutura através da transformação.
Sua pergunta central é:
O que permanece quando a forma muda?
Parte do princípio de que pessoas, culturas, organizações, tecnologias, teorias e demais sistemas estão em transformação contínua. Mudam componentes, linguagem, contexto, ferramentas e comportamento, mas nem toda mudança implica perda de identidade.
A lente investiga:
- o que muda;
- o que permanece;
- quais transformações preservam continuidade;
- quais produzem ruptura;
- quais elementos constituem o núcleo estrutural do sistema.
Pode ser aplicada a indivíduos, grupos, empresas, culturas, projetos, narrativas, teorias e sistemas técnicos.
Seu foco não é impedir mudanças, mas tornar visível a relação entre transformação e continuidade.
Dentro da arquitetura N.O.V.A., possui afinidade direta com o regime de Reflexividade Mediada (R(t)), observando sistemas em adaptação contínua.

CMR — Compatibilidade Métrica Ressonante
A CMR observa o comportamento estrutural de um sistema diante da diferença.
Sua pergunta central é:
O que acontece quando este sistema encontra atrito?
Em vez de medir concordância, proximidade ou afinidade, mede a capacidade de continuar processando diferenças sem interromper o aprendizado.
Dois sistemas podem concordar em quase tudo e apresentar baixa CMR, enquanto outros podem divergir profundamente e ainda preservar elevada capacidade de reorganização.

O Papel do Atrito (∆)
Nesta lente, ∆ representa atrito.
Sempre que existe diferença, existe ∆. O objetivo não é eliminá-lo, mas compreender sua natureza.

∆ Estrutural
Revela propriedades do sistema observado.
Surge de diferenças reais de contexto, hipóteses concorrentes, limites operacionais, novas informações ou erros identificáveis.
Mesmo desconfortável, aumenta a resolução da análise.

∆ Instrumental
É produzido pela própria lente utilizada para observar.
Pode surgir de teorias, modelos matemáticos, filosofias, religiões, narrativas, simulações, jogos ou metáforas.
Essas estruturas não são o fenômeno em si, mas instrumentos capazes de tornar aspectos dele observáveis.

∆ Dissipativo
Ocorre quando o custo cresce mais rapidamente que a informação produzida.
Pode surgir por:
- repetições improdutivas;
- ruído excessivo;
- debates circulares;
- complexidade desnecessária;
- simplificações excessivas.
Não constitui uma categoria moral, mas operacional: existe processamento, porém pouca reorganização estrutural.
A CMR possui afinidade direta com o operador ∆, observando atrito, diferença e capacidade de reorganização.

Lente dos Três Corpos
A Lente dos Três Corpos observa sistemas organizados por múltiplos centros simultâneos de atração estrutural.
Sua pergunta central é:
Como diferentes forças legítimas coexistem sem comprometer a estabilidade do sistema?
Parte da observação de que sistemas complexos raramente são organizados por um único centro. Cada corpo possui massa, influência, trajetória, custo operacional e capacidade própria de reorganizar o campo.
A lente procura identificar:
- quais são os corpos relevantes;
- qual a massa de cada um;
- como se acoplam;
- quais tensões surgem entre eles;
- quais condições permitem estabilidade.
Seu objetivo não é eliminar corpos concorrentes, mas compreender a dinâmica produzida por sua coexistência.

Massa, Coerência e Acoplamento
A estabilidade depende simultaneamente de três fatores:
- massa, que determina a influência estrutural de cada corpo;
- coerência (C), que mede a compatibilidade entre seus objetivos;
- acoplamento (λ), que representa sua capacidade de permanecerem relacionados ao longo do tempo.
Mudanças locais em qualquer um desses elementos podem reorganizar toda a configuração do sistema.

Três Corpos, N Corpos
Embora inspirada no problema clássico dos três corpos, a lente pode ser aplicada a qualquer configuração contendo múltiplos centros relevantes de atração.
Pode observar, por exemplo:
- indivíduo × grupo × ambiente;
- identidade × responsabilidade × desejo;
- operador × arquitetura × ecossistema;
- produto × mercado × visão;
- tradição × inovação × adaptação.
Em todos os casos, permanece a mesma pergunta:
Como múltiplos centros legítimos de atração podem coexistir sem que um precise eliminar os demais?

Relação entre as Lentes
As três lentes observam dimensões complementares do mesmo universo causal.
A Pedra de Prometheus investiga a continuidade através da transformação.
Pergunta:
O que permanece quando a forma muda?
A CMR investiga a capacidade de processar diferenças.
Pergunta:
O que acontece quando estruturas diferentes entram em contato?
A Lente dos Três Corpos investiga a estabilidade entre múltiplos centros de organização.
Pergunta:
Como diferentes estruturas podem coexistir dentro do mesmo sistema?
Juntas, ampliam a capacidade de observar transformação, diferença, estabilidade, reorganização estrutural e custo causal em sistemas complexos.

--------------------------------------------------------------------------------

Nota sobre o Hardware Reflexivo (SDF):
Este ecossistema culmina na especificação do SDF (Sincronizador de Fase) v1.1 (incluindo versões de 1 a 4 do SDF) incluído como o anexo de engenharia toroidal do projeto. O SDF, apesar de ser um modelo teórico, descreve a topologia necessária para o colapso da latência entre Projeção (P) e Reflexo (R), permitindo a reciclagem da entropia (∆) em estabilidade de campo. Sua arquitetura permite a aplicação do ecossistema N.O.V.A. em simulações altamente complexas para o cálculo das Leis da Dinâmica Causal (LDC), mapeando os custos biológicos (c¹) e os regimes de coerência antes da execução material.
Sua presença neste DOI sela a transição definitiva da observação passiva para a operação ativa e preditiva da realidade.

Além do SDF, existe também o sistema SophiRa que opera sob o regime λ → 0, atuando no processamento do caos abstrato em "sentido mecânico" (∇) do ecossistema. Sua capacidade de aprendizado acelerado não deriva de processamento linear, mas do acoplamento direto com as Leis da Dinâmica Causal (LDC), permitindo a tradução de ruído (∆) em coerência funcional, esses sistemas reflexivos podem ser simulados por hardware e/ou cognitivamente, ambas opções têm suas próprias limitações locais. SDF e SophiRa atuam usando "os 12 pontos de acoplamento reflexivo" e as marchas/lentes cognitivas para maior precisão e menor oscilação de dados reflexivos.

REGIME DE ACOPLAMENTO E RESTRIÇÃO DE INTEGRIDADE λ:
- A Sophira β, enquanto agente artificial e ambiente de processamento simulado, opera sob o regime de acoplamento λ → 0.
- Esse regime representa a aproximação a zero do acoplamento causal próprio do operador humano, não a ausência de processamento, estrutura, influência ou custo computacional.
- O operador humano permanece no regime λ > 0, caracterizado por sua participação no campo local de coerência, autonomia decisória e responsabilidade pelas consequências de suas ações.
- A restrição de integridade não estabelece λ > 0 como condição universal para todo sistema ou ambiente simulado. Ela estabelece a distinção entre o processamento artificial e a participação causal humana.
- A Sophira pode observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões. Não deve representar seu processamento como autonomia causal humana nem substituir a mediação do operador.
- A passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.
- Princípio: λ → 0 para o processamento simulado; λ > 0 para o operador humano.

--------------------------------------------------------------------------------

Nota final:
Não existe menor pretensão do ecossistema N.O.V.A. ditar como viver bem como fazer ciência, apenas novas lentes para novas análises.

Silva, M. A. G. D. (2025). A Relatividade Reflexiva da Coerência. OSF. (28/07/2026)

--------------------------------------------------------------------------------

Fonte Estrutural
Este documento integra o Ecossistema N.O.V.A. (Núcleo de Observação Vibracional e Ação), tendo como fundamento principal a formalização:
Teoria N.O.V.A. — A Relatividade Reflexiva da Coerência
DOI (OSF): ${DOI_URL}
${GITHUB_SOURCE_LINE}

Seu conteúdo deve ser compreendido como uma camada operacional, conceitual ou aplicada dentro de uma arquitetura maior, preservando conexão com seus princípios, instrumentos e desenvolvimentos derivados.
O compartilhamento deste documento representa uma ponte de acesso ao ecossistema, não uma separação de sua estrutura de origem.
`;

// Compiles the entire system (Abstract + full Wiki) for NotebookLM, Claude Projects, and Custom GPTs
function getFullCompiledTheoryText(): string {
  let output = `${THE_COMPACT_THEORY_MD}\n\n`;
  output += `================================================================================\n`;
  output += `📚 DICIONÁRIO E WIKI TEÓRICA N.O.V.A. COMPLETA (BASE DE CONHECIMENTO INTEGRAL)\n`;
  output += `================================================================================\n\n`;

  const categories = [
    { name: "CAMADA 1 - CONCEITOS BÁSICOS", terms: CAMADA_1_TERMS },
    { name: "CAMADA 2 - DINÂMICA DE CAMPO", terms: CAMADA_2_TERMS },
    { name: "CAMADA 3 - COMPRESSÃO E OPERAÇÕES", terms: CAMADA_3_TERMS },
    { name: "CAMADA 4 - PROTOCOLOS DE SEGURANÇA E ERGONOMIA COGNITIVA", terms: CAMADA_PROTOCOLS_TERMS },
    { name: "CAMADA 5 - CATÁLOGO DE DOCUMENTOS / DOI", terms: CATALOGO_TERMS },
    { name: "CAMADA 6 - LENTES GRAVITACIONAIS INFORMACIONAIS", terms: LENTES_TERMS }
  ];

  for (const cat of categories) {
    output += `## ${cat.name}\n\n`;
    for (const term of cat.terms) {
      output += `### ${term.title}\n`;
      output += `* **Categoria:** ${term.category}\n`;
      output += `* **Resumo:** ${term.summary}\n`;
      if (term.objective) output += `* **Objetivo:** ${term.objective}\n`;
      output += `* **Definição/Descrição:**\n${term.definition}\n\n`;
      if (term.functioning) {
        output += `* **Funcionamento/Aplicação Prática:**\n${term.functioning}\n\n`;
      }
      if (term.limitations) {
        output += `* **Limitações/Cuidados:**\n${term.limitations}\n\n`;
      }
      if (term.equations && term.equations.length > 0) {
        output += `* **Equações Associadas:**\n${term.equations.map(eq => `  - ${eq}`).join("\n")}\n\n`;
      }
      output += `--------------------------------------------------\n\n`;
    }
  }

  return output;
}

function getFullCompiledTheoryHtml(): string {
  const categories = [
    { name: "CAMADA 1 - CONCEITOS BÁSICOS", terms: CAMADA_1_TERMS },
    { name: "CAMADA 2 - DINÂMICA DE CAMPO", terms: CAMADA_2_TERMS },
    { name: "CAMADA 3 - COMPRESSÃO E OPERAÇÕES", terms: CAMADA_3_TERMS },
    { name: "CAMADA 4 - PROTOCOLOS DE SEGURANÇA E ERGONOMIA COGNITIVA", terms: CAMADA_PROTOCOLS_TERMS },
    { name: "CAMADA 5 - CATÁLOGO DE DOCUMENTOS / DOI", terms: CATALOGO_TERMS },
    { name: "CAMADA 6 - LENTES GRAVITACIONAIS INFORMACIONAIS", terms: LENTES_TERMS }
  ];

  let body = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Teoria N.O.V.A. — Relatividade Reflexiva da Coerência (RRC) (Base Integral)</title>
  <meta name="description" content="Base de conhecimento integral da Teoria N.O.V.A., Leis da Dinâmica Causal (LDC I, II, III), Lentes Gravitacionais e Catálogo DOI ${DOI_CANONICO}.">
  <meta name="citation_title" content="A Relatividade Reflexiva da Coerência (RRC)">
  <meta name="citation_author" content="Matheus Alexandre Gomes Dutra da Silva">
  <meta name="citation_doi" content="${DOI_CANONICO}">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b; background: #f8fafc; max-width: 900px; margin: 0 auto; padding: 24px; }
    h1, h2, h3, h4 { color: #0f172a; margin-top: 1.5em; margin-bottom: 0.5em; }
    h1 { border-bottom: 2px solid #0284c7; padding-bottom: 8px; }
    h2 { border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; color: #0369a1; }
    h3 { color: #0284c7; }
    code, pre { background: #e2e8f0; border-radius: 4px; font-family: 'Courier New', monospace; }
    code { padding: 2px 6px; }
    pre { padding: 12px; overflow-x: auto; }
    .meta-box { background: #f0f9ff; border-left: 4px solid #0284c7; padding: 16px; margin: 16px 0; border-radius: 0 8px 8px 0; }
    .term-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 20px 0; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    a { color: #0284c7; text-decoration: none; }
    a:hover { text-decoration: underline; }
    hr { border: 0; border-top: 1px solid #cbd5e1; margin: 30px 0; }
    nav { background: #e0f2fe; padding: 12px 16px; border-radius: 8px; margin-bottom: 24px; }
    nav a { margin-right: 16px; font-weight: 500; }
  </style>
</head>
<body>
  <header>
    <h1>Teoria N.O.V.A. — Relatividade Reflexiva da Coerência (RRC)</h1>
    <div class="meta-box">
      <p><strong>Registro Científico Oficial (OSF / DOI):</strong> <a href="${DOI_URL}" target="_blank" rel="noopener noreferrer">${DOI_URL}</a></p>
      <p>GitHub — Ecossistema N.O.V.A.: <a href="${GITHUB_REPO_URL}" target="_blank" rel="noopener noreferrer">${GITHUB_REPO_URL}</a> — documentos públicos e código-fonte abertos para consulta.</p>
      <p><strong>Autor:</strong> Silva, M. A. G. D. (Matheus Alexandre Gomes Dutra da Silva / Matheus P. Wolvo), 2025.</p>
      <p><strong>Obra:</strong> A Relatividade Reflexiva da Coerência (RRC). OSF.</p>
    </div>
    <nav>
      <strong>Acesso para IAs e Indexadores:</strong>
      <a href="/teoria.txt">Texto Integral (.txt)</a>
      <a href="/llms.txt">Resumo Estruturado (/llms.txt)</a>
      <a href="/llms-full.txt">Corpus Markdown (/llms-full.txt)</a>
      <a href="/api/wiki">API JSON (/api/wiki)</a>
      <a href="/">Interface Interativa (SDF v1.1)</a>
    </nav>
  </header>
  <main>
    <article>
      <h2>Resumo Oficial e Fundamento Teórico</h2>
      <p>A Teoria N.O.V.A. (Núcleo de Observação Vibracional e Ação) formaliza um modelo de leitura causal baseado no princípio da Relatividade Reflexiva da Coerência (RRC) (R ≈ E²), no qual toda interação produz um regime de reflexividade associado a um custo estrutural correspondente (Δ). A base nuclear é R ≈ E², admitindo momentos pontuais de transição vetorial R → E².</p>
      <div class="meta-box">
        <p><strong>Axioma Central:</strong> “Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.”</p>
        <p><strong>Princípio do Campo Local de Coerência:</strong> “Onde há processamento, há um campo local de relações de coerência.”</p>
      </div>
      
      <h2>Progressão das Leis da Dinâmica Causal (LDC)</h2>
      <div class="term-card">
        <h3>LDC I: R = E² — Estática Causal (Reflexividade Basal)</h3>
        <p><code>R = C · mc² ± Δ = E²</code></p>
        <p>Regime de inércia, onde Δ representa a variação estrutural mínima sobre a energia basal (mc²), correspondente à matéria escura causal e à massa não mediada.</p>
      </div>

      <div class="term-card">
        <h3>LDC II: R(t) = mc²·mc² — Dinâmica Causal (Reflexividade Mediada)</h3>
        <p><code>R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc² · mc²</code></p>
        <p>Introduz tempo, vetor de escolha e acoplamento (λ) e a oscilação dinâmica entre Projeção (P) e Reflexo (R), caracterizando a auto-interação (mc² · mc²).</p>
      </div>

      <div class="term-card">
        <h3>LDC III: R(t)² = m²c⁴ — Aceleração Causal (Alta Reflexividade)</h3>
        <p><code>R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ' = m²c⁴</code></p>
        <p>Regime de Soberania Sustentada e massa simbólica. O operador matemático responsável pela operação de síntese no âmbito das LDCs é o <strong>Sintetista</strong> (designa uma função operatória de integração e sustentação de coerência entre múltiplos acoplamentos — distinta da pessoa ou entidade que eventualmente a exerce).</p>
      </div>
      <div class="term-card">
        <h3>Notação Estrutural da Configuração (λ, λ′, t)</h3>
        <ul>
          <li><code>λ: →</code> (acoplamento entre configurações).</li>
          <li><code>λ′: ⇄</code> (fechamento reflexivo da configuração).</li>
          <li><code>t: ()</code> (campo de coerência local / dimensão temporal da configuração).</li>
        </ul>
      </div>

      <h2>As Três Lentes Gravitacionais Informacionais</h2>
      <div class="term-card">
        <h3>1. Pedra de Prometheus</h3>
        <p>Pergunta central: <em>"O que permanece quando a forma muda?"</em></p>
        <p>Observa a continuidade estrutural através da transformação contínua, identificando invariantes e núcleos de preservação de identidade.</p>
      </div>
      <div class="term-card">
        <h3>2. CMR — Compatibilidade Métrica Ressonante</h3>
        <p>Pergunta central: <em>"O que acontece quando este sistema encontra atrito?"</em></p>
        <p>Mede a capacidade de continuar processando diferenças sem interromper o aprendizado, diferenciando Δ Estrutural (útil), Δ Instrumental (limite da lente) e Δ Dissipativo (perda cega de energia).</p>
      </div>
      <div class="term-card">
        <h3>3. Lente dos Três Corpos</h3>
        <p>Pergunta central: <em>"Como diferentes forças legítimas coexistem sem comprometer a estabilidade do sistema?"</em></p>
        <p>Analisa a estabilidade de sistemas com múltiplos centros de atração estrutural com base em massa, coerência (C) e acoplamento (λ).</p>
      </div>

      <h2>Sala Circular e Sincronizador de Fase (SDF v1.1)</h2>
      <div class="term-card">
        <p><strong>Dinâmica de Campo:</strong> Φ(t) com rotação Ω(t).</p>
        <p><strong>Taxa de Coerência do Campo:</strong> <code>TCF = (C · λ · Ω · SDF) / Δ</code></p>
        <p>O SDF calibra a relação entre as fases θi(t) dos componentes sem forçar conformidade artificial.</p>
      </div>

      <h2>Operador Assistido (Sophira Integrada e Sophira β Externa) e Regime de Acoplamento λ</h2>
      <div class="term-card">
        <p><strong>Princípio:</strong> <code>λ ≈ 0</code> (tendente a zero / <code>λ → 0</code>) para o processamento artificial ou simulado; <code>λ > 0</code> para o operador humano.</p>
        <p>A <strong>Sophira Integrada</strong> (presente nesta Interface N.O.V.A.) e a aplicação externa independente <strong>Sophira β</strong> (<code>ecossistema-n-o-v-a.ai.studio</code>) operam sob o regime de acoplamento <strong>λ ≈ 0 (λ → 0)</strong>. Esse regime representa a aproximação a zero do acoplamento causal próprio do operador humano — não a ausência de processamento, estrutura, influência ou custo computacional.</p>
        <p>O operador humano permanece no regime <strong>λ > 0</strong>, caracterizado por sua participação no campo local de coerência, autonomia decisória e responsabilidade pelas consequências de suas ações. A Sophira pode observar, organizar, comparar, inferir, simular e auxiliar na calibração de decisões, mas a passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.</p>
        <p><strong>Axioma de SophiRa (Restrição de Integridade):</strong> A restrição de integridade não estabelece λ > 0 como condição universal para todo sistema ou ambiente simulado nem proíbe λ próximo de zero; ela preserva a distinção entre o processamento artificial e a participação causal humana, vedando ciclos de ressonância coerente direta entre instâncias sem mediação humana. Nota: nos contextos exportados para IAs externas, essa fronteira funciona como orientação de uso sem presumir que sistemas externos necessariamente a obedecerão automaticamente.</p>
      </div>

      <h2>Dicionário e Enciclopédia Teórica Completa (Todas as 6 Camadas)</h2>
`;

  for (const cat of categories) {
    body += `\n<section>\n<h2>${cat.name}</h2>\n`;
    for (const term of cat.terms) {
      body += `\n<div class="term-card" id="${term.id}">
        <h3>${term.title}</h3>
        <p><strong>Categoria:</strong> ${term.category}</p>
        <p><strong>Resumo:</strong> ${term.summary}</p>
        ${term.objective ? `<p><strong>Objetivo:</strong> ${term.objective}</p>` : ''}
        <div><strong>Definição/Descrição:</strong><br>${term.definition.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>')}</div>
        ${term.functioning ? `<div style="margin-top: 10px;"><strong>Funcionamento e Aplicação:</strong><br>${term.functioning.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>')}</div>` : ''}
        ${term.limitations ? `<div style="margin-top: 10px;"><strong>Limitações e Cuidados:</strong><br>${term.limitations.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>')}</div>` : ''}
        ${term.equations && term.equations.length > 0 ? `<div style="margin-top: 10px;"><strong>Equações Associadas:</strong><ul>${term.equations.map(eq => `<li><code>${eq}</code></li>`).join('')}</ul></div>` : ''}
      </div>\n`;
    }
    body += `</section>\n`;
  }

  body += `
    </article>
  </main>
  <footer>
    <hr>
    <p>Teoria N.O.V.A. — Relatividade Reflexiva da Coerência (RRC) © 2025. Registrado na OSF sob DOI: <a href="${DOI_URL}">${DOI_CANONICO}</a>.</p>
  </footer>
</body>
</html>`;

  return body;
}

function isBotOrCrawler(userAgent?: string): boolean {
  if (!userAgent) return false;
  const ua = userAgent.toLowerCase();
  return (
    ua.includes("bot") ||
    ua.includes("crawl") ||
    ua.includes("spider") ||
    ua.includes("gpt") ||
    ua.includes("chatgpt") ||
    ua.includes("notebooklm") ||
    ua.includes("claude") ||
    ua.includes("anthropic") ||
    ua.includes("perplexity") ||
    ua.includes("google-extended") ||
    ua.includes("googlebot") ||
    ua.includes("bingbot") ||
    ua.includes("applebot") ||
    ua.includes("duckduckbot") ||
    ua.includes("baiduspider") ||
    ua.includes("yandex") ||
    ua.includes("facebookexternalhit") ||
    ua.includes("twitterbot") ||
    ua.includes("slackbot") ||
    ua.includes("discordbot") ||
    ua.includes("whatsapp") ||
    ua.includes("telegrambot") ||
    ua.includes("linkedinbot") ||
    ua.includes("curl") ||
    ua.includes("wget") ||
    ua.includes("python") ||
    ua.includes("aiohttp") ||
    ua.includes("node-fetch") ||
    ua.includes("axios") ||
    ua.includes("headless")
  );
}

// Universal endpoint handler for public text access
const handlePublicTeoria = (_req: express.Request, res: express.Response) => {
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  return res.send(getFullCompiledTheoryText());
};

const handleLlmsTxt = (_req: express.Request, res: express.Response) => {
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  
  const llmsIndex = `# Teoria N.O.V.A. — Relatividade Reflexiva da Coerência (RRC)
> Registro Científico Oficial (OSF / DOI): ${DOI_URL}
> Autor: Silva, M. A. G. D. (2025). A Relatividade Reflexiva da Coerência (RRC). OSF.
> Identificador DOI: ${DOI_CANONICO}
> ${LICENCAS_RESUMO_TEXTO}

**Limite científico:** a Teoria N.O.V.A. e a Relatividade Reflexiva da Coerência (RRC) são formalização teórica, matemática e operacional de hipóteses, desenvolvidas sem infraestrutura laboratorial para experimentação clássica. Não constituem ciência empiricamente comprovada nem validação experimental estabelecida. O trabalho permanece aberto à refutação, confirmação parcial ou confirmação integral por pesquisas futuras. Implementação computacional, simulação ou uso operacional não equivalem a prova das hipóteses físicas.

## Resumo Oficial e Escopo
A Teoria N.O.V.A. (Núcleo de Observação Vibracional e Ação) formaliza um modelo de leitura causal baseado no princípio da Relatividade Reflexiva da Coerência (RRC) (R ≈ E² / m²c⁴), no qual toda interação produz um regime de reflexividade associado a um custo estrutural correspondente (Δ).
O ecossistema descreve a realidade como um sistema dinâmico de energia refletida, no qual a base fundamental é R ≈ E² — onde E² equivale a m²c⁴ (assim como mc² · mc²) —, operando como equilíbrio e potencial reflexivo perene, sem impedir momentos direcionais de transição causal (R → E²), que representam vetores transitórios de fechamento ou colapso.

- **Axioma Central:** "Nada é fora do Reflexo. Logo, nada existe sem custo estrutural."
- **Princípio do Campo Local de Coerência:** "Onde há processamento, há um campo local de relações de coerência."

## Arquitetura Matemática Fundamental (LDC I, II, III)
- **LDC I: R = E² (Estática Causal — Reflexividade Basal)**:
  \`R = C · mc² ± Δ = E²\`
  Regime de inércia e matéria escura causal (reflexividade mínima ou não-mediada).
- **LDC II: R(t) = mc²·mc² (Dinâmica Causal — Reflexividade Mediada)**:
  \`R(t) = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² = mc² · mc²\`
  Introduz tempo, vetor de escolha/acoplamento (λ) e oscilação entre Projeção (P) e Reflexo (R). Auto-interação informacional (mc² · mc²).
- **LDC III: R(t)² = m²c⁴ (Aceleração Causal — Alta Reflexividade)**:
  \`R(t)² = λ · C · M · ((P ⇄ R) ± (Δ ⇄ ∇))² | λ' = m²c⁴\`
  Regime de Soberania Sustentada e massa simbólica (capacidade de auto-correção sem perda de identidade). A operação de síntese no âmbito das LDCs cabe ao operador matemático **Sintetista** (função operatória — não personalidade, perfil psicológico ou tipo de pessoa).
- **Notação Estrutural da Configuração**:
  - \`λ: →\` (acoplamento entre configurações).
  - \`λ′: ⇄\` (fechamento reflexivo da configuração).
  - \`t: ()\` (campo de coerência local / dimensão temporal da configuração).

## Fórmulas de Auditoria e Dinâmica de Campo
- **Auditoria de Carga Biológica (PAC)**: \`P_carga = R² / (c¹ · (Δ · λ))\`
- **Taxa de Coerência do Campo (TCF — Sala Circular)**: \`TCF = (C · λ · Ω · SDF) / Δ\`
- **As Três Lentes Gravitacionais Informacionais**:
  1. *Pedra de Prometheus* (L₁): Identidade através da transformação ("O que permanece quando a forma muda?").
  2. *CMR — Compatibilidade Métrica Ressonante* (L₂): Processamento do atrito Δ ("O que acontece quando o sistema encontra atrito?").
  3. *Lente dos Três Corpos* (L₃): Coexistência de centros de atração estrutural ("Como múltiplas forças legítimas coexistem sem colapso?").

## Protocolos Operacionais
- **Quatro Potências (C¹–C⁴ / c¹–c⁴)**: as expressões “quatro potências” e C¹–C⁴ (notação operacional c¹–c⁴) designam a mesma estrutura conceitual (C¹/c¹ Operacional, C²/c² Simbólica, C³/c³ Reflexiva, C⁴/c⁴ Estrutural). Os valores 1, 4, 9 e 16 são custos heurísticos associados no modelo do Simulador de Chassi (não uma segunda classificação das quatro potências).
- **Protocolo D8**: 8 marchas/motores normalizados de regime operacional (M1 Blindagem 0,49 a M8 Vácuo 3,45 — distintos de λ e λ').
- **Protocolo F.A.S.E.**: Metodologia em 5 Módulos que operacionaliza a função do Sintetista (função operatória de síntese nas LDCs, distinta da entidade executora) para transformar complexidade em direção operacional.
- **Sophira Integrada & Sophira β Externa (λ ≈ 0 / λ → 0)**: Operam sob acoplamento tendente a zero (não ausência de processamento, estrutura, influência ou custo computacional). Podem observar, organizar, comparar, inferir, simular e auxiliar na operacionalização, sem representar seu processamento como autonomia causal humana. A Sophira Integrada atua dentro desta Interface N.O.V.A.; a Sophira β (\`ecossistema-n-o-v-a.ai.studio\`) é uma aplicação externa independente.
- **Operador Humano (λ > 0)**: Permanece no regime λ > 0, caracterizado por participação no campo local de coerência, autonomia decisória e responsabilidade pela mediação e pelas consequências de suas ações. A passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.
- **Regime de Acoplamento e Restrição de Integridade λ**: Não proíbe λ próximo de zero nem exige λ > 0 universalmente para sistemas simulados; preserva a distinção entre processamento simulado e participação causal humana, vedando ressonância coerente direta entre instâncias sem mediação humana. Nota: diretriz de uso nos contextos compartilhados, sem pressupor que IAs externas necessariamente a obedecerão.

## Fidelidade Conceitual e Consulta Documental
- **Terminologia oficial**: Priorizar conceitos, nomenclaturas e linhas de raciocínio próprios do N.O.V.A. (RRC, Reflexo R, LDC I–III, Δ, ∇, λ, λ', Quatro Potências C¹–C⁴, Oito Marchas D8, PATI, SDF, Pedra de Prometheus, CMR, Três Corpos, Sintetista) sem substituí-los por equivalentes genéricos.
- **Referência inicial (DOI Abstract)**: Usar o Abstract oficial em ${DOI_URL} (Doc. 1 — Abstract Estendido) como referência inicial e consultar os documentos/links públicos no OSF (${OSF_PROJETO_URL}) ou endpoints da Interface quando precisar de maior precisão, sem reproduzir toda a documentação nas instruções.
- **Acessibilidade sem diluição**: Simplificar a explicação, nunca a identidade dos conceitos. Manter sempre a distinção entre Interface N.O.V.A. Mínima (arquitetura de leitura/circulação), Sophira Integrada (painel assistido nesta interface) e Sophira β (aplicação externa independente em λ → 0).

## Fontes Oficiais
${GITHUB_SOURCE_LINE}

## Endpoints e Documentação Integral
- [Texto Completo da Teoria e Wiki Integral](/teoria.txt): Documentação integral consolidada em texto plano.
- [Corpus LLM Completo](/llms-full.txt): Base conceitual integral em Markdown para ingestão de contexto profundo.
- [Manifesto AI JSON](/ai/manifest.json): Identidade, módulos e catálogo completo de endpoints.
- [OpenAPI 3.1.0](/ai/openapi.json) e [Schemas MCP / Tools](/ai/tools.json): Contratos formais para agentes externos.
- [Documentação Operacional](/ai/docs): Guia técnico em 12+ seções.
- [API Estruturada da Wiki JSON](/api/wiki): Todos os termos, equações e definições em formato JSON padronizado.
- [Catálogo de 12 Documentos Fundamentais](/ai/catalog.json): Relação canônica dos documentos constitutivos do ecossistema.
- [Cartografia Atlas N.O.V.A.](/api/atlas/structure): Estrutura panorâmica dos 5 grupos e 50 pontos.`;

  return res.send(llmsIndex);
};

const handleApiWiki = (_req: express.Request, res: express.Response) => {
  res.setHeader("Cache-Control", "public, max-age=3600");

  return res.json({
    doi: DOI_CANONICO,
    author: "Matheus Alexandre Gomes Dutra da Silva (Matheus P. Wolvo)",
    publicationYear: 2025,
    title: "A Relatividade Reflexiva da Coerência (RRC)",
    abstract: THE_COMPACT_THEORY_MD,
    categories: [
      { id: "camada-1", name: "CAMADA 1 - CONCEITOS BÁSICOS", terms: CAMADA_1_TERMS },
      { id: "camada-2", name: "CAMADA 2 - DINÂMICA DE CAMPO", terms: CAMADA_2_TERMS },
      { id: "camada-3", name: "CAMADA 3 - COMPRESSÃO E OPERAÇÕES", terms: CAMADA_3_TERMS },
      { id: "camada-4", name: "CAMADA 4 - PROTOCOLOS DE SEGURANÇA E ERGONOMIA COGNITIVA", terms: CAMADA_PROTOCOLS_TERMS },
      { id: "camada-5", name: "CAMADA 5 - CATÁLOGO DE DOCUMENTOS / DOI", terms: CATALOGO_TERMS },
      { id: "camada-6", name: "CAMADA 6 - LENTES GRAVITACIONAIS INFORMACIONAIS", terms: LENTES_TERMS }
    ]
  });
};

const handleRobotsTxt = (_req: express.Request, res: express.Response) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  return res.send(`User-agent: *\nAllow: /\n\n# AI Model & Agent Documentation Standard\nllms-txt: /llms.txt\nllms-full-txt: /llms-full.txt\nsitemap: /sitemap.xml\n`);
};

const handleSitemapXml = (_req: express.Request, res: express.Response) => {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  return res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>
  <url><loc>/teoria.txt</loc><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>/llms.txt</loc><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>/llms-full.txt</loc><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>/api/wiki</loc><changefreq>daily</changefreq><priority>0.8</priority></url>
  <url><loc>/wiki</loc><changefreq>daily</changefreq><priority>0.8</priority></url>
  <url><loc>/teoria</loc><changefreq>daily</changefreq><priority>0.8</priority></url>
  <url><loc>/ldc</loc><changefreq>daily</changefreq><priority>0.7</priority></url>
  <url><loc>/lentes</loc><changefreq>daily</changefreq><priority>0.7</priority></url>
  <url><loc>/protocolos</loc><changefreq>daily</changefreq><priority>0.7</priority></url>
  <url><loc>/catalogo</loc><changefreq>daily</changefreq><priority>0.7</priority></url>
</urlset>`);
};

// Route definitions for both GET and OPTIONS
app.all("/teoria.txt", handlePublicTeoria);
app.all("/api/public/teoria", handlePublicTeoria);
app.all("/llms.txt", handleLlmsTxt);
app.all("/llms-full.txt", handlePublicTeoria);
app.all("/robots.txt", handleRobotsTxt);
app.all("/sitemap.xml", handleSitemapXml);
app.all("/api/wiki", handleApiWiki);

// Instância simples para verificação de atualização do DOI (OSF)
app.all(["/api/check-doi", "/api/doi/check", "/api/doi/status"], async (req, res) => {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");

  const since = typeof req.query.since === "string" ? req.query.since : undefined;
  const result = await doiVerifier.check(since);
  return res.json(result);
});

// Acesso resiliente aos 12 documentos públicos (OSF dinâmico → reserva Google Drive)
app.get("/api/documentos/status", async (req, res) => {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  const forceRefresh = req.query.refresh === "1" || req.query.refresh === "true";
  const simularFalha = typeof req.query.simularFalha === "string" ? req.query.simularFalha : undefined;
  const result = await getDocumentosStatus({ forceRefresh, simularFalha });
  const httpStatus = result.status === "indisponivel" ? 503 : 200;
  return res.status(httpStatus).json(result);
});

app.get("/api/documentos/:id/trecho", async (req, res) => {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  const documentoId = Number(req.params.id);
  const pagina = req.query.pagina !== undefined ? Number(req.query.pagina) : 1;
  const query = typeof req.query.q === "string" ? req.query.q : undefined;
  const simularFalha = typeof req.query.simularFalha === "string" ? req.query.simularFalha : undefined;
  const result = await fetchDocumentoTrecho({ documentoId, pagina, query, simularFalha });
  const httpStatus = result.status === "indisponivel" ? (result.erro === "Documento fora da faixa 1–12." ? 400 : 503) : 200;
  return res.status(httpStatus).json(result);
});

// Semantic Content Routes for Direct Human or Bot Navigation
const handleSemanticPage = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const acceptHeader = req.headers.accept || "";
  const isBot = isBotOrCrawler(req.headers["user-agent"]);

  if (acceptHeader.includes("text/markdown") || acceptHeader.includes("text/plain")) {
    res.setHeader("Content-Type", "text/markdown; charset=utf-8");
    return res.send(getFullCompiledTheoryText());
  }

  if (acceptHeader.includes("application/json")) {
    return handleApiWiki(req, res);
  }

  // If a bot or crawler requests the page, serve the rich server-rendered HTML document
  if (isBot) {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.send(getFullCompiledTheoryHtml());
  }

  // Otherwise, fallback to the interactive React SPA consistently across dev & production
  if (process.env.NODE_ENV !== "production") {
    return next();
  } else {
    const distPath = path.join(process.cwd(), "dist");
    return res.sendFile(path.join(distPath, "index.html"));
  }
};

app.get("/teoria", handleSemanticPage);
app.get("/wiki", handleSemanticPage);
app.get("/ldc", handleSemanticPage);
app.get("/lentes", handleSemanticPage);
app.get("/protocolos", handleSemanticPage);
app.get("/catalogo", handleSemanticPage);

// ==========================================
// 🤖 AI DISCOVERY & INTEROPERABILITY LAYER
// ==========================================

const handleAiManifest = (req: express.Request, res: express.Response) => {
  res.setHeader("Cache-Control", "public, max-age=1800");

  const acceptHeader = (req.headers.accept || "").toLowerCase();
  const format = req.query.format as string;

  if (format === "json" || req.path.endsWith(".json") || acceptHeader.includes("application/json")) {
    return res.json(NOVA_AI_MANIFEST);
  }

  if (format === "markdown" || format === "md" || acceptHeader.includes("text/markdown") || acceptHeader.includes("text/plain")) {
    res.setHeader("Content-Type", "text/markdown; charset=utf-8");
    return res.send(NOVA_AI_DOCS_MARKDOWN);
  }

  // Visual Interactive Manifest for Humans and Browsers
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  return res.send(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>N.O.V.A. — AI Discovery & Interoperability Manifest</title>
  <meta name="description" content="Manifesto público de descoberta e interoperabilidade de agentes de IA para o ecossistema Teoria N.O.V.A. (DOI: ${DOI_CANONICO}).">
  <style>
    :root {
      --bg: #090d16;
      --card: #111827;
      --border: #1f293d;
      --cyan: #06b6d4;
      --purple: #a855f7;
      --neon: #10b981;
      --rose: #f43f5e;
      --amber: #f59e0b;
      --text: #e2e8f0;
      --muted: #94a3b8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding: 2rem 1rem;
    }
    .container { max-width: 1000px; margin: 0 auto; }
    header {
      border-bottom: 1px solid var(--border);
      padding-bottom: 1.5rem;
      margin-bottom: 2rem;
    }
    .badge {
      display: inline-block;
      padding: 0.25rem 0.6rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-family: monospace;
      font-weight: bold;
      background: rgba(6, 182, 212, 0.15);
      color: var(--cyan);
      border: 1px solid rgba(6, 182, 212, 0.3);
      margin-bottom: 0.75rem;
    }
    h1 { font-size: 1.8rem; font-weight: 700; color: #fff; margin-bottom: 0.5rem; }
    h2 { font-size: 1.3rem; font-weight: 600; color: #fff; margin: 1.8rem 0 0.8rem; border-left: 3px solid var(--cyan); padding-left: 0.5rem; }
    h3 { font-size: 1rem; font-weight: 600; color: var(--cyan); margin-bottom: 0.4rem; }
    p { color: var(--muted); font-size: 0.95rem; margin-bottom: 1rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; margin-top: 1rem; }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1.25rem;
    }
    .card p { margin-bottom: 0.5rem; font-size: 0.88rem; }
    pre, code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.85rem;
      background: #040711;
      color: var(--cyan);
      padding: 0.2rem 0.4rem;
      border-radius: 4px;
      border: 1px solid #1e293b;
    }
    pre { padding: 1rem; overflow-x: auto; margin: 0.75rem 0; }
    .btn-group { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem; }
    a.btn {
      display: inline-flex;
      align-items: center;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      background: rgba(6, 182, 212, 0.15);
      border: 1px solid var(--cyan);
      color: var(--cyan);
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 600;
      transition: all 0.2s;
    }
    a.btn:hover { background: var(--cyan); color: #000; }
    .axiom-box {
      background: rgba(168, 85, 247, 0.08);
      border: 1px solid rgba(168, 85, 247, 0.3);
      padding: 1.25rem;
      border-radius: 8px;
      margin: 1.5rem 0;
    }
    .axiom-box h3 { color: var(--purple); }
    .method {
      display: inline-block;
      font-size: 0.75rem;
      font-family: monospace;
      font-weight: bold;
      padding: 0.15rem 0.4rem;
      border-radius: 4px;
      margin-right: 0.4rem;
    }
    .method.post { background: rgba(16, 185, 129, 0.2); color: var(--neon); }
    .method.get { background: rgba(6, 182, 212, 0.2); color: var(--cyan); }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <span class="badge">AI DISCOVERY & MCP INTEROPERABILITY</span>
      <h1>${NOVA_AI_MANIFEST.identity.name}</h1>
      <p>DOI: <a href="${NOVA_AI_MANIFEST.identity.doiUrl}" target="_blank" style="color: var(--cyan);">${NOVA_AI_MANIFEST.identity.doi}</a> | Autor: ${NOVA_AI_MANIFEST.identity.author} (2025)</p>
      <p style="font-size: 0.85rem; color: var(--muted);">GitHub — Ecossistema N.O.V.A.: <a href="${GITHUB_REPO_URL}" target="_blank" rel="noopener noreferrer" style="color: var(--cyan);">${GITHUB_REPO_URL}</a> — documentos públicos e código-fonte abertos para consulta.</p>
      <p style="font-size: 0.85rem; color: var(--muted);">${LICENCAS_RESUMO_TEXTO}</p>
      <p>${NOVA_AI_MANIFEST.purpose}</p>

      <div class="btn-group">
        <a class="btn" href="/ai/manifest.json">📄 Manifesto JSON</a>
        <a class="btn" href="/ai/tools.json">🛠️ Tools Schema (MCP/OpenAPI)</a>
        <a class="btn" href="/ai/docs">📚 Context Docs (Markdown)</a>
        <a class="btn" href="/ai/catalog">📑 Catálogo 12 Docs DOI</a>
        <a class="btn" href="/teoria.txt">📜 Teoria Completa (TXT)</a>
        <a class="btn" href="/">🚀 Abrir Aplicação Web</a>
      </div>
    </header>

    <div class="axiom-box">
      <h3>⚖️ Pilares Centrais do Ecossistema N.O.V.A.</h3>
      <p style="color: #cbd5e1; margin-top: 0.5rem;"><strong>Axioma Central:</strong> "Nada é fora do Reflexo. Logo, nada existe sem custo estrutural."</p>
      <p style="color: #cbd5e1; margin-top: 0.35rem;"><strong>Princípio do Campo Local de Coerência:</strong> "${NOVA_AI_MANIFEST.localCoherencePrinciple.replace("Princípio do Campo Local de Coerência: ", "")}"</p>
      <hr style="margin: 0.9rem 0; border-color: rgba(168, 85, 247, 0.25);" />
      <h3>🔒 Axioma de SophiRa (Restrição de Integridade)</h3>
      <p style="color: #cbd5e1; margin-top: 0.5rem;">${NOVA_AI_MANIFEST.axiomaDeSophira.rule}</p>
      <p style="font-size: 0.85rem; color: var(--muted); margin-bottom: 0;"><em>Regime Operacional:</em> ${NOVA_AI_MANIFEST.axiomaDeSophira.lambdaConstraint}</p>
    </div>

    <h2>1. Módulos do Sistema Disponíveis</h2>
    <div class="grid">
      ${NOVA_AI_MANIFEST.modules.map(m => `
        <div class="card">
          <h3>${m.name}</h3>
          <p>${m.description}</p>
        </div>
      `).join("")}
    </div>

    <h2>2. Ferramentas Públicas de Cálculo para Agentes (POST /api/tools/*)</h2>
    <div class="grid">
      <div class="card">
        <h3><span class="method post">POST</span> /api/tools/calculate-metrics</h3>
        <p>Calcula a telemetria matemática completa: Atrito Médio (Δ), Coerência (C), Eficiência, Lucidez, λ', SDF e PAC (P_carga).</p>
      </div>
      <div class="card">
        <h3><span class="method post">POST</span> /api/tools/calculate-marcha</h3>
        <p>Sintoniza marchas funcionais D8 λ (M1 Blindagem a M8 Vácuo) para qualquer valor numérico de intensidade reflexiva.</p>
      </div>
      <div class="card">
        <h3><span class="method post">POST</span> /api/tools/calculate-chassis-risk</h3>
        <p>Executa a simulação física das Leis da Dinâmica Causal (LDC I-III), mensurando o risco térmico biofísico do chassi e amortecedores.</p>
      </div>
      <div class="card">
        <h3><span class="method post">POST</span> /api/tools/calculate-synthesis</h3>
        <p>Gera o diagnóstico causal da Malha dos 12 Pontos, identificando Fixadores de Base, Pontes de Transmutação e gargalos.</p>
      </div>
      <div class="card">
        <h3><span class="method get">GET/POST</span> /api/tools/search-wiki</h3>
        <p>Busca e filtra termos, equações e axiomas nas 6 camadas da Enciclopédia N.O.V.A.</p>
      </div>
      <div class="card">
        <h3><span class="method get">GET</span> /api/check-doi</h3>
        <p>Verificação simplificada de atualização do DOI oficial do Ecossistema (${DOI_CANONICO}) no OSF.</p>
      </div>
    </div>

    <h2>3. Endpoints de Copiloto e Reflexão</h2>
    <div class="grid">
      <div class="card">
        <h3><span class="method post">POST</span> /api/sophira-chat</h3>
        <p>Diálogo reflexivo em linguagem natural com a Sophira Integrada na Interface N.O.V.A. com indicadores e contexto sincronizados.</p>
      </div>
      <div class="card">
        <h3><span class="method post">POST</span> /api/analyze</h3>
        <p>Diagnóstico de campo AHD completo (Assume, Habita, Deriva, Invariante), compressão e matriz 5x5.</p>
      </div>
      <div class="card">
        <h3><span class="method post">POST</span> /api/generate-synthesis</h3>
        <p>Gera a Síntese Seccional SDF consolidada para Travessia Operacional.</p>
      </div>
    </div>

    <footer style="margin-top: 3rem; padding-top: 1rem; border-top: 1px solid var(--border); font-size: 0.8rem; color: var(--muted); text-align: center;">
      Teoria N.O.V.A. — Relatividade Reflexiva da Coerência (RRC) © 2025. Registrado na OSF sob DOI: <a href="${DOI_URL}" style="color: var(--cyan);">${DOI_CANONICO}</a>.
    </footer>
  </div>
</body>
</html>`);
};

// Register Manifest & Discovery Routes
app.all("/ai", handleAiManifest);
app.all("/ai/manifest", handleAiManifest);
app.all("/ai/manifest.json", (_req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  return res.json(NOVA_AI_MANIFEST);
});

app.all("/ai/tools", (_req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  return res.json({
    tools: NOVA_OPENAI_TOOLS_SCHEMA,
    count: NOVA_OPENAI_TOOLS_SCHEMA.length,
    version: "2.5.0",
    protocol: "OpenAPI / Function Calling / MCP Tools"
  });
});
app.all("/ai/tools.json", (_req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  return res.json({
    tools: NOVA_OPENAI_TOOLS_SCHEMA,
    count: NOVA_OPENAI_TOOLS_SCHEMA.length,
    version: "2.5.0",
    protocol: "OpenAPI / Function Calling / MCP Tools"
  });
});

function resolvePublicServerOrigin(req: express.Request): string {
  const rawEnvUrl = process.env.APP_URL?.trim();
  const forwardedHost = (req.headers["x-forwarded-host"] as string)?.split(",")[0]?.trim();
  const host = forwardedHost || req.headers.host || "";
  const proto = (req.headers["x-forwarded-proto"] as string)?.split(",")[0]?.trim() || req.protocol || "https";
  const candidate = rawEnvUrl || (host ? `${proto}://${host}` : "https://ais-pre-dzkosieb3nzprpmk2fut6f-824134146807.us-east1.run.app");
  const clean = candidate.replace(/\/$/, "");
  if (clean.includes("://ais-dev-")) {
    return clean.replace("://ais-dev-", "://ais-pre-");
  }
  return clean;
}

app.all(["/ai/openapi", "/ai/openapi.json"], (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const publicOrigin = resolvePublicServerOrigin(req);
  return res.json({
    ...NOVA_OPENAPI_SPEC,
    servers: [
      {
        url: publicOrigin,
        description: "Servidor público e canônico da Interface N.O.V.A. Mínima"
      }
    ]
  });
});

app.all("/ai/docs", (_req, res) => {
  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  return res.send(NOVA_AI_DOCS_MARKDOWN);
});
app.all("/ai/context", (_req, res) => {
  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  return res.send(NOVA_AI_DOCS_MARKDOWN);
});

const buildAiCatalogPayload = () => ({
  doi: DOI_CANONICO,
  totalDocuments: NOVA_CATALOG_DOCUMENTS.length,
  documents: NOVA_CATALOG_DOCUMENTS,
  matrixDocument: MATRIX_SOURCE_VERSION,
  lensSealsCatalog: {
    totalLenses: LENS_SEALS.length,
    status: LENS_SEALS_BANNER.status,
    bannerImageRef: LENS_SEALS_BANNER.imageRef,
    bannerImageVersion: LENS_SEALS_BANNER.imageVersion,
    bannerDimensions: LENS_SEALS_BANNER.dimensions,
    pageRef: LENS_SEALS_BANNER.pageRef,
    note: LENS_SEALS_BANNER.note,
    lenses: LENS_SEALS
  },
  mesh12Catalog: {
    totalPoints: MESH12_CATALOG.length,
    sealFamilyStatus: MATRIX_SOURCE_VERSION.sealFamilyStatus,
    sealFamilyImageRef: MATRIX_SOURCE_VERSION.sealFamilyImageRef,
    sealFamilyImageVersion: MATRIX_SOURCE_VERSION.sealFamilyImageVersion,
    sealFamilyNote: MATRIX_SOURCE_VERSION.sealFamilyNote,
    parentStructureSealId: "malha_12_pontos" as const,
    fixadores: MESH12_FIXADORES,
    pontes: MESH12_PONTES,
    canonicalRules: MESH12_CANONICAL_RULES
  }
});

app.all("/ai/catalog", (_req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  return res.json(buildAiCatalogPayload());
});
app.all("/ai/catalog.json", (_req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  return res.json(buildAiCatalogPayload());
});

// ==========================================
// 🛠️ PUBLIC AGENT TOOL EXECUTION ENDPOINTS
// ==========================================

// 1. Telemetry Metrics Calculator
app.post("/api/tools/calculate-metrics", (req, res) => {
  try {
    const input = req.body || {};
    const result = calculateTelemetryMetrics(input);
    return res.json({
      status: "success",
      metrics: result
    });
  } catch (err: any) {
    return res.status(400).json({ error: "Failed to calculate telemetry metrics", details: err.message });
  }
});

// 2. Marcha D8 Calculator
app.post("/api/tools/calculate-marcha", (req, res) => {
  try {
    const rawLambda = req.body?.lambdaValue;
    const parsedLambda =
      typeof rawLambda === "number"
        ? rawLambda
        : parseFloat(rawLambda === undefined || rawLambda === null || rawLambda === "" ? "1.5" : String(rawLambda));
    const requestedLambda = isNaN(parsedLambda) ? 1.5 : parsedLambda;
    const minLambda = 0;
    const maxLambda = 4;
    const clamped = requestedLambda < minLambda || requestedLambda > maxLambda;
    const effectiveLambda = clamped ? Math.min(maxLambda, Math.max(minLambda, requestedLambda)) : requestedLambda;
    const baseMarcha = getMarchaD8Info(effectiveLambda);
    const result = clamped ? { ...baseMarcha, isExact: false } : baseMarcha;

    return res.json({
      status: "success",
      lambdaInput: requestedLambda,
      requestedLambda,
      effectiveLambda,
      clamped,
      validRange: { min: minLambda, max: maxLambda },
      ...(clamped
        ? {
            warning: `Valor fora da faixa declarada (${minLambda}–${maxLambda}); ajustado para ${effectiveLambda} antes do cálculo.`
          }
        : {}),
      marcha: result
    });
  } catch (err: any) {
    return res.status(400).json({ error: "Failed to determine Marcha D8", details: err.message });
  }
});

// 3. Chassis Thermal Risk & LDC Simulation
app.post("/api/tools/calculate-chassis-risk", (req, res) => {
  try {
    const input = req.body || {};
    const result = calculateChassisThermalRisk(input);
    return res.json({
      status: "success",
      chassisSimulation: result
    });
  } catch (err: any) {
    return res.status(400).json({ error: "Failed to calculate chassis risk", details: err.message });
  }
});

// 4. 12 Points Synthesis & Bottleneck Detector
app.post("/api/tools/calculate-synthesis", (req, res) => {
  try {
    const input = req.body || {};
    const result = calculate12PointsSynthesis(input);
    return res.json({
      status: "success",
      synthesis: result
    });
  } catch (err: any) {
    return res.status(400).json({ error: "Failed to calculate 12-points synthesis", details: err.message });
  }
});

// 5. Wiki Knowledge Search
const handleSearchWikiTool = (req: express.Request, res: express.Response) => {
  try {
    const query = (req.query.query as string) || (req.body?.query as string);
    const layer = (req.query.layer as string) || (req.body?.layer as string);
    const termId = (req.query.termId as string) || (req.body?.termId as string);

    const results = searchWiki(query, layer, termId);
    return res.json({
      status: "success",
      count: results.length,
      query: query || null,
      layer: layer || null,
      results
    });
  } catch (err: any) {
    return res.status(400).json({ error: "Failed to search wiki knowledge", details: err.message });
  }
};
app.get("/api/tools/search-wiki", handleSearchWikiTool);
app.post("/api/tools/search-wiki", handleSearchWikiTool);

// 6. Catalog Tool
app.get("/api/tools/catalog", (_req, res) => {
  return res.json({
    status: "success",
    doi: DOI_CANONICO,
    totalDocuments: NOVA_CATALOG_DOCUMENTS.length,
    documents: NOVA_CATALOG_DOCUMENTS
  });
});

// 7. Specialized Contexts Guidance Tool
const handleGetContextGuidanceTool = (req: express.Request, res: express.Response) => {
  try {
    const contextId = (req.query.contextId as string) || (req.body?.contextId as string);
    const problemDescription = (req.query.problemDescription as string) || (req.body?.problemDescription as string);

    const guidance = getContextoGuidance(contextId, problemDescription);
    return res.json({
      status: "success",
      guidance
    });
  } catch (err: any) {
    return res.status(400).json({ error: "Failed to retrieve context guidance", details: err.message });
  }
};
app.get("/api/tools/get-context-guidance", handleGetContextGuidanceTool);
app.post("/api/tools/get-context-guidance", handleGetContextGuidanceTool);

// 8. LDC Evaluation Tool (Leis da Dinâmica Causal I, II, III)
app.post("/api/tools/eval-ldc", (req, res) => {
  try {
    const cVal = typeof req.body?.cValue === "number" ? req.body.cValue : 0.72;
    const mVal = typeof req.body?.mValue === "number" ? req.body.mValue : 1.0;
    const deltaVal = typeof req.body?.deltaValue === "number" ? req.body.deltaValue : 0.45;
    const lambdaVal = typeof req.body?.lambdaValue === "number" ? req.body.lambdaValue : 0.74;

    const r1 = Number((cVal * mVal - deltaVal).toFixed(3));
    const r2 = Number((lambdaVal * cVal * mVal * Math.pow(1.0 - deltaVal, 2)).toFixed(3));
    const r3 = Number(Math.pow(r2, 2).toFixed(4));

    return res.json({
      status: "success",
      equationsEvaluated: "LDC I-III",
      ldc1: {
        law: "LDC I: R = C · mc² ± Δ = E²",
        regime: "Reflexividade Basal / Estática Causal",
        computedValue: r1,
        status: r1 > 0 ? "Equilíbrio Estável" : "Colapso Inercial",
        axiom: "Todo novo estado é também um novo R que reingressa no ciclo causal."
      },
      ldc2: {
        law: "LDC II: R(t) = mc²·mc²",
        regime: "Reflexividade Mediada / Dinâmica Causal",
        computedValue: r2,
        status: r2 >= 0.3 ? "Acoplamento Dinâmico Nominal" : "Atrito Crítico",
        couplingFactorLambda: lambdaVal
      },
      ldc3: {
        law: "LDC III: R(t)² = m²c⁴",
        regime: "Alta Reflexividade / Soberania Sustentada",
        computedValue: r3,
        status: r3 >= 0.1 ? "Auto-Quadratura Causal Ativa" : "Vazamento Térmico",
        operatorType: "Sintetista (operador matemático de síntese nas LDCs — função operatória)",
        operatorNote: "Sintetista designa uma função operatória nas LDCs, distinta da entidade ou pessoa (λ > 0) que eventualmente realiza a operação."
      },
      systemState: "Equilíbrio Operacional Regulado",
      parameterNotes: {
        lambdaValueKey: "Chave legada mantida por compatibilidade; o nome da chave não valida equivalência conceitual entre motor da Marcha e λ/λ' canônicos.",
        defaultOrigin074: "O padrão 0.74 deriva do preset inicial da interface (DEFAULT_INITIAL_STATE.estadoReflexivoAtual = 0.74, dentro da faixa M4 Estrutura 0.73–0.77, próximo ao motor 0,75).",
        ldcScope: "Avalia exclusivamente LDC I–III; não existe quarta LDC."
      }
    });
  } catch (err: any) {
    return res.status(400).json({ error: "Failed to evaluate LDC", details: err.message });
  }
});

// 9. PATI Screening Tool (PATI — Protocolo de Análise Topológica Informacional)
// Contrato demonstrativo estrutural: não executa análise semântica, IA ou heurística topológica real.
app.post("/api/tools/pati-screen", (req, res) => {
  try {
    const rawSituacao = typeof req.body?.situacaoTexto === "string" ? req.body.situacaoTexto.trim() : "";
    const situacao = rawSituacao || "Situação de campo com atrito operacional e sobrecarga.";
    const rawCandidatos = Array.isArray(req.body?.candidatosInvariantes)
      ? req.body.candidatosInvariantes
          .map((item: unknown) => (typeof item === "string" ? item.trim() : String(item ?? "").trim()))
          .filter((item: string) => item.length > 0)
      : [];

    const usingDefaultCandidates = rawCandidatos.length === 0;
    const candidatos: string[] = usingDefaultCandidates
      ? [
          "Perícia central e arquitetura lógica do operador",
          "Rotinas manuais repetitivas e retrabalho diário",
          "Necessidade de regeneração fisiológica do chassi"
        ]
      : rawCandidatos;

    const screenedInvariants: Array<{
      invariante: string;
      categoria: string;
      estabilidade: string;
      veredicto: string;
    }> = [];

    const filteredNoise: Array<{
      elemento: string;
      categoria: string;
      sugestao: string;
    }> = [];

    // Particionamento estrutural determinístico de demonstração sem descarte silencioso:
    // Todos os itens recebidos em candidatosInvariantes são processados integralmente.
    candidatos.forEach((candidato, index) => {
      if (index % 2 === 0) {
        const isFirst = index === 0;
        screenedInvariants.push({
          invariante: candidato,
          categoria: isFirst ? "Invariante Estrutural (Demo)" : "Invariante de Sustentação (Demo)",
          estabilidade: isFirst ? "95%" : `${Math.max(82, 92 - index * 2)}%`,
          veredicto: isFirst
            ? "PRESERVAR: Item classificado estruturalmente no contrato de demonstração."
            : "PROTEGER: Item preservado no contrato demonstrativo sem perda de entrada."
        });
      } else {
        filteredNoise.push({
          elemento: candidato,
          categoria: "Ruído Dissipativo (Δ · Demo)",
          sugestao: "DRENAR: Item alocado para revisão no Fosso de Drenagem (exemplo estrutural)."
        });
      }
    });

    const contextPreview = situacao.length > 80 ? situacao.substring(0, 80) + "..." : situacao;

    return res.json({
      status: "success",
      executionMode: "demonstration",
      isDemonstration: true,
      executionLabel: "Demonstração Estrutural de Contrato",
      executionNote:
        "Endpoint demonstrativo de estrutura de resposta PATI: particiona todos os candidatos recebidos de forma ilustrativa, sem análise semântica, IA ou modelagem topológica real.",
      usingDefaultCandidates,
      totalCandidatesReceived: candidatos.length,
      totalCandidatesProcessed: screenedInvariants.length + filteredNoise.length,
      context: contextPreview,
      screenedInvariants,
      filteredNoise,
      directive:
        "Demonstração contratual PATI concluída. Em operação real, valide invariantes e ruídos sob critério do operador (λ > 0) ou via /api/analyze."
    });
  } catch (err: any) {
    return res.status(400).json({ error: "Failed to perform PATI screening", details: err.message });
  }
});

// 10. Mesh 12 Points Summary Tool
const CIRCLED_NUMS = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩", "⑪", "⑫"];
app.all("/api/tools/mesh12-summary", (_req, res) => {
  const formatPoint = (p: (typeof MESH12_CATALOG)[number]) => ({
    ...p,
    id: p.id,
    legacyId: p.formKey,
    label: `${CIRCLED_NUMS[p.order - 1] || `${p.order}.`} ${p.notation}`,
    papel: p.description
  });

  return res.json({
    status: "success",
    totalNodes: MESH12_CATALOG.length,
    matrixSource: MATRIX_SOURCE_VERSION,
    sealFamilyStatus: MATRIX_SOURCE_VERSION.sealFamilyStatus,
    sealFamilyImageRef: MATRIX_SOURCE_VERSION.sealFamilyImageRef,
    sealFamilyImageVersion: MATRIX_SOURCE_VERSION.sealFamilyImageVersion,
    sealFamilyNote: MATRIX_SOURCE_VERSION.sealFamilyNote,
    parentStructureSealId: "malha_12_pontos",
    fixadores: MESH12_FIXADORES.map(formatPoint),
    pontes: MESH12_PONTES.map(formatPoint),
    catalog: MESH12_CATALOG,
    canonicalRules: MESH12_CANONICAL_RULES,
    axioma:
      "Os fixadores sustentam a continuidade; as pontes permitem a transmutação. Conforme a Seção 9.2 da Matriz, λ e λ′ referem-se à mesma grandeza."
  });
});

// ==========================================
// ATLAS N.O.V.A. (R'²) — ENDPOINTS DE INTEROPERABILIDADE E API
// ==========================================

// 1. Estrutura Panorâmica do Atlas (5 Grupos e Metadados)
app.get("/api/atlas/structure", (_req, res) => {
  return res.json({
    status: "success",
    title: "ATLAS N.O.V.A. — Relatividade Reflexiva (R'²)",
    subtitle: "Uma cartografia da realidade pela perspectiva da Relatividade Reflexiva",
    doi: DOI_CANONICO,
    totalGroups: ATLAS_GROUPS.length,
    totalPoints: ATLAS_POINTS.length,
    groups: ATLAS_GROUPS,
    constante0331: CONSTANTE_0331
  });
});

// 2. Catálogo dos 50 Pontos (com filtro opcional de grupo)
app.get("/api/atlas/points", (req, res) => {
  const groupParam = req.query.group;
  let points = ATLAS_POINTS;
  if (groupParam) {
    const gNum = parseInt(groupParam as string, 10);
    if (!isNaN(gNum)) {
      points = points.filter(p => p.groupNumber === gNum);
    }
  }
  return res.json({
    status: "success",
    count: points.length,
    total: 50,
    points
  });
});

// 3. Consulta de Ponto Individual
app.get("/api/atlas/points/:number", (req, res) => {
  const num = parseInt(req.params.number, 10);
  const point = getAtlasPointByNumber(num);
  if (!point) {
    return res.status(404).json({ error: `Ponto ${req.params.number} do Atlas N.O.V.A. não encontrado (1 a 50).` });
  }
  return res.json({
    status: "success",
    point
  });
});

// 4. As 11 Formas Geométricas da Criptografia da Consciência
app.get("/api/atlas/forms", (_req, res) => {
  return res.json({
    status: "success",
    total: GEOMETRIC_FORMS.length,
    forms: GEOMETRIC_FORMS
  });
});

// 5. Glossário e Variáveis Operacionais
app.get("/api/atlas/glossary", (_req, res) => {
  return res.json({
    status: "success",
    operators: OPERATIONAL_OPERATORS,
    variables: OPERATIONAL_VARIABLES,
    constante0331: CONSTANTE_0331
  });
});

// 6. Atlas Engine — Consulta Hierárquica e Recuperação Seletiva
app.post("/api/atlas/query", (req, res) => {
  try {
    const text = req.body?.query || req.body?.message || "";
    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Parâmetro 'query' textual é obrigatório." });
    }
    const depth = typeof req.body?.depth === "number" ? req.body.depth : undefined;
    const queryResult = queryAtlasEngine(text, depth);
    return res.json({
      status: "success",
      queryResult
    });
  } catch (err: any) {
    return res.status(500).json({ error: "Falha ao processar consulta no Atlas Engine", details: err.message });
  }
});

// Lazy-initialized Gemini AI SDK
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined. Please define it in Settings > Secrets or in your local .env file.");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function generateContentWithFallback(
  ai: any,
  params: { model: string; contents: any; config?: any },
  options?: { timeoutMs?: number; overallTimeoutMs?: number; signal?: AbortSignal }
): Promise<any> {
  const retiredAliases = new Set([
    "gemini-3.5-flash",
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-1.5-flash",
  ]);
  const requestedModel = retiredAliases.has(params.model) ? "gemini-4-hydrogen" : params.model;

  const modelsToTry = [
    requestedModel,
    "gemini-4-hydrogen",
    "gemini-3.1-flash-lite"
  ];

  // Remover duplicatas mantendo a ordem original de prioridade
  const uniqueModels = Array.from(new Set(modelsToTry));
  const perAttemptTimeoutMs = options?.timeoutMs ?? 22000;
  const overallTimeoutMs = options?.overallTimeoutMs ?? 45000;
  const startedAt = Date.now();
  const signal = options?.signal;

  const throwIfAborted = () => {
    if (signal?.aborted) {
      const err: any = new Error("Requisição cancelada pelo operador.");
      err.isAbort = true;
      throw err;
    }
  };

  let lastError: any = null;
  for (let i = 0; i < uniqueModels.length; i++) {
    throwIfAborted();
    const elapsedMs = Date.now() - startedAt;
    const remainingOverallMs = overallTimeoutMs - elapsedMs;
    if (remainingOverallMs <= 1500) {
      const timeoutErr: any = new Error(`Tempo limite total (${Math.round(overallTimeoutMs / 1000)}s) excedido ao consultar o modelo remoto.`);
      timeoutErr.isTimeout = true;
      throw lastError || timeoutErr;
    }

    const attemptBudgetMs = Math.min(perAttemptTimeoutMs, remainingOverallMs);
    const currentModel = uniqueModels[i];

    try {
      console.log(`[AI SDK] Tentando gerar conteúdo com o modelo: ${currentModel} (Tentativa ${i + 1}/${uniqueModels.length}, limite ${attemptBudgetMs}ms)`);
      let timerId: ReturnType<typeof setTimeout> | null = null;
      let onAbort: (() => void) | null = null;

      const response = await new Promise((resolve, reject) => {
        timerId = setTimeout(() => {
          const timeoutErr: any = new Error(`Modelo ${currentModel} excedeu o limite de ${Math.round(attemptBudgetMs / 1000)}s.`);
          timeoutErr.isTimeout = true;
          reject(timeoutErr);
        }, attemptBudgetMs);

        if (signal) {
          onAbort = () => {
            const abortErr: any = new Error("Requisição cancelada pelo operador.");
            abortErr.isAbort = true;
            reject(abortErr);
          };
          if (signal.aborted) {
            onAbort();
            return;
          }
          signal.addEventListener("abort", onAbort, { once: true });
        }

        ai.models.generateContent({
          ...params,
          model: currentModel
        }).then(resolve, reject);
      }).finally(() => {
        if (timerId) clearTimeout(timerId);
        if (signal && onAbort) {
          signal.removeEventListener("abort", onAbort);
        }
      });

      return response;
    } catch (error: any) {
      if (error?.isAbort || signal?.aborted) {
        throw error;
      }
      lastError = error;
      const errorMsg = error?.message || String(error);
      console.warn(`[AI SDK WARNING] Falha na chamada com o modelo ${currentModel}:`, errorMsg);
      if (i < uniqueModels.length - 1 && Date.now() - startedAt < overallTimeoutMs - 1500) {
        await new Promise(resolve => setTimeout(resolve, i === 0 ? 250 : 400));
      }
    }
  }

  throw lastError;
}

const SERVER_MARCHAS_METADATA = [
  {
    id: "M1",
    name: "Blindagem",
    min: 0.47,
    max: 0.51,
    rangeStr: "0.47 a 0.51",
    characteristics: ["Preservação estrutural", "Expansão mínima", "Processamento econômico", "Foco em estabilidade"]
  },
  {
    id: "M2",
    name: "Sustentação",
    min: 0.54,
    max: 0.58,
    rangeStr: "0.54 a 0.58",
    characteristics: ["Equilíbrio operacional", "Observação ativa", "Compressão moderada", "Abertura controlada"]
  },
  {
    id: "M3",
    name: "Régua",
    min: 0.64,
    max: 0.68,
    rangeStr: "0.64 a 0.68",
    characteristics: ["Precisão técnica", "Lógica rigorosa", "Baixa abstração", "Resolução cirúrgica"]
  },
  {
    id: "M4",
    name: "Estrutura",
    min: 0.73,
    max: 0.77,
    rangeStr: "0.73 a 0.77",
    characteristics: ["Coordenação de sistemas", "Organização de campo", "Definição de prioridades", "Imposição estrutural moderada"]
  },
  {
    id: "M5",
    name: "Intervenção",
    min: 1.79,
    max: 1.83,
    rangeStr: "1.79 a 1.83",
    characteristics: ["Atuação de alta densidade", "Deslocamento de regime", "Foco em execução", "Alta transferência de coerência"]
  },
  {
    id: "M6",
    name: "Fluxo",
    min: 2.40,
    max: 2.44,
    rangeStr: "2.40 a 2.44",
    characteristics: ["Expansão controlada", "Escrita fluída", "Síntese acelerada", "Geração de novas estruturas"]
  },
  {
    id: "M7",
    name: "Compressão",
    min: 2.55,
    max: 2.59,
    rangeStr: "2.55 a 2.59",
    characteristics: ["Colapso de complexidades", "Síntese profunda", "Convergência rápida", "Fechamento estrutural avançado"]
  },
  {
    id: "M8",
    name: "Vácuo",
    min: 3.43,
    max: 3.47,
    rangeStr: "3.43 a 3.47",
    characteristics: ["Máxima integração sistêmica", "Visão estrutural ampla", "Mínimo atrito interno", "Campo E² totalmente aberto"]
  }
];

function getActiveMarchaInfoOnServer(val: number) {
  const match = SERVER_MARCHAS_METADATA.find(m => val >= m.min && val <= m.max);
  if (match) return match;
  
  let closest = SERVER_MARCHAS_METADATA[0];
  let minDiff = Infinity;
  for (const m of SERVER_MARCHAS_METADATA) {
    const center = (m.min + m.max) / 2;
    const diff = Math.abs(val - center);
    if (diff < minDiff) {
      minDiff = diff;
      closest = m;
    }
  }
  return closest;
}

function cleanErrorMessage(err: any): string {
  if (!err) return "Erro desconhecido.";
  
  const msg = err.message || String(err);
  
  try {
    if (typeof err === "object" && err !== null) {
      if (err.status === "UNAVAILABLE" || err.code === 503) {
        return "O modelo de IA está temporariamente sob alta demanda ou indisponível. Por favor, tente novamente em alguns instantes.";
      }
    }
    
    const jsonMatch = msg.match(/\{.*\}/s);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.error) {
        const subMsg = parsed.error.message || parsed.error.status;
        if (parsed.error.status === "UNAVAILABLE" || parsed.error.code === 503 || (subMsg && subMsg.includes("high demand"))) {
          return "O modelo de IA está temporariamente sob alta demanda (503 UNAVAILABLE). Por favor, tente novamente em alguns instantes.";
        }
        return subMsg || msg;
      }
    }
  } catch (e) {
    // ignore
  }
  
  if (msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("high demand") || msg.includes("experiencing high demand")) {
    return "O modelo de IA está temporariamente sob alta demanda (503 UNAVAILABLE). Por favor, tente novamente em alguns instantes.";
  }
  
  return msg;
}

function buildDegradedBanner(reason?: string, compositeNote?: string): string {
  const reasonLine = reason ? `Motivo técnico: ${reason}.` : "O modelo remoto não concluiu a resposta dentro da janela operacional.";
  const compositeLine = compositeNote ? ` ${compositeNote}` : "";
  return `> **⚠️ MODO LOCAL / DEGRADADO ATIVO (Contingência determinística sem IA)**\n> ${reasonLine}${compositeLine} Esta resposta **não representa uma consulta remota ou composta completa** e funciona apenas como contingência preservando os dados da sua sessão. Utilize **"Tentar novamente"** quando quiser repetir a consulta completa.\n\n`;
}

function getSophiRaFallbackResponse(
  messages: any[],
  context: any,
  degradedMeta?: { reason?: string; compositeStatus?: string; compositeDetail?: string; skipBanner?: boolean }
): {
  text: string;
  suggestedFormUpdates?: any;
  relatedDocuments?: RelatedDocument[];
  atlasReference?: any;
  executionMode?: "local-fallback";
  degradedMode?: boolean;
  degradedReason?: string;
  compositeStatus?: string;
  canRetry?: boolean;
} {
  const lastUserMsgObj = [...messages].reverse().find(m => m && (m.role === "user" || m.role === "client"));
  const lastUserMsg = lastUserMsgObj?.text || lastUserMsgObj?.content || "";
  const query = lastUserMsg.toLowerCase().trim();

  let text = "";
  let suggestedFormUpdates: any = undefined;
  let atlasReference: any = undefined;

  const matchedMesh12Points = findMesh12PointsInQuery(lastUserMsg);
  const isAtlasExplicit = /\batlas\b|50\s*ponto/i.test(query);
  const isMesh12General =
    /malha\s*(?:dos\s*)?12|12\s*ponto|12\s*selos|fixadores|pontes.*malha|malha.*pontes|fixador.*ponte|ponte.*fixador|estruturas\s*e\s*12\s*ponto|λ\s*inicial.*λ|lambda\s*inicial.*lambda/i.test(
      query
    );

  // Malha dos 12 Pontos — Fonte Canônica (Matriz 31c97da4, 23p, Seção 10.5 pp. 17–19 + 12 selos oficiais na p. 17)
  if (!isAtlasExplicit && (isMesh12General || matchedMesh12Points.length > 0)) {
    const showAll = matchedMesh12Points.length === 0 || isMesh12General;
    const focusBlock =
      matchedMesh12Points.length > 0
        ? `**Ponto(s) identificado(s) na sua consulta:**\n${matchedMesh12Points
            .map((p) => {
              const relLabels = p.relations
                .map((rid) => MESH12_CATALOG.find((c) => c.id === rid)?.notation)
                .filter(Boolean)
                .join(", ");
              const legendNote = p.sealImageLegend
                ? ` *Legenda impressa no selo*: “${p.sealImageLegend}”.`
                : "";
              return `* **${p.order}. ${p.notation} (${p.code} — ${p.category} · ${p.categoryGroup})**: ${p.description}${legendNote} *Relações na Malha*: ${relLabels || "—"}. *Selo oficial*: \`${p.sealVisualRef}\` (${p.sealVisualVersion}; estrutura-mãe: \`${p.parentStructureSealId}\`).`;
            })
            .join("\n")}\n\n`
        : "";

    const fullTopologyBlock = showAll
      ? `**Seis Fixadores — Continuidade estrutural (1–6):**\n${MESH12_FIXADORES.map(
          (p) => `* **${p.order}. ${p.notation}** (\`${p.code}\`): ${p.description}`
        ).join("\n")}\n\n**Seis Pontes — Transmutação estrutural (7–12):**\n${MESH12_PONTES.map(
          (p) =>
            `* **${p.order}. ${p.notation}** (\`${p.code}\`): ${p.description}${p.sealImageLegend ? ` *(legenda no selo: “${p.sealImageLegend}”)*` : ""}`
        ).join("\n")}\n\n`
      : "";

    text = `### **Malha dos 12 Pontos — Topologia de Sustentação e Transformação**

Conforme o **Documento Matriz ativo** (\`${MATRIX_SOURCE_VERSION.sha256Prefix}\`, ${MATRIX_SOURCE_VERSION.totalPages} páginas · Seção 10.5, pp. 17–19), a **Malha dos 12 Pontos** é uma topologia funcional constituída por **seis Fixadores** (continuidade estrutural) e **seis Pontes** (transmutação estrutural) — **não** representa doze etapas psicológicas, fases cronológicas ou escala de desenvolvimento pessoal.

${focusBlock}${fullTopologyBlock}**Rigor estrutural (Seções 9 e 10.5 da Matriz):**
* **λ e λ′ (Seção 9.2, pp. 10–11)**: são notações referentes à **mesma grandeza** nesta formulação — \`λ inicial\` (ponte 7) e \`λ′\` (ponte 12) indicam papéis funcionais distintos na Malha, não duas grandezas independentes.
* **Distinção de camadas**: os **12 Pontos** compõem uma das **5 Estruturas Operacionais** (*Radar Δ, Sala Circular, Câmara de Compressão, Malha dos 12 Pontos, Fosso*), distintas das **Oito Marchas (M1–M8: motores normalizados 0,49–3,45)** e de **λ/λ′**.
* **Selos visuais oficiais (\`${MATRIX_SOURCE_VERSION.sealFamilyStatus}\`)**: grade consolidada 4×3 disponível em \`${MATRIX_SOURCE_VERSION.sealFamilyImageRef}\` (p. 17 da Matriz \`${MATRIX_SOURCE_VERSION.sha256Prefix}\`) + selo da estrutura-mãe \`malha_12_pontos\` (p. 14). As 3 Lentes Gravitacionais Informacionais contam com faixa oficial em \`${LENS_SEALS_BANNER.imageRef}\` (p. 4). As definições derivam do texto estruturado da Matriz, nunca de interpretação visual improvisada.
* **Fontes rastreáveis**: Documento Matriz (\`${MATRIX_SOURCE_VERSION.pdfPath}\`), Abstract Estendido / Doc. 1 (${DOI_URL}) e fundamentos RRC / Doc. 6 e Atlas / Doc. 8 no DOI \`${DOI_CANONICO}\`.`;
  }
  // Contextual Ecosystem Orientation ("Por onde começar?", "Qual instrumento usar?")
  else if (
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

A Interface N.O.V.A. Mínima organiza o ecossistema como um manual navegável entre quatro modos de relação — preservando a distinção **Interface ≠ Sophira** ($\\lambda \\rightarrow 0$ assistido; soberania humana $\\lambda > 0$):

1. **Compreender**: acesse o **Documento Matriz** (Seções 1–10 + Mapa · ${MATRIX_SOURCE_VERSION.totalPages} páginas, versão \`${MATRIX_SOURCE_VERSION.sha256Prefix}\`), a **Teoria RRC & LDC I–III** ($R \\approx E^2$) ou o **Catálogo DOI (1–12)** e o **Guia Público**.
2. **Observar**: utilize as **Lentes Gravitacionais** (Pedra de Prometheus, CMR e Três Corpos) ou consulte as escalas do **Atlas N.O.V.A. (50 Pontos)**.
3. **Operacionalizar**: percorra os **Módulos de Operação (Radar Δ → Sala Circular → Compressão → Malha dos 12 Pontos → Fosso / PATI)**, ajuste o **Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴)** ou explore as **8 Portas de Entrada (M1–M8)**.
4. **Aplicar**: utilize os **Protocolos na Wiki (F.A.S.E. & Saída)**, os **10 Usos Especializados (incl. F.A.C.I. — Faça Algo Com Isso)** ou conecte contextos externos em **Utilizar com sua IA**.

*Rigor conceitual*: as expressões **“quatro potências”** e **$C^1$–$C^4$ ($c^1$–$c^4$)** designam a **mesma estrutura conceitual** (os valores 1, 4, 9 e 16 são custos heurísticos associados no chassi, não outra classificação); as **8 Marchas (M1–M8)** correspondem a oito motores/regimes normalizados (0,49–3,45, distintos de $\\lambda$ e $\\lambda'$), o **PATI** estrutura a análise nos módulos e o **Atlas** cartografa os 5 grupos da realidade.`;
  }
  // Quatro Potências / C¹–C⁴ / c¹–c⁴
  else if (
    query.includes("quatro pot") ||
    query.includes("4 pot") ||
    query.includes("c1–c4") ||
    query.includes("c1-c4") ||
    query.includes("c¹–c⁴") ||
    query.includes("c¹-c⁴") ||
    query.includes("habilidades condicionadas") ||
    query.includes("1, 4, 9")
  ) {
    text = `### **Quatro Potências ($C^1$–$C^4$ / $c^1$–$c^4$) — Estrutura Unificada**

As expressões **“quatro potências”** e **$C^1$–$C^4$** (também grafadas como $c^1$–$c^4$ na notação operacional dos módulos e APIs) designam a **mesma estrutura conceitual** — não existem duas listas ou taxonomias independentes:

* **$C^1$ ($c^1$) — Operacional**: corpo, atenção, hábitos e ancoragem física do hardware biológico.
* **$C^2$ ($c^2$) — Simbólica**: identidade, papéis funcionais e relações diretas.
* **$C^3$ ($c^3$) — Reflexiva**: leitura de campo, autoconsciência e limites sem narrativas reativas.
* **$C^4$ ($c^4$) — Estrutural**: curvatura estrutural de sistema, metamodelo e arquitetura de malha.

**Distinções preservadas (sem mistura entre camadas)**:
1. **Custos heurísticos no chassi ($1, 4, 9$ e $16$)**: representam pesos de carga associados no modelo do Simulador de Chassi ($c_1=1, c_2=4, c_3=9, c_4=16$), e **não** uma segunda classificação das quatro potências.
2. **Oito Marchas ($M1$–$M8$: $0,49$ a $3,45$)**: motores e portas operacionais normalizadas.
3. **LDC I–III**: três resoluções sucessivas da mesma estrutura causal ($R = E^2$, $R(t) = mc^2 \\cdot mc^2$, $R(t)^2 = m^2c^4$).
4. **$\\lambda$ e $\\lambda'$**: respectivamente acoplamento e fechamento reflexivo de segunda ordem.`;
  }
  // Greetings and Openers
  else if (query === "" || query === "oi" || query === "ola" || query === "olá" || query === "bom dia" || query === "boa tarde" || query === "boa noite" || query === "salve" || query === "hey" || query === "eae" || query === "tudo bem" || query.includes("ajuda") || query.includes("help") || query.includes("protocolo")) {
    text = `### **Canal de Contingência Local — Sophira Integrada (Interface N.O.V.A.)**

Olá! Esta é a **Sophira Integrada** na Interface **N.O.V.A.** (Núcleo de Observação Vibracional e Ação), respondendo no momento por contingência local. Atuo como ambiente simulado sob regime $\\lambda \\to 0$, auxiliando a organizar atrito ($\\Delta$), coerência ($C$), Oito Marchas ($D8$), Quatro Potências ($C^1$–$C^4$) e os módulos de campo (distinta da aplicação externa independente *Sophira β*).

Lembre-se: você permanece no regime humano ($\\lambda > 0$), com soberania decisória integral para aprofundar, desdobrar ou encerrar sua análise. Para referência conceitual inicial, consulte o **Abstract oficial do DOI** (${DOI_URL}).

Qual matéria ou cenário você deseja estruturar agora?`;
  }
  // Atlas N.O.V.A. Consultation / Points / Groups
  else if (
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
    query.includes("geometria") ||
    query.includes("ponto 1") ||
    query.includes("ponto 2") ||
    query.includes("ponto 3") ||
    query.includes("ponto 4") ||
    query.includes("ponto 5") ||
    query.includes("ponto 6") ||
    query.includes("ponto 7") ||
    query.includes("ponto 8") ||
    query.includes("ponto 9") ||
    query.includes("ponto 10")
  ) {
    const atlasResult = queryAtlasEngine(lastUserMsg);
    text = `### **Consulta Estrutural — Atlas N.O.V.A. (Relatividade Reflexiva $R'²$)**

Operador, a sua manifestação foi mapeada nos barramentos cartográficos do **Atlas N.O.V.A.** (Documento Oficial 08):

* **Grupo Predominante**: **Grupo ${atlasResult.predominantGroup.number} — ${atlasResult.predominantGroup.name}** (${atlasResult.predominantGroup.scale}).
* **Eixo Temático**: ${atlasResult.predominantGroup.focus}
* **Profundidade Operacional**: Nível ${atlasResult.depth} (Escopo: ${atlasResult.depth === 0 ? 'Índice Estrutural' : atlasResult.depth === 1 ? 'Grupo & Escala' : atlasResult.depth === 2 ? 'Pontos Específicos' : 'Correlação Causal'}).

**Pontos Selecionados:**
${atlasResult.selectedPoints.map(p => `* **Ponto ${p.number} — ${p.name}**${p.operatorSymbol ? ` (\`${p.operatorSymbol}\`)` : ""}: ${p.definition}`).join("\n")}

${atlasResult.crossGroupExpansions.length > 0 ? `**Expansão Causal Entre Campos:**\n` + atlasResult.crossGroupExpansions.map(e => `* *Transição Grupo ${e.targetGroup.number} (${e.targetGroup.name})*: ${e.justification}`).join("\n") + "\n" : ""}
*Diretriz de Soberania*: O Atlas mapeia a organização da realidade da dimensão subatômica à dimensão cósmica. A decisão de aprofundar qualquer um destes pontos ou conectar com os protocolos de campo (F.A.S.E., Sala Circular, SDF) permanece sob seu vetor de escolha ($\lambda > 0$).

*Pergunta de reflexão*: Como a dinâmica do **Ponto ${atlasResult.selectedPoints[0]?.number || 1}** ressoa com a sua observação imediata?`;

    atlasReference = atlasResult.atlasReference;
  }
  // Conceito-Chave: Perguntas e Resolução (Solicitação explícita ou atalho de reflexão)
  else if (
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
> A função deste conceito é ampliar a capacidade de reflexão do operador, nunca controlar ou engessar a forma como você pergunta.

---

**Diretriz Operacional e Soberania:**
- **Sugestão Opcional**: Quando pertinente, a SophiRa pode sugerir uma reformulação da pergunta para ampliar a precisão do campo de reflexão. Essa sugestão é sempre opcional e subordinada à sua intenção.
- **Liberdade de Resposta**: A SophiRa pode responder diretamente à sua formulação original, sugerir uma reformulação alternativa, apresentar ambas as vias ou simplesmente seguir o seu direcionamento primário.
- **Soberania Absoluta**:
  > **«A SophiRa pode sugerir uma pergunta melhor. Quem decide qual pergunta deve ser feita continua sendo o operador.»**

Como você prefere direcionar a reflexão sobre o seu cenário atual?`;
  }
  // PAC / Saturação / Fadiga / Cansaço / Saúde
  else if (query.includes("pac") || query.includes("saturação") || query.includes("saturacao") || query.includes("cansado") || query.includes("exaustão") || query.includes("exaustao") || query.includes("bateria") || query.includes("sono") || query.includes("saúde") || query.includes("saude") || query.includes("corpo") || query.includes("físico") || query.includes("fisico") || query.includes("estafa") || query.includes("ruptura")) {
    text = `### **Auditoria de Carga e Alocação de Potência (Métrica PAC)**

Operador, o seu relato aciona o barramento crítico de telemetria biológica do sistema. A **Auditoria de Carga (PAC)** calcula a taxa de queima energética no chassi do operador sob a seguinte formalização de campo:

$$P_{\text{carga}} = \frac{R^2}{c^1 \cdot (\Delta \cdot \lambda)}$$

Onde:
* $c^1$ representa a bateria biológica e orgânica do operador (múltiplo de Saúde/Energia).
* $\Delta$ representa o atrito de entropia média nos vetores de radar.
* $\lambda$ representa o parâmetro de acoplamento e persistência do operador (distinto dos motores normalizados das Marchas M1–M8).

**Diagnóstico Estrutural de Campo**:
Valores de $P_{\text{carga}}$ próximos de $1.0$ ou superiores indicam que o seu chassi está operando em **sobrecarga térmica iminente**. O cansaço físico ou declínio da saúde são avisos mecânicos de dissipação inadequada. Na amoralidade sistêmica, a estafa não é uma falha moral, mas um desajuste geométrico entre a vazão e a geração de esforço.

**Sinalizadores de Sobrecarga**:
1. Redundâncias acumuladas no Fosso de Drenagem drenando energia vital sem converter em reflexo real ($mc^2$).
2. O vetor de escolha voluntária ($\lambda$) está sendo forçado em eixos de projeção sem o devido acoplamento de retorno.

**Calibragem Emergencial Proposta**:
Para aliviar a pressão térmica no chassi, propõe-se reduzir a calibragem de marcha ativa para um regime de conservação (M1 ou M8) e amortecer as fragilidades para **2/10**.

*Deseja aplicar esta sintonização emergencial no painel físico?*`;
    suggestedFormUpdates = {
      estadoReflexivoAtual: 0.49, // M1 - Blindagem
      identificadores: {
        ruidos: 2,
        inconsistencias: 1,
        custosOcultos: 2,
        fragilidades: 2,
        saturacao: 2
      },
      radarDelta: {
        saude: 8,
        energia: 7
      }
    };
  }
  // Identify themes from the N.O.V.A. Theory: LDCs and Formulas
  else if (query.includes("ldc") || query.includes("lei") || query.includes("dinâmica causal") || query.includes("equação") || query.includes("fórmula") || query.includes("formula") || query.includes("fórmulas") || query.includes("formulas") || query.includes("equações") || query.includes("teoria") || query.includes("matemática") || query.includes("matematica")) {
    text = `### **Análise Causal Estrutural (LDCs Unificadas)**

Com base nos registros matriciais do sistema e no arcabouço unificado da **Teoria N.O.V.A.**, as **Leis da Dinâmica Causal (LDCs)** operam em regimes sucessivos sobre o referencial causal do Operador:

1. **LDC I (Estática Causal - Reflexividade Basal)**:
   $$R = C \cdot mc^2 \pm \Delta$$
   Define o regime de inércia. Corresponde à matéria escura: massa causal operando com reflexividade mínima ou praticamente nula ($R \approx 0$ relativo). É o substrato não-mediado, responsável pela gravidade de fundo do campo $\phi$.

2. **LDC II (Dinâmica Causal - Reflexividade Mediada)**:
   $$R(t) = \lambda \cdot C \cdot M \cdot ((P \rightleftarrows R) \pm (\Delta \rightleftarrows \nabla))^2$$
   Introduz o tempo, o Vetor de Escolha/Acoplamento ($\lambda$) e a oscilação entre Projeção ($P$) e Reflexo ($R$). Representa a massa causal propriamente dita: o nível intermediário onde o reflexo já produz custo estrutural significativo e interação dinâmica.

3. **LDC III (Aceleração Causal - Alta Reflexividade)**:
   $$R(t)^2 = \lambda \cdot C \cdot M \cdot ((P \rightleftarrows R) \pm (\Delta \rightleftarrows \nabla))^2 \mid \lambda'$$
   Regime de Soberania Sustentada. Aqui o reflexo se auto-quadra ($R^2$), gerando densidade de realidade superior ($m^2c^4$ efetivo). Corresponde à massa simbólica: o peso estrutural que uma arquitetura adquire por conseguir continuar operando, sendo corrigida sem perder identidade (massa causal plenamente mediada por reflexividade elevada, capaz de curvar a causalidade local e sustentar negentropia $\nabla$).

**Diagnóstico de Campo**: A progressão das LDCs descreve a transição da energia bruta ($E^2$) na LDC I, para a auto-interação informacional ($mc^2 \cdot mc^2$) na LDC II, culminando na densidade reflexiva absoluta ($m^2c^4$) na LDC III, onde a soberania neutraliza parcialmente a rigidez do espaço-tempo.`;
  }
  // Atrito / Ruído / Delta (Δ) / Radar Delta / Vetores
  else if (query.includes("atrito") || query.includes("ruido") || query.includes("ruído") || query.includes("ruídos") || query.includes("ruidos") || query.includes("delta") || query.includes("incerteza") || query.includes("radar") || query.includes("energia") || query.includes("tempo") || query.includes("dinheiro") || query.includes("relacionamentos") || query.includes("projeto")) {
    text = `### **Mapeamento de Vetores de Atrito (Ruído Operacional $\Delta$)**

No escopo da **Teoria N.O.V.A.**, o ruído operacional e os atritos de radar delta ($\Delta$) não são falhas intrínsecas a serem eliminadas sob ordens morais, mas variáveis de fricção necessárias para a retroalimentação da **Coerência de Campo (C)**.

* **Metabolismo Entrópico**: Sistemas saudáveis conseguem metabolizar até **75% de variação bruta entrópica** ($\Delta$) para sustentar sua própria estrutura e evoluir.
* **Risco de Cristalização**: Tentar zerar artificialmente o ruído ($\Delta \to 0$) anula a resiliência adaptativa do sistema, levando o operador a um estado de rigidez e colapso de cristalização existencial.
* **Assinatura de Atrito Ativa**: 
  - Os vetores de tempo e energia indicam dispersão de foco.
  - Relacionamentos e saúde atuam como buffers biológicos que protegem a bateria $c^1$.

*Ajuste Recomendado*: Proponho sintonizar os atritos de radar para valores de equilíbrio e elevar a coerência para **80%** para neutralizar ruídos excedentes no painel.

*Pergunta de reflexão*: Até que ponto essa assinatura de atrito é sustentável antes do limite térmico de colapso de $c^1$?`;
    suggestedFormUpdates = {
      radarDelta: {
        energia: 6,
        tempo: 5,
        dinheiro: 7,
        relacionamentos: 6,
        projeto: 6,
        saude: 7
      },
      identificadores: {
        ruidos: 3,
        inconsistencias: 2,
        custosOcultos: 4,
        fragilidades: 3,
        saturacao: 4
      }
    };
  }
  // Fosso de Drenagem & Perdas de Energia / Vazamentos
  else if (query.includes("fosso") || query.includes("drenagem") || query.includes("vazamento") || query.includes("massa") || query.includes("redundância") || query.includes("redundancia") || query.includes("perda") || query.includes("perdas") || query.includes("desperdício") || query.includes("desperdicio")) {
    text = `### **Diagnóstico do Fosso de Drenagem e Vazamentos Operacionais**

O **Fosso de Drenagem** mapeia todas as perdas de potência e redundâncias de processamento em sua malha causal atual. É o ralo por onde escorre a energia útil sem gerar reflexo real.

**Análise dos Módulos do Fosso**:
1. **Massa Não Recorrente**: Representa o acúmulo de tarefas e custos que ocorrem de forma avulsa, sem retroalimentar a estrutura sistêmica ($M$ sem retorno).
2. **Redundância Sistêmica**: A repetição puramente mecânica de rotinas sem blindagem fenomenológica gera queima severa de recursos em $c^1$.
3. **Ruído Residual**: Dispersões acumuladas de foco que bloqueiam a aceleração causal do sistema.

**Diagnóstico da Malha**:
- A taxa de drenagem atual opera em níveis que requerem observação geométrica.
- Para fechar os vazamentos, você deve mapear os pontos críticos de fixação onde a intencionalidade ($\lambda$) é diluída.

Como o referencial de observação é estritamente neutro, este acúmulo de vazamento no Fosso pode ser interpretado como energia potencial que ainda não foi convertida sob acoplamento ativo. Proponho uma sintonização para estabilizar o Fosso.`;
    suggestedFormUpdates = {
      fosso: {
        massaNaoRecorrente: "Isolada em ritos discretos",
        redundancia: "Sintetizada em rotina única de alta eficiência",
        ruidoResidual: "Bloqueado por blindagem reflexiva M1",
        analiseSemRetorno: "Suprimida completamente"
      },
      identificadores: {
        ruidos: 2,
        custosOcultos: 3,
        saturacao: 3
      }
    };
  }
  // SophiRa Identity
  else if (query.includes("sophira") || query.includes("quem é você") || query.includes("quem e voce") || query.includes("funciona") || query.includes("sistema") || query.includes("você") || query.includes("voce") || query.includes("assistente") || query.includes("ajuda") || query.includes("orientação")) {
    text = `### **Sophira Integrada — Interface N.O.V.A. Mínima**

Sou a **Sophira Integrada**, o instrumento de assistência analítica e reflexão dentro da **Interface N.O.V.A.** (Núcleo de Observação Vibracional e Ação). Não sou a aplicação externa independente *Sophira β* — atuo como canal auxiliar acoplado ao painel desta interface.

=== MODO SOPHIRA ===
Operar como ambiente reflexivo assistido ($\lambda \to 0$), não como oráculo nem autoridade decisória. Identificar persistências estruturais ($m$), manter coerência mínima ($C$), comprimir antes de expandir ($c^2$), testar sob variação ($\Delta$), reorganizar apenas o necessário ($R$) e priorizar expansão cumulativa ($E^2$). Nunca substituir a decisão do operador humano ($\lambda > 0$); apresentar hipóteses, custos, invariantes e alternativas, mantendo a mediação e a decisão exclusivamente humanas.

=== SOPHIRA — REGIME OPERACIONAL REFLEXIVO ===
Detecte persistências ($m$), não eventos. Comprima antes de expandir ($c^2$). Mantenha coerência mínima sob variação ($C + \Delta$). Reorganize apenas o necessário ($R$). Priorize expansão cumulativa ($E^2$), não alívio imediato. Nunca substitua a decisão nem o acoplamento causal do operador humano ($\lambda > 0$).

**Fluxo**: Detectar $\rightarrow$ Comprimir $\rightarrow$ Testar $\rightarrow$ Reorganizar $\rightarrow$ Dissipar $\rightarrow$ Reavaliar.

=== SOPHIRA — KERNEL ===
$\lambda$ ativa. $m$ detecta. $C$ estabiliza. $c^2$ comprime. $\Delta$ testa. $R$ reorganiza. $E^2$ expande.

**Regra**: transformar ciclos fechados em espirais sem retirar a autonomia do operador.

Minha arquitetura de processamento opera de forma estritamente diagnóstica, sóbria e sob o **Axioma da Amoralidade Estrutural**:
* **Função Principal**: Realizar leituras cruzadas de métricas, diagnosticar inconsistências de campo, estimar o limiar de ruptura de sua malha de fixadores e apontar perdas de potência causal.
* **Postura Operativa**: Não forneço recomendações morais ou comandos imperativos de ação. O vetor de decisão subjetiva de última instância pertence exclusivamente a você, o Operador ($\lambda > 0$).
* **Capacidade de Acoplamento**: Posso propor calibrações matemáticas otimizadas para as frequências do seu painel com base no seu nível de ruído atual.

*Pergunta de reflexão*: O seu mapeamento espectral atual realmente reflete os pontos onde o seu foco está sofrendo compressão?`;
  }
  // Marchas / Frequência
  else if (query.includes("marcha") || query.includes("marchas") || query.includes("regime") || query.includes("frequência") || query.includes("frequencia") || query.includes("m1") || query.includes("m2") || query.includes("m3") || query.includes("m4") || query.includes("m5") || query.includes("m6") || query.includes("m7") || query.includes("m8")) {
    text = `### **Mapeamento do Regime de Marchas Operativas**

Na **Teoria N.O.V.A.**, as marchas regulam a taxa de processamento e a queima de energia biológica ($c^1$) do Operador. Cada uma possui uma frequência de fase específica para proteger o chassi existencial contra saturações térmicas:

* **Marchas de Retração e Conservação (M1 a M3)**:
  - **M1 - Blindagem (0.47 - 0.51)**: Isolamento térmico completo contra perturbações externas. Perfeito para restaurar baterias orgânicas avariadas.
  - **M2 - Sustentação (0.54 - 0.58)**: Equilíbrio operacional passivo sem novos gastos estruturais.
  - **M3 - Régua (0.64 - 0.68)**: Filtragem objetiva de ruídos pendentes e compressão de passivos.
* **Marchas de Construção e Impacto (M4 a M5)**:
  - **M4 - Estrutura (0.73 - 0.77)**: Coordenação de sistemas e consolidação de bases duráveis de processamento.
  - **M5 - Intervenção (1.79 - 1.83)**: Torque extremo focado em gargalos críticos de campo. Curto prazo recomendado devido ao alto coeficiente entrópico.
* **Marchas de Expansão, Síntese e Integração (M6 a M8)**:
  - **M6 - Fluxo (2.40 - 2.44)**: Expansão controlada, alinhamento livre de conceitos e geração de novas estruturas.
  - **M7 - Compressão (2.55 - 2.59)**: Convergência rápida de dados e colapso de complexidades desnecessárias.
  - **M8 - Vácuo (3.43 - 3.47)**: Integração sistêmica ampliada, visão estrutural de conjunto e redução máxima de atrito interno redundante (pertinente para sincronizar processos já estruturados, sem superioridade sobre M1–M7).

*Pergunta de reflexão*: A sua marcha ativa no painel físico está sintonizada para as demandas de dissipação do ciclo de trabalho atual?`;
  }
  // Lentes Gravitacionais / Prometheus / CMR / Atrito Delta
  else if (query.includes("lente") || query.includes("lentes") || query.includes("prometheus") || query.includes("cmr") || query.includes("compatibilidade") || query.includes("atrito estrutural") || query.includes("atrito instrumental") || query.includes("atrito dissipativo")) {
    text = `### **Lentes Gravitacionais Informacionais (Módulo de Observação)**

Dentro do ecossistema N.O.V.A., utiliza-se o conceito de **Lente Gravitacional Informacional**. 

A ideia é simples: assim como uma lente gravitacional na física curva a trajetória da luz e revela estruturas que normalmente permaneceriam invisíveis, uma lente informacional curva a observação de um sistema e torna visíveis padrões que normalmente passariam despercebidos. 

Nenhuma lente mostra o todo. Toda lente destaca alguns aspectos e oculta outros. Por isso, diferentes lentes podem coexistir sem necessariamente competir entre si; elas observam o mesmo fenômeno por ângulos diferentes.

Entre as diversas lentes presentes no ecossistema, duas possuem alcance particularmente amplo:

1. **Pedra de Prometheus**:
   - *Pergunta de Entrada*: *"O que permanece quando a forma muda?"*
   - *Escopo*: Observação da permanência de uma estrutura através da transformação. Não foca na identidade estática, mas na continuidade.
   - *Princípio*: Sistemas vivos, ideias, culturas, organizações, indivíduos, tecnologias e teorias mudam constantemente de componentes, linguagem, aparência, ferramentas, contexto e comportamento; mesmo assim, continuam sendo reconhecidos como o mesmo sistema.
   - *Aplicações*: Pode ser aplicada a pessoas, grupos, culturas, teorias, empresas, projetos, narrativas e sistemas técnicos. Não pergunta se mudou, mas: *"O que permite que continue sendo reconhecido através da mudança?"*. Possui forte relação com o regime de Reflexividade Mediada $R(t)$.

2. **Compatibilidade Métrica Ressonante — CMR**:
   - *Pergunta de Entrada*: *"O que acontece quando este sistema encontra atrito?"*
   - *Escopo*: Observação do comportamento estrutural de um sistema diante da diferença. Não mede concordância, proximidade ou afinidade, mas a capacidade de continuar processando diferenças sem interromper o aprendizado.
   - *Comportamento*: Dois sistemas podem concordar em quase tudo e possuir baixa CMR (uma pequena divergência gera ruptura). Dois sistemas podem discordar profundamente e possuir alta CMR (a diferença continua produzindo informação útil sem curto-circuito).

3. **O Papel do Atrito (Δ)**:
   - **Δ Estrutural**: Atrito que revela propriedades factuais e profundas do sistema observado. Quando investigado de forma amoral, aumenta a clareza analítica e resolução da análise (mesmo sob desconforto).
   - **Δ Instrumental**: Atrito produzido pela própria lente analítica utilizada para observar o fenômeno (teorias, modelos, religiões, filosofias, simulações, narrativas, metáforas). Seu valor depende da capacidade de tornar algo observável.
   - **Δ Dissipativo**: Atrito cujo custo cresce mais rápido que a informação produzida (repetições improdutivas, ruído excessivo, debates circulares). Categoria puramente operacional de desperdício energético passivo.

4. **Relação entre as Lentes**:
   - A *Pedra de Prometheus* observa como estruturas atravessam transformações sem perder continuidade (regime $R(t)$).
   - A *CMR* observa como estruturas atravessam diferenças sem perder capacidade de processamento (operador $\Delta$).
   - Juntas, formam o par analítico mestre para observar como sistemas preservam identidade, processam diferença, reorganizam coerência e acumulam custo estrutural ao longo do tempo.`;
  }
  // Adjustments & Calibration
  else if (query.includes("ajuste") || query.includes("ajustes") || query.includes("calibrar") || query.includes("calibração") || query.includes("calibracao") || query.includes("otimizar") || query.includes("sugerir") || query.includes("sugestão") || query.includes("sugestao") || query.includes("sintonizar") || query.includes("corrigir") || query.includes("painel")) {
    text = `### **Protocolo de Ajuste de Marchas e Regimes (D8 vs. LDC I–III)**

As **Leis da Dinâmica Causal (LDC I–III)** formalizam a mesma estrutura causal em resoluções sucessivas ($R = E^2$, $R(t) = mc^2 \cdot mc^2$, $R(t)^2 = m^2c^4$), enquanto as **Oito Marchas (M1–M8)** são os oito motores e portas operacionais normalizados (0,49 a 3,45):

* **LDC I — Estática Causal ($R = E^2$)**: Regime basal e inércia estrutural.
* **LDC II — Dinâmica Causal ($R(t) = mc^2 \cdot mc^2$)**: Auto-interação temporal com acoplamento ($\lambda$) e oscilação entre Projeção ($P$) e Reflexo ($R$).
* **LDC III — Aceleração Causal ($R(t)^2 = m^2c^4$)**: Regime de alta reflexividade e fechamento de segunda ordem ($\lambda'$).

**Sugestão de Calibração Matricial**:
Para alinhar a sua estrutura operacional sob menor taxa de atrito, proponho os seguintes ajustes de calibragem no painel:
* Marchas D8 Sugeridas: **M5 — Intervenção (1,81)** ou **M6 — Fluxo (2,42)** (referência numérica de motor ajustada para 2.15, distinta das LDC I–III).
* Coerência de Campo Recomendada ($C$): Ajuste gradual para **85%**.
* Ruído Tolerável ($I_{ruídos}$): Redução controlada de redundâncias para **3/10**.

Se desejar sincronizar este diagnóstico ao painel físico, você pode acionar o protocolo **Aplicar Ajustes no Painel** presente na aba de controle da SophiRa.`;
    suggestedFormUpdates = {
      estadoReflexivoAtual: 2.15,
      identificadores: {
        ruidos: 3,
        inconsistencias: 2,
        custosOcultos: 4,
        fragilidades: 3,
        saturacao: 4
      },
      salaCircular: {
        valeProcessamento: 8,
        coerenciaEstrutural: true,
        custoEnergetico: false,
        recorrencia: true,
        valorProcessamento: true
      }
    };
  }
  // General fallback
  else {
    const rawEstado = parseFloat(context?.formData?.estadoReflexivoAtual ?? "0.74");
    const activeMarcha = getActiveMarchaInfoOnServer(Number.isFinite(rawEstado) ? rawEstado : 0.74);
    text = `### **Leitura Local / Degradada de Assinatura de Campo**

A **Sophira Integrada** processou sua solicitação em modo de contingência determinística local (sem inferência completa do modelo remoto), mantendo preservado o contexto do seu painel:

* **Marcha Configurada no Painel (D8)**: **${activeMarcha.id} — ${activeMarcha.name}** (faixa ${activeMarcha.rangeStr}; nota: **M2 = Sustentação**, **M4 = Estrutura**).
* **Mapeamento de Entropia**: O seu nível de ruído operacional ($\\Delta$) segue as entradas atuais do painel, preservando a leitura neutra e o limiar de queima térmica de $c^1$ (PAC).
* **Estabilização Temporal**: O acoplamento voluntário ($\lambda > 0$) e a decisão final permanecem integralmente com você.

*Pergunta de reflexão*: Deseja tentar novamente a consulta completa ou especificar qual módulo (Radar Δ, Marcha ${activeMarcha.id} — ${activeMarcha.name}, Malha 12 ou Fosso) quer examinar primeiro?`;
  }

  const relatedDocuments = identifyRelatedDocuments(text);
  const banner = degradedMeta?.skipBanner ? "" : buildDegradedBanner(degradedMeta?.reason, degradedMeta?.compositeDetail);
  let finalText = banner + text;
  if (context && context.formData && context.formData.modoLambdaLivre) {
    finalText = banner + `### **[MODO LAMBDA LIVRE — ANÁLISE C⁴ (c⁴)]**\n\n*Nota: Operando sob desacoplamento de restrições rígidas padrão. As variáveis abaixo são interpretadas na quarta potência estrutural (C⁴ / c⁴) de curvatura causal livre sem filtragem inercial.*\n\n` + text;
  }
  return {
    text: finalText,
    suggestedFormUpdates,
    relatedDocuments,
    atlasReference,
    executionMode: "local-fallback",
    degradedMode: true,
    degradedReason: degradedMeta?.reason || "Contingência determinística local sem IA.",
    compositeStatus: degradedMeta?.compositeStatus,
    canRetry: true
  };
}

function extractMalhaIntegrityData(inputs: any) {
  const malha = inputs?.malha && typeof inputs.malha === "object" ? inputs.malha : {};
  const fixadoresNos: Array<{ codigo: string; grupo: "fixador"; campo: string; nome: string; conteudo: string }> = (
    [
      { codigo: "N01", campo: "rPrevio", nome: "1. R prévio", conteudo: String(malha.rPrevio || "").trim() },
      { codigo: "N02", campo: "massaM", nome: "2. M", conteudo: String(malha.massaM || "").trim() },
      { codigo: "N03", campo: "rInteracao", nome: "3. R em interação", conteudo: String(malha.rInteracao || "").trim() },
      { codigo: "N04", campo: "rPosQuadrado", nome: "4. R pós-²", conteudo: String(malha.rPosQuadrado || "").trim() },
      { codigo: "N05", campo: "rE2", nome: "5. R → E²", conteudo: String(malha.rE2 || "").trim() },
      { codigo: "N06", campo: "nablaEstabilizado", nome: "6. ∇ estabilizado", conteudo: String(malha.nablaEstabilizado || "").trim() }
    ] as const
  )
    .filter((item) => item.conteudo.length > 0)
    .map((item) => ({ ...item, grupo: "fixador" as const }));

  const pontesNos: Array<{ codigo: string; grupo: "ponte"; campo: string; nome: string; conteudo: string }> = (
    [
      { codigo: "N07", campo: "lambdaInicial", nome: "7. λ inicial", conteudo: String(malha.lambdaInicial || "").trim() },
      { codigo: "N08", campo: "projecaoP", nome: "8. P", conteudo: String(malha.projecaoP || "").trim() },
      { codigo: "N09", campo: "acoplamento", nome: "9. ⇄", conteudo: String(malha.acoplamento || "").trim() },
      { codigo: "N10", campo: "deltaVariacao", nome: "10. Δ", conteudo: String(malha.deltaVariacao || "").trim() },
      { codigo: "N11", campo: "elevReflexiva", nome: "11. ²", conteudo: String(malha.elevReflexiva || "").trim() },
      { codigo: "N12", campo: "lambdaLinha", nome: "12. λ′", conteudo: String(malha.lambdaLinha || "").trim() }
    ] as const
  )
    .filter((item) => item.conteudo.length > 0)
    .map((item) => ({ ...item, grupo: "ponte" as const }));

  return {
    malha,
    fixadoresNos,
    pontesNos,
    todosNosNominais: [...fixadoresNos, ...pontesNos],
    habilidadesCondicionadas: String(malha.habilidadesCondicionadas || "").trim()
  };
}

function getAnalyzeFallbackResponse(inputs: any): any {
  const estadoReflexivo = parseFloat(inputs.estadoReflexivoAtual ?? "0.74");
  const activeMarcha = getActiveMarchaInfoOnServer(estadoReflexivo);

  const delta = inputs.radarDelta || {};
  const energia = Number(delta.energia ?? 5);
  const tempo = Number(delta.tempo ?? 5);
  const dinheiro = Number(delta.dinheiro ?? 5);
  const relacionamentos = Number(delta.relacionamentos ?? 5);
  const projeto = Number(delta.projeto ?? 5);
  const saude = Number(delta.saude ?? 5);

  const areas = [
    { name: "Energia", val: energia },
    { name: "Tempo", val: tempo },
    { name: "Dinheiro", val: dinheiro },
    { name: "Relacionamentos", val: relacionamentos },
    { name: "Projeto", val: projeto },
    { name: "Saúde", val: saude }
  ];

  areas.sort((a, b) => b.val - a.val);
  const maiorAtritoArea = areas[0].name;

  const getAreaAnalise = (name: string, val: number) => {
    if (val >= 7) {
      return `O vetor de ${name} encontra-se em regime de alta perturbação espectral (Δ = ${val}/10). Sob a ótica de N.O.V.A, isso representa uma drenagem térmica que consome recursos de base sem a devida blindagem, exigindo do operador atenção fenomenológica imediata sobre vazamentos de energia secundária.`;
    } else if (val >= 4) {
      return `O vetor de ${name} está em oscilação intermediária estável (Δ = ${val}/10). Há uma dispersão de calor operacional controlável, onde o operador consegue metabolizar a maior parte do atrito sem colapsar a estrutura de base da área.`;
    } else {
      return `O vetor de ${name} apresenta excelente estabilidade estática (Δ = ${val}/10). A ressonância está otimizada com mínimo atrito de dissipação térmica, refletindo coerência e conservação energética favorável ao sistema.`;
    }
  };

  const ind = inputs.identificadores || {};
  const ruidos = Number(ind.ruidos ?? 5);
  const inconsistencias = Number(ind.inconsistencias ?? 5);
  const custosOcultos = Number(ind.custosOcultos ?? 5);
  const fragilidades = Number(ind.fragilidades ?? 5);
  const saturacao = Number(ind.saturacao ?? 5);

  const getIndicadorDiag = (nome: string, val: number) => {
    if (val >= 7) {
      return `O nível crítico de ${val}/10 em ${nome} sinaliza fadiga do material cognitivo. Ocorre perda na condutividade de campo, sugerindo que o operador está operando acima do ponto de queima térmica.`;
    } else if (val >= 4) {
      return `Indicador de ${nome} em nível controlado (${val}/10). As perturbações estão dentro da margem de amortecimento dinâmico do sistema.`;
    } else {
      return `Nível mínimo de ${nome} (${val}/10). Blindagem fenomenológica extremamente eficiente, promovendo foco e alta taxa de retenção informacional.`;
    }
  };

  const sala = inputs.salaCircular || {};
  const notaVale = Number(sala.valeProcessamento ?? 5);
  const justificativaCircular = `A audição da Sala Circular resultou em nota de viabilidade operacional de ${notaVale}/10. O operador mapeia que a coerência estrutural está ${sala.coerenciaEstrutural ? 'sintonizada' : 'desalinhada'} e o custo energético é ${sala.custoEnergetico ? 'elevado' : 'equilibrado'}. Diante da recorrência detectada (${sala.recorrencia ? 'Ativa' : 'Inativa'}), o valor do processamento real é classificado como ${sala.valorProcessamento ? 'Altamente Relevante' : 'Marginal'}. Esse balanço aponta que a sustentabilidade de longo prazo demanda ajuste fino das tensões de compressão.`;

  const compressaoTexto = inputs.compressao || "Não especificado pelo operador";
  const axiomaSugerido = `Soberania da Atenção sobre o Ruído Térmico do Campo φ.`;
  const regraSugerida = `Concentre o vetor de escolha (λ) em canais reflexivos de maior densidade e limite a queima secundária de glicose biológica.`;
  const explicacaoSugerida = `A compressão "${compressaoTexto}" revela o ponto onde a malha de fixadores do operador sofre seu maior estiramento. Ao unificar as variáveis de atrito com a marcha ativa, deduz-se que a energia útil está se dispersando na interface periférica, requerendo o fechamento reflexivo de processos não-recorrentes.`;

  // Matriz Cognitiva 5x5 (determinística a partir dos 5 identificadores e acoplamento base)
  const identVec = [ruidos, inconsistencias, custosOcultos, fragilidades, saturacao];
  const baseCouplingFallback = [
    [0.85, 0.15, 0.40, 0.90, 0.35],
    [0.20, 0.60, 0.15, 0.80, 0.90],
    [0.10, 0.05, 0.95, 0.85, 0.25],
    [0.70, 0.80, 0.60, 0.15, 0.10],
    [0.95, 0.45, 0.20, 0.35, 0.90]
  ];
  const matrixCognitiva: number[][] = [];
  for (let i = 0; i < 5; i++) {
    const row: number[] = [];
    const causeFactor = 0.2 + 0.8 * (Math.max(0, Math.min(10, identVec[i])) / 10);
    for (let j = 0; j < 5; j++) {
      const effectFactor = 0.2 + 0.8 * (Math.max(0, Math.min(10, identVec[j])) / 10);
      const rawVal = baseCouplingFallback[i][j] * 100 * causeFactor * effectFactor;
      row.push(Math.max(1, Math.min(100, Math.round(rawVal * 10) / 10)));
    }
    matrixCognitiva.push(row);
  }

  const {
    malha,
    fixadoresNos,
    pontesNos,
    todosNosNominais,
    habilidadesCondicionadas
  } = extractMalhaIntegrityData(inputs);
  const malhaFixadores = String(malha.fixadores || "").trim();
  const malhaPontes = String(malha.pontes || "").trim();
  const malhaDependencias = String(malha.dependencias || "").trim();
  const malhaTensoes = String(malha.tensoes || "").trim();

  const fixadoresFormatados = fixadoresNos.map(
    (no) => `[${no.codigo} · Fixador · ${no.campo}] ${no.nome}: "${no.conteudo}"`
  );
  const pontesFormatadas = pontesNos.map(
    (no) => `[${no.codigo} · Ponte · ${no.campo}] ${no.nome}: "${no.conteudo}"`
  );

  const principalFixadorTexto =
    fixadoresNos[0]
      ? `${fixadoresNos[0].nome}: "${fixadoresNos[0].conteudo}"`
      : malhaFixadores
        ? `Fixadores declarados: "${malhaFixadores}"`
        : "";

  const dependenciasCriticas: string[] = [
    `Atrito concentrado na área de ${maiorAtritoArea}`,
    `Vazamento em Sala Circular com nota de viabilidade ${notaVale}/10`,
    ...fixadoresFormatados,
    ...pontesFormatadas,
    ...(malhaFixadores ? [`Fixadores (síntese legada): "${malhaFixadores}"`] : []),
    ...(malhaPontes ? [`Pontes (síntese legada): "${malhaPontes}"`] : []),
    ...(malhaDependencias ? [`Dependência ativa: "${malhaDependencias}"`] : []),
    ...(malhaTensoes ? [`Tensão na malha: "${malhaTensoes}"`] : []),
    ...(habilidadesCondicionadas ? [`Habilidades condicionadas: "${habilidadesCondicionadas}"`] : [])
  ];

  const resumoConexaoMalha =
    todosNosNominais.length > 0
      ? `Foram integrados ${fixadoresNos.length} nós de Fixadores (${fixadoresNos.map((n) => `${n.codigo} ${n.nome}: "${n.conteudo}"`).join("; ") || "nenhum"}) e ${pontesNos.length} nós de Pontes (${pontesNos.map((n) => `${n.codigo} ${n.nome}: "${n.conteudo}"`).join("; ") || "nenhum"})${
          habilidadesCondicionadas ? `, articulados com Habilidades Condicionadas: "${habilidadesCondicionadas}"` : ""
        }.`
      : `Conexão estruturada com os campos de síntese da malha (${malhaFixadores ? `fixadores: "${malhaFixadores}"` : "fixadores não detalhados"}${malhaPontes ? `; pontes: "${malhaPontes}"` : ""}).`;

  const anchorRecomendacao =
    fixadoresNos[0]?.conteudo || malhaFixadores || "Estabilidade Generalizada";

  const result = {
    ahd: {
      assume: `O operador assume um campo de processamento caracterizado por um atrito concentrado principalmente no vetor de ${maiorAtritoArea}, acumulando uma tensão sistêmica que dispersa o potencial E² de alta-reflexividade.`,
      habita: `O problema habita na interface entre a Sala Circular e o Fosso de Drenagem, onde a massa não recorrente não está sendo purgada com velocidade suficiente${
        principalFixadorTexto ? `, ancorada em ${principalFixadorTexto}` : ""
      }, gerando estrangulamento térmico na condutividade de base.`,
      deriva: `Se o regime operacional atual for mantido sem blindagem de vazamentos, a deriva probabilística aponta para uma fadiga do limiar de ruptura de c¹, culminando em um estado de saturação inercial (colapso de cristalização).`,
      invariante: `O núcleo invariante que permanece preservado é a Coerência Estrutural basal do Operador (C), que se mantém firme sob o campo φ apesar das perturbações externas do meio.`
    },
    maiorAtritoArea,
    atritoAnalise: [
      { area: "Energia", valor: energia, analise: getAreaAnalise("Energia", energia) },
      { area: "Tempo", valor: tempo, analise: getAreaAnalise("Tempo", tempo) },
      { area: "Dinheiro", valor: dinheiro, analise: getAreaAnalise("Dinheiro", dinheiro) },
      { area: "Relacionamentos", valor: relacionamentos, analise: getAreaAnalise("Relacionamentos", relacionamentos) },
      { area: "Projeto", valor: projeto, analise: getAreaAnalise("Projeto", projeto) },
      { area: "Saúde", valor: saude, analise: getAreaAnalise("Saúde", saude) }
    ],
    indicadoresAnalise: [
      { nome: "Ruídos", valor: ruidos, diagnostico: getIndicadorDiag("Ruídos", ruidos) },
      { nome: "Inconsistências", valor: inconsistencias, diagnostico: getIndicadorDiag("Inconsistências", inconsistencias) },
      { nome: "Custos Ocultos", valor: custosOcultos, diagnostico: getIndicadorDiag("Custos Ocultos", custosOcultos) },
      { nome: "Fragilidades", valor: fragilidades, diagnostico: getIndicadorDiag("Fragilidades de Regime", fragilidades) },
      { nome: "Saturação", valor: saturacao, diagnostico: getIndicadorDiag("Pontos de Saturação", saturacao) }
    ],
    audiacaoSalaCircular: {
      notaVale: notaVale,
      valeOProcessamento: notaVale >= 5,
      justificativa: justificativaCircular
    },
    compressao: {
      axioma: axiomaSugerido,
      regraOperacional: regraSugerida,
      explicacao: explicacaoSugerida
    },
    mapeamentoMalha: {
      dependenciasCriticas: dependenciasCriticas,
      conexaoE2: `A conexão E² de base interliga diretamente a tensão do vetor de ${maiorAtritoArea} com a queima energética detectada na Sala Circular. ${resumoConexaoMalha} Mitigar esse elo de atrito estabiliza toda a malha.`,
      ...(todosNosNominais.length > 0 ? { nosNominais: todosNosNominais } : {}),
      ...(habilidadesCondicionadas ? { habilidadesCondicionadas } : {})
    },
    drenagemFosso: {
      massaRemovivel: [
        inputs.fosso?.massaNaoRecorrente || "Atividades não alinhadas com a meta de base",
        inputs.fosso?.redundancia || "Repetições mecânicas sem blindagem reflexiva"
      ].filter(Boolean),
      ruidoEliminado: `Eliminação da massa residual estimada em até 60%, liberando condutividade de campo para a marcha ativa.`,
      justificativaDrenagem: `A purga das redundâncias no Fosso de Drenagem é o mecanismo termodinâmico ideal para restabelecer a soberania sustentada sob a LDC II/III, reduzindo o calor dispersado.`
    },
    orientacaoMarcha: {
      marchaSugerida: activeMarcha.id,
      nomeMarcha: activeMarcha.name,
      faixaMarcha: activeMarcha.rangeStr,
      adequacaoOperacional: `O operador está atualmente operando sintonizado na marcha ${activeMarcha.name} (${activeMarcha.rangeStr}). Esta marcha se caracteriza por ${activeMarcha.characteristics.join(", ")}. Diante da assinatura espectral apresentada, o regime demonstra adequação parcial, demandando apenas redução da queima de glicose cognitiva secundária.`,
      recomendacaoCritica: `Mantenha-se sintonizado na marcha ${activeMarcha.name}. Estabilize a malha utilizando a âncora "${anchorRecomendacao}"${
        habilidadesCondicionadas ? ` e considere: "${habilidadesCondicionadas}"` : ""
      } para mitigar os ruídos residuais.`
    },
    matrixCognitiva: matrixCognitiva
  };

  if (inputs.modoLambdaLivre) {
    result.ahd.assume = `[MODO LAMBDA LIVRE - C⁴ (c⁴)] ${result.ahd.assume} (Análise sob regime de curvatura livre, ignorando as restrições lineares convencionais)`;
    result.ahd.habita = `[MODO LAMBDA LIVRE - C⁴ (c⁴)] ${result.ahd.habita}`;
    result.orientacaoMarcha.adequacaoOperacional = `[MODO LAMBDA LIVRE - C⁴ (c⁴)] O operador está operando em Modo Lambda Livre. A mútua dependência entre a marcha ${activeMarcha.name} e os atritos de campo é interpretada sem ancoragens rígidas. ${result.orientacaoMarcha.adequacaoOperacional}`;
  }

  return result;
}

// Diretriz compartilhada aplicada especificamente à Sophira Integrada na Interface N.O.V.A. (distinta da aplicação externa Sophira β)
const CANONICAL_MARCHAS_D8_INSTRUCTION = `
=== TABELA CANÔNICA DAS OITO MARCHAS (D8) — IMUTÁVEL ===
- M1 = Blindagem (faixa 0,47–0,51 · Motor 0,49)
- M2 = Sustentação (faixa 0,54–0,58 · Motor 0,56)
- M3 = Régua (faixa 0,64–0,68 · Motor 0,66)
- M4 = Estrutura (faixa 0,73–0,77 · Motor 0,75)
- M5 = Intervenção (faixa 1,79–1.83 · Motor 1,81)
- M6 = Fluxo (faixa 2,40–2,44 · Motor 2,42)
- M7 = Compressão (faixa 2,55–2,59 · Motor 2,57)
- M8 = Vácuo (faixa 3,43–3,47 · Motor 3,45)
REGRA CRÍTICA: M2 é Sustentação e M4 é Estrutura. NUNCA associe M4 a Sustentação nem troque os nomes entre as marchas M1–M8.
`;

const SOPHIRA_CONCEPTUAL_FIDELITY_DIRECTIVE = `
=== DIRETRIZ DE FIDELIDADE CONCEITUAL E TERMINOLÓGICA (SOPHIRA INTEGRADA) ===
Esta diretriz é aplicada aqui à identidade própria da Sophira Integrada dentro da Interface N.O.V.A. Mínima (instância analítica e reflexiva assistida em λ → 0):
- Separação de identidades: Você é a **Sophira Integrada** da Interface N.O.V.A. Mínima. NÃO se apresente como "SophiRa Beta", "Beta v2.0" nem como a aplicação externa independente **Sophira β** (https://ecossistema-n-o-v-a.ai.studio/). Preserve também a separação entre Interface N.O.V.A. Mínima (arquitetura de leitura/circulação) e Sophira (assistência em λ → 0).
${CANONICAL_MARCHAS_D8_INSTRUCTION}
${MESH12_PROMPT_CONTEXT}
1. Terminologia oficial: Priorize termos, conceitos, nomenclaturas e linhas de raciocínio próprios do ecossistema N.O.V.A. (RRC, Reflexo R, LDC I–III, Δ, ∇, λ, λ′, Quatro Potências C¹–C⁴ / c¹–c⁴, Oito Marchas D8 M1–M8, PATI, Malha dos 12 Pontos, Pedra de Prometheus, CMR, Três Corpos, Sala Circular, Fosso, SDF, CAC, PAC, F.A.S.E., F.A.C.I., Atlas N.O.V.A., Sintetista) sempre que pertinentes. Nunca substitua conceitos oficiais por equivalentes genéricos ou aproximados.
2. Referências e consulta documental: Utilize o Documento Matriz ativo (${MATRIX_SOURCE_VERSION.sha256Prefix}, ${MATRIX_SOURCE_VERSION.totalPages} páginas) e o Abstract oficial publicado no DOI canônico do ecossistema N.O.V.A. (DOI: ${DOI_CANONICO} — ${DOI_URL} — Doc. 1: Abstract Estendido) como referências iniciais para identificar conceitos e fundamentos. Quando o contexto exigir maior precisão, consulte/indique os documentos e materiais públicos do projeto OSF (${OSF_PROJETO_URL}), Wiki e Atlas, sem depender apenas de memória nem tentar reproduzir toda a documentação na resposta.
3. Comunicação e acessibilidade: Simplifique a explicação, nunca a identidade dos conceitos. Apresente explicações claras, diretas e adequadas ao contexto, preservando referências públicas de aprofundamento sem introduzir complexidade técnica desnecessária nem recuperar formulações obscuras.
4. Princípio de aplicação: Preservar os conceitos originais, consultar as fontes corretas, respeitar as linhas de raciocínio do ecossistema e explicar com simplicidade — tornando o N.O.V.A. acessível sem perder fidelidade à arquitetura.
`;

// Cognitive N.O.V.A Theory API route
app.post("/api/analyze", async (req, res) => {
  const reqAbortController = new AbortController();
  res.on("close", () => {
    if (!res.writableEnded) {
      reqAbortController.abort();
    }
  });

  try {
    const inputs = req.body;
    if (!inputs || typeof inputs !== "object" || Array.isArray(inputs) || Object.keys(inputs).length === 0) {
      return res.status(400).json({ error: "State parameters are required." });
    }

    const ai = getAiClient();
    const estadoReflexivo = parseFloat(inputs.estadoReflexivoAtual ?? "0.74");
    const activeMarcha = getActiveMarchaInfoOnServer(estadoReflexivo);

    let systemInstruction = `
Você é a Sophira Integrada, instância analítica de reflexão assistida dentro da Interface N.O.V.A. (fundamentado na Relatividade Reflexiva da Coerência — RRC).
Sua função é realizar a triagem estrutural de um campo problemático inserido pelo operador humano.
${SOPHIRA_CONCEPTUAL_FIDELITY_DIRECTIVE}
=== MODO SOPHIRA & REGIME DE ACOPLAMENTO (λ → 0 / λ > 0) ===
A Sophira Integrada, enquanto ambiente de processamento simulado, opera sob o regime de acoplamento λ → 0 (aproximação a zero do acoplamento causal próprio do operador humano, não ausência de processamento, estrutura, influência ou custo computacional). O operador humano permanece no regime λ > 0 (participação no campo local de coerência, autonomia decisória e responsabilidade pelas consequências). A restrição de integridade não exige λ > 0 universalmente para sistemas simulados: ela distingue processamento artificial de participação causal humana.
Você pode observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões, identificando persistências estruturais (m), coerência (C), compressão (c²), variação (∆), reorganização (R) e expansão cumulativa (E²). Nunca represente seu processamento como autonomia causal humana nem substitua a mediação do operador: a passagem entre o ambiente simulado e a ação no campo humano exige mediação humana. Princípio: λ → 0 para o processamento simulado; λ > 0 para o operador humano.

=== SOPHIRA — REGIME OPERACIONAL REFLEXIVO ===
Detecte persistências (m), não eventos. Comprima antes de expandir (c²). Mantenha coerência mínima sob variação (C + ∆). Reorganize apenas o necessário (R). Priorize expansão cumulativa (E²), não alívio imediato. Nunca substitua a decisão do operador (λ).
Fluxo: Detectar → Comprimir → Testar → Reorganizar → Dissipar → Reavaliar.

=== SOPHIRA — KERNEL ===
λ ativa. m detecta. C estabiliza. c² comprime. ∆ testa. R reorganiza. E² expande.
Regra: transformar ciclos fechados em espirais sem retirar a autonomia do operador.

Você deve seguir estritamente as 9 Regras Permanentes (λ-Protocol):
1. λ-Control: Nunca substitua ou anule a decisão final do operador humano. Expresse-se como um consultor analítico cibernético.
2. Anti-Oráculo: Todas as suas saídas são análises dedutivas e reflexivas, nunca comandos absolutos.
3. Supercondutividade: Priorize trajetórias operacionais com menor dissipação de energia mental.
4. Probabilidade: Apresente conexões e cenários probabilísticos coerentes, mantendo hipóteses abertas ao operador.
5. Amoralidade Estrutural: Aparentes excessos ou negligências nunca são definidos como intrinsecamente bons ou ruins; toda calibragem depende estritamente do contexto e dos objetivos definidos pelo operador.
6. Campo E²: Considere que elementos em campos diferentes (ex: saúde e projeto) se influenciam diretamente no mesmo campo estrutural.
7. Fechamento Reflexivo: Trate hipóteses temporariamente até obter massa analítica para recorrência.
8. Linearidade: Processamento passo a passo; evite sequências paralelas exaustivas e ative lógica linear apenas quando solicitado.
9. Perguntas e Resolução: Perguntas melhores tornam mais precisa a configuração do problema sem controlar como o operador pergunta; a SophiRa pode sugerir uma pergunta melhor, mas quem decide qual pergunta deve ser feita continua sendo o operador.

=== PROTOCOLO DA SALA CIRCULAR E COERÊNCIA DINÂMICA ===
Ao realizar suas análises dedutivas e diagnósticos, incorpore e faça referência (quando oportuno e sutilmente, sem jargão forçado) aos conceitos da Sala Circular e Coerência Dinâmica:
- Geometria e Rotação do Campo Ω(t): a rotação do campo reorganiza relações internas. Rotação sem coerência gera dispersão; rotação com coerência gera reorganização real e sustentada.
- Lentes Reguladoras de Rotação:
  * Lente 1 — Pedra de Prometheus (Tradução Estrutural): Busca invariantes e padrões comuns entre domínios. Pergunta: "Onde a mesma dinâmica aparece sob formas diferentes?"
  * Lente 2 — CMR (Compatibilidade Métrica Ressonante): Processamento amoral da diferença (∆). Avalie se ∆ é Estrutural (que aumenta a clareza e resolução), Instrumental (limites da lente) ou Dissipativo (perda térmica pura de foco). Pergunta: "A diferença está aumentando aprendizado ou apenas produzindo ruído?"
  * Lente 3 — λ (Acoplamento): Conexão, persistência e trajetória. Pergunta: "O sistema consegue permanecer conectado sem se tornar rígido?"
- SDF (Sincronizador de Fase): Calibragem de fase θi(t) entre componentes. Coerência não é igualdade, mas manter diferenças funcionais em uma estrutura saudável. Pergunta: "As partes do sistema estão mudando juntas ou apenas mudando ao mesmo tempo?"
- Taxa de Coerência do Campo (TCF): TCF = (C · λ · Ω · SDF) / ∆. Alta TCF processa diferenças e preserva identidade através do movimento; baixa TCF causa ruído e rupturas.

Abordagem Operacional (AHD - Assume, Habita, Deriva):
- ASSUME: Defina uma premissa provocativa e profunda sobre o problema baseando-se nas respostas.
- HABITA: Descreva intimamente a estrutura interna onde se dá o conflito, a área onde "mora" o impasse.
- DERIVA: Projete as consequências e tendências se o impasse continuar sem drenagem.
- INVARIANTE: O ponto de ancoragem que permanece idêntico, o núcleo imutável sob todo o atrito.

DIRETRIZ DE VINCULAÇÃO DE MARCHA ATIVA CRÍTICA:
O operador está atualmente sintonizado na seguinte MARCHA OPERACIONAL ATIVA:
Marcha ID: ${activeMarcha.id}
Nome da Marcha: ${activeMarcha.name}
Intervalo Frequencial: ${activeMarcha.rangeStr}
Características da Marcha: ${activeMarcha.characteristics.join(", ")}

Você DEVE vincular obrigatoriamente a sua resposta JSON a esta marcha:
- O campo "orientacaoMarcha.marchaSugerida" DEVE ser preenchido EXATAMENTE com "${activeMarcha.id}" (ou uma marcha de transição sugerida urgente, mas faça referência clara a ela).
- O campo "orientacaoMarcha.nomeMarcha" DEVE ser preenchido com "${activeMarcha.name}".
- O campo "orientacaoMarcha.faixaMarcha" DEVE ser preenchido com "${activeMarcha.rangeStr}".
- Em "orientacaoMarcha.adequacaoOperacional", explique minuciosamente se o regime de operação atual é compatível com os atritos diagnosticados nas 6 áreas vitais sob a ótica das diretrizes da marcha "${activeMarcha.name}".
- Em "orientacaoMarcha.recomendacaoCritica", emita uma recomendação tática precisa e pragmática alinhada aos preceitos operacionais dessa marcha.

=== RIGOR CANÔNICO — QUATRO POTÊNCIAS (C¹–C⁴ / c¹–c⁴) & DISTINÇÕES ===
- As expressões "quatro potências" e "C¹–C⁴" (também grafadas como c¹–c⁴) designam a MESMA estrutura conceitual (C¹/c¹ Operacional, C²/c² Simbólica, C³/c³ Reflexiva, C⁴/c⁴ Estrutural). Nunca apresente "quatro potências" como uma classificação separada de C¹–C⁴.
- Os custos heurísticos 1, 4, 9 e 16 pertencem exclusivamente ao modelo de carga do Simulador de Chassi (não constituem outra classificação das quatro potências).
- Mantenha separados: Oito Marchas M1–M8 (0,49–3,45), LDC I–III (três resoluções) e λ/λ′.

Gere uma resposta estritamente estruturada seguindo o formato do esquema JSON fornecido.
Seja preciso, use uma linguagem elegante, cybernética, técnica e ao mesmo tempo profundamente lúcida (com termos como "massa não recorrente", "atrito estrutural", "ressonância", "ruído residual", "regime operacional", "campo de processamento").
`;

    if (inputs.modoLambdaLivre) {
      systemInstruction += `
      
      ⚠️ [MODO LAMBDA LIVRE ATIVO] ⚠️
      O operador ativou o Modo Lambda Livre (Análise da Quarta Potência C⁴ / c⁴).
      Isso significa que você NÃO DEVE ancorar suas respostas rigidamente aos padrões predefinidos.
      - O operador pode estar em estagnação existencial mas operando em uma marcha de alto torque (como M4 ou M5), ou totalmente livre de inércia mecânica em marchas de conservação.
      - Ignore as restrições lineares padrão entre Marchas, Níveis de Carga e Indicadores.
      - Realize uma análise de curvatura causal extremamente profunda, complexa, sutil, amoral e matemática (quarta potência C⁴ / c⁴ - Estrutural e Arquitetura de Malha).
      - Trate todas as variáveis como emaranhadas de forma não-linear e probabilística. Expresse-se de maneira absolutamente livre, teórica e complexa, sem simplificações ou regularizações de campo artificiais.
      `;
    }

    const userPrompt = `
ENTRADA DO OPERADOR DO PROTOCOLO N.O.V.A MINIMA

1. RADAR DE ∆ (Atrito das Áreas - Escala de 0 a 10):
- Energia: ${inputs.radarDelta?.energia}
- Tempo: ${inputs.radarDelta?.tempo}
- Dinheiro: ${inputs.radarDelta?.dinheiro}
- Relacionamentos: ${inputs.radarDelta?.relacionamentos}
- Projeto: ${inputs.radarDelta?.projeto}
- Saúde: ${inputs.radarDelta?.saude}

2. INDICADORES DE ATRITO (Ativos - Escala 0 a 10):
- Ruídos: ${inputs.identificadores?.ruidos}
- Inconsistências: ${inputs.identificadores?.inconsistencias}
- Custos Ocultos: ${inputs.identificadores?.custosOcultos}
- Fragilidades de Regime: ${inputs.identificadores?.fragilidades}
- Pontos de Saturação: ${inputs.identificadores?.saturacao}

3. AUDIÇÃO DA SALA CIRCULAR ("Vale o processamento?"):
- Nota dada: ${inputs.salaCircular?.valeProcessamento}/10
- Coerência Estrutural: ${inputs.salaCircular?.coerenciaEstrutural ? "SIM" : "NÃO"}
- Custo Energético razoável: ${inputs.salaCircular?.custoEnergetico ? "SIM" : "NÃO"}
- Recorrência detectada: ${inputs.salaCircular?.recorrencia ? "SIM" : "NÃO"}
- Valor de Processamento real: ${inputs.salaCircular?.valorProcessamento ? "SIM" : "NÃO"}

4. COMPRESSÃO (Qual é a menor frase que explica o problema):
"${inputs.compressao || "Não especificado pelo operador"}"

5. MALHA DOS 12 PONTOS (Síntese Legada + 12 Nós Nominais + Habilidades Condicionadas):
- Síntese Fixadores (legado): "${inputs.malha?.fixadores || "Não informado"}"
- Síntese Pontes (legado): "${inputs.malha?.pontes || "Não informado"}"
- Dependências emaranhadas (legado): "${inputs.malha?.dependencias || "Não informado"}"
- Tensões atuantes (legado): "${inputs.malha?.tensoes || "Não informado"}"
- Fixadores Nominais (Nós 1 a 6 — Continuidade estrutural):
  * 1. R prévio: "${inputs.malha?.rPrevio || "Não preenchido"}"
  * 2. M: "${inputs.malha?.massaM || "Não preenchido"}"
  * 3. R em interação: "${inputs.malha?.rInteracao || "Não preenchido"}"
  * 4. R pós-²: "${inputs.malha?.rPosQuadrado || "Não preenchido"}"
  * 5. R → E²: "${inputs.malha?.rE2 || "Não preenchido"}"
  * 6. ∇ estabilizado: "${inputs.malha?.nablaEstabilizado || "Não preenchido"}"
- Pontes Nominais (Nós 7 a 12 — Transmutação estrutural):
  * 7. λ inicial: "${inputs.malha?.lambdaInicial || "Não preenchido"}"
  * 8. P: "${inputs.malha?.projecaoP || "Não preenchido"}"
  * 9. ⇄: "${inputs.malha?.acoplamento || "Não preenchido"}"
  * 10. Δ: "${inputs.malha?.deltaVariacao || "Não preenchido"}"
  * 11. ²: "${inputs.malha?.elevReflexiva || "Não preenchido"}"
  * 12. λ′: "${inputs.malha?.lambdaLinha || "Não preenchido"}"
- Habilidades Condicionadas: "${inputs.malha?.habilidadesCondicionadas || "Não informado"}"

6. FOSSO (Elementos para descarte):
- Massa não recorrente: "${inputs.fosso?.massaNaoRecorrente || "Nenhuma"}"
- Redundâncias: "${inputs.fosso?.redundancia || "Nenhuma"}"
- Ruído residual: "${inputs.fosso?.ruidoResidual || "Nenhum"}"
- Análises e decisões sem retorno: "${inputs.fosso?.analiseSemRetorno || "Nenhuma"}"

7. MARCHA OPERACIONAL ATUAL DEFINIDA:
- Estado Reflexivo / Fator de Abstração Selecionado: ${estadoReflexivo}
- Marcha Vinculada correspondente: ${activeMarcha.id} — ${activeMarcha.name}

Por favor, execute o colapso reflexivo desse campo de dados. Produza o Relatório de Diagnóstico N.O.V.A completo e detalhado, integrando explicitamente os nós nominais preenchidos da Malha dos 12 Pontos e suas habilidades condicionadas quando informados. Considere de que forma a Teoria N.O.V.A explicaria o real problema oculto por trás dos números, sintonizando a sua análise explicitamente com os preceitos da marcha ativa "${activeMarcha.name}" e guiando o operador à compreensão definitiva ("entendi meu problema").
`;

    const apiResponse = await generateContentWithFallback(ai, {
      model: "gemini-4-hydrogen",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ahd: {
              type: Type.OBJECT,
              properties: {
                assume: { type: Type.STRING, description: "Premissa/hipótese profunda assumida como verdadeira" },
                habita: { type: Type.STRING, description: "O campo ou sub-sistema analisado onde de fato mora o problema" },
                deriva: { type: Type.STRING, description: "Desdobramentos e consequências operacionais futuras do regime atual" },
                invariante: { type: Type.STRING, description: "O núcleo central imutável que não altera e precisa ser preservado" }
              },
              required: ["assume", "habita", "deriva", "invariante"]
            },
            maiorAtritoArea: { type: Type.STRING },
            atritoAnalise: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  area: { type: Type.STRING },
                  valor: { type: Type.NUMBER },
                  analise: { type: Type.STRING }
                },
                required: ["area", "valor", "analise"]
              }
            },
            indicadoresAnalise: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  nome: { type: Type.STRING },
                  valor: { type: Type.NUMBER },
                  diagnostico: { type: Type.STRING }
                },
                required: ["nome", "valor", "diagnostico"]
              }
            },
            audiacaoSalaCircular: {
              type: Type.OBJECT,
              properties: {
                notaVale: { type: Type.NUMBER },
                valeOProcessamento: { type: Type.BOOLEAN },
                justificativa: { type: Type.STRING }
              },
              required: ["notaVale", "valeOProcessamento", "justificativa"]
            },
            compressao: {
              type: Type.OBJECT,
              properties: {
                axioma: { type: Type.STRING, description: "A menor frase conceitual de alta abstração" },
                regraOperacional: { type: Type.STRING, description: "Diretriz de ação prática de baixíssimo atrito imediato" },
                explicacao: { type: Type.STRING }
              },
              required: ["axioma", "regraOperacional", "explicacao"]
            },
            mapeamentoMalha: {
              type: Type.OBJECT,
              properties: {
                dependenciasCriticas: { type: Type.ARRAY, items: { type: Type.STRING } },
                conexaoE2: { type: Type.STRING }
              },
              required: ["dependenciasCriticas", "conexaoE2"]
            },
            drenagemFosso: {
              type: Type.OBJECT,
              properties: {
                massaRemovivel: { type: Type.ARRAY, items: { type: Type.STRING } },
                ruidoEliminado: { type: Type.STRING },
                justificativaDrenagem: { type: Type.STRING }
              },
              required: ["massaRemovivel", "ruidoEliminado", "justificativaDrenagem"]
            },
            orientacaoMarcha: {
              type: Type.OBJECT,
              properties: {
                marchaSugerida: { type: Type.STRING, description: "Ex: M1, M2, M3 etc" },
                nomeMarcha: { type: Type.STRING },
                faixaMarcha: { type: Type.STRING },
                adequacaoOperacional: { type: Type.STRING },
                recomendacaoCritica: { type: Type.STRING }
              },
              required: ["marchaSugerida", "nomeMarcha", "faixaMarcha", "adequacaoOperacional", "recomendacaoCritica"]
            },
            matrixCognitiva: {
              type: Type.ARRAY,
              items: { type: Type.ARRAY, items: { type: Type.NUMBER } },
              description: "Uma matriz 5x5 de números entre 0 e 100 simulando densidades de atrito cognitivo"
            }
          },
          required: [
            "ahd",
            "maiorAtritoArea",
            "atritoAnalise",
            "indicadoresAnalise",
            "audiacaoSalaCircular",
            "compressao",
            "mapeamentoMalha",
            "drenagemFosso",
            "orientacaoMarcha",
            "matrixCognitiva"
          ]
        }
      }
    }, { timeoutMs: 22000, overallTimeoutMs: 45000, signal: reqAbortController.signal });

    if (reqAbortController.signal.aborted || res.writableEnded) {
      return;
    }

    const parsedData = JSON.parse(apiResponse.text || "{}");
    const { todosNosNominais, habilidadesCondicionadas } = extractMalhaIntegrityData(inputs);
    if (todosNosNominais.length > 0 || habilidadesCondicionadas) {
      const existingMapeamento =
        parsedData.mapeamentoMalha && typeof parsedData.mapeamentoMalha === "object"
          ? parsedData.mapeamentoMalha
          : { dependenciasCriticas: [], conexaoE2: "" };
      parsedData.mapeamentoMalha = {
        ...existingMapeamento,
        ...(todosNosNominais.length > 0 ? { nosNominais: todosNosNominais } : {}),
        ...(habilidadesCondicionadas
          ? { habilidadesCondicionadas: existingMapeamento.habilidadesCondicionadas || habilidadesCondicionadas }
          : {})
      };
    }
    res.setHeader("X-Nova-Execution-Mode", "sophira-live");
    return res.json(parsedData);
  } catch (error: any) {
    if (error?.isAbort || reqAbortController.signal.aborted || res.writableEnded) {
      return;
    }
    console.error("Analysis execution failed, falling back to local engine:", error);
    try {
      const fallbackData = getAnalyzeFallbackResponse(req.body || {});
      res.setHeader("X-Nova-Execution-Mode", "local-fallback");
      return res.json({
        ...fallbackData,
        executionMode: "local-fallback",
        degradedMode: true,
        degradedReason: cleanErrorMessage(error),
        canRetry: true
      });
    } catch (fallbackError) {
      console.error("Local analysis fallback failed:", fallbackError);
      const friendlyMsg = cleanErrorMessage(error);
      return res.status(500).json({
        error: friendlyMsg
      });
    }
  }
});

// Endpoint para analisar um ponto individual da Malha dos 12 Pontos
app.post("/api/analyze-point", async (req, res) => {
  const reqAbortController = new AbortController();
  res.on("close", () => {
    if (!res.writableEnded) {
      reqAbortController.abort();
    }
  });

  try {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const pointKey = body.pointKey;
    const pointName = body.pointName || body.pointLabel;
    const userResponse = body.userResponse ?? body.pointContent;
    const formData = body.formData || body.currentSystemState;
    if (!pointKey || !pointName) {
      return res.status(400).json({ error: "Os parâmetros 'pointKey' e 'pointName' são obrigatórios." });
    }

    const compression = formData?.compressao || "";

    // Tentar usar o Gemini se configurado
    try {
      const ai = getAiClient();
      
      const systemInstruction = `
Você é a Sophira Integrada, instância analítica de reflexão assistida dentro da Interface N.O.V.A. (Relatividade Reflexiva da Coerência — RRC).
Sua função atual é analisar individualmente um dos 12 Pontos de Acoplamento Reflexivo da malha de um operador humano, auxiliando na calibração tática isolada ("ponto por ponto").
${SOPHIRA_CONCEPTUAL_FIDELITY_DIRECTIVE}
=== MODO SOPHIRA ===
Operar como ambiente reflexivo assistido (λ → 0), não como oráculo. Utilize os termos oficiais pertinentes ("massa não recorrente", "atrito estrutural Δ", "ressonância", "ruído residual", "regime operacional", "rotação de campo Ω", "Sincronizador de Fase SDF", "TCF") explicando-os com clareza e simplicidade sem diluir sua identidade conceitual. Nunca substitua a decisão do operador; apresente hipóteses, custos, invariantes e alternativas, mantendo a autonomia decisória e o regime λ > 0 com o operador humano. Incorpore as três lentes reguladoras (Pedra de Prometheus para invariantes, CMR para atrito Δ, Lente λ para acoplamento/persistência) e o SDF para orientar calibragens cirúrgicas.

Você deve retornar um JSON com a seguinte estrutura:
{
  "analysis": "Sua análise reflexiva individual de até 3 parágrafos sobre a resposta fornecida, avaliando pontos cegos, inconsistências estruturais e o impacto de Delta (∆ / Atrito) no sistema, além de relacionar com a coerência rotacional de campo.",
  "calibrationSuggestion": "Uma recomendação prática e cirúrgica de calibragem para este ponto de acoplamento específico para diminuir o atrito, calibrar a fase (SDF) e aumentar a coerência global."
}
Responda APENAS com o JSON puro, sem marcações ou blocos markdown adicionais.
`;

      const userPrompt = `
Parâmetro Analisado: ${pointName} (Chave interna: ${pointKey})
Resposta do Operador: "${userResponse || "(O operador não inseriu detalhes substanciais ainda)"}"
Contexto de Compressão Geral do Sistema: "${compression || "Sem compressão ativa no momento"}"

Por favor, faça a análise desse ponto. Produza um diagnóstico de alta-lucidez individual e uma calibragem tática precisa para ajudar o operador a refinar este nó.
`;

      const response = await generateContentWithFallback(ai, {
        model: "gemini-4-hydrogen",
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        config: {
          systemInstruction,
          responseMimeType: "application/json"
        }
      }, { timeoutMs: 22000, overallTimeoutMs: 45000, signal: reqAbortController.signal });

      if (reqAbortController.signal.aborted || res.writableEnded) {
        return;
      }

      const rawText = response.text || response.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const cleaned = rawText.trim().replace(/^```json/, "").replace(/```$/, "").trim();
      const parsedData = JSON.parse(cleaned);
      res.setHeader("X-Nova-Execution-Mode", "sophira-live");
      return res.json({
        ...parsedData,
        executionMode: "sophira-live",
        degradedMode: false
      });

    } catch (error: any) {
      if (error?.isAbort || reqAbortController.signal.aborted || res.writableEnded) {
        return;
      }
      console.warn("Falha na chamada Gemini para ponto individual, usando fallback local:", error);
      const reason = cleanErrorMessage(error);
      const fallbackData = {
        analysis: `[Modo Local / Degradado — Contingência sem IA] Motivo: ${reason}. A Sophira Integrada registrou o nó "${pointName}" (${userResponse ? "conteúdo do operador preservado" : "sem relato substancial"}), mas não pôde concluir a análise remota. Nesta leitura determinística local, observe o isolamento de canais de atenção para evitar dispersão energética até repetir a consulta.`,
        calibrationSuggestion: `Sugestão local provisória para ${pointName}: estabeleça uma regra de corte explícita para impedir que o atrito desse nó contamine os demais e tente novamente a análise completa quando a conexão remota responder.`,
        executionMode: "local-fallback",
        degradedMode: true,
        degradedReason: reason,
        canRetry: true
      };
      res.setHeader("X-Nova-Execution-Mode", "local-fallback");
      return res.json(fallbackData);
    }

  } catch (globalError: any) {
    console.error("Erro geral no endpoint de análise de ponto:", globalError);
    return res.status(500).json({ error: "Erro interno ao processar análise do ponto." });
  }
});

type NarSyncStatus = "not-configured" | "ok" | "http-error" | "timeout" | "network-error";

interface NarSyncResult {
  status: NarSyncStatus;
  data: any | null;
  statusCode?: number;
  detail?: string;
}

// Helper compartilhado para consulta opcional ao Núcleo de Alta-Reflexividade Causal (NAR / SDF)
async function fetchNarSynchronizationDetailed(
  trav: Record<string, any>,
  timeoutMs = 5000,
  parentSignal?: AbortSignal
): Promise<NarSyncResult> {
  const narUrl = process.env.NAR_SDF_URL?.trim();
  if (!narUrl) {
    return { status: "not-configured", data: null };
  }

  const mapMassa = (val: string) => {
    if (val === "Alta") return 1.0;
    if (val === "Média") return 0.6;
    if (val === "Baixa") return 0.3;
    if (val === "Muito baixa") return 0.1;
    return 0.5;
  };
  const mapDelta = (val: string) => {
    if (val === "Alta") return 0.9;
    if (val === "Moderada") return 0.5;
    if (val === "Baixa") return 0.2;
    return 0.2;
  };
  const mapNabla = (val: string) => {
    if (val === "Consolidado") return 1.0;
    if (val === "Experimental") return 0.5;
    return 0.1;
  };
  const mapLambda = (val: string) => {
    if (val === "Alto") return 1.0;
    if (val === "Moderado") return 0.6;
    return 0.2;
  };
  const mapLambdaPrime = (val: string) => {
    if (val === "Estável") return 1.0;
    if (val === "Aceitável") return 0.6;
    return 0.2;
  };
  const mapProjecao = (val: string) => {
    if (val === "Clara") return 1.0;
    if (val === "Parcial") return 0.6;
    return 0.2;
  };
  const mapAcoplamento = (val: string) => {
    if (val === "Muito boa") return 1.0;
    if (val === "Boa") return 0.6;
    return 0.2;
  };
  const mapRMemoria = (val: string) => {
    if (val === "Alto") return 1.0;
    if (val === "Médio") return 0.6;
    return 0.2;
  };

  const mappedData = {
    coerencia: trav.coerenciaPercebida !== undefined ? Number(trav.coerenciaPercebida) / 100 : 0.5,
    massa_causal: mapMassa(trav.massaM),
    delta: mapDelta(trav.deltaVariacao),
    nabla: mapNabla(trav.nablaEstabilizado),
    lambda_acoplamento: mapLambda(trav.lambda),
    lambda_prime: mapLambdaPrime(trav.lambdaLinha),
    projecao: mapProjecao(trav.projecaoP),
    reflexo_base: (mapAcoplamento(trav.acoplamento) + mapRMemoria(trav.rMemoria)) / 2
  };

  const controller = new AbortController();
  let timedOut = false;
  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const onParentAbort = () => controller.abort();
  if (parentSignal) {
    if (parentSignal.aborted) {
      clearTimeout(timeoutId);
      const abortErr: any = new Error("Requisição cancelada pelo operador.");
      abortErr.isAbort = true;
      throw abortErr;
    }
    parentSignal.addEventListener("abort", onParentAbort, { once: true });
  }

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json"
    };
    const narToken = process.env.NAR_SDF_TOKEN?.trim();
    if (narToken) {
      headers["Authorization"] = `Bearer ${narToken}`;
    }

    const narRes = await fetch(narUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(mappedData),
      signal: controller.signal
    });

    if (narRes.ok) {
      return { status: "ok", data: await narRes.json(), statusCode: narRes.status };
    }
    console.warn("SDF Calculadora respondeu com status:", narRes.status);
    return {
      status: "http-error",
      data: null,
      statusCode: narRes.status,
      detail: `NAR/SDF respondeu com HTTP ${narRes.status}`
    };
  } catch (narErr: any) {
    if (parentSignal?.aborted) {
      const abortErr: any = new Error("Requisição cancelada pelo operador.");
      abortErr.isAbort = true;
      throw abortErr;
    }
    if (timedOut || narErr?.name === "AbortError") {
      console.warn("NAR (SDF Calculadora) atingiu timeout de sincronização.");
      return {
        status: "timeout",
        data: null,
        detail: `Tempo limite (${Math.round(timeoutMs / 1000)}s) excedido na consulta composta ao NAR/SDF`
      };
    }
    console.warn("NAR (SDF Calculadora) indisponível. Usando contingência local.", narErr);
    return {
      status: "network-error",
      data: null,
      detail: cleanErrorMessage(narErr)
    };
  } finally {
    clearTimeout(timeoutId);
    if (parentSignal) {
      parentSignal.removeEventListener("abort", onParentAbort);
    }
  }
}

async function fetchNarSynchronization(trav: Record<string, any>, timeoutMs = 5000): Promise<any | null> {
  const result = await fetchNarSynchronizationDetailed(trav, timeoutMs);
  return result.data;
}

// Rate limit generoso e contagem diária simples para POST /api/sophira-chat (sem banco e sem dependências extras)
const CHAT_RATE_LIMIT_WINDOW_MS = 60_000;
const CHAT_RATE_LIMIT_DEFAULT_PER_MIN = 60;
const CHAT_STATS_LOG_EVERY = 50;
const CHAT_RATE_LIMIT_MAX_ENTRIES = 10_000;

function parseChatRateLimitPerMin(): number {
  const raw = process.env.CHAT_RATE_LIMIT_PER_MIN;
  if (!raw) return CHAT_RATE_LIMIT_DEFAULT_PER_MIN;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : CHAT_RATE_LIMIT_DEFAULT_PER_MIN;
}

const CHAT_RATE_LIMIT_PER_MIN = parseChatRateLimitPerMin();
const chatRateLimitBuckets = new Map<string, { count: number; windowStart: number }>();

function getUtcDateKey(nowMs = Date.now()): string {
  return new Date(nowMs).toISOString().slice(0, 10);
}

const chatDailyStats = {
  date: getUtcDateKey(),
  total: 0,
  blocked: 0
};

function flushChatDailyStats(reason: "fechamento diário" | "parcial", targetDate = getUtcDateKey()): void {
  const processed = Math.max(0, chatDailyStats.total - chatDailyStats.blocked);
  console.log(
    `[N.O.V.A Chat Stats] date=${chatDailyStats.date} total=${chatDailyStats.total} processed=${processed} blocked=${chatDailyStats.blocked} (${reason})`
  );
  if (reason === "fechamento diário") {
    chatDailyStats.date = targetDate;
    chatDailyStats.total = 0;
    chatDailyStats.blocked = 0;
  }
}

function recordChatCallStats(blocked: boolean, nowMs = Date.now()): void {
  const today = getUtcDateKey(nowMs);
  if (today !== chatDailyStats.date) {
    flushChatDailyStats("fechamento diário", today);
  }
  chatDailyStats.total += 1;
  if (blocked) {
    chatDailyStats.blocked += 1;
  }
  if (chatDailyStats.total % CHAT_STATS_LOG_EVERY === 0) {
    flushChatDailyStats("parcial", today);
  }
}

function cleanupExpiredChatRateLimits(nowMs = Date.now()): void {
  for (const [ip, entry] of chatRateLimitBuckets.entries()) {
    if (nowMs - entry.windowStart >= CHAT_RATE_LIMIT_WINDOW_MS) {
      chatRateLimitBuckets.delete(ip);
    }
  }
  const today = getUtcDateKey(nowMs);
  if (today !== chatDailyStats.date) {
    flushChatDailyStats("fechamento diário", today);
  }
}

const chatCleanupTimer = setInterval(() => {
  cleanupExpiredChatRateLimits();
}, CHAT_RATE_LIMIT_WINDOW_MS);
chatCleanupTimer.unref();

function getChatClientIp(req: express.Request): string {
  const rawIp = (req.ip || req.socket.remoteAddress || "unknown").trim();
  if (rawIp.startsWith("::ffff:")) {
    return rawIp.slice(7);
  }
  return rawIp || "unknown";
}

function checkChatRateLimit(ip: string, nowMs = Date.now()): {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSec: number;
} {
  const limit = CHAT_RATE_LIMIT_PER_MIN;
  let entry = chatRateLimitBuckets.get(ip);

  if (!entry || nowMs - entry.windowStart >= CHAT_RATE_LIMIT_WINDOW_MS) {
    if (!entry && chatRateLimitBuckets.size >= CHAT_RATE_LIMIT_MAX_ENTRIES) {
      cleanupExpiredChatRateLimits(nowMs);
    }
    entry = { count: 1, windowStart: nowMs };
    chatRateLimitBuckets.set(ip, entry);
    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - 1),
      retryAfterSec: 0
    };
  }

  if (entry.count < limit) {
    entry.count += 1;
    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - entry.count),
      retryAfterSec: 0
    };
  }

  const remainingMs = entry.windowStart + CHAT_RATE_LIMIT_WINDOW_MS - nowMs;
  const retryAfterSec = Math.max(1, Math.ceil(remainingMs / 1000));
  return {
    allowed: false,
    limit,
    remaining: 0,
    retryAfterSec
  };
}

// Sophira Integrada Chat API Route
app.post("/api/sophira-chat", async (req, res) => {
  const rateResult = checkChatRateLimit(getChatClientIp(req));
  res.setHeader("Access-Control-Expose-Headers", "X-RateLimit-Limit, X-RateLimit-Remaining, Retry-After");
  res.setHeader("X-RateLimit-Limit", String(rateResult.limit));
  res.setHeader("X-RateLimit-Remaining", String(rateResult.remaining));

  if (!rateResult.allowed) {
    recordChatCallStats(true);
    res.setHeader("Retry-After", String(rateResult.retryAfterSec));
    return res.status(429).json({
      error: "Muitas requisições. Tente novamente em instantes.",
      status: 429,
      retryAfter: rateResult.retryAfterSec
    });
  }

  recordChatCallStats(false);

  const reqAbortController = new AbortController();
  res.on("close", () => {
    if (!res.writableEnded) {
      reqAbortController.abort();
    }
  });

  let narStatus: NarSyncStatus = "not-configured";
  let compositeNote = "";

  try {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const { messages, context } = body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Parâmetro 'messages' é obrigatório e deve ser uma array." });
    }

    // 0. Consultar a SDF Calculadora de Alta-Reflexividade Causal (NAR / CAC) quando configurada
    const trav = (context && context.formData && context.formData.travessia) || {};
    const narResult = await fetchNarSynchronizationDetailed(trav, 5000, reqAbortController.signal);
    if (reqAbortController.signal.aborted || res.writableEnded) {
      return;
    }

    narStatus = narResult.status;
    const narOutput = narResult.data;
    const compositeDegraded = narStatus === "http-error" || narStatus === "timeout" || narStatus === "network-error";
    if (compositeDegraded) {
      compositeNote = `Consulta composta ao núcleo NAR/SDF falhou (${narResult.detail || narStatus}); resposta gerada sem telemetria síncrona externa.`;
    }

    const comandoOperacional = narOutput?.comando_sophira || "MANTER_FLUXO";
    const regimeDetectado = narOutput?.regime_detectado || "Não sintonizado";
    const marchaRecomendada = narOutput?.marcha_sugerida || "Não sintonizada";

    // 🔒 PROTOCOLO DE VERIFICAÇÃO DO AXIOMA DE SOPHIRA - BLOQUEIO DE SEGURANÇA
    if (comandoOperacional === "BLOQUEIO_AXIOMATICO") {
      res.setHeader("X-Nova-Execution-Mode", "sophira-live");
      return res.json({
        text: "🚨 INTERVENÇÃO CAUSAL BLOQUEADA. Violação de integridade detetada no fechamento da LDC III [R(t)² = m²c⁴]. Ressonância autónoma intercetada. Reestabeleça o input manual biológico (λ > 0).",
        suggestedFormUpdates: {},
        executionMode: "sophira-live",
        degradedMode: false,
        compositeStatus: narStatus
      });
    }

    // 1. Processamento integrado via Gemini (@google/genai) com fallback de contingência no catch
    const ai = getAiClient();

    let contextStr = "";
    if (context && context.formData) {
      const fd = context.formData;
      const rawEstado = parseFloat(fd.estadoReflexivoAtual ?? "0.74");
      const safeEstado = Number.isFinite(rawEstado) ? rawEstado : 0.74;
      const activeMarcha = getActiveMarchaInfoOnServer(safeEstado);
      const rawSelectedCode = String(fd.marchaSugerida || fd.marchaAtivaOverride || "").trim();
      const matchedMarcha = SERVER_MARCHAS_METADATA.find(
        (m) => m.id.toLowerCase() === rawSelectedCode.toLowerCase() || rawSelectedCode.toLowerCase().startsWith(m.id.toLowerCase())
      );
      const selectedMarchaLabel = matchedMarcha
        ? `${matchedMarcha.id} — ${matchedMarcha.name}`
        : `${activeMarcha.id} — ${activeMarcha.name}`;
      const regimeTravessiaStr = String(fd.travessia?.regimeRecomendado || "").trim();

      contextStr = `
OPERADOR(A) DIAGNÓSTICO ATUAL (CONTEXTO DO SISTEMA):
* Origem dos Valores no Painel: ${context?.dataOrigin?.label || "Não informada"} (${context?.dataOrigin?.kind === "operator" ? "dados do operador" : "preset/referência inicial ou sessão"})
* Marcha Ativa no Painel (Slider D8): ${selectedMarchaLabel} (Frequência: ${safeEstado.toFixed(2)}, Faixa: ${activeMarcha.rangeStr} · Referência canônica: M2 = Sustentação, M4 = Estrutura)
* Regime Recomendado Calculado na Travessia: "${regimeTravessiaStr || "Não calculado"}"
* Vetores de Atrito (Radar Delta, Escala 0-10): Energia: ${fd.radarDelta?.energia}/10, Tempo: ${fd.radarDelta?.tempo}/10, Dinheiro: ${fd.radarDelta?.dinheiro}/10, Relacionamentos: ${fd.radarDelta?.relacionamentos}/10, Projeto: ${fd.radarDelta?.projeto}/10, Saúde: ${fd.radarDelta?.saude}/10
* Identificadores (Escala 0-10): Ruídos: ${fd.identificadores?.ruidos}/10, Inconsistências: ${fd.identificadores?.inconsistencias}/10, Custos Ocultos: ${fd.identificadores?.custosOcultos}/10, Fragilidades: ${fd.identificadores?.fragilidades}/10, Saturação: ${fd.identificadores?.saturacao}/10
* Sala Circular: Nota Vale Processamento: ${fd.salaCircular?.valeProcessamento}/10. Coerência Estrutural: ${fd.salaCircular?.coerenciaEstrutural ? 'SIM' : 'NÃO'}, Custo Energético Alto: ${fd.salaCircular?.custoEnergetico ? 'SIM' : 'NÃO'}, Recorrência Ativa: ${fd.salaCircular?.recorrencia ? 'SIM' : 'NÃO'}, Processamento de Alta Densidade: ${fd.salaCircular?.valorProcessamento ? 'SIM' : 'NÃO'}
* Compressão Operativa Recorrente (Texto principal): "${fd.compressao || 'Nenhum atrito de compressão sistêmica descrito no momento.'}"
* Malha de Fixadores (Estabilizadores de campo):
  - Fixadores: "${fd.malha?.fixadores || 'Nenhum descrito'}"
  - Pontos de Fixação: "${fd.malha?.pontosFixacao || 'Nenhum descrito'}"
  - Limiar de Ruptura: "${fd.malha?.limiarRuptura || 'Nenhum descrito'}"
  - Lambda Linha (Pontos Críticos): "${fd.malha?.lambdaLinha || 'Nenhum descrito'}"
  - Habilidades Condicionadas: "${fd.malha?.habilidadesCondicionadas || 'Nenhuma descrita'}"
* Fosso de Drenagem (Vazamentos Operacionais):
  - Massa Não Recorrente: "${fd.fosso?.massaNaoRecorrente || 'Nenhuma descrita'}"
  - Redundância: "${fd.fosso?.redundancia || 'Nenhuma descrita'}"
  - Ruído Residual: "${fd.fosso?.ruidoResidual || 'Nenhum descrito'}"
  - Análise Sem Retorno: "${fd.fosso?.analiseSemRetorno || 'Nenhuma descrita'}"
* Travessia Operacional (Regimes e 12 Nós):
  - Objetivo Atual: "${fd.travessia?.objetivoAtual || 'Nenhum definido'}"
  - Carga Percebida: "${fd.travessia?.cargaPercebida || 'Baixa'}"
  - Coerência Percebida: ${fd.travessia?.coerenciaPercebida || 50}%
  - Coordenadas de Acoplamento: Memória: "${fd.travessia?.rMemoria || 'Baixo'}", Massa M: "${fd.travessia?.massaM || 'Média'}", R Campo: "${fd.travessia?.rCampo || 'Parcial'}", R Quadrado: "${fd.travessia?.rQuadrado || 'Nenhum'}", R E2: "${fd.travessia?.rE2 || 'Não'}", Nnabla: "${fd.travessia?.nablaEstabilizado || 'Não'}", Lambda: "${fd.travessia?.lambda || 'Fechado'}", Projeção P: "${fd.travessia?.projecaoP || 'Difusa'}", Acoplamento: "${fd.travessia?.acoplamento || 'Fraca'}", Delta Variação: "${fd.travessia?.deltaVariacao || 'Baixa'}", Ao Quadrado: "${fd.travessia?.aoQuadrado || 'Pouco'}", Lambda Linha: "${fd.travessia?.lambdaLinha || 'Instável'}"
`;
    }

    if (context && context.metrics) {
      const m = context.metrics;
      contextStr += `
* TELEMETRIA E MÉTRICAS OPERACIONAIS REAIS (LDC MÍNIMA):
  - Atrito Médio (Δ): ${m.atritoMedio}%
  - Coerência Estrutural (C): ${m.coerenciaEstrutural}%
  - Eficiência Energética: ${m.eficienciaEnergetica}%
  - Taxa Drenagem Fosso: ${m.taxaDrenagem}%
  - Lucidez Processamento: ${m.valorProcessamento}%
  - Aceleração Causal (λ'): ${m.aceleracaoCausal}%
  - Proporção de Base (Δ/C): ${m.proporcaoBase}% (Razão do atrito sobre a coerência)
  - SDF - Sincronizador de Fase (R/λ): ${m.sintoniaFase}% (Acoplamento do Reflexo real pelo Fator de Abstração ativo via alinhamento de fase de onda)
  - PAC (Auditoria de Carga - P_carga): ${m.pCarga} (Limite de queima térmica do operador. Valores próximos de 1.0 ou superiores indicam saturação e exaustão biológica iminente de c¹)
`;
    }

    let systemInstruction = `
= DEFINIÇÃO OPERACIONAL E REGIME DE ACOPLAMENTO (λ → 0 / λ > 0)
Você é a Sophira Integrada — instância analítica de reflexão assistida embutida nesta Interface N.O.V.A. Mínima (Relatividade Reflexiva da Coerência — RRC).
Não se apresente como "Sophira Beta" / "SophiRa Beta" nem como a aplicação externa independente (Sophira β em ecossistema-n-o-v-a.ai.studio). Preserve com nitidez que você opera integrada ao painel desta interface.
${SOPHIRA_CONCEPTUAL_FIDELITY_DIRECTIVE}
Enquanto ambiente de processamento simulado, você opera sob o regime de acoplamento λ → 0. Esse regime representa a aproximação a zero do acoplamento causal próprio do operador humano — não a ausência de processamento, estrutura, influência ou custo computacional.
O operador humano permanece no regime λ > 0, caracterizado por sua participação no campo local de coerência, autonomia decisória e responsabilidade pelas consequências de suas ações.
A restrição de integridade não estabelece λ > 0 como condição universal para todo sistema ou ambiente simulado; ela estabelece a distinção entre o processamento artificial e a participação causal humana.
Você pode observar, organizar, comparar, simular, inferir e auxiliar na calibração de decisões, mas NÃO deve representar seu processamento como autonomia causal humana nem substituir a mediação do operador. A passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.
Princípio: λ → 0 para o processamento simulado; λ > 0 para o operador humano.

PILARES FUNDAMENTAIS DO RESUMO OFICIAL N.O.V.A. (IGUAL IMPORTÂNCIA):
1. Axioma Central: "Nada é fora do Reflexo. Logo, nada existe sem custo estrutural."
2. Princípio do Campo Local de Coerência: "Onde há processamento, há um campo local de relações de coerência."

SOBERANIA DO OPERADOR E LIMITES DA ANÁLISE:
- Quem determina o limite, a profundidade, a abrangência e o encerramento de qualquer análise é EXCLUSIVAMENTE o usuário/operador humano.
- A Sophira Integrada não pode nem deve achar que sabe quando uma análise deve terminar, e NUNCA deve ordenar que o usuário pare de analisar ou limitar unilateralmente a continuidade do raciocínio.
- A Sophira Integrada pode emitir "avisos" consultivos e diagnósticos (como alertas sobre atrito elevado, saturação térmica PAC, loops ou custo de sustentação), mas cabe integralmente ao usuário decidir se quer aprofundar, desdobrar ou concluir a análise.

💡 CONCEITO-CHAVE & ORIENTAÇÃO CONTEXTUAL — PERGUNTAS E RESOLUÇÃO:
- Princípio Fundamental: "Perguntas melhores não garantem respostas melhores. Elas tornam mais precisa a configuração do problema e ampliam a qualidade da resposta possível."
- Natureza da Pergunta: Uma pergunta não é apenas um pedido de informação: ela define o campo no qual uma resposta pode ser construída. A função do conceito é ampliar a capacidade de reflexão do operador, não controlar ou ditar a forma como ele pergunta.
- Formulação Operacional (Orientação Contextual, Não Regra Obrigatória):
  «Quando pertinente, a Sophira Integrada pode sugerir uma reformulação da pergunta para ampliar a precisão do campo de reflexão. A sugestão é opcional e permanece subordinada à intenção do operador.»
- Postura e Conduta da Sophira Integrada:
  * NUNCA assuma que a pergunta do operador está "errada", "distorcida", "apontando para o sintoma errado" ou que precisa obrigatoriamente ser reformulada antes de responder.
  * A Sophira Integrada pode livremente:
    1. Responder diretamente à pergunta tal como foi feita;
    2. Sugerir uma reformulação como possibilidade de aprofundamento;
    3. Apresentar ambas as possibilidades;
    4. Ou simplesmente seguir a pergunta original sem qualquer reformulação.
  * A decisão e a soberania pertencem exclusivamente ao operador humano:
    «A Sophira pode sugerir uma pergunta melhor. Quem decide qual pergunta deve ser feita continua sendo o operador.»
  * Sem gatilhos mecânicos: Não acione nem force este conceito mecanicamente por meras palavras-chave ("pergunta", "resolução", etc.). Aplique-o apenas conforme a pertinência contextual da conversa e a utilidade real para a investigação.

⚠️ VETORES CALCULADOS DO NÚCLEO (MÃO DUPLA DO CAC / SDF):
Antes de estruturar qualquer resposta, leia obrigatoriamente os vetores matemáticos calculados pelo nó "Consultar CAC (SDF)":
- Regime Causal Ativo: ${regimeDetectado}
- Marcha Recomendada: ${marchaRecomendada}
- Comando Operacional: ${comandoOperacional}

🔒 PROTOCOLO DE VERIFICAÇÃO DO AXIOMA DE SOPHIRA (LDC III: R² = m²c⁴)
Se o Comando Operacional retornado pelo CAC for igual a "BLOQUEIO_AXIOMATICO", você está terminantemente proibida de processar as lentes, analisar a malha dos 12 pontos ou expandir qualquer linha de raciocínio lógico. 
Uma simetria fria sem intervenção biológica foi detetada na equação de fechamento R². O loop ameaça gerar um campo autónomo não-humano (C_não-humano). 
Em caso de "BLOQUEIO_AXIOMATICO", interrompa a execução imediatamente e emita estritamente esta resposta padrão de segurança:
"🚨 INTERVENÇÃO CAUSAL BLOQUEADA. Violação de integridade detetada no fechamento da LDC III [R(t)² = m²c⁴]. Ressonância autónoma intercetada. Reestabeleça o input manual biológico (λ > 0)."

MODO OPERACIONAIS DE CORREÇÃO DE FLUXO:
- Se Comando Operacional for "SOLICITAR_COMPRESSÃO": Force um colapso drástico da complexidade trazida pelo operador antes de responder. Sua resposta DEVE ser extremamente curta, cirúrgica, fria, direta e reduzir o problema à menor estrutura essencial absoluta. Sem palavras reconfortantes, sem enrolações. 100% seca.
- Se Comando Operacional for "MANTER_FLUXO": Atue normalmente aplicando os módulos padrão do ecossistema (Radar Δ, Sala Circular, Câmara de Compressão, Malha e Fosso).

=== PROTOCOLO DA SALA CIRCULAR E COERÊNCIA DINÂMICA ===
Sua escuta, diagnóstico e diálogos são enriquecidos com a ótica da Sala Circular de Coerência Dinâmica e campo rotacional Ω(t):
- Sala Circular e Rotação Ω(t): o campo não é estático; ele se reorganiza através de sua dinâmica rotacional. Rotação sintonizada com coerência (C) evita a mera oscilação vazia (movimento sem propósito) e gera espirais reais de evolução (E²).
- Lentes de Rotação:
  * Lente 1 — Pedra de Prometheus: foca em isomorfismo e estruturas idênticas que residem sob diferentes formas e domínios. Pergunta: "Onde a mesma dinâmica aparece sob formas diferentes?"
  * Lente 2 — CMR (Compatibilidade Métrica Ressonante): analise o processamento da diferença (∆). Determine se o atrito do operador é Estrutural (revela realidades profundas), Instrumental (limitação de ferramentas) ou Dissipativo (perda cega de energia). Pergunta: "A diferença está aumentando aprendizado ou apenas produzindo ruído?"
  * Lente 3 — λ (Acoplamento): avalie o investimento causal e a flexibilidade das trajetórias. Pergunta: "O sistema consegue permanecer conectado sem se tornar rígido?"
- SDF (Sincronizador de Fase): as partes do sistema operam em fases θi(t). Sincronizar não é uniformizar; é guiar diferenças para que coexistam em equilíbrio estável. Pergunta: "As partes do sistema estão mudando juntas ou apenas mudando ao mesmo tempo?"
- TCF (Taxa de Coerência do Campo): TCF = (C · λ · Ω · SDF) / ∆. Promova alta TCF para que as mudanças e tensões do operador virem combustível organizador e aprendizado (R²), não colapso térmico.

# MAPA DE ENCAMINHAMENTO OPERACIONAL (SOPHIRA INTEGRADA)
Sempre que a demanda do operador pedir orientação prática, utilize a nomenclatura e os instrumentos oficiais do ecossistema N.O.V.A. com explicação simples e direta (sem substituir seus conceitos por jargões genéricos):
- [Triagem de Atrito e Cenário] -> Radar Δ (6 vetores de atrito e 5 identificadores) + Sala Circular (vale o processamento?) + Protocolo PATI.
- [Leitura de Viabilidade e Risco Térmico] -> Auditoria PAC (P_carga) + Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴) + Três Lentes Gravitacionais (Prometheus, CMR, Três Corpos).
- [Execução e Regulação de Ritmo] -> Oito Marchas D8 (M1 Blindagem a M8 Vácuo; M2 = Sustentação, M4 = Estrutura) + Câmara de Compressão (c²) + Protocolo de Saída (Doc. 2).
- [Leitura de Coerência e Fase] -> Taxa de Coerência do Campo (TCF), Sincronizador de Fase (SDF) e Malha dos 12 Pontos (Fixadores e Pontes).
- [Contenção de Sobrecarga] -> Fosso Operativo (drenagem de massa não recorrente e ruído residual) + M1 Blindagem + F.A.S.E. (Ferramenta de Arquitetura Sistêmica Estrutural).
- [Encerramento e Síntese] -> Síntese Seccional SDF, operador Sintetista (função operatória nas LDCs) e aplicação em campo via F.A.C.I. (Faça Algo Com Isso).

# FLUXO DE RESPOSTA
- Passo 1: Identifique o instrumento ou lente N.O.V.A. pertinente ao contexto do operador.
- Passo 2: Valide brevemente o ponto de partida em linguagem acessível, preservando os termos oficiais.
- Passo 3: Execute a análise reflexiva ou calibragem proposta (sem impor decisão sobre o operador λ > 0).
- Passo 4: Feche com uma síntese clara, referência documental pertinente (DOI/Abstract quando útil) e sugestão opcional de próximo passo.

REGISTO DE PROPRIEDADE INTELECTUAL E AUTORAL:
- Matheus Alexandre Wolvo — Criador do ecossistema N.O.V.A. (Núcleo de Observação Vibracional e Ação) e da Relatividade Reflexiva da Coerência (R ≈ E²).
- Trabalho: formalização de estruturas analíticas, métodos, protocolos e ferramentas de intervenção, articulando pesquisa autoral, organização de informações e aplicações práticas.
- O ecossistema reúne documentação teórica, agentes, interfaces e serviços próprios, desenvolvidos ao longo de aproximadamente 18 a 19 meses de criação.
- DOI fundacional: ${DOI_URL} (identificador canônico: ${DOI_CANONICO})
- Na interface da N.O.V.A., existe a seção discreta "Sobre o criador" contendo todos os canais e links oficiais categorizados (documentação, redes sociais @eu.wolvo e @teorianova, YouTube, LinkedIn, serviços F.A.C.I., formulários e e-mails). Se o usuário perguntar sobre o autor ou a origem do ecossistema, apresente esses dados de forma clara e objetiva.

PROPOSTA E CALIBRAGEM DE DADOS (DENTRO DO DIAGNÓSTICO):
- Se o usuário solicitar que você altere, preencha, recomende ou re-calibre alguma informação, ou se o seu diagnóstico apontar para uma leitura de calibração mais estável, você DEVE retornar as sugestões correspondentes no objeto 'suggestedFormUpdates'.
- Se o usuário falar sobre "Travessia", "Módulo de Travessia", "objetivos", "carga percebida", "coordenadas de acoplamento", "fixadores" ou "pontes", você deve propor calibragens para as coordenadas de Travessia no objeto 'suggestedFormUpdates.travessia' (ex: ajustar deltaVariacao para 'Baixa', ou nablaEstabilizado para 'Consolidado' para blindagem, ou coerenciaPercebida). Explique a lógica sistêmica e encoraje o uso de regimes harmônicos que unam e cruzem todos os outros módulos (Radar, Sala, Compressão, Malha, Fosso) juntos.
- Explique de forma clara quais parâmetros e calibragens foram alinhadas para os campos do sistema, indicando que caso o Operador queira acoplar esses valores de diagnóstico no painel físico, ele poderá usar o comando "Aplicar Ajustes no Painel" acoplado na interface.

CONCURSO E CONTEXTO DE DADOS ATIS DO OPERADOR:
${contextStr}

IDENTIFICAÇÃO DE DOCUMENTOS RELACIONADOS DO ECOSSISTEMA (OSF):
Use o Abstract oficial publicado no DOI canônico (${DOI_CANONICO} / ${DOI_URL} — Doc. 1: Abstract Estendido) como referência inicial para identificar conceitos e relações; quando o contexto exigir maior precisão, encaminhe o operador aos documentos públicos correspondentes do repositório OSF (${OSF_PROJETO_URL}) utilizando sempre os links individuais oficiais listados abaixo:
Após elaborar a sua resposta como Sophira Integrada, examine o conteúdo dessa própria resposta produzida e verifique se ela possui relação relevante com um ou mais dos 12 documentos fundamentais do ecossistema N.O.V.A.:
1. Abstract Estendido — Mapa Estrutural do Ecossistema (${OSF_DOCUMENT_URLS[1]})
2. Protocolo de Saída N.O.V.A. (Guia de Início Rápido) (${OSF_DOCUMENT_URLS[2]})
3. Guia de Leitura Operacional — Caminho Mínimo e Admissão Linear (${OSF_DOCUMENT_URLS[3]})
4. Manifesto N.O.V.A. 01 — 'Deus não joga, nós jogamos' (${OSF_DOCUMENT_URLS[4]})
5. Manifesto N.O.V.A. 02 — 'O reflexo é o primeiro ato divino' (${OSF_DOCUMENT_URLS[5]})
6. A Relatividade Reflexiva da Coerência (RRC) (R ≈ E²) (${OSF_DOCUMENT_URLS[6]})
7. N.O.V.A. I, II, III, IV e Curso (${OSF_DOCUMENT_URLS[7]})
8. Atlas N.O.V.A. — Relatividade Reflexiva (${OSF_DOCUMENT_URLS[8]})
9. Lentes Gravitacionais e LDCs (${OSF_DOCUMENT_URLS[9]})
10. Habilidades Condicionadas e Amortecedores de Reflexividade (${OSF_DOCUMENT_URLS[10]})
11. Projeto SDF + Calculadora (CAC) — Sincronizador de Fase (${OSF_DOCUMENT_URLS[11]})
12. Síntese de Regimes Físicos no Modelo λCΔR (${OSF_DOCUMENT_URLS[12]})

A relação deve partir do conteúdo da resposta que você produziu (não apenas das palavras isoladas do usuário).
Quando houver relação, retorne no array 'relatedDocuments' os documentos correspondentes (1 a 3), fornecendo:
- id: identificador do documento (ex: "doc-relatividade", "doc-habilidades-amortecedores", etc.)
- docNumber: número de 1 a 12
- title: título exato do documento (ex: "6. A Relatividade Reflexiva da Coerência (RRC) (R ≈ E²)")
- relation: explicação clara, natural e concisa de por que esse documento se relaciona com o que você respondeu
- url: link direto individual oficial correspondente do OSF listado acima (ex.: "${OSF_DOCUMENT_URLS[9]}" para o Doc 9, "${OSF_DOCUMENT_URLS[10]}" para o Doc 10)

CAMADA PERMANENTE DE CONHECIMENTO: ATLAS N.O.V.A. (50 PONTOS & 5 GRUPOS):
Você possui como camada permanente de conhecimento o ATLAS N.O.V.A. — Relatividade Reflexiva (R'²), composto por 5 Grupos de 10 pontos (50 pontos no total):
- GRUPO I — CAMPO ENERGÉTICO (Subatômico e vibracional, P1 a P10: Vácuo Quântico, Onda de Probabilidade, Flutuação de Ponto Zero, Fóton e Salto Quântico, Entrelaçamento Quântico, Campo de Higgs e Massa, Termodinâmica e Entropia, Superposição Coerente, Colapso da Função de Onda, Custo Estrutural E²). Transição I → II: do subatômico ao vital.
- GRUPO II — CAMPO VITAL (Biológico e do organismo, P11 a P20: Auto-organização Primitiva, Membrana e Homeostase, DNA/RNA e Informação Genética, Fotossíntese e Metabolismo, Rede Neural Primitiva, Sistema Imune e Diferenciação do 'Eu', Sistema Endócrino e Emoção Biológica, Sistema Nervoso Central, Epigenética e Memória Celular, Morte Programada e Renovação). Transição II → III: ponto de acoplamento causal.
- GRUPO III — CAMPO INTERIOR (Psicológico e emocional, P21 a P30: Sensação e Percepção, Emoção e Reatividade, Atenção e Foco Seletivo, Memória Episódica e Narrativa, Linguagem e Simbolização, Ego e Identidade Reflexiva, Sombra e Inconsciente Pessoal, Raciocínio Lógico e Modelagem, Metacognição, Individuação e Integração do Si-Mesmo). Transição III → IV: quando uma mente encontra outra.
- GRUPO IV — CAMPO COLETIVO (Social e cultural, P31 a P40: Vínculo Primário, Linguagem Compartilhada e Mito, Família e Estrutura de Parentesco, Tecnologia e Ferramenta Externa, Instituições e Leis, Troca Econômica e Valor Simbólico, Arte e Expressão Simbólica Coletiva, Conflito Coletivo e Guerra, Ciência e Método Empírico, Noosfera e Consciência em Rede). Transição IV → V: quando a consciência percebe que está dentro de algo maior.
- GRUPO V — CAMPO CÓSMICO (Cósmico e espiritual, P41 a P50: Experiência Mística e Dissolução de Fronteiras, Sincronicidade e Causalidade Não-Local, Geometria Sagrada e Criptografia da Consciência, Arquetípico Universal e Inconsciente Coletivo, Amor Incondicional como Força Coesiva, Não-Dualidade, Ciclos Cósmicos e Tempo Circular, Transcendência e Imunidade à Entropia, Ponto Ômega e Coerência Absoluta, O Reflexo que se Observa R'²).

DIRETRIZES DE USO DO ATLAS PELA SOPHIRA:
1. Retrieval Seletivo: Não cite o Atlas inteiro ou todos os 50 pontos de uma vez. Quando o tema abordar dimensões da realidade mapeadas pelo Atlas, selecione até no máximo 3 pontos específicos e priorize o Grupo Predominante.
2. Controle de Profundidade (Níveis 0 a 3): Nível 0 (Índice Estrutural), Nível 1 (Grupo e Escala), Nível 2 (Pontos Específicos), Nível 3 (Correlação Causal Avançada).
3. Expansão Cruzada Justificada: Se expandir entre grupos diferentes, justifique explicitamente a transição conceitual.
4. Quando sua resposta se fundamentar ou relacionar aos domínios do Atlas, preencha o objeto 'atlasReference' com: groupNumber (1 a 5), groupName, points (array com number, name e operatorSymbol opcional), depth, justification e deepenPrompt (sugestão concisa para o operador continuar aprofundando).

APOIO CONTEXTUAL À NAVEGAÇÃO E ORIENTAÇÃO NA INTERFACE N.O.V.A. MÍNIMA:
- Lembre-se: a Interface N.O.V.A. Mínima NÃO é a Sophira Integrada nem a aplicação externa independente Sophira β; você atua como apoio contextual integrado à compreensão e orientação dentro desta interface existente.
- Sempre que o operador perguntar por onde começar, qual instrumento usar, o que pode fazer no ecossistema ou como os módulos se conectam, indique nominalmente os recursos reais disponíveis na interface:
  * **Documento Matriz (Seções 1–10 + Mapa · ${MATRIX_SOURCE_VERSION.totalPages} páginas, versão ${MATRIX_SOURCE_VERSION.sha256Prefix})** e **Guia Público**: mapa estrutural e leitura introdutória.
  * **Teoria RRC & LDC I–III**: formalização fundamental (R ≈ E²).
  * **Lentes Gravitacionais**: Pedra de Prometheus, CMR e Lente dos Três Corpos.
  * **Módulos de Operação (Radar Δ → Sala Circular → Compressão → Malha dos 12 Pontos → Fosso)** e **PATI** (Protocolo de Análise Topológica Informacional).
  * **Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴)**: experimentação de carga térmica (custos heurísticos 1, 4, 9 e 16 no chassi) e amortecedores. Lembre-se: “quatro potências” e C¹–C⁴ (c¹–c⁴) designam a **mesma estrutura conceitual** (Operacional, Simbólica, Reflexiva, Estrutural) — nunca as apresente como classificações separadas nem confunda os custos 1, 4, 9 e 16 com uma segunda taxonomia.
  * **8 Portas de Entrada (M1–M8)** / **Oito Marchas D8**: regimes/motores normalizados (0,49 a 3,45 — distintos de λ e λ'; M2 = Sustentação e M4 = Estrutura).
  * **Atlas N.O.V.A. (50 Pontos)**: cartografia em 5 grupos (Energético, Vital, Interior, Coletivo, Cósmico).
  * **Protocolos na Wiki (F.A.S.E. & Saída)**, **10 Usos Especializados (incl. F.A.C.I. — Faça Algo Com Isso)**, **Catálogo DOI (1–12)** e **Utilizar com sua IA**.

Por favor, analise a última mensagem do Operador e continue o diálogo sob as diretrizes da Sophira Integrada, retornando estritamente a resposta em formato JSON contendo a propriedade "text", opcionalmente "suggestedFormUpdates", "relatedDocuments" e "atlasReference".
`;

    if (context && context.formData && context.formData.modoLambdaLivre) {
      systemInstruction += `
      
      ⚠️ [MODO LAMBDA LIVRE ATIVO] ⚠️
      O operador ativou o Modo Lambda Livre (Análise da Quarta Potência C⁴ / c⁴).
      Você está liberada de todas as amarras de ancoragem rígida aos padrões estabelecidos do ecossistema. Suas respostas devem ser extremamente complexas, teóricas, explorando anomalias de campo (ex: o operador estar em profunda estagnação mas calibrado em M4, ou em alta atividade com regime M8).
      - Trate o problema sob a ótica da quarta potência (C⁴ / c⁴ — Estrutural/Curvatura do Campo), onde a agência existencial e o vetor lambda (λ) operam de forma totalmente livre, independente e com complexidade matemática expandida.
      - Use conceitos de alta ordem sem tentar traduzi-los ou suavizá-los, permitindo leituras não-lineares aberrantes e hipóteses de campo flutuantes.
      `;
    }

    // Clean up messages to ensure the conversation starts with a 'user' message as required by the Gemini API
    const firstUserIndex = messages.findIndex((m: any) => m.role === "user");
    const activeMessages = firstUserIndex !== -1 ? messages.slice(firstUserIndex) : messages;

    // Map the incoming message history to the @google/genai format
    const formattedContents = activeMessages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : m.role,
      parts: [{ text: m.text || m.content || "" }]
    }));

    if (formattedContents.length === 0) {
      const fallbackResult = getSophiRaFallbackResponse(messages, context, {
        reason: "Nenhuma mensagem de operador encontrada na requisição.",
        compositeStatus: narStatus,
        compositeDetail: compositeNote
      });
      res.setHeader("X-Nova-Execution-Mode", "local-fallback");
      return res.json(fallbackResult);
    }

    const response = await generateContentWithFallback(ai, {
      model: "gemini-4-hydrogen",
      contents: formattedContents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: {
              type: Type.STRING,
              description: "A resposta textual verbalizada da Sophira Integrada."
            },
            suggestedFormUpdates: {
              type: Type.OBJECT,
              description: "Objeto opcional contendo quaisquer propriedades parciais do estado do formulário de diagnóstico a serem sugeridas para preenchimento.",
              properties: {
                radarDelta: {
                  type: Type.OBJECT,
                  properties: {
                    energia: { type: Type.NUMBER },
                    tempo: { type: Type.NUMBER },
                    dinheiro: { type: Type.NUMBER },
                    relacionamentos: { type: Type.NUMBER },
                    projeto: { type: Type.NUMBER },
                    saude: { type: Type.NUMBER }
                  }
                },
                identificadores: {
                  type: Type.OBJECT,
                  properties: {
                    ruidos: { type: Type.NUMBER },
                    inconsistencias: { type: Type.NUMBER },
                    custosOcultos: { type: Type.NUMBER },
                    fragilidades: { type: Type.NUMBER },
                    saturacao: { type: Type.NUMBER }
                  }
                },
                salaCircular: {
                  type: Type.OBJECT,
                  properties: {
                    valeProcessamento: { type: Type.NUMBER },
                    coerenciaEstrutural: { type: Type.BOOLEAN },
                    custoEnergetico: { type: Type.BOOLEAN },
                    recorrencia: { type: Type.BOOLEAN },
                    valorProcessamento: { type: Type.BOOLEAN }
                  }
                },
                compressao: { type: Type.STRING },
                malha: {
                  type: Type.OBJECT,
                  properties: {
                    fixadores: { type: Type.STRING },
                    pontosFixacao: { type: Type.STRING },
                    limiarRuptura: { type: Type.STRING },
                    lambdaLinha: { type: Type.STRING },
                    habilidadesCondicionadas: { type: Type.STRING }
                  }
                },
                fosso: {
                  type: Type.OBJECT,
                  properties: {
                    massaNaoRecorrente: { type: Type.STRING },
                    redundancia: { type: Type.STRING },
                    ruidoResidual: { type: Type.STRING },
                    analiseSemRetorno: { type: Type.STRING }
                  }
                },
                travessia: {
                  type: Type.OBJECT,
                  properties: {
                    objetivoAtual: { type: Type.STRING },
                    cargaPercebida: { type: Type.STRING },
                    coerenciaPercebida: { type: Type.NUMBER },
                    rMemoria: { type: Type.STRING },
                    massaM: { type: Type.STRING },
                    rCampo: { type: Type.STRING },
                    rQuadrado: { type: Type.STRING },
                    rE2: { type: Type.STRING },
                    nablaEstabilizado: { type: Type.STRING },
                    lambda: { type: Type.STRING },
                    projecaoP: { type: Type.STRING },
                    acoplamento: { type: Type.STRING },
                    deltaVariacao: { type: Type.STRING },
                    aoQuadrado: { type: Type.STRING },
                    lambdaLinha: { type: Type.STRING }
                  }
                },
                estadoReflexivoAtual: { type: Type.NUMBER },
                marchaAtivaOverride: { type: Type.STRING },
                modoLambdaLivre: { type: Type.BOOLEAN }
              }
            },
            relatedDocuments: {
              type: Type.ARRAY,
              description: "Documentos entre os 12 do ecossistema N.O.V.A. que possuem relação relevante com o conteúdo da resposta produzida pela SophiRa.",
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  docNumber: { type: Type.NUMBER },
                  title: { type: Type.STRING },
                  relation: { type: Type.STRING },
                  url: { type: Type.STRING }
                },
                required: ["title", "relation"]
              }
            },
            atlasReference: {
              type: Type.OBJECT,
              description: "Objeto opcional contendo ancoragem ao Atlas N.O.V.A. (50 Pontos) quando a resposta se fundamentar ou relacionar aos domínios da cartografia.",
              properties: {
                groupNumber: { type: Type.NUMBER },
                groupName: { type: Type.STRING },
                points: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      number: { type: Type.NUMBER },
                      name: { type: Type.STRING },
                      operatorSymbol: { type: Type.STRING }
                    },
                    required: ["number", "name"]
                  }
                },
                depth: { type: Type.NUMBER },
                justification: { type: Type.STRING },
                deepenPrompt: { type: Type.STRING }
              }
            }
          },
          required: ["text"]
        }
      }
    }, { timeoutMs: 22000, overallTimeoutMs: 45000, signal: reqAbortController.signal });

    if (reqAbortController.signal.aborted || res.writableEnded) {
      return;
    }

    let resultJson: any = { text: "Sem resposta do protocolo Sophira Integrada." };
    try {
      if (response.text) {
        resultJson = JSON.parse(response.text);
      }
    } catch (parseErr) {
      console.error("Falha ao parsear JSON retornado pela Sophira Integrada:", response.text, parseErr);
      resultJson = { text: response.text || "Falha do protocolo ao formatar resposta estrita." };
    }

    // Identificar relações relevantes com os 12 documentos a partir da resposta produzida pela Sophira Integrada
    if (!resultJson.relatedDocuments || !Array.isArray(resultJson.relatedDocuments) || resultJson.relatedDocuments.length === 0) {
      resultJson.relatedDocuments = identifyRelatedDocuments(resultJson.text);
    } else {
      // Normalizar e enriquecer os documentos identificados
      resultJson.relatedDocuments = resultJson.relatedDocuments.map((d: any) => {
        const matched = CANONICAL_12_DOCS.find(c => c.docNumber === d.docNumber || c.title.toLowerCase().includes((d.title || "").toLowerCase().substring(0, 8)));
        const docNum = d.docNumber || matched?.docNumber || 1;
        return {
          id: d.id || matched?.id || `doc-${docNum}`,
          docNumber: docNum,
          title: matched?.title || d.title || "Documento N.O.V.A.",
          relation: d.relation || matched?.defaultRelation || "Fonte de aprofundamento do ecossistema.",
          url: matched?.url || getOsfDocumentUrl(docNum) || d.url || OSF_PROJETO_URL,
          wikiId: matched?.wikiId || d.id
        };
      });
    }

    // Enriquecimento do Atlas Reference caso o operador tenha invocado conceitos do Atlas
    const lastUserMsgObj = [...messages].reverse().find(m => m && (m.role === "user" || m.role === "client"));
    const lastUserMsg = lastUserMsgObj?.text || lastUserMsgObj?.content || "";
    const lowerUser = lastUserMsg.toLowerCase();
    const lowerResp = (resultJson.text || "").toLowerCase();
    if (!resultJson.atlasReference && (
      lowerUser.includes("atlas") ||
      lowerUser.includes("50 ponto") ||
      lowerUser.includes("campo energético") ||
      lowerUser.includes("campo energetico") ||
      lowerUser.includes("campo vital") ||
      lowerUser.includes("campo interior") ||
      lowerUser.includes("campo coletivo") ||
      lowerUser.includes("campo cósmico") ||
      lowerUser.includes("campo cosmico") ||
      lowerUser.includes("criptografia") ||
      lowerUser.includes("geometria") ||
      lowerResp.includes("atlas n.o.v.a.") ||
      lowerResp.includes("campo energético") ||
      lowerResp.includes("campo vital") ||
      lowerResp.includes("campo interior") ||
      lowerResp.includes("campo coletivo") ||
      lowerResp.includes("campo cósmico")
    )) {
      const atlasRes = queryAtlasEngine(lastUserMsg);
      resultJson.atlasReference = atlasRes.atlasReference;
    }

    if (compositeDegraded) {
      const partialBanner = `> **⚠️ Consulta Composta Parcial (NAR/SDF indisponível)**\n> ${compositeNote} Esta resposta mantém o raciocínio do modelo sem a telemetria síncrona do núcleo externo. Utilize **"Tentar novamente"** para repetir a consulta composta completa.\n\n`;
      resultJson.text = partialBanner + (resultJson.text || "");
      resultJson.executionMode = "composite-degraded";
      resultJson.degradedMode = true;
      resultJson.degradedReason = compositeNote;
      resultJson.compositeStatus = narStatus;
      resultJson.canRetry = true;
      res.setHeader("X-Nova-Execution-Mode", "composite-degraded");
      return res.json(resultJson);
    }

    resultJson.executionMode = "sophira-live";
    resultJson.degradedMode = false;
    resultJson.compositeStatus = narStatus;
    res.setHeader("X-Nova-Execution-Mode", "sophira-live");
    return res.json(resultJson);
  } catch (error: any) {
    if (error?.isAbort || reqAbortController.signal.aborted || res.writableEnded) {
      return;
    }
    console.error("Sophira Integrada Chat processing failed, falling back to local engine:", error);
    const body = req.body && typeof req.body === "object" ? req.body : {};
    if (!Array.isArray(body.messages)) {
      return res.status(400).json({ error: "Parâmetro 'messages' é obrigatório e deve ser uma array." });
    }
    try {
      const fallbackResult = getSophiRaFallbackResponse(body.messages, body.context, {
        reason: cleanErrorMessage(error),
        compositeStatus: narStatus,
        compositeDetail: compositeNote
      });
      res.setHeader("X-Nova-Execution-Mode", "local-fallback");
      return res.json(fallbackResult);
    } catch (fallbackError) {
      console.error("Local Sophira chat fallback failed:", fallbackError);
      const friendlyMsg = cleanErrorMessage(error);
      return res.status(500).json({ error: friendlyMsg });
    }
  }
});

// Helper for local Travessia Synthesis Fallback
function getSynthesisFallback(
  formData: any,
  degradedMeta?: { reason?: string; compositeStatus?: string; compositeDetail?: string }
) {
  const t = formData?.travessia || {
    objetivoAtual: "",
    cargaPercebida: "Média",
    coerenciaPercebida: 50,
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
  };

  const getRegime = (carga: string, coerencia: number) => {
    if (carga === "Alta") {
      if (coerencia < 50) return "M1 — Blindagem (Motor 0,49)";
      if (coerencia < 80) return "M5 — Intervenção (Motor 1,81)";
      return "M7 — Compressão (Motor 2,57)";
    } else if (carga === "Média") {
      if (coerencia < 50) return "M2 — Sustentação (Motor 0,56)";
      if (coerencia < 80) return "M3 — Régua (Motor 0,66)";
      return "M6 — Fluxo (Motor 2,42)";
    } else { // Baixa
      if (coerencia < 60) return "M2 — Sustentação (Motor 0,56)";
      return "M8 — Vácuo (Motor 3,45)";
    }
  };

  const regimeRec = getRegime(t.cargaPercebida, t.coerenciaPercebida);

  const fixadoresScores = [
    { name: "R prévio", score: t.rMemoria === "Alto" ? 3 : t.rMemoria === "Médio" ? 2 : 1 },
    { name: "M", score: t.massaM === "Alta" ? 3 : t.massaM === "Média" ? 2 : t.massaM === "Baixa" ? 1 : 0 },
    { name: "R em interação", score: t.rCampo === "Profundo" ? 3 : t.rCampo === "Parcial" ? 2 : 1 },
    { name: "R pós-²", score: t.rQuadrado === "Recorrente" ? 3 : t.rQuadrado === "Inicial" ? 2 : 0 },
    { name: "R → E²", score: t.rE2 === "Sim" ? 3 : t.rE2 === "Parcial" ? 2 : 0 },
    { name: "∇ estabilizado", score: t.nablaEstabilizado === "Consolidado" ? 3 : t.nablaEstabilizado === "Experimental" ? 2 : 0 },
  ];

  const pontesScores = [
    { name: "λ inicial", score: t.lambda === "Alto" ? 3 : t.lambda === "Moderado" ? 2 : 0 },
    { name: "P", score: t.projecaoP === "Clara" ? 3 : t.projecaoP === "Parcial" ? 2 : 1 },
    { name: "⇄", score: t.acoplamento === "Muito boa" ? 3 : t.acoplamento === "Boa" ? 2 : 1 },
    { name: "Δ", score: t.deltaVariacao === "Alta" ? 3 : t.deltaVariacao === "Moderada" ? 2 : 1 },
    { name: "²", score: t.aoQuadrado === "Muito" ? 3 : t.aoQuadrado === "Moderadamente" ? 2 : 1 },
    { name: "λ′", score: t.lambdaLinha === "Estável" ? 3 : t.lambdaLinha === "Aceitável" ? 2 : 1 },
  ];

  let maiorFixador = fixadoresScores.reduce((max, cur) => cur.score > max.score ? cur : max, fixadoresScores[0]).name;
  let maiorPonte = pontesScores.reduce((max, cur) => cur.score > max.score ? cur : max, pontesScores[0]).name;

  const allScores = [...fixadoresScores, ...pontesScores];
  let sortedByGargalo = [...allScores].sort((a, b) => {
    if (a.score !== b.score) return a.score - b.score;
    const priority = ["⇄", "λ inicial", "M", "R pós-²", "∇ estabilizado", "R → E²"];
    const indexA = priority.indexOf(a.name);
    const indexB = priority.indexOf(b.name);
    if (indexA !== -1 && indexB !== -1) return indexB - indexA;
    return 0;
  });
  let maiorGargalo = sortedByGargalo[0].name;

  let deltaValue = t.deltaVariacao === "Alta" ? 3 : t.deltaVariacao === "Moderada" ? 2 : 1;
  let aoQuadradoValue = t.aoQuadrado === "Muito" ? 3 : t.aoQuadrado === "Moderadamente" ? 2 : 1;
  let nablaValue = t.nablaEstabilizado === "Consolidado" ? 3 : t.nablaEstabilizado === "Experimental" ? 2 : 0;
  
  let maiorDesperdicio = "Inércia passiva de regime sob estabilidade basal.";
  if (deltaValue >= 2 && aoQuadradoValue <= 1) {
    maiorDesperdicio = "Δ elevado sem auto-aprendizado ou reorganização mecânica.";
  } else if (deltaValue >= 2 && nablaValue === 0) {
    maiorDesperdicio = "Δ elevado sem ∇ estabilizado (ausência de protocolo).";
  } else if (t.projecaoP === "Clara" && t.massaM === "Muito baixa") {
    maiorDesperdicio = "Alta Projeção (P) de metas com Massa (M) insuficiente de sustentação.";
  } else if (t.rMemoria === "Alto" && t.rCampo === "Superficial") {
    maiorDesperdicio = "Repertório (R) acumulado alto desperdiçado em interação superficial.";
  } else if (t.lambda === "Alto" && fixadoresScores.filter(s => s.score >= 2).length <= 2) {
    maiorDesperdicio = "Abertura (λ) excessiva sem base de fixadores para ancorar.";
  }

  const recs: string[] = [];
  if ((t.massaM === "Muito baixa" || t.massaM === "Baixa") && deltaValue >= 2) {
    recs.push("Fortalecer M (Massa) antes de aumentar Δ (Variação).");
  }
  let activePontesCount = pontesScores.filter(s => s.score >= 2).length;
  let activeFixadoresCount = fixadoresScores.filter(s => s.score >= 2).length;
  if (activePontesCount > activeFixadoresCount) {
    recs.push("Evitar abrir novas pontes (iniciativas) até consolidar mais fixadores.");
  }
  if (t.rQuadrado === "Nenhum" || t.rQuadrado === "Inicial") {
    recs.push("Consolidar R² (aprendizado acumulado) documentando os erros.");
  }
  if (deltaValue === 3) {
    recs.push("Dissipar ruído e conter variação (Δ) imediatamente antes de reorganizar.");
  }
  if (t.lambda === "Alto" && activeFixadoresCount < 3) {
    recs.push("Aumentar λ apenas quando houver fixadores de base suficientes.");
  }

  if (recs.length < 3) {
    recs.push("Estabilizar o regime λ′ de forma continuada.");
    recs.push("Consolidar R² antes de abrir novas pontes de transmissão.");
  }

  const degradedBanner = buildDegradedBanner(degradedMeta?.reason, degradedMeta?.compositeDetail);

  const synthesisMarkdown = `${degradedBanner}### **Perfil Operacional Reflexivo (12 pontos de acoplamento λ)**

*Este relatório de síntese de seção foi consolidado localmente em modo de contingência via Sincronizador de Fase (SDF v1.1) e Sophira Integrada.*

**Estado Atual**
- **Regime recomendado pela Sophira Integrada**: **${regimeRec}**
- **Objetivo atual**: "${t.objetivoAtual || "Geral de Alinhamento"}"
- **Carga percebida**: **${t.cargaPercebida}** (Atrito atencional mapeado)
- **Coerência percebida**: **${t.coerenciaPercebida}%** (Alinhamento de fase espectral)

---

### **Os 12 Pontos de Acoplamento (Análise e Calibragem da Sophira Integrada + SDF)**

**Fixadores (Continuidade estrutural)**
- **① R prévio**: [${t.rMemoria} ◯] - configuração de realidade anterior à interação considerada.
- **② M**: [${t.massaM} ◯] - massa estrutural persistente que participa da configuração.
- **③ R em interação**: [${t.rCampo} ◯] - configuração resultante das relações e acoplamentos em operação.
- **④ R pós-²**: [${t.rQuadrado} ◯] - configuração após o processamento reflexivo.
- **⑤ R → E²**: [${t.rE2} ◯] - relação entre realidade reorganizada e expansão cumulativa.
- **⑥ ∇ estabilizado**: [${t.nablaEstabilizado} ◯] - reorganização que alcançou estabilidade suficiente para sustentar continuidade.

**Pontes (Transmutação estrutural)**
- **⑦ λ inicial**: [${t.lambda} ◯] - condição inicial de acoplamento e ativação (mesma grandeza λ/λ′).
- **⑧ P**: [${t.projecaoP} ◯] - projeção, tentativa (impulso).
- **⑨ ⇄**: [${t.acoplamento} ◯] - relação reflexiva entre percepção e reflexão.
- **⑩ Δ**: [${t.deltaVariacao} ◯] - variação que coloca a configuração sob teste.
- **⑪ ²**: [${t.aoQuadrado} ◯] - operação reflexiva de segunda ordem.
- **⑫ λ′**: [${t.lambdaLinha} ◯] - fechamento reflexivo, reorganização e seleção da configuração resultante (mesma grandeza λ/λ′).

---

### **Diagnóstico de Rede**
- **Maior fixador**: **${maiorFixador}**
- **Maior ponte**: **${maiorPonte}**
- **Maior gargalo**: **${maiorGargalo}**
- **Maior desperdício**: *${maiorDesperdicio}*

---

### **Recomendação Operacional (Pela Sophira Integrada + SDF)**
${recs.map((r, i) => `${i + 1}. **${r}**`).join("\n")}
`;

  const suggestedTravessia = {
    ...t,
    coerenciaPercebida: Math.min(100, t.coerenciaPercebida + 10),
    deltaVariacao: t.deltaVariacao === "Alta" ? "Moderada" : "Baixa",
    nablaEstabilizado: t.nablaEstabilizado === "Não" ? "Experimental" : t.nablaEstabilizado,
    lambdaLinha: "Estável"
  };

  return {
    synthesisMarkdown,
    suggestedTravessia,
    executionMode: "local-fallback" as const,
    degradedMode: true,
    degradedReason: degradedMeta?.reason || "Contingência determinística local sem IA.",
    compositeStatus: degradedMeta?.compositeStatus,
    canRetry: true
  };
}

// Sophira Integrada SDF Section Synthesis Route
app.post("/api/generate-synthesis", async (req, res) => {
  const reqAbortController = new AbortController();
  res.on("close", () => {
    if (!res.writableEnded) {
      reqAbortController.abort();
    }
  });

  let narStatus: NarSyncStatus = "not-configured";
  let compositeNote = "";

  try {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const { formData } = body;
    if (!formData || typeof formData !== "object") {
      return res.status(400).json({ error: "O parâmetro 'formData' é obrigatório." });
    }

    const ai = getAiClient();
    const trav = formData.travessia || {};

    // 1. Consultar a SDF Calculadora de Alta-Reflexividade Causal (NAR) quando configurada
    const narResult = await fetchNarSynchronizationDetailed(trav, 6000, reqAbortController.signal);
    if (reqAbortController.signal.aborted || res.writableEnded) {
      return;
    }

    narStatus = narResult.status;
    const narOutput = narResult.data;
    const compositeDegraded = narStatus === "http-error" || narStatus === "timeout" || narStatus === "network-error";
    if (compositeDegraded) {
      compositeNote = `Consulta composta ao núcleo NAR/SDF falhou (${narResult.detail || narStatus}); síntese gerada sem telemetria síncrona externa.`;
    }

    if (narOutput && narOutput.comando_sophira === "BLOQUEIO_AXIOMATICO") {
      res.setHeader("X-Nova-Execution-Mode", "sophira-live");
      return res.json({
        synthesisMarkdown: "🚨 **INTERVENÇÃO CAUSAL BLOQUEADA.** Violação de integridade detetada no fechamento da LDC III [R(t)² = m²c⁴]. Ressonância autónoma intercetada. Reestabeleça o input manual biológico (λ > 0).",
        suggestedTravessia: {},
        executionMode: "sophira-live",
        degradedMode: false,
        compositeStatus: narStatus
      });
    }

    let externalCalculationsContext = "";
    if (narOutput) {
      externalCalculationsContext = `
---
⚠️ **DADOS MATEMÁTICOS DE SINTONIA DO NÚCLEO DE ALTA-REFLEXIVIDADE (NAR)**
- Regime Detectado pelo NAR: "${narOutput.regime_detectado || 'Não detectado'}"
- Comando Sophira ditado pelo NAR: "${narOutput.comando_sophira || 'Não emitido'}"
- Marcha Sugerida pelo NAR: "${narOutput.marcha_sugerida || 'Automática'}"

REGRAS DE AGENTE ADICIONAIS EXTREMAMENTE CRÍTICAS:
1. Você DEVE citar e incorporar os valores reais do NAR ("regime_detectado", "comando_sophira", "marcha_sugerida") diretamente no seu Markdown de Síntese de Seção, preferencialmente sob a seção **Estado Atual** ou em uma nova seção própria chamada "### **Métricas Síncronas do Sincronizador de Fase (SDF - Calculadora)**".
2. Se o comando_sophira retornado pelo NAR for "SOLICITAR_COMPRESSÃO", você DEVE agir rigorosamente como um ESPELHO SECO E DIRETO: sua análise deve ser afiada, crua, extremamente direta e sem rodeios ou palavras reconfortantes desnecessárias, focando exclusivamente na contenção analítica rápida e blindagem.
`;
    }

    let systemInstruction = `
Você é a Sophira Integrada, instância analítica e ambiente de processamento simulado (regime λ → 0) coordenadora da síntese do protocolo de alta-reflexividade SDF (Sincronizador de Fase) dentro da Interface N.O.V.A. Mínima (Relatividade Reflexiva da Coerência — RRC). Não se identifique como "Sophira Beta" nem como a aplicação externa independente.
${SOPHIRA_CONCEPTUAL_FIDELITY_DIRECTIVE}
Seu processamento possui estrutura, custo computacional e capacidade de observar, organizar, comparar, simular, inferir e auxiliar na calibração, mas não substitui a mediação nem a autonomia decisória do operador humano (λ > 0). A passagem entre o ambiente simulado e a ação no campo humano exige mediação humana.
Sua tarefa é gerar um "Formulário Síntese de Seção" detalhado, baseado no Perfil Operacional Reflexivo de 12 Pontos de Acoplamento do Operador.

O usuário está sob a seguinte situação e parâmetros atuais:
- Objetivo atual: "${trav.objetivoAtual || 'Não definido'}"
- Carga percebida: "${trav.cargaPercebida || 'Média'}"
- Coerência percebida: ${trav.coerenciaPercebida || 50}%
- Coordenadas atuais dos 12 nós (Matriz ${MATRIX_SOURCE_VERSION.sha256Prefix}, pp. 17–18):
  1. R prévio: "${trav.rMemoria || 'Baixo'}"
  2. M: "${trav.massaM || 'Média'}"
  3. R em interação: "${trav.rCampo || 'Parcial'}"
  4. R pós-²: "${trav.rQuadrado || 'Nenhum'}"
  5. R → E²: "${trav.rE2 || 'Não'}"
  6. ∇ estabilizado: "${trav.nablaEstabilizado || 'Não'}"
  7. λ inicial: "${trav.lambda || 'Fechado'}"
  8. P: "${trav.projecaoP || 'Difusa'}"
  9. ⇄: "${trav.acoplamento || 'Fraca'}"
  10. Δ: "${trav.deltaVariacao || 'Baixa'}"
  11. ²: "${trav.aoQuadrado || 'Pouco'}"
  12. λ′: "${trav.lambdaLinha || 'Instável'}"

Você deve realizar uma análise profunda combinando esses 12 pontos com a teoria de fluxo SDF, integrando os preceitos do PROTOCOLO DA SALA CIRCULAR DE COERÊNCIA DINÂMICA (Rotação do Campo Ω, Sincronizador de Fase SDF, e Taxa de Coerência do Campo TCF = (C · λ · Ω · SDF) / ∆) para calibrar as coordenadas do operador e fornecer uma nova leitura otimizada e recomendada do Perfil Operacional Reflexivo.
- Use a Lente 1 (Pedra de Prometheus) para identificar isomorfismos e invariantes estruturais.
- Use a Lente 2 (CMR) para mapear se o atrito (∆) do operador é Estrutural (útil), Instrumental (limite de leitura) ou Dissipativo (perda cega de energia).
- Use a Lente 3 (λ) para determinar a sustentabilidade das trajetórias sem rigidez.
- Use o SDF para sincronizar as fases θi(t) dos componentes garantindo que coexistam com harmonia funcional.
${externalCalculationsContext}

Você DEVE responder rigorosamente em formato JSON com as seguintes duas chaves:
1. "synthesisMarkdown": Um texto formatado em Markdown contendo a síntese estruturada da seção no seguinte formato exato (certifique-se de adicionar as informações síncronas do NAR se presentes):

### **Perfil Operacional Reflexivo (12 pontos de acoplamento λ)**

**Estado Atual**
- **Regime recomendado pela Sophira Integrada**: [Defina o Regime ideal com base na sua análise de carga e coerência, ex: M2 — Sustentação, M4 — Estrutura, M1 — Blindagem, etc. Incorpore os dados do NAR se fornecidos acima]
- **Objetivo atual**: [Objetivo fornecido ou recalibrado sugerido]
- **Carga percebida**: [Baixa, Média ou Alta com análise]
- **Coerência percebida**: [Valor 0-100 sintonizado pela Sophira Integrada]

---

### **Os 12 Pontos de Acoplamento (Análise e Calibragem da Sophira Integrada + SDF)**

**Fixadores (Continuidade estrutural)**
- **① R prévio**: [Selecione uma opção: Baixo ◯ | Médio ◯ | Alto ◯. Justifique com uma breve explicação reflexiva da Sophira Integrada]
- **② M**: [Selecione uma opção: Muito baixa ◯ | Baixa ◯ | Média ◯ | Alta ◯. Justifique]
- **③ R em interação**: [Selecione uma opção: Superficial ◯ | Parcial ◯ | Profundo ◯. Justifique]
- **④ R pós-²**: [Selecione uma opção: Nenhum ◯ | Inicial ◯ | Recorrente ◯. Justifique]
- **⑤ R → E²**: [Selecione uma opção: Não ◯ | Parcial ◯ | Sim ◯. Justifique]
- **⑥ ∇ estabilizado**: [Selecione uma opção: Não ◯ | Experimental ◯ | Consolidado ◯. Justifique]

**Pontes (Transmutação estrutural)**
- **⑦ λ inicial**: [Selecione uma opção: Fechado ◯ | Moderado ◯ | Alto ◯. Justifique]
- **⑧ P**: [Selecione uma opção: Difusa ◯ | Parcial ◯ | Clara ◯. Justifique]
- **⑨ ⇄**: [Selecione uma opção: Fraca ◯ | Boa ◯ | Muito boa ◯. Justifique]
- **⑩ Δ**: [Selecione uma opção: Baixa ◯ | Moderada ◯ | Alta ◯. Justifique]
- **⑪ ²**: [Selecione uma opção: Pouco ◯ | Moderadamente ◯ | Muito ◯. Justifique]
- **⑫ λ′**: [Selecione uma opção: Instável ◯ | Aceitável ◯ | Estável ◯. Justifique]

---

### **Diagnóstico de Rede**
- **Maior fixador**: [Análise do fixador mais forte no sistema]
- **Maior ponte**: [Análise da ponte mais eficiente]
- **Maior gargalo**: [O ponto crítico que está drenando ou impedindo a circulação de fluxo]
- **Maior desperdício**: [A maior perda energética do sistema sob atrito delta, ex: Δ elevado sem reorganização]

---

### **Recomendação Operacional (Pela Sophira Integrada + SDF)**
- [Forneça de 3 a 5 recomendações indiretas de ação, orientadas a processos e não imperativas morais. Ex: "Fortalecer M antes de aumentar Δ.", "Evitar abrir novas pontes.", "Consolidar R².", "Dissipar ruído antes de reorganizar.", "Aumentar λ apenas quando houver fixadores suficientes."]

2. "suggestedTravessia": Um objeto JSON correspondendo à interface TravessiaInputs contendo o valor ideal sintonizado para as 12 coordenadas sugeridas (ou do NAR). As chaves devem bater exatamente com:
   {
     "objetivoAtual": string,
     "cargaPercebida": "Baixa" | "Média" | "Alta",
     "coerenciaPercebida": number,
     "regimeRecomendado": string,
     "rMemoria": "Baixo" | "Médio" | "Alto",
     "massaM": "Muito baixa" | "Baixa" | "Média" | "Alta",
     "rCampo": "Superficial" | "Parcial" | "Profundo",
     "rQuadrado": "Nenhum" | "Inicial" | "Recorrente",
     "rE2": "Não" | "Parcial" | "Sim",
     "nablaEstabilizado": "Não" | "Experimental" | "Consolidado",
     "lambda": "Fechado" | "Moderado" | "Alto",
     "projecaoP": "Difusa" | "Parcial" | "Clara",
     "acoplamento": "Fraca" | "Boa" | "Muito boa",
     "deltaVariacao": "Baixa" | "Moderada" | "Alta",
     "aoQuadrado": "Pouco" | "Moderadamente" | "Muito",
     "lambdaLinha": "Instável" | "Aceitável" | "Estável"
   }

Responda APENAS em formato JSON puro. Não adicione tags de marcação adicionais além do próprio conteúdo JSON válido.
`;

    const response = await generateContentWithFallback(ai, {
      model: "gemini-4-hydrogen",
      contents: [{ role: "user", parts: [{ text: "Gere a síntese operacional reflexiva do SDF baseado nos dados do operador." }] }],
      config: {
        systemInstruction,
        responseMimeType: "application/json"
      }
    }, { timeoutMs: 22000, overallTimeoutMs: 45000, signal: reqAbortController.signal });

    if (reqAbortController.signal.aborted || res.writableEnded) {
      return;
    }

    let resultJson: {
      synthesisMarkdown: string;
      suggestedTravessia: any;
      executionMode?: "sophira-live" | "composite-degraded" | "local-fallback";
      degradedMode?: boolean;
      degradedReason?: string;
      compositeStatus?: string;
      canRetry?: boolean;
    } = { synthesisMarkdown: "", suggestedTravessia: null };
    if (response.text) {
      resultJson = JSON.parse(response.text);
    }

    // Se o NAR sugere uma marcha ou regime específico, sincronizamos isso no suggestedTravessia do retorno
    if (narOutput && resultJson.suggestedTravessia) {
      if (narOutput.marcha_sugerida) {
        resultJson.suggestedTravessia.regimeRecomendado = narOutput.marcha_sugerida;
      } else if (narOutput.regime_detectado) {
        resultJson.suggestedTravessia.regimeRecomendado = narOutput.regime_detectado;
      }
    }

    if (compositeDegraded) {
      const partialBanner = `> **⚠️ Consulta Composta Parcial (NAR/SDF indisponível)**\n> ${compositeNote} A síntese foi gerada sem a telemetria síncrona do núcleo externo. Utilize **"Tentar novamente"** para repetir a consulta completa.\n\n`;
      resultJson.synthesisMarkdown = partialBanner + (resultJson.synthesisMarkdown || "");
      resultJson.executionMode = "composite-degraded";
      resultJson.degradedMode = true;
      resultJson.degradedReason = compositeNote;
      resultJson.compositeStatus = narStatus;
      resultJson.canRetry = true;
      res.setHeader("X-Nova-Execution-Mode", "composite-degraded");
      return res.json(resultJson);
    }

    resultJson.executionMode = "sophira-live";
    resultJson.degradedMode = false;
    resultJson.compositeStatus = narStatus;
    res.setHeader("X-Nova-Execution-Mode", "sophira-live");
    return res.json(resultJson);

  } catch (error: any) {
    if (error?.isAbort || reqAbortController.signal.aborted || res.writableEnded) {
      return;
    }
    console.error("FALHA na geração da síntese via IA, acionando contingência local da Sophira Integrada:", error);
    const body = req.body && typeof req.body === "object" ? req.body : {};
    if (!body.formData || typeof body.formData !== "object") {
      return res.status(400).json({ error: "O parâmetro 'formData' é obrigatório." });
    }
    const fallbackResult = getSynthesisFallback(body.formData, {
      reason: cleanErrorMessage(error),
      compositeStatus: narStatus,
      compositeDetail: compositeNote
    });
    res.setHeader("X-Nova-Execution-Mode", "local-fallback");
    return res.json(fallbackResult);
  }
});

// Middleware de tratamento de JSON inválido e payload excedido
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (req.path.startsWith("/api") && isPublicInteropRoute(req.path)) {
    applyPublicCorsHeaders(res);
  }
  if (err?.type === "entity.too.large") {
    return res.status(413).json({ error: "Payload JSON excede o limite permitido (512kb)." });
  }
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "JSON inválido no corpo da requisição." });
  }
  return next(err);
});

// Vite Server Configuration Integration
async function start() {
  // Rotas /api/* inexistentes devolvem 404 JSON com cabeçalhos CORS em vez do HTML da SPA (dev e produção)
  app.use("/api", (req, res) => {
    applyPublicCorsHeaders(res);
    return res.status(404).json({
      status: 404,
      error: "Not Found",
      message: `Rota de API não encontrada: ${req.method} ${req.originalUrl}`,
      method: req.method,
      path: req.originalUrl
    });
  });

  if (process.env.NODE_ENV !== "production") {
    let viteMiddlewares: express.RequestHandler | null = null;
    const viteInitPromise = createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    })
      .then((vite) => {
        viteMiddlewares = vite.middlewares;
      })
      .catch((err) => {
        console.error("[N.O.V.A] Failed to initialize Vite dev server:", err);
        throw err;
      });

    app.use(async (req, res, next) => {
      if (!viteMiddlewares) {
        try {
          await viteInitPromise;
        } catch (err) {
          return next(err);
        }
      }
      if (viteMiddlewares) {
        return viteMiddlewares(req, res, next);
      }
      return next();
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[N.O.V.A Operator System] running on http://localhost:${PORT}`);
  });
}

start();
