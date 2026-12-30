import crypto from "crypto";
import { GoogleAuth } from "google-auth-library";

export interface WebhookTaskPayload {
  eventKey: string;
  orderNsu: string;
  transactionNsu?: string;
  slug?: string;
  receiptUrl?: string;
  paymentMethod?: string;
  rawStatus?: string;
  taskGeneration: number;
}

export interface CreateTaskOutcome {
  status: "created" | "already_exists" | "uncertain_error" | "unconfigured";
  taskId: string;
  taskName: string;
  httpStatus?: number;
  error?: string;
}

export interface GetTaskOutcome {
  status: "active" | "not_found" | "error" | "unconfigured";
  taskId: string;
  taskName: string;
  httpStatus?: number;
  dispatchCount?: number;
  responseCount?: number;
  error?: string;
}

export interface CloudTasksConfig {
  configured: boolean;
  queuePath: string;
  workerUrl: string;
  oidcServiceAccountEmail: string;
  oidcAudience: string;
  internalWorkerSecret: string;
  dispatchDeadlineSeconds: number;
}

export function buildDeterministicWebhookTaskId(
  eventKey: string,
  generation: number
): string {
  const safeGen = Math.max(1, Math.floor(Number(generation) || 1));
  const digest = crypto
    .createHash("sha256")
    .update(`${eventKey}::g${safeGen}`)
    .digest("hex")
    .slice(0, 32);
  // Uniform hex prefix prevents Cloud Tasks sequential key hotspotting
  return `wh-${digest}`;
}

export function resolveCloudTasksConfig(): CloudTasksConfig {
  const explicitQueuePath = (process.env.CLOUD_TASKS_QUEUE_PATH || "").trim();
  const projectId = (
    process.env.CLOUD_TASKS_PROJECT_ID ||
    process.env.GOOGLE_CLOUD_PROJECT ||
    process.env.GCLOUD_PROJECT ||
    ""
  ).trim();
  const location = (process.env.CLOUD_TASKS_LOCATION || "us-east1").trim();
  const queueId = (process.env.CLOUD_TASKS_QUEUE || "faci-webhook-worker").trim();

  const queuePath = explicitQueuePath
    ? explicitQueuePath.replace(/\/+$/, "")
    : projectId && location && queueId
      ? `projects/${projectId}/locations/${location}/queues/${queueId}`
      : "";

  const appUrl = (process.env.APP_URL || "").trim().replace(/\/+$/, "");
  const explicitWorkerUrl = (process.env.CLOUD_TASKS_WORKER_URL || "").trim();
  const workerUrl =
    explicitWorkerUrl || (appUrl ? `${appUrl}/api/faci/internal/process-webhook` : "");

  const oidcServiceAccountEmail = (
    process.env.CLOUD_TASKS_OIDC_SERVICE_ACCOUNT || ""
  ).trim();
  const oidcAudience = (
    process.env.CLOUD_TASKS_OIDC_AUDIENCE ||
    appUrl ||
    workerUrl
  ).trim();
  const internalWorkerSecret = (process.env.INTERNAL_WORKER_SECRET || "").trim();
  const rawDispatchDeadline = Number(process.env.CLOUD_TASKS_DISPATCH_DEADLINE_SECONDS);
  const dispatchDeadlineSeconds = Number.isFinite(rawDispatchDeadline)
    ? Math.max(15, Math.min(1800, Math.floor(rawDispatchDeadline)))
    : 150;

  const configured = Boolean(queuePath && /^https:\/\//i.test(workerUrl));
  return {
    configured,
    queuePath,
    workerUrl,
    oidcServiceAccountEmail,
    oidcAudience,
    internalWorkerSecret,
    dispatchDeadlineSeconds,
  };
}

export class CloudTasksWebhookClient {
  private readonly auth = new GoogleAuth({
    scopes: ["https://www.googleapis.com/auth/cloud-platform"],
  });
  private cachedMetadataSaEmail: string | null = null;

  isConfigured(): boolean {
    return resolveCloudTasksConfig().configured;
  }

  private async getAccessToken(timeoutMs: number): Promise<string> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const client = await this.auth.getClient();
      const tokenRes = await client.getAccessToken();
      const token =
        typeof tokenRes === "string" ? tokenRes : tokenRes?.token || "";
      if (!token) {
        throw new Error("Token OAuth Google Cloud Tasks vazio.");
      }
      return token;
    } finally {
      clearTimeout(timer);
    }
  }

  private async resolveOidcServiceAccount(
    cfg: CloudTasksConfig,
    timeoutMs: number
  ): Promise<string> {
    if (cfg.oidcServiceAccountEmail) return cfg.oidcServiceAccountEmail;
    if (this.cachedMetadataSaEmail !== null) return this.cachedMetadataSaEmail;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), Math.min(timeoutMs, 500));
    try {
      const resp = await fetch(
        "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/email",
        {
          headers: { "Metadata-Flavor": "Google" },
          signal: controller.signal,
        }
      );
      if (resp.ok) {
        const email = (await resp.text()).trim();
        if (email && email.includes("@")) {
          this.cachedMetadataSaEmail = email;
          return email;
        }
      }
    } catch {
      // Metadata server não disponível fora do GCP
    } finally {
      clearTimeout(timer);
    }
    this.cachedMetadataSaEmail = "";
    return "";
  }

  async createHttpTask(params: {
    taskId: string;
    payload: WebhookTaskPayload;
    scheduleDelaySeconds?: number;
    timeoutMs?: number;
  }): Promise<CreateTaskOutcome> {
    const cfg = resolveCloudTasksConfig();
    const taskName = cfg.queuePath
      ? `${cfg.queuePath}/tasks/${params.taskId}`
      : params.taskId;

    if (!cfg.configured) {
      return {
        status: "unconfigured",
        taskId: params.taskId,
        taskName,
        error: "Cloud Tasks não configurado no ambiente (CLOUD_TASKS_QUEUE_PATH/PROJECT_ID e APP_URL HTTPS).",
      };
    }

    const timeoutMs = Math.max(500, Math.min(10000, Number(params.timeoutMs) || 1500));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const [accessToken, saEmail] = await Promise.all([
        this.getAccessToken(timeoutMs),
        this.resolveOidcServiceAccount(cfg, timeoutMs),
      ]);

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (cfg.internalWorkerSecret) {
        headers["x-internal-worker-secret"] = cfg.internalWorkerSecret;
      }

      const httpRequest: Record<string, any> = {
        httpMethod: "POST",
        url: cfg.workerUrl,
        headers,
        body: Buffer.from(JSON.stringify(params.payload), "utf-8").toString("base64"),
      };
      if (saEmail) {
        httpRequest.oidcToken = {
          serviceAccountEmail: saEmail,
          audience: cfg.oidcAudience || cfg.workerUrl,
        };
      }

      const taskBody: Record<string, any> = {
        name: taskName,
        dispatchDeadline: `${cfg.dispatchDeadlineSeconds}s`,
        httpRequest,
      };
      if (params.scheduleDelaySeconds && params.scheduleDelaySeconds > 0) {
        const targetTime = new Date(
          Date.now() + Math.floor(params.scheduleDelaySeconds) * 1000
        );
        taskBody.scheduleTime = targetTime.toISOString();
      }

      const endpoint = `https://cloudtasks.googleapis.com/v2/${cfg.queuePath}/tasks`;
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ task: taskBody }),
        signal: controller.signal,
      });

      if (resp.ok) {
        return {
          status: "created",
          taskId: params.taskId,
          taskName,
          httpStatus: resp.status,
        };
      }

      if (resp.status === 409) {
        return {
          status: "already_exists",
          taskId: params.taskId,
          taskName,
          httpStatus: 409,
        };
      }

      const errText = await resp.text().catch(() => "");
      return {
        status: "uncertain_error",
        taskId: params.taskId,
        taskName,
        httpStatus: resp.status,
        error: `Cloud Tasks CreateTask retornou HTTP ${resp.status}: ${errText.slice(0, 220)}`,
      };
    } catch (err: any) {
      const msg =
        err?.name === "AbortError"
          ? `Timeout ao criar Cloud Task (${timeoutMs}ms)`
          : err?.message || String(err);
      return {
        status: "uncertain_error",
        taskId: params.taskId,
        taskName,
        error: msg,
      };
    } finally {
      clearTimeout(timer);
    }
  }

  async getTask(params: {
    taskId: string;
    timeoutMs?: number;
  }): Promise<GetTaskOutcome> {
    const cfg = resolveCloudTasksConfig();
    const taskName = cfg.queuePath
      ? `${cfg.queuePath}/tasks/${params.taskId}`
      : params.taskId;

    if (!cfg.configured) {
      return {
        status: "unconfigured",
        taskId: params.taskId,
        taskName,
      };
    }

    const timeoutMs = Math.max(400, Math.min(10000, Number(params.timeoutMs) || 1200));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const accessToken = await this.getAccessToken(timeoutMs);
      const endpoint = `https://cloudtasks.googleapis.com/v2/${taskName}`;
      const resp = await fetch(endpoint, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        signal: controller.signal,
      });

      if (resp.status === 200) {
        const data: any = await resp.json().catch(() => ({}));
        return {
          status: "active",
          taskId: params.taskId,
          taskName,
          httpStatus: 200,
          dispatchCount: Number(data?.dispatchCount || 0),
          responseCount: Number(data?.responseCount || 0),
        };
      }

      if (resp.status === 404) {
        return {
          status: "not_found",
          taskId: params.taskId,
          taskName,
          httpStatus: 404,
        };
      }

      const errText = await resp.text().catch(() => "");
      return {
        status: "error",
        taskId: params.taskId,
        taskName,
        httpStatus: resp.status,
        error: `Cloud Tasks GetTask HTTP ${resp.status}: ${errText.slice(0, 180)}`,
      };
    } catch (err: any) {
      return {
        status: "error",
        taskId: params.taskId,
        taskName,
        error:
          err?.name === "AbortError"
            ? `Timeout em GetTask (${timeoutMs}ms)`
            : err?.message || String(err),
      };
    } finally {
      clearTimeout(timer);
    }
  }
}
