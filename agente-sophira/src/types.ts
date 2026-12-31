export type RegimeLDC = 'LDC-I' | 'LDC-II' | 'LDC-III';

export type MarchaType = 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'M7' | 'M8';

export type TipoDelta = 'Estrutural' | 'Instrumental' | 'Dissipativo';

export interface NARMetrics {
  coerencia: number;         // 0 to 1
  massa_causal: number;      // 0 to 1
  delta: number;             // 0 to 1
  nabla: number;             // 0 to 1
  lambda_acoplamento: number;// 0 to 1
  lambda_prime: number;      // 0 to 1
  projecao: number;          // 0 to 1
  reflexo_base: number;      // 0 to 1
}

export interface NARResult {
  regime_detectado: RegimeLDC;
  marcha_sugerida: MarchaType;
  marcha_nome?: string;
  comando_sophira: 'NORMAL' | 'SOLICITAR_COMPRESSÃO' | 'ANALISE_ESTRUTURAL';
  tcf: number;               // valor numerico calculado (campo tecnico legado)
  salvaguarda_status: 'PERMITIDO' | 'BLOQUEIO_ESTATICIDADE' | 'BLOQUEIO_SIMETRIA_CRITICA';
  mensagem_salvaguarda: string;
}

export interface LedgerEntry {
  id: string;
  session_id: string;
  timestamp: string;
  delta: number;
  delta_tipo: TipoDelta;
  nabla: number;
  lentes: string[];
  regime: string;
  nota: string;
}

export type PontoAcoplamentoCategoria = 'Fixador' | 'Ponte';

export type PontoAcoplamentoId =
  | 'r_previo'
  | 'm_massa_causal'
  | 'r_em_interacao'
  | 'r_pos_2'
  | 'r_para_e2'
  | 'nabla_estabilizado'
  | 'lambda_inicial'
  | 'p_projecao'
  | 'acoplamento_dupla_seta'
  | 'delta_variacao'
  | 'quadrado_elevacao'
  | 'lambda_prime';

export interface PontoAcoplamentoSeloRef {
  structureId: 'malha_12_pontos';
  familySealPath: string;
  familySheetPath?: string;
  individualSealPath: string | null;
  status: 'pending_official_asset' | 'official';
  versaoVisual: string;
  notaVisual: string;
}

export interface PontoAcoplamento {
  id: number;
  point_id?: PontoAcoplamentoId;
  codigo: string;
  nome: string;
  notacaoCanonica?: string;
  tipo: PontoAcoplamentoCategoria;
  categoria?: PontoAcoplamentoCategoria;
  subtitulo?: string;
  descricao: string;
  legendaSelo?: string;
  operadorSimbolo: string;
  palavrasChave?: string[];
  relacoes?: PontoAcoplamentoId[];
  contextosUtilizacao?: string[];
  seloRef?: PontoAcoplamentoSeloRef;
  versaoVisual?: string;
  referenciaDocumental?: string;
  matrizSecao?: string;
  notaIdentidadeLambda?: string;
  userInputValue?: string;
  sophiraAnalysis?: string;
}

export interface DocumentoCatalogo {
  numero: number;
  titulo: string;
  funcao: string;
  entrega: string;
  escopo: string;
}

export interface SophiraEpistemicAlert {
  triggered: boolean;
  severity: 'none' | 'alert' | 'critical';
  category: string | null;
  reason: string | null;
  guidance: string | null;
  cvvNotice: boolean;
}

export interface SophiraEphemeralDocSummary {
  docId: string;
  fileName: string;
  extension: string;
  sizeBytes: number;
  charCount: number;
  chunkCount: number;
  pageCount?: number;
  extractStatus: 'ok' | 'partial_or_empty';
  warning?: string | null;
  uploadedAt: string;
}

export interface SophiraContinuityPackage {
  schemaVersion: 'sophira-continuity-v1';
  exportedAt: string;
  ecossistema: string;
  avisoVolatilidade: string;
  modoAtivo: 'standard' | 'mpw' | 'pati';
  marchaReferencia: MarchaType;
  regimeReferencia: RegimeLDC;
  objetivo: string;
  contexto: string;
  fontesUtilizadas: string[];
  registrosConfirmados: string[];
  analises: string[];
  decisoes: string[];
  hipoteses: string[];
  limitacoesLacunas: string[];
  pendencias: string[];
  proximosPassos: string[];
  preferencias: {
    linguagem?: string;
    profundidade?: string;
    observacoes?: string;
  };
  documentosAnexadosMeta: Array<{
    fileName: string;
    charCount: number;
    chunkCount: number;
    extractStatus: string;
  }>;
  historicoConversa: Array<{
    sender: 'user' | 'sophira';
    text: string;
    timestamp: string;
    mode?: 'standard' | 'mpw' | 'pati';
  }>;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'sophira';
  text: string;
  timestamp: string;
  marcha?: MarchaType;
  lentes?: string[];
  regime?: RegimeLDC;
  mode?: 'standard' | 'mpw' | 'pati';
  source?: string;
  isFallback?: boolean;
  degradedMode?: boolean;
  retryAvailable?: boolean;
  fallbackReason?: string | null;
  intentLevel?: 'conversacional' | 'conceitual' | 'investigativa' | 'analitica' | 'operacional';
  consultedTools?: string[];
  failedTools?: string[];
  consultedDocuments?: Array<{ fileName: string; excerptsCount: number }>;
  epistemicAlert?: SophiraEpistemicAlert;
  isError?: boolean;
  retryPrompt?: string;
}

export interface PATIEtapa {
  numero: number;
  codigo: string;
  titulo: string;
  foco: string;
}

export type FACIEstado = 
  | 'PENDENTE'
  | 'DISPONÍVEL'
  | 'AUTHORIZED'
  | 'INPUT_RECEIVED'
  | 'MARCH_SELECTED'
  | 'CONTEXT_RECEIVED'
  | 'INTERVENTION_EXECUTED'
  | 'DELIVERED'
  | 'CLOSED'
  | 'ERROR'
  | 'EM OPERAÇÃO'
  | 'AGUARDANDO HUMANO'
  | 'CONCLUÍDA'
  | 'ENCERRADA'
  | 'CANCELADA';

export type FACIPagamentoStatus = 'PENDENTE' | 'APROVADO' | 'RECUSADO' | 'CANCELADO';

export type FACIModalidadeType = 'rapido' | '1_marcha' | '2_marchas' | '3_marchas' | 'oficina_lentes' | 'assessoria_personalizada';

export interface FACIOperacao {
  codigo: string;          // Ex: #F2001
  modalidade: FACIModalidadeType;
  modalidadeNome: string;  // Ex: "R$70 — PARTICIPA DA COMPOSIÇÃO"
  valor: number;           // 30, 50, 70, 90
  pagamento: FACIPagamentoStatus;
  estado: FACIEstado;
  metodoPagamento?: string; // 'Pix' | 'Cartão' | 'Dinheiro' | 'Cortesia'
  order_nsu: string;
  transaction_nsu?: string;
  slug?: string;
  receipt_url?: string;
  checkoutUrl?: string;
  createdAt: string;
  paidAt?: string;
  clienteNome?: string;
  clienteEmail?: string;
  origem?: 'ONLINE_INFINITEPAY' | 'MANUAL';
  observacao?: string;
  operador: 'OPERADOR_FACI' | 'SOPHIRA' | 'HUMANO' | 'OPERADOR_COM_HUMANO' | 'SOPHIRA_COM_HUMANO';
  materia?: string;
  materiaCliente?: string;
  materialEnviadoEm?: string;
  anexosInfo?: string[];
  contextoOpcional?: string;
  conceitoPrincipal?: string;
  complementos?: string[];
  trocasUtilizadas?: number;
  trocasDisponiveis?: number;
  marchas?: MarchaType[];
  devolutiva?: FACIDevolutiva;
  devolutivaOficial?: string;
  dataConclusao?: string;
  autorizarEstudoProcesso?: boolean;
  emailStatus?: 'pending_payment' | 'email_pending' | 'email_sending' | 'email_sent' | 'email_failed';
  emailAttempts?: number;
  emailLastAttemptAt?: string;
  emailSentAt?: string;
  emailLastError?: string;
  emailMessageId?: string;
  emailRecipient?: string;
  emailTemplateUsed?: string;
  paymentVerifiedAt?: string;
  paymentVerificationSource?: string;
  paidAmountCentavos?: number;
  expectedAmountCentavos?: number;
}

export interface FACIInterventionRequest {
  codigo?: string;
  materia: string;
  anexosInfo?: string[];
  contextoOpcional?: string;
  modalidade?: FACIModalidadeType;
  operacaoTipo?: 'escolha' | 'd8' | 'tanto_faz';
  marchasEscolhidas?: MarchaType[];
  isDemoPublica?: boolean;
  conceitoPrincipal?: string;
  complementos?: string[];
  autorizarEstudoProcesso?: boolean;
}

export interface FACIEcosystemStudy {
  id: string; // Ex: EST-2026-F2001-A1B2
  codigoOperacao: string;
  autorizadoEm: string;
  data: string;
  modalidade: FACIModalidadeType;
  modalidadeNome: string;
  operacaoTipo: 'escolha' | 'd8' | 'tanto_faz';
  marchasEmpregadas: string[];
  trocasUtilizadas: number;
  trocasDisponiveis: number;
  pontosEmergentesQtd: number;
  pontosEmergentesTitulos?: string[];
  caracteristicasOperacionais: {
    tempoExecucaoMs?: number;
    extensaoMateriaCaracteres: number; // Métrica quantitativa de volume sem dados do cliente
    possuiAnexos: boolean;
    qtdAnexos: number;
    tiposAnexos: string[];
    operador: string;
    grauEstabilidadeLambda?: string;
    invarianteIdentificada?: string;
  };
  observacaoEstudo?: string;
}

export interface FACIDevolutivaEmailAuditEntry {
  id: string;
  timestampIso: string;
  timestampBr: string;
  recipients: string[];
  deliveredRecipients: string[];
  failedRecipients: Array<{ email: string; error: string | null }>;
  includeInternalCopies: boolean;
  smtpConfigured: boolean;
  status: 'delivered' | 'partial' | 'failed';
  messageIds: string[];
  firstError: string | null;
}

export interface FACIDevolutiva {
  codigoFaci: string;
  data: string;
  modalidade: string;
  operacao: string;
  marchas: string[];
  materiaRecebidaResumo: string;
  intervencaoTexto: string;
  pontosEmergentes: string[];
  encerramento: string;
  rawResponse?: string;
  isDemo?: boolean;
  enviosEmail?: FACIDevolutivaEmailAuditEntry[];
  ultimoEnvioEmail?: FACIDevolutivaEmailAuditEntry;
}

export interface StatusOperacionalComponent {
  nome: string;
  status: 'ACTIVE' | 'INACTIVE' | 'WARNING';
  detalhes: string;
  url?: string;
}

export interface StatusOperacionalReport {
  timestamp: string;
  geral: 'ACTIVE' | 'PARTIAL' | 'INACTIVE';
  loja: StatusOperacionalComponent;
  checkout: StatusOperacionalComponent;
  pagamento: StatusOperacionalComponent;
  formulario: StatusOperacionalComponent;
  geracaoCodigo: StatusOperacionalComponent;
  envioEmail: StatusOperacionalComponent;
  integracoes: StatusOperacionalComponent;
  errosEncontrados: string[];
  totalOperacoes: number;
  totalWebhooks: number;
  contadorAtual: number;
  links: Record<string, string>;
}

export interface FACICartaMarcha {
  marcha: MarchaType;
  numero: number;
  nome: string;
  /** Valor normalizado do motor operacional desta Marcha (Marcha ≠ λ / λ′). */
  motor: number;
  /** Valor normalizado do motor operacional (alias explícito de motor). */
  motorNormalizado: number;
  /** Expressão numérica de referência do motor da Marcha. */
  motorFormula: string;
  /** Representação legível do motor da Marcha (ex.: "Motor ≈ 0,49"). */
  motorAproximacao: string;
  /** @deprecated Utilize `motor` (Marcha não é λ). Mantido temporariamente para compatibilidade. */
  lambda?: number;
  /** @deprecated Utilize `motorNormalizado` (Marcha não é λ′). Mantido temporariamente para compatibilidade. */
  lambdaLinha?: number;
  /** @deprecated Utilize `motorFormula`. Mantido temporariamente para compatibilidade. */
  lambdaFormula?: string;
  /** @deprecated Utilize `motorAproximacao`. Mantido temporariamente para compatibilidade. */
  lambdaAproximacao?: string;
  operador: string;
  campo: string;
  funcao: string;
  pergunta: string;
  resumo: string;
  arquetipo: string;
  vetorCausal: string;
  corHex: string;
}

export type FACIPasso = 1 | 2 | 3 | 4;
export type FaciWizardPhase = 'materia' | 'carta' | 'intervencao' | 'devolutiva';

