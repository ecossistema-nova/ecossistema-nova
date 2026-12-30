import crypto from "crypto";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { GoogleAuth } from "google-auth-library";
import { Pool } from "pg";
import type { FaciSnapshotPayload, FaciStore } from "./faciStore";

dotenv.config();

export interface SignedSnapshotEnvelope {
  version: "1.0";
  scope: "nova_faci_operational_minimized";
  createdAt: string;
  payloadSha256: string;
  hmacSha256: string;
  counts: {
    operations: number;
    webhooks: number;
    studies: number;
    migrations: number;
    faciCodigoSeqLastValue: number;
  };
  data: FaciSnapshotPayload;
}

export interface GcsBackupUploadResult {
  uploaded: boolean;
  bucket: string;
  dailyObjectName: string;
  monthlyObjectName?: string;
  payloadSha256: string;
  hmacSha256: string;
  bytes: number;
}

function getBackupSigningKey(): string {
  return (process.env.BACKUP_SIGNING_KEY || "").trim();
}

export function computePayloadSha256(data: FaciSnapshotPayload): string {
  return crypto
    .createHash("sha256")
    .update(JSON.stringify(data), "utf-8")
    .digest("hex");
}

export function computeSnapshotHmac(params: {
  version: string;
  createdAt: string;
  scope: string;
  payloadSha256: string;
  signingKey: string;
}): string {
  return crypto
    .createHmac("sha256", params.signingKey)
    .update(`${params.version}|${params.createdAt}|${params.scope}|${params.payloadSha256}`)
    .digest("hex");
}

export function buildSignedSnapshotEnvelope(
  data: FaciSnapshotPayload,
  signingKey?: string
): SignedSnapshotEnvelope {
  const key = (signingKey ?? getBackupSigningKey()).trim();
  if (!key) {
    throw new Error(
      "BACKUP_SIGNING_KEY ausente: assinatura autenticada HMAC-SHA256 é obrigatória para snapshots."
    );
  }

  const version = "1.0" as const;
  const scope = "nova_faci_operational_minimized" as const;
  const createdAt = new Date().toISOString();
  const payloadSha256 = computePayloadSha256(data);
  const hmacSha256 = computeSnapshotHmac({
    version,
    createdAt,
    scope,
    payloadSha256,
    signingKey: key,
  });

  return {
    version,
    scope,
    createdAt,
    payloadSha256,
    hmacSha256,
    counts: {
      operations: data.operations.length,
      webhooks: data.webhooks.length,
      studies: data.studies.length,
      migrations: data.migrations.length,
      faciCodigoSeqLastValue: data.faciCodigoSeqLastValue,
    },
    data,
  };
}

export function verifySignedSnapshotEnvelope(
  envelope: SignedSnapshotEnvelope,
  signingKey?: string
): { valid: boolean; reason?: string } {
  if (!envelope || envelope.version !== "1.0" || !envelope.data) {
    return { valid: false, reason: "Formato ou versão de snapshot inválido." };
  }
  const key = (signingKey ?? getBackupSigningKey()).trim();
  if (!key) {
    return {
      valid: false,
      reason: "BACKUP_SIGNING_KEY não informada para validar assinatura autenticada HMAC-SHA256.",
    };
  }

  const recomputedSha = computePayloadSha256(envelope.data);
  if (recomputedSha.length !== String(envelope.payloadSha256 || "").length) {
    return { valid: false, reason: "Divergência de comprimento no payloadSha256." };
  }
  const shaOk = crypto.timingSafeEqual(
    Buffer.from(recomputedSha, "utf-8"),
    Buffer.from(String(envelope.payloadSha256), "utf-8")
  );
  if (!shaOk) {
    return { valid: false, reason: "Falha de integridade: payloadSha256 não confere." };
  }

  const recomputedHmac = computeSnapshotHmac({
    version: envelope.version,
    createdAt: envelope.createdAt,
    scope: envelope.scope,
    payloadSha256: envelope.payloadSha256,
    signingKey: key,
  });
  if (recomputedHmac.length !== String(envelope.hmacSha256 || "").length) {
    return { valid: false, reason: "Divergência de comprimento no hmacSha256." };
  }
  const hmacOk = crypto.timingSafeEqual(
    Buffer.from(recomputedHmac, "utf-8"),
    Buffer.from(String(envelope.hmacSha256), "utf-8")
  );
  if (!hmacOk) {
    return { valid: false, reason: "Falha de autenticidade: hmacSha256 inválido." };
  }

  return { valid: true };
}

export function buildImmutableSnapshotObjectNames(now = new Date()): {
  dailyObjectName: string;
  monthlyObjectName: string;
  isFirstDayOfMonthBrt: boolean;
} {
  const isoCompact = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  const shortHex = crypto.randomBytes(4).toString("hex");

  const brtParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const [, brtMonth, brtDay] = brtParts.split("-");
  const brtYear = brtParts.split("-")[0];

  // Immutable unique object names ensure pure CREATE semantics compatible with roles/storage.objectCreator
  return {
    dailyObjectName: `daily/${yyyy}/${mm}/backup-${isoCompact}-${shortHex}.json`,
    monthlyObjectName: `monthly/${brtYear}/${brtMonth}/backup-${isoCompact}-${shortHex}.json`,
    isFirstDayOfMonthBrt: brtDay === "01",
  };
}

async function uploadImmutableObjectToGcs(params: {
  bucket: string;
  objectName: string;
  content: string;
  accessToken: string;
}): Promise<void> {
  const encodedName = encodeURIComponent(params.objectName);
  // ifGenerationMatch=0 enforces pure object creation (no overwrite), compatible with roles/storage.objectCreator
  const url = `https://storage.googleapis.com/upload/storage/v1/b/${encodeURIComponent(
    params.bucket
  )}/o?uploadType=media&name=${encodedName}&ifGenerationMatch=0`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${params.accessToken}`,
        "Content-Type": "application/json; charset=utf-8",
      },
      body: params.content,
      signal: controller.signal,
    });
    if (!resp.ok) {
      const txt = await resp.text().catch(() => "");
      throw new Error(`GCS upload (${params.objectName}) retornou HTTP ${resp.status}: ${txt.slice(0, 220)}`);
    }
  } finally {
    clearTimeout(timer);
  }
}

export async function exportAndUploadBackupToGcs(params: {
  store: FaciStore;
  includeMonthly?: boolean;
}): Promise<GcsBackupUploadResult> {
  const bucket = (process.env.GCS_BACKUP_BUCKET || "").trim();
  if (!bucket) {
    throw new Error("GCS_BACKUP_BUCKET não configurado no ambiente.");
  }

  const rawData = await params.store.exportMinimizedSnapshotData();
  const envelope = buildSignedSnapshotEnvelope(rawData);
  const serialized = JSON.stringify(envelope, null, 2);

  const auth = new GoogleAuth({
    scopes: ["https://www.googleapis.com/auth/devstorage.read_write"],
  });
  const client = await auth.getClient();
  const tokenRes = await client.getAccessToken();
  const accessToken =
    typeof tokenRes === "string" ? tokenRes : tokenRes?.token || "";
  if (!accessToken) {
    throw new Error("Token OAuth Google Cloud Storage vazio.");
  }

  const names = buildImmutableSnapshotObjectNames(new Date());
  await uploadImmutableObjectToGcs({
    bucket,
    objectName: names.dailyObjectName,
    content: serialized,
    accessToken,
  });

  let monthlyObjectName: string | undefined;
  if (params.includeMonthly || names.isFirstDayOfMonthBrt) {
    await uploadImmutableObjectToGcs({
      bucket,
      objectName: names.monthlyObjectName,
      content: serialized,
      accessToken,
    });
    monthlyObjectName = names.monthlyObjectName;
  }

  return {
    uploaded: true,
    bucket,
    dailyObjectName: names.dailyObjectName,
    ...(monthlyObjectName ? { monthlyObjectName } : {}),
    payloadSha256: envelope.payloadSha256,
    hmacSha256: envelope.hmacSha256,
    bytes: Buffer.byteLength(serialized, "utf-8"),
  };
}

export async function verifyAndOptionallyRestoreFromFileCli(args: string[]): Promise<void> {
  const fileArg = args.find((a) => a.startsWith("--file="))?.slice(7) || "";
  const verifyOnly = args.includes("--verify-only");
  const doRestore = args.includes("--restore");
  const confirmDb =
    args.find((a) => a.startsWith("--confirm-database="))?.slice(19) || "";
  const allowNonEmptyTarget = args.includes("--allow-nonempty-target");

  if (!fileArg) {
    throw new Error("Informe --file=<caminho_snapshot.json>.");
  }
  const resolvedPath = path.resolve(fileArg);
  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`Snapshot não encontrado: ${resolvedPath}`);
  }

  const envelope = JSON.parse(fs.readFileSync(resolvedPath, "utf-8")) as SignedSnapshotEnvelope;
  const verification = verifySignedSnapshotEnvelope(envelope);
  if (!verification.valid) {
    throw new Error(verification.reason || "Falha na verificação criptográfica do snapshot.");
  }

  if (verifyOnly || !doRestore) {
    console.log(
      JSON.stringify(
        {
          ok: true,
          mode: "verify_only",
          createdAt: envelope.createdAt,
          payloadSha256: envelope.payloadSha256,
          hmacVerified: true,
          counts: envelope.counts,
        },
        null,
        2
      )
    );
    return;
  }

  // Hard safeguards against accidental restoration over production
  if ((process.env.NODE_ENV || "").trim().toLowerCase() === "production") {
    throw new Error("BLOQUEIO DE SEGURANÇA: --restore recusado com NODE_ENV=production.");
  }
  if ((process.env.K_SERVICE || "").trim()) {
    throw new Error("BLOQUEIO DE SEGURANÇA: --restore recusado dentro de serviço Cloud Run (K_SERVICE ativo).");
  }

  const host = (process.env.RESTORE_PG_HOST || process.env.SQL_HOST || process.env.PGHOST || "").trim();
  const database = (process.env.RESTORE_PG_DATABASE || process.env.PGDATABASE || "").trim();
  const user = (process.env.RESTORE_PG_USER || process.env.SQL_ADMIN_USER || process.env.PGUSER || "").trim();
  const password = process.env.RESTORE_PG_PASSWORD ?? process.env.SQL_ADMIN_PASSWORD ?? process.env.PGPASSWORD ?? "";
  const port = Number(process.env.RESTORE_PG_PORT || process.env.PGPORT) || 5432;

  if (host.includes("/cloudsql/") || host.includes("/app/")) {
    throw new Error(
      "BLOQUEIO DE SEGURANÇA: --restore recusado contra socket gerenciado de produção. Use RESTORE_PG_HOST/RESTORE_PG_DATABASE isolado de teste."
    );
  }
  if (!host || !database || !user) {
    throw new Error("Defina RESTORE_PG_HOST, RESTORE_PG_DATABASE e RESTORE_PG_USER para restauração em banco de teste.");
  }
  if (!confirmDb || confirmDb !== database) {
    throw new Error(
      `BLOQUEIO DE SEGURANÇA: passe --confirm-database=${database} explicitamente para confirmar o banco de destino.`
    );
  }

  const pool = new Pool({
    host,
    ...(host.startsWith("/") ? {} : { port }),
    user,
    password,
    database,
    ssl: host.startsWith("/") ? false : undefined,
    max: 2,
    connectionTimeoutMillis: 15000,
  });

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(78642027)");

    const countRes = await client.query<{ cnt: string }>(
      "SELECT COUNT(*)::text AS cnt FROM faci_operations"
    );
    const existingCount = Number(countRes.rows[0]?.cnt || 0);
    if (existingCount > 0 && !allowNonEmptyTarget) {
      throw new Error(
        `BLOQUEIO DE SEGURANÇA: banco destino '${database}' possui ${existingCount} operações. Use banco limpo ou passe --allow-nonempty-target.`
      );
    }

    for (const mig of envelope.data.migrations) {
      await client.query(
        `INSERT INTO faci_schema_migrations (version, applied_at)
         VALUES ($1, COALESCE($2::timestamptz, NOW()))
         ON CONFLICT (version) DO NOTHING`,
        [mig.version, mig.appliedAt || null]
      );
    }

    for (const op of envelope.data.operations) {
      await client.query(
        `INSERT INTO faci_operations (
          codigo, order_nsu, modalidade, modalidade_nome, valor, expected_amount_centavos,
          paid_amount_centavos, pagamento, estado, origem, metodo_pagamento,
          transaction_nsu, slug, payment_verified_at, payment_verification_source,
          checkout_url, created_at_label, paid_at, cliente_nome, cliente_email,
          observacao, operador, materia_cliente, material_enviado_em,
          contexto_opcional, conceito_principal, complementos,
          trocas_utilizadas, trocas_disponiveis, operacao_tipo, marchas,
          devolutiva, devolutiva_oficial, data_conclusao,
          email_status, email_attempts, email_last_attempt_at, email_sent_at,
          email_message_id, email_last_error, email_recipient, email_template_used
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11,
          $12, $13, $14::timestamptz, $15,
          $16, $17, $18, $19, $20,
          $21, $22, $23, $24,
          $25, $26, $27::jsonb,
          $28, $29, $30, $31::jsonb,
          $32::jsonb, $33, $34,
          $35, $36, $37::timestamptz, $38::timestamptz,
          $39, $40, $41, $42
        )
        ON CONFLICT (codigo) DO UPDATE SET
          pagamento = EXCLUDED.pagamento,
          estado = EXCLUDED.estado,
          transaction_nsu = COALESCE(EXCLUDED.transaction_nsu, faci_operations.transaction_nsu),
          slug = COALESCE(EXCLUDED.slug, faci_operations.slug),
          paid_amount_centavos = COALESCE(EXCLUDED.paid_amount_centavos, faci_operations.paid_amount_centavos),
          email_status = EXCLUDED.email_status,
          email_sent_at = COALESCE(EXCLUDED.email_sent_at, faci_operations.email_sent_at),
          email_message_id = COALESCE(EXCLUDED.email_message_id, faci_operations.email_message_id),
          updated_at = NOW()`,
        [
          op.codigo,
          op.order_nsu,
          op.modalidade,
          op.modalidadeNome,
          op.valor,
          op.expectedAmountCentavos ?? op.valor * 100,
          op.paidAmountCentavos ?? null,
          op.pagamento,
          op.estado,
          op.origem || null,
          op.metodoPagamento || null,
          op.transaction_nsu || null,
          op.slug || null,
          op.paymentVerifiedAt || null,
          op.paymentVerificationSource || null,
          op.checkoutUrl || null,
          op.createdAt || null,
          op.paidAt || null,
          op.clienteNome || null,
          op.clienteEmail || null,
          op.observacao || null,
          op.operador || "HUMANO",
          op.materiaCliente || null,
          op.materialEnviadoEm || null,
          op.contextoOpcional || null,
          op.conceitoPrincipal || null,
          op.complementos ? JSON.stringify(op.complementos) : null,
          op.trocasUtilizadas ?? 0,
          op.trocasDisponiveis ?? 1,
          op.operacaoTipo || null,
          op.marchas ? JSON.stringify(op.marchas) : null,
          op.devolutiva ? JSON.stringify(op.devolutiva) : null,
          op.devolutivaOficial || null,
          op.dataConclusao || null,
          op.emailStatus || "pending_payment",
          op.emailAttempts ?? 0,
          op.emailLastAttemptAt || null,
          op.emailSentAt || null,
          op.emailMessageId || null,
          op.emailLastError || null,
          op.emailRecipient || null,
          op.emailTemplateUsed || null,
        ]
      );
    }

    for (const wh of envelope.data.webhooks) {
      await client.query(
        `INSERT INTO faci_webhook_events (
          event_key, id, endpoint, order_nsu, transaction_nsu, slug,
          status, is_approved, processing_status, task_generation, codigo,
          raw_payload, created_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11,
          '{"minimized_snapshot":true}'::jsonb, COALESCE($12::timestamptz, NOW())
        )
        ON CONFLICT (event_key) DO NOTHING`,
        [
          wh.eventKey,
          wh.id,
          wh.endpoint,
          wh.order_nsu,
          wh.transaction_nsu || null,
          wh.slug || null,
          wh.status,
          Boolean(wh.isApproved),
          wh.processingStatus || (wh.isApproved ? "processed" : "queued"),
          wh.taskGeneration || 1,
          wh.codigo || null,
          wh.timestamp || null,
        ]
      );
    }

    for (const st of envelope.data.studies) {
      await client.query(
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
        ON CONFLICT (id) DO NOTHING`,
        [
          st.id,
          st.codigoOperacao,
          st.autorizadoEm,
          st.data,
          st.modalidade,
          st.modalidadeNome,
          st.operacaoTipo,
          JSON.stringify(st.marchasEmpregadas || []),
          st.trocasUtilizadas,
          st.trocasDisponiveis,
          st.pontosEmergentesQtd,
          st.pontosEmergentesTitulos ? JSON.stringify(st.pontosEmergentesTitulos) : null,
          JSON.stringify(st.caracteristicasOperacionais || {}),
          st.observacaoEstudo || null,
        ]
      );
    }

    const seqVal = Math.max(1, Number(envelope.data.faciCodigoSeqLastValue || 1));
    await client.query("SELECT setval('faci_codigo_seq', $1, true)", [seqVal]);

    await client.query("COMMIT");
    console.log(
      JSON.stringify(
        {
          ok: true,
          mode: "restored_isolated_test",
          targetDatabase: database,
          counts: envelope.counts,
          seqRestoredTo: seqVal,
        },
        null,
        2
      )
    );
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

const isCli =
  typeof process !== "undefined" &&
  Array.isArray(process.argv) &&
  process.argv[1] &&
  process.argv[1].includes("dbSnapshotRecovery");

if (isCli) {
  verifyAndOptionallyRestoreFromFileCli(process.argv.slice(2)).catch((err: any) => {
    console.error("[dbSnapshotRecovery Error]:", err?.message || err);
    process.exit(1);
  });
}
