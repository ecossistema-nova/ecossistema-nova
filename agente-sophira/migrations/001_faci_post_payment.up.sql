-- 001_faci_post_payment.up.sql
-- Durable PostgreSQL persistence schema for N.O.V.A. / Sophira Beta F.A.C.I. operations,
-- InfinitePay webhook deduplication, transactional email outbox/leases, and ecosystem studies.

CREATE TABLE IF NOT EXISTS faci_schema_migrations (
  version TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE SEQUENCE IF NOT EXISTS faci_codigo_seq START WITH 1 INCREMENT BY 1;

CREATE TABLE IF NOT EXISTS faci_operations (
  id BIGSERIAL PRIMARY KEY,
  codigo TEXT NOT NULL UNIQUE,
  order_nsu TEXT NOT NULL UNIQUE,
  modalidade TEXT NOT NULL,
  modalidade_nome TEXT NOT NULL,
  valor INTEGER NOT NULL CHECK (valor >= 0),
  expected_amount_centavos INTEGER NOT NULL CHECK (expected_amount_centavos >= 0),
  paid_amount_centavos INTEGER CHECK (paid_amount_centavos IS NULL OR paid_amount_centavos >= 0),
  pagamento TEXT NOT NULL DEFAULT 'PENDENTE'
    CHECK (pagamento IN ('PENDENTE', 'APROVADO', 'RECUSADO', 'CANCELADO')),
  estado TEXT NOT NULL DEFAULT 'PENDENTE',
  origem TEXT,
  metodo_pagamento TEXT,
  transaction_nsu TEXT,
  slug TEXT,
  payment_verified_at TIMESTAMPTZ,
  payment_verification_source TEXT,
  receipt_url TEXT,
  checkout_url TEXT,
  paid_at TEXT,
  cliente_nome TEXT,
  cliente_email TEXT,
  observacao TEXT,
  operador TEXT NOT NULL DEFAULT 'HUMANO',
  materia TEXT,
  materia_cliente TEXT,
  material_enviado_em TEXT,
  anexos_info JSONB,
  contexto_opcional TEXT,
  conceito_principal TEXT,
  complementos JSONB,
  trocas_utilizadas INTEGER NOT NULL DEFAULT 0,
  trocas_disponiveis INTEGER NOT NULL DEFAULT 1,
  operacao_tipo TEXT,
  marchas JSONB,
  devolutiva JSONB,
  devolutiva_oficial TEXT,
  data_conclusao TEXT,
  email_status TEXT NOT NULL DEFAULT 'pending_payment'
    CHECK (email_status IN ('pending_payment', 'email_pending', 'email_sending', 'email_sent', 'email_failed')),
  email_lock_until TIMESTAMPTZ,
  email_attempts INTEGER NOT NULL DEFAULT 0,
  email_last_attempt_at TIMESTAMPTZ,
  email_sent_at TIMESTAMPTZ,
  email_message_id TEXT,
  email_last_error TEXT,
  email_recipient TEXT,
  email_template_used TEXT,
  created_at_label TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_faci_operations_pagamento_email_status
  ON faci_operations (pagamento, email_status, email_lock_until);

CREATE INDEX IF NOT EXISTS idx_faci_operations_created_at
  ON faci_operations (created_at DESC);

CREATE TABLE IF NOT EXISTS faci_webhook_events (
  event_key TEXT PRIMARY KEY,
  id TEXT NOT NULL UNIQUE,
  endpoint TEXT NOT NULL,
  order_nsu TEXT NOT NULL,
  transaction_nsu TEXT,
  slug TEXT,
  status TEXT NOT NULL,
  is_approved BOOLEAN NOT NULL DEFAULT FALSE,
  codigo TEXT,
  raw_payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_faci_webhook_events_order_nsu
  ON faci_webhook_events (order_nsu, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_faci_webhook_events_created_at
  ON faci_webhook_events (created_at DESC);

CREATE TABLE IF NOT EXISTS faci_ecosystem_studies (
  id TEXT PRIMARY KEY,
  codigo_operacao TEXT NOT NULL,
  autorizado_em TEXT NOT NULL,
  data_label TEXT NOT NULL,
  modalidade TEXT NOT NULL,
  modalidade_nome TEXT NOT NULL,
  operacao_tipo TEXT NOT NULL,
  marchas_empregadas JSONB NOT NULL,
  trocas_utilizadas INTEGER NOT NULL DEFAULT 0,
  trocas_disponiveis INTEGER NOT NULL DEFAULT 1,
  pontos_emergentes_qtd INTEGER NOT NULL DEFAULT 3,
  pontos_emergentes_titulos JSONB,
  caracteristicas_operacionais JSONB NOT NULL,
  observacao_estudo TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_faci_ecosystem_studies_created_at
  ON faci_ecosystem_studies (created_at DESC);
