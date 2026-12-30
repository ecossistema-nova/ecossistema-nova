import React, { useState } from 'react';
import { Sparkles, Copy, Check, Download, FileText, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { PONTOS_ACOPLAMENTO_BASE, MALHA_12_PONTOS_CATALOG_META } from '../data/novaTheoryData';
import { PontoAcoplamento } from '../types';
import { StructureSeal } from './StructureSeal';

export const Malha12Pontos: React.FC = () => {
  const [pontos, setPontos] = useState<PontoAcoplamento[]>(PONTOS_ACOPLAMENTO_BASE);
  const [copied, setCopied] = useState(false);
  const [showFamilySheet, setShowFamilySheet] = useState(false);
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string | null>(null);

  const updatePontoValue = (id: number, val: string) => {
    setPontos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, userInputValue: val } : p))
    );
  };

  const handleAnalyzePonto = (id: number) => {
    const ponto = pontos.find((p) => p.id === id);
    if (!ponto) return;

    const val = (ponto.userInputValue || '').trim();
    const rels = (ponto.relacoes || []).join(', ');
    const notaLambda = ponto.notaIdentidadeLambda ? `\n• Identidade λ/λ′: ${ponto.notaIdentidadeLambda}` : '';
    const statusDado = val
      ? `• Dado informado: "${val.slice(0, 180)}${val.length > 180 ? '…' : ''}"`
      : '• Lacuna: nenhum registro informado ainda para este ponto (não preencher por inferência).';

    const analysis = `[Leitura estrutural — ${ponto.id}. ${ponto.notacaoCanonica || ponto.nome} (${ponto.categoria || ponto.tipo})]\n• Função canônica (${ponto.matrizSecao || '§10.5'}): ${ponto.descricao}\n${statusDado}\n• Relações diretas na Malha: ${rels || '—'}.${notaLambda}`;

    setPontos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, sophiraAnalysis: analysis } : p))
    );
  };

  const handleGerarFormulario = () => {
    const fixadores = pontos.filter((p) => p.tipo === 'Fixador');
    const pontes = pontos.filter((p) => p.tipo === 'Ponte');

    const md = `# PERFIL OPERACIONAL REFLEXIVO — N.O.V.A.
**Data de Emissão**: ${new Date().toLocaleDateString('pt-BR')}  
**Fonte Canônica**: ${MALHA_12_PONTOS_CATALOG_META.versaoMatriz} (${MALHA_12_PONTOS_CATALOG_META.matrizSecao})  
**Arquitetura**: Agente Sophira (SophiRa Beta) + SDF (Malha dos 12 Pontos)  
**Operador**: λ > 0 (Humano)  

---

## 1. FIXADORES — CONTINUIDADE
${fixadores.map(p => `### ${p.id}. ${p.notacaoCanonica || p.nome} (\`${p.point_id || p.codigo}\`)
- **Descrição**: ${p.descricao}
- **Registro do Operador**: ${p.userInputValue || "*Não preenchido*"}
- **Leitura**: ${p.sophiraAnalysis || "*Pendente*"}`).join('\n\n')}

---

## 2. PONTES — TRANSMUTAÇÃO
${pontes.map(p => `### ${p.id}. ${p.notacaoCanonica || p.nome} (\`${p.point_id || p.codigo}\`)
- **Descrição**: ${p.descricao}
- **Registro do Operador**: ${p.userInputValue || "*Não preenchido*"}
- **Leitura**: ${p.sophiraAnalysis || "*Pendente*"}`).join('\n\n')}

---

## 3. DIAGNÓSTICO E REFERÊNCIAS
- **Regra λ/λ′**: ${MALHA_12_PONTOS_CATALOG_META.identidadeLambda.regra}
- **Relação Fixadores/Pontes**: ${MALHA_12_PONTOS_CATALOG_META.relacaoFixadoresPontes.principio}

*Documento gerado no Agente Sophira (SophiRa Beta) • Ecossistema N.O.V.A.*
https://doi.org/10.17605/OSF.IO/7H5SZ`;

    setGeneratedMarkdown(md);
  };

  const handleCopyMarkdown = () => {
    if (!generatedMarkdown) return;
    navigator.clipboard.writeText(generatedMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    if (!generatedMarkdown) return;
    const blob = new Blob([generatedMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Perfil_Operacional_NOVA_${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fixadoresList = pontos.filter((p) => p.tipo === 'Fixador');
  const pontesList = pontos.filter((p) => p.tipo === 'Ponte');

  const renderPontoCard = (ponto: PontoAcoplamento) => {
    const isFixador = ponto.tipo === 'Fixador';
    const hasCaptionDiff =
      ponto.legendaSelo &&
      ponto.legendaSelo.trim().toLowerCase() !== ponto.descricao.trim().toLowerCase();

    return (
      <div
        key={ponto.id}
        className={`rounded-xl p-4 border transition-all space-y-3 ${
          isFixador
            ? 'bg-slate-900/90 border-slate-800 hover:border-amber-500/35'
            : 'bg-slate-900/70 border-slate-800/90 hover:border-cyan-500/35'
        }`}
      >
        <div className="flex items-start gap-3.5">
          {ponto.seloRef?.individualSealPath && (
            <img
              src={ponto.seloRef.individualSealPath}
              alt={`Selo oficial ${ponto.id} ${ponto.notacaoCanonica || ponto.nome}`}
              className={`w-20 h-20 rounded-lg object-cover shrink-0 border ${
                isFixador ? 'border-amber-500/30 bg-[#050d21]' : 'border-cyan-500/30 bg-[#050d21]'
              }`}
              loading="lazy"
            />
          )}

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded shrink-0 ${
                  isFixador
                    ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                    : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                }`}>
                  {ponto.id}. {ponto.notacaoCanonica || ponto.nome}
                </span>
                {ponto.point_id && (
                  <span className="text-[10px] font-mono text-slate-500 truncate">
                    {ponto.point_id}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border ${
                isFixador
                  ? 'text-amber-300/80 border-amber-500/20 bg-amber-500/5'
                  : 'text-cyan-300/80 border-cyan-500/20 bg-cyan-500/5'
              }`}>
                {ponto.categoria || ponto.tipo}
              </span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">{ponto.descricao}</p>

            {hasCaptionDiff && (
              <p className="text-[10px] text-slate-400 font-mono">
                Legenda no selo oficial (p. 16): “{ponto.legendaSelo}”
              </p>
            )}

            {ponto.notaIdentidadeLambda && (
              <p className="text-[10px] text-amber-200/90 bg-amber-500/10 border border-amber-500/20 rounded px-2 py-1 leading-relaxed">
                {ponto.notaIdentidadeLambda}
              </p>
            )}
          </div>
        </div>

        {(ponto.relacoes?.length || ponto.palavrasChave?.length) ? (
          <details className="text-[11px] text-slate-400">
            <summary className="cursor-pointer hover:text-slate-200 font-mono select-none">
              Relações, palavras-chave e referência documental
            </summary>
            <div className="mt-2 space-y-1.5 rounded-lg bg-slate-950/70 border border-slate-800/80 p-2.5">
              {ponto.relacoes && ponto.relacoes.length > 0 && (
                <p>
                  <span className="text-slate-300 font-semibold">Relações:</span>{' '}
                  <span className="font-mono text-amber-300/90">{ponto.relacoes.join(' · ')}</span>
                </p>
              )}
              {ponto.palavrasChave && ponto.palavrasChave.length > 0 && (
                <p>
                  <span className="text-slate-300 font-semibold">Recuperação:</span>{' '}
                  {ponto.palavrasChave.join(', ')}
                </p>
              )}
              {ponto.contextosUtilizacao && ponto.contextosUtilizacao.length > 0 && (
                <ul className="list-disc list-inside space-y-0.5 text-slate-400">
                  {ponto.contextosUtilizacao.map((ctx, i) => (
                    <li key={i}>{ctx}</li>
                  ))}
                </ul>
              )}
              {ponto.referenciaDocumental && (
                <p className="text-[10px] font-mono text-slate-500 pt-1">
                  {ponto.referenciaDocumental}
                </p>
              )}
            </div>
          </details>
        ) : null}

        <div className="space-y-2 pt-1">
          <textarea
            value={ponto.userInputValue || ''}
            onChange={(e) => updatePontoValue(ponto.id, e.target.value)}
            placeholder={`Descreva sua observação para ${ponto.id}. ${ponto.notacaoCanonica || ponto.nome}...`}
            className="w-full h-16 bg-slate-950 text-slate-200 placeholder-slate-600 text-xs rounded-lg p-2.5 border border-slate-800 focus:outline-none focus:border-amber-500 resize-none"
          />

          <div className="flex items-center justify-between">
            <button
              onClick={() => handleAnalyzePonto(ponto.id)}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-mono transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Leitura estrutural</span>
            </button>
            {ponto.sophiraAnalysis && (
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Registrado
              </span>
            )}
          </div>

          {ponto.sophiraAnalysis && (
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 text-[11px] text-slate-300 font-sans whitespace-pre-line">
              {ponto.sophiraAnalysis}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-4">
      {/* Header */}
      <div className="rounded-2xl bg-slate-900/90 p-6 border border-amber-500/30 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <StructureSeal structureId="malha_12_pontos" size="md" />
            <div>
              <h2 className="text-xl font-bold text-slate-100">
                Malha dos 12 Pontos de Acoplamento Reflexivo
              </h2>
              <p className="text-xs text-slate-400">
                6 Fixadores (Continuidade) + 6 Pontes (Transmutação) · Selos oficiais da Matriz (p. 16)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowFamilySheet((v) => !v)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-mono text-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-amber-300" />
              <span>{showFamilySheet ? 'Ocultar prancha dos 12 selos' : 'Ver prancha oficial (12 selos)'}</span>
            </button>

            <button
              onClick={handleGerarFormulario}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20"
            >
              <FileText className="w-4 h-4" />
              <span>Gerar Perfil Operacional Reflexivo</span>
            </button>
          </div>
        </div>

        <div className="text-[11px] text-slate-300 bg-slate-950/60 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
          <span>
            {MALHA_12_PONTOS_CATALOG_META.advertencia}{' '}
            <strong className="text-amber-300">{MALHA_12_PONTOS_CATALOG_META.identidadeLambda.regra}</strong>
          </span>
          <a
            href={MALHA_12_PONTOS_CATALOG_META.matrizPdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-300 hover:text-amber-200 font-mono underline shrink-0"
          >
            Abrir Matriz (PDF, 22 p.)
          </a>
        </div>

        {showFamilySheet && (
          <div className="rounded-xl overflow-hidden border border-amber-500/30 bg-[#050d21] p-2 space-y-2">
            <img
              src={MALHA_12_PONTOS_CATALOG_META.familySheetPath}
              alt="Prancha oficial consolidada dos 12 Selos da Malha dos 12 Pontos — Matriz N.O.V.A. p. 16"
              className="w-full h-auto rounded-lg"
            />
            <p className="text-[10px] font-mono text-slate-400 text-center pb-1">
              Referência visual oficial extraída integralmente da página 16 de {MALHA_12_PONTOS_CATALOG_META.versaoMatriz} (2048×1536 PNG sem perdas).
            </p>
          </div>
        )}
      </div>

      {/* Fixadores (1–6) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-amber-500/25 pb-2">
          <h3 className="text-sm font-mono font-bold text-amber-300">
            1. Fixadores — Continuidade Estrutural (6 pontos)
          </h3>
          <span className="text-[10px] font-mono text-slate-400">
            O que permanece e sustenta a configuração
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {fixadoresList.map(renderPontoCard)}
        </div>
      </section>

      {/* Pontes (7–12) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-cyan-500/25 pb-2">
          <h3 className="text-sm font-mono font-bold text-cyan-300">
            2. Pontes — Transmutação Estrutural (6 pontos)
          </h3>
          <span className="text-[10px] font-mono text-slate-400">
            Relações de acoplamento e transformação
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pontesList.map(renderPontoCard)}
        </div>
      </section>

      {/* Generated Markdown Preview Modal/Box */}
      {generatedMarkdown && (
        <div className="rounded-2xl bg-slate-900 p-6 border border-amber-500/40 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-400" />
              <span>Perfil Operacional Reflexivo — Formulário de Síntese</span>
            </h3>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopyMarkdown}
                className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                <span>{copied ? 'Copiado!' : 'Copiar MD'}</span>
              </button>

              <button
                onClick={handleDownloadMarkdown}
                className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 text-xs font-mono flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar .md</span>
              </button>
            </div>
          </div>

          <pre className="bg-slate-950 p-4 rounded-xl text-xs text-slate-300 font-mono overflow-x-auto max-h-96 border border-slate-800 whitespace-pre-wrap">
            {generatedMarkdown}
          </pre>
        </div>
      )}
    </div>
  );
};
