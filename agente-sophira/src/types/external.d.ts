declare module 'mammoth' {
  export function extractRawText(input: { buffer: Buffer }): Promise<{
    value: string;
    messages: Array<{ type: string; message: string }>;
  }>;
}

declare module 'pdfjs-dist/legacy/build/pdf.mjs' {
  export function getDocument(src: Record<string, unknown>): {
    promise: Promise<{
      numPages: number;
      getPage(pageNumber: number): Promise<{
        getTextContent(): Promise<{
          items: Array<{ str?: string; hasEOL?: boolean }>;
        }>;
      }>;
      destroy(): Promise<void>;
    }>;
  };
}
