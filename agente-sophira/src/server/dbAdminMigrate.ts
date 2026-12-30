import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { Pool, type PoolConfig } from "pg";

dotenv.config();

function quoteIdent(ident: string): string {
  return `"${ident.replace(/"/g, '""')}"`;
}

export function resolveAdminPostgresConfigFromEnv(): PoolConfig {
  const instanceConnectionName = (
    process.env.CLOUD_SQL_CONNECTION_NAME ||
    process.env.INSTANCE_CONNECTION_NAME ||
    ""
  ).trim();
  const rawHost = (process.env.SQL_HOST || process.env.PGHOST || "").trim();
  let host = rawHost || (instanceConnectionName ? `/cloudsql/${instanceConnectionName}` : "");
  if (host.startsWith("/") && !fs.existsSync(host)) {
    if (host.startsWith("/app/cloudsql/")) {
      const stdPath = `/cloudsql/${host.slice("/app/cloudsql/".length)}`;
      if (fs.existsSync(stdPath)) host = stdPath;
    } else if (host.startsWith("/cloudsql/")) {
      const aisPath = `/app/cloudsql/${host.slice("/cloudsql/".length)}`;
      if (fs.existsSync(aisPath)) host = aisPath;
    }
  }
  const database = (process.env.SQL_DB_NAME || process.env.PGDATABASE || "").trim();
  const user = (process.env.SQL_ADMIN_USER || process.env.PGUSER || "").trim();
  const password = process.env.SQL_ADMIN_PASSWORD ?? process.env.PGPASSWORD ?? "";
  const port = Number(process.env.SQL_PORT || process.env.PGPORT) || 5432;

  if (!host || !database || !user || !password) {
    throw new Error(
      "Credenciais administrativas incompletas (SQL_HOST ou CLOUD_SQL_CONNECTION_NAME, SQL_DB_NAME, SQL_ADMIN_USER, SQL_ADMIN_PASSWORD)."
    );
  }

  const isUnixSocket = host.startsWith("/");
  return {
    host,
    ...(isUnixSocket ? {} : { port }),
    user,
    password,
    database,
    ssl: isUnixSocket ? false : undefined,
    max: 2,
    connectionTimeoutMillis: 20000,
    statement_timeout: 30000,
  };
}

export interface AdminMigrationResult {
  appliedMigrations: string[];
  runtimeGrantsAppliedTo: string | null;
  verifiedTables: Record<string, string[]>;
}

export async function runAdminMigrationsAndGrants(): Promise<AdminMigrationResult> {
  const poolConfig = resolveAdminPostgresConfigFromEnv();
  const adminUser = (process.env.SQL_ADMIN_USER || "").trim();
  const runtimeUser = (process.env.SQL_USER || "").trim();
  const migrationsDir = path.resolve(process.cwd(), "migrations");

  const migrationFiles: Array<{ version: string; file: string }> = [
    { version: "001_faci_post_payment", file: "001_faci_post_payment.up.sql" },
    { version: "002_webhook_async_processing", file: "002_webhook_async_processing.up.sql" },
  ];

  const pool = new Pool(poolConfig);
  const client = await pool.connect();
  const appliedMigrations: string[] = [];

  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(78642026)");

    for (const mig of migrationFiles) {
      const fullPath = path.join(migrationsDir, mig.file);
      if (!fs.existsSync(fullPath)) {
        throw new Error(`Arquivo de migração não encontrado: ${fullPath}`);
      }
      const sql = fs.readFileSync(fullPath, "utf-8");
      await client.query(sql);
      await client.query(
        `INSERT INTO faci_schema_migrations (version)
         VALUES ($1)
         ON CONFLICT (version) DO NOTHING`,
        [mig.version]
      );
      appliedMigrations.push(mig.version);
    }

    let runtimeGrantsAppliedTo: string | null = null;
    if (runtimeUser && runtimeUser !== adminUser) {
      const quotedRuntimeUser = quoteIdent(runtimeUser);
      await client.query(`GRANT USAGE ON SCHEMA public TO ${quotedRuntimeUser}`);
      await client.query(
        `GRANT SELECT, INSERT, UPDATE ON TABLE
           faci_operations,
           faci_webhook_events,
           faci_schema_migrations
         TO ${quotedRuntimeUser}`
      );
      await client.query(
        `GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
           faci_ecosystem_studies
         TO ${quotedRuntimeUser}`
      );
      await client.query(
        `GRANT USAGE, SELECT ON SEQUENCE
           faci_codigo_seq,
           faci_operations_id_seq
         TO ${quotedRuntimeUser}`
      );
      runtimeGrantsAppliedTo = runtimeUser;
    }

    await client.query("COMMIT");

    const colsRes = await client.query<{ table_name: string; column_name: string }>(
      `SELECT table_name, column_name
       FROM information_schema.columns
       WHERE table_schema = 'public'
         AND table_name IN (
           'faci_schema_migrations',
           'faci_operations',
           'faci_webhook_events',
           'faci_ecosystem_studies'
         )
       ORDER BY table_name, ordinal_position`
    );

    const verifiedTables: Record<string, string[]> = {};
    for (const row of colsRes.rows) {
      if (!verifiedTables[row.table_name]) verifiedTables[row.table_name] = [];
      verifiedTables[row.table_name].push(row.column_name);
    }

    return {
      appliedMigrations,
      runtimeGrantsAppliedTo,
      verifiedTables,
    };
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
  process.argv[1].includes("dbAdminMigrate");

if (isCli) {
  runAdminMigrationsAndGrants()
    .then((result) => {
      console.log(
        JSON.stringify(
          {
            ok: true,
            appliedMigrations: result.appliedMigrations,
            runtimeGrantsAppliedTo: result.runtimeGrantsAppliedTo,
            tableColumnCounts: Object.fromEntries(
              Object.entries(result.verifiedTables).map(([k, v]) => [k, v.length])
            ),
          },
          null,
          2
        )
      );
      process.exit(0);
    })
    .catch((err: any) => {
      console.error("[dbAdminMigrate Error]:", err?.message || err);
      process.exit(1);
    });
}
