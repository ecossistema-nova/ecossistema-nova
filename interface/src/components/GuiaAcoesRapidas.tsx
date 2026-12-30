import React from "react";
import { 
  Target, 
  Sliders, 
  Shield, 
  Bot, 
  BookOpen, 
  ArrowRight, 
  Compass,
  ExternalLink,
  Gauge
} from "lucide-react";
import { HelpButton, HelpTopic, HELP_TOPICS } from "./HelpModal";
import { DOI_CANONICO } from "../config/doiConfig";

interface GuiaAcoesRapidasProps {
  onNavigateToTab: (tab: "home" | "modules" | "specialized" | "wiki" | "doi" | "criador" | "interop" | "atlas" | "apoiar") => void;
  onNavigateToStep?: (step: number) => void;
  onOpenSophiraChat: () => void;
  onOpenTelemetry: () => void;
  onScrollToSimulator?: () => void;
  onOpenHelpModal: (topic: HelpTopic) => void;
  onStartTour?: () => void;
}

export const GuiaAcoesRapidas: React.FC<GuiaAcoesRapidasProps> = ({
  onNavigateToTab,
  onNavigateToStep,
  onOpenSophiraChat,
  onOpenTelemetry,
  onScrollToSimulator,
  onOpenHelpModal
}) => {
  const cards = [
    {
      id: "pati_triagem",
      helpKey: "pati",
      title: "Fazer Triagem de Decisão (PATI)",
      tag: "Mais Usado",
      tagColor: "bg-nova-neon/20 text-nova-cyan border-nova-neon/30",
      icon: Target,
      iconColor: "text-nova-cyan",
      borderColor: "hover:border-nova-cyan/80",
      description: "Colapse um impasse confuso em uma regra prática de ação e descubra onde está seu maior atrito.",
      buttonLabel: "Iniciar Triagem PATI",
      action: () => {
        onNavigateToTab("modules");
        if (onNavigateToStep) onNavigateToStep(0);
      }
    },
    {
      id: "simulador_chassi",
      helpKey: "simuladorChassi",
      title: "Simular Chassi & Amortecedores",
      tag: "Anti-Burnout",
      tagColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      icon: Shield,
      iconColor: "text-emerald-400",
      borderColor: "hover:border-emerald-500/80",
      description: "Veja se sua carga de trabalho atual vai estourar seus limites biológicos e ative amortecedores.",
      buttonLabel: "Ajustar Meu Chassi",
      action: () => {
        if (onScrollToSimulator) {
          onScrollToSimulator();
        } else {
          const el = document.getElementById("home_simulator");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    {
      id: "marchas_d8",
      helpKey: "marchasD8",
      title: "Calibrar Marcha Operacional (M1–M8)",
      tag: "Regime",
      tagColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
      icon: Gauge,
      iconColor: "text-nova-purple",
      borderColor: "hover:border-nova-purple/80",
      description: "Descubra qual velocidade usar agora: desde Blindagem (M1) para respirar até Vácuo (M8) para criar.",
      buttonLabel: "Ver Minha Marcha",
      action: () => {
        onOpenTelemetry();
      }
    },
    {
      id: "sophira_chat",
      helpKey: "sophiraBeta",
      title: "Explorar com a Sophira integrada",
      tag: "Nesta interface",
      tagColor: "bg-pink-500/20 text-pink-300 border-pink-500/30",
      icon: Bot,
      iconColor: "text-pink-400",
      borderColor: "hover:border-pink-500/80",
      description: "Consulte a Sophira integrada dentro desta interface para apoio contextual ou acesse a aplicação independente Sophira Beta externa.",
      buttonLabel: "Abrir Sophira integrada",
      action: () => {
        onOpenSophiraChat();
      },
      externalHref: "https://ecossistema-n-o-v-a.ai.studio/",
      externalLabel: "Sophira Beta externa"
    },
    {
      id: "usos_especializados",
      helpKey: "usosEspecializados",
      title: "Os 10 Usos Especializados",
      tag: "Roteiros Prontos",
      tagColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      icon: Sliders,
      iconColor: "text-amber-400",
      borderColor: "hover:border-amber-500/80",
      description: "Modelos pré-configurados para Gestão de Crises, Negociações, Blindagem, Liderança e Produtos.",
      buttonLabel: "Explorar os 10 Usos",
      action: () => {
        onNavigateToTab("specialized");
      }
    },
    {
      id: "acervo_doi",
      helpKey: "acervoDoi",
      title: "Artigo Científico (DOI) & Wiki",
      tag: "Base Formal",
      tagColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
      icon: BookOpen,
      iconColor: "text-cyan-400",
      borderColor: "hover:border-cyan-500/80",
      description: `Acesse o artigo formal registrado no OSF (DOI: ${DOI_CANONICO}) e o dicionário completo.`,
      buttonLabel: "Acessar Artigo & Wiki",
      action: () => {
        onNavigateToTab("doi");
      }
    }
  ];

  return (
    <section className="bg-[#091416]/85 border border-emerald-500/20 rounded-xl p-5 md:p-6 text-left space-y-4">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 font-bold">
              Orientação de Uso Imediato
            </span>
            <HelpButton 
              topicKey="interface_overview" 
              onOpenTopic={onOpenHelpModal}
              title="O que é esta interface e como usá-la?"
            />
          </div>
          <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">
            O que você pode fazer aqui agora
          </h2>
          <p className="text-xs text-slate-300 font-sans">
            Sem complicações teóricas: selecione uma ação prática abaixo ou clique no ícone <span className="font-mono text-emerald-300 font-bold">(?)</span> de qualquer item para entender como usar em 1 minuto.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenHelpModal(HELP_TOPICS.interface_overview)}
          className="self-start sm:self-auto px-3 py-1.5 rounded-lg bg-slate-950/55 border border-emerald-400/35 hover:border-emerald-300 text-emerald-200 hover:text-white transition-colors text-[11px] font-mono font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <span>? Como funciona a interface</span>
        </button>
      </div>

      {/* Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className={`bg-slate-950/50 border border-white/10 ${card.borderColor} rounded-xl p-4 flex flex-col justify-between transition-colors duration-200 hover:bg-slate-900/60 group relative`}
            >
              <div className="space-y-2.5">
                {/* Card Top: Icon, Unboxed Metadata Tag, and Help Button */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`p-1.5 rounded-lg bg-black/40 border border-white/10 ${card.iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10.5px] font-mono font-semibold tracking-wide truncate ${card.iconColor}`}>
                      {card.tag}
                    </span>
                  </div>

                  {/* Contextual "?" button */}
                  <HelpButton 
                    topicKey={card.helpKey} 
                    onOpenTopic={onOpenHelpModal}
                    title={`Como usar: ${card.title}`}
                  />
                </div>

                {/* Card Title & Description */}
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-emerald-200 transition-colors leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[11.5px] text-slate-300 leading-relaxed mt-1 font-sans">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 mt-3 border-t border-white/10 space-y-2">
                <button
                  type="button"
                  onClick={card.action}
                  className="w-full py-2 px-3 rounded-lg bg-emerald-500/15 hover:bg-emerald-400 border border-emerald-400/35 hover:border-emerald-300 text-emerald-50 hover:text-slate-950 font-mono font-bold text-xs transition-colors duration-200 flex items-center justify-between cursor-pointer"
                >
                  <span>{card.buttonLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
                {"externalHref" in card && card.externalHref && (
                  <a
                    href={card.externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-1.5 px-3 rounded-lg bg-black/35 hover:bg-violet-950/35 border border-violet-400/30 hover:border-violet-400 text-purple-200 hover:text-white font-mono text-[11px] font-semibold transition-colors flex items-center justify-between gap-2"
                  >
                    <span>{card.externalLabel}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Acesso direto adicional a camadas complementares */}
      <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-[11px] text-slate-400">
          Outras camadas ativas:
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateToTab("atlas")}
            className="px-3 py-1.5 rounded-lg bg-slate-950/50 hover:bg-amber-950/30 border border-amber-500/30 text-amber-200 hover:text-white text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>Explorar Atlas (50 Pontos)</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateToTab("interop")}
            className="px-3 py-1.5 rounded-lg bg-slate-950/50 hover:bg-cyan-950/30 border border-cyan-500/30 text-nova-cyan hover:text-white text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Bot className="w-3.5 h-3.5 text-nova-cyan" />
            <span>Aplicações Computacionais & API</span>
          </button>
        </div>
      </div>
    </section>
  );
};
