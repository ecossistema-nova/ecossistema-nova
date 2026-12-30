-- 002_webhook_async_processing.up.sql
-- Additive schema for durable async webhook processing (Cloud Tasks + Reconciliator)
-- Preserves 001_faci_post_payment intact and keeps runtime privileges minimal.

ALTER TABLE faci_webhook_events
  ADD COLUMN IF NOT EXISTS processing_status TEXT NOT NULL DEFAULT 'queued'
    CHECK (processing_status IN ('queued', 'enqueue_uncertain', 'processing', 'retryable', 'processed', 'not_found')),
  ADD COLUMN IF NOT EXISTS task_generation INTEGER NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS cloud_task_name TEXT,
  ADD COLUMN IF NOT EXISTS processing_attempts INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS processing_lock_until TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS last_enqueued_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS next_reconcile_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS last_processing_error TEXT,
  ADD COLUMN IF NOT EXISTS processed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

UPDATE faci_webhook_events
SET processing_status = 'processed',
    processed_at = COALESCE(processed_at, NOW()),
    updated_at = NOW()
WHERE is_approved = TRUE
  AND processing_status = 'queued';

CREATE INDEX IF NOT EXISTS idx_faci_webhook_events_pending_reconcile
  ON faci_webhook_events (processing_status, last_enqueued_at, next_reconcile_at, processing_lock_until)
  WHERE processing_status NOT IN ('processed', 'not_found');
