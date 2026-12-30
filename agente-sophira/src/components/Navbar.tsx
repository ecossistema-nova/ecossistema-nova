import React from 'react';
import { BookOpen, Compass, Bot, Calculator, Grid, History, FileText, ExternalLink, ShieldAlert, Sparkles } from 'lucide-react';
import { DOI_LINK, INTERFACE_MINIMA_LINK } from '../data/novaTheoryData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAxiomaModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenAxiomaModal }) => {
  const tabs = [
    { id: 'abstract', label: 'Abstract & Teoria', icon: BookOpen },
    { id: 'lentes', label: 'Lentes Gravitacionais', icon: Compass },
    { id: 'operator', label: 'Agente Sophira', icon: Bot, badge: 'λ≈0' },
    { id: 'calculadora', label: 'Calculadora CAC (NAR)', icon: Calculator },
    { id: 'malha12', label: 'Malha 12 Pontos', icon: Grid },
    { id: 'ledger', label: 'Ledger ∆', icon: History },
    { id: 'catalogo', label: 'Catálogo (12 Docs)', icon: FileText }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0b0f17]/90 backdrop-blur-md border-b border-amber-500/20 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-bold text-lg shadow-lg shadow-amber-500/10 border border-amber-400/30">
              R
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-100 flex items-center gap-1.5">
                  Agente Sophira (SophiRa Beta)
                  <span className="text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono border border-amber-500/30">
                    Ecossistema N.O.V.A.
                  </span>
                </h1>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Relatividade Reflexiva da Coerência (RRC - R ≈ E² = m²c⁴) • DOI Oficial OSF
              </p>
            </div>
          </div>

          {/* Quick Action Badges & Links */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenAxiomaModal}
              className="px-2.5 py-1 text-xs rounded-md bg-slate-800/90 text-amber-300 border border-amber-500/30 hover:bg-slate-700/80 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Axioma de SophiRa & Restrição de Integridade"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline font-mono">Restrição SophiRa</span>
            </button>

            <a
              href={DOI_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-1 text-xs rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition-colors flex items-center gap-1 font-mono"
            >
              <span>DOI OSF</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <a
              href={INTERFACE_MINIMA_LINK}
              target="_blank"
              rel="noreferrer"
              className="hidden lg:flex px-2.5 py-1 text-xs rounded-md bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-colors items-center gap-1 font-mono"
            >
              <span>Interface Mínima</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex space-x-1 overflow-x-auto no-scrollbar py-2 border-t border-slate-800/60">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap flex items-center space-x-2 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="ml-1 text-[10px] font-mono px-1 py-0.2 bg-amber-500/30 text-amber-200 rounded">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
