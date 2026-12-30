/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Componente compartilhado entre a Interface N.O.V.A. mínima e a Sophira β
 * para exportação de contextos em 3 níveis de profundidade (Essencial, Operacional e Técnico),
 * preservando consistência sobre λ > 0 (humano) e λ ≈ 0 (simulado).
 */

import React, { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Eye, EyeOff, Link2, ShieldCheck } from "lucide-react";
import {
  buildExportableContexts,
  ContextDepth,
  HUMAN_COMPANION_PROMPT,
  LAMBDA_INTEROP_SUMMARY,
  SophiraSessionExportState
} from "../interopData.ts";

interface SharedInteropContextExporterProps {
  platform: "portal" | "sophira";
  canonicalUrl: string;
  sophiraSession?: SophiraSessionExportState;
  headingTitle?: string;
  headingSubtitle?: string;
  onOpenFullInterop?: () => void;
}

export const SharedInteropContextExporter: React.FC<SharedInteropContextExporterProps> = ({
  platform,
  canonicalUrl,
  sophiraSession,
  headingTitle,
  headingSubtitle,
  onOpenFullInterop
}) => {
  const [selectedDepth, setSelectedDepth] = useState<ContextDepth>("essencial");
  const [includeSophiraSession, setIncludeSophiraSession] = useState<boolean>(platform === "sophira");
  const [showFullPreview, setShowFullPreview] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<"context" | "prompt" | "link" | null>(null);

  const contexts = useMemo(
    () =>
      buildExportableContexts(
        canonicalUrl,
        platform === "sophira" && includeSophiraSession ? "sophira" : "portal",
        includeSophiraSession ? sophiraSession : undefined
      ),
    [canonicalUrl, platform, includeSophiraSession, sophiraSession]
  );

  const activeContext = contexts.find((c) => c.id === selectedDepth) || contexts[0];

  const triggerCopy = async (kind: "context" | "prompt" | "link", text: string) => {
    let copied = false;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied && typeof document !== "undefined") {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedId(kind);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === kind ? null : prev));
      }, 2200);
    }
  };

  const isCompact = platform === "sophira";

  return (
    <div className="space-y-4 text-left font-sans">
      {/* Seletor de Profundidade */}
      <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div className="space-y-0.5">
            <h3 className="text-sm font-display font-semibold text-white">
              {headingTitle || (isCompact ? "Levar contexto da Sophira Integrada para outra IA" : "Contextos prontos por profundidade")}
            </h3>
            <p className="text-xs text-slate-400">
              {headingSubtitle ||
                (isCompact
                  ? "Exporte o núcleo teórico e sua calibração atual para continuar ou comparar em uma IA externa."
                  : "Escolha o nível adequado para sua tarefa e cole diretamente no ChatGPT, Claude, Gemini ou NotebookLM.")}
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-400 tabular-nums shrink-0">
            3 níveis · Sem chave de API
          </span>
        </div>

        {/* Toggle de estado da sessão (Sophira Integrada) */}
        {isCompact && sophiraSession && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-black/40 border border-slate-800">
            <div className="text-xs text-slate-300">
              <span className="font-medium text-white">Sessão atual:</span>{" "}
              <span className="font-mono text-nova-cyan tabular-nums">
                Motor{" "}
                {(
                  sophiraSession.lambdaValue ??
                  ({ M1: 0.49, M2: 0.56, M3: 0.66, M4: 0.75, M5: 1.81, M6: 2.42, M7: 2.57, M8: 3.45 }[
                    sophiraSession.marcha || "M4"
                  ] ?? 0.75)
                ).toFixed(2)}{" "}
                ({sophiraSession.marcha || "M4"})
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIncludeSophiraSession((v) => !v)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                includeSophiraSession
                  ? "bg-nova-cyan/15 text-nova-cyan border-nova-cyan/40"
                  : "bg-slate-900 text-slate-400 border-slate-700 hover:text-white"
              }`}
            >
              {includeSophiraSession ? "Estado da sessão incluído" : "Incluir estado da sessão"}
            </button>
          </div>
        )}

        {/* Segmented Control de Profundidade */}
        <div
          role="tablist"
          aria-label="Profundidade do contexto exportável"
          className="grid grid-cols-3 gap-1.5 p-1 bg-black/60 border border-slate-800 rounded-lg"
        >
          {contexts.map((ctx) => {
            const active = ctx.id === selectedDepth;
            return (
              <button
                key={ctx.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDepth(ctx.id)}
                className={`py-2 px-2.5 rounded-md text-xs font-medium transition-colors cursor-pointer text-center truncate ${
                  active
                    ? "bg-slate-800 text-white border border-slate-700"
                    : "text-slate-400 hover:text-slate-200 border border-transparent"
                }`}
              >
                {ctx.id === "essencial" ? "1. Essencial" : ctx.id === "operacional" ? "2. Operacional" : "3. Técnico"}
              </button>
            );
          })}
        </div>

        {/* Detalhes do nível ativo */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <div>
              <h4 className="text-sm font-semibold text-white">{activeContext.title}</h4>
              <p className="text-xs text-slate-400">{activeContext.subtitle}</p>
            </div>
            <span className="text-[11px] font-mono text-slate-400">{activeContext.audienceHint}</span>
          </div>

          <ul className="space-y-1 text-xs text-slate-300 border-t border-slate-800/70 pt-2.5">
            {activeContext.includes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-nova-cyan shrink-0">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Preview do contexto */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-400">
                Pré-visualização do texto exportável ({activeContext.content.length} caracteres)
              </span>
              <button
                type="button"
                onClick={() => setShowFullPreview((v) => !v)}
                className="text-xs text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                {showFullPreview ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Recolher</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Expandir texto</span>
                  </>
                )}
              </button>
            </div>

            <pre
              className={`p-3 bg-black/70 border border-slate-800 rounded-lg font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-relaxed overflow-y-auto ${
                showFullPreview ? "max-h-80" : "max-h-32"
              }`}
            >
              {activeContext.content}
            </pre>
          </div>

          {/* Ações principais de cópia */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => triggerCopy("context", activeContext.content)}
              className={`w-full sm:w-auto sm:flex-1 min-w-0 sm:min-w-[180px] min-h-[44px] py-2.5 px-4 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer text-center ${
                copiedId === "context"
                  ? "bg-emerald-600 text-white"
                  : "bg-nova-cyan text-slate-950 hover:bg-cyan-400"
              }`}
            >
              {copiedId === "context" ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Contexto copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  <span>Copiar {activeContext.title}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                triggerCopy("prompt", `${HUMAN_COMPANION_PROMPT}\n\nLink canônico da Interface: ${canonicalUrl}`)
              }
              className={`w-full sm:w-auto min-h-[44px] py-2.5 px-4 rounded-lg text-xs font-medium border transition-colors flex items-center justify-center gap-2 cursor-pointer text-center ${
                copiedId === "prompt"
                  ? "bg-emerald-600 text-white border-emerald-500"
                  : "bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700"
              }`}
            >
              {copiedId === "prompt" ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>Prompt + link copiados</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                  <span>Copiar instrução rápida + link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => triggerCopy("link", canonicalUrl)}
              className={`w-full sm:w-auto min-h-[44px] py-2.5 px-3.5 rounded-lg text-xs font-medium border transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                copiedId === "link"
                  ? "bg-emerald-600 text-white border-emerald-500"
                  : "bg-black/60 hover:bg-slate-900 text-slate-300 border-slate-800"
              }`}
              title={`Copiar URL: ${canonicalUrl}`}
            >
              {copiedId === "link" ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>{copiedId === "link" ? "URL copiada" : "Copiar link"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Nota compacta compartilhada de integridade λ (sempre visível nos dois ambientes) */}
      <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-nova-cyan shrink-0 mt-0.5" />
          <div className="space-y-1.5 text-xs">
            <div className="font-semibold text-white">
              Regime de acoplamento e mediação humana
            </div>
            <p className="text-slate-300 leading-relaxed">
              <strong className="text-emerald-400 font-mono">λ &gt; 0 (humano)</strong>: participa do campo local de coerência, decide e responde pelas consequências.{" "}
              <strong className="text-nova-purple font-mono">λ ≈ 0 (simulado)</strong>: IAs e simulações operam em acoplamento tendente a zero, com processamento, estrutura, influência e custo computacional reais, sem autonomia causal humana.
            </p>
            <p className="text-slate-400 leading-relaxed">
              {LAMBDA_INTEROP_SUMMARY.integrityNote} {LAMBDA_INTEROP_SUMMARY.externalLimitation}
            </p>
          </div>
        </div>

        {isCompact && onOpenFullInterop && (
          <div className="pt-2 border-t border-slate-800/80 flex justify-end">
            <button
              type="button"
              onClick={onOpenFullInterop}
              className="text-xs text-nova-cyan hover:text-cyan-300 font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <span>Abrir área completa Utilize com sua IA e endpoints públicos</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
