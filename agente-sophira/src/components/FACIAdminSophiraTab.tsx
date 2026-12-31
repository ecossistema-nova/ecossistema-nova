import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Send,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  FlaskConical,
  BookOpen,
  History,
  RefreshCw,
  Edit3,
  X,
  CheckCheck,
} from 'lucide-react';
import type { FACIOperacao } from '../types';

interface ConsultedInstrument {
  instrument: string;
  summary: string;
  data?: unknown;
}

interface SophiraPreview {
  actionType:
    | 'none'
    | 'prepare_manual_operation'
    | 'prepare_customer_update'
    | 'dispatch_post_payment_email'
    | 'prepare_devolutiva';
  requiresHumanConfirmation: boolean;
  isSyntheticTest: boolean;
  warningNotes: string[];
  payload: Record<string, any>;
}

interface AuditEntry {
  id: string;
  timestampIso: string;
  timestampBr: string;
  adminUser: string;
  adminRole: string;
  command: string;
  actionType: string;
  targetCodigo?: string;
  isSyntheticTest: boolean;
  confirmedByHuman: boolean;
  outcome: 'executed' | 'blocked';
  summary: string;
}

interface FACIAdminSophiraTabProps {
  adminToken: string;
  operations: FACIOperacao[];
  onOperationsChanged: () => void;
  onOpenDevolutivaFromSophira: (draft: {
    codigo?: string;
    modalidade?: string;
    marchas?: string[];
    recipientEmail?: string;
    devolutivaText?: string;
    materia?: string;
  }) => void;
}

const MODALIDADES_LIST = [
  { id: 'rapido', label: 'R$30 — F.A.C.I. Rápido (1 Conceito)' },
  { id: '1_marcha', label: 'R$50 — Deixa Acontecer (1 Marcha)' },
  { id: '2_marchas', label: 'R$70 — Participa da Composição (2 Marchas)' },
  { id: '3_marchas', label: 'R$90 — Abre o Campo (3 Marchas)' },
  { id: 'assessoria_personalizada', label: 'R$150 — Agenciamento / Assessoria Personalizada' },
  { id: 'oficina_lentes', label: 'R$200 — Oficina de Lentes Informacionais N.O.V.A.' },
];

export const FACIAdminSophiraTab: React.FC<FACIAdminSophiraTabProps> = ({
  adminToken,
  operations,
  onOperationsChanged,
  onOpenDevolutivaFromSophira,
}) => {
  const [commandInput, setCommandInput] = useState('');
  const [selectedRefCode, setSelectedRefCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isConfirming, setIsConfirming] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const userCanceledRef = useRef(false);

  const [replyText, setReplyText] = useState<string | null>(null);
  const [responseSource, setResponseSource] = useState<string | null>(null);
  const [securityRejection, setSecurityRejection] = useState<string | null>(null);
  const [consultedInstruments, setConsultedInstruments] = useState<ConsultedInstrument[]>([]);
  const [preview, setPreview] = useState<SophiraPreview | null>(null);
  const [editablePayload, setEditablePayload] = useState<Record<string, any>>({});
  const [lastCommandSent, setLastCommandSent] = useState('');

  const [executionFeedback, setExecutionFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
    codigo?: string;
  } | null>(null);

  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>([]);
  const [loadingAudit, setLoadingAudit] = useState(false);

  const fetchAudit = async () => {
    if (!adminToken) return;
    setLoadingAudit(true);
    try {
      const res = await fetch('/api/faci/admin/sophira/audit', {
        headers: {
          'x-admin-key': adminToken,
          Authorization: `Bearer ${adminToken}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setAuditEntries(Array.isArray(data.entries) ? data.entries : []);
      }
    } catch (err) {
      console.error('Error loading Sophira audit trail:', err);
    } finally {
      setLoadingAudit(false);
    }
  };

  useEffect(() => {
    fetchAudit();
  }, [adminToken]);

  useEffect(() => {
    if (!isAnalyzing) {
      setElapsedSeconds(0);
      return;
    }
    setElapsedSeconds(0);
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isAnalyzing]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleCancelAnalyze = () => {
    userCanceledRef.current = true;
    abortControllerRef.current?.abort();
  };

  const handleAnalyzeCommand = async (e?: React.FormEvent, overrideCommand?: string) => {
    if (e) e.preventDefault();
    const cmd = (overrideCommand !== undefined ? overrideCommand : commandInput).trim();
    if (!cmd || !adminToken || isAnalyzing) return;

    setIsAnalyzing(true);
    setSecurityRejection(null);
    setExecutionFeedback(null);
    setLastCommandSent(cmd);
    userCanceledRef.current = false;

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 42000);

    try {
      const res = await fetch('/api/faci/admin/sophira/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          command: cmd,
          ...(selectedRefCode ? { codigo: selectedRefCode } : {}),
        }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) {
        setExecutionFeedback({
          type: 'error',
          message: data.error || 'Erro ao consultar a Sophira Administrativa.',
        });
        return;
      }

      setReplyText(data.reply || null);
      setResponseSource(data.source || null);
      setConsultedInstruments(Array.isArray(data.consultedInstruments) ? data.consultedInstruments : []);

      if (data.rejectedForSecurity) {
        setSecurityRejection(data.securityReason || data.reply || 'Solicitação bloqueada por política de segurança.');
        setPreview(null);
        setEditablePayload({});
        fetchAudit();
      } else if (data.preview) {
        setPreview(data.preview);
        setEditablePayload({ ...(data.preview.payload || {}) });
      } else {
        setPreview(null);
        setEditablePayload({});
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        setExecutionFeedback({
          type: 'error',
          message: userCanceledRef.current
            ? 'Consulta cancelada por você antes da conclusão.'
            : 'A consulta administrativa excedeu o tempo seguro de espera (42s) e foi interrompida.',
        });
      } else {
        setExecutionFeedback({
          type: 'error',
          message: 'Erro de conexão ao consultar a Sophira Administrativa.',
        });
      }
    } finally {
      clearTimeout(timeoutId);
      abortControllerRef.current = null;
      setIsAnalyzing(false);
    }
  };

  const handleConfirmExecution = async () => {
    if (!adminToken || !preview || isConfirming) return;
    setIsConfirming(true);
    setExecutionFeedback(null);

    try {
      const res = await fetch('/api/faci/admin/sophira/confirm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          confirmedByHuman: true,
          actionType: preview.actionType,
          isSyntheticTest: preview.isSyntheticTest,
          command: lastCommandSent,
          payload: editablePayload,
        }),
      });
      const data = await res.json();
      fetchAudit();

      if (res.ok && data.success) {
        onOperationsChanged();
        setExecutionFeedback({
          type: 'success',
          message: data.message || 'Operação confirmada e executada com trilha auditável.',
          codigo: data.operacao?.codigo,
        });
        setPreview(null);
        setEditablePayload({});
      } else {
        setExecutionFeedback({
          type: 'error',
          message: data.error || 'Não foi possível concluir a execução confirmada.',
        });
      }
    } catch {
      setExecutionFeedback({
        type: 'error',
        message: 'Erro de conexão ao confirmar execução na Sophira Administrativa.',
      });
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <div id="faci-admin-sophira-tab" className="space-y-5 animate-in fade-in duration-200">
      {/* Header */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-amber-300 font-mono font-bold text-sm">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Sophira Administrativa — Assistente Operacional Exclusiva (/admin)</span>
          </div>
          <span className="px-2.5 py-0.5 rounded bg-purple-950/80 border border-purple-500/40 text-purple-200 text-[10px] font-mono font-bold">
            λ → 0 (Prévia Editável) • λ &gt; 0 (Confirmação Humana Obrigatória)
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Converte comandos em prévia editável antes de qualquer mutação, consulta instrumentos oficiais N.O.V.A. em modo somente leitura e suporta testes sintéticos controlados — isolada da Sophira pública.
        </p>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
        <span className="text-slate-400">Atalhos:</span>
        {[
          {
            label: 'Teste Sintético (Assessoria R$150)',
            cmd: 'Preparar teste sintético controlado na modalidade assessoria_personalizada para validar operação manual.',
          },
          {
            label: 'Nova Operação Manual (Oficina Lentes R$200)',
            cmd: 'Preparar operação manual na modalidade oficina_lentes com pagamento PENDENTE para cliente Exemplo.',
          },
          {
            label: 'Consultar Instrumentos N.O.V.A.',
            cmd: 'Consultar Marchas M1 e M5, Lentes Gravitacionais, 12 Pontos e cálculo interno de regime com C=0.8, lambda=0.6, delta=0.15.',
          },
          {
            label: 'Rascunhar Devolutiva',
            cmd: 'Preparar devolutiva na modalidade 2_marchas com Marchas M2 e M4 para organização causal.',
          },
        ].map((q) => (
          <button
            key={q.label}
            type="button"
            onClick={() => {
              setCommandInput(q.cmd);
              handleAnalyzeCommand(undefined, q.cmd);
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 transition-colors cursor-pointer"
          >
            {q.label}
          </button>
        ))}
      </div>

      {/* Command Input Form */}
      <form onSubmit={handleAnalyzeCommand} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="md:col-span-3">
            <label className="block text-xs font-mono font-bold text-slate-300 mb-1">
              Comando Operacional ou Consulta N.O.V.A.:
            </label>
            <textarea
              rows={3}
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder="Ex.: Criar operação manual PENDENTE em assessoria_personalizada para João (joao@exemplo.com) ou Consultar Protocolo PATI e Lentes..."
              className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 mb-1">
              Vincular #F (opcional):
            </label>
            <select
              value={selectedRefCode}
              onChange={(e) => setSelectedRefCode(e.target.value)}
              className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-500"
            >
              <option value="">Detectar / Nenhum</option>
              {operations.slice(0, 40).map((op) => (
                <option key={op.codigo} value={op.codigo}>
                  {op.codigo} ({op.pagamento} • {op.estado})
                </option>
              ))}
            </select>
            <div className="mt-2.5 flex items-center gap-2">
              <button
                type="submit"
                disabled={isAnalyzing || !commandInput.trim()}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isAnalyzing ? `Analisando... (${elapsedSeconds}s)` : 'Preparar Prévia'}</span>
              </button>
              {isAnalyzing && (
                <button
                  type="button"
                  onClick={handleCancelAnalyze}
                  aria-label="Cancelar consulta administrativa em andamento"
                  className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Cancelar</span>
                </button>
              )}
            </div>
            {isAnalyzing && elapsedSeconds >= 7 && (
              <div role="status" aria-live="polite" className="mt-1.5 text-[11px] font-sans text-amber-300/90">
                Processamento prolongado ({elapsedSeconds}s) — você pode aguardar ou cancelar.
              </div>
            )}
          </div>
        </div>
      </form>

      {/* Security Rejection Alert */}
      {securityRejection && (
        <div className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-500/50 text-rose-200 text-xs flex items-start gap-2.5">
          <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-mono font-bold text-rose-300">BLOQUEIO DE SEGURANÇA REGISTRADO</div>
            <div>{securityRejection}</div>
          </div>
        </div>
      )}

      {/* Execution Feedback */}
      {executionFeedback && (
        <div
          className={`p-3.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
            executionFeedback.type === 'success'
              ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-950/70 border-rose-500/40 text-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {executionFeedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <span>{executionFeedback.message}</span>
          </div>
          {executionFeedback.codigo && (
            <span className="px-2 py-0.5 rounded bg-slate-900 text-amber-300 font-mono font-bold border border-emerald-500/30">
              {executionFeedback.codigo}
            </span>
          )}
        </div>
      )}

      {/* Assistant Reply */}
      {replyText && !securityRejection && (
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>RETORNO DA SOPHIRA ADMINISTRATIVA</span>
            {responseSource && <span>motor: {responseSource}</span>}
          </div>
          <p className="text-slate-200 leading-relaxed whitespace-pre-wrap">{replyText}</p>
        </div>
      )}

      {/* Consulted N.O.V.A. Instruments (Read-Only) */}
      {consultedInstruments.length > 0 && (
        <div className="p-3.5 rounded-xl bg-slate-950/90 border border-sky-500/30 space-y-2.5 text-xs">
          <div className="flex items-center gap-2 font-mono font-bold text-sky-300 text-[11px]">
            <BookOpen className="w-4 h-4" />
            <span>Instrumentos N.O.V.A. Consultados (Somente Leitura)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {consultedInstruments.map((inst, idx) => (
              <div key={`${inst.instrument}-${idx}`} className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1">
                <div className="font-mono font-bold text-amber-300 text-[11px]">{inst.instrument}</div>
                <div className="text-slate-300 text-[11px]">{inst.summary}</div>
                {inst.data !== undefined && (
                  <pre className="text-[10px] font-mono text-slate-400 bg-slate-950 p-2 rounded max-h-36 overflow-y-auto whitespace-pre-wrap">
                    {JSON.stringify(inst.data, null, 2)}
                  </pre>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Editable Preview Before Human Confirmation */}
      {preview && preview.actionType !== 'none' && (
        <div className="p-4 rounded-xl bg-[#0e1626] border border-purple-500/50 space-y-4 text-xs shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-purple-400" />
              <span className="font-mono font-bold text-purple-200">
                Prévia Editável Antes da Confirmação ({preview.actionType})
              </span>
              {preview.isSyntheticTest && (
                <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-bold flex items-center gap-1">
                  <FlaskConical className="w-3 h-3" />
                  [TESTE SINTÉTICO CONTROLADO]
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setPreview(null);
                setEditablePayload({});
              }}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {Array.isArray(preview.warningNotes) && preview.warningNotes.length > 0 && (
            <div className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30 text-amber-200 text-[11px] space-y-1">
              {preview.warningNotes.map((w, idx) => (
                <div key={idx}>• {w}</div>
              ))}
            </div>
          )}

          {preview.actionType === 'prepare_manual_operation' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-slate-400 mb-1">Modalidade (6 opções):</label>
                <select
                  value={editablePayload.modalidade || '1_marcha'}
                  onChange={(e) => setEditablePayload({ ...editablePayload, modalidade: e.target.value })}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 font-mono"
                >
                  {MODALIDADES_LIST.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">Situação de Pagamento:</label>
                <select
                  value={editablePayload.paymentStatus || 'PENDENTE'}
                  onChange={(e) =>
                    setEditablePayload({
                      ...editablePayload,
                      paymentStatus: e.target.value,
                      sendPostPaymentEmail:
                        e.target.value === 'APROVADO' ? editablePayload.sendPostPaymentEmail : false,
                    })
                  }
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 font-mono"
                >
                  <option value="PENDENTE">PENDENTE (bloqueia pós-pagamento)</option>
                  <option value="APROVADO">APROVADO (libera operação)</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">Nome do Cliente:</label>
                <input
                  type="text"
                  value={editablePayload.clienteNome || ''}
                  onChange={(e) => setEditablePayload({ ...editablePayload, clienteNome: e.target.value })}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200"
                />
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">E-mail do Cliente:</label>
                <input
                  type="email"
                  value={editablePayload.clienteEmail || ''}
                  onChange={(e) => setEditablePayload({ ...editablePayload, clienteEmail: e.target.value })}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 font-mono"
                />
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">Método de Pagamento:</label>
                <select
                  value={editablePayload.metodoPagamento || 'Pix'}
                  onChange={(e) => setEditablePayload({ ...editablePayload, metodoPagamento: e.target.value })}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200"
                >
                  <option value="Pix">Pix</option>
                  <option value="Dinheiro">Dinheiro</option>
                  <option value="Cartão">Cartão</option>
                  <option value="Cortesia">Cortesia</option>
                </select>
              </div>
              <div className="flex items-end">
                <label className="inline-flex items-center gap-2 text-slate-300 cursor-pointer select-none pb-2">
                  <input
                    type="checkbox"
                    disabled={editablePayload.paymentStatus !== 'APROVADO'}
                    checked={Boolean(editablePayload.sendPostPaymentEmail && editablePayload.paymentStatus === 'APROVADO')}
                    onChange={(e) =>
                      setEditablePayload({ ...editablePayload, sendPostPaymentEmail: e.target.checked })
                    }
                    className="rounded border-slate-600 bg-slate-900 text-amber-500"
                  />
                  <span>Enviar e-mail pós-pagamento ao confirmar</span>
                </label>
              </div>
              <div className="sm:col-span-2">
                <label className="block font-mono text-slate-400 mb-1">Observação / Trilha:</label>
                <textarea
                  rows={2}
                  value={editablePayload.observacao || ''}
                  onChange={(e) => setEditablePayload({ ...editablePayload, observacao: e.target.value })}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200"
                />
              </div>
            </div>
          )}

          {preview.actionType === 'prepare_customer_update' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-slate-400 mb-1">Código #F:</label>
                <input
                  type="text"
                  value={editablePayload.codigo || ''}
                  onChange={(e) => setEditablePayload({ ...editablePayload, codigo: e.target.value.toUpperCase() })}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-amber-300 font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">Novo Nome:</label>
                <input
                  type="text"
                  value={editablePayload.clienteNome || ''}
                  onChange={(e) => setEditablePayload({ ...editablePayload, clienteNome: e.target.value })}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200"
                />
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">Novo E-mail:</label>
                <input
                  type="email"
                  value={editablePayload.clienteEmail || ''}
                  onChange={(e) => setEditablePayload({ ...editablePayload, clienteEmail: e.target.value })}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 font-mono"
                />
              </div>
              <label className="sm:col-span-3 inline-flex items-center gap-2 text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={Boolean(editablePayload.resetEmailForResend)}
                  onChange={(e) =>
                    setEditablePayload({ ...editablePayload, resetEmailForResend: e.target.checked })
                  }
                  className="rounded border-slate-600 bg-slate-900 text-amber-500"
                />
                <span>Reabilitar reenvio pós-pagamento (somente se APROVADO)</span>
              </label>
            </div>
          )}

          {preview.actionType === 'dispatch_post_payment_email' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-slate-400 mb-1">Código #F:</label>
                <input
                  type="text"
                  value={editablePayload.codigo || ''}
                  onChange={(e) => setEditablePayload({ ...editablePayload, codigo: e.target.value.toUpperCase() })}
                  className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-amber-300 font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">Destinatário Cadastrado:</label>
                <input
                  type="text"
                  readOnly
                  value={editablePayload.clienteEmail || 'Consultará cadastro da operação no banco'}
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 font-mono"
                />
              </div>
            </div>
          )}

          {preview.actionType === 'prepare_devolutiva' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-mono text-slate-400 mb-1">Código #F (ou vazio p/ avulso):</label>
                  <input
                    type="text"
                    value={editablePayload.codigo || ''}
                    onChange={(e) => setEditablePayload({ ...editablePayload, codigo: e.target.value.toUpperCase() })}
                    className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-amber-300 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block font-mono text-slate-400 mb-1">Modalidade:</label>
                  <select
                    value={editablePayload.modalidade || '1_marcha'}
                    onChange={(e) => setEditablePayload({ ...editablePayload, modalidade: e.target.value })}
                    className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 font-mono"
                  >
                    {MODALIDADES_LIST.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-slate-400 mb-1">E-mail Destinatário:</label>
                  <input
                    type="text"
                    value={editablePayload.recipientEmail || ''}
                    onChange={(e) => setEditablePayload({ ...editablePayload, recipientEmail: e.target.value })}
                    className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 font-mono"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-slate-300">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editablePayload.saveToOperation)}
                    onChange={(e) => setEditablePayload({ ...editablePayload, saveToOperation: e.target.checked })}
                  />
                  <span>Salvar na operação #F vinculada</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editablePayload.sendEmail)}
                    onChange={(e) => setEditablePayload({ ...editablePayload, sendEmail: e.target.checked })}
                  />
                  <span>Disparar por SMTP ao confirmar</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editablePayload.includeInternalCopies)}
                    onChange={(e) => setEditablePayload({ ...editablePayload, includeInternalCopies: e.target.checked })}
                  />
                  <span>Cópia aos e-mails internos</span>
                </label>
              </div>
              <div>
                <label className="block font-mono text-slate-400 mb-1">Texto da Devolutiva (editável):</label>
                <textarea
                  rows={8}
                  value={editablePayload.devolutivaText || ''}
                  onChange={(e) => setEditablePayload({ ...editablePayload, devolutivaText: e.target.value })}
                  className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 font-mono text-xs whitespace-pre-wrap"
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2">
              {preview.actionType === 'prepare_devolutiva' && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenDevolutivaFromSophira({
                      codigo: editablePayload.codigo || '',
                      modalidade: editablePayload.modalidade || '1_marcha',
                      marchas: Array.isArray(editablePayload.marchas) ? editablePayload.marchas : ['M1'],
                      recipientEmail: editablePayload.recipientEmail || '',
                      devolutivaText: editablePayload.devolutivaText || '',
                      materia: editablePayload.materia || '',
                    })
                  }
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 border border-purple-500/40 font-mono font-bold cursor-pointer"
                >
                  Abrir no Editor de Devolutivas
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPreview(null);
                  setEditablePayload({});
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer"
              >
                Descartar
              </button>
              <button
                type="button"
                disabled={isConfirming}
                onClick={handleConfirmExecution}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold flex items-center gap-1.5 shadow-lg shadow-emerald-600/20 cursor-pointer disabled:opacity-50"
              >
                <CheckCheck className="w-4 h-4" />
                <span>{isConfirming ? 'Executando...' : 'Confirmar e Executar (λ > 0)'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auditable Log */}
      <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5 text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2 font-mono font-bold text-slate-300">
            <History className="w-4 h-4 text-amber-400" />
            <span>Trilha de Auditoria da Sophira Administrativa ({auditEntries.length})</span>
          </div>
          <button
            type="button"
            onClick={fetchAudit}
            disabled={loadingAudit}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[11px] font-mono flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${loadingAudit ? 'animate-spin' : ''}`} />
            <span>Atualizar</span>
          </button>
        </div>

        {auditEntries.length === 0 ? (
          <div className="py-4 text-center text-slate-500 font-mono">
            Nenhuma execução confirmada ou bloqueio registrado nesta sessão.
          </div>
        ) : (
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {auditEntries.map((entry) => (
              <div
                key={entry.id}
                className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1 font-mono text-[11px]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={entry.outcome === 'executed' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {entry.outcome === 'executed' ? 'EXECUTADO (λ > 0)' : 'BLOQUEADO'}
                    </span>
                    <span className="text-amber-300">{entry.actionType}</span>
                    {entry.targetCodigo && <span className="text-slate-200">({entry.targetCodigo})</span>}
                    {entry.isSyntheticTest && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/30 text-[10px]">
                        TESTE SINTÉTICO
                      </span>
                    )}
                  </div>
                  <span className="text-slate-500 text-[10px]">{entry.timestampBr}</span>
                </div>
                <div className="text-slate-300 font-sans">{entry.summary}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
