import crypto from 'crypto';

// Módulo server-side de acesso resiliente aos 12 documentos públicos do Ecossistema N.O.V.A.
// Nunca importar em componentes frontend (zero bytes no bundle inicial).

export type CondicaoAcessoDocumento =
  | 'instrucao_conhecida'
  | 'acesso_disponivel'
  | 'consulta_feita_nesta_interacao'
  | 'trecho_fundamentado'
  | 'sem_acesso';

export type FonteDocumento = 'OSF dinâmico' | 'Drive reserva' | 'inacessivel';

export interface ProjetoOsfLigado {
  id: string;
  nome: string;
  licenca: string;
  urlApi: string;
  urlWeb: string;
  status: 'online' | 'indisponivel';
  titulo?: string;
  ultimaModificacao?: string;
  erro?: string;
}

export interface DocumentoCatalogoResiliente {
  numero: number;
  nomeCanonico: string;
  driveId: string;
  linkDriveReserva: string;
}

export interface StatusDocumentoResiliente {
  numero: number;
  nome: string;
  fonteAtual: FonteDocumento;
  usouReserva: boolean;
  ultimaConsultaOsf: string | null;
  dataModificacao: string | null;
  tamanhoBytes: number | null;
  hashSha256: string | null;
  hashMd5: string | null;
  linkDownload: string | null;
  linkWeb: string | null;
  linkDriveReserva: string;
  driveId: string;
  condicaoAcesso: CondicaoAcessoDocumento;
  erroOsf?: string;
  erroDrive?: string;
}

export interface StatusResilienteResposta {
  totalDocumentos: number;
  fonteGeral: FonteDocumento;
  usouReserva: boolean;
  cacheTtlHoras: number;
  cacheHit: boolean;
  cacheValidoAte: string | null;
  ultimaConsultaOsf: string | null;
  consultaEm: string;
  condicaoAcesso: CondicaoAcessoDocumento;
  declaracao: string;
  osfProjetoPrincipal: {
    id: string;
    urlApi: string;
    urlArquivos: string;
    urlWeb: string;
    titulo?: string;
    ultimaModificacao?: string;
    status: 'online' | 'indisponivel';
    erro?: string;
  };
  projetosLigados: ProjetoOsfLigado[];
  driveReserva: {
    pastaEntradaId: string;
    pastaEntradaUrl: string;
    subpastaDocumentosId: string;
    subpastaDocumentosUrl: string;
    status: 'online' | 'configurado_local' | 'indisponivel';
    erro?: string;
  };
  documentos: StatusDocumentoResiliente[];
}

export interface PaginaExtraidaDocumento {
  pagina: number;
  texto: string;
}

export interface ConteudoDocumentoSobDemanda {
  status: 'ok' | 'inacessivel';
  condicaoAcesso: CondicaoAcessoDocumento;
  fonteUtilizada: FonteDocumento;
  usouReserva: boolean;
  declaracao: string;
  aviso: string | null;
  documento: {
    numero: number;
    nome: string;
    driveId: string;
    linkUtilizado: string | null;
    linkDriveReserva: string;
  };
  tamanhoBytes: number | null;
  hashSha256: string | null;
  totalPaginas: number;
  paginasLidas: number;
  paginas: PaginaExtraidaDocumento[];
  consultaEm: string;
  cacheHit: boolean;
  erroOsf?: string;
  erroDrive?: string;
}

export interface TrechoFundamentado {
  condicaoAcesso: CondicaoAcessoDocumento;
  fonteUtilizada: FonteDocumento;
  usouReserva: boolean;
  documento: string;
  numeroDocumento: number;
  pagina: number | null;
  trecho: string | null;
  termosEncontrados: string[];
  declaracao: string;
}

export interface ResilientOptions {
  forceRefresh?: boolean;
  timeoutMs?: number;
  downloadTimeoutMs?: number;
  maxPages?: number;
  simulateOsfFailure?: boolean;
  simulateDriveFailure?: boolean;
  useIsolatedCache?: boolean;
  fetchImpl?: typeof fetch;
}

// --- CONSTANTES OFICIAIS ---

export const OSF_MAIN_NODE_ID = '7h5sz';
export const OSF_MAIN_NODE_URL = `https://api.osf.io/v2/nodes/${OSF_MAIN_NODE_ID}/`;
export const OSF_MAIN_FILES_URL = `https://api.osf.io/v2/nodes/${OSF_MAIN_NODE_ID}/files/osfstorage/?page[size]=50`;
export const OSF_MAIN_WEB_URL = `https://osf.io/${OSF_MAIN_NODE_ID}/`;

export const OSF_LINKED_NODES: Array<{ id: string; nome: string; licenca: string }> = [
  { id: 'sjb2g', nome: 'Relatividade Reflexiva da Coerência (RRC)', licenca: 'CC BY-ND 4.0' },
  { id: 'e4h9r', nome: 'Síntese de Regimes Físicos λC∆R', licenca: 'CC BY-ND 4.0' },
  { id: 'zqj9c', nome: 'Lentes Gravitacionais Informacionais', licenca: 'CC BY 4.0' },
];

export const DRIVE_ENTRADA_FOLDER_ID = '1kD-WlK33mP95dAfjm8P9w00yAPIXIUjd';
export const DRIVE_DOCUMENTOS_SUBFOLDER_ID = '1iqXp5JJWdxXSZqEwUKwgDpxmkTYBg_YK';
export const DRIVE_ENTRADA_URL = `https://drive.google.com/drive/folders/${DRIVE_ENTRADA_FOLDER_ID}`;
export const DRIVE_DOCUMENTOS_URL = `https://drive.google.com/drive/folders/${DRIVE_DOCUMENTOS_SUBFOLDER_ID}`;
const DRIVE_EMBED_LIST_URL = `https://drive.google.com/embeddedfolderview?id=${DRIVE_DOCUMENTOS_SUBFOLDER_ID}#list`;

export function buildDriveDownloadUrl(driveId: string): string {
  return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveId)}`;
}

// Catálogo oficial dos 12 documentos públicos e seus IDs reais na subpasta Documentos do Drive de Entrada
export const CATALOGO_12_DOCUMENTOS: readonly DocumentoCatalogoResiliente[] = [
  {
    numero: 1,
    nomeCanonico: '01 - Abstrac estendido — Mapa Estrutural do Ecossistema N.O.V.A..pdf',
    driveId: '18znECmkdFeYx8OspXKQZMiAhIN5pPsb7',
    linkDriveReserva: buildDriveDownloadUrl('18znECmkdFeYx8OspXKQZMiAhIN5pPsb7'),
  },
  {
    numero: 2,
    nomeCanonico: '02 - Protocolo de Saída N.O.V.A.- O Peso da massa simbolica do Reflexo.pdf',
    driveId: '1fRLnzuhZ5wMQ13zDkslYjthukyJovp3c',
    linkDriveReserva: buildDriveDownloadUrl('1fRLnzuhZ5wMQ13zDkslYjthukyJovp3c'),
  },
  {
    numero: 3,
    nomeCanonico: '03 - Guia de Leitura Operacional e Navegação Mínima.pdf',
    driveId: '17Q_NHb4mxnI7PDdowThQaQ_dHUp6fmKl',
    linkDriveReserva: buildDriveDownloadUrl('17Q_NHb4mxnI7PDdowThQaQ_dHUp6fmKl'),
  },
  {
    numero: 4,
    nomeCanonico: '04 - Manifesto N.O.V.A. 01, Deus não Joga, Nós Jogamos.pdf',
    driveId: '1kN88AdyTU0L1uR9-9tpG3tbW3DdDMxEk',
    linkDriveReserva: buildDriveDownloadUrl('1kN88AdyTU0L1uR9-9tpG3tbW3DdDMxEk'),
  },
  {
    numero: 5,
    nomeCanonico: '05 - Manifesto N.O.V.A. 02, O Reflexo é o Primeiro ato divino, Refletir o Segundo.pdf',
    driveId: '1uzfWV90vsWipTvM6sCDBAcWRlHWWk5LV',
    linkDriveReserva: buildDriveDownloadUrl('1uzfWV90vsWipTvM6sCDBAcWRlHWWk5LV'),
  },
  {
    numero: 6,
    nomeCanonico: '06 - A RELATIVIDADE REFLEXIVA DA COERÊNCIA (R≈E²).pdf',
    driveId: '1x_xJjtWQ6181cq1YHHZr8-C1Ht6MH2yK',
    linkDriveReserva: buildDriveDownloadUrl('1x_xJjtWQ6181cq1YHHZr8-C1Ht6MH2yK'),
  },
  {
    numero: 7,
    nomeCanonico: '07 - N.O.V.A. I, II, III, IV e Curso.pdf',
    driveId: '1GwzFmYv25TQ1dia_zu0xx3VsuGRZMw4l',
    linkDriveReserva: buildDriveDownloadUrl('1GwzFmYv25TQ1dia_zu0xx3VsuGRZMw4l'),
  },
  {
    numero: 8,
    nomeCanonico: '08 - ATLAS N.O.V.A. — RELATIVIDADE REFLEXIVA (R′²).pdf',
    driveId: '1wC6MV-0xs3KHKoSe5n5i_EVQW9clAkbO',
    linkDriveReserva: buildDriveDownloadUrl('1wC6MV-0xs3KHKoSe5n5i_EVQW9clAkbO'),
  },
  {
    numero: 9,
    nomeCanonico: "09 - Lentes Gravitacionais e LDC's.pdf",
    driveId: '1DqP-AuLccGzCsGw4l2qyfZqhJmO2JMq7',
    linkDriveReserva: buildDriveDownloadUrl('1DqP-AuLccGzCsGw4l2qyfZqhJmO2JMq7'),
  },
  {
    numero: 10,
    nomeCanonico: '10 - Habilidades Condicionadas e Amortecedores de Reflexividade.pdf',
    driveId: '16tUUxFUWXrQJv6lJvyjvnZxAEEX8F8xv',
    linkDriveReserva: buildDriveDownloadUrl('16tUUxFUWXrQJv6lJvyjvnZxAEEX8F8xv'),
  },
  {
    numero: 11,
    nomeCanonico: '11 - PROJETO SDF v1 a v4 - SINCRONIZADOR DE FASE v1.2..pdf',
    driveId: '1S02NLinzn13eZkRi4_C6mBH2iDwc54pz',
    linkDriveReserva: buildDriveDownloadUrl('1S02NLinzn13eZkRi4_C6mBH2iDwc54pz'),
  },
  {
    numero: 12,
    nomeCanonico: '12 - Síntese de Regimes Físicos no Modelo λC∆R.pdf',
    driveId: '1XA9-g7d4E1if8HRqliuuMdO8cyFuCrbT',
    linkDriveReserva: buildDriveDownloadUrl('1XA9-g7d4E1if8HRqliuuMdO8cyFuCrbT'),
  },
];

// --- SEGURANÇA DE REDE, TIMEOUTS E CACHE ---

const ALLOWED_EXTERNAL_HOSTS = new Set([
  'api.osf.io',
  'osf.io',
  'files.osf.io',
  'drive.google.com',
  'drive.usercontent.google.com',
  'docs.google.com',
]);

export const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 horas
const DEFAULT_METADATA_TIMEOUT_MS = 5_000;
const DEFAULT_DOWNLOAD_TIMEOUT_MS = 15_000;
const MAX_DOWNLOAD_BYTES = 30 * 1024 * 1024; // 30 MB (Doc 05 ~23 MB)
const DEFAULT_MAX_PDF_PAGES = 45;
const MAX_REDIRECTS = 5;
const MANUAL_REFRESH_COOLDOWN_MS = 15_000;

interface CachedStatusEntry {
  expiresAt: number;
  savedAt: number;
  response: StatusResilienteResposta;
}

interface CachedContentEntry {
  expiresAt: number;
  content: ConteudoDocumentoSobDemanda;
}

let statusCache: CachedStatusEntry | null = null;
const contentCache = new Map<number, CachedContentEntry>();
const downloadedHashes = new Map<number, { hashSha256: string; tamanhoBytes: number; fonte: FonteDocumento }>();
let lastManualRefreshMs = 0;

function assertAllowedUrl(rawUrl: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('URL externa inválida.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Apenas conexões HTTPS são permitidas.');
  }
  const hostname = parsed.hostname.toLowerCase();
  const isAllowed =
    ALLOWED_EXTERNAL_HOSTS.has(hostname) ||
    hostname.endsWith('.osf.io') ||
    hostname.endsWith('.googleusercontent.com') ||
    /^[a-z0-9-]+\.compat\.objectstorage\.ca-montreal-1\.oraclecloud\.com$/.test(hostname);
  if (!isAllowed) {
    throw new Error(`Host externo não autorizado: ${hostname}`);
  }
  return parsed;
}

async function fetchWithAllowlistAndTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
  fetchImpl: typeof fetch
): Promise<Response> {
  let currentUrl = assertAllowedUrl(url).toString();

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetchImpl(currentUrl, {
        ...init,
        redirect: 'manual',
        signal: controller.signal,
      });
      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get('location');
        if (!location) {
          throw new Error(`Redirecionamento HTTP ${res.status} sem cabeçalho Location.`);
        }
        const resolved = new URL(location, currentUrl).toString();
        currentUrl = assertAllowedUrl(resolved).toString();
        continue;
      }
      return res;
    } finally {
      clearTimeout(timer);
    }
  }

  throw new Error('Número máximo de redirecionamentos excedido.');
}

async function readResponseBufferWithLimit(res: Response, maxBytes: number): Promise<Buffer> {
  const contentLengthHeader = res.headers.get('content-length');
  if (contentLengthHeader) {
    const declared = Number(contentLengthHeader);
    if (Number.isFinite(declared) && declared > maxBytes) {
      throw new Error(`Arquivo excede o limite de segurança (${Math.round(maxBytes / (1024 * 1024))} MB).`);
    }
  }

  if (!res.body) {
    const ab = await res.arrayBuffer();
    if (ab.byteLength > maxBytes) {
      throw new Error('Arquivo excede o limite de segurança.');
    }
    return Buffer.from(ab);
  }

  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        total += value.byteLength;
        if (total > maxBytes) {
          await reader.cancel().catch(() => undefined);
          throw new Error(`Arquivo excede o limite de segurança (${Math.round(maxBytes / (1024 * 1024))} MB).`);
        }
        chunks.push(value);
      }
    }
  } finally {
    reader.releaseLock();
  }

  return Buffer.concat(chunks);
}

function parseDocNumberFromName(name: string): number | null {
  const match = name.trim().match(/^(\d{1,2})\s*[-–—_.]/);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isInteger(num) && num >= 1 && num <= 12 ? num : null;
}

function resolveCatalogEntry(docRef: number | string): DocumentoCatalogoResiliente | null {
  if (typeof docRef === 'number') {
    return CATALOGO_12_DOCUMENTOS.find((d) => d.numero === docRef) || null;
  }
  const trimmed = docRef.trim();
  const asNum = Number(trimmed);
  if (Number.isInteger(asNum) && asNum >= 1 && asNum <= 12) {
    return CATALOGO_12_DOCUMENTOS.find((d) => d.numero === asNum) || null;
  }
  const normalized = normalizeText(trimmed);
  return (
    CATALOGO_12_DOCUMENTOS.find((d) => normalizeText(d.nomeCanonico).includes(normalized)) ||
    null
  );
}

function normalizeText(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function extractDriveIdsFromEmbedHtml(html: string): Map<number, string> {
  const found = new Map<number, string>();
  const entryRegex = /id="entry-([A-Za-z0-9_-]{20,})"[\s\S]*?flip-entry-title">([^<]+)</g;
  let match: RegExpExecArray | null;
  while ((match = entryRegex.exec(html)) !== null) {
    const id = match[1];
    const name = match[2]
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
    const docNum = parseDocNumberFromName(name);
    if (docNum !== null && !found.has(docNum)) {
      found.set(docNum, id);
    }
  }
  return found;
}

function extractDriveConfirmUrl(html: string): string | null {
  const formActionMatch = html.match(/action="(https:\/\/drive\.usercontent\.google\.com\/download[^"]*)"/i);
  if (formActionMatch) {
    const baseAction = formActionMatch[1].replace(/&amp;/g, '&');
    const params = new URLSearchParams();
    const inputRegex = /<input[^>]*type="hidden"[^>]*name="([^"]+)"[^>]*value="([^"]*)"/gi;
    let m: RegExpExecArray | null;
    while ((m = inputRegex.exec(html)) !== null) {
      params.set(m[1], m[2].replace(/&amp;/g, '&'));
    }
    const qs = params.toString();
    return qs ? `${baseAction}${baseAction.includes('?') ? '&' : '?'}${qs}` : baseAction;
  }

  const hrefMatch = html.match(/href="(\/uc\?export=download[^"]*)"/i);
  if (hrefMatch) {
    return `https://drive.google.com${hrefMatch[1].replace(/&amp;/g, '&')}`;
  }
  return null;
}

function sanitizePdfText(raw: string): string {
  return raw
    .replace(/\u0000/g, '')
    .replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function extractPdfPages(
  buffer: Buffer,
  maxPages: number
): Promise<{ totalPaginas: number; paginas: PaginaExtraidaDocumento[] }> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const loadingTask = pdfjs.getDocument({
    data: new Uint8Array(buffer),
    useSystemFonts: false,
    disableFontFace: true,
    isEvalSupported: false,
    verbosity: 0,
  });

  const pdfDoc = await loadingTask.promise;
  try {
    const totalPaginas = pdfDoc.numPages || 0;
    const limit = Math.min(totalPaginas, maxPages);
    const paginas: PaginaExtraidaDocumento[] = [];
    for (let i = 1; i <= limit; i++) {
      const page = await pdfDoc.getPage(i);
      const tc = await page.getTextContent();
      const raw = (tc.items as Array<{ str?: string }>)
        .map((item) => (typeof item?.str === 'string' ? item.str : ''))
        .join(' ');
      const texto = sanitizePdfText(raw);
      if (texto) {
        paginas.push({ pagina: i, texto });
      }
    }
    return { totalPaginas, paginas };
  } finally {
    if (typeof (pdfDoc as any)?.cleanup === 'function') {
      await Promise.resolve((pdfDoc as any).cleanup()).catch(() => undefined);
    }
    if (typeof (loadingTask as any)?.destroy === 'function') {
      await Promise.resolve((loadingTask as any).destroy()).catch(() => undefined);
    }
  }
}

export function canAcceptManualRefresh(nowMs = Date.now()): boolean {
  if (nowMs - lastManualRefreshMs < MANUAL_REFRESH_COOLDOWN_MS) {
    return false;
  }
  lastManualRefreshMs = nowMs;
  return true;
}

// --- A + B + D: STATUS DINÂMICO DOS 12 DOCUMENTOS (OSF + RESERVA DRIVE) ---

interface OsfFileRecord {
  numero: number;
  nome: string;
  tamanhoBytes: number | null;
  dataModificacao: string | null;
  linkDownload: string | null;
  linkWeb: string | null;
  hashSha256: string | null;
  hashMd5: string | null;
}

async function fetchOsfSnapshot(timeoutMs: number, fetchImpl: typeof fetch): Promise<{
  mainMeta: { titulo?: string; ultimaModificacao?: string };
  files: Map<number, OsfFileRecord>;
  linkedNodes: ProjetoOsfLigado[];
}> {
  const [mainRes, filesRes, ...linkedResults] = await Promise.all([
    fetchWithAllowlistAndTimeout(
      OSF_MAIN_NODE_URL,
      { headers: { Accept: 'application/json' } },
      timeoutMs,
      fetchImpl
    ),
    fetchWithAllowlistAndTimeout(
      OSF_MAIN_FILES_URL,
      { headers: { Accept: 'application/json' } },
      timeoutMs,
      fetchImpl
    ),
    ...OSF_LINKED_NODES.map(async (node): Promise<ProjetoOsfLigado> => {
      const urlApi = `https://api.osf.io/v2/nodes/${node.id}/`;
      const urlWeb = `https://osf.io/${node.id}/`;
      try {
        const res = await fetchWithAllowlistAndTimeout(
          urlApi,
          { headers: { Accept: 'application/json' } },
          timeoutMs,
          fetchImpl
        );
        if (!res.ok) {
          return { ...node, urlApi, urlWeb, status: 'indisponivel', erro: `HTTP ${res.status}` };
        }
        const json = (await res.json()) as any;
        const attrs = json?.data?.attributes;
        return {
          ...node,
          urlApi,
          urlWeb,
          status: 'online',
          titulo: typeof attrs?.title === 'string' ? attrs.title : undefined,
          ultimaModificacao:
            typeof attrs?.date_modified === 'string' ? attrs.date_modified : undefined,
        };
      } catch (err: any) {
        return {
          ...node,
          urlApi,
          urlWeb,
          status: 'indisponivel',
          erro: err?.name === 'AbortError' ? 'Timeout na consulta ao OSF' : (err?.message || 'Erro de rede'),
        };
      }
    }),
  ]);

  if (!mainRes.ok) {
    throw new Error(`OSF nó principal respondeu HTTP ${mainRes.status}.`);
  }
  if (!filesRes.ok) {
    throw new Error(`OSF arquivos respondeu HTTP ${filesRes.status}.`);
  }

  const mainJson = (await mainRes.json()) as any;
  const filesJson = (await filesRes.json()) as any;

  const mainAttrs = mainJson?.data?.attributes;
  const rawList: any[] = Array.isArray(filesJson?.data) ? filesJson.data : [];
  const files = new Map<number, OsfFileRecord>();

  for (const item of rawList) {
    const attrs = item?.attributes;
    if (!attrs || attrs.kind !== 'file' || typeof attrs.name !== 'string') continue;
    const docNum = parseDocNumberFromName(attrs.name);
    if (docNum === null) continue;
    const hashes = attrs?.extra?.hashes;
    files.set(docNum, {
      numero: docNum,
      nome: attrs.name,
      tamanhoBytes: typeof attrs.size === 'number' ? attrs.size : null,
      dataModificacao: typeof attrs.date_modified === 'string' ? attrs.date_modified : null,
      linkDownload: typeof item?.links?.download === 'string' ? item.links.download : null,
      linkWeb: typeof item?.links?.html === 'string' ? item.links.html : null,
      hashSha256: typeof hashes?.sha256 === 'string' ? hashes.sha256 : null,
      hashMd5: typeof hashes?.md5 === 'string' ? hashes.md5 : null,
    });
  }

  if (files.size === 0) {
    throw new Error('OSF não retornou documentos públicos em osfstorage.');
  }

  return {
    mainMeta: {
      titulo: typeof mainAttrs?.title === 'string' ? mainAttrs.title : undefined,
      ultimaModificacao:
        typeof mainAttrs?.date_modified === 'string' ? mainAttrs.date_modified : undefined,
    },
    files,
    linkedNodes: linkedResults,
  };
}

async function fetchDriveFolderListing(
  timeoutMs: number,
  fetchImpl: typeof fetch
): Promise<{ status: 'online' | 'indisponivel'; idsByDoc: Map<number, string>; erro?: string }> {
  try {
    const res = await fetchWithAllowlistAndTimeout(
      DRIVE_EMBED_LIST_URL,
      { headers: { Accept: 'text/html' } },
      timeoutMs,
      fetchImpl
    );
    if (!res.ok) {
      return { status: 'indisponivel', idsByDoc: new Map(), erro: `HTTP ${res.status}` };
    }
    const html = await res.text();
    const idsByDoc = extractDriveIdsFromEmbedHtml(html);
    if (idsByDoc.size === 0) {
      return {
        status: 'indisponivel',
        idsByDoc: new Map(),
        erro: 'Listagem do Drive não retornou os documentos esperados.',
      };
    }
    return { status: 'online', idsByDoc };
  } catch (err: any) {
    return {
      status: 'indisponivel',
      idsByDoc: new Map(),
      erro: err?.name === 'AbortError' ? 'Timeout na consulta ao Drive' : (err?.message || 'Erro de rede'),
    };
  }
}

export async function getResilientDocumentsStatus(
  options: ResilientOptions = {}
): Promise<StatusResilienteResposta> {
  const now = Date.now();
  const useCache = !options.forceRefresh && !options.useIsolatedCache && !options.simulateOsfFailure && !options.simulateDriveFailure;

  if (useCache && statusCache && now < statusCache.expiresAt) {
    return {
      ...statusCache.response,
      cacheHit: true,
      documentos: statusCache.response.documentos.map((doc) => {
        const downloaded = downloadedHashes.get(doc.numero);
        if (!downloaded || doc.hashSha256) return doc;
        return {
          ...doc,
          hashSha256: downloaded.hashSha256,
          tamanhoBytes: doc.tamanhoBytes ?? downloaded.tamanhoBytes,
        };
      }),
    };
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? DEFAULT_METADATA_TIMEOUT_MS;
  const consultaEm = new Date(now).toISOString();

  let osfErro: string | undefined;
  let osfMainMeta: { titulo?: string; ultimaModificacao?: string } = {};
  let osfFiles = new Map<number, OsfFileRecord>();
  let linkedNodes: ProjetoOsfLigado[] = OSF_LINKED_NODES.map((n) => ({
    ...n,
    urlApi: `https://api.osf.io/v2/nodes/${n.id}/`,
    urlWeb: `https://osf.io/${n.id}/`,
    status: 'indisponivel',
  }));

  if (options.simulateOsfFailure) {
    osfErro = 'Falha do OSF simulada para teste de resiliência.';
    linkedNodes = linkedNodes.map((n) => ({ ...n, erro: osfErro }));
  } else {
    try {
      const snap = await fetchOsfSnapshot(timeoutMs, fetchImpl);
      osfMainMeta = snap.mainMeta;
      osfFiles = snap.files;
      linkedNodes = snap.linkedNodes;
    } catch (err: any) {
      osfErro =
        err?.name === 'AbortError'
          ? `Timeout (${timeoutMs}ms) na consulta ao OSF.`
          : err?.message || 'Erro desconhecido ao consultar OSF.';
      linkedNodes = linkedNodes.map((n) => ({ ...n, erro: osfErro }));
    }
  }

  const osfOk = osfFiles.size > 0;
  let driveStatus: 'online' | 'configurado_local' | 'indisponivel' = 'configurado_local';
  let driveIds = new Map<number, string>();
  let driveErro: string | undefined;

  // Se o OSF falhar ou vier incompleto (<12), consulta automaticamente a subpasta pública do Drive reserva
  if (!osfOk || osfFiles.size < CATALOGO_12_DOCUMENTOS.length) {
    if (options.simulateDriveFailure) {
      driveStatus = 'indisponivel';
      driveErro = 'Falha do Drive reserva simulada para teste de resiliência.';
    } else {
      const driveRes = await fetchDriveFolderListing(timeoutMs, fetchImpl);
      driveStatus = driveRes.status;
      driveIds = driveRes.idsByDoc;
      driveErro = driveRes.erro;
    }
  }

  const documentos: StatusDocumentoResiliente[] = CATALOGO_12_DOCUMENTOS.map((entry) => {
    const osfItem = osfFiles.get(entry.numero);
    const localHash = downloadedHashes.get(entry.numero);
    const resolvedDriveId = driveIds.get(entry.numero) || entry.driveId;
    const linkDriveReserva = buildDriveDownloadUrl(resolvedDriveId);

    if (osfItem && osfItem.linkDownload) {
      return {
        numero: entry.numero,
        nome: osfItem.nome,
        fonteAtual: 'OSF dinâmico',
        usouReserva: false,
        ultimaConsultaOsf: consultaEm,
        dataModificacao: osfItem.dataModificacao,
        tamanhoBytes: osfItem.tamanhoBytes ?? localHash?.tamanhoBytes ?? null,
        hashSha256: osfItem.hashSha256 ?? localHash?.hashSha256 ?? null,
        hashMd5: osfItem.hashMd5,
        linkDownload: osfItem.linkDownload,
        linkWeb: osfItem.linkWeb,
        linkDriveReserva,
        driveId: resolvedDriveId,
        condicaoAcesso: 'acesso_disponivel',
      };
    }

    if (options.simulateDriveFailure || driveStatus === 'indisponivel') {
      return {
        numero: entry.numero,
        nome: entry.nomeCanonico,
        fonteAtual: 'inacessivel',
        usouReserva: false,
        ultimaConsultaOsf: consultaEm,
        dataModificacao: null,
        tamanhoBytes: localHash?.tamanhoBytes ?? null,
        hashSha256: localHash?.hashSha256 ?? null,
        hashMd5: null,
        linkDownload: null,
        linkWeb: null,
        linkDriveReserva,
        driveId: resolvedDriveId,
        condicaoAcesso: 'sem_acesso',
        erroOsf: osfErro || 'Documento ausente na listagem atual do OSF.',
        erroDrive: driveErro || 'Reserva no Drive inacessível.',
      };
    }

    return {
      numero: entry.numero,
      nome: entry.nomeCanonico,
      fonteAtual: 'Drive reserva',
      usouReserva: true,
      ultimaConsultaOsf: consultaEm,
      dataModificacao: null,
      tamanhoBytes: localHash?.tamanhoBytes ?? null,
      hashSha256: localHash?.hashSha256 ?? null,
      hashMd5: null,
      linkDownload: linkDriveReserva,
      linkWeb: DRIVE_DOCUMENTOS_URL,
      linkDriveReserva,
      driveId: resolvedDriveId,
      condicaoAcesso: 'acesso_disponivel',
      erroOsf: osfErro || 'Documento ausente na listagem atual do OSF.',
    };
  });

  const osfCount = documentos.filter((d) => d.fonteAtual === 'OSF dinâmico').length;
  const driveCount = documentos.filter((d) => d.fonteAtual === 'Drive reserva').length;
  const inacessivelCount = documentos.filter((d) => d.fonteAtual === 'inacessivel').length;

  let fonteGeral: FonteDocumento = 'OSF dinâmico';
  let usouReserva = false;
  let condicaoAcesso: CondicaoAcessoDocumento = 'acesso_disponivel';
  let declaracao = '';

  if (osfCount === CATALOGO_12_DOCUMENTOS.length) {
    fonteGeral = 'OSF dinâmico';
    usouReserva = false;
    declaracao = `Consulta feita nesta interação: todos os ${osfCount} documentos públicos foram listados dinamicamente via API pública do OSF (${OSF_MAIN_NODE_ID}). Cache válido por 24h.`;
  } else if (osfCount + driveCount === CATALOGO_12_DOCUMENTOS.length) {
    fonteGeral = 'Drive reserva';
    usouReserva = true;
    declaracao =
      osfCount > 0
        ? `Reserva acionada nesta interação: ${osfCount} documento(s) vieram do OSF dinâmico e ${driveCount} foram atendidos pela reserva no Google Drive (subpasta Documentos ${DRIVE_DOCUMENTOS_SUBFOLDER_ID}).`
        : `Reserva acionada nesta interação: a consulta ao OSF falhou (${osfErro || 'indisponível'}); todos os ${driveCount} documentos permanecem listados e acessíveis via Google Drive reserva (subpasta Documentos ${DRIVE_DOCUMENTOS_SUBFOLDER_ID}).`;
  } else {
    fonteGeral = inacessivelCount === CATALOGO_12_DOCUMENTOS.length ? 'inacessivel' : 'Drive reserva';
    usouReserva = driveCount > 0;
    condicaoAcesso = osfCount + driveCount === 0 ? 'sem_acesso' : 'acesso_disponivel';
    declaracao = `Não foi possível alcançar ${inacessivelCount} de ${CATALOGO_12_DOCUMENTOS.length} documento(s) no OSF nem no Google Drive reserva nesta interação. Nenhum conteúdo foi inferido ou inventado.`;
  }

  const expiresAt = now + CACHE_TTL_MS;
  const response: StatusResilienteResposta = {
    totalDocumentos: CATALOGO_12_DOCUMENTOS.length,
    fonteGeral,
    usouReserva,
    cacheTtlHoras: 24,
    cacheHit: false,
    cacheValidoAte: new Date(expiresAt).toISOString(),
    ultimaConsultaOsf: consultaEm,
    consultaEm,
    condicaoAcesso,
    declaracao,
    osfProjetoPrincipal: {
      id: OSF_MAIN_NODE_ID,
      urlApi: OSF_MAIN_NODE_URL,
      urlArquivos: OSF_MAIN_FILES_URL,
      urlWeb: OSF_MAIN_WEB_URL,
      titulo: osfMainMeta.titulo,
      ultimaModificacao: osfMainMeta.ultimaModificacao,
      status: osfOk ? 'online' : 'indisponivel',
      erro: osfOk ? undefined : osfErro,
    },
    projetosLigados: linkedNodes,
    driveReserva: {
      pastaEntradaId: DRIVE_ENTRADA_FOLDER_ID,
      pastaEntradaUrl: DRIVE_ENTRADA_URL,
      subpastaDocumentosId: DRIVE_DOCUMENTOS_SUBFOLDER_ID,
      subpastaDocumentosUrl: DRIVE_DOCUMENTOS_URL,
      status: driveStatus,
      erro: driveErro,
    },
    documentos,
  };

  if (!options.useIsolatedCache && !options.simulateOsfFailure && !options.simulateDriveFailure) {
    statusCache = { expiresAt, savedAt: now, response };
  }

  return response;
}

// --- A + B + C: DOWNLOAD SOB DEMANDA, EXTRAÇÃO POR PÁGINA E TRECHOS FUNDAMENTADOS ---

async function downloadPdfFromDrive(
  driveId: string,
  timeoutMs: number,
  fetchImpl: typeof fetch
): Promise<{ buffer: Buffer; urlUsada: string }> {
  const initialUrl = buildDriveDownloadUrl(driveId);
  const res = await fetchWithAllowlistAndTimeout(
    initialUrl,
    { headers: { Accept: 'application/pdf,*/*' } },
    timeoutMs,
    fetchImpl
  );
  if (!res.ok) {
    throw new Error(`Drive reserva respondeu HTTP ${res.status}.`);
  }

  let buffer = await readResponseBufferWithLimit(res, MAX_DOWNLOAD_BYTES);
  if (buffer.subarray(0, 4).toString('ascii') === '%PDF') {
    return { buffer, urlUsada: initialUrl };
  }

  // Arquivos grandes no Drive podem retornar página HTML de confirmação de antivírus
  const textSnippet = buffer.toString('utf-8', 0, Math.min(buffer.byteLength, 32_768));
  const confirmUrl = extractDriveConfirmUrl(textSnippet);
  if (confirmUrl) {
    const confirmRes = await fetchWithAllowlistAndTimeout(
      confirmUrl,
      { headers: { Accept: 'application/pdf,*/*' } },
      timeoutMs,
      fetchImpl
    );
    if (!confirmRes.ok) {
      throw new Error(`Drive reserva (confirmação) respondeu HTTP ${confirmRes.status}.`);
    }
    buffer = await readResponseBufferWithLimit(confirmRes, MAX_DOWNLOAD_BYTES);
    if (buffer.subarray(0, 4).toString('ascii') === '%PDF') {
      return { buffer, urlUsada: confirmUrl };
    }
  }

  throw new Error('Resposta do Drive reserva não contém um PDF válido (%PDF ausente).');
}

export async function fetchDocumentContentOnDemand(
  docRef: number | string,
  options: ResilientOptions = {}
): Promise<ConteudoDocumentoSobDemanda> {
  const catalogEntry = resolveCatalogEntry(docRef);
  const consultaEm = new Date().toISOString();

  if (!catalogEntry) {
    return {
      status: 'inacessivel',
      condicaoAcesso: 'sem_acesso',
      fonteUtilizada: 'inacessivel',
      usouReserva: false,
      declaracao: 'Documento não encontrado no catálogo oficial de 12 documentos públicos.',
      aviso: null,
      documento: {
        numero: 0,
        nome: String(docRef),
        driveId: '',
        linkUtilizado: null,
        linkDriveReserva: '',
      },
      tamanhoBytes: null,
      hashSha256: null,
      totalPaginas: 0,
      paginasLidas: 0,
      paginas: [],
      consultaEm,
      cacheHit: false,
    };
  }

  const now = Date.now();
  const useCache =
    !options.forceRefresh &&
    !options.useIsolatedCache &&
    !options.simulateOsfFailure &&
    !options.simulateDriveFailure;

  if (useCache) {
    const cached = contentCache.get(catalogEntry.numero);
    if (cached && now < cached.expiresAt) {
      return {
        ...cached.content,
        cacheHit: true,
        declaracao: `${cached.content.declaracao} (Recuperado do cache válido de 24h.)`,
      };
    }
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  const metaTimeoutMs = options.timeoutMs ?? DEFAULT_METADATA_TIMEOUT_MS;
  const downloadTimeoutMs = options.downloadTimeoutMs ?? DEFAULT_DOWNLOAD_TIMEOUT_MS;
  const maxPages = options.maxPages ?? DEFAULT_MAX_PDF_PAGES;

  let pdfBuffer: Buffer | null = null;
  let fonteUtilizada: FonteDocumento = 'inacessivel';
  let linkUtilizado: string | null = null;
  let nomeResolvido = catalogEntry.nomeCanonico;
  let erroOsf: string | undefined;
  let erroDrive: string | undefined;

  // 1. Tentativa primária: OSF dinâmico
  if (options.simulateOsfFailure) {
    erroOsf = 'Falha do OSF simulada para teste de resiliência.';
  } else {
    try {
      const status = await getResilientDocumentsStatus({
        timeoutMs: metaTimeoutMs,
        simulateOsfFailure: options.simulateOsfFailure,
        useIsolatedCache: options.useIsolatedCache,
        fetchImpl,
      });
      const entry = status.documentos.find((d) => d.numero === catalogEntry.numero);
      if (entry && entry.fonteAtual === 'OSF dinâmico' && entry.linkDownload) {
        nomeResolvido = entry.nome;
        const res = await fetchWithAllowlistAndTimeout(
          entry.linkDownload,
          { headers: { Accept: 'application/pdf,*/*' } },
          downloadTimeoutMs,
          fetchImpl
        );
        if (!res.ok) {
          throw new Error(`Download OSF respondeu HTTP ${res.status}.`);
        }
        const buf = await readResponseBufferWithLimit(res, MAX_DOWNLOAD_BYTES);
        if (buf.subarray(0, 4).toString('ascii') !== '%PDF') {
          throw new Error('Conteúdo retornado pelo OSF não é um PDF válido (%PDF ausente).');
        }
        pdfBuffer = buf;
        fonteUtilizada = 'OSF dinâmico';
        linkUtilizado = entry.linkDownload;
      } else {
        erroOsf = entry?.erroOsf || 'Link de download no OSF indisponível.';
      }
    } catch (err: any) {
      erroOsf =
        err?.name === 'AbortError'
          ? `Timeout (${downloadTimeoutMs}ms) no download do OSF.`
          : err?.message || 'Erro ao baixar documento do OSF.';
    }
  }

  // 2. Reserva automática: Google Drive de Entrada
  if (!pdfBuffer) {
    if (options.simulateDriveFailure) {
      erroDrive = 'Falha do Drive reserva simulada para teste de resiliência.';
    } else {
      try {
        const driveResult = await downloadPdfFromDrive(
          catalogEntry.driveId,
          downloadTimeoutMs,
          fetchImpl
        );
        pdfBuffer = driveResult.buffer;
        fonteUtilizada = 'Drive reserva';
        linkUtilizado = driveResult.urlUsada;
      } catch (err: any) {
        erroDrive =
          err?.name === 'AbortError'
            ? `Timeout (${downloadTimeoutMs}ms) no download do Drive reserva.`
            : err?.message || 'Erro ao baixar documento do Drive reserva.';
      }
    }
  }

  // 3. Falha dupla: declarar honestamente sem inventar trecho
  if (!pdfBuffer) {
    return {
      status: 'inacessivel',
      condicaoAcesso: 'sem_acesso',
      fonteUtilizada: 'inacessivel',
      usouReserva: false,
      declaracao: `Não foi possível alcançar o conteúdo do documento "${nomeResolvido}" no OSF dinâmico nem no Google Drive reserva nesta interação. Nenhum trecho foi inventado ou inferido.`,
      aviso: 'Sem acesso às duas fontes no momento.',
      documento: {
        numero: catalogEntry.numero,
        nome: nomeResolvido,
        driveId: catalogEntry.driveId,
        linkUtilizado: null,
        linkDriveReserva: catalogEntry.linkDriveReserva,
      },
      tamanhoBytes: null,
      hashSha256: null,
      totalPaginas: 0,
      paginasLidas: 0,
      paginas: [],
      consultaEm,
      cacheHit: false,
      erroOsf,
      erroDrive,
    };
  }

  const hashSha256 = crypto.createHash('sha256').update(pdfBuffer).digest('hex');
  const tamanhoBytes = pdfBuffer.byteLength;
  const usouReserva = fonteUtilizada === 'Drive reserva';

  const { totalPaginas, paginas } = await extractPdfPages(pdfBuffer, maxPages);
  const aviso =
    totalPaginas > maxPages
      ? `Leitura limitada às primeiras ${maxPages} de ${totalPaginas} páginas nesta consulta sob demanda.`
      : paginas.length === 0
        ? 'PDF baixado com sucesso, mas não há camada de texto extraível.'
        : null;

  const declaracao = usouReserva
    ? `Consulta feita nesta interação via Drive reserva (OSF indisponível: ${erroOsf || 'erro de acesso'}). Documento "${nomeResolvido}" baixado e verificado (SHA-256 ${hashSha256.slice(0, 12)}...).`
    : `Consulta feita nesta interação via OSF dinâmico. Documento "${nomeResolvido}" baixado e verificado (SHA-256 ${hashSha256.slice(0, 12)}...).`;

  const result: ConteudoDocumentoSobDemanda = {
    status: 'ok',
    condicaoAcesso: 'consulta_feita_nesta_interacao',
    fonteUtilizada,
    usouReserva,
    declaracao,
    aviso,
    documento: {
      numero: catalogEntry.numero,
      nome: nomeResolvido,
      driveId: catalogEntry.driveId,
      linkUtilizado,
      linkDriveReserva: catalogEntry.linkDriveReserva,
    },
    tamanhoBytes,
    hashSha256,
    totalPaginas,
    paginasLidas: paginas.length,
    paginas,
    consultaEm,
    cacheHit: false,
    erroOsf: usouReserva ? erroOsf : undefined,
  };

  if (!options.useIsolatedCache && !options.simulateOsfFailure && !options.simulateDriveFailure) {
    downloadedHashes.set(catalogEntry.numero, { hashSha256, tamanhoBytes, fonte: fonteUtilizada });
    contentCache.set(catalogEntry.numero, { expiresAt: now + CACHE_TTL_MS, content: result });
  }

  return result;
}

export function extractGroundedExcerpt(
  conteudo: ConteudoDocumentoSobDemanda,
  query: string
): TrechoFundamentado {
  if (conteudo.status !== 'ok' || conteudo.paginas.length === 0) {
    return {
      condicaoAcesso: 'sem_acesso',
      fonteUtilizada: conteudo.fonteUtilizada,
      usouReserva: conteudo.usouReserva,
      documento: conteudo.documento.nome,
      numeroDocumento: conteudo.documento.numero,
      pagina: null,
      trecho: null,
      termosEncontrados: [],
      declaracao:
        conteudo.status !== 'ok'
          ? conteudo.declaracao
          : `O documento "${conteudo.documento.nome}" foi baixado (${conteudo.fonteUtilizada}), mas não contém texto extraível para fundamentar trecho literal.`,
    };
  }

  const queryTerms = normalizeText(query)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3);

  let bestPage: PaginaExtraidaDocumento | null = null;
  let bestScore = -1;
  let bestTerms: string[] = [];
  let bestOffset = 0;

  for (const page of conteudo.paginas) {
    const normPage = normalizeText(page.texto);
    if (queryTerms.length === 0) {
      bestPage = page;
      bestScore = 1;
      bestOffset = 0;
      break;
    }
    const matched = queryTerms.filter((t) => normPage.includes(t));
    if (matched.length > bestScore) {
      bestScore = matched.length;
      bestPage = page;
      bestTerms = matched;
      bestOffset = normPage.indexOf(matched[0]);
      if (bestOffset < 0) bestOffset = 0;
    }
  }

  if (!bestPage || (queryTerms.length > 0 && bestScore === 0)) {
    const fallbackPage = conteudo.paginas[0];
    return {
      condicaoAcesso: 'consulta_feita_nesta_interacao',
      fonteUtilizada: conteudo.fonteUtilizada,
      usouReserva: conteudo.usouReserva,
      documento: conteudo.documento.nome,
      numeroDocumento: conteudo.documento.numero,
      pagina: fallbackPage.pagina,
      trecho: null,
      termosEncontrados: [],
      declaracao: `Consulta feita nesta interação (${conteudo.fonteUtilizada}): nenhum trecho literal com os termos solicitados foi encontrado nas ${conteudo.paginasLidas} páginas lidas de "${conteudo.documento.nome}".`,
    };
  }

  const start = Math.max(0, bestOffset - 120);
  const end = Math.min(bestPage.texto.length, bestOffset + 320);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < bestPage.texto.length ? '…' : '';
  const trecho = `${prefix}${bestPage.texto.slice(start, end).trim()}${suffix}`;

  const reservaNota = conteudo.usouReserva ? ' (via Drive reserva)' : ' (via OSF dinâmico)';

  return {
    condicaoAcesso: 'trecho_fundamentado',
    fonteUtilizada: conteudo.fonteUtilizada,
    usouReserva: conteudo.usouReserva,
    documento: conteudo.documento.nome,
    numeroDocumento: conteudo.documento.numero,
    pagina: bestPage.pagina,
    trecho,
    termosEncontrados: bestTerms,
    declaracao: `Trecho fundamentado${reservaNota}: "${conteudo.documento.nome}", página ${bestPage.pagina}.`,
  };
}
