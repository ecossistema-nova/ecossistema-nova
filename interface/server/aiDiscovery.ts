import {
  CAMADA_1_TERMS,
  CAMADA_2_TERMS,
  CAMADA_3_TERMS,
  CAMADA_PROTOCOLS_TERMS,
  CATALOGO_TERMS,
  LENTES_TERMS,
  WikiPage
} from "../src/wikiData.ts";
import {
  CONTEXTOS_ESPECIALIZADOS
} from "../src/contextosEspecializados.ts";
import {
  TECHNICAL_DOC_12_SECTIONS,
  HUMAN_COMPANION_PROMPT,
  PROTOCOL_MAPPINGS
} from "../src/interopData.ts";
import {
  DOI_CANONICO,
  DOI_URL,
  OSF_PROJETO_URL,
  getOsfDocumentUrl,
  LICENCAS_RESUMO_TEXTO,
  LICENCAS_POR_DOCUMENTO,
  GITHUB_REPO_URL,
  GITHUB_SOURCE_LINE
} from "../src/config/doiConfig.ts";

export const NOVA_METADATA = {
  name: "Teoria N.O.V.A. — Relatividade Reflexiva da Coerência",
  shortName: "N.O.V.A. System",
  version: "2.5.0-reflex",
  doi: DOI_CANONICO,
  doiUrl: DOI_URL,
  osfRepository: OSF_PROJETO_URL,
  githubRepository: GITHUB_REPO_URL,
  author: "Matheus Alexandre Gomes Dutra da Silva (Matheus P. Wolvo)",
  year: 2025,
  coreAxiom: "Nada é fora do Reflexo. Logo, nada existe sem custo estrutural. | Base RRC: R ≈ E² (onde E² ≡ (mc²) · (mc²) ≡ m²c⁴; LDC I: R = C · mc² ± Δ = E²)",
  localCoherencePrinciple: "Princípio do Campo Local de Coerência: Onde há processamento, há um campo local de relações de coerência.",
  purpose:
    "Framework e ambiente computacional de leitura causal, mensuração de atrito operacional (Δ), conservação de coerência estrutural (C), calibração de marchas (D8), quatro potências (C¹–C⁴ / c¹–c⁴) no amortecimento termodinâmico de chassi e sincronização de fase (SDF)."
};

export const NOVA_CATALOG_DOCUMENTS = [
  {
    id: 1,
    title: "1. Abstract Estendido — Mapa Estrutural do Ecossistema N.O.V.A.",
    url: getOsfDocumentUrl(1),
    scope: "Macro-arquitetura unificada e singularidade portátil da coerência que funciona como mapa central do ecossistema, amarrando todos os outros documentos."
  },
  {
    id: 2,
    title: "2. Protocolo de Saída N.O.V.A. (Guia de Início Rápido)",
    url: getOsfDocumentUrl(2),
    scope: "Primeira interface prática entre operador e arquitetura. Procedimentos mínimos para iniciar e encerrar ciclos de forma coerente, priorizando a ação pragmática do operador."
  },
  {
    id: 3,
    title: "3. Guia de Leitura Operacional — Caminho Mínimo e Admissão Linear",
    url: getOsfDocumentUrl(3),
    scope: "Redução do atrito cognitivo inicial, apresentando um caminho mínimo, sequencial e linear de admissão para o operador."
  },
  {
    id: 4,
    title: "4. Manifesto N.O.V.A. 01 — 'Deus não joga, nós jogamos'",
    url: getOsfDocumentUrl(4),
    scope: "Filosofia e postura operacional diante da contingência de forma soberana."
  },
  {
    id: 5,
    title: "5. Manifesto N.O.V.A. 02 — 'O reflexo é o primeiro ato divino, refletir é o segundo'",
    url: getOsfDocumentUrl(5),
    scope: "Ontologia e metafísica profunda justificando a base conceitual da estrutura técnica."
  },
  {
    id: 6,
    title: "6. A Relatividade Reflexiva da Coerência (RRC) (R ≈ E²)",
    url: getOsfDocumentUrl(6),
    scope: "Núcleo matemático e físico fundacional (operadores R, C, Δ, λ, λ') e formalização das Leis da Dinâmica Causal (LDC I, II, III)."
  },
  {
    id: 7,
    title: "7. N.O.V.A. I, II, III, IV e Curso",
    url: getOsfDocumentUrl(7),
    scope: "Kernel bruto de documentação e fundamentação teórica extensiva."
  },
  {
    id: 8,
    title: "8. Atlas N.O.V.A. — Relatividade Reflexiva (R'^2)",
    url: getOsfDocumentUrl(8),
    scope: "Expansão operacional e de engenharia. Projeta escalas, regimes dinâmicos e calibração de lentes de campo."
  },
  {
    id: 9,
    title: "9. Lentes Gravitacionais e LDCs",
    url: getOsfDocumentUrl(9),
    scope: "Instrumentação prática para observação de sistemas complexos, aplicação das lentes (Prometheus, CMR, Três Corpos) e mensuração do atrito real (Δ)."
  },
  {
    id: 10,
    title: "10. Habilidades Condicionadas e Amortecedores de Reflexividade",
    url: getOsfDocumentUrl(10),
    scope: "Biossegurança cognitiva e ergonomia de sistemas. Mapeia processos de proteção biológica (c¹) e estabilização."
  },
  {
    id: 11,
    title: "11. Projeto SDF + Calculadora (CAC) — Sincronizador de Fase v1.2",
    url: getOsfDocumentUrl(11),
    scope: "Materialização computacional, scripts matemáticos de acoplamento de fase e topologia toroidal."
  },
  {
    id: 12,
    title: "12. Síntese de Regimes Físicos no Modelo λCΔR",
    url: getOsfDocumentUrl(12),
    scope: "Compactação de dados condensada em framework visual de rápida comunicação."
  }
];

export const MARCHAS_D8_REFERENCE = [
  { id: "M1", name: "Blindagem", min: 0.47, max: 0.51, characteristics: ["Preservação estrutural", "Expansão mínima", "Processamento econômico", "Foco em estabilidade"] },
  { id: "M2", name: "Sustentação", min: 0.54, max: 0.58, characteristics: ["Equilíbrio operacional", "Observação ativa", "Compressão moderada", "Abertura controlada"] },
  { id: "M3", name: "Régua", min: 0.64, max: 0.68, characteristics: ["Precisão técnica", "Lógica rigorosa", "Baixa abstração", "Resolução cirúrgica"] },
  { id: "M4", name: "Estrutura", min: 0.73, max: 0.77, characteristics: ["Coordenação de sistemas", "Organização de campo", "Definição de prioridades", "Imposição estrutural moderada"] },
  { id: "M5", name: "Intervenção", min: 1.79, max: 1.83, characteristics: ["Atuação de alta densidade", "Deslocamento de regime", "Foco em execução", "Alta transferência de coerência"] },
  { id: "M6", name: "Fluxo", min: 2.40, max: 2.44, characteristics: ["Expansão controlada", "Escrita fluída", "Síntese acelerada", "Geração de novas estruturas"] },
  { id: "M7", name: "Compressão", min: 2.55, max: 2.59, characteristics: ["Colapso de complexidades", "Síntese profunda", "Convergência rápida", "Fechamento estrutural avançado"] },
  { id: "M8", name: "Vácuo", min: 3.43, max: 3.47, characteristics: ["Máxima integração sistêmica", "Visão estrutural ampla", "Mínimo atrito interno", "Campo E² totalmente aberto"] }
];

export function calculateTelemetryMetrics(input: {
  radarDelta?: {
    energia?: number;
    tempo?: number;
    dinheiro?: number;
    relacionamentos?: number;
    projeto?: number;
    saude?: number;
  };
  identificadores?: {
    ruidos?: number;
    inconsistencias?: number;
    custosOcultos?: number;
    fragilidades?: number;
    saturacao?: number;
  };
  salaCircular?: {
    valeProcessamento?: number;
    coerenciaEstrutural?: boolean;
    custoEnergetico?: boolean;
    recorrencia?: boolean;
    valorProcessamento?: boolean;
  };
  fosso?: {
    massaNaoRecorrente?: string;
    redundancia?: string;
    ruidoResidual?: string;
    analiseSemRetorno?: string;
  };
  estadoReflexivoAtual?: number;
}) {
  const radar = {
    energia: input.radarDelta?.energia ?? 5,
    tempo: input.radarDelta?.tempo ?? 5,
    dinheiro: input.radarDelta?.dinheiro ?? 5,
    relacionamentos: input.radarDelta?.relacionamentos ?? 5,
    projeto: input.radarDelta?.projeto ?? 5,
    saude: input.radarDelta?.saude ?? 5
  };

  const idents = {
    ruidos: input.identificadores?.ruidos ?? 4,
    inconsistencias: input.identificadores?.inconsistencias ?? 3,
    custosOcultos: input.identificadores?.custosOcultos ?? 4,
    fragilidades: input.identificadores?.fragilidades ?? 4,
    saturacao: input.identificadores?.saturacao ?? 4
  };

  const sala = {
    valeProcessamento: input.salaCircular?.valeProcessamento ?? 7,
    coerenciaEstrutural: input.salaCircular?.coerenciaEstrutural ?? true,
    custoEnergetico: input.salaCircular?.custoEnergetico ?? false,
    recorrencia: input.salaCircular?.recorrencia ?? true,
    valorProcessamento: input.salaCircular?.valorProcessamento ?? true
  };

  const fosso = {
    massaNaoRecorrente: input.fosso?.massaNaoRecorrente ?? "",
    redundancia: input.fosso?.redundancia ?? "",
    ruidoResidual: input.fosso?.ruidoResidual ?? "",
    analiseSemRetorno: input.fosso?.analiseSemRetorno ?? ""
  };

  const estadoReflexivoAtual = input.estadoReflexivoAtual ?? 1.5;

  const atritoMedioRaw = (radar.energia + radar.tempo + radar.dinheiro + radar.relacionamentos + radar.projeto + radar.saude) / 6;
  const atritoMedio = Math.round(atritoMedioRaw * 10);

  const checkCount = [
    sala.coerenciaEstrutural,
    sala.custoEnergetico,
    sala.recorrencia,
    sala.valorProcessamento
  ].filter(Boolean).length;

  const coerenciaEstrutural = Math.round(
    ((checkCount / 4) * 0.6 + (1 - (idents.inconsistencias + idents.ruidos) / 20) * 0.4) * 100
  );

  const custoMin = (radar.energia + idents.custosOcultos) / 20;
  const eficienciaEnergetica = Math.round((1 - custoMin) * 100);

  const fossoWords =
    fosso.massaNaoRecorrente.length +
    fosso.redundancia.length +
    fosso.ruidoResidual.length +
    fosso.analiseSemRetorno.length;
  const taxaDrenagem = Math.min(100, Math.round(Math.min(1, fossoWords / 150) * 80 + 20));

  const valorProcessamento = Math.round((sala.valeProcessamento / 10) * 100);

  const cDecimal = coerenciaEstrutural / 100;
  const absDecimal = estadoReflexivoAtual;
  const eDecimal = eficienciaEnergetica / 100;
  const aceleracaoCausal = Math.min(
    100,
    Math.max(0, Math.round(cDecimal * (0.3 + 0.7 * absDecimal) * (0.5 + 0.5 * eDecimal) * 100))
  );

  const proporcaoBase = coerenciaEstrutural > 0 ? Math.round((atritoMedio / coerenciaEstrutural) * 100) : 0;

  const lambda = Math.max(0.1, absDecimal);
  const sintoniaFase = Math.min(100, Math.round((atritoMedioRaw / lambda) * 10));

  // PAC (P_carga - Auditoria de Carga de queima do operador)
  // P_carga = R² / (c¹ · (Δ · λ))
  const c1 = Math.max(0.1, radar.saude / 10);
  const deltaVal = Math.max(0.1, atritoMedioRaw / 10);
  const rSquared = Math.pow(atritoMedioRaw / 10, 2);
  const divisor = c1 * (deltaVal * lambda);
  const pCargaFloat = divisor > 0 ? rSquared / divisor : 0;
  const pCarga = parseFloat(pCargaFloat.toFixed(3));

  // Marcha determination
  const marchaInfo = getMarchaD8Info(estadoReflexivoAtual);

  return {
    atritoMedio,
    atritoMedioRaw: parseFloat(atritoMedioRaw.toFixed(2)),
    coerenciaEstrutural,
    eficienciaEnergetica,
    taxaDrenagem,
    valorProcessamento,
    aceleracaoCausal,
    proporcaoBase,
    sintoniaFase,
    pCarga,
    marchaAtiva: marchaInfo,
    diagnosticoRapido: {
      statusAtrito: atritoMedio > 75 ? "Crítico (Densidade Alta)" : atritoMedio > 50 ? "Médio (Sobrecarga Parcial)" : "Estável (Densidade Mínima)",
      statusCargaTermica: pCarga >= 0.9 ? "Alerta de Fadiga Landauer (c¹ em risco)" : pCarga >= 0.6 ? "Carga Moderada" : "Carga Otimizada",
      recomendacaoCurtoPrazo: atritoMedio > 70 ? "Ativar M1 Blindagem e drenar massas não recorrentes do Fosso." : "Manter cruzeiro e sintonizar acoplamento de fase no SDF."
    }
  };
}

export function getMarchaD8Info(value: number) {
  for (const m of MARCHAS_D8_REFERENCE) {
    if (value >= m.min && value <= m.max) {
      return { ...m, isExact: true };
    }
  }

  // Nearest
  let closest = MARCHAS_D8_REFERENCE[0];
  let minDiff = 999;
  for (const m of MARCHAS_D8_REFERENCE) {
    const mid = (m.min + m.max) / 2;
    const diff = Math.abs(value - mid);
    if (diff < minDiff) {
      minDiff = diff;
      closest = m;
    }
  }
  return { ...closest, isExact: false };
}

export function calculateChassisThermalRisk(input: {
  massaBase?: "baixa" | "media" | "alta";
  habilidade?: "c1" | "c2" | "c3" | "c4";
  espontaneidade?: number; // 0 to 10
  lambdaCoerencia?: number; // 0 to 10
  lambdaAncoragem?: number; // 0 to 10
  erro?: number; // 0 to 10
  amortecedores?: string[]; // array of strings
  urgenciaMoral?: boolean;
  responsabilidadeDifusa?: boolean;
  eventosLimitrofes?: boolean;
}) {
  const simMassaBase = input.massaBase || "media";
  const simHabilidade = input.habilidade || "c2";
  const simEspontaneidade = input.espontaneidade ?? 5.0;
  const simLambdaCoerencia = input.lambdaCoerencia ?? 7.0;
  const simLambdaAncoragem = input.lambdaAncoragem ?? 6.0;
  const simErro = input.erro ?? 4.0;
  const simAmortecedores = input.amortecedores || ["descanso", "regras_claras", "limites_claros"];
  const simUrgenciaMoral = input.urgenciaMoral ?? false;
  const simResponsabilidadeDifusa = input.responsabilidadeDifusa ?? false;
  const simEventosLimitrofes = input.eventosLimitrofes ?? false;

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
  const isSingleUrgenciaWarning = simUrgenciaMoral && !simResponsabilidadeDifusa;
  const isSingleRespWarning = !simUrgenciaMoral && simResponsabilidadeDifusa;
  const hasSingleEpistemicWarning = isSingleUrgenciaWarning || isSingleRespWarning;

  let veredicto = "SOBERANIA FLUIDA";
  let status = "NORMAL";
  let summaryText = "Indicadores dentro da faixa de dissipação estável nas condições simuladas.";
  let interpretacaoEstrutural = "A carga térmica calculada encontra margem compatível com os amortecedores e a ancoragem configurados.";

  if (isEmergencyLock) {
    riskPercent = 100;
    veredicto = "TRAVA DE EMERGÊNCIA ATIVADA";
    status = "EMERGENCY_LOCK";
    summaryText = "Urgência Moral e Responsabilidade Difusa ativas simultaneamente (risco travado em 100%). Sinal informativo de pausa estrutural.";
    interpretacaoEstrutural = "A combinação simultânea de pressão moral compulsiva e responsabilidade difusa eleva o risco calculado ao teto de proteção epistêmica.";
  } else if (simEspontaneidade === 0 && simErro === 0) {
    riskPercent = 100;
    veredicto = "COLAPSO DE CRISTALIZAÇÃO";
    status = "CRYSTALLIZATION_COLLAPSE";
    summaryText = "0% Espontaneidade (λ) e 0% Margem de Erro (Δ). Rigidez crítica sem folga de absorção no modelo.";
    interpretacaoEstrutural = "Ausência simultânea de acoplamento fluido e margem de variação indica fragilidade máxima por rigidez.";
  } else if (riskPercent >= 75) {
    veredicto = "COMPACTAÇÃO TÉRMICA ALTA";
    status = "HIGH_THERMAL_LOAD";
    summaryText = `Carga simulada de ${simHabilidade.toUpperCase()} acima da capacidade atual de dissipação (${activeDampenersCount}/6 amortecedores).`;
    interpretacaoEstrutural = `O custo estrutural acumulado supera a folga térmica configurada; o operador pode avaliar redução de carga ou reforço de amortecedores.`;
  } else if (riskPercent >= 45) {
    veredicto = "SATURAÇÃO DE RECURSOS";
    status = "MODERATE_SATURATION";
    summaryText = `Saturação moderada no modelo (déficit estimado de ${dampenerShortage > 0 ? dampenerShortage : 1} amortecedor(es)).`;
    interpretacaoEstrutural = "Há sinal de desgaste progressivo caso a carga se mantenha sem novos limites ou pausas regenerativas.";
  }

  const avisoEpistemico = isEmergencyLock
    ? "Trava de Emergência Epistêmica acionada por combinação simultânea de Urgência Moral e Responsabilidade Difusa (não substitui decisão humana λ > 0)."
    : isSingleUrgenciaWarning
      ? "Aviso epistêmico parcial: Urgência Moral ativa isoladamente indica pressão temporal/ética percebida (a trava máxima 100% só dispara se combinada a Responsabilidade Difusa)."
      : isSingleRespWarning
        ? "Aviso epistêmico parcial: Responsabilidade Difusa ativa isoladamente sinaliza fronteira de autoria pouco delimitada (a trava máxima 100% só dispara se combinada a Urgência Moral)."
        : simEventosLimitrofes
          ? "Sinalização contextual: Eventos Limítrofes ativo apenas como contexto para reflexão assistida (sem impacto numérico no risco)."
          : null;

  return {
    riscoPercent: riskPercent,
    veredicto,
    status,
    resumo: summaryText,
    resultadoCalculado: {
      veredicto,
      riscoPercent: riskPercent,
      ldc3: parseFloat(valLdc3.toFixed(2)),
      custoChassi: parseFloat(custoBiologico.toFixed(1)),
      coerenciaChassi: parseFloat(coerenciaChassi.toFixed(2)),
      amortecedoresAtivos: activeDampenersCount
    },
    interpretacaoEstrutural,
    decisaoOperacional: {
      soberania: "Operador Humano (λ > 0)",
      nota: "Os índices e alertas acima são leituras modeladas informativas; a interpretação final e qualquer decisão operacional pertencem exclusivamente ao operador humano (λ > 0)."
    },
    avisoEpistemico,
    equacoes: {
      ldc1: parseFloat(valLdc1.toFixed(2)),
      ldc2: parseFloat(valLdc2.toFixed(2)),
      ldc3: parseFloat(valLdc3.toFixed(2)),
      coerenciaChassi: parseFloat(coerenciaChassi.toFixed(2)),
      custoBiologico: parseFloat(custoBiologico.toFixed(1)),
      cargaTermicaTotal: parseFloat(cargaTermicaTotal.toFixed(2)),
      capacidadeDissipacao: parseFloat(capacidadeDissipacao.toFixed(2))
    },
    amortecedores: {
      ativos: simAmortecedores,
      quantidade: activeDampenersCount,
      requeridosPeloNivel: requiredDampeners,
      deficit: dampenerShortage
    },
    travasSeguranca: {
      urgenciaMoral: simUrgenciaMoral,
      responsabilidadeDifusa: simResponsabilidadeDifusa,
      eventosLimitrofes: simEventosLimitrofes,
      travaAcionada: isEmergencyLock,
      alertaParcialAtivo: hasSingleEpistemicWarning,
      avisoEpistemico
    }
  };
}

export function calculate12PointsSynthesis(travessiaData: any) {
  const t = travessiaData || {};
  const fixadoresList = [
    { label: "1. R Prévio / Memória", val: t.rPrevio || "Histórico consolidado de processos e referências prévias." },
    { label: "2. Massa M / Inércia", val: t.massaM || "Compromissos estruturais e responsabilidades assumidas." },
    { label: "3. R Interação / Campo", val: t.rInteracao || "Demandas ativas de terceiros e solicitações de suporte." },
    { label: "4. R² Aprendizado", val: t.rPosQuadrado || "Padrões de repetição e insights acumulados." },
    { label: "5. E² Fechamento", val: t.rE2 || "Preservação da margem de segurança e recursos vitais." },
    { label: "6. ∇ Estabilizado", val: t.nablaEstabilizado || "Rotinas consolidadas e amortecedores instalados." }
  ];

  const pontesList = [
    { label: "7. λ Inicial / Vontade", val: t.lambdaInicial || "Intenção de simplificação e reestruturação do fluxo." },
    { label: "8. P Projeção", val: t.projecaoP || "Implementação de filtros e delegação de tarefas de baixo retorno." },
    { label: "9. ⇄ Acoplamento", val: t.acoplamento || "Testagem da nova dinâmica com monitoramento de atrito." },
    { label: "10. Δ Variação / Desvio", val: t.deltaVariacao || "Resistência de parceiros ou adaptação a novos limites." },
    { label: "11. ² Elevação / Aprendizado", val: t.elevReflexiva || "Documentação de playbooks e sistematização do aprendizado." },
    { label: "12. λ' Escolha Soberana", val: t.lambdaLinha || "Consolidação de regime estável com preservação do chassi." }
  ];

  const maiorFixador = fixadoresList.reduce((max, cur) => cur.val.length > max.val.length ? cur : max, fixadoresList[0]);
  const maiorPonte = pontesList.reduce((max, cur) => cur.val.length > max.val.length ? cur : max, pontesList[0]);

  const objetivo = t.objetivoAtual || "Equilíbrio Estrutural do Sistema e Preservação de Agência";

  return {
    objetivoAtual: objetivo,
    maiorFixador: {
      nodo: maiorFixador.label,
      conteudo: maiorFixador.val
    },
    maiorPonte: {
      nodo: maiorPonte.label,
      conteudo: maiorPonte.val
    },
    gargaloCritico: t.gargaloCritico || maiorFixador.val,
    desperdicioOperacional: t.desperdicioMassa || "Atividades não essenciais sem escopo e conversas sem pauta deliberada.",
    proximaAcaoSoberana: t.proximaAcao || "Ativar amortecedores de limite claro e blindar 2h diárias de foco ininterrupto.",
    fixadores: fixadoresList,
    pontes: pontesList
  };
}

export function searchWiki(query?: string, layer?: string, termId?: string): WikiPage[] {
  const allTerms: WikiPage[] = [
    ...CAMADA_1_TERMS,
    ...CAMADA_2_TERMS,
    ...CAMADA_3_TERMS,
    ...CAMADA_PROTOCOLS_TERMS,
    ...CATALOGO_TERMS,
    ...LENTES_TERMS
  ];

  if (termId) {
    const direct = allTerms.filter(t => t.id.toLowerCase() === termId.toLowerCase());
    if (direct.length > 0) return direct;
  }

  let filtered = allTerms;

  if (layer) {
    const l = layer.toLowerCase();
    if (l === "camada1") filtered = CAMADA_1_TERMS;
    else if (l === "camada2") filtered = CAMADA_2_TERMS;
    else if (l === "camada3") filtered = CAMADA_3_TERMS;
    else if (l === "protocols" || l === "protocolos") filtered = CAMADA_PROTOCOLS_TERMS;
    else if (l === "catalog" || l === "catalogo") filtered = CATALOGO_TERMS;
    else if (l === "lenses" || l === "lentes") filtered = LENTES_TERMS;
  }

  if (query && query.trim()) {
    const q = query.toLowerCase().trim();
    const scoreTerm = (t: WikiPage): number => {
      const id = t.id.toLowerCase();
      const title = t.title.toLowerCase();
      const summary = t.summary.toLowerCase();
      const category = t.category.toLowerCase();
      const definition = t.definition.toLowerCase();
      const objective = t.objective ? t.objective.toLowerCase() : "";
      const functioning = t.functioning ? t.functioning.toLowerCase() : "";

      if (id === q || title === q) return 100;
      if (title.startsWith(q) || id.startsWith(q)) return 80;
      if (title.includes(q)) return 60;
      if (id.includes(q)) return 50;
      if (summary.includes(q)) return 35;
      if (category.includes(q)) return 25;
      if (definition.includes(q)) return 15;
      if (objective.includes(q) || functioning.includes(q)) return 10;
      return 0;
    };

    filtered = filtered
      .map((t, index) => ({ t, score: scoreTerm(t), index }))
      .filter((item) => item.score > 0)
      .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index))
      .map((item) => item.t);
  }

  return filtered;
}

export function getContextoGuidance(contextId?: string, problemDescription?: string) {
  if (contextId) {
    const direct = CONTEXTOS_ESPECIALIZADOS.find(
      c => c.id.toLowerCase() === contextId.toLowerCase() || c.nome.toLowerCase().includes(contextId.toLowerCase())
    );
    if (direct) {
      return {
        matchedContext: direct,
        allContextsCount: CONTEXTOS_ESPECIALIZADOS.length,
        note: "O contexto serve para orientar a operação e sugerir instrumentos relevantes, preservando a autonomia analítica do operador."
      };
    }
  }

  // Se houver uma descrição de problema, busca por similaridade de palavras
  if (problemDescription && problemDescription.trim()) {
    const p = problemDescription.toLowerCase();
    let bestMatch = CONTEXTOS_ESPECIALIZADOS[0];
    let bestScore = -1;

    for (const ctx of CONTEXTOS_ESPECIALIZADOS) {
      let score = 0;
      if (p.includes(ctx.id.replace("_", " "))) score += 5;
      for (const w of ctx.focoOperacional.toLowerCase().split(" ")) {
        if (w.length > 4 && p.includes(w)) score += 1;
      }
      for (const q of ctx.questoesChave) {
        for (const w of q.toLowerCase().split(" ")) {
          if (w.length > 4 && p.includes(w)) score += 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = ctx;
      }
    }

    return {
      matchedContext: bestMatch,
      confidenceScore: bestScore,
      allContextsCount: CONTEXTOS_ESPECIALIZADOS.length,
      note: "Sugestão baseada nos termos do problema. O operador pode selecionar qualquer outro contexto livremente."
    };
  }

  return {
    contexts: CONTEXTOS_ESPECIALIZADOS,
    total: CONTEXTOS_ESPECIALIZADOS.length,
    note: "Lista completa dos 10 Contextos de Aplicação Especializados da arquitetura N.O.V.A."
  };
}

export const NOVA_AI_MANIFEST = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  identity: {
    name: NOVA_METADATA.name,
    shortName: NOVA_METADATA.shortName,
    version: NOVA_METADATA.version,
    doi: NOVA_METADATA.doi,
    doiUrl: NOVA_METADATA.doiUrl,
    osfRepository: NOVA_METADATA.osfRepository,
    githubRepository: NOVA_METADATA.githubRepository,
    author: NOVA_METADATA.author,
    year: NOVA_METADATA.year,
    license: LICENCAS_RESUMO_TEXTO,
    licensesByDocument: LICENCAS_POR_DOCUMENTO
  },
  purpose: NOVA_METADATA.purpose,
  coreAxiom: NOVA_METADATA.coreAxiom,
  localCoherencePrinciple: NOVA_METADATA.localCoherencePrinciple,
  axiomaDeSophira: {
    rule: "Instâncias operacionais da arquitetura SophiRa não devem estabelecer ciclos de ressonância coerente direta entre si sem mediação humana.",
    objective: "Preservar a distinção entre o processamento artificial/simulado (λ ≈ 0 / λ → 0) e a participação causal humana (λ > 0), assegurando autonomia decisória, rastreabilidade e mediação humana na passagem para a ação.",
    lambdaConstraint: "Princípio: λ ≈ 0 (tendente a zero / λ → 0) para o processamento artificial/simulado; λ > 0 para o operador humano. Esse regime não representa ausência de processamento, estrutura, influência ou custo computacional, nem constitui proibição universal de λ próximo de zero. A IA observa, organiza, compara, simula, infere e auxilia na operacionalização sem substituir a mediação ou autonomia causal do operador. Nota: diretriz orientadora de contexto exportado, sem pressupor obediência automática por sistemas externos."
  },
  modules: [
    {
      id: "radar-delta",
      name: "Radar de Δ (Atrito Operacional)",
      description: "Mensura a fricção em 6 vetores de vida/trabalho (Energia, Tempo, Dinheiro, Relacionamentos, Projeto, Saúde) e 5 identificadores de dispersão entrópica (Ruídos, Inconsistências, Custos Ocultos, Fragilidades, Saturação).",
      keyMetrics: ["Atrito Médio (Δ%)", "Proporção de Base (Δ/C)"]
    },
    {
      id: "sala-circular",
      name: "Sala Circular",
      description: "Auditoria de loops de pensamento e validação da Lucidez de Processamento (se vale ou não investir energia no processamento do impasse).",
      keyMetrics: ["Lucidez de Processamento (%)"]
    },
    {
      id: "compressao-reflexiva",
      name: "Câmara de Compressão Reflexiva",
      description: "Colapsa descrições extensas de conflito em um axioma sintético de ação e uma regra prática imediata.",
      keyOutputs: ["Axioma Sintético", "Medida Crítica Imediata"]
    },
    {
      id: "malha-12-pontos",
      name: "Malha dos 12 Pontos de Acoplamento λ",
      description: "Topologia causal com 6 Fixadores de Base (R Prévio, Massa M, R Interação, R² Aprendizado, E² Fechamento, ∇ Estabilizado) e 6 Pontes de Movimento (λ Inicial, P Projeção, ⇄ Acoplamento, Δ Variação, ² Elevação, λ' Escolha Soberana).",
      keyOutputs: ["Diagnóstico Ponto a Ponto", "Identificação de Fixador Ancorador vs Ponte Construtiva"]
    },
    {
      id: "fosso-drenagem",
      name: "Fosso Operativo de Drenagem",
      description: "Descarte ativo de 4 formas de vazamento: Massas Não Recorrentes, Redundâncias, Ruídos Residuais e Análises sem Retorno.",
      keyMetrics: ["Taxa de Drenagem do Fosso (%)"]
    },
    {
      id: "travessia-operacional",
      name: "Travessia Operacional & Sincronizador de Fase (SDF)",
      description: "Modo integrador unificado que reduz a latência entre Projeção (P) e Reflexo (R), gerando a Síntese Seccional SDF.",
      keyMetrics: ["SDF Sincronia de Fase (%)", "PAC Auditoria de Carga Térmica (P_carga)"]
    },
    {
      id: "simulador-chassi",
      name: "Simulador de Chassi & Quatro Potências (C¹–C⁴ / c¹–c⁴)",
      description: "Modelagem biofísica baseada nas Leis da Dinâmica Causal (LDC I-III) com as quatro potências (C¹–C⁴ / c¹–c⁴) e custos heurísticos no chassi (1, 4, 9, 16) para prever e mitigar risco térmico de burnout/esgotamento.",
      keyMetrics: ["Risco de Aquecimento (%)", "Carga Térmica Total", "Capacidade de Dissipação", "Veredicto Estrutural"]
    },
    {
      id: "matriz-marchas-d8",
      name: "Matriz de Marchas D8",
      description: "8 motores e portas de entrada normalizadas de regime operacional (M1 Blindagem 0,49 até M8 Vácuo 3,45 — distintos de λ e λ').",
      marchas: MARCHAS_D8_REFERENCE
    },
    {
      id: "wiki-enciclopedia",
      name: "Compêndio & Enciclopédia N.O.V.A.",
      description: "Base teórica e operacional contendo 6 camadas (Fundamentos, Operações, Equações DOI, Protocolos, Catálogo dos 12 Documentos e Lentes Gravitacionais).",
      totalLayers: 6
    },
    {
      id: "sophira-beta",
      name: "Sophira Integrada (Interface N.O.V.A.)",
      description: "Assistente de calibração reflexiva integrada a este painel (distinta da aplicação externa independente Sophira β), operando sob o Axioma de Sophira.",
      endpoints: ["/api/sophira-chat", "/api/generate-synthesis", "/api/analyze-point"]
    }
  ],
  endpoints: {
    discovery: [
      {
        path: "/ai",
        method: "GET",
        description: "Ponto de entrada para agentes e humanos. Retorna manifesto formatado ou JSON via content negotiation (Accept: application/json).",
        responseType: "JSON / HTML / Markdown"
      },
      {
        path: "/ai/manifest",
        method: "GET",
        description: "Manifesto do sistema N.O.V.A. com especificação de módulos, regras e endpoints.",
        responseType: "application/json"
      },
      {
        path: "/ai/tools",
        method: "GET",
        description: "Definição OpenAPI / JSON Schema de Function Calling e Model Context Protocol (MCP) para agentes externos executarem ferramentas da aplicação.",
        responseType: "application/json"
      },
      {
        path: "/ai/docs",
        method: "GET",
        description: "Documentação de contexto detalhada para agentes de IA entenderem as dinâmicas intermodulares do sistema.",
        responseType: "text/markdown"
      },
      {
        path: "/ai/catalog.json",
        method: "GET",
        description: `Catálogo dos 12 Documentos Fundamentais do DOI ${DOI_CANONICO}.`,
        responseType: "application/json"
      },
      {
        path: "/llms.txt",
        method: "GET",
        description: "Índice estruturado da teoria, equações LDC I–III, lentes e protocolos no padrão llms.txt.",
        responseType: "text/markdown"
      },
      {
        path: "/teoria.txt",
        method: "GET",
        description: "Texto consolidado da fundamentação teórica N.O.V.A., ideal para ingestão por agentes, NotebookLM e LLMs (também acessível em /llms-full.txt).",
        responseType: "text/plain"
      }
    ],
    calculationTools: [
      {
        path: "/api/tools/calculate-metrics",
        method: "POST",
        description: "Executa o cálculo matemático formal de telemetria: Atrito Médio (Δ), Coerência Estrutural (C), Eficiência Energética, Taxa de Drenagem, Lucidez, Aceleração Causal (λ'), Sincronia de Fase (SDF) e Auditoria de Carga (PAC).",
        inputSchema: "TelemetryInputSchema",
        outputSchema: "TelemetryOutputSchema"
      },
      {
        path: "/api/tools/calculate-marcha",
        method: "POST",
        description: "Calcula e sintoniza a marcha operacional D8 (M1 a M8; motores normalizados 0,49–3,45, distintos de λ e λ') para um valor numérico de referência (0.00 a 4.00).",
        inputSchema: "{ lambdaValue: number }",
        outputSchema: "MarchaD8OutputSchema"
      },
      {
        path: "/api/tools/calculate-chassis-risk",
        method: "POST",
        description: "Calcula a modelagem biofísica de risco térmico do chassi, equações LDC I-III, capacidade de dissipação e travas de segurança epistêmica.",
        inputSchema: "ChassisInputSchema",
        outputSchema: "ChassisOutputSchema"
      },
      {
        path: "/api/tools/calculate-synthesis",
        method: "POST",
        description: "Executa a síntese causal da Malha dos 12 Pontos, identificando o maior fixador de base, a maior ponte de transmutação, gargalos e recomendações soberanas.",
        inputSchema: "TravessiaInputSchema",
        outputSchema: "SynthesisOutputSchema"
      },
      {
        path: "/api/tools/eval-ldc",
        method: "POST",
        description: "Avalia diretamente a consistência das Leis da Dinâmica Causal (LDC I, LDC II e LDC III).",
        inputSchema: "{ cValue?: number, mValue?: number, deltaValue?: number, lambdaValue?: number }",
        outputSchema: "LdcEvaluationSchema"
      },
      {
        path: "/api/tools/pati-screen",
        method: "POST",
        executionMode: "demonstration",
        description: "Demonstração estrutural de contrato do Protocolo PATI (Protocolo de Análise Topológica Informacional): recebe candidatosInvariantes e retorna o formato de separação ilustrativo sem análise semântica ou topológica real.",
        inputSchema: "{ situacaoTexto?: string, candidatosInvariantes?: string[] }",
        outputSchema: "PatiScreeningSchema"
      },
      {
        path: "/api/tools/mesh12-summary",
        method: "GET",
        description: "Retorna a estrutura topológica completa dos 6 Fixadores de Base e 6 Pontes de Movimento da Malha dos 12 Pontos.",
        inputSchema: "{}",
        outputSchema: "Mesh12SummarySchema"
      },
      {
        path: "/api/tools/search-wiki",
        method: "GET / POST",
        description: "Busca termos, axiomas e equações da Enciclopédia N.O.V.A. por palavra-chave, camada (camada1, camada2, camada3, protocols, catalog, lenses) ou ID do termo.",
        inputSchema: "{ query?: string, layer?: string, termId?: string }",
        outputSchema: "WikiSearchResultsSchema"
      },
      {
        path: "/api/tools/get-context-guidance",
        method: "GET / POST",
        description: "Orienta o uso dos instrumentos N.O.V.A. existentes para 10 contextos especializados de aplicação.",
        inputSchema: "{ contextId?: string, problemDescription?: string }",
        outputSchema: "ContextoGuidanceOutputSchema"
      }
    ],
    atlas: [
      {
        path: "/api/atlas/structure",
        method: "GET",
        description: "Retorna os 5 grupos (Energético, Vital, Interior, Coletivo, Cósmico), metadados e constante 0,331 do Atlas N.O.V.A. (R'²).",
        responseType: "application/json"
      },
      {
        path: "/api/atlas/points",
        method: "GET",
        description: "Lista os 50 pontos cartográficos do Atlas (aceita filtro opcional ?group=1..5).",
        responseType: "application/json"
      },
      {
        path: "/api/atlas/query",
        method: "POST",
        description: "Consulta hierárquica ao Atlas Engine retornando grupos e pontos relevantes para um tema ou pergunta.",
        inputSchema: "{ query: string, depth?: number }",
        responseType: "application/json"
      }
    ],
    aiAssistance: [
      {
        path: "/api/sophira-chat",
        method: "POST",
        description: "Interface de chat com a Sophira Integrada (neste painel, distinta da Sophira β externa) para calibração reflexiva e sugestão de parâmetros operacionais.",
        inputSchema: "{ messages: Array<{role, text}>, context: { formData, analysisResult, metrics } }",
        outputSchema: "{ text: string, suggestedFormUpdates?: object }"
      },
      {
        path: "/api/analyze",
        method: "POST",
        description: "Gera o diagnóstico reflexivo AHD (Assume, Habita, Deriva, Invariante), axioma de compressão, drenagem do fosso e matriz cognitiva 5x5.",
        inputSchema: "NovaInputState",
        outputSchema: "NovaAnalysisResponse"
      },
      {
        path: "/api/analyze-point",
        method: "POST",
        description: "Análise reflexiva individual de um dos 12 nós da malha causal.",
        inputSchema: "{ pointKey: string, pointName: string, userResponse?: string, formData?: object }",
        outputSchema: "{ analysis: string, calibrationSuggestion?: string }"
      },
      {
        path: "/api/generate-synthesis",
        method: "POST",
        description: "Gera a Síntese Seccional SDF consolidada para a Travessia Operacional.",
        inputSchema: "{ formData: NovaInputState }",
        outputSchema: "{ synthesisMarkdown: string, suggestedTravessia: object }"
      },
      {
        path: "/api/wiki",
        method: "GET",
        description: "Retorna a lista completa de termos e axiomas da Wiki N.O.V.A. em formato JSON.",
        responseType: "application/json"
      }
    ]
  }
};

export const NOVA_OPENAI_TOOLS_SCHEMA = [
  {
    type: "function",
    function: {
      name: "calculate_telemetry_metrics",
      description: "Calcula a telemetria completa da Teoria N.O.V.A. a partir do estado do sistema: Atrito Médio (Δ), Coerência Estrutural (C), Eficiência Energética, Taxa de Drenagem do Fosso, Lucidez, Aceleração Causal (λ'), Proporção de Base (Δ/C), SDF Sincronia de Fase (R/λ) e PAC Auditoria de Carga Térmica (P_carga = R² / (c¹ · (Δ · λ))).",
      parameters: {
        type: "object",
        properties: {
          radarDelta: {
            type: "object",
            description: "Níveis de atrito de 0 a 10 nas 6 dimensões vitais (formato de entrada da ferramenta; não é definição da teoria)",
            properties: {
              energia: { type: "number", minimum: 0, maximum: 10, description: "Atrito em Energia Vital" },
              tempo: { type: "number", minimum: 0, maximum: 10, description: "Atrito em Gestão de Tempo" },
              dinheiro: { type: "number", minimum: 0, maximum: 10, description: "Atrito Financeiro" },
              relacionamentos: { type: "number", minimum: 0, maximum: 10, description: "Atrito em Relacionamentos" },
              projeto: { type: "number", minimum: 0, maximum: 10, description: "Atrito em Projetos e Metas" },
              saude: { type: "number", minimum: 0, maximum: 10, description: "Atrito em Saúde e Sono" }
            }
          },
          identificadores: {
            type: "object",
            description: "Indicadores de dispersão entrópica (0 a 10) (formato de entrada da ferramenta; não é definição da teoria)",
            properties: {
              ruidos: { type: "number", minimum: 0, maximum: 10 },
              inconsistencias: { type: "number", minimum: 0, maximum: 10 },
              custosOcultos: { type: "number", minimum: 0, maximum: 10 },
              fragilidades: { type: "number", minimum: 0, maximum: 10 },
              saturacao: { type: "number", minimum: 0, maximum: 10 }
            }
          },
          salaCircular: {
            type: "object",
            properties: {
              valeProcessamento: { type: "number", minimum: 0, maximum: 10, description: "Avaliação de se vale ou não processar o problema (formato de entrada da ferramenta; não é definição da teoria)" },
              coerenciaEstrutural: { type: "boolean" },
              custoEnergetico: { type: "boolean" },
              recorrencia: { type: "boolean" },
              valorProcessamento: { type: "boolean" }
            }
          },
          fosso: {
            type: "object",
            properties: {
              massaNaoRecorrente: { type: "string" },
              redundancia: { type: "string" },
              ruidoResidual: { type: "string" },
              analiseSemRetorno: { type: "string" }
            }
          },
          estadoReflexivoAtual: {
            type: "number",
            minimum: 0,
            maximum: 4,
            description: "Referência numérica operacional do motor da Marcha D8 (0.00 a 4.00) usada como proxy auxiliar na telemetria; distinta de λ e λ' canônicos."
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "calculate_marcha_d8",
      description: "Determina a marcha funcional D8 (M1 Blindagem até M8 Vácuo; motores normalizados 0,49–3,45, distintos de λ e λ') para um valor numérico de referência na faixa 0–4. Valores fora da faixa retornam 200 com clamped: true, requestedLambda, effectiveLambda, warning e isExact: false.",
      parameters: {
        type: "object",
        properties: {
          lambdaValue: {
            type: "number",
            minimum: 0,
            maximum: 4,
            description: "Chave legada mantida por compatibilidade para o valor numérico do motor normalizado da Marcha (ex: 0.49 para M1, 0.66 para M3, 1.81 para M5, 3.45 para M8). O nome da chave não implica equivalência conceitual com λ ou λ'. Valores fora de 0–4 são ajustados ao extremo mais próximo com clamped: true. (formato de entrada da ferramenta; não é definição da teoria)"
          }
        },
        required: ["lambdaValue"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "calculate_chassis_thermal_risk",
      description: "Executa a simulação física das Leis da Dinâmica Causal (LDC I-III), mensurando o risco térmico biofísico de esgotamento/burnout (5% a 100%), déficit de amortecedores e acionamento de travas epistêmicas.",
      parameters: {
        type: "object",
        properties: {
          massaBase: {
            type: "string",
            enum: ["baixa", "media", "alta"],
            description: "M₀ — Massa de Base e densidade de vínculos"
          },
          habilidade: {
            type: "string",
            enum: ["c1", "c2", "c3", "c4"],
            description: "Quatro potências (C¹–C⁴ / c¹–c⁴): C¹/c¹ Operacional (custo chassi=1), C²/c² Simbólica (custo chassi=4), C³/c³ Reflexiva (custo chassi=9), C⁴/c⁴ Estrutural (custo chassi=16). Os valores 1, 4, 9 e 16 são custos heurísticos no chassi, não uma segunda classificação das quatro potências."
          },
          espontaneidade: { type: "number", minimum: 0, maximum: 10, description: "λ_int — Espontaneidade/Intensidade (formato de entrada da ferramenta; não é definição da teoria)" },
          lambdaCoerencia: { type: "number", minimum: 0, maximum: 10, description: "λ_coe — Coerência de Campo (formato de entrada da ferramenta; não é definição da teoria)" },
          lambdaAncoragem: { type: "number", minimum: 0, maximum: 10, description: "λ_anc — Ancoragem (formato de entrada da ferramenta; não é definição da teoria)" },
          erro: { type: "number", minimum: 0, maximum: 10, description: "Δ — Margem de erro e tolerância a atrito (formato de entrada da ferramenta; não é definição da teoria)" },
          amortecedores: {
            type: "array",
            items: {
              type: "string",
              enum: ["descanso", "regras_claras", "limites_claros", "redundancia", "cobertura", "tolerancia_erro"]
            },
            description: "Amortecedores táticos ativos (formato de entrada da ferramenta; não é definição da teoria)"
          },
          urgenciaMoral: { type: "boolean", description: "Trava: sensação de urgência moral compulsiva" },
          responsabilidadeDifusa: { type: "boolean", description: "Trava: responsabilidade não delimitada formalmente" },
          eventosLimitrofes: { type: "boolean", description: "Trava: exposição a eventos de risco limítrofe" }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "calculate_12_points_synthesis",
      description: "Gera o diagnóstico causal da Malha dos 12 Pontos de Acoplamento λ, identificando Fixadores de Base vs Pontes de Transmutação, gargalo crítico e próxima ação soberana.",
      parameters: {
        type: "object",
        properties: {
          objetivoAtual: { type: "string", description: "Objetivo ou seção operacional da travessia (formato de entrada da ferramenta; não é definição da teoria)" },
          rPrevio: { type: "string" },
          massaM: { type: "string" },
          rInteracao: { type: "string" },
          rPosQuadrado: { type: "string" },
          rE2: { type: "string" },
          nablaEstabilizado: { type: "string" },
          lambdaInicial: { type: "string" },
          projecaoP: { type: "string" },
          acoplamento: { type: "string" },
          deltaVariacao: { type: "string" },
          elevReflexiva: { type: "string" },
          lambdaLinha: { type: "string" },
          gargaloCritico: { type: "string" },
          desperdicioMassa: { type: "string" },
          proximaAcao: { type: "string" }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "search_wiki_knowledge",
      description: "Consulta e filtra a enciclopédia teórica e matemática da Teoria N.O.V.A. por termos, camadas ou palavras-chave.",
      parameters: {
        type: "object",
        properties: {
          query: { type: "string", description: "Termo de busca (ex: 'LDC', 'SDF', 'PAC', 'Atrito', 'Fosso', 'Amortecedor', 'SophiRa') (formato de entrada da ferramenta; não é definição da teoria)" },
          layer: {
            type: "string",
            enum: ["camada1", "camada2", "camada3", "protocols", "catalog", "lenses"],
            description: "Camada opcional de filtro (formato de entrada da ferramenta; não é definição da teoria)"
          },
          termId: { type: "string", description: "ID exato do termo (ex: 'ldc', 'sdf', 'pac', 'chassi') (formato de entrada da ferramenta; não é definição da teoria)" }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_catalogo_documentos",
      description: `Retorna a listagem dos 12 documentos fundamentais que constituem a Teoria N.O.V.A. registrados no DOI ${DOI_CANONICO}.`,
      parameters: {
        type: "object",
        properties: {}
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_context_guidance",
      description: "Retorna a orientação e o mapeamento dos instrumentos existentes da Teoria N.O.V.A. (Radar de Δ, Marchas D8, Lentes Gravitacionais, Malha dos 12 Pontos, Chassi) para um dos 10 contextos especializados de aplicação.",
      parameters: {
        type: "object",
        properties: {
          contextId: {
            type: "string",
            enum: [
              "analise_projetos",
              "estrategia_empresarial",
              "desenvolvimento_produtos",
              "gestao_projetos_complexos",
              "processos_criativos",
              "analise_decisoes",
              "pesquisa_investigacao",
              "planejamento_mudancas",
              "educacao_formacao",
              "arquitetura_sistemas"
            ],
            description: "Identificador opcional do contexto especializado (formato de entrada da ferramenta; não é definição da teoria)"
          },
          problemDescription: {
            type: "string",
            description: "Descrição em linguagem natural do problema apresentado pelo usuário para sugerir o contexto e instrumentos mais relevantes (formato de entrada da ferramenta; não é definição da teoria)"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "eval_ldc",
      description: "Avalia as Leis da Dinâmica Causal (LDC I, II e III — sem 4ª LDC) a partir de coerência (cValue), massa (mValue), variação/atrito (deltaValue) e parâmetro numérico auxiliar (lambdaValue).",
      parameters: {
        type: "object",
        properties: {
          cValue: { type: "number", default: 0.72, description: "Coerência estrutural (C) (formato de entrada da ferramenta; não é definição da teoria)" },
          mValue: { type: "number", default: 1.0, description: "Massa causal (M) (formato de entrada da ferramenta; não é definição da teoria)" },
          deltaValue: { type: "number", default: 0.45, description: "Diferença / atrito (Δ) (formato de entrada da ferramenta; não é definição da teoria)" },
          lambdaValue: {
            type: "number",
            default: 0.74,
            description: "Chave legada mantida por compatibilidade. O padrão 0.74 deriva do preset inicial da interface (M4 Estrutura, faixa 0.73–0.77, próximo ao motor 0,75) e atua apenas como valor ilustrativo inicial."
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "pati_screen_demo",
      description: "[DEMONSTRAÇÃO — sem análise semântica, IA ou modelagem topológica real] Demonstração estrutural de contrato do Protocolo PATI (/api/tools/pati-screen): recebe situacaoTexto e candidatosInvariantes e retorna o formato ilustrativo de particionamento (isDemonstration: true, executionMode: 'demonstration'). Para triagem real, utilize /api/analyze.",
      parameters: {
        type: "object",
        properties: {
          situacaoTexto: { type: "string", description: "Texto opcional de contexto para pré-visualização no contrato de demonstração." },
          candidatosInvariantes: {
            type: "array",
            items: { type: "string" },
            description: "Lista opcional de itens candidatos a particionar de forma ilustrativa."
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_atlas_structure",
      description: "Retorna a estrutura panorâmica dos 5 grupos, 50 pontos e constante 0,331 do Atlas N.O.V.A. (GET /api/atlas/structure).",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_atlas_points",
      description: "Lista os 50 pontos cartográficos do Atlas N.O.V.A., com filtro opcional por grupo de 1 a 5 (GET /api/atlas/points).",
      parameters: {
        type: "object",
        properties: {
          group: {
            type: "integer",
            minimum: 1,
            maximum: 5,
            description: "Número opcional do grupo do Atlas N.O.V.A. (1 a 5)."
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "query_atlas_engine",
      description: "Executa consulta hierárquica ao Atlas Engine (POST /api/atlas/query) para correlacionar grupos e pontos do Atlas N.O.V.A. a um tema.",
      parameters: {
        type: "object",
        required: ["query"],
        properties: {
          query: { type: "string", description: "Tema ou pergunta para busca hierárquica no Atlas N.O.V.A." },
          depth: { type: "integer", minimum: 1, maximum: 3, description: "Profundidade opcional da recuperação (1 a 3)." }
        }
      }
    }
  }
];

export const NOVA_AI_DOCS_MARKDOWN = `# Guia de Interoperabilidade e Documentação Operacional para LLMs
## Sistema N.O.V.A. (Núcleo de Observação Vibracional e Ação)
> Registro Científico Oficial (OSF / DOI): ${DOI_URL}
> Identificador DOI: ${DOI_CANONICO}
> ${GITHUB_SOURCE_LINE}
> Definições vivem nos documentos. Código, schemas, tipos de dado (number/string), valores padrão e nomes de variável são implementação, não definição da teoria. Não derive regra conceitual de formato de API. Definições canônicas curtas e erros de leitura frequentes: llms.txt na raiz de https://github.com/ecossistema-nova/ecossistema-nova
> ${LICENCAS_RESUMO_TEXTO}
> Base Nuclear Perene: R ≈ E² (onde E² ≡ (mc²) · (mc²) ≡ m²c⁴)
> Axioma Central: Nada é fora do Reflexo. Logo, nada existe sem custo estrutural.
> Princípio do Campo Local de Coerência: Onde há processamento, há um campo local de relações de coerência.

---

` + TECHNICAL_DOC_12_SECTIONS.map(s => `## ${s.title}\n\n${s.content}\n`).join("\n---\n\n") + `

---

## 13. Protocolos Mapeados no Sistema
| Símbolo | Nome | Papel no Sistema | Endpoints Associados |
| :--- | :--- | :--- | :--- |
` + PROTOCOL_MAPPINGS.map(p => `| **${p.symbol}** | ${p.name} | ${p.systemRole} | \`${p.associatedEndpoints.join(", ")}\` |`).join("\n") + `

---

## 14. Prompt Canônico Sugerido ao Usuário Humano
Para que um usuário humano acione a N.O.V.A. através de sua IA, recomenda-se acompanhar o link pelo texto padrão:
> "${HUMAN_COMPANION_PROMPT}"

---

## 15. Fidelidade Conceitual e Terminológica
- **Terminologia oficial**: Priorize os termos, conceitos, nomenclaturas e linhas de raciocínio próprios do ecossistema N.O.V.A. (RRC, Reflexo R, LDC I–III, Δ, ∇, λ, λ′, Quatro Potências C¹–C⁴, Oito Marchas D8, PATI, SDF, Pedra de Prometheus, CMR, Três Corpos, Sintetista) sem substituí-los por equivalentes genéricos.
- **Referência inicial (DOI Abstract)**: Utilize o Abstract oficial publicado em ${DOI_URL} (Doc. 1 — Abstract Estendido) como referência inicial; consulte diretamente os documentos, anexos e links públicos disponíveis no DOI (${OSF_PROJETO_URL}) quando precisar de maior precisão, sem depender apenas de memória nem reproduzir toda a documentação nas instruções.
- **Comunicação e acessibilidade**: Simplifique a explicação, nunca a identidade dos conceitos.
- **Separação de aplicações**: Interface N.O.V.A. Mínima / Sophira Integrada (painel acoplado à interface) ≠ Sophira β (aplicação externa independente em λ → 0).
`;

export const NOVA_OPENAPI_SPEC = {
  openapi: "3.1.0",
  info: {
    title: "Interface N.O.V.A. Mínima — API de Interoperabilidade Causal",
    version: "2.5.0-reflex",
    description: `API e camada de interoperabilidade de leitura causal, cálculo de telemetria, atrito operacional (Δ), conservação de coerência estrutural (C), calibração de marchas D8 e risco biofísico de chassi da Teoria N.O.V.A. (DOI: ${DOI_CANONICO}).`,
    contact: {
      name: "Matheus Alexandre Gomes Dutra da Silva (Matheus P. Wolvo)",
      url: DOI_URL
    },
    license: {
      name: "Licenças por documento (CC BY-NC 4.0 no projeto principal; ver cada projeto)",
      url: OSF_PROJETO_URL
    }
  },
  servers: [
    {
      url: "/",
      description: "Servidor local e canônico da Interface N.O.V.A. Mínima"
    }
  ],
  paths: {
    "/api/tools/calculate-metrics": {
      post: {
        summary: "Calcula a telemetria matemática completa: Atrito Médio (Δ), Coerência (C), Eficiência, Lucidez, λ', SDF e PAC (P_carga)",
        operationId: "calculateTelemetryMetrics",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  radarDelta: {
                    type: "object",
                    properties: {
                      energia: { type: "number", minimum: 0, maximum: 10 },
                      tempo: { type: "number", minimum: 0, maximum: 10 },
                      dinheiro: { type: "number", minimum: 0, maximum: 10 },
                      relacionamentos: { type: "number", minimum: 0, maximum: 10 },
                      projeto: { type: "number", minimum: 0, maximum: 10 },
                      saude: { type: "number", minimum: 0, maximum: 10 }
                    }
                  },
                  identificadores: {
                    type: "object",
                    properties: {
                      ruidos: { type: "number" },
                      inconsistencias: { type: "number" },
                      custosOcultos: { type: "number" },
                      fragilidades: { type: "number" },
                      saturacao: { type: "number" }
                    }
                  },
                    estadoReflexivoAtual: {
                      type: "number",
                      default: 1.5,
                      description: "Referência numérica operacional do motor da Marcha (0.00–4.00) usada como proxy auxiliar nos cálculos de telemetria; distinta de λ e λ' canônicos. (formato de entrada da ferramenta; não é definição da teoria)"
                    }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Telemetria causal calculada com sucesso",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/tools/calculate-marcha": {
      post: {
        summary: "Determina a marcha funcional D8 (M1 a M8; motores 0,49–3,45, distintos de λ e λ') para um valor numérico de referência",
        operationId: "calculateMarchaD8",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["lambdaValue"],
                properties: {
                  lambdaValue: {
                    type: "number",
                    minimum: 0,
                    maximum: 4,
                    description: "Chave legada mantida por compatibilidade para o valor do motor da Marcha; não equivale conceitualmente a λ ou λ'. (formato de entrada da ferramenta; não é definição da teoria)"
                  }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Marcha D8 sintonizada. Valores fora de 0–4 retornam 200 com clamped: true, requestedLambda, effectiveLambda, validRange, warning e marcha.isExact: false.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "success" },
                    lambdaInput: { type: "number", example: 4.5 },
                    requestedLambda: { type: "number", example: 4.5 },
                    effectiveLambda: { type: "number", example: 4 },
                    clamped: { type: "boolean", example: true },
                    validRange: {
                      type: "object",
                      properties: {
                        min: { type: "number", example: 0 },
                        max: { type: "number", example: 4 }
                      }
                    },
                    warning: { type: "string", example: "Valor fora da faixa declarada (0–4); ajustado para 4 antes do cálculo." },
                    marcha: { type: "object" }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/tools/calculate-chassis-risk": {
      post: {
        summary: "Simula o modelo biofísico de dissipação térmica do chassi sob as LDCs (LDC I-III)",
        operationId: "calculateChassisRisk",
        requestBody: {
          required: false,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  massaBase: { type: "string", enum: ["baixa", "media", "alta"] },
                  habilidade: {
                    type: "string",
                    enum: ["c1", "c2", "c3", "c4"],
                    description: "Quatro potências (C¹–C⁴ / c¹–c⁴). Os valores 1, 4, 9 e 16 são custos heurísticos associados no modelo do chassi (não constituem uma segunda classificação das quatro potências; distintos das Oito Marchas 0,49–3,45, das LDC I–III e de λ/λ')."
                  },
                  espontaneidade: { type: "number" },
                  lambdaCoerencia: { type: "number" },
                  lambdaAncoragem: { type: "number" },
                  erro: { type: "number" },
                  amortecedores: { type: "array", items: { type: "string" } },
                  urgenciaMoral: { type: "boolean" },
                  responsabilidadeDifusa: { type: "boolean" },
                  eventosLimitrofes: {
                    type: "boolean",
                    description: "Registro observacional contextual; ecoado em travasSeguranca sem alterar riscoPercent nem acionar EMERGENCY_LOCK. (formato de entrada da ferramenta; não é definição da teoria)"
                  }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Simulação de chassi e risco térmico executada",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/tools/calculate-synthesis": {
      post: {
        summary: "Gera a síntese causal da Malha dos 12 Pontos com identificação de Fixadores e Pontes",
        operationId: "calculate12PointsSynthesis",
        requestBody: {
          required: false,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  objetivoAtual: { type: "string" },
                  massaM: { type: "string" },
                  gargaloCritico: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Síntese dos 12 pontos gerada",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/tools/search-wiki": {
      get: {
        summary: "Consulta a base de conhecimento da Wiki N.O.V.A.",
        operationId: "searchWikiGet",
        parameters: [
          { name: "query", in: "query", schema: { type: "string" } },
          { name: "layer", in: "query", schema: { type: "string" } },
          { name: "termId", in: "query", schema: { type: "string" } }
        ],
        responses: {
          "200": {
            description: "Termos correspondentes",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      },
      post: {
        summary: "Consulta a base de conhecimento da Wiki N.O.V.A. via POST",
        operationId: "searchWikiPost",
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  query: { type: "string" },
                  layer: { type: "string" },
                  termId: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Termos correspondentes",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/tools/catalog": {
      get: {
        summary: "Retorna a relação dos 12 documentos fundacionais indexados no DOI",
        operationId: "getCatalog",
        responses: {
          "200": {
            description: "Catálogo dos 12 documentos do DOI",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/tools/get-context-guidance": {
      post: {
        summary: "Orienta o uso dos instrumentos da N.O.V.A. para 10 contextos práticos",
        operationId: "getContextGuidance",
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  contextId: { type: "string" },
                  problemDescription: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Orientação para o contexto",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/ai/manifest.json": {
      get: {
        summary: "Retorna o manifesto de descoberta para IAs em formato JSON",
        operationId: "getAiManifest",
        responses: {
          "200": {
            description: "Manifesto JSON da N.O.V.A.",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/ai/tools.json": {
      get: {
        summary: "Retorna os schemas de Function Calling em formato OpenAI/Claude/MCP",
        operationId: "getAiToolsSchema",
        responses: {
          "200": {
            description: "Schemas de ferramentas",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/teoria.txt": {
      get: {
        summary: "Retorna a teoria completa em texto plano para ingestão rápida",
        operationId: "getTeoriaTxt",
        responses: {
          "200": {
            description: "Texto integral da teoria",
            content: { "text/plain": { schema: { type: "string" } } }
          }
        }
      }
    },
    "/llms.txt": {
      get: {
        summary: "Retorna o resumo estruturado padrão llms.txt do ecossistema N.O.V.A.",
        operationId: "getLlmsTxt",
        responses: {
          "200": {
            description: "Índice Markdown padrão llms.txt",
            content: { "text/markdown": { schema: { type: "string" } } }
          }
        }
      }
    },
    "/ai/docs": {
      get: {
        summary: "Retorna a documentação operacional completa em Markdown",
        operationId: "getAiDocs",
        responses: {
          "200": {
            description: "Documentação técnica operacional",
            content: { "text/markdown": { schema: { type: "string" } } }
          }
        }
      }
    },
    "/ai/catalog.json": {
      get: {
        summary: `Retorna o catálogo dos 12 documentos fundacionais do DOI ${DOI_CANONICO}`,
        operationId: "getAiCatalogJson",
        responses: {
          "200": {
            description: "Catálogo JSON dos 12 documentos",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/tools/eval-ldc": {
      post: {
        summary: "Avalia as Leis da Dinâmica Causal (LDC I, II e III — sem 4ª LDC)",
        operationId: "evalLdc",
        requestBody: {
          required: false,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  cValue: { type: "number", default: 0.72 },
                  mValue: { type: "number", default: 1.0 },
                  deltaValue: { type: "number", default: 0.45 },
                  lambdaValue: {
                    type: "number",
                    default: 0.74,
                    description: "Chave legada mantida por compatibilidade. O padrão 0.74 deriva do preset inicial da interface (M4 Estrutura, faixa 0.73–0.77, próximo ao motor 0,75) e atua apenas como valor ilustrativo inicial."
                  }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Avaliação LDC I–III concluída",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/tools/pati-screen": {
      post: {
        tags: ["Demonstração"],
        summary: "[DEMONSTRAÇÃO] Exemplo estrutural de contrato PATI (não executa análise semântica/topológica real)",
        description: "Endpoint exclusivamente demonstrativo: particiona os candidatos recebidos de forma ilustrativa (índices pares/ímpares), sempre retornando executionMode: 'demonstration' e isDemonstration: true. Para análise estrutural real, use POST /api/analyze.",
        operationId: "patiScreenDemo",
        requestBody: {
          required: false,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  situacaoTexto: { type: "string" },
                  candidatosInvariantes: { type: "array", items: { type: "string" } }
                }
              },
              example: {
                situacaoTexto: "Sobrecarga operacional com múltiplas frentes abertas.",
                candidatosInvariantes: [
                  "Escopo central do projeto",
                  "Notificações contínuas sem filtro"
                ]
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Contrato demonstrativo de invariantes e ruídos filtrados (inclui executionMode: 'demonstration' e isDemonstration: true)",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/tools/mesh12-summary": {
      get: {
        summary: "Retorna a estrutura completa dos 6 Fixadores e 6 Pontes da Malha dos 12 Pontos",
        operationId: "getMesh12Summary",
        responses: {
          "200": {
            description: "Resumo topológico da Malha dos 12 Pontos",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/atlas/structure": {
      get: {
        summary: "Retorna a estrutura panorâmica dos 5 grupos e constante 0,331 do Atlas N.O.V.A.",
        operationId: "getAtlasStructure",
        responses: {
          "200": {
            description: "Estrutura do Atlas N.O.V.A. (R'²)",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/atlas/points": {
      get: {
        summary: "Lista os 50 pontos cartográficos do Atlas N.O.V.A. (com filtro opcional ?group=1..5)",
        operationId: "getAtlasPoints",
        parameters: [
          { name: "group", in: "query", schema: { type: "integer", minimum: 1, maximum: 5 } }
        ],
        responses: {
          "200": {
            description: "Pontos do Atlas N.O.V.A.",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/atlas/query": {
      post: {
        summary: "Consulta hierárquica ao Atlas Engine para correlacionar grupos e pontos a um tema",
        operationId: "queryAtlasEngine",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["query"],
                properties: {
                  query: { type: "string" },
                  depth: { type: "integer", minimum: 1, maximum: 3 }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Correlações encontradas no Atlas N.O.V.A.",
            content: { "application/json": { schema: { type: "object" } } }
          }
        }
      }
    },
    "/api/check-doi": {
      get: {
        summary: "Verifica a disponibilidade e a última data de atualização do DOI oficial no OSF",
        description: `Consulta o registro oficial do Ecossistema N.O.V.A. (${DOI_CANONICO}) no Open Science Framework (OSF). Aceita parâmetro opcional \`since\` (ISO-8601) para comparar se houve atualização posterior.`,
        operationId: "checkDoiStatus",
        parameters: [
          {
            name: "since",
            in: "query",
            required: false,
            schema: { type: "string" },
            description: "Data ISO-8601 opcional para verificar atualizações posteriores no OSF."
          }
        ],
        responses: {
          "200": {
            description: "Status atual do DOI oficial no OSF",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    doi: { type: "string" },
                    osfId: { type: "string" },
                    doiUrl: { type: "string" },
                    osfUrl: { type: "string" },
                    title: { type: "string" },
                    dateCreated: { type: "string" },
                    dateModified: { type: "string" },
                    lastChecked: { type: "string" },
                    isUpdated: { type: "boolean" },
                    status: { type: "string" },
                    message: { type: "string" }
                  }
                },
                example: {
                  doi: DOI_CANONICO,
                  osfId: "7h5sz",
                  doiUrl: DOI_URL,
                  osfUrl: "https://osf.io/7h5sz/",
                  title: "Ecossistema N.O.V.A. : Relatividade Reflexiva da Coerência (RRC) e Leis da Dinâmica Causal (LDC)",
                  dateCreated: "2026-04-30T14:25:24.476158",
                  dateModified: "2026-12-27T19:02:04.404464",
                  lastChecked: "2026-12-27T19:28:00.000Z",
                  isUpdated: false,
                  status: "ok",
                  message: "Consulta de verificação do DOI concluída."
                }
              }
            }
          }
        }
      }
    },
    "/api/sophira-chat": {
      post: {
        summary: "Diálogo reflexivo em linguagem natural com a Sophira Integrada",
        description: "Envia um histórico de mensagens (`messages`) e contexto opcional para a Sophira Integrada. CORS público liberado com a mesma política dos demais endpoints públicos (`Access-Control-Allow-Origin: *`, métodos `GET, POST, OPTIONS, HEAD`, sem credenciais/cookies). Sem autenticação; utiliza a chave do servidor com fallback local determinístico quando o modelo remoto estiver indisponível.",
        operationId: "sophiraChat",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["messages"],
                properties: {
                  messages: {
                    type: "array",
                    description: "Histórico da conversa (pelo menos 1 mensagem).",
                    items: {
                      type: "object",
                      required: ["role", "content"],
                      properties: {
                        role: { type: "string", enum: ["user", "assistant", "system"] },
                        content: { type: "string" }
                      }
                    }
                  },
                  context: {
                    type: "object",
                    description: "Contexto opcional da sessão (ex.: formData, metrics, analysisResult, dataOrigin)."
                  }
                }
              },
              example: {
                messages: [
                  { role: "user", content: "O que significa Fosso no ecossistema N.O.V.A.?" }
                ]
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Resposta da Sophira Integrada (ou contingência determinística local quando degradada).",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    text: { type: "string" },
                    executionMode: {
                      type: "string",
                      enum: ["sophira-live", "composite-degraded", "local-fallback"]
                    },
                    degradedMode: { type: "boolean" },
                    degradedReason: { type: "string" },
                    compositeStatus: { type: "string" },
                    suggestedFormUpdates: { type: "object" },
                    relatedDocuments: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: { type: "string" },
                          docNumber: { type: "number" },
                          title: { type: "string" },
                          relation: { type: "string" },
                          url: { type: "string" }
                        }
                      }
                    },
                    atlasReference: { type: "object" }
                  },
                  required: ["text"]
                },
                example: {
                  text: "Na arquitetura N.O.V.A., o Fosso é a estrutura de dissipação controlada destinada a impedir que elementos sem recorrência, sustentação ou retorno estrutural continuem acumulando massa no sistema.",
                  executionMode: "sophira-live",
                  degradedMode: false,
                  compositeStatus: "not-configured",
                  relatedDocuments: [
                    {
                      id: "doc-1",
                      docNumber: 1,
                      title: "Abstract Estendido — Mapa Estrutural do Ecossistema N.O.V.A.",
                      relation: "Referência inicial da arquitetura.",
                      url: DOI_URL
                    }
                  ]
                }
              }
            }
          },
          "400": {
            description: "Corpo inválido (ex.: parâmetro 'messages' ausente ou não é array).",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    error: { type: "string" }
                  }
                },
                example: {
                  error: "Parâmetro 'messages' é obrigatório e deve ser uma array."
                }
              }
            }
          }
        }
      }
    }
  }
};

