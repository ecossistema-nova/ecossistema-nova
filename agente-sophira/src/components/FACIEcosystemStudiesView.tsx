import React, { useState, useEffect } from 'react';
import {
  FlaskConical,
  ShieldCheck,
  Layers,
  Sparkles,
  RefreshCw,
  Search,
  Filter,
  Download,
  Info,
  CheckCircle2,
  Lock,
  Activity,
  FileText,
  Clock,
  Dices,
  Trash2
} from 'lucide-react';
import { FACIEcosystemStudy } from '../types';
import { MarchaSymbol } from './MarchaSymbol';

interface FACIEcosystemStudiesViewProps {
  adminToken?: string;
  onClose?: () => void;
}

const MARCHAS_INFO: Record<string, { nome: string; lambda: number; cor: string }> = {
  M1: { nome: 'Blindagem', lambda: 0.49, cor: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
  M2: { nome: 'Sustentação', lambda: 0.56, cor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' },
  M3: { nome: 'Régua', lambda: 0.66, cor: 'text-blue-400 bg-blue-500/10 border-blue-500/30' },
  M4: { nome: 'Estrutura', lambda: 0.75, cor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30' },
  M5: { nome: 'Intervenção', lambda: 1.81, cor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30' },
  M6: { nome: 'Fluxo', lambda: 2.42, cor: 'text-purple-400 bg-purple-500/10 border-purple-500/30' },
  M7: { nome: 'Compressão', lambda: 2.57, cor: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
  M8: { nome: 'Vácuo', lambda: 3.45, cor: 'text-orange-400 bg-orange-500/10 border-orange-500/30' }
};

export const FACIEcosystemStudiesView: React.FC<FACIEcosystemStudiesViewProps> = ({ adminToken, onClose }) => {
  const [studies, setStudies] = useState<FACIEcosystemStudy[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedModalidade, setSelectedModalidade] = useState<string>('ALL');
  const [selectedMarchaFilter, setSelectedMarchaFilter] = useState<string>('ALL');
  const [selectedStudy, setSelectedStudy] = useState<FACIEcosystemStudy | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const fetchStudies = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/faci/ecosystem-studies');
      if (res.ok) {
        const data = await res.json();
        setStudies(data.studies || []);
      }
    } catch (err) {
      console.error('Erro ao buscar estudos do ecossistema:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudies();
  }, []);

  const handleDeleteStudy = async (id: string) => {
    if (!adminToken) {
      alert('A exclusão de estudos exige autenticação administrativa.');
      return;
    }
    if (!confirm('Deseja realmente remover este registro de estudo de processo do repositório?')) {
      return;
    }
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/faci/admin/ecosystem-studies/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'x-admin-key': adminToken
        }
      });
      if (res.ok) {
        setStudies(prev => prev.filter(s => s.id !== id));
        if (selectedStudy?.id === id) {
          setSelectedStudy(null);
        }
      } else {
        const data = await res.json();
        alert(data.error || 'Erro ao remover estudo.');
      }
    } catch (err) {
      console.error('Erro ao excluir estudo:', err);
      alert('Erro de conexão ao remover registro.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(studies, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nova_ecosystem_studies_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Metrics Calculations
  const totalStudies = studies.length;
  const marchasCount: Record<string, number> = {};
  ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'].forEach(m => { marchasCount[m] = 0; });

  studies.forEach(s => {
    (s.marchasEmpregadas || []).forEach(m => {
      const key = m.slice(0, 2);
      if (marchasCount[key] !== undefined) {
        marchasCount[key] += 1;
      }
    });
  });

  const modalidadeCount = {
    rapido: studies.filter(s => s.modalidade === 'rapido').length,
    '1_marcha': studies.filter(s => s.modalidade === '1_marcha').length,
    '2_marchas': studies.filter(s => s.modalidade === '2_marchas').length,
    '3_marchas': studies.filter(s => s.modalidade === '3_marchas').length
  };

  const filteredStudies = studies.filter(s => {
    const matchesSearch = 
      (s.codigoOperacao || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.id || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.modalidadeNome || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.marchasEmpregadas || []).some(m => m.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesModalidade = selectedModalidade === 'ALL' || s.modalidade === selectedModalidade;
    const matchesMarcha = selectedMarchaFilter === 'ALL' || (s.marchasEmpregadas || []).some(m => m.startsWith(selectedMarchaFilter));

    return matchesSearch && matchesModalidade && matchesMarcha;
  });

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Official Header & Epistemic Manifesto */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center">
                <FlaskConical className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-mono font-bold text-amber-300">
                  Estudos de Processo do Ecossistema N.O.V.A.
                </h2>
                <p className="text-xs text-slate-400">
                  Repositório Epistêmico de Configurações, Instrumentos & Características Operacionais
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchStudies}
              disabled={loading}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-colors border border-slate-700"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Atualizar</span>
            </button>

            <button
              type="button"
              onClick={handleExportJSON}
              disabled={studies.length === 0}
              className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer transition-colors border border-amber-500/30"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exportar JSON</span>
            </button>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono cursor-pointer"
              >
                Fechar
              </button>
            )}
          </div>
        </div>

        {/* Ethical Safeguard Clause Box */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-400">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>TERMO OFICIAL DE CONTRIBUIÇÃO AO ECOSSISTEMA</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed italic">
            "Se desejar, o cliente pode autorizar o estudo da intervenção realizada para fins de desenvolvimento do Ecossistema N.O.V.A. Isso não implica autorização para divulgação, reprodução ou estudo do material fornecido na operação. O objeto de estudo é o processo: como a intervenção foi configurada, quais instrumentos foram empregados e quais características operacionais foram observadas."
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono text-emerald-400">
            <Lock className="w-3.5 h-3.5" />
            <span>Garantia de Sigilo Absoluto: Zero bytes de matéria, anexos ou identificação privada são armazenados.</span>
          </div>
        </div>
      </div>

      {/* Summary Analytics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400 uppercase block">Total Autorizado</span>
          <div className="text-2xl font-mono font-bold text-amber-400">{totalStudies}</div>
          <span className="text-[10px] text-slate-500">Intervenções no banco de processo</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400 uppercase block">Marchas Mais Usadas</span>
          <div className="text-sm font-mono font-bold text-slate-200">
            {Object.entries(marchasCount).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([m, c]) => `${m} (${c})`).join(' · ') || 'Aguardando dados'}
          </div>
          <span className="text-[10px] text-slate-500">Frequência instrumental</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400 uppercase block">Modalidade Predominante</span>
          <div className="text-sm font-mono font-bold text-cyan-300">
            {(() => {
              const max = Math.max(modalidadeCount.rapido, modalidadeCount['1_marcha'], modalidadeCount['2_marchas'], modalidadeCount['3_marchas']);
              if (max === 0) return 'Aguardando dados';
              if (modalidadeCount.rapido === max) return 'Rápido (R$ 30)';
              if (modalidadeCount['1_marcha'] === max) return '1 Marcha (R$ 50)';
              if (modalidadeCount['2_marchas'] === max) return '2 Marchas (R$ 70)';
              return '3 Marchas (R$ 90)';
            })()}
          </div>
          <span className="text-[10px] text-slate-500">Enquadramento contratual</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400 uppercase block">Privacidade e Ética</span>
          <div className="text-sm font-mono font-bold text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>100% Anônimo</span>
          </div>
          <span className="text-[10px] text-slate-500">Sem retenção de matéria</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por ID do estudo, modalidade ou Marcha..."
            className="w-full pl-9 pr-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedModalidade}
            onChange={(e) => setSelectedModalidade(e.target.value)}
            className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
          >
            <option value="ALL">Todas Modalidades</option>
            <option value="rapido">Rápido (R$ 30)</option>
            <option value="1_marcha">1 Marcha (R$ 50)</option>
            <option value="2_marchas">2 Marchas (R$ 70)</option>
            <option value="3_marchas">3 Marchas (R$ 90)</option>
          </select>

          <select
            value={selectedMarchaFilter}
            onChange={(e) => setSelectedMarchaFilter(e.target.value)}
            className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
          >
            <option value="ALL">Todas Marchas</option>
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'].map(m => (
              <option key={m} value={m}>{m} — {MARCHAS_INFO[m]?.nome}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Studies List */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 font-mono text-xs space-y-2">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto text-amber-400" />
          <p>Carregando registros de estudos de processo...</p>
        </div>
      ) : filteredStudies.length === 0 ? (
        <div className="p-8 rounded-2xl bg-slate-950/60 border border-slate-800 text-center space-y-2">
          <FlaskConical className="w-8 h-8 text-slate-600 mx-auto" />
          <h4 className="font-mono text-sm font-bold text-slate-300">Nenhum estudo de processo encontrado</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Quando clientes executarem operações F.A.C.I. e autorizarem a contribuição ao ecossistema, os metadados instrumentais do processo serão catalogados aqui automaticamente.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              className={`p-4 rounded-2xl bg-slate-900/90 border transition-all space-y-3 cursor-pointer ${
                selectedStudy?.id === study.id
                  ? 'border-amber-500 shadow-lg ring-1 ring-amber-500/40'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
              onClick={() => setSelectedStudy(study)}
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-xs font-bold text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                    {study.codigoOperacao || 'F.A.C.I.'}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">{study.id}</span>
                </div>

                <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span>{study.autorizadoEm}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Modalidade:</span>
                  <span className="font-mono font-bold text-slate-200">{study.modalidadeNome}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Modo de Operação:</span>
                  <span className="font-mono text-cyan-300">
                    {study.operacaoTipo === 'escolha' ? 'Escolha Deliberada' : study.operacaoTipo === 'd8' ? 'Dado D8 Causal' : 'Tanto Faz'}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 block mb-1">Marchas Empregadas:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {study.marchasEmpregadas.map((m) => {
                      const code = m.slice(0, 2);
                      const info = MARCHAS_INFO[code];
                      return (
                        <span
                          key={m}
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border ${info?.cor || 'bg-slate-800 text-slate-200 border-slate-700'}`}
                        >
                          <MarchaSymbol id={code} size="xs" showFrame={false} />
                          <span>{m} {info ? `(Motor ≈ ${info.lambda})` : ''}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Quantitative Process Characteristics */}
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 grid grid-cols-3 gap-2 text-[11px] font-mono">
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase">Extensão</span>
                    <span className="text-slate-200 font-bold">{study.caracteristicasOperacionais?.extensaoMateriaCaracteres || 0} chars</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase">Anexos</span>
                    <span className="text-slate-200 font-bold">{study.caracteristicasOperacionais?.qtdAnexos || 0} doc(s)</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase">Operador</span>
                    <span className="text-amber-300 font-bold">{study.caracteristicasOperacionais?.operador || 'SOPHIRA'}</span>
                  </div>
                </div>
              </div>

              {adminToken && (
                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 text-[10px]">Controle Administrativo</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteStudy(study.id);
                    }}
                    disabled={isDeleting}
                    className="px-2.5 py-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remover Registro</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Selected Study Modal / Drawer */}
      {selectedStudy && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-amber-500/40 rounded-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="space-y-0.5">
                <h3 className="text-base font-mono font-bold text-amber-300 flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-amber-400" />
                  <span>Estudo de Intervenção: {selectedStudy.id}</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Operação vinculada: <strong className="text-slate-200">{selectedStudy.codigoOperacao}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer font-mono"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="text-amber-400 font-bold uppercase text-[11px]">Metadados da Configuração Operacional</div>
                <div className="grid grid-cols-2 gap-2 text-slate-300">
                  <div><strong>Data da Autorização:</strong> {selectedStudy.autorizadoEm}</div>
                  <div><strong>Modalidade:</strong> {selectedStudy.modalidadeNome}</div>
                  <div><strong>Operação:</strong> {selectedStudy.operacaoTipo}</div>
                  <div><strong>Trocas Utilizadas:</strong> {selectedStudy.trocasUtilizadas}/{selectedStudy.trocasDisponiveis}</div>
                  <div><strong>Pontos Emergentes Gerados:</strong> {selectedStudy.pontosEmergentesQtd}</div>
                  <div><strong>Tempo de Processamento:</strong> {selectedStudy.caracteristicasOperacionais?.tempoExecucaoMs || 1200} ms</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="text-cyan-400 font-bold uppercase text-[11px]">Instrumentos Mobilizados (Marchas)</div>
                <div className="space-y-2">
                  {selectedStudy.marchasEmpregadas.map((m) => {
                    const code = m.slice(0, 2);
                    const info = MARCHAS_INFO[code];
                    return (
                      <div key={m} className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-100 flex items-center gap-2 min-w-0">
                          <MarchaSymbol id={code} size="xs" />
                          <span className="truncate">{m}</span>
                        </span>
                        {info && <span className="text-amber-400 font-bold shrink-0">Motor ≈ {info.lambda}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1">
                <div className="text-emerald-400 font-bold uppercase text-[11px] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Conformidade com o Protocolo N.O.V.A.</span>
                </div>
                <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                  Este registro contém estritamente parâmetros instrumentais e medidas analíticas de processo. Nenhum trecho da matéria do cliente ou de documentos submetidos foi armazenado em disco.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono cursor-pointer"
              >
                Fechar Detalhes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
