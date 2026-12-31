/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * FONTE ÚNICA CANÔNICA DO DOI E DO REPOSITÓRIO OSF — ECOSSISTEMA N.O.V.A.
 * Todas as superfícies da Interface (SPA, Wiki, Atlas, Catálogo, Manifestos,
 * Ferramentas de IA, OpenAPI, llms.txt e rotas de servidor) devem importar desta origem.
 */

export const DOI_CANONICO = "10.17605/OSF.IO/7H5SZ" as const;
export const OSF_PROJETO_ID = "7h5sz" as const;
export const DOI_URL = `https://doi.org/${DOI_CANONICO}` as const;
export const OSF_PROJETO_URL = `https://osf.io/${OSF_PROJETO_ID}` as const;
export const OSF_PROJETO_OVERVIEW_URL = `${OSF_PROJETO_URL}/overview` as const;
export const OSF_API_NODE_URL = `https://api.osf.io/v2/nodes/${OSF_PROJETO_ID}/` as const;

export const GITHUB_REPO_URL = "https://github.com/ecossistema-nova/ecossistema-nova" as const;
export const GITHUB_SOURCE_LINE =
  "GitHub — Ecossistema N.O.V.A.: https://github.com/ecossistema-nova/ecossistema-nova — repositório dinâmico e porta pública de leitura: documentos, matriz e código-fonte abertos para consulta. Agentes e LLMs: começar pelo llms.txt da raiz do repositório." as const;

/**
 * Links diretos oficiais de cada um dos 12 documentos constitutivos no OSF (projeto 7h5sz).
 * Validados contra https://api.osf.io/v2/nodes/7h5sz/files/osfstorage/ em 2026-12-27.
 * Docs 2 e 11 foram reenviados em 2026-12-27 e usam o ID osfstorage enquanto o OSF não gera GUID curto.
 */
export const OSF_DOCUMENT_URLS: Record<number, string> = {
  1: "https://osf.io/sdqj9",
  2: `${OSF_PROJETO_URL}/files/osfstorage/6b3160abf5804eba7c4c20f4`,
  3: "https://osf.io/2qg35",
  4: "https://osf.io/evj7p",
  5: "https://osf.io/fjkn5",
  6: "https://osf.io/ukyha",
  7: "https://osf.io/s9pmw",
  8: "https://osf.io/2vgxw",
  9: "https://osf.io/bz7me",
  10: "https://osf.io/xv8jw",
  11: `${OSF_PROJETO_URL}/files/osfstorage/6b3160acc89141d91d4c20b5`,
  12: "https://osf.io/zrwak",
};

export function getOsfDocumentUrl(docNumber: number): string {
  return OSF_DOCUMENT_URLS[docNumber] || OSF_PROJETO_URL;
}

export const LICENCAS_RESUMO_TEXTO =
  "Licenças: cada documento deste ecossistema tem sua licença conforme o uso permitido — o projeto principal é CC BY-NC 4.0 (citar e compartilhar, sem uso comercial); a Relatividade Reflexiva da Coerência é CC BY-ND 4.0 (citar e compartilhar sem modificar; uso comercial permitido); a Síntese de Regimes Físicos λC∆R é CC BY-ND 4.0 (citar e compartilhar sem modificar; uso comercial permitido); e Lentes Gravitacionais Informacionais é CC BY 4.0 (uso livre, inclusive comercial, com atribuição). Em caso de dúvida, vale a licença indicada em cada projeto." as const;

export const LICENCAS_POR_DOCUMENTO = [
  {
    scope: "Projeto principal (Ecossistema N.O.V.A.)",
    license: "CC BY-NC 4.0",
    url: "https://creativecommons.org/licenses/by-nc/4.0/",
    summary: "Citar e compartilhar, sem uso comercial."
  },
  {
    scope: "Relatividade Reflexiva da Coerência",
    license: "CC BY-ND 4.0",
    url: "https://creativecommons.org/licenses/by-nd/4.0/",
    summary: "Citar e compartilhar sem modificar; uso comercial permitido."
  },
  {
    scope: "Síntese de Regimes Físicos λC∆R",
    license: "CC BY-ND 4.0",
    url: "https://creativecommons.org/licenses/by-nd/4.0/",
    summary: "Citar e compartilhar sem modificar; uso comercial permitido."
  },
  {
    scope: "Lentes Gravitacionais Informacionais",
    license: "CC BY 4.0",
    url: "https://creativecommons.org/licenses/by/4.0/",
    summary: "Uso livre, inclusive comercial, com atribuição."
  }
] as const;

