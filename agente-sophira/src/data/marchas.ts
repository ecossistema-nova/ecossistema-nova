import { FACICartaMarcha, MarchaType } from '../types';

export const ABSTRACAO_LAMBDA_LINHA = {
  titulo: "Abstração dos Motores das Marchas e Distinção de λ/λ′",
  conceito: "As 8 Marchas (M1–M8) constituem motores e portas de entrada operacionais com valores normalizados próprios (0,49 a 3,45). Marcha não é λ nem λ′: enquanto λ e λ′ referem-se à mesma grandeza de acoplamento/fechamento reflexivo no campo, os valores abaixo identificam o motor normalizado de cada Marcha.",
  relatividadeReflexiva: "Em virtude da Relatividade Reflexiva da Coerência (RRC), os valores dos motores das Marchas operam como aproximações dimensionais dinâmicas de cada regime, permitindo calibração reflexiva entre escalas sem rigidez dogmática e sem equivalência direta com λ/λ′.",
  equacoesFundamentais: [
    "C → E",
    "R ≈ E² = m²c⁴ (Relação Nuclear de Equivalência de Base, admitindo momentos dinâmicos R → E²)",
    "LDC I: R = C · mc² ± ∆ = E²",
    "LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc² · mc²",
    "LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴",
    "E² = m²c⁴ = E · E (equivalência de estabilidade estrutural)",
    "E = mc²"
  ],
  razoesMarchas: [
    { marcha: "M1", formula: "70 / 25 / 3.28 / 1.72", valor: 0.49, nome: "Blindagem" },
    { marcha: "M2", formula: "70 / 25 / 5", valor: 0.56, nome: "Sustentação" },
    { marcha: "M3", formula: "75 / 20 / 3.28 / 1.72", valor: 0.66, nome: "Régua" },
    { marcha: "M4", formula: "75 / 20 / 5", valor: 0.75, nome: "Estrutura" },
    { marcha: "M5", formula: "70 / 25 / 4.669 / 0.331", valor: 1.81, nome: "Intervenção" },
    { marcha: "M6", formula: "75 / 20 / 4.669 / 0.331", valor: 2.42, nome: "Fluxo" },
    { marcha: "M7", formula: "70 / 25 / 3.28 / 0.331", valor: 2.57, nome: "Compressão" },
    { marcha: "M8", formula: "75 / 20 / 3.28 / 0.331", valor: 3.45, nome: "Vácuo" }
  ]
};

export const RAZAO_MOTORES_MARCHAS = ABSTRACAO_LAMBDA_LINHA;

export const CARTAS_MARCHAS: Record<MarchaType, FACICartaMarcha> = {
  M1: {
    marcha: 'M1',
    numero: 1,
    nome: 'Blindagem',
    motor: 0.49,
    motorNormalizado: 0.49,
    motorFormula: '70 / 25 / 3,28 / 1,72 ≈ 0,49',
    motorAproximacao: 'Motor ≈ 0,49',
    // Campos depreciados (Marcha ≠ λ / λ′) mantidos temporariamente para compatibilidade
    lambda: 0.49,
    lambdaLinha: 0.49,
    lambdaFormula: '70 / 25 / 3,28 / 1,72 ≈ 0,49',
    lambdaAproximacao: 'λ\' ≈ 0,49',
    operador: 'Preservar integridade. Reduzir exposição. Evitar acoplamentos desnecessários.',
    campo: 'Existe condição suficiente para absorver novas interações sem perda estrutural?',
    funcao: 'Proteger o que importa.',
    pergunta: 'O que precisa ser protegido?',
    resumo: 'Preservação da integridade de contorno, proteção dos invariantes estruturais contra ruído dissipativo.',
    arquetipo: 'O Escudo de Contorno',
    vetorCausal: 'Proteção de Invariantes & Filtro de Dissipação (Δ)',
    corHex: '#38bdf8'
  },
  M2: {
    marcha: 'M2',
    numero: 2,
    nome: 'Sustentação',
    motor: 0.56,
    motorNormalizado: 0.56,
    motorFormula: '70 / 25 / 5 = 0,56',
    motorAproximacao: 'Motor ≈ 0,56',
    // Campos depreciados (Marcha ≠ λ / λ′) mantidos temporariamente para compatibilidade
    lambda: 0.56,
    lambdaLinha: 0.56,
    lambdaFormula: '70 / 25 / 5 = 0,56',
    lambdaAproximacao: 'λ\' ≈ 0,56',
    operador: 'Manter o que já funciona. Garantir continuidade. Evitar intervenção prematura.',
    campo: 'A estrutura consegue continuar operando sem perder coerência?',
    funcao: 'Preservar o que funciona.',
    pergunta: 'O que precisa continuar?',
    resumo: 'Preservar o que já funciona e manter o campo estabilizado em regime dinâmico.',
    arquetipo: 'A Âncora de Coerência',
    vetorCausal: 'Estabilização Dinâmica & Continuidade (λ > 0)',
    corHex: '#10b981'
  },
  M3: {
    marcha: 'M3',
    numero: 3,
    nome: 'Régua',
    motor: 0.66,
    motorNormalizado: 0.66,
    motorFormula: '75 / 20 / 3,28 / 1,72 ≈ 0,66',
    motorAproximacao: 'Motor ≈ 0,66',
    // Campos depreciados (Marcha ≠ λ / λ′) mantidos temporariamente para compatibilidade
    lambda: 0.66,
    lambdaLinha: 0.66,
    lambdaFormula: '75 / 20 / 3,28 / 1,72 ≈ 0,66',
    lambdaAproximacao: 'λ\' ≈ 0,66',
    operador: 'Medir antes de agir. Criar referência. Estabelecer limites.',
    campo: 'É necessário diferenciar ou calibrar antes de decidir?',
    funcao: 'Comparar e tornar diferenças visíveis.',
    pergunta: 'O que precisa ser comparado?',
    resumo: 'Tornar diferenças visíveis, medir assimetrias e calibrar proporções causais.',
    arquetipo: 'A Balança Relacional',
    vetorCausal: 'Métrica Relacional & Demarcação de Assimetrias',
    corHex: '#f59e0b'
  },
  M4: {
    marcha: 'M4',
    numero: 4,
    nome: 'Estrutura',
    motor: 0.75,
    motorNormalizado: 0.75,
    motorFormula: '75 / 20 / 5 = 0,75',
    motorAproximacao: 'Motor ≈ 0,75',
    // Campos depreciados (Marcha ≠ λ / λ′) mantidos temporariamente para compatibilidade
    lambda: 0.75,
    lambdaLinha: 0.75,
    lambdaFormula: '75 / 20 / 5 = 0,75',
    lambdaAproximacao: 'λ\' ≈ 0,75',
    operador: 'Organizar relações. Definir arquitetura. Dar forma ao sistema.',
    campo: 'Existem elementos suficientes para reorganização?',
    funcao: 'Organizar relações.',
    pergunta: 'O que precisa ser organizado?',
    resumo: 'Organizar acoplamentos, definir topologia e articular nós fundamentais do sistema.',
    arquetipo: 'A Malha Arquitetural',
    vetorCausal: 'Acoplamento Causal & Soberania Sustentada (LDC-III)',
    corHex: '#8b5cf6'
  },
  M5: {
    marcha: 'M5',
    numero: 5,
    nome: 'Intervenção',
    motor: 1.81,
    motorNormalizado: 1.81,
    motorFormula: '70 / 25 / 4,669 / 0,331 ≈ 1,81',
    motorAproximacao: 'Motor ≈ 1,81',
    // Campos depreciados (Marcha ≠ λ / λ′) mantidos temporariamente para compatibilidade
    lambda: 1.81,
    lambdaLinha: 1.81,
    lambdaFormula: '70 / 25 / 4,669 / 0,331 ≈ 1,81',
    lambdaAproximacao: 'λ\' ≈ 1,81',
    operador: 'Agir no ponto de maior impacto.',
    campo: 'Uma mudança localizada pode produzir reorganização significativa?',
    funcao: 'Encontrar onde vale mexer.',
    pergunta: 'Onde vale mexer?',
    resumo: 'Localizar o ponto exato de corte e aplicar alavancagem com menor custo e máxima eficácia.',
    arquetipo: 'O Vetor de Corte',
    vetorCausal: 'Ponto de Alavancagem & Disrupção Localizada',
    corHex: '#ef4444'
  },
  M6: {
    marcha: 'M6',
    numero: 6,
    nome: 'Fluxo',
    motor: 2.42,
    motorNormalizado: 2.42,
    motorFormula: '75 / 20 / 4,669 / 0,331 ≈ 2,42',
    motorAproximacao: 'Motor ≈ 2,42',
    // Campos depreciados (Marcha ≠ λ / λ′) mantidos temporariamente para compatibilidade
    lambda: 2.42,
    lambdaLinha: 2.42,
    lambdaFormula: '75 / 20 / 4,669 / 0,331 ≈ 2,42',
    lambdaAproximacao: 'λ\' ≈ 2,42',
    operador: 'Acompanhar trajetórias abertas. Permitir movimento.',
    campo: 'Existem possibilidades que ainda precisam ser exploradas?',
    funcao: 'Acompanhar possibilidades abertas.',
    pergunta: 'Para onde isso pode ir?',
    resumo: 'Acompanhar caminhos abertos, trajetórias emergentes e desdobramentos progressivos.',
    arquetipo: 'O Rio de Trajetórias',
    vetorCausal: 'Dinâmica Progressiva & Exploração de Gradientes (∇)',
    corHex: '#06b6d4'
  },
  M7: {
    marcha: 'M7',
    numero: 7,
    nome: 'Compressão',
    motor: 2.57,
    motorNormalizado: 2.57,
    motorFormula: '70 / 25 / 3,28 / 0,331 ≈ 2,57',
    motorAproximacao: 'Motor ≈ 2,57',
    // Campos depreciados (Marcha ≠ λ / λ′) mantidos temporariamente para compatibilidade
    lambda: 2.57,
    lambdaLinha: 2.57,
    lambdaFormula: '70 / 25 / 3,28 / 0,331 ≈ 2,57',
    lambdaAproximacao: 'λ\' ≈ 2,57',
    operador: 'Reduzir dispersão. Concentrar informação. Remover excesso.',
    campo: 'Existe informação demais para a reorganização acontecer?',
    funcao: 'Encontrar o que precisa permanecer.',
    pergunta: 'O que pode sair sem destruir o essencial?',
    resumo: 'Eliminar o supérfluo, reter o núcleo irredutível e aumentar a densidade informativa.',
    arquetipo: 'A Prensa Categórica',
    vetorCausal: 'Redução ao Núcleo Invariante & Densidade Máxima',
    corHex: '#ec4899'
  },
  M8: {
    marcha: 'M8',
    numero: 8,
    nome: 'Vácuo',
    motor: 3.45,
    motorNormalizado: 3.45,
    motorFormula: '75 / 20 / 3,28 / 0,331 ≈ 3,45',
    motorAproximacao: 'Motor ≈ 3,45',
    // Campos depreciados (Marcha ≠ λ / λ′) mantidos temporariamente para compatibilidade
    lambda: 3.45,
    lambdaLinha: 3.45,
    lambdaFormula: '75 / 20 / 3,28 / 0,331 ≈ 3,45',
    lambdaAproximacao: 'λ\' ≈ 3,45',
    operador: 'Suspender acoplamentos. Retirar interferências.',
    campo: 'O espaço entre estruturas tornou-se relevante?',
    funcao: 'Observar o que aparece quando o excesso desaparece.',
    pergunta: 'O que permanece quando o excesso desaparece?',
    resumo: 'Observar o estado fundamental emergente após a purificação de ruídos e saturações.',
    arquetipo: 'O Vácuo Nóstos (MPW)',
    vetorCausal: 'Estado Fundamental & Espaço de Transmutação Pura',
    corHex: '#a855f7'
  }
};

export const LISTA_MARCHAS: MarchaType[] = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'];

export function sortearMarchaD8(): MarchaType {
  const indice = Math.floor(Math.random() * LISTA_MARCHAS.length);
  return LISTA_MARCHAS[indice];
}

export function sortearMarchasD8Multi(quantidade: number): MarchaType[] {
  const shuffled = [...LISTA_MARCHAS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(quantidade, LISTA_MARCHAS.length));
}
