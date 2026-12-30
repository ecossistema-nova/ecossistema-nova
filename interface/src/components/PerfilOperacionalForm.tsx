import React from "react";
import { ExternalLink } from "lucide-react";
import { NovaInputState, TravessiaInputs } from "../types";

export const getRegimeRecomendado = (carga: "Baixa" | "Média" | "Alta", coerencia: number) => {
  if (carga === "Alta") {
    if (coerencia < 50) return "M1 — Blindagem (Motor 0,49)";
    if (coerencia < 80) return "M5 — Intervenção (Motor 1,81)";
    return "M7 — Compressão (Motor 2,57)";
  } else if (carga === "Média") {
    if (coerencia < 50) return "M2 — Sustentação (Motor 0,56)";
    if (coerencia < 80) return "M3 — Régua (Motor 0,66)";
    return "M6 — Fluxo (Motor 2,42)";
  } else { // Baixa
    if (coerencia < 60) return "M2 — Sustentação (Motor 0,56)";
    return "M8 — Vácuo (Motor 3,45)";
  }
};

export const calculateTravessiaDiagnostic = (travessia: any) => {
  const fixadoresScores = [
    { name: "R (Memória)", score: travessia.rMemoria === "Alto" ? 3 : travessia.rMemoria === "Médio" ? 2 : 1 },
    { name: "Massa (M)", score: travessia.massaM === "Alta" ? 3 : travessia.massaM === "Média" ? 2 : travessia.massaM === "Baixa" ? 1 : 0 },
    { name: "R (Campo)", score: travessia.rCampo === "Profundo" ? 3 : travessia.rCampo === "Parcial" ? 2 : 1 },
    { name: "R² (Aprendizado)", score: travessia.rQuadrado === "Recorrente" ? 3 : travessia.rQuadrado === "Inicial" ? 2 : 0 },
    { name: "E² (Consequência)", score: travessia.rE2 === "Sim" ? 3 : travessia.rE2 === "Parcial" ? 2 : 0 },
    { name: "∇ estabilizado", score: travessia.nablaEstabilizado === "Consolidado" ? 3 : travessia.nablaEstabilizado === "Experimental" ? 2 : 0 },
  ];

  const pontesScores = [
    { name: "λ (Abertura)", score: travessia.lambda === "Alto" ? 3 : travessia.lambda === "Moderado" ? 2 : 0 },
    { name: "P (Intenção)", score: travessia.projecaoP === "Clara" ? 3 : travessia.projecaoP === "Parcial" ? 2 : 1 },
    { name: "⇄ (Acoplamento)", score: travessia.acoplamento === "Muito boa" ? 3 : travessia.acoplamento === "Boa" ? 2 : 1 },
    { name: "Δ (Variação)", score: travessia.deltaVariacao === "Alta" ? 3 : travessia.deltaVariacao === "Moderada" ? 2 : 1 },
    { name: "² (Auto-aprendizado)", score: travessia.aoQuadrado === "Muito" ? 3 : travessia.aoQuadrado === "Moderadamente" ? 2 : 1 },
    { name: "λ′ (Regime)", score: travessia.lambdaLinha === "Estável" ? 3 : travessia.lambdaLinha === "Aceitável" ? 2 : 1 },
  ];

  // Find highest fixador
  let maiorFixador = fixadoresScores.reduce((max, cur) => cur.score > max.score ? cur : max, fixadoresScores[0]).name;
  // Find highest ponte
  let maiorPonte = pontesScores.reduce((max, cur) => cur.score > max.score ? cur : max, pontesScores[0]).name;

  // Find lowest overall score (Gargalo)
  const allScores = [...fixadoresScores, ...pontesScores];
  let sortedByGargalo = [...allScores].sort((a, b) => {
    if (a.score !== b.score) return a.score - b.score;
    const priority = ["⇄ (Acoplamento)", "λ (Abertura)", "Massa (M)", "R² (Aprendizado)", "∇ estabilizado", "E² (Consequência)"];
    const indexA = priority.indexOf(a.name);
    const indexB = priority.indexOf(b.name);
    if (indexA !== -1 && indexB !== -1) return indexB - indexA; // higher priority first
    return 0;
  });
  let maiorGargalo = sortedByGargalo[0].name;

  // Determine maior desperdício
  let deltaValue = travessia.deltaVariacao === "Alta" ? 3 : travessia.deltaVariacao === "Moderada" ? 2 : 1;
  let aoQuadradoValue = travessia.aoQuadrado === "Muito" ? 3 : travessia.aoQuadrado === "Moderadamente" ? 2 : 1;
  let nablaValue = travessia.nablaEstabilizado === "Consolidado" ? 3 : travessia.nablaEstabilizado === "Experimental" ? 2 : 0;
  
  let maiorDesperdicio = "Inércia passiva de regime sob estabilidade basal.";
  if (deltaValue >= 2 && aoQuadradoValue <= 1) {
    maiorDesperdicio = "Δ elevado sem auto-aprendizado ou reorganização mecânica.";
  } else if (deltaValue >= 2 && nablaValue === 0) {
    maiorDesperdicio = "Δ elevado sem ∇ estabilizado (ausência de protocolo).";
  } else if (travessia.projecaoP === "Clara" && travessia.massaM === "Muito baixa") {
    maiorDesperdicio = "Alta Projeção (P) de metas com Massa (M) insuficiente de sustentação.";
  } else if (travessia.rMemoria === "Alto" && travessia.rCampo === "Superficial") {
    maiorDesperdicio = "Repertório (R) acumulado alto desperdiçado em interação superficial.";
  } else if (travessia.lambda === "Alto" && fixadoresScores.filter(s => s.score >= 2).length <= 2) {
    maiorDesperdicio = "Abertura (λ) excessiva sem base de fixadores para ancorar.";
  } else {
    maiorDesperdicio = "Ruído secundário na rampa de realimentação causal.";
  }

  // Recommendations:
  const recommendations: string[] = [];
  
  if ((travessia.massaM === "Muito baixa" || travessia.massaM === "Baixa") && deltaValue >= 2) {
    recommendations.push("Fortalecer M (Massa e persistência) antes de aumentar Δ (variação ou testes).");
  }
  let activePontesCount = pontesScores.filter(s => s.score >= 2).length;
  let activeFixadoresCount = fixadoresScores.filter(s => s.score >= 2).length;
  if (activePontesCount > activeFixadoresCount) {
    recommendations.push("Evitar abrir novas pontes (iniciativas) até consolidar mais fixadores.");
  }
  if (travessia.rQuadrado === "Nenhum" || travessia.rQuadrado === "Inicial") {
    recommendations.push("Consolidar R² (aprendizado acumulado) documentando falhas e estabilizando loops.");
  }
  if (deltaValue === 3) {
    recommendations.push("Dissipar ruído e conter variação (Δ) imediatamente antes de tentar nova reorganização de regime.");
  }
  if (travessia.lambda === "Alto" && activeFixadoresCount < 3) {
    recommendations.push("Conter abertura (λ) e manter isolamento temporário até acumular lastro inercial.");
  }
  if (travessia.nablaEstabilizado === "Não") {
    recommendations.push("Desenhar um ∇ experimental (protocolo temporário) rígido para conter o vazamento atencional.");
  }
  if (travessia.acoplamento === "Fraca") {
    recommendations.push("Encurtar a rampa de acoplamento (⇄) para obter feedbacks diários rápidos e factuais.");
  }

  if (recommendations.length < 3) {
    recommendations.push("Estabilizar o regime λ′ de forma continuada para evitar desvios espectrais.");
    recommendations.push("Focar na manutenção fria da inércia em vez de debates emocionais.");
  }

  return {
    maiorFixador,
    maiorPonte,
    maiorGargalo,
    maiorDesperdicio,
    recommendations: recommendations.slice(0, 4)
  };
};

interface PerfilOperacionalFormProps {
  formData: NovaInputState;
  setFormData: React.Dispatch<React.SetStateAction<NovaInputState>>;
}

export const PerfilOperacionalForm: React.FC<PerfilOperacionalFormProps> = ({
  formData,
  setFormData,
}) => {
  const [syncSuccess, setSyncSuccess] = React.useState(false);
  const t = formData.travessia;
  const diag = calculateTravessiaDiagnostic(t);
  const regimeRec = getRegimeRecomendado(t.cargaPercebida, t.coerenciaPercebida);

  const updateTravessiaField = <K extends keyof TravessiaInputs>(
    key: K,
    value: TravessiaInputs[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      travessia: {
        ...prev.travessia,
        [key]: value,
      },
    }));
  };

  const handleSyncTravessiaToMalha = () => {
    setFormData((prev) => {
      const trav = prev.travessia;
      const rCalculado = getRegimeRecomendado(trav.cargaPercebida, trav.coerenciaPercebida);
      return {
        ...prev,
        malha: {
          ...prev.malha,
          rPrevio: `Lastro de repertório: ${trav.rMemoria}. Objetivo de travessia atual: "${trav.objetivoAtual}".`,
          massaM: `Massa inercial: ${trav.massaM}. Carga atencional percebida: ${trav.cargaPercebida}.`,
          rInteracao: `Relação direta com o campo: ${trav.rCampo}. Nível de coerência de fase: ${trav.coerenciaPercebida}%.`,
          rPosQuadrado: `Auto-acumulação de desgaste (R²): ${trav.rQuadrado}.`,
          rE2: `Estabilidade do fechamento (E²): ${trav.rE2}.`,
          nablaEstabilizado: `Protocolo ordenador de contenção (∇): ${trav.nablaEstabilizado}.`,
          lambdaInicial: `Vetor de abertura atencional (λ): ${trav.lambda}.`,
          projecaoP: `Projeção intencional de rumo (P): ${trav.projecaoP}.`,
          acoplamento: `Qualidade do acoplamento ação-retorno (⇄): ${trav.acoplamento}.`,
          deltaVariacao: `Taxa de ruído e desvios inevitáveis (Δ): ${trav.deltaVariacao}.`,
          elevReflexiva: `Taxa de auto-aprendizado mecânico (²): ${trav.aoQuadrado}.`,
          lambdaLinha: `Soberania decisória de regime (λ′): ${trav.lambdaLinha}. Regime recomendado calculado: ${rCalculado}.`,
        },
      };
    });
    setSyncSuccess(true);
    setTimeout(() => setSyncSuccess(false), 4000);
  };

  return (
    <div id="perfil-operacional-reflexivo-form" className="space-y-6">
      {/* Forms de Entrada N.O.V.A. Discrete Direct Header Button Banner */}
      <div className="bg-black/40 border border-nova-cyan/30 p-3 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs font-mono shadow-sm">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-nova-cyan animate-pulse" />
          <span className="text-slate-200 font-bold">Forms de Entrada N.O.V.A.</span>
          <span className="text-[10px] text-slate-400 hidden sm:inline">• Questionário Extensivo de Diagnóstico</span>
        </div>
        <a
          href="https://forms.gle/vhhzLTRmc7g5uP938"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 bg-nova-cyan/15 hover:bg-nova-cyan/25 border border-nova-cyan/50 hover:border-nova-cyan text-nova-cyan hover:text-white rounded text-[10px] uppercase font-bold tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Acessar Google Form</span>
        </a>
      </div>

      {/* ESTADO ATUAL */}
      <div className="bg-black/30 border border-nova-border/50 p-4 rounded space-y-4">
        <h4 className="text-xs font-mono font-bold text-nova-cyan uppercase tracking-wider flex items-center gap-1.5 border-b border-nova-border/30 pb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-nova-cyan" />
          1. Estado Atual & Parâmetros de Travessia
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Objetivo Atual */}
          <div className="space-y-1">
            <label className="text-[11px] text-gray-300 font-sans flex justify-between">
              <span>Objetivo atual:</span>
              <span className="text-gray-500 font-mono text-[9px]">W-GOAL</span>
            </label>
            <input
              type="text"
              value={t.objetivoAtual}
              onChange={(e) => updateTravessiaField("objetivoAtual", e.target.value)}
              className="w-full bg-black/55 border border-nova-border rounded p-2 text-xs text-gray-200 font-mono focus:outline-none focus:border-nova-purple transition-all"
              placeholder="Ex: escrever, estudar, vender, pesquisar, descansar..."
            />
          </div>

          {/* Regime Recomendado */}
          <div className="space-y-1">
            <label className="text-[11px] text-gray-300 font-sans flex justify-between">
              <span>Regime recomendado (Calculado):</span>
              <span className="text-gray-500 font-mono text-[9px]">W-REGIME</span>
            </label>
            <div className="w-full bg-nova-surface-light/45 border border-nova-purple/30 rounded p-2 text-xs text-nova-neon font-mono font-bold flex items-center justify-between">
              <span>{regimeRec}</span>
              <span className="text-[8px] bg-nova-purple/20 text-nova-cyan px-1.5 py-0.5 rounded uppercase font-extrabold tracking-widest border border-nova-purple/40">CALC</span>
            </div>
          </div>

          {/* Carga Percebida */}
          <div className="space-y-1">
            <label className="text-[11px] text-gray-300 font-sans">
              Carga percebida:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["Baixa", "Média", "Alta"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => updateTravessiaField("cargaPercebida", lvl)}
                  className={`py-1 px-2 rounded text-[10.5px] font-mono border transition-all ${
                    t.cargaPercebida === lvl
                      ? lvl === "Baixa"
                        ? "bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-[0_0_6px_rgba(16,185,129,0.25)]"
                        : lvl === "Média"
                          ? "bg-yellow-500/15 border-yellow-400 text-yellow-300 shadow-[0_0_6px_rgba(250,204,21,0.25)]"
                          : "bg-red-500/15 border-red-400 text-red-300 shadow-[0_0_6px_rgba(239,68,68,0.25)]"
                      : "bg-black/30 border-nova-border text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Coerência Percebida */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[11px] text-gray-300 font-sans">
                Coerência percebida:
              </label>
              <span className="font-mono text-xs text-nova-cyan font-bold">{t.coerenciaPercebida}%</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="100"
                value={t.coerenciaPercebida}
                onChange={(e) => updateTravessiaField("coerenciaPercebida", parseInt(e.target.value))}
                className="flex-1 accent-nova-purple h-1 bg-black/45 rounded-lg border-none focus:outline-none cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* OS 12 PONTOS DE ACOPLAMENTO */}
      <div className="space-y-4">
        <div className="border-b border-nova-purple/30 pb-2">
          <h4 className="text-xs font-mono font-bold text-nova-purple uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-nova-purple animate-pulse" />
            2. Os 12 Pontos de Acoplamento (Configuração de Coordenadas)
          </h4>
          <p className="text-[10px] text-gray-500 font-mono mt-0.5">Defina as leituras de campo discretas de cada nó para gerar o diagnóstico.</p>
        </div>

        {/* Fixadores (Base) */}
        <div className="bg-nova-purple/5 border border-nova-purple/20 p-4 rounded space-y-4">
          <h5 className="text-[11px] font-mono font-bold text-nova-purple flex items-center gap-1.5 uppercase tracking-wider">
            <span>⛨</span> Fixadores (Base Inercial)
          </h5>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. rMemoria */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">① R (Memória)</span>
                <span className="text-[9px] text-gray-500 font-mono">Lastro</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Quanto o operador possui de repertório útil para este problema?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Baixo", "Médio", "Alto"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("rMemoria", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.rMemoria === opt
                        ? "bg-nova-purple/30 border-nova-purple text-nova-cyan font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. massaM */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">② M (Massa)</span>
                <span className="text-[9px] text-gray-500 font-mono">Inércia</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Existe persistência suficiente para justificar investimento?</p>
              <div className="grid grid-cols-4 gap-1">
                {(["Muito baixa", "Baixa", "Média", "Alta"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("massaM", opt)}
                    className={`py-1 rounded text-[9px] font-mono border transition-all ${
                      t.massaM === opt
                        ? "bg-nova-purple/30 border-nova-purple text-nova-cyan font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. rCampo */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">③ R (Campo)</span>
                <span className="text-[9px] text-gray-500 font-mono">Contato</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">O operador está realmente em contato com o problema?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Superficial", "Parcial", "Profundo"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("rCampo", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.rCampo === opt
                        ? "bg-nova-purple/30 border-nova-purple text-nova-cyan font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. rQuadrado */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">④ R² (Aprendizado)</span>
                <span className="text-[9px] text-gray-500 font-mono">Loops</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Existe aprendizado acumulado sobre este impasse?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Nenhum", "Inicial", "Recorrente"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("rQuadrado", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.rQuadrado === opt
                        ? "bg-nova-purple/30 border-nova-purple text-nova-cyan font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. rE2 */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">⑤ E² (Consequência)</span>
                <span className="text-[9px] text-gray-500 font-mono">Impacto</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Já existe consequência estável no ambiente biológico?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Não", "Parcial", "Sim"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("rE2", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.rE2 === opt
                        ? "bg-nova-purple/30 border-nova-purple text-nova-cyan font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 6. nablaEstabilizado */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">⑥ ∇ estabilizado (Protocolo)</span>
                <span className="text-[9px] text-gray-500 font-mono">Regras</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Já existe um protocolo rígido de escoamento?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Não", "Experimental", "Consolidado"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("nablaEstabilizado", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.nablaEstabilizado === opt
                        ? "bg-nova-purple/30 border-nova-purple text-nova-cyan font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pontes (Movimento) */}
        <div className="bg-nova-cyan/5 border border-nova-cyan/20 p-4 rounded space-y-4">
          <h5 className="text-[11px] font-mono font-bold text-nova-cyan flex items-center gap-1.5 uppercase tracking-wider">
            <span>⇄</span> Pontes (Movimento e Fluxo)
          </h5>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 7. lambda */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">⑦ λ (Abertura)</span>
                <span className="text-[9px] text-gray-500 font-mono">Vontade</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Qual é o nível de abertura e flexibilidade para aprender ou mudar?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Fechado", "Moderado", "Alto"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("lambda", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.lambda === opt
                        ? "bg-nova-cyan/30 border-nova-cyan/60 text-nova-neon font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 8. projecaoP */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">⑧ P (Intenção)</span>
                <span className="text-[9px] text-gray-500 font-mono">Vetor</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Como está a clareza da direção/intenção de longo prazo?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Difusa", "Parcial", "Clara"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("projecaoP", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.projecaoP === opt
                        ? "bg-nova-cyan/30 border-nova-cyan/60 text-nova-neon font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 9. acoplamento */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">⑨ ⇄ (Acoplamento)</span>
                <span className="text-[9px] text-gray-500 font-mono">Feedback</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Qual é a qualidade e velocidade da relação ação-retorno?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Fraca", "Boa", "Muito boa"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("acoplamento", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.acoplamento === opt
                        ? "bg-nova-cyan/30 border-nova-cyan/60 text-nova-neon font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 10. deltaVariacao */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">⑩ Δ (Variação)</span>
                <span className="text-[9px] text-gray-500 font-mono">Perturbação</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Qual é a quantidade de variação/entradas/testes simultâneos?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Baixa", "Moderada", "Alta"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("deltaVariacao", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.deltaVariacao === opt
                        ? "bg-nova-cyan/30 border-nova-cyan/60 text-nova-neon font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 11. aoQuadrado */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">⑪ ² (Auto-aprendizado)</span>
                <span className="text-[9px] text-gray-500 font-mono">Síntese</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">O sistema extrai lições mecanicamente de forma automática?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Pouco", "Moderadamente", "Muito"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("aoQuadrado", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.aoQuadrado === opt
                        ? "bg-nova-cyan/30 border-nova-cyan/60 text-nova-neon font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* 12. lambdaLinha */}
            <div className="space-y-1 bg-black/20 p-2.5 rounded border border-nova-border/20">
              <div className="flex justify-between text-[11px] font-sans">
                <span className="font-semibold text-gray-200">⑫ λ′ (Soberania de Marcha)</span>
                <span className="text-[9px] text-gray-500 font-mono">Governo</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal mb-2">Como está a habilidade de decidir friamente e fechar o regime correto?</p>
              <div className="grid grid-cols-3 gap-1">
                {(["Instável", "Aceitável", "Estável"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateTravessiaField("lambdaLinha", opt)}
                    className={`py-1 rounded text-[9.5px] font-mono border transition-all ${
                      t.lambdaLinha === opt
                        ? "bg-nova-cyan/30 border-nova-cyan/60 text-nova-neon font-bold"
                        : "bg-black/35 border-nova-border/40 text-gray-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DIAGNÓSTICO E RECOMENDAÇÕES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        {/* Bloco Diagnóstico */}
        <div className="bg-black/40 border border-nova-border/70 p-4 rounded space-y-3.5">
          <h5 className="text-[11.5px] font-mono font-bold text-nova-cyan flex items-center gap-1.5 uppercase tracking-wider border-b border-nova-border/30 pb-2">
            <span>☸</span> Diagnóstico de Travessia
          </h5>
          <div className="space-y-2.5 font-mono text-[11px]">
            <div className="flex justify-between items-center bg-black/20 p-2 rounded border border-nova-border/20">
              <span className="text-gray-400">Maior fixador →</span>
              <span className="text-nova-purple font-bold uppercase tracking-wide">
                {diag.maiorFixador}
              </span>
            </div>
            <div className="flex justify-between items-center bg-black/20 p-2 rounded border border-nova-border/20">
              <span className="text-gray-400">Maior ponte →</span>
              <span className="text-nova-cyan font-bold uppercase tracking-wide">
                {diag.maiorPonte}
              </span>
            </div>
            <div className="flex justify-between items-center bg-black/20 p-2 rounded border border-nova-border/20">
              <span className="text-gray-400">Maior gargalo →</span>
              <span className="text-red-400 font-bold uppercase tracking-wide">
                {diag.maiorGargalo}
              </span>
            </div>
            <div className="bg-black/20 p-2 rounded border border-nova-border/20 space-y-1">
              <span className="text-gray-400">Maior desperdício →</span>
              <p className="text-yellow-400 text-[10.5px] leading-relaxed font-sans">
                {diag.maiorDesperdicio}
              </p>
            </div>
          </div>
        </div>

        {/* Bloco Recomendação */}
        <div className="bg-nova-purple/5 border border-nova-purple/30 p-4 rounded space-y-3">
          <h5 className="text-[11.5px] font-mono font-bold text-nova-purple flex items-center gap-1.5 uppercase tracking-wider border-b border-nova-purple/20 pb-2">
            <span>⚡</span> Recomendações Operacionais
          </h5>
          <ul className="space-y-2 text-xs font-sans text-gray-300 leading-relaxed">
            {diag.recommendations.map((rec, idx) => (
              <li key={idx} className="flex gap-2 items-start">
                <span className="text-nova-cyan font-mono font-extrabold select-none">▶</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* BOTÃO DE SINCRONIZAÇÃO */}
      <div className="bg-black/35 border border-nova-border/80 p-3.5 rounded flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="text-left space-y-1">
          <p className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-nova-neon animate-ping" />
            Sincronização Unilateral dos 12 Nós
          </p>
          <p className="text-[10px] text-gray-400 leading-normal max-w-xl">
            Esta ação preencherá automaticamente as perguntas textuais da Malha (Os 12 Nós) a partir
            das coordenadas lógicas que você configurou acima, permitindo que a Sophira Integrada
            analise o cenário com maior precisão.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5 w-full md:w-auto">
          {syncSuccess && (
            <span className="text-[10px] font-mono font-bold text-nova-cyan animate-pulse bg-nova-cyan/10 border border-nova-cyan/30 px-2.5 py-1 rounded text-center w-full md:w-auto">
              ✓ NÓS ACOPLADOS COM SUCESSO!
            </span>
          )}
          <button
            type="button"
            onClick={handleSyncTravessiaToMalha}
            className={`w-full md:w-auto px-4 py-2 rounded text-xs font-mono font-bold uppercase transition-all tracking-wider cursor-pointer shadow-[0_0_12px_rgba(168,85,247,0.2)] ${
              syncSuccess
                ? "bg-nova-cyan/20 border border-nova-cyan/50 text-white"
                : "bg-nova-purple/30 border border-nova-purple/70 hover:bg-nova-purple/50 text-nova-cyan hover:text-white"
            }`}
          >
            {syncSuccess ? "Sincronizado ✓" : "Sincronizar Nós"}
          </button>
        </div>
      </div>
    </div>
  );
};
