/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RadarDeltaInputs {
  energia: number;
  tempo: number;
  dinheiro: number;
  relacionamentos: number;
  projeto: number;
  saude: number;
}

export interface IdentificadoresInputs {
  ruidos: number;
  inconsistencias: number;
  custosOcultos: number;
  fragilidades: number;
  saturacao: number;
}

export interface SalaCircularInputs {
  valeProcessamento: number; // 0 a 10
  coerenciaEstrutural: boolean;
  custoEnergetico: boolean;
  recorrencia: boolean;
  valorProcessamento: boolean;
}

export interface MalhaInputs {
  fixadores: string;
  pontes: string;
  dependencias: string;
  tensoes: string;
  
  // 12 pontos individuais de acoplamento reflexivo
  rPrevio: string;
  massaM: string;
  rInteracao: string;
  rPosQuadrado: string;
  rE2: string;
  nablaEstabilizado: string;
  
  lambdaInicial: string;
  projecaoP: string;
  acoplamento: string;
  deltaVariacao: string;
  elevReflexiva: string;
  lambdaLinha: string;
  
  habilidadesCondicionadas: string;
}

export interface FossoInputs {
  massaNaoRecorrente: string;
  redundancia: string;
  ruidoResidual: string;
  analiseSemRetorno: string;
}

export interface TravessiaInputs {
  objetivoAtual: string;
  cargaPercebida: "Baixa" | "Média" | "Alta";
  coerenciaPercebida: number; // 0-100
  regimeRecomendado: string; // e.g., "M2 — Sustentabilidade"
  rMemoria: "Baixo" | "Médio" | "Alto";
  massaM: "Muito baixa" | "Baixa" | "Média" | "Alta";
  rCampo: "Superficial" | "Parcial" | "Profundo";
  rQuadrado: "Nenhum" | "Inicial" | "Recorrente";
  rE2: "Não" | "Parcial" | "Sim";
  nablaEstabilizado: "Não" | "Experimental" | "Consolidado";
  lambda: "Fechado" | "Moderado" | "Alto";
  projecaoP: "Difusa" | "Parcial" | "Clara";
  acoplamento: "Fraca" | "Boa" | "Muito boa";
  deltaVariacao: "Baixa" | "Moderada" | "Alta";
  aoQuadrado: "Pouco" | "Moderadamente" | "Muito";
  lambdaLinha: "Instável" | "Aceitável" | "Estável";
}

export interface NovaInputState {
  radarDelta: RadarDeltaInputs;
  identificadores: IdentificadoresInputs;
  salaCircular: SalaCircularInputs;
  compressao: string; // "frase mais curta que explica o problema"
  malha: MalhaInputs;
  fosso: FossoInputs;
  travessia: TravessiaInputs;
  marchaAtivaOverride?: string;
  estadoReflexivoAtual: number; // 0.00 a 4.00
  simEspontaneidade?: number;
  simErro?: number;
  simHabilidade?: "c1" | "c2" | "c3" | "c4";
  simAmortecedores?: string[];
  simMassaBase?: "baixa" | "media" | "alta";
  simUrgenciaMoral?: boolean;
  simResponsabilidadeDifusa?: boolean;
  simEventosLimitrofes?: boolean;
  simLambdaCoerencia?: number;
  simLambdaAncoragem?: number;
  modoLambdaLivre?: boolean;
}

export interface NovaAnalysisResponse {
  ahd: {
    assume: string;
    habita: string;
    deriva: string;
    invariante: string;
  };
  maiorAtritoArea: string;
  atritoAnalise: {
    area: string;
    valor: number;
    analise: string;
  }[];
  indicadoresAnalise: {
    nome: string;
    valor: number;
    diagnostico: string;
  }[];
  audiacaoSalaCircular: {
    notaVale: number;
    valeOProcessamento: boolean;
    justificativa: string;
  };
  compressao: {
    axioma: string;
    regraOperacional: string;
    explicacao: string;
  };
  mapeamentoMalha: {
    dependenciasCriticas: string[];
    conexaoE2: string; // De que forma e² conecta coisas aparentemente separadas
    nosNominais?: {
      codigo: string;
      grupo: "fixador" | "ponte";
      campo: string;
      nome: string;
      conteudo: string;
    }[];
    habilidadesCondicionadas?: string;
  };
  drenagemFosso: {
    massaRemovivel: string[];
    ruidoEliminado: string;
    justificativaDrenagem: string;
  };
  orientacaoMarcha: {
    marchaSugerida: string;
    nomeMarcha: string;
    faixaMarcha: string;
    adequacaoOperacional: string;
    recomendacaoCritica: string;
  };
  matrixCognitiva: number[][]; // 5x5 matrix representing cognitive density simulation
}

export interface SavedScenario {
  id: string;
  name: string;
  timestamp: string;
  state: NovaInputState;
}
