import React from "react";

export type ArchetypeType = "circulo" | "rede" | "relevo" | "dobra";

interface ArchetypeIconProps {
  className?: string;
  size?: number;
  highlight?: boolean;
}

/**
 * 1. CÍRCULO PARA CONTENÇÃO
 * Delimitação, isolamento de impasses, quarentena e preservação de limites sem dispersão.
 */
export const IconCirculoContencao: React.FC<ArchetypeIconProps> = ({ 
  className = "text-nova-purple", 
  size = 24,
  highlight = false 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform ${highlight ? "scale-105" : ""} ${className}`}
    >
      <circle 
        cx="16" 
        cy="16" 
        r="13.5" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeDasharray="4 2.5" 
        className="opacity-70"
      />
      <circle 
        cx="16" 
        cy="16" 
        r="9.5" 
        stroke="currentColor" 
        strokeWidth="1.75" 
      />
      <circle 
        cx="16" 
        cy="16" 
        r="4.5" 
        fill="currentColor" 
        className="opacity-80"
      />
      {/* 4 Pontos cardeais de contenção perimetral */}
      <circle cx="16" cy="2.5" r="1.5" fill="currentColor" />
      <circle cx="16" cy="29.5" r="1.5" fill="currentColor" />
      <circle cx="2.5" cy="16" r="1.5" fill="currentColor" />
      <circle cx="29.5" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
};

/**
 * 2. REDE PARA CONECTIVIDADE
 * Nós relacionais, pontes de fluxo, fixadores de estabilidade e acoplamento (λ).
 */
export const IconRedeConectividade: React.FC<ArchetypeIconProps> = ({ 
  className = "text-nova-cyan", 
  size = 24,
  highlight = false 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform ${highlight ? "scale-105" : ""} ${className}`}
    >
      {/* Arestas de Conexão */}
      <path 
        d="M6 10 L16 5 L26 10 L22 23 L10 23 Z" 
        stroke="currentColor" 
        strokeWidth="1.2" 
        strokeOpacity="0.4" 
      />
      <path 
        d="M16 5 L16 16 L6 10" 
        stroke="currentColor" 
        strokeWidth="1.2" 
        strokeOpacity="0.6" 
      />
      <path 
        d="M26 10 L16 16 L22 23" 
        stroke="currentColor" 
        strokeWidth="1.2" 
        strokeOpacity="0.6" 
      />
      <path 
        d="M16 16 L10 23" 
        stroke="currentColor" 
        strokeWidth="1.2" 
        strokeOpacity="0.6" 
      />

      {/* Nós do Grafo */}
      <circle cx="16" cy="5" r="2.5" fill="currentColor" />
      <circle cx="6" cy="10" r="2.5" fill="currentColor" />
      <circle cx="26" cy="10" r="2.5" fill="currentColor" />
      <circle cx="10" cy="23" r="2.5" fill="currentColor" />
      <circle cx="22" cy="23" r="2.5" fill="currentColor" />
      <circle cx="16" cy="16" r="3.2" fill="currentColor" className="opacity-90" />
    </svg>
  );
};

/**
 * 3. RELEVO PARA CUSTO DE TRAJETÓRIA
 * Curvas de nível topográficas, atrito estrutural (Δ), gradiente (∇) e gasto de energia R ≈ E².
 */
export const IconRelevoCusto: React.FC<ArchetypeIconProps> = ({ 
  className = "text-amber-400", 
  size = 24,
  highlight = false 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform ${highlight ? "scale-105" : ""} ${className}`}
    >
      {/* Curvas de nível / relevo de atrito */}
      <path 
        d="M3 26 Q10 20 16 23 T29 20" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeOpacity="0.35" 
        strokeLinecap="round" 
      />
      <path 
        d="M4 21 Q11 14 17 17 T28 14" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeOpacity="0.6" 
        strokeLinecap="round" 
      />
      <path 
        d="M6 15 Q12 9 17 12 T26 9" 
        stroke="currentColor" 
        strokeWidth="1.75" 
        strokeLinecap="round" 
      />
      <path 
        d="M10 9 Q14 5 18 8 T22 6" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
      />
      {/* Vetor de subida / cume */}
      <circle cx="16" cy="7" r="1.75" fill="currentColor" />
      <path 
        d="M16 28 L16 11 M13.5 13.5 L16 11 L18.5 13.5" 
        stroke="currentColor" 
        strokeWidth="1.2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className="opacity-75"
      />
    </svg>
  );
};

/**
 * 4. DOBRA PARA TRANSFORMAÇÃO
 * Dobra de plano reflexivo, compressão, salto de estado e fechamento reflexivo de segunda ordem (λ').
 */
export const IconDobraTransformacao: React.FC<ArchetypeIconProps> = ({ 
  className = "text-emerald-400", 
  size = 24,
  highlight = false 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform ${highlight ? "scale-105" : ""} ${className}`}
    >
      {/* Faceta superior da dobra */}
      <path 
        d="M4 8 L18 4 L28 10 L14 14 Z" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        fill="currentColor" 
        fillOpacity="0.1" 
      />
      {/* Dobra central / reflexão */}
      <path 
        d="M4 8 L14 14 L14 26 L4 20 Z" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        fill="currentColor" 
        fillOpacity="0.3" 
      />
      {/* Faceta inferior da dobra */}
      <path 
        d="M14 14 L28 10 L28 22 L14 26 Z" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        fill="currentColor" 
        fillOpacity="0.2" 
      />
      {/* Linha de vinco da dobra */}
      <line 
        x1="14" 
        y1="14" 
        x2="14" 
        y2="26" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
      />
      <circle cx="14" cy="14" r="1.5" fill="currentColor" />
    </svg>
  );
};

/**
 * Componente unificado para renderizar o ícone do arquétipo pelo tipo
 */
export const ArchetypeGlyph: React.FC<{
  type: ArchetypeType;
  size?: number;
  className?: string;
}> = ({ type, size = 20, className }) => {
  switch (type) {
    case "circulo":
      return <IconCirculoContencao size={size} className={className || "text-nova-purple"} />;
    case "rede":
      return <IconRedeConectividade size={size} className={className || "text-nova-cyan"} />;
    case "relevo":
      return <IconRelevoCusto size={size} className={className || "text-amber-400"} />;
    case "dobra":
      return <IconDobraTransformacao size={size} className={className || "text-emerald-400"} />;
    default:
      return null;
  }
};

/**
 * Badge compacto com ícone e rótulo intuitivo para cabeçalhos e cards
 */
export const ArchetypeBadge: React.FC<{
  type: ArchetypeType;
  label?: string;
  sublabel?: string;
  size?: "sm" | "md";
}> = ({ type, label, sublabel, size = "sm" }) => {
  const configs: Record<ArchetypeType, {
    title: string;
    sub: string;
    bg: string;
    border: string;
    text: string;
    icon: typeof IconCirculoContencao;
  }> = {
    circulo: {
      title: label || "Contenção",
      sub: sublabel || "Círculo",
      bg: "bg-nova-purple/10",
      border: "border-nova-purple/30",
      text: "text-purple-300",
      icon: IconCirculoContencao
    },
    rede: {
      title: label || "Conectividade",
      sub: sublabel || "Rede",
      bg: "bg-nova-cyan/10",
      border: "border-nova-cyan/30",
      text: "text-nova-cyan",
      icon: IconRedeConectividade
    },
    relevo: {
      title: label || "Custo de Trajetória",
      sub: sublabel || "Relevo",
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
      text: "text-amber-300",
      icon: IconRelevoCusto
    },
    dobra: {
      title: label || "Transformação",
      sub: sublabel || "Dobra",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      text: "text-emerald-300",
      icon: IconDobraTransformacao
    }
  };

  const c = configs[type];
  const IconComp = c.icon;

  if (size === "sm") {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded ${c.bg} border ${c.border} font-mono text-[9px] uppercase tracking-wider ${c.text} shrink-0`}>
        <IconComp size={12} className={c.text} />
        <span className="font-bold">{c.sub}</span>
        <span className="opacity-50">•</span>
        <span className="opacity-90">{c.title}</span>
      </span>
    );
  }

  return (
    <div className={`flex items-center gap-2 px-2.5 py-1 rounded-lg ${c.bg} border ${c.border} ${c.text}`}>
      <IconComp size={16} className={c.text} />
      <div className="flex flex-col text-left leading-none font-mono">
        <span className="text-[10px] font-bold uppercase tracking-wider">{c.sub}: {c.title}</span>
      </div>
    </div>
  );
};

/**
 * Painel Sintético de Arquétipos (Guia Visual de 4 Formas)
 * Permite que a pessoa entenda imediatamente a função de cada área sem ler explicações extensas.
 */
export const ArchetypeVisualGuide: React.FC<{
  onSelectArchetype?: (type: ArchetypeType) => void;
}> = ({ onSelectArchetype }) => {
  const archetypes: Array<{
    type: ArchetypeType;
    shape: string;
    action: string;
    desc: string;
    modules: string;
    color: string;
    border: string;
    bg: string;
    icon: typeof IconCirculoContencao;
  }> = [
    {
      type: "circulo",
      shape: "Círculo",
      action: "Contenção",
      desc: "Delimita, protege e isola impasses sem contaminação sistêmica.",
      modules: "Sala Circular • Esvaziamento do Fosso • Blindagem",
      color: "text-purple-300",
      border: "border-nova-purple/40 hover:border-nova-purple",
      bg: "bg-purple-950/20",
      icon: IconCirculoContencao
    },
    {
      type: "rede",
      shape: "Rede",
      action: "Conectividade",
      desc: "Mapeia nós, pontes de fluxo, fixadores e acoplamento (λ).",
      modules: "Malha dos 12 Pontos • Pontes • Fixadores",
      color: "text-nova-cyan",
      border: "border-nova-cyan/40 hover:border-nova-cyan",
      bg: "bg-cyan-950/20",
      icon: IconRedeConectividade
    },
    {
      type: "relevo",
      shape: "Relevo",
      action: "Custo de Trajetória",
      desc: "Mede o atrito (Δ), gradientes e energia necessária para agir.",
      modules: "Radar Delta • Simulador de Chassi • R ≈ E²",
      color: "text-amber-300",
      border: "border-amber-500/40 hover:border-amber-400",
      bg: "bg-amber-950/20",
      icon: IconRelevoCusto
    },
    {
      type: "dobra",
      shape: "Dobra",
      action: "Transformação",
      desc: "Condensa complexidade e salta para um novo regime de coerência.",
      modules: "Compressor • Lente de Prometheus • Fechamento λ'",
      color: "text-emerald-300",
      border: "border-emerald-500/40 hover:border-emerald-400",
      bg: "bg-emerald-950/20",
      icon: IconDobraTransformacao
    }
  ];

  return (
    <div className="bg-black/40 border border-nova-border/70 rounded-xl p-4 sm:p-5 text-left space-y-3.5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-nova-border/40 pb-2.5">
        <div className="space-y-0.5">
          <span className="text-[10px] font-mono text-nova-cyan uppercase tracking-widest font-bold flex items-center gap-1.5">
            <span>MAPA VISUAL IMEDIATO</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400 font-sans normal-case">Entenda as 4 dinâmicas da interface pelo formato</span>
          </span>
          <h4 className="text-sm font-bold text-white tracking-tight font-display">
            Linguagem Visual das Funções: Círculo, Rede, Relevo e Dobra
          </h4>
        </div>
        <span className="text-[9px] font-mono text-slate-500 bg-white/5 px-2 py-0.5 rounded border border-white/10 self-start sm:self-center">
          SEM NECESSIDADE DE LEITURA EXTENSA
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {archetypes.map((a) => {
          const IconComponent = a.icon;
          return (
            <div
              key={a.type}
              onClick={() => onSelectArchetype && onSelectArchetype(a.type)}
              className={`p-3.5 rounded-lg border ${a.border} ${a.bg} transition-all space-y-2 flex flex-col justify-between ${
                onSelectArchetype ? "cursor-pointer hover:scale-[1.02]" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-black/60 border border-white/10">
                    <IconComponent size={22} className={a.color} />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-white uppercase block leading-tight">
                      {a.shape}
                    </span>
                    <span className={`font-mono text-[10px] font-semibold ${a.color} block uppercase tracking-wide leading-tight`}>
                      {a.action}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-300 font-sans leading-snug">
                {a.desc}
              </p>

              <div className="pt-1.5 border-t border-white/5">
                <span className="text-[8.5px] font-mono text-slate-400 uppercase tracking-wider block">
                  Onde opera:
                </span>
                <span className="text-[9.5px] font-mono text-slate-200 block truncate" title={a.modules}>
                  {a.modules}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
