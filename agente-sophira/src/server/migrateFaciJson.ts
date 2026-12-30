import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { Pool } from "pg";
import {
  normalizeFaciCode,
  resolvePostgresConfigFromEnv,
  type FACIEcosystemStudyRecord,
  type FACIOperationRecord,
  type FACIWebhookLog,
  type PostgresPoolLike,
} from "./faciStore";
import { getProductSpec } from "./postPaymentService";

export interface LegacyJsonMigrationSummary {
  operationsRead: number;
  operationsInserted: number;
  operationsSkipped: number;
  webhooksRead: number;
  webhooksInserted: number;
  webhooksSkipped: number;
  studiesRead: number;
  studiesInserted: number;
  studiesSkipped: number;
  maxSeqAssigned: number;
}

function readJsonArraySafe<T>(filePath: string): T[] {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, "utf-8").trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

function parseIsoOrNull(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const dt = new Date(value.trim());
  return Number.isNaN(dt.getTime()) ? null : dt.toISOString();
}

export async function importLegacyJsonToPostgres(params: {
  pool: PostgresPoolLike;
  dataDir?: string;
  migrationsDir?: string;
}): Promise<LegacyJsonMigrationSummary> {
  const dataDir = params.dataDir || path.join(process.cwd(), "data");
  const migrationsDir = params.migrationsDir || path.resolve(process.cwd(), "migrations");

  const opsList = readJsonArraySafe<FACIOperationRecord>(
    path.join(dataDir, "faci_operations.json")
  );
  const webhooksList = readJsonArraySafe<FACIWebhookLog>(
    path.join(dataDir, "faci_webhooks.json")
  );
  const studiesList = readJsonArraySafe<FACIEcosystemStudyRecord>(
    path.join(dataDir, "faci_ecosystem_studies.json")
  );

  const summary: LegacyJsonMigrationSummary = {
    operationsRead: opsList.length,
    operationsInserted: 0,
    operationsSkipped: 0,
    webhooksRead: webhooksList.length,
    webhooksInserted: 0,
    webhooksSkipped: 0,
    studiesRead: studiesList.length,
    studiesInserted: 0,
    studiesSkipped: 0,
    maxSeqAssigned: 0,
  };

  const client = await params.pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(78642026)");

    const migrationFiles = [
      { version: "001_faci_post_payment", file: "001_faci_post_payment.up.sql" },
      { version: "002_webhook_async_processing", file: "002_webhook_async_processing.up.sql" },
    ];
    for (const mig of migrationFiles) {
      const migCheck = await client.query<{ tbl: string | null }>(
        "SELECT to_regclass('public.faci_schema_migrations') AS tbl"
      );
      let alreadyApplied = false;
      if (migCheck.rows[0]?.tbl) {
        const appliedRes = await client.query<{ version: string }>(
          "SELECT version FROM faci_schema_migrations WHERE version = $1",
          [mig.version]
        );
        alreadyApplied = (appliedRes.rowCount || 0) > 0;
      }
      if (!alreadyApplied) {
        const upSqlPath = path.join(migrationsDir, mig.file);
        const sql = fs.readFileSync(upSqlPath, "utf-8");
        await client.query(sql);
        await client.query(
          `INSERT INTO faci_schema_migrations (version)
           VALUES ($1)
           ON CONFLICT (version) DO NOTHING`,
          [mig.version]
        );
      }
    }

    for (const op of opsList) {
      if (!op || !op.codigo || !op.order_nsu) {
        summary.operationsSkipped += 1;
        continue;
      }
      const normCodigo = normalizeFaciCode(op.codigo);
      const spec = getProductSpec(op.modalidade);
      const valorNum = Math.round(Number(op.valor || spec?.valor || 0));
      const expectedCentavos = Math.round(
        Number(op.expectedAmountCentavos || spec?.expectedAmountCentavos || valorNum * 100)
      );
      const emailStatus =
        op.emailStatus === "email_sending"
          ? "email_pending"
          : op.emailStatus || "pending_payment";

      const res = await client.query(
        `INSERT INTO faci_operations (
          codigo, order_nsu, modalidade, modalidade_nome, valor, expected_amount_centavos,
          paid_amount_centavos, pagamento, estado, origem, metodo_pagamento,
          transaction_nsu, slug, payment_verified_at, payment_verification_source,
          receipt_url, checkout_url, created_at_label, paid_at,
          cliente_nome, cliente_email, observacao, operador,
          materia, materia_cliente, material_enviado_em, anexos_info,
          contexto_opcional, conceito_principal, complementos,
          trocas_utilizadas, trocas_disponiveis, operacao_tipo, marchas,
          devolutiva, devolutiva_oficial, data_conclusao,
          email_status, email_lock_until, email_attempts, email_last_attempt_at,
          email_sent_at, email_message_id, email_last_error, email_recipient, email_template_used
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11,
          $12, $13, $14::timestamptz, $15,
          $16, $17, $18, $19,
          $20, $21, $22, $23,
          $24, $25, $26, $27::jsonb,
          $28, $29, $30::jsonb,
          $31, $32, $33, $34::jsonb,
          $35::jsonb, $36, $37,
          $38, NULL, $39, $40::timestamptz,
          $41::timestamptz, $42, $43, $44, $45
        )
        ON CONFLICT (order_nsu) DO NOTHING`,
        [
          normCodigo,
          op.order_nsu.trim(),
          op.modalidade,
          op.modalidadeNome || spec?.modalidadeNome || op.modalidade,
          valorNum,
          expectedCentavos,
          typeof op.paidAmountCentavos === "number" ? Math.round(op.paidAmountCentavos) : null,
          op.pagamento || "PENDENTE",
          op.estado || "PENDENTE",
          op.origem || null,
          op.metodoPagamento || null,
          op.transaction_nsu || null,
          op.slug || null,
          parseIsoOrNull(op.paymentVerifiedAt),
          op.paymentVerificationSource || null,
          op.receipt_url || null,
          op.checkoutUrl || null,
          op.createdAt || null,
          op.paidAt || null,
          op.clienteNome || null,
          op.clienteEmail || null,
          op.observacao || null,
          op.operador || "HUMANO",
          op.materia || null,
          op.materiaCliente || null,
          op.materialEnviadoEm || null,
          op.anexosInfo ? JSON.stringify(op.anexosInfo) : null,
          op.contextoOpcional || null,
          op.conceitoPrincipal || null,
          op.complementos ? JSON.stringify(op.complementos) : null,
          Number(op.trocasUtilizadas || 0),
          Number(op.trocasDisponiveis ?? spec?.trocasDisponiveis ?? 1),
          op.operacaoTipo || null,
          op.marchas ? JSON.stringify(op.marchas) : null,
          op.devolutiva ? JSON.stringify(op.devolutiva) : null,
          op.devolutivaOficial || null,
          op.dataConclusao || null,
          emailStatus,
          Number(op.emailAttempts || 0),
          parseIsoOrNull(op.emailLastAttemptAt),
          parseIsoOrNull(op.emailSentAt),
          op.emailMessageId || null,
          op.emailLastError || null,
          op.emailRecipient || null,
          op.emailTemplateUsed || null,
        ]
      );

      if ((res.rowCount || 0) > 0) {
        summary.operationsInserted += 1;
      } else {
        summary.operationsSkipped += 1;
      }
    }

    const seqRes = await client.query<{ max_num: string | null }>(
      `SELECT MAX(CAST((regexp_match(codigo, '(\\d+)'))[1] AS BIGINT))::text AS max_num
       FROM faci_operations`
    );
    const maxNum = Number(seqRes.rows[0]?.max_num || 0);
    if (maxNum > 0) {
      await client.query("SELECT setval('faci_codigo_seq', $1, true)", [maxNum]);
      summary.maxSeqAssigned = maxNum;
    }

    for (const wh of webhooksList) {
      if (!wh || !wh.order_nsu || !wh.id) {
        summary.webhooksSkipped += 1;
        continue;
      }
      const eventKey =
        wh.eventKey ||
        `${wh.order_nsu}::${wh.transaction_nsu || wh.slug || "no_tx"}::${(wh.status || "").toLowerCase()}`;
      const res = await client.query(
        `INSERT INTO faci_webhook_events (
          event_key, id, endpoint, order_nsu, transaction_nsu, slug,
          status, is_approved, codigo, raw_payload, created_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10::jsonb, COALESCE($11::timestamptz, NOW())
        )
        ON CONFLICT (event_key) DO NOTHING`,
        [
          eventKey,
          wh.id,
          wh.endpoint || "/api/webhook/infinitepay",
          wh.order_nsu,
          wh.transaction_nsu || null,
          wh.slug || null,
          wh.status || "unknown",
          Boolean(wh.isApproved),
          wh.codigo || null,
          JSON.stringify(wh.rawPayload ?? {}),
          parseIsoOrNull(wh.timestamp),
        ]
      );
      if ((res.rowCount || 0) > 0) {
        summary.webhooksInserted += 1;
      } else {
        summary.webhooksSkipped += 1;
      }
    }

    for (const st of studiesList) {
      if (!st || !st.id) {
        summary.studiesSkipped += 1;
        continue;
      }
      const res = await client.query(
        `INSERT INTO faci_ecosystem_studies (
          id, codigo_operacao, autorizado_em, data_label, modalidade, modalidade_nome,
          operacao_tipo, marchas_empregadas, trocas_utilizadas, trocas_disponiveis,
          pontos_emergentes_qtd, pontos_emergentes_titulos, caracteristicas_operacionais,
          observacao_estudo
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8::jsonb, $9, $10,
          $11, $12::jsonb, $13::jsonb, $14
        )
        ON CONFLICT (id) DO NOTHING`,
        [
          st.id,
          st.codigoOperacao || "AVULSO",
          st.autorizadoEm || "",
          st.data || "",
          st.modalidade || "1_marcha",
          st.modalidadeNome || "",
          st.operacaoTipo || "tanto_faz",
          JSON.stringify(st.marchasEmpregadas || []),
          Number(st.trocasUtilizadas || 0),
          Number(st.trocasDisponiveis || 1),
          Number(st.pontosEmergentesQtd || 3),
          st.pontosEmergentesTitulos ? JSON.stringify(st.pontosEmergentesTitulos) : null,
          JSON.stringify(st.caracteristicasOperacionais || {}),
          st.observacaoEstudo || null,
        ]
      );
      if ((res.rowCount || 0) > 0) {
        summary.studiesInserted += 1;
      } else {
        summary.studiesSkipped += 1;
      }
    }

    await client.query("COMMIT");
    return summary;
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

const isDirectExecution =
  typeof process !== "undefined" &&
  Array.isArray(process.argv) &&
  Boolean(process.argv[1]) &&
  process.argv[1].endsWith("migrateFaciJson.ts");

if (isDirectExecution) {
  dotenv.config();
  const resolved = resolvePostgresConfigFromEnv();
  if (!resolved.configured || !resolved.poolConfig) {
    console.error(
      `[Migrate JSON->PG] PostgreSQL não configurado (${resolved.missingVars.join(", ")}).`
    );
    process.exit(1);
  }
  const pool = new Pool(resolved.poolConfig);
  importLegacyJsonToPostgres({ pool })
    .then((summary) => {
      console.log("[Migrate JSON->PG] Importação idempotente concluída:", JSON.stringify(summary));
    })
    .catch((err) => {
      console.error("[Migrate JSON->PG] Falha:", err?.message || err);
      process.exitCode = 1;
    })
    .finally(() => pool.end());
}
