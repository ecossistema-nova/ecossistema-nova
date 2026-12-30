import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Anchor, Eye, Sparkles, Sliders, Activity, Info, ChevronDown, ChevronUp } from "lucide-react";
import { HelpButton } from "./HelpModal";

interface ModuloPrometheusProps {
  simHabilidade: "c1" | "c2" | "c3" | "c4";
  simEspontaneidade: number;
  simErro: number;
  simAmortecedores: string[];
  simMassaBase?: "baixa" | "media" | "alta";
  simLambdaCoerencia?: number;
  simLambdaAncoragem?: number;
}

export const ModuloPrometheus: React.FC<ModuloPrometheusProps> = ({
  simHabilidade,
  simEspontaneidade,
  simErro,
  simAmortecedores,
  simMassaBase = "media",
  simLambdaCoerencia = 7,
}) => {
  const [activeLens, setActiveLens] = useState<"prometheus" | "cmr">("prometheus");
  const [showExplanation, setShowExplanation] = useState(false);
  const [showTechnicalModel, setShowTechnicalModel] = useState(false);

  // M0 — Massa de Base (Fundo Inalterável)
  const m0Val = simMassaBase === "baixa" ? 1.5 : simMassaBase === "media" ? 3.0 : 5.0;

  // M — Massa Convertida Operacional (Sustentada por Protocolos e Filtros)
  const c2 = simHabilidade === "c1" ? 1.0 : simHabilidade === "c2" ? 4.0 : simHabilidade === "c3" ? 9.0 : 16.0;
  const mVal = simHabilidade === "c1" ? 1.0 : simHabilidade === "c2" ? 2.0 : simHabilidade === "c3" ? 3.5 : 5.0;
  
  // Total Effective Mass = M0 + M
  const mTotal = m0Val + mVal;
  const mc2 = mTotal * c2; // (M0 + M)·c²

  // Curvatura Gravitacional Informacional: θ = (4 * mTotal·c²) / λ
  const lambda = Math.max(0.1, simEspontaneidade);
  const thetaCurvatura = (4 * mc2) / lambda;

  // Coerência do Sistema C harmonizada com o Simulador de Chassi (mesmos parâmetros sim*)
  const totalDampeners = simAmortecedores.length;
  const coerenciaSistema = Math.min(1.0, 0.35 + totalDampeners * 0.10 + (simLambdaCoerencia / 10) * 0.25);
  const isCoerenciaSustentada = coerenciaSistema >= 0.75;

  // Navio de Prometheus Structural Integrity
  const taxaSubstituicaoTabuas = Math.min(100, 20 + totalDampeners * 12 + simErro * 3);
  const integridadeEstrutural = Math.min(
    100,
    Math.max(
      10,
      100 - Math.abs(50 - taxaSubstituicaoTabuas) * 1.3 - (simHabilidade === "c4" && totalDampeners < 4 ? 25 : 0)
    )
  );

  // Dynamic SVG warp calculations
  // We want to bend a light ray based on θ.
  // We will draw a path from left (x=10, y=75) to right (x=290, y=75), curving downwards.
  // The gravity well center is at (150, 75).
  // The deflection is proportional to thetaCurvatura. Let's clamp the visual deflection.
  const visualDeflection = Math.min(65, (thetaCurvatura / 120) * 12 + 2); // Pixels deflected
  const centralMassRadius = Math.min(24, 6 + (mc2 / 80) * 16); // Radius of the gravity well

  return (
    <div className="bg-gradient-to-b from-[#0b101d]/85 to-[#060911] border border-violet-500/30 rounded-xl p-5 mt-2 space-y-5 text-left font-mono relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-nova-purple/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-nova-cyan/5 rounded-full blur-[60px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-violet-500/20 pb-4 relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Anchor className="w-4 h-4 text-nova-purple shrink-0" />
              <span>Relatividade Coerente: Navio de Prometheus & Lentes Gravitacionais</span>
            </h3>
            <HelpButton 
              topicKey="lentesPrometheus" 
              title="O que são as Lentes Gravitacionais e o Navio de Prometheus?"
            />
            <button 
              onClick={() => setShowExplanation(!showExplanation)}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              title="Como ler as métricas?"
            >
              <Info className="w-4 h-4 text-nova-cyan" />
            </button>
          </div>
          <p className="text-[10px] text-slate-400 font-sans">
            Correlação causal direta entre <strong className="text-nova-cyan">Massa Simbólica (m)</strong>, <strong className="text-nova-neon">Custos Quadráticos (c²)</strong> e a <strong className="text-pink-400">Distorção Geométrica (θ)</strong> da atenção.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded border border-white/10 text-[9px] text-gray-400">
            <Activity className="w-3.5 h-3.5 text-nova-purple" />
            <span>Massa Coerente: </span>
            <span className="text-white font-bold">{(mc2).toFixed(1)} m·c²</span>
          </div>
        </div>
      </div>

      {/* Interactive Explanation Box */}
      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-nova-purple/10 border border-nova-purple/30 rounded-lg p-3 text-[10px] text-slate-300 font-sans leading-relaxed overflow-hidden space-y-2"
          >
            <p>
              ⚓ <strong>O Axioma do Navio de Prometheus:</strong> Afirma que suas tarefas diárias, e-mails, metas imediatas e ferramentas mudam continuamente (como as tábuas de um navio trocado em alto mar). O que mantém sua identidade e eficiência é a sua <strong>Invariante Estrutural</strong>. Ela é governada pela sua Massa Simbólica de chassi (<span className="text-nova-cyan font-bold">m</span>) multiplicada pelo custo de habilidade cognitiva (<span className="text-nova-neon font-bold">c²</span>).
            </p>
            <p>
              👁️ <strong>Lentes Gravitacionais Informacionais:</strong> Sua energia livre acumulada (<span className="text-white font-bold">m·c²</span>) funciona como um campo de gravidade. Quanto maior a massa, mais ela curva e refrata a trajetória da sua atenção útil. A espontaneidade (<span className="text-nova-cyan font-bold">λ</span>) atua dissipando essa rigidez, impedindo que a atenção seja completamente aprisionada.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 relative z-10">
        
        {/* Left Column: Navio de Prometheus Simulator */}
        <div className="lg:col-span-6 space-y-4 bg-black/50 p-4 rounded-lg border border-nova-border/20 hover:border-nova-purple/30 transition-all duration-300 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded bg-nova-neon/10 border border-nova-neon/20">
                  <Anchor className="w-3.5 h-3.5 text-nova-neon" />
                </span>
                <div>
                  <h4 className="text-[11px] font-bold text-white uppercase">Diagrama de Invariância</h4>
                  <span className="text-[8px] text-slate-500 block">Substituição de Tábuas sob Arrasto Constante</span>
                </div>
              </div>
              <span className="text-[8.5px] bg-white/5 px-2 py-0.5 rounded border border-white/10 text-nova-cyan font-bold uppercase">
                {simHabilidade.toUpperCase()} Chassi
              </span>
            </div>

            {/* Ship Hull SVG Animation */}
            <div className="bg-black/80 h-32 rounded-lg border border-white/5 flex items-center justify-center relative overflow-hidden group">
              
              {/* Space Grid Background */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e1b4b_0.5px,transparent_0.5px)] [background-size:12px_12px] opacity-30" />
              
              {/* Water/Noise Waves in BG */}
              <div className="absolute bottom-0 inset-x-0 h-8 opacity-20 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 300 30" preserveAspectRatio="none">
                  <path 
                    d="M 0 15 Q 75 5, 150 15 T 300 15 L 300 30 L 0 30 Z" 
                    fill="url(#wave-gradient)"
                  />
                  <defs>
                    <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#00f2fe" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Ship Model */}
              <svg className="w-56 h-24 relative z-10" viewBox="0 0 200 100">
                {/* Ship Core (Chassis backbone) */}
                <line 
                  x1="30" y1="65" x2="170" y2="65" 
                  stroke={integridadeEstrutural > 50 ? "#00f2fe" : "#ec4899"} 
                  strokeWidth="2.5" 
                  strokeDasharray="4,2"
                  className="animate-pulse"
                />
                
                {/* Static Keel */}
                <path 
                  d="M 25,65 L 175,65 Q 160,85 100,85 Q 40,85 25,65 Z" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.08)" 
                  strokeWidth="1.5"
                />

                {/* 5 Modular Planks (The Replacement Timbers) */}
                {/* Plank 1 (Bow) */}
                <motion.path
                  d="M 135,62 L 170,62 L 155,75 L 125,75 Z"
                  fill={simAmortecedores.includes("descanso") ? "rgba(0, 242, 254, 0.25)" : "rgba(255,255,255,0.05)"}
                  stroke={simAmortecedores.includes("descanso") ? "#00f2fe" : "rgba(255,255,255,0.15)"}
                  strokeWidth="1"
                  animate={{ 
                    opacity: [0.7, 1, 0.7], 
                    y: simErro > 8 ? [0, -1, 0] : 0 
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* Plank 2 (Mid-Bow) */}
                <motion.path
                  d="M 95,62 L 132,62 L 122,75 L 85,75 Z"
                  fill={simAmortecedores.includes("regras_claras") ? "rgba(168, 85, 247, 0.25)" : "rgba(255,255,255,0.05)"}
                  stroke={simAmortecedores.includes("regras_claras") ? "#a855f7" : "rgba(255,255,255,0.15)"}
                  strokeWidth="1"
                  animate={{ 
                    opacity: [0.8, 0.4, 0.8],
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                />

                {/* Plank 3 (Mid-Stern) */}
                <motion.path
                  d="M 55,62 L 92,62 L 82,75 L 45,75 Z"
                  fill={simAmortecedores.includes("limites_claros") ? "rgba(236, 72, 153, 0.25)" : "rgba(255,255,255,0.05)"}
                  stroke={simAmortecedores.includes("limites_claros") ? "#ec4899" : "rgba(255,255,255,0.15)"}
                  strokeWidth="1"
                  animate={{ 
                    opacity: [0.6, 0.9, 0.6],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                />

                {/* Plank 4 (Stern) */}
                <motion.path
                  d="M 25,62 L 52,62 L 42,75 L 20,75 Z"
                  fill={simAmortecedores.includes("redundancia") ? "rgba(0, 242, 254, 0.25)" : "rgba(255,255,255,0.05)"}
                  stroke={simAmortecedores.includes("redundancia") ? "#00f2fe" : "rgba(255,255,255,0.15)"}
                  strokeWidth="1"
                  animate={{ 
                    opacity: [0.9, 0.7, 0.9],
                  }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />

                {/* Floating Sail (Soberania / Metas) */}
                <motion.path
                  d="M 100,15 L 140,55 L 100,58 Z"
                  fill="url(#sail-grad)"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1"
                  animate={{ 
                    skewX: simEspontaneidade > 10 ? [-2, 2, -2] : [-0.5, 0.5, -0.5],
                    y: [0, -1.5, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                
                {/* Floating Sail 2 */}
                <motion.path
                  d="M 100,18 L 75,50 L 100,53 Z"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                  animate={{ 
                    skewX: simEspontaneidade > 10 ? [-3, 3, -3] : [-1, 1, -1],
                  }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Mast */}
                <line x1="100" y1="15" x2="100" y2="65" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.4" />

                {/* Rotatividade Sparkles representing Timber exchange (determinístico) */}
                <AnimatePresence>
                  {taxaSubstituicaoTabuas > 30 && (
                    <circle 
                      cx={60 + ((taxaSubstituicaoTabuas * 7) % 80)} 
                      cy={66 + ((taxaSubstituicaoTabuas * 3) % 7)} 
                      r="1.5" 
                      fill="#00f2fe" 
                      className="animate-ping"
                    />
                  )}
                </AnimatePresence>

                <defs>
                  <linearGradient id="sail-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Float HUD details inside image */}
              <div className="absolute top-2 left-2 text-[8px] bg-black/60 px-1.5 py-0.5 rounded border border-white/5 text-gray-400">
                Modelo R: <span className="text-white font-bold">Lente Ativa</span>
              </div>
              <div className="absolute top-2 right-2 text-[8px] bg-black/60 px-1.5 py-0.5 rounded border border-white/5 text-gray-400">
                Rotatividade: <span className="text-nova-purple font-bold">{taxaSubstituicaoTabuas}%</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
              As tábuas estruturais brilham em neon de acordo com seus <strong className="text-nova-cyan">Amortecedores</strong> táticos ativos. Se a rotatividade exceder o suporte, a integridade cai.
            </p>

            {/* Ship Stats Dashboard */}
            <div className="grid grid-cols-2 gap-2 text-[10px] bg-black/40 p-2.5 rounded border border-white/5 font-mono">
              <div>
                <span className="text-[8px] text-slate-500 uppercase block">M₀ (Massa de Base - Fundo)</span>
                <span className="text-amber-400 font-bold">{m0Val.toFixed(1)} M₀ ({simMassaBase.toUpperCase()})</span>
              </div>
              <div>
                <span className="text-[8px] text-slate-500 uppercase block">M (Massa Convertida Operacional)</span>
                <span className="text-white font-bold">{mVal.toFixed(1)} M</span>
              </div>
              <div>
                <span className="text-[8px] text-slate-500 uppercase block">Custo Biológico (c²)</span>
                <span className="text-nova-neon font-bold">{c2.toFixed(1)} (Nível {simHabilidade.toUpperCase()})</span>
              </div>
              <div>
                <span className="text-[8px] text-slate-500 uppercase block">Coerência do Chassi (C)</span>
                <span className={`font-bold ${isCoerenciaSustentada ? "text-emerald-400" : "text-amber-400"}`}>
                  {coerenciaSistema.toFixed(2)} {isCoerenciaSustentada ? "(C ≥ 0,75)" : "(C < 0,75)"}
                </span>
              </div>
              <div className="col-span-2 border-t border-white/5 pt-1.5 mt-1 flex justify-between items-center">
                <span className="text-slate-400 text-[9px]">Índice modelado R = C · (M₀+M)c² + Δ_sim/10:</span>
                <span className="text-nova-cyan font-bold text-xs">
                  {(coerenciaSistema * mc2 + (simErro/10)).toFixed(1)} u.R
                </span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-[9px] text-slate-400 font-bold uppercase">
              <span>Coerência Estrutural do Navio:</span>
              <span className={integridadeEstrutural > 75 ? "text-emerald-400" : integridadeEstrutural > 45 ? "text-yellow-400" : "text-rose-500"}>
                {integridadeEstrutural.toFixed(0)}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-900 rounded overflow-hidden border border-white/5">
              <motion.div 
                className={`h-full transition-all duration-500 ${
                  integridadeEstrutural > 75 ? "bg-emerald-400" : integridadeEstrutural > 45 ? "bg-yellow-400" : "bg-rose-500"
                }`}
                animate={{ width: `${integridadeEstrutural}%` }}
              />
            </div>
            <p className="text-[8.5px] text-slate-400 font-sans italic leading-tight">
              {simHabilidade === "c1" && "Chassi operacional elementar. Alta capacidade de adaptação local, mas sem lastro protetor profundo."}
              {simHabilidade === "c2" && "Chassi simbólico-relacionado. As tábuas representam compromissos sociais bem distribuídos."}
              {simHabilidade === "c3" && "Chassi reflexivo denso. O chassi resiste a grandes cargas existenciais através de rotinas lógicas."}
              {simHabilidade === "c4" && "Chassi estrutural soberano. Rigidez e inércia máximas. Exige blindagem ativa de amortecimento."}
            </p>
          </div>
        </div>

        {/* Right Column: Lentes Gravitacionais Warp Field */}
        <div className="lg:col-span-6 space-y-4 bg-black/50 p-4 rounded-lg border border-nova-border/20 hover:border-pink-500/30 transition-all duration-300 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded bg-nova-purple/10 border border-nova-purple/20">
                  <Eye className="w-3.5 h-3.5 text-nova-purple" />
                </span>
                <div>
                  <h4 className="text-[11px] font-bold text-white uppercase">Distorção Espaço-Atenção</h4>
                  <span className="text-[8px] text-slate-500 block">Distorção Geométrica do Campo de Foco</span>
                </div>
              </div>

              {/* Lens Selector */}
              <div className="flex bg-black/60 p-0.5 rounded border border-white/10 text-[8.5px] font-mono">
                <button
                  onClick={() => setActiveLens("prometheus")}
                  className={`px-2 py-0.5 rounded transition-all cursor-pointer ${activeLens === "prometheus" ? "bg-nova-purple text-white font-bold" : "text-slate-400 hover:text-white"}`}
                >
                  Prometheus
                </button>
                <button
                  onClick={() => setActiveLens("cmr")}
                  className={`px-2 py-0.5 rounded transition-all cursor-pointer ${activeLens === "cmr" ? "bg-nova-purple text-white font-bold" : "text-slate-400 hover:text-white"}`}
                >
                  CMR
                </button>
              </div>
            </div>

            {/* Interactive Gravity Well SVG */}
            <div className="bg-black/80 h-32 rounded-lg border border-white/5 flex items-center justify-center relative overflow-hidden group">
              
              {/* Space-time Grid with Warp Distortion */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 150">
                {/* We can draw 6 warp grid lines to visualize gravitational bending */}
                {/* Horizontal deformed lines */}
                <path 
                  d={`M 10,25 Q 150,${25 + visualDeflection * 0.1}, 290,25`} 
                  fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" 
                />
                <path 
                  d={`M 10,50 Q 150,${50 + visualDeflection * 0.4}, 290,50`} 
                  fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" 
                />
                <path 
                  d={`M 10,100 Q 150,${100 - visualDeflection * 0.4}, 290,100`} 
                  fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" 
                />
                <path 
                  d={`M 10,125 Q 150,${125 - visualDeflection * 0.1}, 290,125`} 
                  fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" 
                />

                {/* Vertical deformed lines */}
                <path 
                  d={`M 50,10 Q ${50 + visualDeflection * 0.3},75, 50,140`} 
                  fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" 
                />
                <path 
                  d={`M 100,10 Q ${100 + visualDeflection * 0.6},75, 100,140`} 
                  fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" 
                />
                <path 
                  d={`M 200,10 Q ${200 - visualDeflection * 0.6},75, 200,140`} 
                  fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" 
                />
                <path 
                  d={`M 250,10 Q ${250 - visualDeflection * 0.3},75, 250,140`} 
                  fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" 
                />

                {/* Central Gravity Well: Massa Simbólica (mc²) */}
                <circle 
                  cx="150" cy="75" 
                  r={centralMassRadius} 
                  fill="url(#gravity-glow)" 
                  className="animate-pulse"
                />
                <circle 
                  cx="150" cy="75" 
                  r={Math.max(2, centralMassRadius * 0.4)} 
                  fill="#000000" 
                  stroke="#a855f7" 
                  strokeWidth="1.5"
                />

                {/* Laser Attention Ray bending around gravity well */}
                <motion.path
                  d={`M 10,75 Q 150,${75 + visualDeflection}, 290,${75 + visualDeflection * 1.8}`}
                  fill="none"
                  stroke={activeLens === "prometheus" ? "#00f2fe" : "#ec4899"}
                  strokeWidth="2"
                  animate={{ 
                    strokeDasharray: ["6,4", "12,8", "6,4"],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />

                {/* Moving Photons/Attention units along the path */}
                <motion.circle
                  r="3.5"
                  fill={activeLens === "prometheus" ? "#00f2fe" : "#ec4899"}
                  className="shadow-glow"
                  animate={{
                    cx: [10, 150, 290],
                    cy: [75, 75 + visualDeflection, 75 + visualDeflection * 1.8]
                  }}
                  transition={{ 
                    duration: 2.2, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                />

                {/* SVG Definitions */}
                <defs>
                  <radialGradient id="gravity-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
                    <stop offset="60%" stopColor="#ec4899" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Labels inside the map */}
                <text x="150" y="35" fill="rgba(255,255,255,0.4)" fontSize="7" textAnchor="middle" fontFamily="monospace">
                  MASSA SIMBÓLICA (m·c²)
                </text>
                <text x="50" y="125" fill={activeLens === "prometheus" ? "#00f2fe" : "#ec4899"} fontSize="6.5" opacity="0.7" fontFamily="monospace">
                  REFRACÇÃO: θ = {thetaCurvatura.toFixed(1)} Rad
                </text>
              </svg>

              <div className="absolute bottom-2 right-2 text-[8px] bg-black/60 px-1.5 py-0.5 rounded border border-white/5 text-gray-400">
                λ (Espontaneidade): <span className="text-nova-cyan font-bold">{simEspontaneidade}</span>
              </div>
            </div>

            {/* Curvatura Metric Display */}
            <div className="bg-black/60 p-3 rounded-lg border border-nova-purple/20 space-y-1.5">
              <div className="flex justify-between items-center text-[9.5px]">
                <span className="text-slate-400 uppercase font-bold">Fator de Curvatura (θ = 4·mc² / λ):</span>
                <span className="text-nova-neon font-bold text-xs">{thetaCurvatura.toFixed(1)} Rad</span>
              </div>
              <div className="w-full h-1 bg-slate-950 rounded overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-nova-cyan via-nova-purple to-pink-500"
                  animate={{ width: `${Math.min(100, (thetaCurvatura / 640) * 100)}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="text-[8px] text-slate-500 leading-tight">
                A espontaneidade (<span className="text-nova-cyan font-bold">λ</span>) atua dissipando a curvatura. Massa simbólica alta (<span className="text-nova-neon font-bold">m·c²</span>) com espontaneidade nula (<span className="text-nova-cyan">λ ≈ 0</span>) colapsa a atenção em rigidez.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {activeLens === "prometheus" ? (
                <motion.div
                  key="prometheus"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2 text-[10px]"
                >
                  <div className="flex items-center gap-1 text-nova-cyan font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>LENTE: PEDRA DE PROMETHEUS [R(t)]</span>
                  </div>
                  <p className="text-[9.5px] text-slate-400 font-sans leading-snug">
                    Foca na <strong>transformação contínua</strong>. Curva a trajetória da sua atenção diária para ver o que permanece idêntico à medida que as ferramentas e tarefas mudam de forma.
                  </p>
                  <div className="bg-black/30 p-2 rounded border border-white/5 text-[9px] text-slate-300">
                    <span className="text-nova-neon font-bold">Efeito da Massa m·c² na Lente:</span> 
                    <span className="block mt-1 font-sans">
                      A densidade de {mc2.toFixed(0)} unidades de energia estende o seu horizonte de continuidade para planejar ramificações complexas sem ruídos de arrasto.
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="cmr"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2 text-[10px]"
                >
                  <div className="flex items-center gap-1 text-nova-purple font-bold">
                    <Sliders className="w-3.5 h-3.5 animate-pulse" />
                    <span>LENTE: COMPATIBILIDADE MÉTRICA RESSONANTE [Δ]</span>
                  </div>
                  <p className="text-[9.5px] text-slate-400 font-sans leading-snug">
                    Foca na <strong>reorganização interna sob atrito</strong>. Revela a sua elasticidade operacional diária ao processar e transformar o erro biológico (Δ) em inteligência de arquitetura.
                  </p>
                  <div className="bg-black/30 p-2 rounded border border-white/5 text-[9px] text-slate-300">
                    <span className="text-nova-purple font-bold">Efeito da Massa m·c² na Lente:</span> 
                    <span className="block mt-1 font-sans">
                      Distorce e desacelera o tempo de reação, permitindo filtrar e amortecer os erros operacionais antes que eles alcancem os barramentos biofísicos sensíveis.
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="bg-nova-purple/10 border border-nova-purple/30 p-2.5 rounded text-[8.5px] text-slate-400 mt-2">
            <span className="text-white font-bold block uppercase mb-0.5">Sinergia Gravitacional Ativa</span>
            <span>
              {totalDampeners >= 3 
                ? "Seus amortecedores elevam a estabilidade operacional (∇), reduzindo tensão simbólica no chassi modelado." 
                : "Poucos amortecedores ativos. A densidade configurada pode tensionar as margens do chassi modelado."
              }
            </span>
          </div>
        </div>

      </div>

      {/* Camada Técnica Expansível: Fórmulas, Escalas e Limites de Validade */}
      <div className="relative z-10 border-t border-violet-500/20 pt-3">
        <button
          type="button"
          aria-expanded={showTechnicalModel}
          onClick={() => setShowTechnicalModel((v) => !v)}
          className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-black/50 hover:bg-violet-950/30 border border-white/10 hover:border-violet-400/40 text-[11px] font-mono text-slate-300 hover:text-white flex items-center justify-between gap-2 cursor-pointer transition-colors"
        >
          <span>
            {showTechnicalModel
              ? "Ocultar detalhes técnicos, fórmulas e limites deste modelo"
              : "Ver cálculo, fórmulas e limites desta modelagem (C, θ, R_mod)"}
          </span>
          {showTechnicalModel ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
        </button>

        {showTechnicalModel && (
          <div className="mt-2.5 p-3.5 rounded-lg bg-black/60 border border-white/10 text-[10.5px] font-sans text-slate-300 space-y-2 leading-relaxed">
            <div className="font-mono text-nova-cyan font-bold uppercase text-[10px]">
              Natureza: Modelagem simbólica heurística (compartilha os parâmetros do Simulador de Chassi)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[10px] bg-slate-950/70 p-2.5 rounded border border-white/5">
              <div>• Massa total: (M₀ + M) = ({m0Val.toFixed(1)} + {mVal.toFixed(1)}) = {mTotal.toFixed(1)}</div>
              <div>• Energia simbólica: (M₀ + M)·c² = {mc2.toFixed(1)} u.</div>
              <div>• Coerência C (compartilhada c/ Chassi): 0,35 + 0,10·amortecedores + 0,25·(λ_coe/10) = {coerenciaSistema.toFixed(2)}</div>
              <div>• Curvatura simbólica: θ = 4·(M₀+M)·c² / máx(0,1; λ_int) = {thetaCurvatura.toFixed(1)} u.θ</div>
              <div>• Rotatividade de tábuas: mín(100; 20 + 12·amortecedores + 3·Δ_sim) = {taxaSubstituicaoTabuas}%</div>
              <div>• Índice R_mod: C·(M₀+M)·c² + Δ_sim/10 = {(coerenciaSistema * mc2 + simErro / 10).toFixed(1)} u.R</div>
            </div>
            <p className="text-slate-400">
              <strong className="text-slate-200">Condições e limites:</strong> Os símbolos <span className="font-mono">u.R</span> e <span className="font-mono">Rad</span> aqui são escalas visuais internas da Lente de Prometheus / CMR, sem equivalência com medições físicas laboratoriais (não usa elétron-volt real). A coerência exibida ({coerenciaSistema.toFixed(2)}) está alinhada ao Simulador de Chassi e é distinta da Coerência Estrutural dos Módulos 1–5.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
