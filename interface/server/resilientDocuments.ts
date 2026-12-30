/**
 * Módulo de acesso resiliente aos 12 documentos públicos do Ecossistema N.O.V.A.
 *
 * - Fonte primária: API pública do OSF (node principal 7h5sz + projetos ligados sjb2g, e4h9r, zqj9c)
 * - Reserva automática: Google Drive de Entrada (pasta 1kD-WlK33mP95dAfjm8P9w00yAPIXIUjd / Documentos 1iqXp5JJWdxXSZqEwUKwgDpxmkTYBg_YK)
 * - Cache leve de metadados em memória: 24 horas (sem armazenar PDFs inteiros em memória nem no bundle)
 * - Honestidade de acesso: declara condição exata em cada operação
 */

import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { OSF_PROJETO_ID, OSF_PROJETO_URL } from "../src/config/doiConfig.ts";

const execFileAsync = promisify(execFile);

export const OSF_PRIMARY_NODE = OSF_PROJETO_ID; // "7h5sz"
export const OSF_LINKED_NODES = ["sjb2g", "e4h9r", "zqj9c"] as const;

export const DRIVE_ROOT_FOLDER_ID = "1kD-WlK33mP95dAfjm8P9w00yAPIXIUjd";
export const DRIVE_DOCS_SUBFOLDER_ID = "1iqXp5JJWdxXSZqEwUKwgDpxmkTYBg_YK";

const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 horas
const OSF_TIMEOUT_MS = 7_000;
const DRIVE_TIMEOUT_MS = 10_000;
const DOWNLOAD_TIMEOUT_MS = 20_000;
const MAX_PDF_BYTES = 40 * 1024 * 1024; // 40 MB safety cap

const ALLOWED_FETCH_HOSTS = new Set([
  "api.osf.io",
  "osf.io",
  "files.osf.io",
  "drive.google.com",
  "drive.usercontent.google.com"
]);

export type FonteDocumento = "osf_dinamico" | "drive_reserva" | "indisponivel";
export type CondicaoAcesso =
  | "instrucao_conhecida"
  | "acesso_disponivel"
  | "consulta_feita"
  | "trecho_fundamentado";

export interface DocumentoCanonicaRef {
  id: number;
  prefix: string;
  nomeConhecido: string;
  driveId: string;
}

export const DOCUMENTOS_CANONICOS: readonly DocumentoCanonicaRef[] = [
  { id: 1, prefix: "01", nomeConhecido: "01 - Abstrac estendido — Mapa Estrutural do Ecossistema N.O.V.A..pdf", driveId: "18znECmkdFeYx8OspXKQZMiAhIN5pPsb7" },
  { id: 2, prefix: "02", nomeConhecido: "02 - Protocolo de Saída N.O.V.A.- O Peso da massa simbolica do Reflexo.pdf", driveId: "1fRLnzuhZ5wMQ13zDkslYjthukyJovp3c" },
  { id: 3, prefix: "03", nomeConhecido: "03 - Guia de Leitura Operacional e Navegação Mínima.pdf", driveId: "17Q_NHb4mxnI7PDdowThQaQ_dHUp6fmKl" },
  { id: 4, prefix: "04", nomeConhecido: "04 - Manifesto N.O.V.A. 01, Deus não Joga, Nós Jogamos.pdf", driveId: "1kN88AdyTU0L1uR9-9tpG3tbW3DdDMxEk" },
  { id: 5, prefix: "05", nomeConhecido: "05 - Manifesto N.O.V.A. 02, O Reflexo é o Primeiro ato divino, Refletir o Segundo.pdf", driveId: "1uzfWV90vsWipTvM6sCDBAcWRlHWWk5LV" },
  { id: 6, prefix: "06", nomeConhecido: "06 - A RELATIVIDADE REFLEXIVA DA COERÊNCIA (R≈E²).pdf", driveId: "1x_xJjtWQ6181cq1YHHZr8-C1Ht6MH2yK" },
  { id: 7, prefix: "07", nomeConhecido: "07 - N.O.V.A. I, II, III, IV e Curso.pdf", driveId: "1GwzFmYv25TQ1dia_zu0xx3VsuGRZMw4l" },
  { id: 8, prefix: "08", nomeConhecido: "08 - ATLAS N.O.V.A. — RELATIVIDADE REFLEXIVA (R′²).pdf", driveId: "1wC6MV-0xs3KHKoSe5n5i_EVQW9clAkbO" },
  { id: 9, prefix: "09", nomeConhecido: "09 - Lentes Gravitacionais e LDC's.pdf", driveId: "1DqP-AuLccGzCsGw4l2qyfZqhJmO2JMq7" },
  { id: 10, prefix: "10", nomeConhecido: "10 - Habilidades Condicionadas e Amortecedores de Reflexividade.pdf", driveId: "16tUUxFUWXrQJv6lJvyjvnZxAEEX8F8xv" },
  { id: 11, prefix: "11", nomeConhecido: "11 - PROJETO SDF v1 a v4 - SINCRONIZADOR DE FASE v1.2..pdf", driveId: "1S02NLinzn13eZkRi4_C6mBH2iDwc54pz" },
  { id: 12, prefix: "12", nomeConhecido: "12 - Síntese de Regimes Físicos no Modelo λC∆R.pdf", driveId: "1XA9-g7d4E1if8HRqliuuMdO8cyFuCrbT" }
] as const;

export interface DocumentoStatusItem {
  id: number;
  nome: string;
  fonteAtual: FonteDocumento;
  condicaoAcesso: CondicaoAcesso;
  ultimaConsulta: string;
  dataModificacao: string | null;
  tamanhoBytes: number | null;
  hashSha256: string | null;
  link: string | null;
  downloadUrl: string | null;
  osfGuid: string | null;
  osfFileId: string | null;
  driveId: string;
  driveDownloadUrl: string;
  declaracao: string;
}

export interface ProjetoLigadoStatus {
  nodeId: string;
  titulo: string | null;
  dataModificacao: string | null;
  arquivos: Array<{
    nome: string;
    tamanhoBytes: number | null;
    dataModificacao: string | null;
    hashSha256: string | null;
    link: string | null;
    downloadUrl: string | null;
  }>;
  status: "ok" | "indisponivel";
  erro?: string;
}

export interface DocumentosStatusResponse {
  status: "ok" | "degradado" | "indisponivel";
  fonteGeral: FonteDocumento;
  nodePrincipal: string;
  cacheTtlHoras: number;
  cacheCriadoEm: string;
  cacheExpiraEm: string;
  cacheUtilizado: boolean;
  simulacaoAtiva: "nenhuma" | "osf" | "ambos";
  declaracaoGeral: string;
  driveReserva: {
    pastaEntradaId: string;
    subpastaDocumentosId: string;
    urlSubpasta: string;
  };
  totalDocumentos: number;
  documentosDisponiveis: number;
  documentos: DocumentoStatusItem[];
  projetosLigados: ProjetoLigadoStatus[];
}

export interface TrechoDocumentoResponse {
  status: "ok" | "indisponivel";
  documentoId: number;
  documentoNome: string;
  pagina: number | null;
  fonte: FonteDocumento;
  condicaoAcesso: CondicaoAcesso;
  consultaEm: string;
  tamanhoBytes: number | null;
  hashSha256: string | null;
  link: string | null;
  downloadUrl: string | null;
  declaracao: string;
  trecho: string | null;
  simulacaoAtiva: "nenhuma" | "osf" | "ambos";
  erro?: string;
}

interface CacheEntry {
  createdAt: number;
  response: DocumentosStatusResponse;
}

let statusCache: CacheEntry | null = null;
const verifiedHashes = new Map<number, { hashSha256: string; tamanhoBytes: number }>();

function buildDriveDownloadUrl(driveId: string): string {
  return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveId)}`;
}

function isAllowedUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return (
      ALLOWED_FETCH_HOSTS.has(host) ||
      host.endsWith(".googleusercontent.com")
    );
  } catch {
    return false;
  }
}

async function fetchWithTimeout(url: string, timeoutMs: number, init?: RequestInit): Promise<Response> {
  if (!isAllowedUrl(url)) {
    throw new Error(`Host não permitido para consulta documental: ${url}`);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        "User-Agent": "NOVA-Resilient-Docs/1.0",
        ...(init?.headers || {})
      }
    });
  } finally {
    clearTimeout(timer);
  }
}

function extractDocNumber(filename: string): number | null {
  const m = filename.trim().match(/^(0?[1-9]|1[0-2])\b/);
  return m ? Number(m[1]) : null;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function isPdfBuffer(buf: Buffer): boolean {
  return buf.length >= 5 && buf.subarray(0, 5).toString("ascii") === "%PDF-";
}

function resolveSimulationMode(requested?: string): "nenhuma" | "osf" | "ambos" {
  // Simulação de falha permitida apenas fora de produção (preview/dev)
  if (process.env.NODE_ENV === "production") {
    return "nenhuma";
  }
  if (requested === "osf" || requested === "ambos") {
    return requested;
  }
  return "nenhuma";
}

async function fetchOsfNodeMetadata(nodeId: string): Promise<{
  title: string | null;
  dateModified: string | null;
  files: Array<{
    fileId: string;
    guid: string | null;
    name: string;
    size: number | null;
    dateModified: string | null;
    sha256: string | null;
    htmlUrl: string | null;
    downloadUrl: string | null;
  }>;
}> {
  const [nodeRes, filesRes] = await Promise.all([
    fetchWithTimeout(`https://api.osf.io/v2/nodes/${encodeURIComponent(nodeId)}/`, OSF_TIMEOUT_MS, {
      headers: { Accept: "application/json" }
    }),
    fetchWithTimeout(
      `https://api.osf.io/v2/nodes/${encodeURIComponent(nodeId)}/files/osfstorage/?page[size]=100`,
      OSF_TIMEOUT_MS,
      { headers: { Accept: "application/json" } }
    )
  ]);

  if (!nodeRes.ok) {
    throw new Error(`OSF node ${nodeId} retornou HTTP ${nodeRes.status}`);
  }
  if (!filesRes.ok) {
    throw new Error(`OSF files ${nodeId} retornou HTTP ${filesRes.status}`);
  }

  const nodeJson: any = await nodeRes.json();
  const filesJson: any = await filesRes.json();

  const nodeAttr = nodeJson?.data?.attributes || {};
  const filesData = Array.isArray(filesJson?.data) ? filesJson.data : [];

  const files = filesData
    .filter((item: any) => item?.attributes?.kind === "file")
    .map((item: any) => {
      const a = item.attributes || {};
      const l = item.links || {};
      const guid: string | null = a.guid || null;
      const htmlUrl: string | null = guid
        ? `https://osf.io/${guid}`
        : (typeof l.html === "string" ? l.html : null);
      const downloadUrl: string | null =
        typeof l.download === "string"
          ? l.download
          : guid
          ? `https://osf.io/download/${guid}/`
          : `https://osf.io/download/${item.id}/`;

      return {
        fileId: String(item.id || ""),
        guid,
        name: String(a.name || ""),
        size: typeof a.size === "number" ? a.size : null,
        dateModified: typeof a.date_modified === "string" ? a.date_modified : null,
        sha256: typeof a.extra?.hashes?.sha256 === "string" ? a.extra.hashes.sha256 : null,
        htmlUrl,
        downloadUrl
      };
    });

  return {
    title: typeof nodeAttr.title === "string" ? nodeAttr.title : null,
    dateModified: typeof nodeAttr.date_modified === "string" ? nodeAttr.date_modified : null,
    files
  };
}

async function fetchDriveFolderListing(): Promise<Map<number, { driveId: string; name: string }>> {
  const url = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(DRIVE_DOCS_SUBFOLDER_ID)}#list`;
  const res = await fetchWithTimeout(url, DRIVE_TIMEOUT_MS, {
    headers: { Accept: "text/html" }
  });
  if (!res.ok) {
    throw new Error(`Drive reserva retornou HTTP ${res.status}`);
  }
  const html = await res.text();
  const map = new Map<number, { driveId: string; name: string }>();
  const regex = /id="entry-([A-Za-z0-9_-]{15,})"[\s\S]*?<div class="flip-entry-title">([^<]+)<\/div>/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    const driveId = match[1];
    const name = decodeHtmlEntities(match[2].trim());
    const num = extractDocNumber(name);
    if (num !== null) {
      map.set(num, { driveId, name });
    }
  }
  if (map.size === 0) {
    throw new Error("Listagem da subpasta Documentos no Drive não retornou arquivos acessíveis.");
  }
  return map;
}

export async function getDocumentosStatus(options?: {
  forceRefresh?: boolean;
  simularFalha?: string;
}): Promise<DocumentosStatusResponse> {
  const sim = resolveSimulationMode(options?.simularFalha);
  const now = Date.now();
  const nowIso = new Date(now).toISOString();

  // Apenas usa cache de 24h quando não há simulação nem força de atualização
  if (sim === "nenhuma" && !options?.forceRefresh && statusCache && now - statusCache.createdAt < CACHE_TTL_MS) {
    return {
      ...statusCache.response,
      cacheUtilizado: true
    };
  }

  let primaryFilesByDoc = new Map<
    number,
    {
      fileId: string;
      guid: string | null;
      name: string;
      size: number | null;
      dateModified: string | null;
      sha256: string | null;
      htmlUrl: string | null;
      downloadUrl: string | null;
    }
  >();
  let osfPrimaryOk = false;
  let osfErrorMsg: string | null = null;
  let projetosLigados: ProjetoLigadoStatus[] = [];

  if (sim === "nenhuma") {
    try {
      const [primary, ...linkedResults] = await Promise.all([
        fetchOsfNodeMetadata(OSF_PRIMARY_NODE),
        ...OSF_LINKED_NODES.map(async (nodeId): Promise<ProjetoLigadoStatus> => {
          try {
            const meta = await fetchOsfNodeMetadata(nodeId);
            return {
              nodeId,
              titulo: meta.title,
              dataModificacao: meta.dateModified,
              arquivos: meta.files.map((f) => ({
                nome: f.name,
                tamanhoBytes: f.size,
                dataModificacao: f.dateModified,
                hashSha256: f.sha256,
                link: f.htmlUrl,
                downloadUrl: f.downloadUrl
              })),
              status: "ok"
            };
          } catch (err: any) {
            return {
              nodeId,
              titulo: null,
              dataModificacao: null,
              arquivos: [],
              status: "indisponivel",
              erro: err?.message || String(err)
            };
          }
        })
      ]);

      for (const f of primary.files) {
        const docNum = extractDocNumber(f.name);
        if (docNum !== null) {
          primaryFilesByDoc.set(docNum, f);
        }
      }
      osfPrimaryOk = primaryFilesByDoc.size > 0;
      projetosLigados = linkedResults;
      if (!osfPrimaryOk) {
        osfErrorMsg = "API do OSF respondeu sem listar os 12 documentos.";
      }
    } catch (err: any) {
      osfPrimaryOk = false;
      osfErrorMsg = err?.message || String(err);
      projetosLigados = OSF_LINKED_NODES.map((nodeId) => ({
        nodeId,
        titulo: null,
        dataModificacao: null,
        arquivos: [],
        status: "indisponivel",
        erro: "Não consultado devido à falha da fonte primária OSF."
      }));
    }
  } else {
    osfPrimaryOk = false;
    osfErrorMsg = sim === "ambos"
      ? "Simulação de falha ativada para OSF e Drive (preview)."
      : "Simulação de falha do OSF ativada (preview).";
    projetosLigados = OSF_LINKED_NODES.map((nodeId) => ({
      nodeId,
      titulo: null,
      dataModificacao: null,
      arquivos: [],
      status: "indisponivel",
      erro: osfErrorMsg || undefined
    }));
  }

  let driveMap = new Map<number, { driveId: string; name: string }>();
  let driveOk = false;
  let driveErrorMsg: string | null = null;

  const needDrive = !osfPrimaryOk || primaryFilesByDoc.size < DOCUMENTOS_CANONICOS.length;
  if (needDrive) {
    if (sim === "ambos") {
      driveOk = false;
      driveErrorMsg = "Simulação de falha do Google Drive ativada (preview).";
    } else {
      try {
        driveMap = await fetchDriveFolderListing();
        driveOk = driveMap.size > 0;
      } catch (err: any) {
        driveOk = false;
        driveErrorMsg = err?.message || String(err);
      }
    }
  }

  const documentos: DocumentoStatusItem[] = DOCUMENTOS_CANONICOS.map((ref) => {
    const osfItem = primaryFilesByDoc.get(ref.id);
    const verified = verifiedHashes.get(ref.id);
    const driveFallback = driveMap.get(ref.id);
    const effectiveDriveId = driveFallback?.driveId || ref.driveId;
    const driveDownloadUrl = buildDriveDownloadUrl(effectiveDriveId);

    if (osfItem) {
      return {
        id: ref.id,
        nome: osfItem.name,
        fonteAtual: "osf_dinamico",
        condicaoAcesso: verified ? "consulta_feita" : "acesso_disponivel",
        ultimaConsulta: nowIso,
        dataModificacao: osfItem.dateModified,
        tamanhoBytes: osfItem.size ?? verified?.tamanhoBytes ?? null,
        hashSha256: osfItem.sha256 ?? verified?.hashSha256 ?? null,
        link: osfItem.htmlUrl || `${OSF_PROJETO_URL}/`,
        downloadUrl: osfItem.downloadUrl,
        osfGuid: osfItem.guid,
        osfFileId: osfItem.fileId,
        driveId: effectiveDriveId,
        driveDownloadUrl,
        declaracao: verified
          ? "Acesso disponível via OSF dinâmico; arquivo já verificado nesta sessão (hash SHA-256 confirmado)."
          : "Acesso disponível via OSF dinâmico (metadados e link ativos; download sob demanda)."
      };
    }

    if (driveOk && (driveFallback || ref.driveId)) {
      return {
        id: ref.id,
        nome: driveFallback?.name || ref.nomeConhecido,
        fonteAtual: "drive_reserva",
        condicaoAcesso: verified ? "consulta_feita" : "acesso_disponivel",
        ultimaConsulta: nowIso,
        dataModificacao: null,
        tamanhoBytes: verified?.tamanhoBytes ?? null,
        hashSha256: verified?.hashSha256 ?? null,
        link: `https://drive.google.com/file/d/${encodeURIComponent(effectiveDriveId)}/view`,
        downloadUrl: driveDownloadUrl,
        osfGuid: null,
        osfFileId: null,
        driveId: effectiveDriveId,
        driveDownloadUrl,
        declaracao: `OSF indisponível (${osfErrorMsg || "erro/timeout"}); usando reserva no Google Drive (${DRIVE_DOCS_SUBFOLDER_ID}).`
      };
    }

    return {
      id: ref.id,
      nome: ref.nomeConhecido,
      fonteAtual: "indisponivel",
      condicaoAcesso: "instrucao_conhecida",
      ultimaConsulta: nowIso,
      dataModificacao: null,
      tamanhoBytes: null,
      hashSha256: null,
      link: null,
      downloadUrl: null,
      osfGuid: null,
      osfFileId: null,
      driveId: effectiveDriveId,
      driveDownloadUrl,
      declaracao: `Não foi possível alcançar o conteúdo nem no OSF dinâmico (${osfErrorMsg || "erro"}) nem na reserva no Google Drive (${driveErrorMsg || "erro"}).`
    };
  });

  const disponiveis = documentos.filter((d) => d.fonteAtual !== "indisponivel").length;
  const usingDriveCount = documentos.filter((d) => d.fonteAtual === "drive_reserva").length;

  let fonteGeral: FonteDocumento = "indisponivel";
  let status: DocumentosStatusResponse["status"] = "indisponivel";
  let declaracaoGeral = "";

  if (disponiveis === 0) {
    fonteGeral = "indisponivel";
    status = "indisponivel";
    declaracaoGeral = `Não foi possível alcançar o conteúdo dos 12 documentos: OSF indisponível (${osfErrorMsg || "erro"}) e Drive reserva indisponível (${driveErrorMsg || "erro"}).`;
  } else if (usingDriveCount > 0) {
    fonteGeral = "drive_reserva";
    status = "degradado";
    declaracaoGeral = `OSF indisponível (${osfErrorMsg || "erro/timeout"}); ${usingDriveCount} documento(s) servidos automaticamente pela reserva no Google Drive.`;
  } else {
    fonteGeral = "osf_dinamico";
    status = "ok";
    declaracaoGeral = `Todos os ${disponiveis} documentos listados pela fonte viva dinâmica do OSF (${OSF_PRIMARY_NODE}) com cache de 24h.`;
  }

  const response: DocumentosStatusResponse = {
    status,
    fonteGeral,
    nodePrincipal: OSF_PRIMARY_NODE,
    cacheTtlHoras: 24,
    cacheCriadoEm: nowIso,
    cacheExpiraEm: new Date(now + CACHE_TTL_MS).toISOString(),
    cacheUtilizado: false,
    simulacaoAtiva: sim,
    declaracaoGeral,
    driveReserva: {
      pastaEntradaId: DRIVE_ROOT_FOLDER_ID,
      subpastaDocumentosId: DRIVE_DOCS_SUBFOLDER_ID,
      urlSubpasta: `https://drive.google.com/drive/folders/${DRIVE_DOCS_SUBFOLDER_ID}`
    },
    totalDocumentos: documentos.length,
    documentosDisponiveis: disponiveis,
    documentos,
    projetosLigados
  };

  if (sim === "nenhuma") {
    statusCache = { createdAt: now, response };
  }

  return response;
}

async function downloadPdfBuffer(url: string): Promise<Buffer> {
  const res = await fetchWithTimeout(url, DOWNLOAD_TIMEOUT_MS, {
    redirect: "follow",
    headers: { Accept: "application/pdf,application/octet-stream,*/*" }
  });
  if (!res.ok) {
    throw new Error(`Download retornou HTTP ${res.status}`);
  }
  const arrayBuf = await res.arrayBuffer();
  const buf = Buffer.from(arrayBuf);
  if (buf.length > MAX_PDF_BYTES) {
    throw new Error("Arquivo excede o limite de segurança para extração sob demanda.");
  }
  if (!isPdfBuffer(buf)) {
    throw new Error("Resposta baixada não é um PDF válido.");
  }
  return buf;
}

async function extractPageTextWithGs(pdfBuf: Buffer, page: number): Promise<string> {
  const tempPath = path.join(os.tmpdir(), `nova-doc-${crypto.randomUUID()}.pdf`);
  await fs.writeFile(tempPath, pdfBuf);
  try {
    const safePage = String(page);
    const { stdout } = await execFileAsync(
      "gs",
      [
        "-q",
        "-dNOPAUSE",
        "-dBATCH",
        `-dFirstPage=${safePage}`,
        `-dLastPage=${safePage}`,
        "-sDEVICE=txtwrite",
        "-sOutputFile=-",
        tempPath
      ],
      {
        timeout: 15_000,
        maxBuffer: 4 * 1024 * 1024
      }
    );
    return stdout.trim();
  } finally {
    await fs.unlink(tempPath).catch(() => {});
  }
}

export async function fetchDocumentoTrecho(params: {
  documentoId: number;
  pagina?: number;
  query?: string;
  simularFalha?: string;
}): Promise<TrechoDocumentoResponse> {
  const sim = resolveSimulationMode(params.simularFalha);
  const nowIso = new Date().toISOString();
  const docRef = DOCUMENTOS_CANONICOS.find((d) => d.id === params.documentoId);

  if (!docRef) {
    return {
      status: "indisponivel",
      documentoId: params.documentoId,
      documentoNome: "Documento desconhecido",
      pagina: null,
      fonte: "indisponivel",
      condicaoAcesso: "instrucao_conhecida",
      consultaEm: nowIso,
      tamanhoBytes: null,
      hashSha256: null,
      link: null,
      downloadUrl: null,
      declaracao: "ID de documento inválido. Informe um valor entre 1 e 12.",
      trecho: null,
      simulacaoAtiva: sim,
      erro: "Documento fora da faixa 1–12."
    };
  }

  const pagina =
    Number.isInteger(params.pagina) && (params.pagina as number) >= 1 && (params.pagina as number) <= 500
      ? (params.pagina as number)
      : 1;

  const statusSnapshot = await getDocumentosStatus({ simularFalha: sim });
  const docStatus = statusSnapshot.documentos.find((d) => d.id === docRef.id);

  let pdfBuf: Buffer | null = null;
  let fonteUsada: FonteDocumento = "indisponivel";
  let osfErr = "";
  let driveErr = "";
  let linkUsado: string | null = null;
  let downloadUsado: string | null = null;

  // 1) Tenta OSF dinâmico primeiro (quando não simulando falha)
  if (sim === "nenhuma" && docStatus?.fonteAtual === "osf_dinamico" && docStatus.downloadUrl) {
    try {
      pdfBuf = await downloadPdfBuffer(docStatus.downloadUrl);
      fonteUsada = "osf_dinamico";
      linkUsado = docStatus.link;
      downloadUsado = docStatus.downloadUrl;
    } catch (err: any) {
      osfErr = err?.message || String(err);
    }
  } else if (sim !== "nenhuma") {
    osfErr = "Simulação de falha do OSF ativada (preview).";
  } else {
    osfErr = "OSF indisponível para este documento.";
  }

  // 2) Reserva automática no Google Drive se OSF falhou
  if (!pdfBuf) {
    if (sim === "ambos") {
      driveErr = "Simulação de falha do Google Drive ativada (preview).";
    } else {
      const driveUrl = buildDriveDownloadUrl(docStatus?.driveId || docRef.driveId);
      try {
        pdfBuf = await downloadPdfBuffer(driveUrl);
        fonteUsada = "drive_reserva";
        linkUsado = `https://drive.google.com/file/d/${encodeURIComponent(docStatus?.driveId || docRef.driveId)}/view`;
        downloadUsado = driveUrl;
      } catch (err: any) {
        driveErr = err?.message || String(err);
      }
    }
  }

  // 3) Se ambos falharam: declara honestamente que não alcançou o conteúdo
  if (!pdfBuf) {
    return {
      status: "indisponivel",
      documentoId: docRef.id,
      documentoNome: docStatus?.nome || docRef.nomeConhecido,
      pagina: null,
      fonte: "indisponivel",
      condicaoAcesso: "instrucao_conhecida",
      consultaEm: nowIso,
      tamanhoBytes: null,
      hashSha256: null,
      link: null,
      downloadUrl: null,
      declaracao: `Não foi possível alcançar o conteúdo do Documento ${docRef.id} nem no OSF dinâmico (${osfErr || "erro"}) nem na reserva no Google Drive (${driveErr || "erro"}). Nenhum conteúdo foi inferido ou inventado.`,
      trecho: null,
      simulacaoAtiva: sim,
      erro: `OSF: ${osfErr} | Drive: ${driveErr}`
    };
  }

  const hashSha256 = crypto.createHash("sha256").update(pdfBuf).digest("hex");
  const tamanhoBytes = pdfBuf.length;
  verifiedHashes.set(docRef.id, { hashSha256, tamanhoBytes });

  try {
    const rawPageText = await extractPageTextWithGs(pdfBuf, pagina);
    if (!rawPageText) {
      return {
        status: "ok",
        documentoId: docRef.id,
        documentoNome: docStatus?.nome || docRef.nomeConhecido,
        pagina,
        fonte: fonteUsada,
        condicaoAcesso: "consulta_feita",
        consultaEm: nowIso,
        tamanhoBytes,
        hashSha256,
        link: linkUsado,
        downloadUrl: downloadUsado,
        declaracao: `Consulta feita (${fonteUsada === "drive_reserva" ? "Google Drive reserva — OSF indisponível" : "OSF dinâmico"}); arquivo validado (SHA-256), porém a página ${pagina} não possui texto extraível.`,
        trecho: null,
        simulacaoAtiva: sim
      };
    }

    let excerpt = rawPageText;
    const q = (params.query || "").trim();
    if (q) {
      const idx = rawPageText.toLowerCase().indexOf(q.toLowerCase());
      if (idx >= 0) {
        const start = Math.max(0, idx - 350);
        const end = Math.min(rawPageText.length, idx + q.length + 750);
        excerpt = rawPageText.slice(start, end);
      } else {
        excerpt = rawPageText.slice(0, 1800);
      }
    } else if (excerpt.length > 2200) {
      excerpt = excerpt.slice(0, 2200);
    }

    const origemLabel =
      fonteUsada === "drive_reserva"
        ? `reserva no Google Drive (OSF indisponível: ${osfErr})`
        : `OSF dinâmico (${OSF_PRIMARY_NODE})`;

    return {
      status: "ok",
      documentoId: docRef.id,
      documentoNome: docStatus?.nome || docRef.nomeConhecido,
      pagina,
      fonte: fonteUsada,
      condicaoAcesso: "trecho_fundamentado",
      consultaEm: nowIso,
      tamanhoBytes,
      hashSha256,
      link: linkUsado,
      downloadUrl: downloadUsado,
      declaracao: `Trecho fundamentado extraído da página ${pagina} do Documento ${docRef.id} via ${origemLabel}.`,
      trecho: excerpt,
      simulacaoAtiva: sim
    };
  } catch (err: any) {
    return {
      status: "ok",
      documentoId: docRef.id,
      documentoNome: docStatus?.nome || docRef.nomeConhecido,
      pagina,
      fonte: fonteUsada,
      condicaoAcesso: "consulta_feita",
      consultaEm: nowIso,
      tamanhoBytes,
      hashSha256,
      link: linkUsado,
      downloadUrl: downloadUsado,
      declaracao: `Consulta feita (${fonteUsada === "drive_reserva" ? "Google Drive reserva" : "OSF dinâmico"}); arquivo baixado e verificado (SHA-256), porém a extração textual da página ${pagina} não está disponível neste ambiente.`,
      trecho: null,
      simulacaoAtiva: sim,
      erro: err?.message || String(err)
    };
  }
}
