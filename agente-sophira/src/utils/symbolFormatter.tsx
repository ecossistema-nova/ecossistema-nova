import React from 'react';
import { ExternalLink } from 'lucide-react';

/**
 * Normalizes LaTeX and raw text symbol representations into clean Unicode,
 * wrapping core N.O.V.A. symbols in backticks so ReactMarkdown renders them
 * as high-visibility badge elements.
 * Also ensures any bare '[Acessar documento]' text is linked directly to OSF DOI.
 */
export function cleanAndFormatSymbols(text: string): string {
  if (!text) return '';

  let cleaned = text
    // Replace LaTeX syntax with clean Unicode badges
    .replace(/\$\\lambda\s*(?:\\to|\\rightarrow)\s*0\$/gi, '`λ → 0`')
    .replace(/\$\\lambda\\approx 0\$/gi, '`λ ≈ 0`')
    .replace(/\$\\lambda > 0\$/gi, '`λ > 0`')
    .replace(/\$\\lambda\$/gi, '`λ`')
    .replace(/\\lambda/gi, 'λ')
    .replace(/\$\\Delta\$/gi, '`Δ`')
    .replace(/\\Delta/gi, 'Δ')
    .replace(/\$\\nabla\$/gi, '`∇`')
    .replace(/\\nabla/gi, '∇')
    .replace(/\\rightleftharpoons/gi, '⇄')
    .replace(/\\approx/gi, '≈')
    .replace(/\$E\^2\$/gi, '`E²`')
    .replace(/\$mc\^2\$/gi, '`mc²`')
    .replace(/\$m\^2c\^4\$/gi, '`m²c⁴`')
    .replace(/\$R\(t\)\^2\$/gi, '`R(t)²`')
    .replace(/\$R\(t\)\$/gi, '`R(t)`')
    .replace(/\$R\$/gi, '`R`')
    .replace(/\$C\$/gi, '`C`')
    .replace(/\$M\$/gi, '`M`')
    .replace(/\$P\$/gi, '`P`')
    .replace(/\$m\$/gi, '`m`')
    .replace(/\$R \\approx E\^2\$/gi, '`R ≈ E²`')
    .replace(/\$R \\to E\^2\$/gi, '`R → E²`')
    .replace(/\$\\lambda C \\Delta R \\to E\^2\$/gi, '`λ C Δ R → E²`')
    .replace(/\$\\lambda'\$/gi, '`λ′`')
    .replace(/\$m\^2c\^4\$/gi, '`m²c⁴`');

  // Normalize any bare '[Acessar documento]' or '[Acessar documento no OSF]' without link URL
  cleaned = cleaned.replace(/\[Acessar documento(?: no OSF)?\](?!\()/gi, '[Acessar documento](https://doi.org/10.17605/OSF.IO/7H5SZ)');

  return cleaned;
}

/**
 * Custom ReactMarkdown components to render inline code, links and strong elements
 * as high-contrast, glowing amber/emerald badges for mathematical and N.O.V.A. symbols.
 */
export const markdownSymbolComponents = {
  code({ node, inline, className, children, ...props }: any) {
    return (
      <code
        className="font-mono text-[0.9em] font-bold px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 tracking-tight inline-block shadow-sm my-0.5"
        {...props}
      >
        {children}
      </code>
    );
  },
  strong({ children }: any) {
    const text = String(children);
    const isSymbolic = /[λΔ∇≈⇄E²m²c⁴|R\(t\)|LDC|M[1-8]]/.test(text);
    if (isSymbolic) {
      return (
        <strong className="font-bold text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/30 font-mono text-[0.92em]">
          {children}
        </strong>
      );
    }
    return <strong className="font-bold text-slate-100">{children}</strong>;
  },
  a({ href, children, ...props }: any) {
    const isDocLink = href?.includes('doi.org') || href?.includes('osf.io');
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={
          isDocLink
            ? "inline-flex items-center gap-1.5 px-3 py-1 my-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 hover:text-amber-200 border border-amber-500/40 font-mono text-xs font-semibold transition-all no-underline shadow-sm cursor-pointer"
            : "text-amber-400 hover:text-amber-300 underline font-medium transition-colors cursor-pointer"
        }
        {...props}
      >
        <span>{children}</span>
        <ExternalLink className="w-3.5 h-3.5 text-amber-400 shrink-0" />
      </a>
    );
  }
};
