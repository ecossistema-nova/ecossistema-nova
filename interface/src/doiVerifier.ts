/**
 * Instância simples de verificação de atualização do DOI do Ecossistema N.O.V.A.
 */
import {
  DOI_CANONICO,
  DOI_URL,
  OSF_API_NODE_URL,
  OSF_PROJETO_ID,
  OSF_PROJETO_URL
} from "./config/doiConfig.ts";

export interface DoiCheckResult {
  doi: string;
  osfId: string;
  doiUrl: string;
  osfUrl: string;
  title: string;
  dateCreated: string;
  dateModified: string;
  lastChecked: string;
  isUpdated: boolean;
  status: "ok" | "error";
  message: string;
}

export class DoiVerifierInstance {
  readonly doi: string = DOI_CANONICO;
  readonly osfId: string = OSF_PROJETO_ID;
  private knownDateModified: string = "2026-12-27T19:02:04.404464";
  private lastResult: DoiCheckResult | null = null;

  /**
   * Consulta a API pública do OSF para o node canônico e verifica se houve alteração na data de modificação.
   */
  async check(sinceDate?: string): Promise<DoiCheckResult> {
    try {
      const response = await fetch(OSF_API_NODE_URL, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(6000)
      });

      if (!response.ok) {
        throw new Error(`OSF API HTTP ${response.status}`);
      }

      const json = await response.json();
      const attributes = json?.data?.attributes || {};
      const dateModified = attributes.date_modified || "";
      const dateCreated = attributes.date_created || "";
      const title = attributes.title || "Ecossistema N.O.V.A.";

      const referenceDate = sinceDate || this.knownDateModified;
      const isUpdated = Boolean(dateModified && dateModified > referenceDate);

      const result: DoiCheckResult = {
        doi: this.doi,
        osfId: this.osfId,
        doiUrl: DOI_URL,
        osfUrl: `${OSF_PROJETO_URL}/`,
        title,
        dateCreated,
        dateModified,
        lastChecked: new Date().toISOString(),
        isUpdated,
        status: "ok",
        message: isUpdated
          ? `O DOI do Ecossistema foi atualizado no OSF em ${dateModified} (mais recente que a referência ${referenceDate}).`
          : `O DOI do Ecossistema está sincronizado com a versão oficial (${dateModified}).`
      };

      this.lastResult = result;
      return result;
    } catch (err: any) {
      const errorResult: DoiCheckResult = {
        doi: this.doi,
        osfId: this.osfId,
        doiUrl: DOI_URL,
        osfUrl: `${OSF_PROJETO_URL}/`,
        title: "Ecossistema N.O.V.A.",
        dateCreated: "",
        dateModified: this.knownDateModified,
        lastChecked: new Date().toISOString(),
        isUpdated: false,
        status: "error",
        message: `Não foi possível verificar atualização no momento: ${err?.message || String(err)}`
      };
      this.lastResult = errorResult;
      return errorResult;
    }
  }

  getLastResult(): DoiCheckResult | null {
    return this.lastResult;
  }
}

// Instância única para uso direto pela API
export const doiVerifier = new DoiVerifierInstance();
