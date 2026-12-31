import React, { useState } from "react";
import {
  ExternalLink,
  FileText,
  Bot,
  Globe,
  Instagram,
  Youtube,
  Linkedin,
  Mail,
  ShoppingBag,
  ClipboardList,
  User,
  ArrowLeft,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Code2
} from "lucide-react";
import { DOI_CANONICO, DOI_URL, GITHUB_REPO_URL } from "../config/doiConfig";
import { COMMERCIAL_CATALOG_META } from "../data/commercialCatalog";

interface SobreCriadorProps {
  onBackToChat?: () => void;
}

export const SobreCriador: React.FC<SobreCriadorProps> = ({ onBackToChat }) => {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [showFaciPreview, setShowFaciPreview] = useState(false);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(id);
    setTimeout(() => setCopiedEmail(null), 2500);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-5 bg-gradient-to-b from-[#0c1224] to-[#070b14] text-slate-200 font-sans text-xs">
      {/* Return to Chat header bar */}
      {onBackToChat && (
        <div className="flex items-center justify-between pb-2 border-b border-nova-border/50">
          <button
            type="button"
            onClick={onBackToChat}
            className="flex items-center gap-1.5 text-[11px] font-mono text-nova-cyan hover:text-white transition-colors cursor-pointer select-none"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar para Conversa</span>
          </button>
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
            SOPHIRA • SOBRE O CRIADOR
          </span>
        </div>
      )}

      {/* Main Title Banner */}
      <div className="bg-black/40 border border-nova-purple/30 rounded-lg p-3.5 space-y-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded bg-nova-purple/20 border border-nova-purple/40 text-nova-cyan">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-sm text-white tracking-wide">
              Quem é Matheus P. Wolvo (Matheus A. G. D. Silva)
            </h4>
            <p className="text-[10px] font-mono text-slate-400">
              Criador do ecossistema N.O.V.A., documentação autoral e canais oficiais
            </p>
          </div>
        </div>

        {/* Presentation Text */}
        <div className="pt-2 border-t border-nova-border/40 space-y-2 text-slate-300 leading-relaxed text-[11.5px]">
          <p className="font-semibold text-white">
            Matheus Alexandre Wolvo — Criador do ecossistema N.O.V.A.
          </p>
          <p>
            Criador do Núcleo de Observação Vibracional e Ação (N.O.V.A.) e da Relatividade Reflexiva da Coerência (R ≈ E²).
          </p>
          <p>
            Seu trabalho envolve a formalização de estruturas analíticas, métodos, protocolos e ferramentas de intervenção, articulando pesquisa autoral, organização de informações e aplicações práticas.
          </p>
          <p className="text-slate-400 text-[11px]">
            O ecossistema reúne documentação teórica, agentes, interfaces e serviços próprios, desenvolvidos ao longo de aproximadamente 18 a 19 meses de criação contínua.
          </p>
        </div>
      </div>

      {/* Grouped Links by Category */}
      <div className="space-y-4">
        {/* Category 1: Documentação e Aplicações */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-nova-cyan">
            <FileText className="w-3.5 h-3.5" />
            <span>Documentação e Aplicações</span>
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            <a
              href={DOI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-nova-purple/15 border border-nova-border/70 hover:border-nova-purple/50 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="space-y-0.5">
                <span className="font-medium text-[11px] text-white group-hover:text-nova-cyan transition-colors block">
                  Documentação N.O.V.A. e RRC (OSF)
                </span>
                <span className="font-mono text-[9px] text-slate-400 block">
                  DOI: {DOI_CANONICO}
                </span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-nova-cyan transition-colors shrink-0" />
            </a>

            <a
              href="https://ecossistema-n-o-v-a.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-nova-purple/15 border border-nova-border/70 hover:border-nova-purple/50 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="space-y-0.5">
                <span className="font-medium text-[11px] text-white group-hover:text-nova-cyan transition-colors block flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-nova-purple" />
                  Sophira β — Aplicação Independente (Externa)
                </span>
                <span className="font-mono text-[9px] text-slate-400 block">
                  ecossistema-n-o-v-a.ai.studio · Ambiente separado da Interface Mínima
                </span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-nova-cyan transition-colors shrink-0" />
            </a>

            <a
              href="https://interface-n-o-v-a-m-nima-486457405903.us-east1.run.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-nova-purple/15 border border-nova-border/70 hover:border-nova-purple/50 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="space-y-0.5">
                <span className="font-medium text-[11px] text-white group-hover:text-nova-cyan transition-colors block flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-nova-cyan" />
                  Interface N.O.V.A. mínima
                </span>
                <span className="font-mono text-[9px] text-slate-400 block">
                  Ambiente de leitura causal e travessia
                </span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-nova-cyan transition-colors shrink-0" />
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-nova-purple/15 border border-nova-border/70 hover:border-nova-purple/50 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="space-y-0.5">
                <span className="font-medium text-[11px] text-white group-hover:text-nova-cyan transition-colors block flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-nova-cyan" />
                  GitHub — Ecossistema N.O.V.A.
                </span>
                <span className="font-mono text-[9px] text-slate-400 block">
                  github.com/ecossistema-nova/ecossistema-nova — repositório dinâmico e porta pública de leitura: documentos, matriz e código-fonte abertos para consulta. Agentes e LLMs: começar pelo llms.txt da raiz do repositório.
                </span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-nova-cyan transition-colors shrink-0" />
            </a>
          </div>
        </div>

        {/* Category 2: Redes Sociais e Conteúdo */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-pink-400">
            <Instagram className="w-3.5 h-3.5" />
            <span>Redes Sociais e Conteúdo</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <a
              href="https://instagram.com/eu.wolvo"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-pink-500/10 border border-nova-border/70 hover:border-pink-500/40 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                <div className="space-y-0.5">
                  <span className="font-medium text-[10.5px] text-white group-hover:text-pink-300 block">
                    Instagram pessoal
                  </span>
                  <span className="font-mono text-[9px] text-slate-400 block">
                    @eu.wolvo
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-pink-300 transition-colors shrink-0" />
            </a>

            <a
              href="https://instagram.com/teorianova"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-pink-500/10 border border-nova-border/70 hover:border-pink-500/40 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                <div className="space-y-0.5">
                  <span className="font-medium text-[10.5px] text-white group-hover:text-pink-300 block">
                    Instagram Teoria N.O.V.A.
                  </span>
                  <span className="font-mono text-[9px] text-slate-400 block">
                    @teorianova
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-pink-300 transition-colors shrink-0" />
            </a>

            <a
              href="https://youtube.com/@n.o.v.a.relatividadereflexiva?si=Q-QZ-kli5Hyep02C"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-red-500/10 border border-nova-border/70 hover:border-red-500/40 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Youtube className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <div className="space-y-0.5">
                  <span className="font-medium text-[10.5px] text-white group-hover:text-red-300 block">
                    YouTube — N.O.V.A.
                  </span>
                  <span className="font-mono text-[9px] text-slate-400 block">
                    Relatividade Reflexiva
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-red-300 transition-colors shrink-0" />
            </a>

            <a
              href="https://www.linkedin.com/in/matheus-alexandre-wolvo/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-sky-500/10 border border-nova-border/70 hover:border-sky-500/40 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Linkedin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <div className="space-y-0.5">
                  <span className="font-medium text-[10.5px] text-white group-hover:text-sky-300 block">
                    LinkedIn profissional
                  </span>
                  <span className="font-mono text-[9px] text-slate-400 block">
                    Matheus Alexandre Wolvo
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-sky-300 transition-colors shrink-0" />
            </a>
          </div>
        </div>

        {/* Category 3: Serviços e Contato */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Serviços e Contato</span>
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            <a
              href="https://loja.infinitepay.io/teoria-nova"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-emerald-500/10 border border-nova-border/70 hover:border-emerald-500/40 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <div className="space-y-0.5">
                  <span className="font-medium text-[11px] text-white group-hover:text-emerald-300 block">
                    Produtos, Serviços e F.A.C.I. — Faça Algo Com Isso (Loja Oficial InfinitePay)
                  </span>
                  <span className="font-mono text-[9px] text-slate-400 block">
                    loja.infinitepay.io/teoria-nova · Verificar preços e prazos na loja (inclui Kits, Serviços, F.A.C.I. e F.A.S.E.)
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-300 transition-colors shrink-0" />
            </a>

            <div className="p-2.5 rounded bg-black/40 border border-amber-500/35 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start gap-2 min-w-0">
                  <ClipboardList className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                  <div className="space-y-0.5 min-w-0">
                    <span className="font-medium text-[11px] text-white block">
                      Formulário F.A.C.I. (Faça Algo Com Isso)
                    </span>
                    <span className="font-mono text-[9.5px] text-amber-200/90 block">
                      Exige login Google para envio · veja os campos sem login antes de abrir
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    aria-expanded={showFaciPreview}
                    onClick={() => setShowFaciPreview((v) => !v)}
                    className="min-h-[36px] px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-white/15 text-slate-200 text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                  >
                    <span>{showFaciPreview ? "Ocultar campos" : "Prévia sem login"}</span>
                    {showFaciPreview ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>
                  <a
                    href={COMMERCIAL_CATALOG_META.faciFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[36px] px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-100 hover:text-white text-[10px] font-mono font-bold inline-flex items-center gap-1"
                  >
                    <span>Abrir (login Google)</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </div>

              {showFaciPreview && (
                <div className="pt-2 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10px]">
                  {COMMERCIAL_CATALOG_META.faciPreviewFields.map((field) => (
                    <div key={field.ordem} className="p-2 rounded bg-black/50 border border-white/10">
                      <span className="font-semibold text-white block">
                        {field.ordem}. {field.campo}
                      </span>
                      <span className="text-slate-400">{field.descricao}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Existing Form found in project */}
            <a
              href="https://forms.gle/vhhzLTRmc7g5uP938"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-black/40 hover:bg-emerald-500/10 border border-nova-border/70 hover:border-emerald-500/40 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <ClipboardList className="w-3.5 h-3.5 text-nova-cyan shrink-0" />
                <div className="space-y-0.5">
                  <span className="font-medium text-[11px] text-white group-hover:text-nova-cyan block">
                    Forms de Entrada N.O.V.A. (Diagnóstico de Perfil)
                  </span>
                  <span className="font-mono text-[9px] text-slate-400 block">
                    Questionário extensivo do ecossistema
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-nova-cyan transition-colors shrink-0" />
            </a>

            {/* Email channels with copy button */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              <div className="p-2.5 rounded bg-black/40 border border-nova-border/70 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-400 block font-mono">E-mail Teoria N.O.V.A. &amp; Chave Pix:</span>
                    <a
                      href="mailto:treorianova@gmail.com"
                      className="text-[10.5px] font-mono text-nova-cyan hover:underline truncate block"
                    >
                      treorianova@gmail.com
                    </a>
                    <span className="text-[9px] font-mono text-slate-400 block truncate">
                      Contato oficial e Chave Pix (Apoiar)
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("treorianova@gmail.com", "treorianova")}
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
                  title="Copiar e-mail"
                >
                  {copiedEmail === "treorianova" ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>

              <div className="p-2.5 rounded bg-black/40 border border-nova-border/70 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-400 block font-mono">E-mail pessoal:</span>
                    <a
                      href="mailto:matheusbackups00@gmail.com"
                      className="text-[10.5px] font-mono text-nova-cyan hover:underline truncate block"
                    >
                      matheusbackups00@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("matheusbackups00@gmail.com", "pessoal")}
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
                  title="Copiar e-mail"
                >
                  {copiedEmail === "pessoal" ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Discrete bottom note & Return button */}
      <div className="pt-3 border-t border-nova-border/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-[9.5px] font-mono text-slate-500">
        <span>© N.O.V.A. • Relatividade Reflexiva da Coerência (RRC)</span>
        {onBackToChat && (
          <button
            type="button"
            onClick={onBackToChat}
            className="text-nova-cyan hover:text-white underline cursor-pointer"
          >
            ← Voltar para Conversa
          </button>
        )}
      </div>
    </div>
  );
};
