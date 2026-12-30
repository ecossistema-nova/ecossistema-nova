// Instância simplificada para verificação do status e atualizações do DOI do Ecossistema N.O.V.A.

export interface DoiPublicFileEntry {
  name: string;
  kind?: string;
  size?: number;
  downloadUrl?: string;
  webUrl?: string;
  dateModified?: string;
}

export interface DoiStatusInfo {
  doi: string;
  url: string;
  baselineDoi: string;
  isUpdated: boolean;
  updated: boolean;
  status: 'online' | 'offline' | 'unknown';
  available: boolean;
  resolvedUrl?: string;
  statusCode?: number;
  osfNodeId?: string;
  osfUrl?: string;
  title?: string;
  abstract?: string;
  lastModified?: string;
  publicFiles?: DoiPublicFileEntry[];
  checkedAt: string;
  source: string;
}

const BASELINE_DOI = "10.17605/OSF.IO/7H5SZ";
let activeDoi = (process.env.ECOSYSTEM_DOI || process.env.NOVA_DOI || BASELINE_DOI).trim();

// Cache leve em memória (5 minutos)
let cachedStatus: DoiStatusInfo | null = null;
let lastCheckTime = 0;
const CACHE_TTL_MS = 5 * 60 * 1000;

export function getActiveDoi(): string {
  return activeDoi;
}

export async function checkEcosystemDoi(forceRefresh = false): Promise<DoiStatusInfo> {
  const now = Date.now();
  if (!forceRefresh && cachedStatus && (now - lastCheckTime) < CACHE_TTL_MS) {
    return cachedStatus;
  }

  const currentDoi = activeDoi;
  const doiUrl = currentDoi.startsWith("http") ? currentDoi : `https://doi.org/${currentDoi}`;
  const isUpdated = currentDoi.toLowerCase() !== BASELINE_DOI.toLowerCase();

  // Extrair ID do nó OSF se for DOI do OSF
  const osfMatch = currentDoi.match(/OSF\.IO\/([a-z0-9]+)/i);
  const osfNodeId = osfMatch ? osfMatch[1].toLowerCase() : undefined;
  const osfUrl = osfNodeId ? `https://osf.io/${osfNodeId}/` : undefined;

  let status: 'online' | 'offline' | 'unknown' = 'unknown';
  let resolvedUrl = doiUrl;
  let statusCode: number | undefined;
  let title: string | undefined;
  let abstract: string | undefined;
  let lastModified: string | undefined;
  let publicFiles: DoiPublicFileEntry[] | undefined;

  try {
    // 1. Verificação direta de resolução via HEAD no DOI oficial (com timeout de 4s)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(doiUrl, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    statusCode = res.status;
    if (res.ok || (res.status >= 200 && res.status < 400)) {
      status = 'online';
      resolvedUrl = res.url || doiUrl;
      const lm = res.headers.get("last-modified");
      if (lm) lastModified = lm;
    } else {
      status = 'offline';
    }
  } catch {
    status = 'offline';
  }

  // 2. Se for nó OSF, consulta Abstract oficial (description), data e lista pública de documentos/anexos
  if (osfNodeId) {
    try {
      const osfController = new AbortController();
      const osfTimeout = setTimeout(() => osfController.abort(), 3500);

      const [osfRes, filesRes] = await Promise.all([
        fetch(`https://api.osf.io/v2/nodes/${osfNodeId}/`, {
          signal: osfController.signal,
          headers: { "Accept": "application/json" }
        }),
        fetch(`https://api.osf.io/v2/nodes/${osfNodeId}/files/osfstorage/?page[size]=25`, {
          signal: osfController.signal,
          headers: { "Accept": "application/json" }
        }).catch(() => null)
      ]);
      clearTimeout(osfTimeout);

      if (osfRes.ok) {
        const json = await osfRes.json() as any;
        const attrs = json?.data?.attributes;
        if (attrs) {
          title = attrs.title || title;
          if (typeof attrs.description === "string" && attrs.description.trim()) {
            abstract = attrs.description.trim();
          }
          if (attrs.date_modified) {
            lastModified = attrs.date_modified;
          }
          status = 'online';
        }
      }

      if (filesRes && filesRes.ok) {
        const filesJson = await filesRes.json() as any;
        const rawItems = Array.isArray(filesJson?.data) ? filesJson.data : [];
        const parsedFiles: DoiPublicFileEntry[] = rawItems
          .map((item: any) => {
            const a = item?.attributes || {};
            const links = item?.links || {};
            return {
              name: String(a.name || "").trim(),
              kind: a.kind ? String(a.kind) : undefined,
              size: typeof a.size === "number" ? a.size : undefined,
              downloadUrl: typeof links.download === "string" ? links.download : undefined,
              webUrl: typeof links.html === "string" ? links.html : undefined,
              dateModified: typeof a.date_modified === "string" ? a.date_modified : undefined,
            };
          })
          .filter((f: DoiPublicFileEntry) => Boolean(f.name));
        if (parsedFiles.length > 0) {
          publicFiles = parsedFiles;
        }
      }
    } catch {
      // Ignora erro da API auxiliar do OSF, mantendo o status do HEAD
    }
  }

  const result: DoiStatusInfo = {
    doi: currentDoi,
    url: doiUrl,
    baselineDoi: BASELINE_DOI,
    isUpdated,
    updated: isUpdated,
    status,
    available: status === 'online',
    resolvedUrl,
    statusCode,
    osfNodeId,
    osfUrl,
    title,
    abstract,
    lastModified,
    publicFiles,
    checkedAt: new Date().toISOString(),
    source: osfNodeId ? 'OSF (Open Science Framework)' : 'DOI Foundation'
  };

  cachedStatus = result;
  lastCheckTime = now;
  return result;
}
