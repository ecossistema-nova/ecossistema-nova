-- 002_webhook_async_processing.down.sql
DROP INDEX IF EXISTS idx_faci_webhook_events_pending_reconcile;

ALTER TABLE faci_webhook_events
  DROP COLUMN IF EXISTS updated_at,
  DROP COLUMN IF EXISTS processed_at,
  DROP COLUMN IF EXISTS last_processing_error,
  DROP COLUMN IF EXISTS next_reconcile_at,
  DROP COLUMN IF EXISTS last_enqueued_at,
  DROP COLUMN IF EXISTS processing_lock_until,
  DROP COLUMN IF EXISTS processing_attempts,
  DROP COLUMN IF EXISTS cloud_task_name,
  DROP COLUMN IF EXISTS task_generation,
  DROP COLUMN IF EXISTS processing_status;
