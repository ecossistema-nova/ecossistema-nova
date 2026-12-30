/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Camada de Interoperabilidade — Utilize a N.O.V.A. com sua IA
 *
 * Experiência progressiva, limpa e consistente:
 * 1. O que significa utilizar o N.O.V.A. com outra IA (Interface mínima vs Sophira β)
 * 2. Uso simples primeiro: contextos exportáveis por profundidade (Essencial, Operacional, Técnico), link e prompt
 * 3. Regime de acoplamento λ (> 0 humano vs ≈ 0 simulado), mediação e distinção epistêmica
 * 4. Recursos públicos padronizados por finalidade (arquivos LLM, documentação, ferramentas REST e Atlas)
 * 5. Console Dinâmico de APIs (teste real dos endpoints)
 */

import React, { useState } from "react";
import { DOI_CANONICO } from "../config/doiConfig";
import {
  Bot,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Flame,
  Layers,
  Terminal
} from "lucide-react";
import { INTEROP_RESOURCE_GROUPS, LAMBDA_INTEROP_SUMMARY, resolvePublicCanonicalUrl } from "../interopData.ts";
import { DynamicApiExplorer } from "./DynamicApiExplorer.tsx";
import { SharedInteropContextExporter } from "./SharedInteropContextExporter.tsx";
import { NovaInputState } from "../types.ts";

interface AiInteropTabProps {
  currentFormState?: NovaInputState;
  onOpenSophira?: () => void;
}

export const AiInteropTab: React.FC<AiInteropTabProps> = ({
  currentFormState,
  onOpenSophira
}) => {
  const [interopMode, setInteropMode] = useState<"humana" | "hub">("humana");
  const [showTechnicalCatalog, setShowTechnicalCatalog] = useState<boolean>(false);
  const [activeResourceGroup, setActiveResourceGroup] = useState<string>("all");
  const [copiedSpecPath, setCopiedSpecPath] = useState<string | null>(null);

  const canonicalUrl = resolvePublicCanonicalUrl(
    typeof window !== "undefined" ? window.location.origin : undefined
  );

  const handleCopyResourceUrl = async (path: string) => {
    const full = `${canonicalUrl}${path}`;
    let copied = false;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(full);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied && typeof document !== "undefined") {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = full;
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
      setCopiedSpecPath(path);
      window.setTimeout(() => {
        setCopiedSpecPath((prev) => (prev === path ? null : prev));
      }, 2200);
    }
  };

  const visibleGroups =
    activeResourceGroup === "all"
      ? INTEROP_RESOURCE_GROUPS
      : INTEROP_RESOURCE_GROUPS.filter((g) => g.id === activeResourceGroup);

  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-6 px-2 sm:px-4 md:px-6 py-2 font-sans text-slate-200">
      {/* SELETOR DE MODO: GUIA & CONTEXTOS VS CONSOLE DINÂMICO DE APIS */}
      <div className="flex flex-col sm:flex-row bg-black/60 p-1.5 rounded-xl border border-slate-800 gap-1.5 select-none">
        <button
          type="button"
          onClick={() => setInteropMode("humana")}
          className={`flex-1 min-h-[44px] py-2.5 px-3 sm:px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 text-center leading-snug ${
            interopMode === "humana"
              ? "bg-slate-800 text-white border border-slate-700"
              : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
          }`}
        >
          <Bot className="w-4 h-4 text-nova-cyan shrink-0" />
          <span>1. Utilize com sua IA (Guia e Contextos)</span>
        </button>

        <button
          type="button"
          onClick={() => setInteropMode("hub")}
          className={`flex-1 min-h-[44px] py-2.5 px-3 sm:px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 text-center leading-snug ${
            interopMode === "hub"
              ? "bg-orange-500/20 text-white border border-orange-500/50"
              : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
          }`}
        >
          <Flame className="w-4 h-4 text-orange-400 shrink-0" />
          <span>2. Console Dinâmico de APIs (Testar Endpoints)</span>
        </button>
      </div>

      {interopMode === "hub" ? (
        <DynamicApiExplorer currentFormState={currentFormState} />
      ) : (
        <div className="space-y-6 text-left">
          {/* 1. APRESENTAÇÃO DIRETA E FINALIDADE DAS DUAS PLATAFORMAS */}
          <section className="bg-slate-950/80 border border-slate-800 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                <span className="text-nova-cyan">Interoperabilidade Externa</span>
                <span aria-hidden="true">·</span>
                <span>DOI {DOI_CANONICO}</span>
                <span aria-hidden="true">·</span>
                <span>Acesso público sem chave</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Utilize o N.O.V.A. com sua IA
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                Conecte a inteligência artificial que você já utiliza (ChatGPT, Claude, Gemini, NotebookLM, Perplexity ou agentes compatíveis com OpenAPI/MCP) aos documentos, definições e ferramentas de cálculo da Interface N.O.V.A. mínima.
              </p>
            </div>

            {/* Resumo rápido em 4 respostas objetivas */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-slate-800/80 text-xs">
              <div className="space-y-1">
                <div className="font-semibold text-white">1. O que significa</div>
                <p className="text-slate-400 leading-relaxed">
                  Usar sua IA favorita como leitora e auxiliar de análise sobre a estrutura N.O.V.A., sem depender de uma única plataforma.
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-white">2. O que está disponível</div>
                <p className="text-slate-400 leading-relaxed">
                  Contextos em 3 profundidades, <code className="font-mono text-slate-300">/llms.txt</code>, corpus <code className="font-mono text-slate-300">/teoria.txt</code>, Guia Público em PDF, endpoints de cálculo e Atlas.
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-white">3. Como conectar</div>
                <p className="text-slate-400 leading-relaxed">
                  Copie um contexto pronto abaixo para qualquer chat, ou envie o link e a especificação OpenAPI/MCP para agentes com acesso web.
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-white">4. Limitações reais</div>
                <p className="text-slate-400 leading-relaxed">
                  IAs sem navegação não acessam URLs ao vivo (use os contextos prontos), e chamadas API não alteram o formulário aberto no seu navegador.
                </p>
              </div>
            </div>

            {/* Consistência e distinção entre os ambientes */}
            <div className="pt-3 border-t border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-slate-400">
              <div className="space-y-0.5">
                <span className="text-slate-200 font-medium">Sophira integrada</span> (conversa dentro da Interface N.O.V.A.)
                <span className="mx-2 text-slate-600">·</span>
                <span className="text-slate-200 font-medium">Sophira Beta externa</span> (aplicação externa independente em{" "}
                <a
                  href="https://ecossistema-n-o-v-a.ai.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-nova-cyan hover:underline"
                >
                  ecossistema-n-o-v-a.ai.studio/
                </a>
                )
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {onOpenSophira && (
                  <button
                    type="button"
                    onClick={onOpenSophira}
                    className="min-h-[38px] text-xs font-medium text-nova-cyan hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    Abrir Sophira integrada →
                  </button>
                )}
                <a
                  href="https://ecossistema-n-o-v-a.ai.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] inline-flex items-center text-xs font-medium text-purple-300 hover:text-white transition-colors"
                >
                  Sophira Beta externa ↗
                </a>
              </div>
            </div>
          </section>

          {/* 2. USO SIMPLES PRIMEIRO — CONTEXTOS EXPORTÁVEIS POR PROFUNDIDADE */}
          <SharedInteropContextExporter platform="portal" canonicalUrl={canonicalUrl} />

          {/* 3. COMO FUNCIONA NA PRÁTICA (3 ETAPAS CLARAS PARA NÃO TÉCNICOS) */}
          <section className="bg-black/40 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-nova-cyan shrink-0" />
              <h3 className="text-sm font-display font-semibold text-white">
                Como utilizar na prática (3 passos)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800/80 space-y-1.5">
                <div className="font-mono text-nova-cyan font-semibold">01. Escolha a entrada</div>
                <p className="text-slate-300 leading-relaxed">
                  Para uso imediato em qualquer IA, copie o <strong className="text-white">Contexto Essencial</strong> ou <strong className="text-white">Operacional</strong>. Se sua IA lê links na web, copie a instrução rápida com o link canônico.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800/80 space-y-1.5">
                <div className="font-mono text-nova-cyan font-semibold">02. Descreva sua situação</div>
                <p className="text-slate-300 leading-relaxed">
                  Cole o texto na conversa da sua IA e acrescente o problema, projeto ou decisão que deseja observar sob as lentes e protocolos do N.O.V.A.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-950/70 border border-slate-800/80 space-y-1.5">
                <div className="font-mono text-nova-cyan font-semibold">03. Mantenha a mediação</div>
                <p className="text-slate-300 leading-relaxed">
                  Use os resultados como leitura auxiliar. Você decide o que faz sentido no seu contexto real — e pode trazer os valores de volta aos simuladores da interface.
                </p>
              </div>
            </div>
          </section>

          {/* 4. DISTINÇÃO EPISTÊMICA E FORMAS DE INTEGRAÇÃO */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-nova-cyan shrink-0" />
                <h3 className="text-sm font-display font-semibold text-white">
                  Distinção entre teoria, hipóteses, instrumentos e validação
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                <li>
                  <strong className="text-white">Teoria (RRC e LDC I–III):</strong> formalização conceitual de estatuto aberto; oferece linguagem estrutural de observação, sem substituir ciências estabelecidas.
                </li>
                <li>
                  <strong className="text-white">Hipóteses:</strong> proposições e relações investigativas sujeitas a revisão crítica e contraste com evidências.
                </li>
                <li>
                  <strong className="text-white">Instrumentos operacionais:</strong> lentes (Prometheus, CMR, Três Corpos), Marchas D8, Radar-Δ, PATI, Chassi e Atlas — meios de leitura, não dogmas.
                </li>
                <li>
                  <strong className="text-white">Validações externas:</strong> dependem de verificação empírica independente no mundo real e permanecem distintas da coerência interna do modelo.
                </li>
              </ul>
            </div>

            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-nova-cyan shrink-0" />
                <h3 className="text-sm font-display font-semibold text-white">
                  Diferença entre as formas de integração
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                <li>
                  <strong className="text-white">Colagem de contexto (sem pré-requisito):</strong> funciona em qualquer modelo de linguagem, mesmo offline ou sem leitura de links.
                </li>
                <li>
                  <strong className="text-white">Ingestão documental (/llms.txt, /teoria.txt, PDF):</strong> indicada para bases de conhecimento como NotebookLM, Claude Projects ou Custom GPTs.
                </li>
                <li>
                  <strong className="text-white">Ferramentas REST, OpenAPI e MCP (/ai/openapi.json, /api/tools/*):</strong> para agentes capazes de fazer requisições HTTP GET/POST; executam cálculos determinísticos stateless sem alterar sua sessão local no navegador.
                </li>
                <li className="text-slate-400">
                  {LAMBDA_INTEROP_SUMMARY.mediationPrinciple}
                </li>
              </ul>
            </div>
          </section>

          {/* 5. RECURSOS PADRONIZADOS E ENDPOINTS REAIS (PROGRESSIVO / RECOLHÍVEL) */}
          <section className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/60">
            <button
              type="button"
              onClick={() => setShowTechnicalCatalog((v) => !v)}
              className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
              aria-expanded={showTechnicalCatalog}
            >
              <div className="space-y-0.5 pr-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-nova-cyan shrink-0" />
                  <span className="text-sm font-display font-semibold text-white">
                    Catálogo Técnico de Recursos e Endpoints Públicos
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Manifesto, documentação operacional, llms.txt, Guia Público PDF, OpenAPI 3.1, ferramentas de cálculo e endpoints do Atlas.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 shrink-0 whitespace-nowrap">
                <span>{showTechnicalCatalog ? "Recolher" : "Expandir"}</span>
                {showTechnicalCatalog ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </div>
            </button>

            {showTechnicalCatalog && (
              <div className="p-5 border-t border-slate-800 space-y-5 bg-black/40">
                {/* Filtro por finalidade */}
                <div className="flex flex-wrap items-center gap-1.5 p-1 bg-black/60 border border-slate-800 rounded-lg">
                  {[
                    { id: "all", label: "Todos os recursos" },
                    { id: "descoberta", label: "Descoberta LLM" },
                    { id: "documentacao", label: "Documentação & Guia" },
                    { id: "ferramentas", label: "Ferramentas REST" },
                    { id: "atlas", label: "Atlas 50P" }
                  ].map((tab) => {
                    const active = activeResourceGroup === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveResourceGroup(tab.id)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? "bg-slate-800 text-white border border-slate-700"
                            : "text-slate-400 hover:text-slate-200 border border-transparent"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Grupos de recursos auditados */}
                <div className="space-y-6">
                  {visibleGroups.map((group) => (
                    <div key={group.id} className="space-y-3">
                      <div className="border-b border-slate-800/80 pb-2">
                        <h4 className="text-sm font-semibold text-white">{group.title}</h4>
                        <p className="text-xs text-slate-400">{group.summary}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {group.items.map((item) => {
                          const isGetOrPdf = item.method === "GET" || item.method === "GET / POST" || item.method === "PDF";
                          return (
                            <div
                              key={item.id}
                              className="p-4 bg-slate-950/80 border border-slate-800 rounded-lg flex flex-col justify-between gap-3"
                            >
                              <div className="space-y-1.5">
                                <div className="flex items-start justify-between gap-2">
                                  <span className="text-xs font-semibold text-white">
                                    {item.label}
                                  </span>
                                  <span className="text-[11px] font-mono text-slate-400 shrink-0">
                                    {item.method} · {item.format}
                                  </span>
                                </div>

                                <div className="font-mono text-xs text-nova-cyan break-all">
                                  {item.path}
                                </div>

                                <p className="text-xs text-slate-300 leading-relaxed">
                                  {item.description}
                                </p>

                                <div className="pt-1 text-[11px] text-slate-400 space-y-0.5">
                                  <div>
                                    <span className="text-slate-300">Pré-requisito:</span> {item.prerequisite}
                                  </div>
                                  <div>
                                    <span className="text-slate-300">Limite:</span> {item.limitation}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800/70">
                                {isGetOrPdf && (
                                  <a
                                    href={item.path}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-3 py-1.5 rounded-md bg-black/60 hover:bg-slate-900 border border-slate-700 text-xs text-slate-200 hover:text-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    <span>Abrir</span>
                                  </a>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleCopyResourceUrl(item.path)}
                                  className={`px-3 py-1.5 rounded-md border text-xs flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                                    copiedSpecPath === item.path
                                      ? "bg-emerald-600 text-white border-emerald-500"
                                      : "bg-black/60 hover:bg-slate-900 border-slate-700 text-slate-200 hover:text-white"
                                  }`}
                                >
                                  {copiedSpecPath === item.path ? (
                                    <>
                                      <Check className="w-3.5 h-3.5" />
                                      <span>Copiado</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>Copiar URL</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
