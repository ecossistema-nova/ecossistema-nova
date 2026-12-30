-- 001_faci_post_payment.down.sql
-- Reverts 001_faci_post_payment.up.sql cleanly.

DROP INDEX IF EXISTS idx_faci_ecosystem_studies_created_at;
DROP TABLE IF EXISTS faci_ecosystem_studies;

DROP INDEX IF EXISTS idx_faci_webhook_events_created_at;
DROP INDEX IF EXISTS idx_faci_webhook_events_order_nsu;
DROP TABLE IF EXISTS faci_webhook_events;

DROP INDEX IF EXISTS idx_faci_operations_created_at;
DROP INDEX IF EXISTS idx_faci_operations_pagamento_email_status;
DROP TABLE IF EXISTS faci_operations;

DROP SEQUENCE IF EXISTS faci_codigo_seq;
DELETE FROM faci_schema_migrations WHERE version = '001_faci_post_payment';
