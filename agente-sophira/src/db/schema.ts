import {
  bigint,
  bigserial,
  boolean,
  index,
  integer,
  jsonb,
  pgSequence,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const faciCodigoSeq = pgSequence("faci_codigo_seq", {
  startWith: "1",
  increment: "1",
});

export const faciSchemaMigrations = pgTable("faci_schema_migrations", {
  version: text("version").primaryKey(),
  appliedAt: timestamp("applied_at", { withTimezone: true }).notNull().defaultNow(),
});

export const faciOperations = pgTable(
  "faci_operations",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    codigo: text("codigo").notNull().unique(),
    orderNsu: text("order_nsu").notNull().unique(),
    modalidade: text("modalidade").notNull(),
    modalidadeNome: text("modalidade_nome").notNull(),
    valor: integer("valor").notNull(),
    expectedAmountCentavos: integer("expected_amount_centavos").notNull(),
    paidAmountCentavos: integer("paid_amount_centavos"),
    pagamento: text("pagamento").notNull().default("PENDENTE"),
    estado: text("estado").notNull().default("PENDENTE"),
    origem: text("origem"),
    metodoPagamento: text("metodo_pagamento"),
    transactionNsu: text("transaction_nsu"),
    slug: text("slug"),
    paymentVerifiedAt: timestamp("payment_verified_at", { withTimezone: true }),
    paymentVerificationSource: text("payment_verification_source"),
    receiptUrl: text("receipt_url"),
    checkoutUrl: text("checkout_url"),
    paidAt: text("paid_at"),
    clienteNome: text("cliente_nome"),
    clienteEmail: text("cliente_email"),
    observacao: text("observacao"),
    operador: text("operador").notNull().default("HUMANO"),
    materia: text("materia"),
    materiaCliente: text("materia_cliente"),
    materialEnviadoEm: text("material_enviado_em"),
    anexosInfo: jsonb("anexos_info"),
    contextoOpcional: text("contexto_opcional"),
    conceitoPrincipal: text("conceito_principal"),
    complementos: jsonb("complementos"),
    trocasUtilizadas: integer("trocas_utilizadas").notNull().default(0),
    trocasDisponiveis: integer("trocas_disponiveis").notNull().default(1),
    operacaoTipo: text("operacao_tipo"),
    marchas: jsonb("marchas"),
    devolutiva: jsonb("devolutiva"),
    devolutivaOficial: text("devolutiva_oficial"),
    dataConclusao: text("data_conclusao"),
    emailStatus: text("email_status").notNull().default("pending_payment"),
    emailLockUntil: timestamp("email_lock_until", { withTimezone: true }),
    emailAttempts: integer("email_attempts").notNull().default(0),
    emailLastAttemptAt: timestamp("email_last_attempt_at", { withTimezone: true }),
    emailSentAt: timestamp("email_sent_at", { withTimezone: true }),
    emailMessageId: text("email_message_id"),
    emailLastError: text("email_last_error"),
    emailRecipient: text("email_recipient"),
    emailTemplateUsed: text("email_template_used"),
    createdAtLabel: text("created_at_label"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("idx_faci_operations_pagamento_email_status").on(
      table.pagamento,
      table.emailStatus,
      table.emailLockUntil
    ),
    index("idx_faci_operations_created_at").on(table.createdAt),
  ]
);

export const faciWebhookEvents = pgTable(
  "faci_webhook_events",
  {
    eventKey: text("event_key").primaryKey(),
    id: text("id").notNull().unique(),
    endpoint: text("endpoint").notNull(),
    orderNsu: text("order_nsu").notNull(),
    transactionNsu: text("transaction_nsu"),
    slug: text("slug"),
    status: text("status").notNull(),
    isApproved: boolean("is_approved").notNull().default(false),
    codigo: text("codigo"),
    rawPayload: jsonb("raw_payload").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    processingStatus: text("processing_status").notNull().default("queued"),
    taskGeneration: integer("task_generation").notNull().default(1),
    cloudTaskName: text("cloud_task_name"),
    processingAttempts: integer("processing_attempts").notNull().default(0),
    processingLockUntil: timestamp("processing_lock_until", { withTimezone: true }),
    lastEnqueuedAt: timestamp("last_enqueued_at", { withTimezone: true }),
    nextReconcileAt: timestamp("next_reconcile_at", { withTimezone: true }),
    lastProcessingError: text("last_processing_error"),
    processedAt: timestamp("processed_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("idx_faci_webhook_events_order_nsu").on(table.orderNsu, table.createdAt),
    index("idx_faci_webhook_events_created_at").on(table.createdAt),
  ]
);

export const faciEcosystemStudies = pgTable(
  "faci_ecosystem_studies",
  {
    id: text("id").primaryKey(),
    codigoOperacao: text("codigo_operacao").notNull(),
    autorizadoEm: text("autorizado_em").notNull(),
    dataLabel: text("data_label").notNull(),
    modalidade: text("modalidade").notNull(),
    modalidadeNome: text("modalidade_nome").notNull(),
    operacaoTipo: text("operacao_tipo").notNull(),
    marchasEmpregadas: jsonb("marchas_empregadas").notNull(),
    trocasUtilizadas: integer("trocas_utilizadas").notNull().default(0),
    trocasDisponiveis: integer("trocas_disponiveis").notNull().default(1),
    pontosEmergentesQtd: integer("pontos_emergentes_qtd").notNull().default(3),
    pontosEmergentesTitulos: jsonb("pontos_emergentes_titulos"),
    caracteristicasOperacionais: jsonb("caracteristicas_operacionais").notNull(),
    observacaoEstudo: text("observacao_estudo"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("idx_faci_ecosystem_studies_created_at").on(table.createdAt)]
);

export type FaciOperationRow = typeof faciOperations.$inferSelect;
export type FaciWebhookEventRow = typeof faciWebhookEvents.$inferSelect;
export type FaciEcosystemStudyRow = typeof faciEcosystemStudies.$inferSelect;
export const _keepBigintImport = bigint;
