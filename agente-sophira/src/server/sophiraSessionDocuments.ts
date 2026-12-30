import crypto from 'crypto';
import mammoth from 'mammoth';
import type { SophiraEphemeralDocSummary } from '../types';

export interface EphemeralDocChunk {
  chunkIndex: number;
  pageHint?: string;
  text: string;
  normalizedTokens: string[];
}

export interface EphemeralDocumentRecord {
  docId: string;
  fileName: string;
  extension: string;
  sizeBytes: number;
  charCount: number;
  pageCount?: number;
  extractStatus: 'ok' | 'partial_or_empty';
  warning: string | null;
  uploadedAt: string;
  chunks: EphemeralDocChunk[];
}

interface SessionDocumentBucket {
  sessionId: string;
  lastTouchedAt: number;
  docs: EphemeralDocumentRecord[];
}

const MAX_DOCS_PER_SESSION = 8;
const MAX_RAW_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_EXTRACTED_CHARS = 200_000;
const MAX_PDF_PAGES = 45;
const PARSE_TIMEOUT_MS = 12_000;
const SESSION_TTL_MS = 4 * 60 * 60 * 1000; // 4h RAM volatility TTL
const MAX_SESSIONS_IN_RAM = 200;

const PT_STOPWORDS = new Set([
  'de', 'a', 'o', 'que', 'e', 'do', 'da', 'em', 'um', 'para', 'com', 'nao', 'uma',
  'os', 'as', 'dos', 'das', 'se', 'na', 'no', 'por', 'mais', 'como', 'mas', 'foi',
  'ao', 'ele', 'ela', 'entre', 'depois', 'sem', 'mesmo', 'aos', 'ter', 'seus', 'sua',
  'pelos', 'pelo', 'pela', 'qual', 'quais', 'sobre', 'isso', 'este', 'esta', 'essa',
  'esse', 'aqui', 'voce', 'documento', 'arquivo', 'texto', 'trecho', 'pdf', 'docx',
]);

function normalizeSessionId(raw?: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().replace(/[^A-Za-z0-9_-]/g, '');
  if (cleaned.length < 8 || cleaned.length > 80) return null;
  return cleaned;
}

function tokenizeNormalized(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2 && !PT_STOPWORDS.has(t));
}

function sanitizeExtractedText(raw: string): string {
  return raw
    .replace(/\u0000/g, '')
    .replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();
}

function buildTextChunks(
  text: string,
  pageSlices?: Array<{ page: number; text: string }>
): EphemeralDocChunk[] {
  const targetSize = 950;
  const overlap = 150;
  const chunks: EphemeralDocChunk[] = [];

  if (pageSlices && pageSlices.length > 0) {
    let chunkIndex = 0;
    for (const p of pageSlices) {
      const cleanPage = sanitizeExtractedText(p.text);
      if (!cleanPage) continue;
      if (cleanPage.length <= targetSize) {
        chunks.push({
          chunkIndex: chunkIndex++,
          pageHint: `p. ${p.page}`,
          text: cleanPage,
          normalizedTokens: tokenizeNormalized(cleanPage),
        });
        continue;
      }
      let start = 0;
      while (start < cleanPage.length) {
        const end = Math.min(cleanPage.length, start + targetSize);
        const slice = cleanPage.slice(start, end).trim();
        if (slice) {
          chunks.push({
            chunkIndex: chunkIndex++,
            pageHint: `p. ${p.page}`,
            text: slice,
            normalizedTokens: tokenizeNormalized(slice),
          });
        }
        if (end >= cleanPage.length) break;
        start = Math.max(start + 1, end - overlap);
      }
    }
    return chunks;
  }

  const clean = sanitizeExtractedText(text);
  if (!clean) return [];

  let start = 0;
  let chunkIndex = 0;
  while (start < clean.length) {
    let end = Math.min(clean.length, start + targetSize);
    if (end < clean.length) {
      const nextBreak = clean.lastIndexOf('\n', end);
      if (nextBreak > start + 350) {
        end = nextBreak;
      }
    }
    const slice = clean.slice(start, end).trim();
    if (slice) {
      chunks.push({
        chunkIndex: chunkIndex++,
        text: slice,
        normalizedTokens: tokenizeNormalized(slice),
      });
    }
    if (end >= clean.length) break;
    start = Math.max(start + 1, end - overlap);
  }
  return chunks;
}

async function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} excedeu o limite de ${ms}ms.`)), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function extractDocumentContent(params: {
  fileName: string;
  buffer: Buffer;
  mimeType?: string;
}): Promise<{
  extension: string;
  text: string;
  pageCount?: number;
  pageSlices?: Array<{ page: number; text: string }>;
  extractStatus: 'ok' | 'partial_or_empty';
  warning: string | null;
}> {
  const { fileName, buffer } = params;
  const extMatch = fileName.trim().toLowerCase().match(/\.([a-z0-9]+)$/);
  const ext = extMatch ? `.${extMatch[1]}` : '';

  if (!['.txt', '.md', '.markdown', '.pdf', '.docx'].includes(ext)) {
    throw new Error(
      `Formato não suportado ('${ext || 'sem extensão'}'). Envie apenas .txt, .md, .pdf ou .docx.`
    );
  }

  if (buffer.byteLength === 0) {
    throw new Error('O arquivo enviado está vazio.');
  }
  if (buffer.byteLength > MAX_RAW_BYTES) {
    throw new Error('O arquivo excede o limite de 5 MB por documento efêmero.');
  }

  if (ext === '.txt' || ext === '.md' || ext === '.markdown') {
    const raw = buffer.toString('utf-8');
    const text = sanitizeExtractedText(raw).slice(0, MAX_EXTRACTED_CHARS);
    const truncated = raw.length > MAX_EXTRACTED_CHARS;
    if (!text) {
      return {
        extension: ext,
        text: '',
        extractStatus: 'partial_or_empty',
        warning: 'Arquivo de texto sem conteúdo legível após sanitização.',
      };
    }
    return {
      extension: ext,
      text,
      extractStatus: 'ok',
      warning: truncated ? `Texto truncado em ${MAX_EXTRACTED_CHARS.toLocaleString('pt-BR')} caracteres.` : null,
    };
  }

  if (ext === '.docx') {
    const result = await withTimeout(
      mammoth.extractRawText({ buffer }),
      PARSE_TIMEOUT_MS,
      'Extração DOCX'
    );
    const text = sanitizeExtractedText(result.value || '').slice(0, MAX_EXTRACTED_CHARS);
    if (!text) {
      return {
        extension: ext,
        text: '',
        extractStatus: 'partial_or_empty',
        warning: 'O documento .docx não possui texto extraível (pode conter apenas imagens).',
      };
    }
    return {
      extension: ext,
      text,
      extractStatus: 'ok',
      warning:
        (result.value || '').length > MAX_EXTRACTED_CHARS
          ? `Documento .docx truncado em ${MAX_EXTRACTED_CHARS.toLocaleString('pt-BR')} caracteres.`
          : null,
    };
  }

  // .pdf via pdfjs-dist legacy Node build (sem DOM e sem worker)
  if (buffer.subarray(0, 4).toString('ascii') !== '%PDF') {
    throw new Error('Arquivo .pdf inválido (assinatura %PDF ausente).');
  }

  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const loadingTask = pdfjs.getDocument({
    data: new Uint8Array(buffer),
    useSystemFonts: false,
    disableFontFace: true,
    isEvalSupported: false,
    verbosity: 0,
  });

  const pdfDoc = await withTimeout(loadingTask.promise, PARSE_TIMEOUT_MS, 'Abertura do PDF');
  try {
    const totalPages = pdfDoc.numPages || 0;
    const pagesToRead = Math.min(totalPages, MAX_PDF_PAGES);
    const pageSlices: Array<{ page: number; text: string }> = [];
    let totalChars = 0;

    for (let pageNum = 1; pageNum <= pagesToRead; pageNum++) {
      const page = await pdfDoc.getPage(pageNum);
      const content = await page.getTextContent();
      const pageText = (content.items || [])
        .map((item: any) => (item?.str || '') + (item?.hasEOL ? '\n' : ' '))
        .join('')
        .replace(/[ ]{2,}/g, ' ')
        .trim();

      if (pageText) {
        const remaining = MAX_EXTRACTED_CHARS - totalChars;
        if (remaining <= 0) break;
        const clipped = pageText.slice(0, remaining);
        pageSlices.push({ page: pageNum, text: clipped });
        totalChars += clipped.length;
      }
    }

    const joined = pageSlices.map((p) => p.text).join('\n\n');
    if (!joined.trim()) {
      return {
        extension: '.pdf',
        text: '',
        pageCount: totalPages,
        pageSlices: [],
        extractStatus: 'partial_or_empty',
        warning:
          'PDF sem camada de texto extraível (possível PDF digitalizado/imagem). Essa ausência será tratada explicitamente como Lacuna.',
      };
    }

    const warnings: string[] = [];
    if (totalPages > MAX_PDF_PAGES) {
      warnings.push(`Lidas apenas as primeiras ${MAX_PDF_PAGES} de ${totalPages} páginas.`);
    }
    if (totalChars >= MAX_EXTRACTED_CHARS) {
      warnings.push(`Extração limitada a ${MAX_EXTRACTED_CHARS.toLocaleString('pt-BR')} caracteres.`);
    }

    return {
      extension: '.pdf',
      text: joined,
      pageCount: totalPages,
      pageSlices,
      extractStatus: 'ok',
      warning: warnings.length > 0 ? warnings.join(' ') : null,
    };
  } finally {
    try {
      await pdfDoc.destroy?.();
    } catch {
      // Ignore cleanup errors on malformed PDFs
    }
  }
}

/**
 * Armazenamento estritamente efêmero em RAM (Map em processo, sem banco, sem disco).
 */
export class EphemeralSessionDocumentStore {
  private buckets = new Map<string, SessionDocumentBucket>();

  private pruneExpired(): void {
    const now = Date.now();
    for (const [sid, bucket] of this.buckets.entries()) {
      if (now - bucket.lastTouchedAt > SESSION_TTL_MS) {
        this.buckets.delete(sid);
      }
    }
    if (this.buckets.size > MAX_SESSIONS_IN_RAM) {
      const oldest = Array.from(this.buckets.values()).sort(
        (a, b) => a.lastTouchedAt - b.lastTouchedAt
      );
      while (this.buckets.size > MAX_SESSIONS_IN_RAM && oldest.length > 0) {
        const item = oldest.shift();
        if (item) this.buckets.delete(item.sessionId);
      }
    }
  }

  public async addDocument(params: {
    sessionId: string;
    fileName: string;
    buffer: Buffer;
    mimeType?: string;
  }): Promise<SophiraEphemeralDocSummary> {
    this.pruneExpired();
    const sid = normalizeSessionId(params.sessionId);
    if (!sid) {
      throw new Error('Identificador de sessão efêmera inválido.');
    }

    let bucket = this.buckets.get(sid);
    if (!bucket) {
      bucket = { sessionId: sid, lastTouchedAt: Date.now(), docs: [] };
      this.buckets.set(sid, bucket);
    }

    if (bucket.docs.length >= MAX_DOCS_PER_SESSION) {
      throw new Error(`Limite de ${MAX_DOCS_PER_SESSION} documentos efêmeros por sessão atingido.`);
    }

    const extracted = await extractDocumentContent({
      fileName: params.fileName,
      buffer: params.buffer,
      mimeType: params.mimeType,
    });

    const chunks = extracted.text
      ? buildTextChunks(extracted.text, extracted.pageSlices)
      : [];

    const doc: EphemeralDocumentRecord = {
      docId: `doc_${crypto.randomBytes(6).toString('hex')}`,
      fileName: pathSafeName(params.fileName),
      extension: extracted.extension,
      sizeBytes: params.buffer.byteLength,
      charCount: extracted.text.length,
      pageCount: extracted.pageCount,
      extractStatus: extracted.extractStatus,
      warning: extracted.warning,
      uploadedAt: new Date().toISOString(),
      chunks,
    };

    bucket.docs.push(doc);
    bucket.lastTouchedAt = Date.now();
    return toDocSummary(doc);
  }

  public listDocuments(sessionId: string): SophiraEphemeralDocSummary[] {
    this.pruneExpired();
    const sid = normalizeSessionId(sessionId);
    if (!sid) return [];
    const bucket = this.buckets.get(sid);
    if (!bucket) return [];
    bucket.lastTouchedAt = Date.now();
    return bucket.docs.map(toDocSummary);
  }

  public removeDocument(sessionId: string, docId: string): boolean {
    const sid = normalizeSessionId(sessionId);
    if (!sid) return false;
    const bucket = this.buckets.get(sid);
    if (!bucket) return false;
    const before = bucket.docs.length;
    bucket.docs = bucket.docs.filter((d) => d.docId !== docId);
    bucket.lastTouchedAt = Date.now();
    return bucket.docs.length < before;
  }

  public clearSession(sessionId: string): boolean {
    const sid = normalizeSessionId(sessionId);
    if (!sid) return false;
    return this.buckets.delete(sid);
  }

  /**
   * Recupera seletivamente apenas os excertos mais relevantes para a pergunta/contexto,
   * respeitando o teto de caracteres sem despejar o documento inteiro no modelo.
   */
  public retrieveRelevantExcerpts(params: {
    sessionId: string;
    query: string;
    maxChunks?: number;
    maxTotalChars?: number;
  }): {
    hasDocuments: boolean;
    docSummaries: SophiraEphemeralDocSummary[];
    excerpts: Array<{
      docId: string;
      fileName: string;
      chunkIndex: number;
      pageHint?: string;
      excerpt: string;
      score: number;
    }>;
  } {
    this.pruneExpired();
    const sid = normalizeSessionId(params.sessionId);
    if (!sid) {
      return { hasDocuments: false, docSummaries: [], excerpts: [] };
    }
    const bucket = this.buckets.get(sid);
    if (!bucket || bucket.docs.length === 0) {
      return { hasDocuments: false, docSummaries: [], excerpts: [] };
    }

    bucket.lastTouchedAt = Date.now();
    const docSummaries = bucket.docs.map(toDocSummary);
    const maxChunks = Math.max(1, Math.min(6, params.maxChunks ?? 4));
    const maxTotalChars = Math.max(800, Math.min(4500, params.maxTotalChars ?? 3400));

    const queryTokens = tokenizeNormalized(params.query || '');
    const isOverviewQuery =
      /\b(resumo|resuma|visao geral|sobre o que|estrutura|indice|o que diz|principais pontos|analise o documento|leia o arquivo)\b/.test(
        (params.query || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      );

    const scored: Array<{
      docId: string;
      fileName: string;
      chunkIndex: number;
      pageHint?: string;
      excerpt: string;
      score: number;
    }> = [];

    for (const doc of bucket.docs) {
      if (doc.chunks.length === 0) continue;
      for (const chunk of doc.chunks) {
        let score = 0;
        if (queryTokens.length > 0 && chunk.normalizedTokens.length > 0) {
          const tokenFreq = new Map<string, number>();
          for (const t of chunk.normalizedTokens) {
            tokenFreq.set(t, (tokenFreq.get(t) || 0) + 1);
          }
          for (const qt of queryTokens) {
            const freq = tokenFreq.get(qt) || 0;
            if (freq > 0) {
              score += 1 + Math.min(3, Math.log1p(freq));
            }
          }
        }
        // Pequeno bônus estrutural para o início quando se pede visão geral
        if (isOverviewQuery && (chunk.chunkIndex === 0 || chunk.chunkIndex === Math.floor(doc.chunks.length / 2))) {
          score += 0.6;
        }
        if (score > 0 || (isOverviewQuery && chunk.chunkIndex === 0)) {
          scored.push({
            docId: doc.docId,
            fileName: doc.fileName,
            chunkIndex: chunk.chunkIndex,
            pageHint: chunk.pageHint,
            excerpt: chunk.text,
            score,
          });
        }
      }
    }

    // Se nenhum termo coincidiu mas há docs anexados e o usuário fez referência ao arquivo/anexo,
    // seleciona apenas o excerto introdutório de cada documento dentro do orçamento de caracteres.
    if (scored.length === 0) {
      const mentionsDoc = /\b(documento|arquivo|anexo|pdf|docx|txt|md|texto enviado|material)\b/i.test(
        params.query || ''
      );
      if (mentionsDoc) {
        for (const doc of bucket.docs) {
          if (doc.chunks[0]) {
            scored.push({
              docId: doc.docId,
              fileName: doc.fileName,
              chunkIndex: 0,
              pageHint: doc.chunks[0].pageHint,
              excerpt: doc.chunks[0].text,
              score: 0.25,
            });
          }
        }
      }
    }

    scored.sort((a, b) => b.score - a.score || a.chunkIndex - b.chunkIndex);

    const selected: typeof scored = [];
    let runningChars = 0;
    for (const candidate of scored) {
      if (selected.length >= maxChunks) break;
      const sliceBudget = maxTotalChars - runningChars;
      if (sliceBudget < 200) break;
      const clippedExcerpt =
        candidate.excerpt.length > sliceBudget
          ? candidate.excerpt.slice(0, sliceBudget - 3) + '...'
          : candidate.excerpt;
      selected.push({ ...candidate, excerpt: clippedExcerpt });
      runningChars += clippedExcerpt.length;
    }

    return {
      hasDocuments: true,
      docSummaries,
      excerpts: selected,
    };
  }
}

function pathSafeName(raw: string): string {
  const base = raw.split(/[/\\]/).pop() || 'documento';
  return base.replace(/[\r\n\0<>]/g, '').trim().slice(0, 140) || 'documento';
}

function toDocSummary(doc: EphemeralDocumentRecord): SophiraEphemeralDocSummary {
  return {
    docId: doc.docId,
    fileName: doc.fileName,
    extension: doc.extension,
    sizeBytes: doc.sizeBytes,
    charCount: doc.charCount,
    chunkCount: doc.chunks.length,
    pageCount: doc.pageCount,
    extractStatus: doc.extractStatus,
    warning: doc.warning,
    uploadedAt: doc.uploadedAt,
  };
}

export const sophiraSessionDocStore = new EphemeralSessionDocumentStore();
