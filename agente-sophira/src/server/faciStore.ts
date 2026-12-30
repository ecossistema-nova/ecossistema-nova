import fs from "fs";
import path from "path";
import { Pool, type PoolClient, type PoolConfig } from "pg";
import type { EmailDeliveryStatus, PostPaymentOperationLike } from "./postPaymentService";

export type FACIPaymentState = "PENDENTE" | "APROVADO" | "RECUSADO" | "CANCELADO";

export type FACIOperationState =
  | "PENDENTE"
  | "DISPONÍVEL"
  | "AUTHORIZED"
  | "INPUT_RECEIVED"
  | "MARCH_SELECTED"
  | "CONTEXT_RECEIVED"
  | "INTERVENTION_EXECUTED"
  | "DELIVERED"
  | "CLOSED"
  | "ERROR"
  | "EM OPERAÇÃO"
  | "AGUARDANDO HUMANO"
  | "CONCLUÍDA"
  | "ENCERRADA"
  | "CANCELADA";

export interface FACIOperationRecord extends PostPaymentOperationLike {
  codigo: string;
  modalidade:
    | "rapido"
    | "1_marcha"
    | "2_marchas"
    | "3_marchas"
    | "oficina_lentes"
    | "assessoria_personalizada";
  modalidadeNome: string;
  valor: number;
  pagamento: FACIPaymentState;
  estado: FACIOperationState;
  origem?: "ONLINE_INFINITEPAY" | "MANUAL";
  metodoPagamento?: string;
  order_nsu: string;
  transaction_nsu?: string;
  slug?: string;
  expectedAmountCentavos?: number;
  paidAmountCentavos?: number;
  paymentVerifiedAt?: string;
  paymentVerificationSource?: "PAYMENT_CHECK" | "ADMIN";
  receipt_url?: string;
  checkoutUrl?: string;
  createdAt: string;
  paidAt?: string;
  clienteNome?: string;
  clienteEmail?: string;
  observacao?: string;
  operador: "SOPHIRA" | "HUMANO" | "SOPHIRA_COM_HUMANO";
  materia?: string;
  materiaCliente?: string;
  materialEnviadoEm?: string;
  anexosInfo?: string[];
  contextoOpcional?: string;
  conceitoPrincipal?: string;
  complementos?: string[];
  trocasUtilizadas?: number;
  trocasDisponiveis?: number;
  operacaoTipo?: string;
  marchas?: string[];
  devolutiva?: any;
  devolutivaOficial?: string;
  dataConclusao?: string;
  emailStatus?: EmailDeliveryStatus;
  emailLockUntil?: string;
  emailAttempts?: number;
  emailLastAttemptAt?: string;
  emailSentAt?: string;
  emailLastError?: string;
  emailMessageId?: string;
  emailRecipient?: string;
  emailTemplateUsed?: string;
}

export type WebhookProcessingStatus =
  | "queued"
  | "enqueue_uncertain"
  | "processing"
  | "retryable"
  | "processed"
  | "not_found";

export interface FACIWebhookLog {
  id: string;
  timestamp: string;
  endpoint: string;
  order_nsu: string;
  transaction_nsu?: string;
  slug?: string;
  eventKey?: string;
  status: string;
  isApproved: boolean;
  codigo?: string;
  rawPayload: any;
  processingStatus?: WebhookProcessingStatus;
  taskGeneration?: number;
  cloudTaskName?: string;
  processingAttempts?: number;
  processingLockUntil?: string;
  lastEnqueuedAt?: string;
  nextReconcileAt?: string;
  lastProcessingError?: string;
  processedAt?: string;
}

export interface FaciSnapshotPayload {
  operations: FACIOperationRecord[];
  webhooks: Array<Omit<FACIWebhookLog, "rawPayload">>;
  studies: FACIEcosystemStudyRecord[];
  migrations: Array<{ version: string; appliedAt?: string }>;
  faciCodigoSeqLastValue: number;
}

export interface WebhookLeaseClaimResult {
  status: "claimed" | "already_processed" | "in_flight" | "not_found";
  log?: FACIWebhookLog;
}

export interface Webhook409ReconcileResult {
  action: "already_finalized" | "active_in_queue" | "worker_in_flight" | "needs_enqueue";
  log: FACIWebhookLog;
}

export interface FACIEcosystemStudyRecord {
  id: string;
  codigoOperacao: string;
  autorizadoEm: string;
  data: string;
  modalidade: "rapido" | "1_marcha" | "2_marchas" | "3_marchas";
  modalidadeNome: string;
  operacaoTipo: "escolha" | "d8" | "tanto_faz";
  marchasEmpregadas: string[];
  trocasUtilizadas: number;
  trocasDisponiveis: number;
  pontosEmergentesQtd: number;
  pontosEmergentesTitulos?: string[];
  caracteristicasOperacionais: {
    tempoExecucaoMs?: number;
    extensaoMateriaCaracteres: number;
    possuiAnexos: boolean;
    qtdAnexos: number;
    tiposAnexos: string[];
    operador: string;
    grauEstabilidadeLambda?: string;
    invarianteIdentificada?: string;
  };
  observacaoEstudo?: string;
}

export type FaciStorageMode = "postgres" | "local_dev" | "unconfigured_fail_closed";

export interface FaciStoreConnectivityReport {
  mode: FaciStorageMode;
  configured: boolean;
  connected: boolean;
  migrationsApplied: boolean;
  failClosedActive: boolean;
  connectionType: "database_url" | "cloudsql_unix_socket" | "pg_tcp" | "local_json" | "none";
  latencyMs?: number;
  detail: string;
}

export interface EmailLeaseClaimResult {
  status: "claimed" | "already_sent" | "in_flight" | "not_approved" | "not_found" | "invalid_email";
  operacao?: FACIOperationRecord;
  error?: string;
}

export interface CreateOperationInput {
  modalidade: FACIOperationRecord["modalidade"];
  modalidadeNome: string;
  valor: number;
  expectedAmountCentavos: number;
  pagamento: FACIPaymentState;
  estado: FACIOperationState;
  origem: "ONLINE_INFINITEPAY" | "MANUAL";
  metodoPagamento?: string;
  order_nsu: string;
  transaction_nsu?: string;
  slug?: string;
  createdAt: string;
  paidAt?: string;
  clienteNome?: string;
  clienteEmail?: string;
  observacao?: string;
  operador: FACIOperationRecord["operador"];
  conceitoPrincipal?: string;
  complementos?: string[];
  trocasDisponiveis?: number;
  trocasUtilizadas?: number;
  emailStatus?: EmailDeliveryStatus;
  emailAttempts?: number;
  emailTemplateUsed?: string;
}

export interface ConfirmPaymentParams {
  orderNsu?: string;
  codigo?: string;
  transactionNsu?: string;
  slug?: string;
  paidAmountCentavos?: number;
  metodoPagamento?: string;
  receiptUrl?: string;
  source: "WEBHOOK" | "MANUAL_CHECK" | "ADMIN" | "PAYMENT_CHECK";
  observacao?: string;
}

export interface ConfirmPaymentResult {
  success: boolean;
  operacao?: FACIOperationRecord;
  error?: string;
  alreadyApproved?: boolean;
}

export interface FaciStore {
  readonly mode: FaciStorageMode;
  readonly isDurable: boolean;
  init(): Promise<void>;
  close(): Promise<void>;
  checkConnectivity(): Promise<FaciStoreConnectivityReport>;
  createOperation(input: CreateOperationInput): Promise<FACIOperationRecord>;
  getOperationByCode(codigo: string): Promise<FACIOperationRecord | null>;
  getOperationByOrderNsu(orderNsu: string): Promise<FACIOperationRecord | null>;
  updateOperation(
    codigo: string,
    patch: Partial<FACIOperationRecord>
  ): Promise<FACIOperationRecord | null>;
  listOperations(): Promise<FACIOperationRecord[]>;
  confirmPayment(params: ConfirmPaymentParams): Promise<ConfirmPaymentResult>;
  recordWebhookEventIfNew(
    entry: FACIWebhookLog,
    options?: { useWebhookPool?: boolean }
  ): Promise<{ inserted: boolean; log: FACIWebhookLog }>;
  getOperationByOrderNsuFast?(orderNsu: string): Promise<FACIOperationRecord | null>;
  updateOperationFast?(
    codigo: string,
    patch: Partial<FACIOperationRecord>
  ): Promise<FACIOperationRecord | null>;
  reconcileWebhookTaskAfter409OrUncertain(params: {
    eventKey: string;
    cloudTaskActive: boolean;
    taskName?: string;
    errorMsg?: string;
    incrementGenerationOnTombstone: boolean;
    useWebhookPool?: boolean;
  }): Promise<Webhook409ReconcileResult>;
  markWebhookEnqueueOutcome(params: {
    eventKey: string;
    processingStatus: WebhookProcessingStatus;
    cloudTaskName?: string;
    lastError?: string | null;
    useWebhookPool?: boolean;
  }): Promise<FACIWebhookLog | null>;
  claimWebhookProcessingLease(params: {
    eventKey: string;
    leaseMs?: number;
  }): Promise<WebhookLeaseClaimResult>;
  completeWebhookProcessingLease(params: {
    eventKey: string;
    status: "processed" | "retryable" | "not_found";
    isApproved?: boolean;
    error?: string | null;
    nextReconcileDelayMs?: number;
  }): Promise<FACIWebhookLog | null>;
  withReconciliationLock<T>(
    lockId: number,
    fn: () => Promise<T>
  ): Promise<{ acquired: boolean; result?: T }>;
  listPendingWebhooksForReconciliation(params?: {
    limit?: number;
    staleQueuedMs?: number;
  }): Promise<FACIWebhookLog[]>;
  listPendingOnlineOperationsForReconciliation(params?: {
    limit?: number;
    minAgeMs?: number;
    maxAgeHours?: number;
  }): Promise<FACIOperationRecord[]>;
  listPendingEmailsForReconciliation(limit?: number): Promise<FACIOperationRecord[]>;
  markWebhookApproved(orderNsu: string, eventKey?: string): Promise<void>;
  listWebhookLogs(limit?: number): Promise<FACIWebhookLog[]>;
  claimPostPaymentEmailLease(params: {
    codigo: string;
    isValidEmail: (email: unknown) => boolean;
    templateKey: string;
    leaseMs?: number;
  }): Promise<EmailLeaseClaimResult>;
  failPostPaymentEmailWithoutLease(params: {
    codigo: string;
    templateKey: string;
    recipient: string;
    error: string;
  }): Promise<FACIOperationRecord | null>;
  completePostPaymentEmailLease(params: {
    codigo: string;
    success: boolean;
    messageId?: string;
    error?: string;
  }): Promise<FACIOperationRecord | null>;
  listEcosystemStudies(): Promise<FACIEcosystemStudyRecord[]>;
  createEcosystemStudy(study: FACIEcosystemStudyRecord): Promise<FACIEcosystemStudyRecord>;
  deleteEcosystemStudy(id: string): Promise<boolean>;
  exportMinimizedSnapshotData(): Promise<FaciSnapshotPayload>;
  getCounters(): Promise<{
    totalOperations: number;
    totalWebhooks: number;
    totalStudies: number;
    nextCounterEstimate: number;
  }>;
}

export class StoreUnavailableError extends Error {
  readonly code = "PERSISTENT_STORE_UNAVAILABLE";
  readonly httpStatus = 503;

  constructor(
    message = "Persistência durável obrigatória indisponível no momento. Operação comercial bloqueada por segurança."
  ) {
    super(message);
    this.name = "StoreUnavailableError";
  }
}

export interface PostgresPoolLike {
  query<T = any>(text: string, values?: any[]): Promise<{ rows: T[]; rowCount: number | null }>;
  connect(): Promise<PoolClientLike>;
  end(): Promise<void>;
  on?(event: string, listener: (...args: any[]) => void): void;
}

export interface PoolClientLike {
  query<T = any>(text: string, values?: any[]): Promise<{ rows: T[]; rowCount: number | null }>;
  release(err?: Error | boolean): void;
}

export interface ResolvedPostgresConfig {
  configured: boolean;
  connectionType: "database_url" | "cloudsql_unix_socket" | "pg_tcp" | "none";
  poolConfig: PoolConfig | null;
  webhookPoolConfig: PoolConfig | null;
  missingVars: string[];
}

export function normalizeFaciCode(input: string): string {
  const cleaned = (input || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!cleaned) return "";
  if (!cleaned.startsWith("#")) {
    if (cleaned.startsWith("FACI-") || cleaned.startsWith("FACI#") || cleaned.startsWith("FACI")) {
      const num = cleaned.replace(/^FACI[-#]?/, "");
      return `#F${num.padStart(4, "0")}`;
    }
    if (cleaned.startsWith("F") && /^\d+$/.test(cleaned.slice(1))) {
      return `#F${cleaned.slice(1).padStart(4, "0")}`;
    }
    if (/^\d+$/.test(cleaned)) {
      return `#F${cleaned.padStart(4, "0")}`;
    }
    return `#${cleaned}`;
  }
  return cleaned;
}

function buildSslConfigFromEnv(rawUrl?: string): PoolConfig["ssl"] {
  const mode = (process.env.PG_SSL_MODE || process.env.DATABASE_SSL || "").trim().toLowerCase();
  if (mode === "disable" || mode === "false" || mode === "0") {
    return false;
  }

  const caPath = (process.env.PG_SSL_CA_PATH || process.env.PGSSLROOTCERT || "").trim();
  const caInline = (process.env.PG_SSL_CA || "").trim();
  let ca: string | undefined;
  if (caInline) {
    ca = caInline.replace(/\\n/g, "\n");
  } else if (caPath && fs.existsSync(caPath)) {
    ca = fs.readFileSync(caPath, "utf-8");
  }

  if (mode === "verify-full") {
    return ca ? { rejectUnauthorized: true, ca } : { rejectUnauthorized: true };
  }
  if (mode === "require" || mode === "no-verify") {
    return ca
      ? { rejectUnauthorized: process.env.PG_SSL_REJECT_UNAUTHORIZED !== "false", ca }
      : { rejectUnauthorized: process.env.PG_SSL_REJECT_UNAUTHORIZED === "true" };
  }

  if (rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      const sslParam = (parsed.searchParams.get("sslmode") || "").toLowerCase();
      if (sslParam === "disable") return false;
      if (sslParam === "require" || sslParam === "verify-ca" || sslParam === "verify-full") {
        return ca
          ? { rejectUnauthorized: sslParam === "verify-full", ca }
          : { rejectUnauthorized: sslParam === "verify-full" };
      }
      if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
        return false;
      }
    } catch {
      // ignora erro de parse; segue padrão seguro abaixo
    }
  }

  return undefined;
}

export function resolvePostgresConfigFromEnv(): ResolvedPostgresConfig {
  const max = Number(process.env.PG_POOL_MAX) || 10;
  const idleTimeoutMillis = Number(process.env.PG_IDLE_TIMEOUT_MS) || 30000;
  const connectionTimeoutMillis = Number(process.env.PG_CONNECTION_TIMEOUT_MS) || 20000;
  const statementTimeout = Number(process.env.PG_STATEMENT_TIMEOUT_MS) || 15000;

  // Webhook fast-fail pool: bounded strictly between 3000ms and 5000ms (default 4000ms)
  const rawWhConnTimeout = Number(process.env.PG_WEBHOOK_CONNECTION_TIMEOUT_MS) || 4000;
  const webhookConnectionTimeoutMillis = Math.max(3000, Math.min(5000, rawWhConnTimeout));
  const webhookStatementTimeout = Number(process.env.PG_WEBHOOK_STATEMENT_TIMEOUT_MS) || 1500;
  const webhookPoolMax = Number(process.env.PG_WEBHOOK_POOL_MAX) || 5;

  const instanceConnectionName = (
    process.env.CLOUD_SQL_CONNECTION_NAME ||
    process.env.INSTANCE_CONNECTION_NAME ||
    ""
  ).trim();
  const rawHost = (process.env.SQL_HOST || process.env.PGHOST || "").trim();
  const user = (process.env.SQL_USER || process.env.PGUSER || "").trim();
  const password = process.env.SQL_PASSWORD ?? process.env.PGPASSWORD ?? "";
  const database = (process.env.SQL_DB_NAME || process.env.PGDATABASE || "").trim();
  const port = Number(process.env.SQL_PORT || process.env.PGPORT) || 5432;
  const useIamAuth = (process.env.PG_IAM_AUTH || "").trim().toLowerCase() === "true";

  // Priority 1: Unix domain socket (AI Studio /app/cloudsql/... or Cloud Run /cloudsql/...)
  if (instanceConnectionName || rawHost.startsWith("/")) {
    let socketHost = rawHost.startsWith("/")
      ? rawHost
      : `/cloudsql/${instanceConnectionName}`;
    if (!fs.existsSync(socketHost)) {
      if (rawHost.startsWith("/app/cloudsql/")) {
        const stdCloudRunPath = `/cloudsql/${rawHost.slice("/app/cloudsql/".length)}`;
        if (fs.existsSync(stdCloudRunPath)) socketHost = stdCloudRunPath;
      } else if (rawHost.startsWith("/cloudsql/")) {
        const aiStudioPath = `/app/cloudsql/${rawHost.slice("/cloudsql/".length)}`;
        if (fs.existsSync(aiStudioPath)) socketHost = aiStudioPath;
      } else if (instanceConnectionName) {
        const aiStudioPath = `/app/cloudsql/${instanceConnectionName}`;
        if (fs.existsSync(aiStudioPath)) socketHost = aiStudioPath;
      }
    }
    const missingVars: string[] = [];
    if (!database) missingVars.push("SQL_DB_NAME (ou PGDATABASE)");
    if (!user) missingVars.push("SQL_USER (ou PGUSER)");
    if (!password && !useIamAuth) missingVars.push("SQL_PASSWORD (ou PGPASSWORD)");

    if (missingVars.length > 0) {
      return {
        configured: false,
        connectionType: "cloudsql_unix_socket",
        poolConfig: null,
        webhookPoolConfig: null,
        missingVars,
      };
    }

    const baseSocketConfig: PoolConfig = {
      host: socketHost,
      user,
      ...(password ? { password } : {}),
      database,
      ssl: false, // Transporte criptografado pelo Cloud SQL Auth Proxy local via Unix socket
      idleTimeoutMillis,
    };

    return {
      configured: true,
      connectionType: "cloudsql_unix_socket",
      poolConfig: {
        ...baseSocketConfig,
        max,
        connectionTimeoutMillis,
        statement_timeout: statementTimeout,
      },
      webhookPoolConfig: {
        ...baseSocketConfig,
        max: webhookPoolMax,
        connectionTimeoutMillis: webhookConnectionTimeoutMillis,
        statement_timeout: webhookStatementTimeout,
      },
      missingVars: [],
    };
  }

  const databaseUrl = (process.env.DATABASE_URL || "").trim();
  if (databaseUrl) {
    const ssl = buildSslConfigFromEnv(databaseUrl);
    const baseUrlConfig: PoolConfig = {
      connectionString: databaseUrl,
      ...(ssl !== undefined ? { ssl } : {}),
      idleTimeoutMillis,
    };
    return {
      configured: true,
      connectionType: "database_url",
      poolConfig: {
        ...baseUrlConfig,
        max,
        connectionTimeoutMillis,
        statement_timeout: statementTimeout,
      },
      webhookPoolConfig: {
        ...baseUrlConfig,
        max: webhookPoolMax,
        connectionTimeoutMillis: webhookConnectionTimeoutMillis,
        statement_timeout: webhookStatementTimeout,
      },
      missingVars: [],
    };
  }

  if (rawHost || database || user) {
    const missingVars: string[] = [];
    if (!rawHost) missingVars.push("SQL_HOST (ou PGHOST / DATABASE_URL)");
    if (!database) missingVars.push("SQL_DB_NAME (ou PGDATABASE)");
    if (!user) missingVars.push("SQL_USER (ou PGUSER)");
    if (!password && !useIamAuth) missingVars.push("SQL_PASSWORD (ou PGPASSWORD)");

    if (missingVars.length > 0) {
      return {
        configured: false,
        connectionType: "pg_tcp",
        poolConfig: null,
        webhookPoolConfig: null,
        missingVars,
      };
    }

    const ssl = buildSslConfigFromEnv();
    const baseTcpConfig: PoolConfig = {
      host: rawHost,
      port,
      user,
      ...(password ? { password } : {}),
      database,
      ...(ssl !== undefined ? { ssl } : {}),
      idleTimeoutMillis,
    };
    return {
      configured: true,
      connectionType: "pg_tcp",
      poolConfig: {
        ...baseTcpConfig,
        max,
        connectionTimeoutMillis,
        statement_timeout: statementTimeout,
      },
      webhookPoolConfig: {
        ...baseTcpConfig,
        max: webhookPoolMax,
        connectionTimeoutMillis: webhookConnectionTimeoutMillis,
        statement_timeout: webhookStatementTimeout,
      },
      missingVars: [],
    };
  }

  return {
    configured: false,
    connectionType: "none",
    poolConfig: null,
    webhookPoolConfig: null,
    missingVars: ["SQL_HOST + SQL_DB_NAME + SQL_USER + SQL_PASSWORD (ou DATABASE_URL)"],
  };
}

function parseJsonColumn<T>(val: unknown, fallback: T): T {
  if (val === null || val === undefined) return fallback;
  if (typeof val === "string") {
    try {
      return JSON.parse(val) as T;
    } catch {
      return fallback;
    }
  }
  return val as T;
}

function toIsoStringOrUndefined(val: unknown): string | undefined {
  if (!val) return undefined;
  if (val instanceof Date) return val.toISOString();
  if (typeof val === "string") return val;
  return undefined;
}

function mapRowToOperation(row: any): FACIOperationRecord {
  const op: FACIOperationRecord = {
    codigo: row.codigo,
    modalidade: row.modalidade,
    modalidadeNome: row.modalidade_nome,
    valor: Number(row.valor),
    expectedAmountCentavos:
      row.expected_amount_centavos !== null && row.expected_amount_centavos !== undefined
        ? Number(row.expected_amount_centavos)
        : undefined,
    paidAmountCentavos:
      row.paid_amount_centavos !== null && row.paid_amount_centavos !== undefined
        ? Number(row.paid_amount_centavos)
        : undefined,
    pagamento: row.pagamento,
    estado: row.estado,
    origem: row.origem || undefined,
    metodoPagamento: row.metodo_pagamento || undefined,
    order_nsu: row.order_nsu,
    transaction_nsu: row.transaction_nsu || undefined,
    slug: row.slug || undefined,
    paymentVerifiedAt: toIsoStringOrUndefined(row.payment_verified_at),
    paymentVerificationSource: row.payment_verification_source || undefined,
    receipt_url: row.receipt_url || undefined,
    checkoutUrl: row.checkout_url || undefined,
    createdAt:
      row.created_at_label ||
      (row.created_at instanceof Date ? row.created_at.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }) : String(row.created_at || "")),
    paidAt: row.paid_at || undefined,
    clienteNome: row.cliente_nome || undefined,
    clienteEmail: row.cliente_email || undefined,
    observacao: row.observacao || undefined,
    operador: row.operador || "HUMANO",
    materia: row.materia || undefined,
    materiaCliente: row.materia_cliente || undefined,
    materialEnviadoEm: row.material_enviado_em || undefined,
    anexosInfo: parseJsonColumn<string[] | undefined>(row.anexos_info, undefined),
    contextoOpcional: row.contexto_opcional || undefined,
    conceitoPrincipal: row.conceito_principal || undefined,
    complementos: parseJsonColumn<string[] | undefined>(row.complementos, undefined),
    trocasUtilizadas:
      row.trocas_utilizadas !== null && row.trocas_utilizadas !== undefined
        ? Number(row.trocas_utilizadas)
        : 0,
    trocasDisponiveis:
      row.trocas_disponiveis !== null && row.trocas_disponiveis !== undefined
        ? Number(row.trocas_disponiveis)
        : 1,
    operacaoTipo: row.operacao_tipo || undefined,
    marchas: parseJsonColumn<string[] | undefined>(row.marchas, undefined),
    devolutiva: parseJsonColumn<any>(row.devolutiva, undefined),
    devolutivaOficial: row.devolutiva_oficial || undefined,
    dataConclusao: row.data_conclusao || undefined,
    emailStatus: row.email_status || "pending_payment",
    emailLockUntil: toIsoStringOrUndefined(row.email_lock_until),
    emailAttempts:
      row.email_attempts !== null && row.email_attempts !== undefined
        ? Number(row.email_attempts)
        : 0,
    emailLastAttemptAt: toIsoStringOrUndefined(row.email_last_attempt_at),
    emailSentAt: toIsoStringOrUndefined(row.email_sent_at),
    emailMessageId: row.email_message_id || undefined,
    emailLastError: row.email_last_error || undefined,
    emailRecipient: row.email_recipient || undefined,
    emailTemplateUsed: row.email_template_used || undefined,
  };
  return op;
}

function mapRowToWebhook(row: any): FACIWebhookLog {
  return {
    id: row.id,
    timestamp: toIsoStringOrUndefined(row.created_at) || new Date().toISOString(),
    endpoint: row.endpoint,
    order_nsu: row.order_nsu,
    transaction_nsu: row.transaction_nsu || undefined,
    slug: row.slug || undefined,
    eventKey: row.event_key,
    status: row.status,
    isApproved: Boolean(row.is_approved),
    codigo: row.codigo || undefined,
    rawPayload: parseJsonColumn<any>(row.raw_payload, {}),
    processingStatus: (row.processing_status as WebhookProcessingStatus) || undefined,
    taskGeneration:
      row.task_generation !== null && row.task_generation !== undefined
        ? Number(row.task_generation)
        : 1,
    cloudTaskName: row.cloud_task_name || undefined,
    processingAttempts:
      row.processing_attempts !== null && row.processing_attempts !== undefined
        ? Number(row.processing_attempts)
        : 0,
    processingLockUntil: toIsoStringOrUndefined(row.processing_lock_until),
    lastEnqueuedAt: toIsoStringOrUndefined(row.last_enqueued_at),
    nextReconcileAt: toIsoStringOrUndefined(row.next_reconcile_at),
    lastProcessingError: row.last_processing_error || undefined,
    processedAt: toIsoStringOrUndefined(row.processed_at),
  };
}

function mapRowToStudy(row: any): FACIEcosystemStudyRecord {
  return {
    id: row.id,
    codigoOperacao: row.codigo_operacao,
    autorizadoEm: row.autorizado_em,
    data: row.data_label,
    modalidade: row.modalidade,
    modalidadeNome: row.modalidade_nome,
    operacaoTipo: row.operacao_tipo,
    marchasEmpregadas: parseJsonColumn<string[]>(row.marchas_empregadas, []),
    trocasUtilizadas: Number(row.trocas_utilizadas || 0),
    trocasDisponiveis: Number(row.trocas_disponiveis || 1),
    pontosEmergentesQtd: Number(row.pontos_emergentes_qtd || 3),
    pontosEmergentesTitulos: parseJsonColumn<string[] | undefined>(
      row.pontos_emergentes_titulos,
      undefined
    ),
    caracteristicasOperacionais: parseJsonColumn<any>(row.caracteristicas_operacionais, {}),
    observacaoEstudo: row.observacao_estudo || undefined,
  };
}

export class PostgresFaciStore implements FaciStore {
  readonly mode: FaciStorageMode = "postgres";
  readonly isDurable = true;

  private readonly pool: PostgresPoolLike;
  private readonly webhookPool: PostgresPoolLike;
  private readonly ownsWebhookPool: boolean;
  private readonly connectionType: ResolvedPostgresConfig["connectionType"];
  private readonly autoMigrate: boolean;
  private readonly migrationsDir: string;
  private schemaReady = false;
  private initInFlight: Promise<void> | null = null;

  constructor(options: {
    pool?: PostgresPoolLike;
    webhookPool?: PostgresPoolLike;
    poolConfig?: PoolConfig;
    webhookPoolConfig?: PoolConfig;
    connectionType?: ResolvedPostgresConfig["connectionType"];
    autoMigrate?: boolean;
    migrationsDir?: string;
  }) {
    if (options.pool) {
      this.pool = options.pool;
    } else if (options.poolConfig) {
      const pgPool = new Pool(options.poolConfig);
      pgPool.on("error", (err) => {
        console.error("[FaciStore PG Pool] Erro em cliente ocioso do pool:", err?.message || err);
      });
      this.pool = pgPool;
    } else {
      throw new Error("PostgresFaciStore requer pool ou poolConfig.");
    }

    if (options.webhookPool) {
      this.webhookPool = options.webhookPool;
      this.ownsWebhookPool = false;
    } else if (options.webhookPoolConfig) {
      const whPool = new Pool(options.webhookPoolConfig);
      whPool.on("error", (err) => {
        console.error("[FaciStore PG Webhook Pool] Erro em cliente ocioso:", err?.message || err);
      });
      this.webhookPool = whPool;
      this.ownsWebhookPool = true;
    } else {
      this.webhookPool = this.pool;
      this.ownsWebhookPool = false;
    }

    this.connectionType = options.connectionType || "database_url";
    const explicitAutoMigrate = (process.env.FACI_DB_AUTO_MIGRATE || "").trim().toLowerCase();
    const isProd = (process.env.NODE_ENV || "").trim().toLowerCase() === "production";
    const separatedAdminUser =
      Boolean(process.env.SQL_ADMIN_USER && process.env.SQL_USER) &&
      process.env.SQL_ADMIN_USER !== process.env.SQL_USER;
    this.autoMigrate =
      options.autoMigrate !== undefined
        ? options.autoMigrate
        : explicitAutoMigrate
          ? explicitAutoMigrate === "true"
          : !isProd && !separatedAdminUser;

    this.migrationsDir =
      options.migrationsDir || path.resolve(process.cwd(), "migrations");
  }

  private isTransientPgConnectionError(err: any): boolean {
    if (!err || err instanceof StoreUnavailableError) return false;
    const code = String(err?.code || "").trim().toUpperCase();
    const transientCodes = new Set([
      "ECONNRESET",
      "ECONNREFUSED",
      "ETIMEDOUT",
      "EPIPE",
      "57P01", // admin_shutdown
      "57P02", // crash_shutdown
      "57P03", // cannot_connect_now (e.g. waking from scale-to-zero)
      "08000", // connection_exception
      "08003", // connection_does_not_exist
      "08006", // connection_failure
    ]);
    if (code && transientCodes.has(code)) return true;

    const msg = String(err?.message || "").toLowerCase();
    return (
      msg.includes("connection terminated unexpectedly") ||
      msg.includes("connection terminated") ||
      msg.includes("client has encountered a connection error") ||
      msg.includes("the database system is starting up") ||
      msg.includes("terminating connection due to administrator command") ||
      msg.includes("socket hang up") ||
      msg.includes("timeout expired")
    );
  }

  private async sleepBoundedJitter(baseMs: number): Promise<void> {
    const jitter = Math.floor(Math.random() * 250);
    await new Promise((resolve) => setTimeout(resolve, baseMs + jitter));
  }

  private async queryPoolWithTransientRetry<T = any>(
    targetPool: PostgresPoolLike,
    text: string,
    values?: any[],
    maxAttempts = 3
  ): Promise<{ rows: T[]; rowCount: number | null }> {
    let lastErr: any;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        return await targetPool.query<T>(text, values);
      } catch (err: any) {
        lastErr = err;
        if (!this.isTransientPgConnectionError(err) || attempt >= maxAttempts) {
          throw err;
        }
        await this.sleepBoundedJitter(500 * attempt);
      }
    }
    throw lastErr;
  }

  private translateDbError(context: string, err: any): never {
    const code = err?.code;
    const message = err?.message || String(err);
    console.error(`[FaciStore PG Error] (${context}):`, code || "", message);
    throw new StoreUnavailableError(
      "Banco de dados PostgreSQL indisponível ou não inicializado para concluir a operação."
    );
  }

  async init(): Promise<void> {
    await this.ensureSchemaReady();
  }

  private async ensureSchemaReady(useWebhookPool = false): Promise<void> {
    if (this.schemaReady) return;
    if (this.initInFlight) return this.initInFlight;

    const targetPool = useWebhookPool ? this.webhookPool : this.pool;
    this.initInFlight = (async () => {
      const maxAttempts = 3;
      try {
        for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
          let client: PoolClientLike | null = null;
          let inMigrationTx = false;
          let shouldDestroyClient = false;
          try {
            client = await targetPool.connect();
            const tblRes = await client.query<{
              ops: string | null;
              wh: string | null;
              mig: string | null;
            }>(
              `SELECT
                to_regclass('public.faci_operations') AS ops,
                to_regclass('public.faci_webhook_events') AS wh,
                to_regclass('public.faci_schema_migrations') AS mig`
            );
            const tablesExist = Boolean(
              tblRes.rows[0]?.ops && tblRes.rows[0]?.wh && tblRes.rows[0]?.mig
            );

            if (tablesExist) {
              const migRes = await client.query<{ version: string }>(
                "SELECT version FROM faci_schema_migrations WHERE version = ANY($1::text[])",
                [["001_faci_post_payment", "002_webhook_async_processing"]]
              );
              const appliedSet = new Set(migRes.rows.map((r) => r.version));
              if (
                appliedSet.has("001_faci_post_payment") &&
                appliedSet.has("002_webhook_async_processing")
              ) {
                this.schemaReady = true;
                return;
              }
            }

            if (!this.autoMigrate) {
              throw new StoreUnavailableError(
                "Schema PostgreSQL ainda não aplicado (001/002) e FACI_DB_AUTO_MIGRATE=false."
              );
            }

            const migrationFiles = [
              { version: "001_faci_post_payment", file: "001_faci_post_payment.up.sql" },
              { version: "002_webhook_async_processing", file: "002_webhook_async_processing.up.sql" },
            ];

            await client.query("BEGIN");
            inMigrationTx = true;
            try {
              await client.query("SELECT pg_advisory_xact_lock(78642026)");
              for (const mig of migrationFiles) {
                const upPath = path.join(this.migrationsDir, mig.file);
                if (!fs.existsSync(upPath)) {
                  throw new StoreUnavailableError(`Arquivo de migração ${mig.file} não encontrado.`);
                }
                const sql = fs.readFileSync(upPath, "utf-8");
                await client.query(sql);
                await client.query(
                  `INSERT INTO faci_schema_migrations (version)
                   VALUES ($1)
                   ON CONFLICT (version) DO NOTHING`,
                  [mig.version]
                );
              }
              await client.query("COMMIT");
              inMigrationTx = false;
              this.schemaReady = true;
              console.log(
                "[FaciStore PG] Migrações 001 e 002 verificadas/aplicadas com sucesso."
              );
              return;
            } catch (migErr) {
              if (inMigrationTx) {
                await client.query("ROLLBACK").catch(() => {});
              }
              throw migErr;
            }
          } catch (err: any) {
            if (err instanceof StoreUnavailableError) throw err;
            const transient = this.isTransientPgConnectionError(err);
            shouldDestroyClient = transient;
            if (transient && attempt < maxAttempts) {
              console.warn(
                `[FaciStore PG] Conexão transitória interrompida em ensureSchemaReady (tentativa ${attempt}/${maxAttempts}; aguardando instância despertar):`,
                err?.message || err
              );
              await this.sleepBoundedJitter(550 * attempt);
              continue;
            }
            this.translateDbError("ensureSchemaReady", err);
          } finally {
            if (client) {
              try {
                if (shouldDestroyClient) {
                  client.release(true);
                } else {
                  client.release();
                }
              } catch {
                // ignora erro de descarte de conexão já encerrada
              }
            }
          }
        }
      } finally {
        this.initInFlight = null;
      }
    })();

    return this.initInFlight;
  }

  async close(): Promise<void> {
    if (this.ownsWebhookPool && this.webhookPool !== this.pool) {
      await Promise.allSettled([this.pool.end(), this.webhookPool.end()]);
      return;
    }
    await this.pool.end();
  }

  async checkConnectivity(): Promise<FaciStoreConnectivityReport> {
    const start = Date.now();
    try {
      await this.queryPoolWithTransientRetry(this.pool, "SELECT 1");
      const tblRes = await this.queryPoolWithTransientRetry<{
        ops: string | null;
        wh: string | null;
        mig: string | null;
      }>(
        this.pool,
        `SELECT
          to_regclass('public.faci_operations') AS ops,
          to_regclass('public.faci_webhook_events') AS wh,
          to_regclass('public.faci_schema_migrations') AS mig`
      );
      const row = tblRes.rows[0];
      const tablesExist = Boolean(row?.ops && row?.wh && row?.mig);
      let migrationsApplied = false;
      if (tablesExist) {
        const migRes = await this.queryPoolWithTransientRetry<{ version: string }>(
          this.pool,
          "SELECT version FROM faci_schema_migrations WHERE version = ANY($1::text[])",
          [["001_faci_post_payment", "002_webhook_async_processing"]]
        );
        const applied = new Set(migRes.rows.map((r) => r.version));
        migrationsApplied =
          applied.has("001_faci_post_payment") &&
          applied.has("002_webhook_async_processing");
      }
      return {
        mode: "postgres",
        configured: true,
        connected: true,
        migrationsApplied,
        failClosedActive: false,
        connectionType: this.connectionType,
        latencyMs: Date.now() - start,
        detail: migrationsApplied
          ? "PostgreSQL conectado com migrações 001 e 002 aplicadas."
          : "PostgreSQL conectado, mas migrações 001/002 ainda pendentes.",
      };
    } catch (err: any) {
      console.error("[FaciStore PG Connectivity Check Failed]:", err?.message || err);
      return {
        mode: "postgres",
        configured: true,
        connected: false,
        migrationsApplied: false,
        failClosedActive: true,
        connectionType: this.connectionType,
        latencyMs: Date.now() - start,
        detail: "PostgreSQL configurado, porém inacessível no momento (fail-closed ativo).",
      };
    }
  }

  private async withTx<T>(
    fn: (client: PoolClientLike) => Promise<T>,
    context: string,
    useWebhookPool = false
  ): Promise<T> {
    await this.ensureSchemaReady(useWebhookPool);
    const targetPool = useWebhookPool ? this.webhookPool : this.pool;
    const maxConnectAttempts = 3;
    let client: PoolClientLike | null = null;
    let begun = false;
    let destroyClient = false;

    try {
      for (let attempt = 1; attempt <= maxConnectAttempts; attempt += 1) {
        try {
          client = await targetPool.connect();
          await client.query("BEGIN");
          begun = true;
          break;
        } catch (connErr: any) {
          const transient = this.isTransientPgConnectionError(connErr);
          if (client) {
            try {
              client.release(transient ? true : undefined);
            } catch {
              // ignora falha ao liberar socket encerrado
            }
            client = null;
          }
          if (!transient || attempt >= maxConnectAttempts) {
            throw connErr;
          }
          await this.sleepBoundedJitter(500 * attempt);
        }
      }

      const res = await fn(client!);
      await client!.query("COMMIT");
      return res;
    } catch (err: any) {
      destroyClient = this.isTransientPgConnectionError(err);
      if (client && begun) {
        await client.query("ROLLBACK").catch(() => {});
      }
      if (err instanceof StoreUnavailableError) throw err;
      this.translateDbError(context, err);
    } finally {
      if (client) {
        try {
          client.release(destroyClient ? true : undefined);
        } catch {
          // ignora erro ao encerrar socket já fechado
        }
      }
    }
  }

  async createOperation(input: CreateOperationInput): Promise<FACIOperationRecord> {
    return this.withTx(async (client) => {
      const seqRes = await client.query<{ seq: string }>(
        "SELECT nextval('faci_codigo_seq')::text AS seq"
      );
      const seqNum = Number(seqRes.rows[0]?.seq || 1);
      const codigo = `#F${String(seqNum).padStart(4, "0")}`;

      const insertRes = await client.query(
        `INSERT INTO faci_operations (
          codigo, order_nsu, modalidade, modalidade_nome, valor, expected_amount_centavos,
          pagamento, estado, origem, metodo_pagamento, transaction_nsu, slug,
          created_at_label, paid_at, cliente_nome, cliente_email, observacao, operador,
          conceito_principal, complementos, trocas_disponiveis, trocas_utilizadas,
          email_status, email_attempts, email_template_used
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11, $12,
          $13, $14, $15, $16, $17, $18,
          $19, $20::jsonb, $21, $22,
          $23, $24, $25
        )
        RETURNING *`,
        [
          codigo,
          input.order_nsu,
          input.modalidade,
          input.modalidadeNome,
          Math.round(input.valor),
          Math.round(input.expectedAmountCentavos),
          input.pagamento,
          input.estado,
          input.origem,
          input.metodoPagamento || null,
          input.transaction_nsu || null,
          input.slug || null,
          input.createdAt,
          input.paidAt || null,
          input.clienteNome || null,
          input.clienteEmail || null,
          input.observacao || null,
          input.operador,
          input.conceitoPrincipal || null,
          input.complementos ? JSON.stringify(input.complementos) : null,
          input.trocasDisponiveis ?? 1,
          input.trocasUtilizadas ?? 0,
          input.emailStatus || "pending_payment",
          input.emailAttempts ?? 0,
          input.emailTemplateUsed || null,
        ]
      );
      return mapRowToOperation(insertRes.rows[0]);
    }, "createOperation");
  }

  async getOperationByCode(codigo: string): Promise<FACIOperationRecord | null> {
    await this.ensureSchemaReady();
    const norm = normalizeFaciCode(codigo);
    if (!norm) return null;
    try {
      const res = await this.queryPoolWithTransientRetry(
        this.pool,
        "SELECT * FROM faci_operations WHERE codigo = $1 LIMIT 1",
        [norm]
      );
      return res.rows[0] ? mapRowToOperation(res.rows[0]) : null;
    } catch (err) {
      this.translateDbError("getOperationByCode", err);
    }
  }

  async getOperationByOrderNsu(orderNsu: string): Promise<FACIOperationRecord | null> {
    await this.ensureSchemaReady();
    const clean = (orderNsu || "").trim();
    if (!clean) return null;
    try {
      const res = await this.queryPoolWithTransientRetry(
        this.pool,
        "SELECT * FROM faci_operations WHERE order_nsu = $1 LIMIT 1",
        [clean]
      );
      return res.rows[0] ? mapRowToOperation(res.rows[0]) : null;
    } catch (err) {
      this.translateDbError("getOperationByOrderNsu", err);
    }
  }

  async updateOperation(
    codigo: string,
    patch: Partial<FACIOperationRecord>
  ): Promise<FACIOperationRecord | null> {
    const norm = normalizeFaciCode(codigo);
    if (!norm) return null;

    const columnMap: Array<[keyof FACIOperationRecord, string, boolean?]> = [
      ["modalidade", "modalidade"],
      ["modalidadeNome", "modalidade_nome"],
      ["valor", "valor"],
      ["expectedAmountCentavos", "expected_amount_centavos"],
      ["paidAmountCentavos", "paid_amount_centavos"],
      ["pagamento", "pagamento"],
      ["estado", "estado"],
      ["origem", "origem"],
      ["metodoPagamento", "metodo_pagamento"],
      ["transaction_nsu", "transaction_nsu"],
      ["slug", "slug"],
      ["paymentVerifiedAt", "payment_verified_at"],
      ["paymentVerificationSource", "payment_verification_source"],
      ["receipt_url", "receipt_url"],
      ["checkoutUrl", "checkout_url"],
      ["paidAt", "paid_at"],
      ["clienteNome", "cliente_nome"],
      ["clienteEmail", "cliente_email"],
      ["observacao", "observacao"],
      ["operador", "operador"],
      ["materia", "materia"],
      ["materiaCliente", "materia_cliente"],
      ["materialEnviadoEm", "material_enviado_em"],
      ["anexosInfo", "anexos_info", true],
      ["contextoOpcional", "contexto_opcional"],
      ["conceitoPrincipal", "conceito_principal"],
      ["complementos", "complementos", true],
      ["trocasUtilizadas", "trocas_utilizadas"],
      ["trocasDisponiveis", "trocas_disponiveis"],
      ["operacaoTipo", "operacao_tipo"],
      ["marchas", "marchas", true],
      ["devolutiva", "devolutiva", true],
      ["devolutivaOficial", "devolutiva_oficial"],
      ["dataConclusao", "data_conclusao"],
      ["emailStatus", "email_status"],
      ["emailLockUntil", "email_lock_until"],
      ["emailAttempts", "email_attempts"],
      ["emailLastAttemptAt", "email_last_attempt_at"],
      ["emailSentAt", "email_sent_at"],
      ["emailMessageId", "email_message_id"],
      ["emailLastError", "email_last_error"],
      ["emailRecipient", "email_recipient"],
      ["emailTemplateUsed", "email_template_used"],
    ];

    const assignments: string[] = [];
    const values: any[] = [norm];
    let idx = 2;

    for (const [prop, col, isJson] of columnMap) {
      if (Object.prototype.hasOwnProperty.call(patch, prop)) {
        const rawVal = patch[prop];
        if (isJson) {
          assignments.push(`${col} = $${idx}::jsonb`);
          values.push(rawVal === undefined || rawVal === null ? null : JSON.stringify(rawVal));
        } else {
          assignments.push(`${col} = $${idx}`);
          values.push(rawVal === undefined ? null : rawVal);
        }
        idx += 1;
      }
    }

    if (assignments.length === 0) {
      return this.getOperationByCode(norm);
    }

    assignments.push("updated_at = NOW()");
    await this.ensureSchemaReady();
    try {
      const res = await this.pool.query(
        `UPDATE faci_operations SET ${assignments.join(", ")} WHERE codigo = $1 RETURNING *`,
        values
      );
      return res.rows[0] ? mapRowToOperation(res.rows[0]) : null;
    } catch (err) {
      this.translateDbError("updateOperation", err);
    }
  }

  async listOperations(): Promise<FACIOperationRecord[]> {
    await this.ensureSchemaReady();
    try {
      const res = await this.queryPoolWithTransientRetry(
        this.pool,
        "SELECT * FROM faci_operations ORDER BY created_at DESC, id DESC"
      );
      return res.rows.map(mapRowToOperation);
    } catch (err) {
      this.translateDbError("listOperations", err);
    }
  }

  async confirmPayment(params: ConfirmPaymentParams): Promise<ConfirmPaymentResult> {
    return this.withTx(async (client) => {
      let rowRes: { rows: any[] };
      if (params.codigo) {
        const norm = normalizeFaciCode(params.codigo);
        rowRes = await client.query(
          "SELECT * FROM faci_operations WHERE codigo = $1 FOR UPDATE",
          [norm]
        );
      } else if (params.orderNsu) {
        rowRes = await client.query(
          "SELECT * FROM faci_operations WHERE order_nsu = $1 FOR UPDATE",
          [params.orderNsu.trim()]
        );
      } else {
        return {
          success: false,
          error: "Operação F.A.C.I. não localizada para o identificador informado.",
        };
      }

      const row = rowRes.rows[0];
      if (!row) {
        return {
          success: false,
          error: "Operação F.A.C.I. não localizada para o identificador informado.",
        };
      }

      const alreadyApproved =
        row.pagamento === "APROVADO" &&
        (row.estado === "DISPONÍVEL" ||
          row.estado === "AGUARDANDO HUMANO" ||
          row.estado === "CONCLUÍDA");

      if (alreadyApproved) {
        const updated = await client.query(
          `UPDATE faci_operations
           SET transaction_nsu = COALESCE(transaction_nsu, $2),
               slug = COALESCE(slug, $3),
               paid_amount_centavos = COALESCE(paid_amount_centavos, $4),
               email_status = CASE WHEN email_status IS NULL OR email_status = '' THEN 'email_pending' ELSE email_status END,
               updated_at = NOW()
           WHERE id = $1
           RETURNING *`,
          [
            row.id,
            params.transactionNsu || null,
            params.slug || null,
            typeof params.paidAmountCentavos === "number" ? params.paidAmountCentavos : null,
          ]
        );
        return {
          success: true,
          operacao: mapRowToOperation(updated.rows[0]),
          alreadyApproved: true,
        };
      }

      const nowBr = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
      const verificationSource = params.source === "ADMIN" ? "ADMIN" : "PAYMENT_CHECK";
      const nextEstado = row.estado === "PENDENTE" ? "DISPONÍVEL" : row.estado;
      const nextEmailStatus =
        !row.email_status || row.email_status === "pending_payment"
          ? "email_pending"
          : row.email_status;

      const updated = await client.query(
        `UPDATE faci_operations
         SET pagamento = 'APROVADO',
             estado = $2,
             transaction_nsu = COALESCE($3, transaction_nsu),
             slug = COALESCE($4, slug),
             paid_amount_centavos = COALESCE($5, paid_amount_centavos),
             payment_verified_at = NOW(),
             payment_verification_source = $6,
             paid_at = COALESCE(paid_at, $7),
             metodo_pagamento = COALESCE($8, metodo_pagamento),
             receipt_url = COALESCE($9, receipt_url),
             observacao = COALESCE($10, observacao),
             email_status = $11,
             updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [
          row.id,
          nextEstado,
          params.transactionNsu || null,
          params.slug || null,
          typeof params.paidAmountCentavos === "number" ? params.paidAmountCentavos : null,
          verificationSource,
          nowBr,
          params.metodoPagamento || null,
          params.receiptUrl || null,
          params.observacao || null,
          nextEmailStatus,
        ]
      );

      return {
        success: true,
        operacao: mapRowToOperation(updated.rows[0]),
        alreadyApproved: false,
      };
    }, "confirmPayment");
  }

  async getOperationByOrderNsuFast(orderNsu: string): Promise<FACIOperationRecord | null> {
    await this.ensureSchemaReady(true);
    const clean = (orderNsu || "").trim();
    if (!clean) return null;
    try {
      const res = await this.queryPoolWithTransientRetry(
        this.webhookPool,
        "SELECT * FROM faci_operations WHERE order_nsu = $1 LIMIT 1",
        [clean]
      );
      return res.rows[0] ? mapRowToOperation(res.rows[0]) : null;
    } catch (err) {
      this.translateDbError("getOperationByOrderNsuFast", err);
    }
  }

  async updateOperationFast(
    codigo: string,
    patch: Partial<FACIOperationRecord>
  ): Promise<FACIOperationRecord | null> {
    return this.updateOperationInternal(codigo, patch, this.webhookPool, true);
  }

  private async updateOperationInternal(
    codigo: string,
    patch: Partial<FACIOperationRecord>,
    targetPool: PostgresPoolLike,
    useWebhookPool: boolean
  ): Promise<FACIOperationRecord | null> {
    const norm = normalizeFaciCode(codigo);
    if (!norm) return null;

    const columnMap: Array<[keyof FACIOperationRecord, string, boolean?]> = [
      ["modalidade", "modalidade"],
      ["modalidadeNome", "modalidade_nome"],
      ["valor", "valor"],
      ["expectedAmountCentavos", "expected_amount_centavos"],
      ["paidAmountCentavos", "paid_amount_centavos"],
      ["pagamento", "pagamento"],
      ["estado", "estado"],
      ["origem", "origem"],
      ["metodoPagamento", "metodo_pagamento"],
      ["transaction_nsu", "transaction_nsu"],
      ["slug", "slug"],
      ["paymentVerifiedAt", "payment_verified_at"],
      ["paymentVerificationSource", "payment_verification_source"],
      ["receipt_url", "receipt_url"],
      ["checkoutUrl", "checkout_url"],
      ["paidAt", "paid_at"],
      ["clienteNome", "cliente_nome"],
      ["clienteEmail", "cliente_email"],
      ["observacao", "observacao"],
      ["operador", "operador"],
      ["materia", "materia"],
      ["materiaCliente", "materia_cliente"],
      ["materialEnviadoEm", "material_enviado_em"],
      ["anexosInfo", "anexos_info", true],
      ["contextoOpcional", "contexto_opcional"],
      ["conceitoPrincipal", "conceito_principal"],
      ["complementos", "complementos", true],
      ["trocasUtilizadas", "trocas_utilizadas"],
      ["trocasDisponiveis", "trocas_disponiveis"],
      ["operacaoTipo", "operacao_tipo"],
      ["marchas", "marchas", true],
      ["devolutiva", "devolutiva", true],
      ["devolutivaOficial", "devolutiva_oficial"],
      ["dataConclusao", "data_conclusao"],
      ["emailStatus", "email_status"],
      ["emailLockUntil", "email_lock_until"],
      ["emailAttempts", "email_attempts"],
      ["emailLastAttemptAt", "email_last_attempt_at"],
      ["emailSentAt", "email_sent_at"],
      ["emailMessageId", "email_message_id"],
      ["emailLastError", "email_last_error"],
      ["emailRecipient", "email_recipient"],
      ["emailTemplateUsed", "email_template_used"],
    ];

    const assignments: string[] = [];
    const values: any[] = [norm];
    let idx = 2;

    for (const [prop, col, isJson] of columnMap) {
      if (Object.prototype.hasOwnProperty.call(patch, prop)) {
        const rawVal = patch[prop];
        if (isJson) {
          assignments.push(`${col} = $${idx}::jsonb`);
          values.push(rawVal === undefined || rawVal === null ? null : JSON.stringify(rawVal));
        } else {
          assignments.push(`${col} = $${idx}`);
          values.push(rawVal === undefined ? null : rawVal);
        }
        idx += 1;
      }
    }

    if (assignments.length === 0) {
      return useWebhookPool
        ? this.getOperationByCode(norm)
        : this.getOperationByCode(norm);
    }

    assignments.push("updated_at = NOW()");
    await this.ensureSchemaReady(useWebhookPool);
    try {
      const res = await targetPool.query(
        `UPDATE faci_operations SET ${assignments.join(", ")} WHERE codigo = $1 RETURNING *`,
        values
      );
      return res.rows[0] ? mapRowToOperation(res.rows[0]) : null;
    } catch (err) {
      this.translateDbError("updateOperation", err);
    }
  }

  async recordWebhookEventIfNew(
    entry: FACIWebhookLog,
    options?: { useWebhookPool?: boolean }
  ): Promise<{ inserted: boolean; log: FACIWebhookLog }> {
    const eventKey =
      entry.eventKey ||
      `${entry.order_nsu}::${entry.transaction_nsu || entry.slug || "no_tx"}::${(entry.status || "").toLowerCase()}`;

    const useWebhookPool = Boolean(options?.useWebhookPool);
    const targetPool = useWebhookPool ? this.webhookPool : this.pool;
    await this.ensureSchemaReady(useWebhookPool);

    const initialStatus: WebhookProcessingStatus =
      entry.processingStatus || "enqueue_uncertain";
    const initialGen = Math.max(1, Number(entry.taskGeneration) || 1);

    try {
      const res = await targetPool.query(
        `INSERT INTO faci_webhook_events (
          event_key, id, endpoint, order_nsu, transaction_nsu, slug,
          status, is_approved, codigo, raw_payload,
          processing_status, task_generation, cloud_task_name, created_at, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10::jsonb,
          $11, $12, $13, $14::timestamptz, NOW()
        )
        ON CONFLICT (event_key) DO NOTHING
        RETURNING *`,
        [
          eventKey,
          entry.id,
          entry.endpoint,
          entry.order_nsu,
          entry.transaction_nsu || null,
          entry.slug || null,
          entry.status,
          Boolean(entry.isApproved),
          entry.codigo || null,
          JSON.stringify(entry.rawPayload ?? {}),
          initialStatus,
          initialGen,
          entry.cloudTaskName || null,
          entry.timestamp || new Date().toISOString(),
        ]
      );

      if ((res.rowCount || 0) > 0) {
        return { inserted: true, log: mapRowToWebhook(res.rows[0]) };
      }

      const existing = await targetPool.query(
        "SELECT * FROM faci_webhook_events WHERE event_key = $1 LIMIT 1",
        [eventKey]
      );
      return {
        inserted: false,
        log: existing.rows[0] ? mapRowToWebhook(existing.rows[0]) : { ...entry, eventKey },
      };
    } catch (err) {
      this.translateDbError("recordWebhookEventIfNew", err);
    }
  }

  async reconcileWebhookTaskAfter409OrUncertain(params: {
    eventKey: string;
    cloudTaskActive: boolean;
    taskName?: string;
    errorMsg?: string;
    incrementGenerationOnTombstone: boolean;
    useWebhookPool?: boolean;
  }): Promise<Webhook409ReconcileResult> {
    return this.withTx(
      async (client) => {
        const whRes = await client.query(
          "SELECT * FROM faci_webhook_events WHERE event_key = $1 FOR UPDATE",
          [params.eventKey]
        );
        const whRow = whRes.rows[0];
        if (!whRow) {
          throw new Error(`Webhook event_key não encontrado: ${params.eventKey}`);
        }

        const opRes = await client.query(
          "SELECT * FROM faci_operations WHERE order_nsu = $1 FOR UPDATE",
          [whRow.order_nsu]
        );
        const opRow = opRes.rows[0];

        const hasValidEmail =
          typeof opRow?.cliente_email === "string" &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(opRow.cliente_email.trim());
        const emailExhausted = Number(opRow?.email_attempts || 0) >= 5;
        const isOpFinalized =
          opRow &&
          (opRow.pagamento === "RECUSADO" ||
            opRow.pagamento === "CANCELADO" ||
            (opRow.pagamento === "APROVADO" &&
              (opRow.email_status === "email_sent" ||
                (opRow.email_status === "email_failed" && (!hasValidEmail || emailExhausted)))));

        if (isOpFinalized || whRow.processing_status === "not_found") {
          const upd = await client.query(
            `UPDATE faci_webhook_events
             SET processing_status = CASE WHEN processing_status = 'not_found' THEN 'not_found' ELSE 'processed' END,
                 is_approved = COALESCE($2, is_approved),
                 processing_lock_until = NULL,
                 processed_at = COALESCE(processed_at, NOW()),
                 updated_at = NOW()
             WHERE event_key = $1
             RETURNING *`,
            [params.eventKey, opRow?.pagamento === "APROVADO"]
          );
          return {
            action: "already_finalized",
            log: mapRowToWebhook(upd.rows[0]),
          };
        }

        if (params.cloudTaskActive) {
          const upd = await client.query(
            `UPDATE faci_webhook_events
             SET processing_status = CASE WHEN processing_status = 'processing' AND processing_lock_until > NOW() THEN 'processing' ELSE 'queued' END,
                 cloud_task_name = COALESCE($2, cloud_task_name),
                 last_enqueued_at = COALESCE(last_enqueued_at, NOW()),
                 last_processing_error = NULL,
                 updated_at = NOW()
             WHERE event_key = $1
             RETURNING *`,
            [params.eventKey, params.taskName || null]
          );
          return {
            action: "active_in_queue",
            log: mapRowToWebhook(upd.rows[0]),
          };
        }

        const workerActive =
          whRow.processing_status === "processing" &&
          whRow.processing_lock_until &&
          new Date(whRow.processing_lock_until).getTime() > Date.now();

        if (workerActive) {
          return {
            action: "worker_in_flight",
            log: mapRowToWebhook(whRow),
          };
        }

        const nextGen = params.incrementGenerationOnTombstone
          ? Number(whRow.task_generation || 1) + 1
          : Number(whRow.task_generation || 1);

        const upd = await client.query(
          `UPDATE faci_webhook_events
           SET processing_status = 'enqueue_uncertain',
               task_generation = $2,
               processing_lock_until = NULL,
               last_processing_error = COALESCE($3, last_processing_error),
               updated_at = NOW()
           WHERE event_key = $1
           RETURNING *`,
          [params.eventKey, nextGen, params.errorMsg || null]
        );

        return {
          action: "needs_enqueue",
          log: mapRowToWebhook(upd.rows[0]),
        };
      },
      "reconcileWebhookTaskAfter409OrUncertain",
      Boolean(params.useWebhookPool)
    );
  }

  async markWebhookEnqueueOutcome(params: {
    eventKey: string;
    processingStatus: WebhookProcessingStatus;
    cloudTaskName?: string;
    lastError?: string | null;
    useWebhookPool?: boolean;
  }): Promise<FACIWebhookLog | null> {
    const useWebhookPool = Boolean(params.useWebhookPool);
    const targetPool = useWebhookPool ? this.webhookPool : this.pool;
    await this.ensureSchemaReady(useWebhookPool);
    try {
      const res = await targetPool.query(
        `UPDATE faci_webhook_events
         SET processing_status = CASE WHEN processing_status = 'processed' THEN 'processed' ELSE $2 END,
             cloud_task_name = COALESCE($3, cloud_task_name),
             last_enqueued_at = CASE WHEN $2 = 'queued' THEN NOW() ELSE last_enqueued_at END,
             last_processing_error = $4,
             updated_at = NOW()
         WHERE event_key = $1
         RETURNING *`,
        [
          params.eventKey,
          params.processingStatus,
          params.cloudTaskName || null,
          params.lastError ?? null,
        ]
      );
      return res.rows[0] ? mapRowToWebhook(res.rows[0]) : null;
    } catch (err) {
      this.translateDbError("markWebhookEnqueueOutcome", err);
    }
  }

  async claimWebhookProcessingLease(params: {
    eventKey: string;
    leaseMs?: number;
  }): Promise<WebhookLeaseClaimResult> {
    const leaseMs = Math.max(10000, Math.min(300000, Number(params.leaseMs) || 90000));
    return this.withTx(async (client) => {
      const res = await client.query(
        "SELECT * FROM faci_webhook_events WHERE event_key = $1 FOR UPDATE",
        [params.eventKey]
      );
      const row = res.rows[0];
      if (!row) {
        return { status: "not_found" };
      }

      const opRes = await client.query(
        "SELECT pagamento, email_status, cliente_email, email_attempts FROM faci_operations WHERE order_nsu = $1 LIMIT 1",
        [row.order_nsu]
      );
      const opRow = opRes.rows[0];
      const hasValidEmail =
        typeof opRow?.cliente_email === "string" &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(opRow.cliente_email.trim());
      const emailExhausted = Number(opRow?.email_attempts || 0) >= 5;
      const opFinalized =
        opRow &&
        (opRow.pagamento === "RECUSADO" ||
          opRow.pagamento === "CANCELADO" ||
          (opRow.pagamento === "APROVADO" &&
            (opRow.email_status === "email_sent" ||
              (opRow.email_status === "email_failed" && (!hasValidEmail || emailExhausted)))));

      if (opFinalized || row.processing_status === "processed" || row.processing_status === "not_found") {
        if (opFinalized && row.processing_status !== "processed") {
          const finalizedUpd = await client.query(
            `UPDATE faci_webhook_events
             SET processing_status = 'processed',
                 processing_lock_until = NULL,
                 processed_at = COALESCE(processed_at, NOW()),
                 updated_at = NOW()
             WHERE event_key = $1
             RETURNING *`,
            [params.eventKey]
          );
          return { status: "already_processed", log: mapRowToWebhook(finalizedUpd.rows[0]) };
        }
        return { status: "already_processed", log: mapRowToWebhook(row) };
      }

      if (
        row.processing_status === "processing" &&
        row.processing_lock_until &&
        new Date(row.processing_lock_until).getTime() > Date.now()
      ) {
        return { status: "in_flight", log: mapRowToWebhook(row) };
      }

      const claimedRes = await client.query(
        `UPDATE faci_webhook_events
         SET processing_status = 'processing',
             processing_lock_until = NOW() + ($2::bigint * interval '1 millisecond'),
             processing_attempts = processing_attempts + 1,
             last_processing_error = NULL,
             updated_at = NOW()
         WHERE event_key = $1
         RETURNING *`,
        [params.eventKey, leaseMs]
      );
      return { status: "claimed", log: mapRowToWebhook(claimedRes.rows[0]) };
    }, "claimWebhookProcessingLease");
  }

  async completeWebhookProcessingLease(params: {
    eventKey: string;
    status: "processed" | "retryable" | "not_found";
    isApproved?: boolean;
    error?: string | null;
    nextReconcileDelayMs?: number;
  }): Promise<FACIWebhookLog | null> {
    const delayMs = Math.max(0, Number(params.nextReconcileDelayMs ?? 60000));
    return this.withTx(async (client) => {
      const res = await client.query(
        `UPDATE faci_webhook_events
         SET processing_status = $2,
             processing_lock_until = NULL,
             is_approved = COALESCE($3, is_approved),
             last_processing_error = $4,
             processed_at = CASE WHEN $2 IN ('processed', 'not_found') THEN COALESCE(processed_at, NOW()) ELSE processed_at END,
             next_reconcile_at = CASE WHEN $2 = 'retryable' THEN NOW() + ($5::bigint * interval '1 millisecond') ELSE NULL END,
             updated_at = NOW()
         WHERE event_key = $1
         RETURNING *`,
        [
          params.eventKey,
          params.status,
          typeof params.isApproved === "boolean" ? params.isApproved : null,
          params.error ?? null,
          delayMs,
        ]
      );
      return res.rows[0] ? mapRowToWebhook(res.rows[0]) : null;
    }, "completeWebhookProcessingLease");
  }

  async withReconciliationLock<T>(
    lockId: number,
    fn: () => Promise<T>
  ): Promise<{ acquired: boolean; result?: T }> {
    await this.ensureSchemaReady();
    let client: PoolClientLike | null = null;
    let lockAcquired = false;
    try {
      client = await this.pool.connect();
      const lockRes = await client.query<{ acquired: boolean }>(
        "SELECT pg_try_advisory_lock($1) AS acquired",
        [lockId]
      );
      lockAcquired = Boolean(lockRes.rows[0]?.acquired);
      if (!lockAcquired) {
        return { acquired: false };
      }
      const result = await fn();
      return { acquired: true, result };
    } catch (err: any) {
      if (err instanceof StoreUnavailableError) throw err;
      this.translateDbError("withReconciliationLock", err);
    } finally {
      if (client) {
        if (lockAcquired) {
          await client.query("SELECT pg_advisory_unlock($1)", [lockId]).catch(() => {});
        }
        client.release();
      }
    }
  }

  async listPendingWebhooksForReconciliation(params?: {
    limit?: number;
    staleQueuedMs?: number;
  }): Promise<FACIWebhookLog[]> {
    const limit = Math.max(1, Math.min(50, Number(params?.limit) || 20));
    const staleQueuedMs = Math.max(30000, Number(params?.staleQueuedMs) || 180000);
    return this.withTx(async (client) => {
      const res = await client.query(
        `SELECT *
         FROM faci_webhook_events
         WHERE created_at >= NOW() - interval '7 days'
           AND processing_attempts < 25
           AND (
             (processing_status IN ('enqueue_uncertain', 'retryable')
               AND (next_reconcile_at IS NULL OR next_reconcile_at <= NOW()))
             OR (processing_status = 'queued'
               AND (last_enqueued_at IS NULL OR last_enqueued_at <= NOW() - ($2::bigint * interval '1 millisecond')))
             OR (processing_status = 'processing'
               AND (processing_lock_until IS NULL OR processing_lock_until <= NOW()))
           )
         ORDER BY created_at ASC
         LIMIT $1
         FOR UPDATE SKIP LOCKED`,
        [limit, staleQueuedMs]
      );
      return res.rows.map(mapRowToWebhook);
    }, "listPendingWebhooksForReconciliation");
  }

  async listPendingOnlineOperationsForReconciliation(params?: {
    limit?: number;
    minAgeMs?: number;
    maxAgeHours?: number;
  }): Promise<FACIOperationRecord[]> {
    await this.ensureSchemaReady();
    const limit = Math.max(1, Math.min(50, Number(params?.limit) || 15));
    const minAgeMs = Math.max(0, Math.min(3600000, params?.minAgeMs ?? 60000));
    const maxAgeHours = Math.max(1, Math.min(336, Number(params?.maxAgeHours) || 72));
    try {
      const res = await this.pool.query(
        `SELECT *
         FROM faci_operations
         WHERE pagamento = 'PENDENTE'
           AND estado = 'PENDENTE'
           AND origem = 'ONLINE_INFINITEPAY'
           AND COALESCE(order_nsu, '') <> ''
           AND created_at >= NOW() - ($2::int * interval '1 hour')
           AND created_at <= NOW() - ($3::bigint * interval '1 millisecond')
         ORDER BY updated_at ASC
         LIMIT $1`,
        [limit, maxAgeHours, minAgeMs]
      );
      return res.rows.map(mapRowToOperation);
    } catch (err) {
      this.translateDbError("listPendingOnlineOperationsForReconciliation", err);
    }
  }

  async listPendingEmailsForReconciliation(limit = 20): Promise<FACIOperationRecord[]> {
    await this.ensureSchemaReady();
    const safeLimit = Math.max(1, Math.min(50, Number(limit) || 20));
    try {
      const res = await this.pool.query(
        `SELECT *
         FROM faci_operations
         WHERE pagamento = 'APROVADO'
           AND created_at >= NOW() - interval '14 days'
           AND (
             email_status = 'email_pending'
             OR (email_status = 'email_sending' AND (email_lock_until IS NULL OR email_lock_until <= NOW()))
             OR (email_status = 'email_failed' AND email_attempts < 5)
           )
         ORDER BY updated_at ASC
         LIMIT $1`,
        [safeLimit]
      );
      return res.rows.map(mapRowToOperation);
    } catch (err) {
      this.translateDbError("listPendingEmailsForReconciliation", err);
    }
  }

  async markWebhookApproved(orderNsu: string, eventKey?: string): Promise<void> {
    await this.ensureSchemaReady();
    try {
      if (eventKey) {
        await this.pool.query(
          "UPDATE faci_webhook_events SET is_approved = TRUE, updated_at = NOW() WHERE event_key = $1",
          [eventKey]
        );
      } else {
        await this.pool.query(
          "UPDATE faci_webhook_events SET is_approved = TRUE, updated_at = NOW() WHERE order_nsu = $1",
          [orderNsu]
        );
      }
    } catch (err) {
      this.translateDbError("markWebhookApproved", err);
    }
  }

  async listWebhookLogs(limit = 200): Promise<FACIWebhookLog[]> {
    await this.ensureSchemaReady();
    try {
      const safeLimit = Math.max(1, Math.min(500, Number(limit) || 200));
      const res = await this.pool.query(
        "SELECT * FROM faci_webhook_events ORDER BY created_at DESC LIMIT $1",
        [safeLimit]
      );
      return res.rows.map(mapRowToWebhook);
    } catch (err) {
      this.translateDbError("listWebhookLogs", err);
    }
  }

  async claimPostPaymentEmailLease(params: {
    codigo: string;
    isValidEmail: (email: unknown) => boolean;
    templateKey: string;
    leaseMs?: number;
  }): Promise<EmailLeaseClaimResult> {
    const norm = normalizeFaciCode(params.codigo);
    const leaseMs = Math.max(5000, Math.min(300000, Number(params.leaseMs) || 60000));

    return this.withTx(async (client) => {
      const rowRes = await client.query(
        "SELECT * FROM faci_operations WHERE codigo = $1 FOR UPDATE",
        [norm]
      );
      const row = rowRes.rows[0];
      if (!row) {
        return { status: "not_found" };
      }

      const currentOp = mapRowToOperation(row);

      if (row.pagamento !== "APROVADO") {
        return {
          status: "not_approved",
          operacao: currentOp,
          error: "Pagamento ainda não confirmado para envio de e-mail.",
        };
      }

      if (row.email_status === "email_sent" && row.email_sent_at) {
        return {
          status: "already_sent",
          operacao: currentOp,
        };
      }

      if (
        row.email_status === "email_sending" &&
        row.email_lock_until &&
        new Date(row.email_lock_until).getTime() > Date.now()
      ) {
        return {
          status: "in_flight",
          operacao: currentOp,
          error: "Envio já em andamento em outra execução/instância.",
        };
      }

      const recipient =
        typeof row.cliente_email === "string" ? row.cliente_email.trim() : "";
      if (!params.isValidEmail(recipient)) {
        const errMsg = "E-mail do comprador ausente ou inválido na operação.";
        const updated = await client.query(
          `UPDATE faci_operations
           SET email_status = 'email_failed',
               email_lock_until = NULL,
               email_attempts = email_attempts + 1,
               email_last_attempt_at = NOW(),
               email_last_error = $2,
               updated_at = NOW()
           WHERE id = $1
           RETURNING *`,
          [row.id, errMsg]
        );
        return {
          status: "invalid_email",
          operacao: mapRowToOperation(updated.rows[0]),
          error: errMsg,
        };
      }

      const updated = await client.query(
        `UPDATE faci_operations
         SET email_status = 'email_sending',
             email_lock_until = NOW() + ($2::bigint * interval '1 millisecond'),
             email_attempts = email_attempts + 1,
             email_last_attempt_at = NOW(),
             email_template_used = $3,
             email_recipient = $4,
             email_last_error = NULL,
             updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [row.id, leaseMs, params.templateKey, recipient]
      );

      return {
        status: "claimed",
        operacao: mapRowToOperation(updated.rows[0]),
      };
    }, "claimPostPaymentEmailLease");
  }

  async failPostPaymentEmailWithoutLease(params: {
    codigo: string;
    templateKey: string;
    recipient: string;
    error: string;
  }): Promise<FACIOperationRecord | null> {
    const norm = normalizeFaciCode(params.codigo);
    return this.withTx(async (client) => {
      const res = await client.query(
        `UPDATE faci_operations
         SET email_status = 'email_failed',
             email_lock_until = NULL,
             email_attempts = email_attempts + 1,
             email_last_attempt_at = NOW(),
             email_template_used = $2,
             email_recipient = $3,
             email_last_error = $4,
             updated_at = NOW()
         WHERE codigo = $1
         RETURNING *`,
        [norm, params.templateKey, params.recipient, params.error]
      );
      return res.rows[0] ? mapRowToOperation(res.rows[0]) : null;
    }, "failPostPaymentEmailWithoutLease");
  }

  async completePostPaymentEmailLease(params: {
    codigo: string;
    success: boolean;
    messageId?: string;
    error?: string;
  }): Promise<FACIOperationRecord | null> {
    const norm = normalizeFaciCode(params.codigo);
    return this.withTx(async (client) => {
      if (params.success) {
        const res = await client.query(
          `UPDATE faci_operations
           SET email_status = 'email_sent',
               email_sent_at = NOW(),
               email_lock_until = NULL,
               email_message_id = $2,
               email_last_error = NULL,
               updated_at = NOW()
           WHERE codigo = $1
           RETURNING *`,
          [norm, params.messageId || null]
        );
        return res.rows[0] ? mapRowToOperation(res.rows[0]) : null;
      }

      const res = await client.query(
        `UPDATE faci_operations
         SET email_status = 'email_failed',
             email_lock_until = NULL,
             email_last_error = $2,
             updated_at = NOW()
         WHERE codigo = $1
         RETURNING *`,
        [norm, params.error || "Falha no envio SMTP."]
      );
      return res.rows[0] ? mapRowToOperation(res.rows[0]) : null;
    }, "completePostPaymentEmailLease");
  }

  async listEcosystemStudies(): Promise<FACIEcosystemStudyRecord[]> {
    await this.ensureSchemaReady();
    try {
      const res = await this.queryPoolWithTransientRetry(
        this.pool,
        "SELECT * FROM faci_ecosystem_studies ORDER BY created_at DESC"
      );
      return res.rows.map(mapRowToStudy);
    } catch (err) {
      this.translateDbError("listEcosystemStudies", err);
    }
  }

  async createEcosystemStudy(
    study: FACIEcosystemStudyRecord
  ): Promise<FACIEcosystemStudyRecord> {
    await this.ensureSchemaReady();
    try {
      const res = await this.pool.query(
        `INSERT INTO faci_ecosystem_studies (
          id, codigo_operacao, autorizado_em, data_label, modalidade, modalidade_nome,
          operacao_tipo, marchas_empregadas, trocas_utilizadas, trocas_disponiveis,
          pontos_emergentes_qtd, pontos_emergentes_titulos, caracteristicas_operacionais,
          observacao_estudo
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8::jsonb, $9, $10,
          $11, $12::jsonb, $13::jsonb,
          $14
        )
        RETURNING *`,
        [
          study.id,
          study.codigoOperacao,
          study.autorizadoEm,
          study.data,
          study.modalidade,
          study.modalidadeNome,
          study.operacaoTipo,
          JSON.stringify(study.marchasEmpregadas || []),
          study.trocasUtilizadas,
          study.trocasDisponiveis,
          study.pontosEmergentesQtd,
          study.pontosEmergentesTitulos ? JSON.stringify(study.pontosEmergentesTitulos) : null,
          JSON.stringify(study.caracteristicasOperacionais || {}),
          study.observacaoEstudo || null,
        ]
      );
      return mapRowToStudy(res.rows[0]);
    } catch (err) {
      this.translateDbError("createEcosystemStudy", err);
    }
  }

  async deleteEcosystemStudy(id: string): Promise<boolean> {
    await this.ensureSchemaReady();
    try {
      const res = await this.pool.query(
        "DELETE FROM faci_ecosystem_studies WHERE id = $1",
        [id]
      );
      return (res.rowCount || 0) > 0;
    } catch (err) {
      this.translateDbError("deleteEcosystemStudy", err);
    }
  }

  async exportMinimizedSnapshotData(): Promise<FaciSnapshotPayload> {
    await this.ensureSchemaReady();
    try {
      const [opsRes, whRes, stRes, migRes, seqRes] = await Promise.all([
        this.pool.query("SELECT * FROM faci_operations ORDER BY id ASC"),
        this.pool.query(
          `SELECT event_key, id, endpoint, order_nsu, transaction_nsu, slug,
                  status, is_approved, codigo, processing_status, task_generation,
                  cloud_task_name, processing_attempts, processing_lock_until,
                  last_enqueued_at, next_reconcile_at, last_processing_error,
                  processed_at, created_at
           FROM faci_webhook_events
           ORDER BY created_at ASC`
        ),
        this.pool.query("SELECT * FROM faci_ecosystem_studies ORDER BY created_at ASC"),
        this.pool.query<{ version: string; applied_at: Date | string }>(
          "SELECT version, applied_at FROM faci_schema_migrations ORDER BY version ASC"
        ),
        this.pool.query<{ last_value: string }>(
          "SELECT COALESCE(last_value, 1)::text AS last_value FROM faci_codigo_seq"
        ),
      ]);

      const operations = opsRes.rows.map((row) => {
        const mapped = mapRowToOperation(row);
        const {
          materia: _m,
          materiaCliente: _mc,
          anexosInfo: _ai,
          contextoOpcional: _co,
          receipt_url: _ru,
          devolutiva: _dev,
          devolutivaOficial: _do,
          ...minimized
        } = mapped;
        return minimized;
      });

      const webhooks = whRes.rows.map((row) => {
        const mapped = mapRowToWebhook(row);
        const { rawPayload: _rp, ...minimizedWh } = mapped;
        return minimizedWh;
      });

      return {
        operations,
        webhooks,
        studies: stRes.rows.map(mapRowToStudy),
        migrations: migRes.rows.map((r) => ({
          version: r.version,
          appliedAt: r.applied_at ? new Date(r.applied_at).toISOString() : undefined,
        })),
        faciCodigoSeqLastValue: Math.max(1, Number(seqRes.rows[0]?.last_value || 1)),
      };
    } catch (err) {
      this.translateDbError("exportMinimizedSnapshotData", err);
    }
  }

  async getCounters(): Promise<{
    totalOperations: number;
    totalWebhooks: number;
    totalStudies: number;
    nextCounterEstimate: number;
  }> {
    await this.ensureSchemaReady();
    try {
      const res = await this.pool.query<{
        ops: string;
        wh: string;
        st: string;
        seq: string;
      }>(`SELECT
        (SELECT COUNT(*)::text FROM faci_operations) AS ops,
        (SELECT COUNT(*)::text FROM faci_webhook_events) AS wh,
        (SELECT COUNT(*)::text FROM faci_ecosystem_studies) AS st,
        (SELECT COALESCE(last_value, 1)::text FROM faci_codigo_seq) AS seq`);
      const row = res.rows[0];
      return {
        totalOperations: Number(row?.ops || 0),
        totalWebhooks: Number(row?.wh || 0),
        totalStudies: Number(row?.st || 0),
        nextCounterEstimate: Number(row?.seq || 1),
      };
    } catch (err) {
      this.translateDbError("getCounters", err);
    }
  }
}

export class LocalJsonFaciStore implements FaciStore {
  readonly mode: FaciStorageMode = "local_dev";
  readonly isDurable = false;

  private readonly dataDir: string;
  private readonly operationsFile: string;
  private readonly webhooksFile: string;
  private readonly studiesFile: string;
  private readonly operations = new Map<string, FACIOperationRecord>();
  private webhooks: FACIWebhookLog[] = [];
  private studies: FACIEcosystemStudyRecord[] = [];
  private processedWebhookEvents = new Set<string>();
  private orderCounter = 1;
  private atomicWriteSeq = 0;
  private initialized = false;

  constructor(options?: { dataDir?: string }) {
    this.dataDir = options?.dataDir || path.join(process.cwd(), "data");
    this.operationsFile = path.join(this.dataDir, "faci_operations.json");
    this.webhooksFile = path.join(this.dataDir, "faci_webhooks.json");
    this.studiesFile = path.join(this.dataDir, "faci_ecosystem_studies.json");
  }

  private ensureDataDir() {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true, mode: 0o700 });
    }
  }

  private writeFileAtomicSync(filePath: string, data: unknown) {
    this.ensureDataDir();
    const serialized = JSON.stringify(data, null, 2);
    this.atomicWriteSeq = (this.atomicWriteSeq + 1) % 1000000;
    const tmpPath = `${filePath}.tmp-${process.pid}-${Date.now()}-${this.atomicWriteSeq}`;
    const backupPath = `${filePath}.bak`;

    try {
      fs.writeFileSync(tmpPath, serialized, { encoding: "utf-8", mode: 0o600 });
      if (fs.existsSync(filePath)) {
        try {
          const existingRaw = fs.readFileSync(filePath, "utf-8");
          JSON.parse(existingRaw || "[]");
          fs.writeFileSync(backupPath, existingRaw, { encoding: "utf-8", mode: 0o600 });
        } catch {
          // não sobrescreve backup válido
        }
      }
      fs.renameSync(tmpPath, filePath);
    } catch (err) {
      try {
        if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
      } catch {
        // ignora
      }
      throw err;
    }
  }

  private readJsonArrayWithBackup<T>(filePath: string, label: string): T[] {
    const backupPath = `${filePath}.bak`;
    const tryParse = (targetPath: string): T[] | null => {
      if (!fs.existsSync(targetPath)) return null;
      try {
        const raw = fs.readFileSync(targetPath, "utf-8");
        const parsed = JSON.parse(raw || "[]");
        return Array.isArray(parsed) ? parsed : null;
      } catch (err) {
        console.error(`[LocalJsonFaciStore] Falha ao ler ${label} (${targetPath}):`, err);
        return null;
      }
    };

    const primary = tryParse(filePath);
    if (primary !== null) return primary;

    const backup = tryParse(backupPath);
    if (backup !== null) {
      this.writeFileAtomicSync(filePath, backup);
      return backup;
    }

    this.writeFileAtomicSync(filePath, []);
    return [];
  }

  private saveOperations() {
    this.writeFileAtomicSync(this.operationsFile, Array.from(this.operations.values()));
  }

  private saveWebhooks() {
    this.writeFileAtomicSync(this.webhooksFile, this.webhooks);
  }

  private saveStudies() {
    this.writeFileAtomicSync(this.studiesFile, this.studies);
  }

  async init(): Promise<void> {
    if (this.initialized) return;
    this.ensureDataDir();
    const list = this.readJsonArrayWithBackup<FACIOperationRecord>(this.operationsFile, "operações");
    let maxNum = 0;
    this.operations.clear();
    for (const op of list) {
      if (op && op.codigo) {
        if (op.emailStatus === "email_sending") {
          op.emailStatus = "email_pending";
          op.emailLockUntil = undefined;
          op.emailLastError =
            op.emailLastError ||
            "Envio interrompido por reinicialização do servidor; disponível para retentativa.";
        }
        this.operations.set(op.codigo, op);
        const numMatch = op.codigo.match(/\d+/);
        if (numMatch) {
          const n = parseInt(numMatch[0], 10);
          if (n > maxNum) maxNum = n;
        }
      }
    }
    this.orderCounter = maxNum + 1;

    this.webhooks = this.readJsonArrayWithBackup<FACIWebhookLog>(this.webhooksFile, "webhooks");
    this.processedWebhookEvents.clear();
    for (const wh of this.webhooks) {
      if (wh?.eventKey) {
        this.processedWebhookEvents.add(wh.eventKey);
      } else if (wh?.order_nsu && wh?.transaction_nsu && !wh.transaction_nsu.startsWith("TX-INF-")) {
        this.processedWebhookEvents.add(
          `${wh.order_nsu}::${wh.transaction_nsu}::${(wh.status || "").toLowerCase()}`
        );
      }
    }

    this.studies = this.readJsonArrayWithBackup<FACIEcosystemStudyRecord>(
      this.studiesFile,
      "estudos"
    );
    this.initialized = true;
    console.log(
      `[FaciStore LOCAL_DEV] Modo de desenvolvimento local ativo (${this.operations.size} operações em ${this.operationsFile}).`
    );
  }

  async close(): Promise<void> {
    // noop
  }

  async checkConnectivity(): Promise<FaciStoreConnectivityReport> {
    await this.init();
    return {
      mode: "local_dev",
      configured: true,
      connected: fs.existsSync(this.operationsFile),
      migrationsApplied: false,
      failClosedActive: false,
      connectionType: "local_json",
      detail:
        "Modo de desenvolvimento local ativo usando JSON em disco (proibido em produção).",
    };
  }

  async createOperation(input: CreateOperationInput): Promise<FACIOperationRecord> {
    await this.init();
    for (const existing of this.operations.values()) {
      if (existing.order_nsu === input.order_nsu) {
        throw new Error(`order_nsu duplicado: ${input.order_nsu}`);
      }
    }
    const codigo = `#F${String(this.orderCounter++).padStart(4, "0")}`;
    const op: FACIOperationRecord = {
      ...input,
      codigo,
    };
    this.operations.set(codigo, op);
    this.saveOperations();
    return { ...op };
  }

  async getOperationByCode(codigo: string): Promise<FACIOperationRecord | null> {
    await this.init();
    const norm = normalizeFaciCode(codigo);
    const op = this.operations.get(norm);
    return op ? { ...op } : null;
  }

  async getOperationByOrderNsu(orderNsu: string): Promise<FACIOperationRecord | null> {
    await this.init();
    const clean = (orderNsu || "").trim();
    for (const op of this.operations.values()) {
      if (op.order_nsu === clean) return { ...op };
    }
    return null;
  }

  async updateOperation(
    codigo: string,
    patch: Partial<FACIOperationRecord>
  ): Promise<FACIOperationRecord | null> {
    await this.init();
    const norm = normalizeFaciCode(codigo);
    const existing = this.operations.get(norm);
    if (!existing) return null;
    const updated = { ...existing, ...patch, codigo: existing.codigo };
    this.operations.set(norm, updated);
    this.saveOperations();
    return { ...updated };
  }

  async listOperations(): Promise<FACIOperationRecord[]> {
    await this.init();
    return Array.from(this.operations.values())
      .map((op) => ({ ...op }))
      .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  }

  async confirmPayment(params: ConfirmPaymentParams): Promise<ConfirmPaymentResult> {
    await this.init();
    let operacao: FACIOperationRecord | undefined;
    if (params.codigo) {
      operacao = this.operations.get(normalizeFaciCode(params.codigo));
    } else if (params.orderNsu) {
      for (const op of this.operations.values()) {
        if (op.order_nsu === params.orderNsu.trim()) {
          operacao = op;
          break;
        }
      }
    }
    if (!operacao) {
      return {
        success: false,
        error: "Operação F.A.C.I. não localizada para o identificador informado.",
      };
    }

    const alreadyApproved =
      operacao.pagamento === "APROVADO" &&
      (operacao.estado === "DISPONÍVEL" ||
        operacao.estado === "AGUARDANDO HUMANO" ||
        operacao.estado === "CONCLUÍDA");

    if (alreadyApproved) {
      if (params.transactionNsu && !operacao.transaction_nsu) {
        operacao.transaction_nsu = params.transactionNsu;
      }
      if (params.slug && !operacao.slug) {
        operacao.slug = params.slug;
      }
      if (typeof params.paidAmountCentavos === "number" && !operacao.paidAmountCentavos) {
        operacao.paidAmountCentavos = params.paidAmountCentavos;
      }
      if (!operacao.emailStatus) {
        operacao.emailStatus = "email_pending";
      }
      this.saveOperations();
      return { success: true, operacao: { ...operacao }, alreadyApproved: true };
    }

    const nowStr = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
    operacao.pagamento = "APROVADO";
    if (operacao.estado === "PENDENTE") {
      operacao.estado = "DISPONÍVEL";
    }
    if (params.transactionNsu) operacao.transaction_nsu = params.transactionNsu;
    if (params.slug) operacao.slug = params.slug;
    if (typeof params.paidAmountCentavos === "number") {
      operacao.paidAmountCentavos = params.paidAmountCentavos;
    }
    operacao.paymentVerifiedAt = new Date().toISOString();
    operacao.paymentVerificationSource = params.source === "ADMIN" ? "ADMIN" : "PAYMENT_CHECK";
    if (!operacao.paidAt) operacao.paidAt = nowStr;
    if (params.metodoPagamento) operacao.metodoPagamento = params.metodoPagamento;
    if (params.receiptUrl) operacao.receipt_url = params.receiptUrl;
    if (params.observacao) operacao.observacao = params.observacao;
    if (!operacao.emailStatus || operacao.emailStatus === "pending_payment") {
      operacao.emailStatus = "email_pending";
    }
    this.saveOperations();
    return { success: true, operacao: { ...operacao }, alreadyApproved: false };
  }

  async recordWebhookEventIfNew(
    entry: FACIWebhookLog
  ): Promise<{ inserted: boolean; log: FACIWebhookLog }> {
    await this.init();
    const eventKey =
      entry.eventKey ||
      `${entry.order_nsu}::${entry.transaction_nsu || entry.slug || "no_tx"}::${(entry.status || "").toLowerCase()}`;

    if (this.processedWebhookEvents.has(eventKey)) {
      const existing = this.webhooks.find((w) => w.eventKey === eventKey);
      return { inserted: false, log: existing || { ...entry, eventKey } };
    }

    const saved: FACIWebhookLog = { ...entry, eventKey };
    this.processedWebhookEvents.add(eventKey);
    this.webhooks.unshift(saved);
    if (this.webhooks.length > 200) {
      this.webhooks = this.webhooks.slice(0, 200);
    }
    this.saveWebhooks();
    return { inserted: true, log: saved };
  }

  async reconcileWebhookTaskAfter409OrUncertain(params: {
    eventKey: string;
    cloudTaskActive: boolean;
    taskName?: string;
    errorMsg?: string;
    incrementGenerationOnTombstone: boolean;
  }): Promise<Webhook409ReconcileResult> {
    await this.init();
    const wh = this.webhooks.find((w) => w.eventKey === params.eventKey);
    if (!wh) {
      throw new Error(`Webhook event_key não encontrado: ${params.eventKey}`);
    }
    const op = this.getOperationByOrderNsuSync(wh.order_nsu);
    const hasValidEmail =
      typeof op?.clienteEmail === "string" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(op.clienteEmail.trim());
    const emailExhausted = Number(op?.emailAttempts || 0) >= 5;
    const isOpFinalized =
      op &&
      (op.pagamento === "RECUSADO" ||
        op.pagamento === "CANCELADO" ||
        (op.pagamento === "APROVADO" &&
          (op.emailStatus === "email_sent" ||
            (op.emailStatus === "email_failed" && (!hasValidEmail || emailExhausted)))));

    if (isOpFinalized || wh.processingStatus === "not_found") {
      if (wh.processingStatus !== "not_found") {
        wh.processingStatus = "processed";
        wh.processingLockUntil = undefined;
        wh.processedAt = wh.processedAt || new Date().toISOString();
      }
      this.saveWebhooks();
      return { action: "already_finalized", log: { ...wh } };
    }

    if (params.cloudTaskActive) {
      const workerActive =
        wh.processingStatus === "processing" &&
        wh.processingLockUntil &&
        new Date(wh.processingLockUntil).getTime() > Date.now();
      wh.processingStatus = workerActive ? "processing" : "queued";
      if (params.taskName) wh.cloudTaskName = params.taskName;
      wh.lastEnqueuedAt = wh.lastEnqueuedAt || new Date().toISOString();
      wh.lastProcessingError = undefined;
      this.saveWebhooks();
      return { action: "active_in_queue", log: { ...wh } };
    }

    const workerActive =
      wh.processingStatus === "processing" &&
      wh.processingLockUntil &&
      new Date(wh.processingLockUntil).getTime() > Date.now();
    if (workerActive) {
      return { action: "worker_in_flight", log: { ...wh } };
    }

    wh.taskGeneration = params.incrementGenerationOnTombstone
      ? (wh.taskGeneration || 1) + 1
      : wh.taskGeneration || 1;
    wh.processingStatus = "enqueue_uncertain";
    wh.processingLockUntil = undefined;
    if (params.errorMsg) wh.lastProcessingError = params.errorMsg;
    this.saveWebhooks();
    return { action: "needs_enqueue", log: { ...wh } };
  }

  private getOperationByOrderNsuSync(orderNsu: string): FACIOperationRecord | undefined {
    const clean = (orderNsu || "").trim();
    for (const op of this.operations.values()) {
      if (op.order_nsu === clean) return op;
    }
    return undefined;
  }

  async markWebhookEnqueueOutcome(params: {
    eventKey: string;
    processingStatus: WebhookProcessingStatus;
    cloudTaskName?: string;
    lastError?: string | null;
  }): Promise<FACIWebhookLog | null> {
    await this.init();
    const wh = this.webhooks.find((w) => w.eventKey === params.eventKey);
    if (!wh) return null;
    if (wh.processingStatus !== "processed") {
      wh.processingStatus = params.processingStatus;
    }
    if (params.cloudTaskName) wh.cloudTaskName = params.cloudTaskName;
    if (params.processingStatus === "queued") {
      wh.lastEnqueuedAt = new Date().toISOString();
    }
    wh.lastProcessingError = params.lastError ?? undefined;
    this.saveWebhooks();
    return { ...wh };
  }

  async claimWebhookProcessingLease(params: {
    eventKey: string;
    leaseMs?: number;
  }): Promise<WebhookLeaseClaimResult> {
    await this.init();
    const wh = this.webhooks.find((w) => w.eventKey === params.eventKey);
    if (!wh) return { status: "not_found" };
    const op = this.getOperationByOrderNsuSync(wh.order_nsu);
    const hasValidEmail =
      typeof op?.clienteEmail === "string" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(op.clienteEmail.trim());
    const emailExhausted = Number(op?.emailAttempts || 0) >= 5;
    const opFinalized =
      op &&
      (op.pagamento === "RECUSADO" ||
        op.pagamento === "CANCELADO" ||
        (op.pagamento === "APROVADO" &&
          (op.emailStatus === "email_sent" ||
            (op.emailStatus === "email_failed" && (!hasValidEmail || emailExhausted)))));
    if (opFinalized || wh.processingStatus === "processed" || wh.processingStatus === "not_found") {
      if (opFinalized && wh.processingStatus !== "processed") {
        wh.processingStatus = "processed";
        wh.processingLockUntil = undefined;
        wh.processedAt = wh.processedAt || new Date().toISOString();
        this.saveWebhooks();
      }
      return { status: "already_processed", log: { ...wh } };
    }
    if (
      wh.processingStatus === "processing" &&
      wh.processingLockUntil &&
      new Date(wh.processingLockUntil).getTime() > Date.now()
    ) {
      return { status: "in_flight", log: { ...wh } };
    }
    const leaseMs = Math.max(10000, Math.min(300000, Number(params.leaseMs) || 90000));
    wh.processingStatus = "processing";
    wh.processingLockUntil = new Date(Date.now() + leaseMs).toISOString();
    wh.processingAttempts = (wh.processingAttempts || 0) + 1;
    wh.lastProcessingError = undefined;
    this.saveWebhooks();
    return { status: "claimed", log: { ...wh } };
  }

  async completeWebhookProcessingLease(params: {
    eventKey: string;
    status: "processed" | "retryable" | "not_found";
    isApproved?: boolean;
    error?: string | null;
    nextReconcileDelayMs?: number;
  }): Promise<FACIWebhookLog | null> {
    await this.init();
    const wh = this.webhooks.find((w) => w.eventKey === params.eventKey);
    if (!wh) return null;
    wh.processingStatus = params.status;
    wh.processingLockUntil = undefined;
    if (typeof params.isApproved === "boolean") wh.isApproved = params.isApproved;
    wh.lastProcessingError = params.error ?? undefined;
    if (params.status === "processed" || params.status === "not_found") {
      wh.processedAt = wh.processedAt || new Date().toISOString();
      wh.nextReconcileAt = undefined;
    } else {
      wh.nextReconcileAt = new Date(Date.now() + Math.max(0, Number(params.nextReconcileDelayMs ?? 60000))).toISOString();
    }
    this.saveWebhooks();
    return { ...wh };
  }

  async withReconciliationLock<T>(
    _lockId: number,
    fn: () => Promise<T>
  ): Promise<{ acquired: boolean; result?: T }> {
    const result = await fn();
    return { acquired: true, result };
  }

  async listPendingWebhooksForReconciliation(params?: {
    limit?: number;
    staleQueuedMs?: number;
  }): Promise<FACIWebhookLog[]> {
    await this.init();
    const now = Date.now();
    const staleQueuedMs = Math.max(30000, Number(params?.staleQueuedMs) || 180000);
    const limit = Math.max(1, Math.min(50, Number(params?.limit) || 20));
    return this.webhooks
      .filter((w) => {
        if ((w.processingAttempts || 0) >= 25) return false;
        if (w.processingStatus === "enqueue_uncertain" || w.processingStatus === "retryable") {
          return !w.nextReconcileAt || new Date(w.nextReconcileAt).getTime() <= now;
        }
        if (w.processingStatus === "queued") {
          return !w.lastEnqueuedAt || new Date(w.lastEnqueuedAt).getTime() <= now - staleQueuedMs;
        }
        if (w.processingStatus === "processing") {
          return !w.processingLockUntil || new Date(w.processingLockUntil).getTime() <= now;
        }
        return false;
      })
      .slice(0, limit)
      .map((w) => ({ ...w }));
  }

  async listPendingOnlineOperationsForReconciliation(params?: {
    limit?: number;
    minAgeMs?: number;
    maxAgeHours?: number;
  }): Promise<FACIOperationRecord[]> {
    await this.init();
    const limit = Math.max(1, Math.min(50, Number(params?.limit) || 15));
    const minAgeMs = Math.max(0, Math.min(3600000, params?.minAgeMs ?? 60000));
    const now = Date.now();
    return Array.from(this.operations.values())
      .filter((op) => {
        if (
          op.pagamento !== "PENDENTE" ||
          op.estado !== "PENDENTE" ||
          op.origem !== "ONLINE_INFINITEPAY" ||
          !op.order_nsu
        ) {
          return false;
        }
        if (minAgeMs > 0 && op.createdAt) {
          const parsed = Date.parse(op.createdAt);
          if (Number.isFinite(parsed) && now - parsed < minAgeMs) {
            return false;
          }
        }
        return true;
      })
      .slice(0, limit)
      .map((op) => ({ ...op }));
  }

  async listPendingEmailsForReconciliation(limit = 20): Promise<FACIOperationRecord[]> {
    await this.init();
    const now = Date.now();
    const safeLimit = Math.max(1, Math.min(50, Number(limit) || 20));
    return Array.from(this.operations.values())
      .filter(
        (op) =>
          op.pagamento === "APROVADO" &&
          (op.emailStatus === "email_pending" ||
            (op.emailStatus === "email_sending" &&
              (!op.emailLockUntil || new Date(op.emailLockUntil).getTime() <= now)) ||
            (op.emailStatus === "email_failed" && (op.emailAttempts || 0) < 5))
      )
      .slice(0, safeLimit)
      .map((op) => ({ ...op }));
  }

  async markWebhookApproved(orderNsu: string, eventKey?: string): Promise<void> {
    await this.init();
    let changed = false;
    for (const wh of this.webhooks) {
      if (eventKey ? wh.eventKey === eventKey : wh.order_nsu === orderNsu) {
        wh.isApproved = true;
        changed = true;
      }
    }
    if (changed) this.saveWebhooks();
  }

  async listWebhookLogs(limit = 200): Promise<FACIWebhookLog[]> {
    await this.init();
    return this.webhooks.slice(0, limit);
  }

  async claimPostPaymentEmailLease(params: {
    codigo: string;
    isValidEmail: (email: unknown) => boolean;
    templateKey: string;
    leaseMs?: number;
  }): Promise<EmailLeaseClaimResult> {
    await this.init();
    const norm = normalizeFaciCode(params.codigo);
    const op = this.operations.get(norm);
    if (!op) return { status: "not_found" };
    if (op.pagamento !== "APROVADO") {
      return {
        status: "not_approved",
        operacao: { ...op },
        error: "Pagamento ainda não confirmado para envio de e-mail.",
      };
    }
    if (op.emailStatus === "email_sent" && op.emailSentAt) {
      return { status: "already_sent", operacao: { ...op } };
    }
    if (
      op.emailStatus === "email_sending" &&
      op.emailLockUntil &&
      new Date(op.emailLockUntil).getTime() > Date.now()
    ) {
      return {
        status: "in_flight",
        operacao: { ...op },
        error: "Envio já em andamento para esta operação.",
      };
    }

    const recipient = typeof op.clienteEmail === "string" ? op.clienteEmail.trim() : "";
    if (!params.isValidEmail(recipient)) {
      op.emailStatus = "email_failed";
      op.emailLockUntil = undefined;
      op.emailAttempts = (op.emailAttempts || 0) + 1;
      op.emailLastAttemptAt = new Date().toISOString();
      op.emailLastError = "E-mail do comprador ausente ou inválido na operação.";
      this.saveOperations();
      return {
        status: "invalid_email",
        operacao: { ...op },
        error: op.emailLastError,
      };
    }

    const leaseMs = Math.max(5000, Math.min(300000, Number(params.leaseMs) || 60000));
    op.emailStatus = "email_sending";
    op.emailLockUntil = new Date(Date.now() + leaseMs).toISOString();
    op.emailAttempts = (op.emailAttempts || 0) + 1;
    op.emailLastAttemptAt = new Date().toISOString();
    op.emailTemplateUsed = params.templateKey;
    op.emailRecipient = recipient;
    op.emailLastError = undefined;
    this.saveOperations();
    return { status: "claimed", operacao: { ...op } };
  }

  async failPostPaymentEmailWithoutLease(params: {
    codigo: string;
    templateKey: string;
    recipient: string;
    error: string;
  }): Promise<FACIOperationRecord | null> {
    await this.init();
    const norm = normalizeFaciCode(params.codigo);
    const op = this.operations.get(norm);
    if (!op) return null;
    op.emailStatus = "email_failed";
    op.emailLockUntil = undefined;
    op.emailAttempts = (op.emailAttempts || 0) + 1;
    op.emailLastAttemptAt = new Date().toISOString();
    op.emailTemplateUsed = params.templateKey;
    op.emailRecipient = params.recipient;
    op.emailLastError = params.error;
    this.saveOperations();
    return { ...op };
  }

  async completePostPaymentEmailLease(params: {
    codigo: string;
    success: boolean;
    messageId?: string;
    error?: string;
  }): Promise<FACIOperationRecord | null> {
    await this.init();
    const norm = normalizeFaciCode(params.codigo);
    const op = this.operations.get(norm);
    if (!op) return null;
    if (params.success) {
      op.emailStatus = "email_sent";
      op.emailSentAt = new Date().toISOString();
      op.emailLockUntil = undefined;
      op.emailMessageId = params.messageId || undefined;
      op.emailLastError = undefined;
    } else {
      op.emailStatus = "email_failed";
      op.emailLockUntil = undefined;
      op.emailLastError = params.error || "Falha no envio SMTP.";
    }
    this.saveOperations();
    return { ...op };
  }

  async listEcosystemStudies(): Promise<FACIEcosystemStudyRecord[]> {
    await this.init();
    return [...this.studies];
  }

  async createEcosystemStudy(
    study: FACIEcosystemStudyRecord
  ): Promise<FACIEcosystemStudyRecord> {
    await this.init();
    this.studies.unshift(study);
    this.saveStudies();
    return study;
  }

  async deleteEcosystemStudy(id: string): Promise<boolean> {
    await this.init();
    const initialLen = this.studies.length;
    this.studies = this.studies.filter((s) => s.id !== id);
    if (this.studies.length === initialLen) return false;
    this.saveStudies();
    return true;
  }

  async exportMinimizedSnapshotData(): Promise<FaciSnapshotPayload> {
    await this.init();
    return {
      operations: Array.from(this.operations.values()).map((op) => {
        const {
          materia: _m,
          materiaCliente: _mc,
          anexosInfo: _ai,
          contextoOpcional: _co,
          receipt_url: _ru,
          devolutiva: _dev,
          devolutivaOficial: _do,
          ...minimized
        } = op;
        return minimized;
      }),
      webhooks: this.webhooks.map(({ rawPayload: _rp, ...wh }) => wh),
      studies: [...this.studies],
      migrations: [],
      faciCodigoSeqLastValue: Math.max(1, this.orderCounter - 1),
    };
  }

  async getCounters(): Promise<{
    totalOperations: number;
    totalWebhooks: number;
    totalStudies: number;
    nextCounterEstimate: number;
  }> {
    await this.init();
    return {
      totalOperations: this.operations.size,
      totalWebhooks: this.webhooks.length,
      totalStudies: this.studies.length,
      nextCounterEstimate: this.orderCounter,
    };
  }
}

export class UnconfiguredFailClosedFaciStore implements FaciStore {
  readonly mode: FaciStorageMode = "unconfigured_fail_closed";
  readonly isDurable = false;

  private readonly reason: string;

  constructor(missingVars: string[]) {
    this.reason =
      missingVars.length > 0
        ? `Persistência PostgreSQL obrigatória não configurada em produção (ausente: ${missingVars.join(", ")}).`
        : "Persistência PostgreSQL obrigatória não configurada em produção.";
  }

  async init(): Promise<void> {
    // Não derruba o boot de rotas públicas, mas bloqueia qualquer operação comercial
  }

  async close(): Promise<void> {
    // noop
  }

  async checkConnectivity(): Promise<FaciStoreConnectivityReport> {
    return {
      mode: "unconfigured_fail_closed",
      configured: false,
      connected: false,
      migrationsApplied: false,
      failClosedActive: true,
      connectionType: "none",
      detail: this.reason,
    };
  }

  private fail(): never {
    throw new StoreUnavailableError(
      "Operação comercial indisponível: banco de dados durável obrigatório não configurado neste ambiente."
    );
  }

  async createOperation(): Promise<FACIOperationRecord> {
    return this.fail();
  }
  async getOperationByCode(): Promise<FACIOperationRecord | null> {
    return this.fail();
  }
  async getOperationByOrderNsu(): Promise<FACIOperationRecord | null> {
    return this.fail();
  }
  async updateOperation(): Promise<FACIOperationRecord | null> {
    return this.fail();
  }
  async listOperations(): Promise<FACIOperationRecord[]> {
    return this.fail();
  }
  async confirmPayment(): Promise<ConfirmPaymentResult> {
    return this.fail();
  }
  async recordWebhookEventIfNew(): Promise<{ inserted: boolean; log: FACIWebhookLog }> {
    return this.fail();
  }
  async reconcileWebhookTaskAfter409OrUncertain(): Promise<Webhook409ReconcileResult> {
    return this.fail();
  }
  async markWebhookEnqueueOutcome(): Promise<FACIWebhookLog | null> {
    return this.fail();
  }
  async claimWebhookProcessingLease(): Promise<WebhookLeaseClaimResult> {
    return this.fail();
  }
  async completeWebhookProcessingLease(): Promise<FACIWebhookLog | null> {
    return this.fail();
  }
  async withReconciliationLock<T>(): Promise<{ acquired: boolean; result?: T }> {
    return this.fail();
  }
  async listPendingWebhooksForReconciliation(): Promise<FACIWebhookLog[]> {
    return this.fail();
  }
  async listPendingOnlineOperationsForReconciliation(): Promise<FACIOperationRecord[]> {
    return this.fail();
  }
  async listPendingEmailsForReconciliation(): Promise<FACIOperationRecord[]> {
    return this.fail();
  }
  async markWebhookApproved(): Promise<void> {
    return this.fail();
  }
  async listWebhookLogs(): Promise<FACIWebhookLog[]> {
    return this.fail();
  }
  async claimPostPaymentEmailLease(): Promise<EmailLeaseClaimResult> {
    return this.fail();
  }
  async failPostPaymentEmailWithoutLease(): Promise<FACIOperationRecord | null> {
    return this.fail();
  }
  async completePostPaymentEmailLease(): Promise<FACIOperationRecord | null> {
    return this.fail();
  }
  async listEcosystemStudies(): Promise<FACIEcosystemStudyRecord[]> {
    return this.fail();
  }
  async createEcosystemStudy(): Promise<FACIEcosystemStudyRecord> {
    return this.fail();
  }
  async deleteEcosystemStudy(): Promise<boolean> {
    return this.fail();
  }
  async exportMinimizedSnapshotData(): Promise<FaciSnapshotPayload> {
    return this.fail();
  }
  async getCounters(): Promise<{
    totalOperations: number;
    totalWebhooks: number;
    totalStudies: number;
    nextCounterEstimate: number;
  }> {
    return {
      totalOperations: 0,
      totalWebhooks: 0,
      totalStudies: 0,
      nextCounterEstimate: 1,
    };
  }
}

export function createFaciStoreFromEnv(): FaciStore {
  const isProd = (process.env.NODE_ENV || "").trim().toLowerCase() === "production";
  const explicitMode = (process.env.FACI_STORAGE_MODE || "").trim().toLowerCase();
  const pgResolved = resolvePostgresConfigFromEnv();

  if (isProd) {
    if (explicitMode === "local") {
      console.error(
        "[FaciStore] FACI_STORAGE_MODE=local foi ignorado em NODE_ENV=production. Fail-closed obrigatório sem PostgreSQL."
      );
    }
    if (!pgResolved.configured || !pgResolved.poolConfig) {
      console.error(
        `[FaciStore] FAIL-CLOSED ATIVO em produção: PostgreSQL não configurado (${pgResolved.missingVars.join(", ")}). Operações comerciais bloqueadas.`
      );
      return new UnconfiguredFailClosedFaciStore(pgResolved.missingVars);
    }
    return new PostgresFaciStore({
      poolConfig: pgResolved.poolConfig,
      webhookPoolConfig: pgResolved.webhookPoolConfig || undefined,
      connectionType: pgResolved.connectionType,
    });
  }

  if (explicitMode === "postgres") {
    if (!pgResolved.configured || !pgResolved.poolConfig) {
      console.error(
        `[FaciStore] FACI_STORAGE_MODE=postgres sem configuração PG completa (${pgResolved.missingVars.join(", ")}). Fail-closed ativo.`
      );
      return new UnconfiguredFailClosedFaciStore(pgResolved.missingVars);
    }
    return new PostgresFaciStore({
      poolConfig: pgResolved.poolConfig,
      webhookPoolConfig: pgResolved.webhookPoolConfig || undefined,
      connectionType: pgResolved.connectionType,
    });
  }

  if (explicitMode !== "local" && pgResolved.configured && pgResolved.poolConfig) {
    return new PostgresFaciStore({
      poolConfig: pgResolved.poolConfig,
      webhookPoolConfig: pgResolved.webhookPoolConfig || undefined,
      connectionType: pgResolved.connectionType,
    });
  }

  return new LocalJsonFaciStore();
}
