import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  PlusCircle,
  RefreshCw,
  Search,
  CheckCircle2,
  Clock,
  UserCheck,
  AlertTriangle,
  FileText,
  Copy,
  Check,
  ExternalLink,
  Lock,
  X,
  CreditCard,
  User,
  Mail,
  Sparkles,
  Layers,
  Activity,
  FlaskConical,
  Edit3,
  Wand2,
  Send,
  BookOpen,
  CheckCheck,
  Download,
  Loader2
} from 'lucide-react';
import { FACIOperacao, MarchaType, FACIModalidadeType } from '../types';
import { FACICycleWizard } from './FACICycleWizard';
import { FACIEcosystemStudiesView } from './FACIEcosystemStudiesView';
import { FACIAdminSophiraTab } from './FACIAdminSophiraTab';
import { MarchaSymbol } from './MarchaSymbol';

interface FACIAdminPanelProps {
  onClose?: () => void;
  onSelectCodeToUse?: (code: string) => void;
}

export const FACIAdminPanel: React.FC<FACIAdminPanelProps> = ({ onClose, onSelectCodeToUse }) => {
  // O token e perfil de administrador são estritamente em memória volátil (React state).
  // Toda vez que a página é recarregada, o token zera e exige nova certificação/autenticação.
  const [adminToken, setAdminToken] = useState<string>('');
  const [adminRole, setAdminRole] = useState<'master' | 'operator' | null>(null);
  const [adminUser, setAdminUser] = useState<string>('');
  const [adminName, setAdminName] = useState<string>('');

  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [adminTab, setAdminTab] = useState<'wizard' | 'operations' | 'devolutiva' | 'sophira' | 'webhooks' | 'architecture' | 'studies'>('wizard');

  useEffect(() => {
    // Garante limpeza de quaisquer resíduos de armazenamento para reforçar a exigência de recertificação
    try {
      sessionStorage.removeItem('faci_admin_token');
      localStorage.removeItem('faci_admin_token');
    } catch (_) {}
  }, []);

  const [operations, setOperations] = useState<FACIOperacao[]>([]);
  const [webhooksList, setWebhooksList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingWebhooks, setLoadingWebhooks] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterState, setFilterState] = useState<string>('ALL');
  const [filterOrigin, setFilterOrigin] = useState<'ALL' | 'ONLINE_INFINITEPAY' | 'MANUAL'>('ALL');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Manual Creation Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [modalidade, setModalidade] = useState<FACIModalidadeType>('1_marcha');
  const [clienteNome, setClienteNome] = useState('');
  const [clienteEmail, setClienteEmail] = useState('');
  const [metodoPagamento, setMetodoPagamento] = useState<'Pix' | 'Dinheiro' | 'Cartão' | 'Cortesia'>('Pix');
  const [manualPaymentStatus, setManualPaymentStatus] = useState<'PENDENTE' | 'APROVADO'>('PENDENTE');
  const [manualSendPostPaymentEmail, setManualSendPostPaymentEmail] = useState(true);
  const [manualCreateTxNsu, setManualCreateTxNsu] = useState('');
  const [observacao, setObservacao] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [manualCreateError, setManualCreateError] = useState<string | null>(null);
  const [createdSuccessOp, setCreatedSuccessOp] = useState<FACIOperacao | null>(null);
  const [createdEmailDispatch, setCreatedEmailDispatch] = useState<{ attempted: boolean; sent: boolean; error?: string | null } | null>(null);

  // Webhooks Reconciler & Monitoring State
  const [webhooksReconcilerInfo, setWebhooksReconcilerInfo] = useState<any | null>(null);
  const [cloudTasksConfigured, setCloudTasksConfigured] = useState<boolean | null>(null);
  const [reprocessingPending, setReprocessingPending] = useState(false);
  const [reprocessFeedback, setReprocessFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Selected Operation Modal for Inspection / Action
  const [selectedOp, setSelectedOp] = useState<FACIOperacao | null>(null);
  const [editClienteNome, setEditClienteNome] = useState('');
  const [editClienteEmail, setEditClienteEmail] = useState('');
  const [editResetEmailForResend, setEditResetEmailForResend] = useState(false);
  const [savingCustomer, setSavingCustomer] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [checkingApiPayment, setCheckingApiPayment] = useState(false);
  const [retryingEmail, setRetryingEmail] = useState(false);
  const [confirmingManualPayment, setConfirmingManualPayment] = useState(false);
  const [manualTxNsuInput, setManualTxNsuInput] = useState('');
  const [manualObsInput, setManualObsInput] = useState('');
  const [loadingContingencyPreview, setLoadingContingencyPreview] = useState(false);
  const [contingencyPreview, setContingencyPreview] = useState<{
    recipient: string;
    replyTo: string;
    subject: string;
    text: string;
    templateKey: string;
    alreadySent: boolean;
  } | null>(null);
  const [markingManualDelivery, setMarkingManualDelivery] = useState(false);
  const [manualDeliveryChannel, setManualDeliveryChannel] = useState('E-mail Manual (treorianova@gmail.com)');
  const [manualDeliveryNote, setManualDeliveryNote] = useState('');
  const [opActionFeedback, setOpActionFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isTestingEmail, setIsTestingEmail] = useState(false);
  const [emailTestStatus, setEmailTestStatus] = useState<string | null>(null);
  const [emailTestResult, setEmailTestResult] = useState<{
    ok: boolean;
    smtpConfigured?: boolean;
    connectionEstablished?: boolean;
    messageAccepted?: boolean;
    fromAddress?: string | null;
    replyTo?: string;
    subject?: string;
    destinatarios?: string[];
    messageId?: string | null;
    message: string;
    error?: string | null;
  } | null>(null);
  const [readinessReport, setReadinessReport] = useState<any | null>(null);
  const [loadingReadiness, setLoadingReadiness] = useState(false);
  const [readinessError, setReadinessError] = useState<string | null>(null);

  // Devolutiva Editor State
  const [showDevolutivaModal, setShowDevolutivaModal] = useState(false);
  const [devolutivaOpCodigo, setDevolutivaOpCodigo] = useState('');
  const [devolutivaModalidade, setDevolutivaModalidade] = useState('1_marcha');
  const [devolutivaMarchas, setDevolutivaMarchas] = useState<string[]>(['M1']);
  const [devolutivaOperacaoTipo, setDevolutivaOperacaoTipo] = useState<'escolha' | 'd8' | 'tanto_faz'>('escolha');
  const [devolutivaMateria, setDevolutivaMateria] = useState('');
  const [devolutivaRecipientEmail, setDevolutivaRecipientEmail] = useState('');
  const [devolutivaIncludeInternalCopies, setDevolutivaIncludeInternalCopies] = useState(false);
  const [devolutivaMarcarConcluidaOnSend, setDevolutivaMarcarConcluidaOnSend] = useState(true);
  const [devolutivaText, setDevolutivaText] = useState('');
  const [isSavingDevolutiva, setIsSavingDevolutiva] = useState(false);
  const [isDraftingAI, setIsDraftingAI] = useState(false);
  const [devolutivaSaveSuccess, setDevolutivaSaveSuccess] = useState<{ codigo: string; message: string } | null>(null);
  const [isDownloadingDevolutiva, setIsDownloadingDevolutiva] = useState(false);
  const [isSendingDevolutivaEmail, setIsSendingDevolutivaEmail] = useState(false);
  const [isProcessingCombinedDevolutiva, setIsProcessingCombinedDevolutiva] = useState(false);
  const [devolutivaEmailFeedback, setDevolutivaEmailFeedback] = useState<{
    type: 'success' | 'warning' | 'error';
    message: string;
    destinatarios?: string[];
    resultados?: Array<{ email: string; accepted: boolean; messageId?: string | null; error?: string | null }>;
  } | null>(null);

  const MARCHAS_CATALOGO: { id: MarchaType; name: string; desc: string; ldc: string }[] = [
    { id: 'M1', name: 'Blindagem', desc: 'Proteger o que importa e evitar desgastes desnecessários', ldc: 'LDC I: R = C · mc² ± ∆ = E²' },
    { id: 'M2', name: 'Sustentação', desc: 'Preservar o que já funciona com estabilidade', ldc: 'LDC I: R = C · mc² ± ∆ = E²' },
    { id: 'M3', name: 'Régua', desc: 'Comparar opções e tornar diferenças visíveis antes de agir', ldc: 'LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc²·mc²' },
    { id: 'M4', name: 'Estrutura', desc: 'Organizar relações, definir arquitetura e dar forma ao sistema', ldc: 'LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc²·mc²' },
    { id: 'M5', name: 'Intervenção', desc: 'Agir no ponto de maior impacto para reorganização real', ldc: 'LDC II: R(t) = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² = mc²·mc²' },
    { id: 'M6', name: 'Fluxo', desc: 'Acompanhar possibilidades abertas e destravar trajetórias', ldc: 'LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴' },
    { id: 'M7', name: 'Compressão', desc: 'Enxugar excessos e concentrar o núcleo invariante', ldc: 'LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴' },
    { id: 'M8', name: 'Vácuo', desc: 'Suspender ruídos e observar o que permanece essencial', ldc: 'LDC III: R(t)² = λ · C · M · ((P ⇄ R) ± (∆ ⇄ ∇))² | λ′ = m²c⁴' },
  ];

  const handleTestEmail = async () => {
    if (!adminToken || adminRole !== 'master') return;
    setIsTestingEmail(true);
    setEmailTestStatus(null);
    setEmailTestResult(null);
    try {
      const res = await fetch('/api/faci/admin/test-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        const firstId = Array.isArray(data.resultadosIndividuais)
          ? data.resultadosIndividuais.find((r: any) => r?.messageId)?.messageId || null
          : null;
        setEmailTestStatus(data.message);
        setEmailTestResult({
          ok: Boolean(data.messageAccepted),
          smtpConfigured: Boolean(data.smtpConfigured),
          connectionEstablished: Boolean(data.connectionEstablished),
          messageAccepted: Boolean(data.messageAccepted),
          fromAddress: data.fromAddress || null,
          replyTo: data.replyTo || 'treorianova@gmail.com',
          subject: data.subject || '',
          destinatarios: Array.isArray(data.destinatarios) ? data.destinatarios : [],
          messageId: firstId,
          message: data.message || 'Teste executado.',
          error: data.error || null
        });
      } else {
        setEmailTestResult({
          ok: false,
          message: data.error || 'Erro ao executar teste de e-mail.',
          error: data.error || null
        });
      }
    } catch {
      setEmailTestResult({
        ok: false,
        message: 'Erro de conexão ao testar e-mail.'
      });
    } finally {
      setIsTestingEmail(false);
    }
  };

  const handleAuthenticate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) return;
    setIsAuthenticating(true);
    setAuthError('');
    try {
      const res = await fetch('/api/faci/admin/verify-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          username: usernameInput.trim(),
          password: passwordInput.trim() 
        })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        setAdminToken(data.token);
        setAdminRole(data.role || 'operator');
        setAdminUser(data.username || usernameInput);
        setAdminName(data.name || (data.role === 'master' ? 'Administrador F.A.C.I.' : 'Operador F.A.C.I.'));
      } else {
        setAuthError(data.error || 'Credenciais de acesso inválidas.');
      }
    } catch (err) {
      setAuthError('Erro de conexão ao autenticar.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    setAdminToken('');
    setAdminRole(null);
    setAdminUser('');
    setAdminName('');
    setPasswordInput('');
  };

  const fetchOperations = async () => {
    if (!adminToken) return;
    setLoading(true);
    try {
      const res = await fetch('/api/faci/admin/operations', {
        headers: {
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        }
      });
      if (res.status === 401) {
        handleLogout();
        setAuthError('Sessão expirada ou não autorizada.');
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setOperations(data.operations || []);
      }
    } catch (err) {
      console.error('Error loading admin operations:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchWebhooks = async () => {
    if (!adminToken) return;
    setLoadingWebhooks(true);
    try {
      const res = await fetch('/api/faci/admin/webhooks', {
        headers: {
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setWebhooksList(data.webhooks || []);
        setWebhooksReconcilerInfo(data.reconciler || null);
        setCloudTasksConfigured(typeof data.cloudTasksConfigured === 'boolean' ? data.cloudTasksConfigured : null);
      }
    } catch (err) {
      console.error('Error loading webhooks:', err);
    } finally {
      setLoadingWebhooks(false);
    }
  };

  const handleReprocessPending = async () => {
    if (!adminToken || reprocessingPending) return;
    setReprocessingPending(true);
    setReprocessFeedback(null);
    try {
      const res = await fetch('/api/faci/admin/reprocess-pending', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        }
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        if (data.skipped) {
          setReprocessFeedback({
            type: 'success',
            message: data.reason || 'Reconciliação concorrente já em andamento.'
          });
        } else {
          setReprocessFeedback({
            type: 'success',
            message: `Reprocessamento concluído: ${data.webhooksScanned || 0} webhook(s) (${data.webhooksProcessed || 0} proc.) • ${data.pendingOpsScanned || 0} pedido(s) pendente(s) (${data.pendingOpsConfirmed || 0} confirmado(s)) • ${data.emailsScanned || 0} e-mail(s) (${data.emailsSent || 0} enviado(s)).`
          });
        }
        await Promise.all([fetchWebhooks(), fetchOperations()]);
      } else {
        setReprocessFeedback({
          type: 'error',
          message: data.error || 'Falha ao reprocessar pendências pós-pagamento.'
        });
      }
    } catch {
      setReprocessFeedback({
        type: 'error',
        message: 'Erro de conexão ao executar reconciliação de pendências.'
      });
    } finally {
      setReprocessingPending(false);
    }
  };

  const fetchReadiness = async (probeSmtp = false) => {
    if (!adminToken) return;
    setLoadingReadiness(true);
    setReadinessError(null);
    try {
      const url = probeSmtp ? '/api/faci/admin/readiness?probe=true' : '/api/faci/admin/readiness';
      const res = await fetch(url, {
        headers: {
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setReadinessReport(data);
      } else {
        setReadinessError('Não foi possível consultar a prontidão operacional.');
      }
    } catch {
      setReadinessError('Erro de conexão ao consultar prontidão operacional.');
    } finally {
      setLoadingReadiness(false);
    }
  };

  useEffect(() => {
    if (adminToken) {
      fetchOperations();
    }
  }, [adminToken]);

  const handleCreateManual = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setManualCreateError(null);
    if (manualPaymentStatus === 'APROVADO' && manualSendPostPaymentEmail && !clienteEmail.trim()) {
      setManualCreateError('Informe um e-mail de cliente válido para enviar as instruções pós-pagamento no ato da criação.');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/faci/admin/create-manual', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          modalidade,
          clienteNome: clienteNome.trim() || 'Cliente Direto',
          clienteEmail: clienteEmail.trim(),
          metodoPagamento,
          paymentStatus: manualPaymentStatus,
          paymentConfirmed: manualPaymentStatus === 'APROVADO',
          sendPostPaymentEmail: manualPaymentStatus === 'APROVADO' ? manualSendPostPaymentEmail : false,
          transaction_nsu: manualPaymentStatus === 'APROVADO' ? (manualCreateTxNsu.trim() || undefined) : undefined,
          observacao: observacao.trim() || undefined
        })
      });

      const data = await res.json();
      if (res.ok && data.operacao) {
        setCreatedSuccessOp(data.operacao);
        setCreatedEmailDispatch(data.emailDispatch || null);
        fetchOperations();
      } else {
        setManualCreateError(data.error || 'Erro ao criar operação manual.');
      }
    } catch (err) {
      console.error('Error creating manual operation:', err);
      setManualCreateError('Erro de conexão ao criar operação manual.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStatus = async (codigo: string, novoEstado: string, obs?: string) => {
    if (!adminToken) return;
    setUpdatingStatus(true);
    try {
      const res = await fetch('/api/faci/admin/update-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          codigo,
          estado: novoEstado,
          observacao: obs || `Estado alterado manualmente para ${novoEstado}`
        })
      });

      const data = await res.json();
      if (res.ok && data.operacao) {
        setSelectedOp(data.operacao);
        fetchOperations();
      } else {
        alert(data.error || 'Erro ao atualizar status.');
      }
    } catch (err) {
      console.error('Error updating status:', err);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const findDevolutivaLinkedOperation = (rawCode: string): FACIOperacao | undefined => {
    const cleaned = (rawCode || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!cleaned || cleaned === 'AVULSO' || cleaned === 'F.A.C.I.' || cleaned === 'FACI') return undefined;
    const normalized = cleaned.startsWith('#')
      ? cleaned
      : cleaned.startsWith('F') && /^\d+$/.test(cleaned.slice(1))
        ? `#F${cleaned.slice(1).padStart(4, '0')}`
        : /^\d+$/.test(cleaned)
          ? `#F${cleaned.padStart(4, '0')}`
          : `#${cleaned}`;
    return operations.find(o => o.codigo.toUpperCase() === cleaned || o.codigo.toUpperCase() === normalized);
  };

  const getCanonicalTemplate = (code: string, mod: string, marchas: string[]) => {
    const dataHoje = new Date().toLocaleDateString('pt-BR');
    const marchasStr = marchas.length > 0 ? marchas.join(' + ') : 'M1';
    const modKey = (mod || '').trim();
    const precoFormatado =
      modKey === 'rapido' ? 'R$30 — F.A.C.I. Rápido (1 Conceito)' :
      modKey === '3_marchas' ? 'R$90 — Abre o Campo (até 3 Marchas)' :
      modKey === '2_marchas' ? 'R$70 — Participa da Composição (até 2 Marchas)' :
      modKey === 'assessoria_personalizada' ? 'R$150 — Agenciamento de Clareza / Assessoria Personalizada' :
      modKey === 'oficina_lentes' ? 'R$200 — Oficina de Lentes Informacionais N.O.V.A.' :
      modKey.includes('R$') ? modKey :
      'R$50 — Deixa Acontecer (1 Marcha)';
    const operacaoStr = devolutivaOperacaoTipo === 'd8' ? 'D8' : devolutivaOperacaoTipo === 'tanto_faz' ? 'Tanto Faz' : 'D8 + troca';

    return `DEVOLUTIVA
Data: ${dataHoje}
Modalidade: ${precoFormatado}
Operação: ${operacaoStr}
Marcha: ${marchasStr}

MATÉRIA RECEBIDA
${devolutivaMateria.trim() || 'Matéria submetida à operação de alinhamento e intervenção causal.'}

INTERVENÇÃO
A equipe recebeu a matéria e processou a intervenção causal sob o regime das Marchas ativadas (${marchasStr}).
1. Preservação de Integridade & Delimitação: Identifica-se a invariante estrutural da matéria, isolando ruídos secundários.
2. Reorganização Relacional: A matéria foi tensionada para expor onde pequenos ajustes produzem alavancagem sistêmica sem perda de coerência.
3. Horizonte de Ação: O caminho seguinte apoia-se na decisão deliberada do operador.

PONTOS EMERGENTES
• Invariante Causal: O núcleo da proposição permanece preservado.
• Ponto de Alavancagem: A intervenção evidenciou o ponto nodal dos acoplamentos primários.
• Regime Estabilizado: Direcionamento deliberado para sustentação sem dispersão.

ENCERRAMENTO
A operação foi concluída conforme a modalidade contratada.
Fim da intervenção.

Operadores F.A.C.I. | Ecossistema N.O.V.A.
Interface pública (Agente Sophira): https://ecossistema-n-o-v-a.ai.studio`;
  };

  const handleDownloadDevolutivaAdmin = (customText?: string, customCode?: string) => {
    setIsDownloadingDevolutiva(true);
    try {
      const textToDownload = customText || devolutivaText || getCanonicalTemplate(devolutivaOpCodigo, devolutivaModalidade, devolutivaMarchas);
      const blob = new Blob([textToDownload], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const dataHojeIso = new Date().toISOString().slice(0, 10);
      const codeClean = (customCode || devolutivaOpCodigo || 'FACI-AVULSO').replace(/[^a-zA-Z0-9_-]/g, '');
      link.href = url;
      link.download = `Devolutiva-${codeClean}-${dataHojeIso}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Erro ao baixar arquivo da devolutiva:', err);
    } finally {
      setIsDownloadingDevolutiva(false);
    }
  };

  const validateDevolutivaEmailInputs = (textToSend: string): { valid: boolean; error?: string } => {
    if (!textToSend.trim()) {
      return { valid: false, error: 'O texto da devolutiva não pode estar vazio.' };
    }
    const tokens = devolutivaRecipientEmail
      .split(/[,;]/)
      .map(s => s.trim())
      .filter(Boolean);
    const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;
    const invalidTokens = tokens.filter(t => !emailPattern.test(t) || t.length > 254 || /[\r\n\0<>]/.test(t));
    if (invalidTokens.length > 0) {
      return {
        valid: false,
        error: `Endereço(s) de e-mail destinatário inválido(s): ${invalidTokens.join(', ')}`
      };
    }
    if (tokens.length === 0 && !devolutivaIncludeInternalCopies) {
      return {
        valid: false,
        error: 'Informe ao menos um e-mail destinatário válido ou ative a cópia para os e-mails internos.'
      };
    }
    return { valid: true };
  };

  const handleSendDevolutivaEmailAdmin = async (customText?: string, customCode?: string) => {
    if (!adminToken || isSendingDevolutivaEmail) return false;
    const textToSend = customText || devolutivaText || getCanonicalTemplate(devolutivaOpCodigo, devolutivaModalidade, devolutivaMarchas);
    const inputCheck = validateDevolutivaEmailInputs(textToSend);
    if (!inputCheck.valid) {
      setDevolutivaEmailFeedback({
        type: 'error',
        message: inputCheck.error || 'Destinatário inválido.'
      });
      return false;
    }

    setIsSendingDevolutivaEmail(true);
    setDevolutivaEmailFeedback(null);

    const targetCode = (customCode !== undefined ? customCode : devolutivaOpCodigo).trim();
    const targetOp = findDevolutivaLinkedOperation(targetCode);

    try {
      const res = await fetch('/api/faci/send-devolutiva-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          devolutivaText: textToSend,
          codigo: targetOp ? targetOp.codigo : targetCode,
          modalidade: targetOp?.modalidadeNome || devolutivaModalidade,
          operacaoTipo: devolutivaOperacaoTipo,
          marchas: devolutivaMarchas,
          recipientEmail: devolutivaRecipientEmail.trim(),
          includeInternalCopies: devolutivaIncludeInternalCopies,
          marcarConcluida: targetOp ? devolutivaMarcarConcluidaOnSend : false
        })
      });

      const data = await res.json();
      if (targetOp) {
        fetchOperations();
        if (data.operacao && selectedOp?.codigo === data.operacao.codigo) {
          setSelectedOp(data.operacao);
        }
      }

      if (!res.ok || data.success === false) {
        setDevolutivaEmailFeedback({
          type: 'error',
          message: data.error || data.message || 'Falha ao despachar devolutiva por e-mail.',
          destinatarios: data.destinatarios,
          resultados: data.resultadosIndividuais
        });
        return false;
      }

      if (data.partialDelivery) {
        setDevolutivaEmailFeedback({
          type: 'warning',
          message: data.message || 'Devolutiva entregue parcialmente.',
          destinatarios: data.destinatarios,
          resultados: data.resultadosIndividuais
        });
        return true;
      }

      setDevolutivaEmailFeedback({
        type: 'success',
        message: data.message || 'Devolutiva enviada com sucesso!',
        destinatarios: data.destinatarios,
        resultados: data.resultadosIndividuais
      });
      return true;
    } catch (err: any) {
      console.error('Erro ao enviar e-mail da devolutiva:', err);
      setDevolutivaEmailFeedback({
        type: 'error',
        message: err?.message || 'Erro de conexão ao enviar e-mail da devolutiva.'
      });
      return false;
    } finally {
      setIsSendingDevolutivaEmail(false);
    }
  };

  const handleBaixarEEnviarAdmin = async () => {
    if (isProcessingCombinedDevolutiva || isSendingDevolutivaEmail) return;
    const textToSend = devolutivaText || getCanonicalTemplate(devolutivaOpCodigo, devolutivaModalidade, devolutivaMarchas);
    const inputCheck = validateDevolutivaEmailInputs(textToSend);
    if (!inputCheck.valid) {
      setDevolutivaEmailFeedback({
        type: 'error',
        message: inputCheck.error || 'Verifique o e-mail de destino antes de enviar.'
      });
      return;
    }

    setIsProcessingCombinedDevolutiva(true);
    try {
      handleDownloadDevolutivaAdmin();
      await handleSendDevolutivaEmailAdmin();
    } finally {
      setIsProcessingCombinedDevolutiva(false);
    }
  };

  const populateDevolutivaForm = (op?: FACIOperacao | null) => {
    setDevolutivaSaveSuccess(null);
    setDevolutivaEmailFeedback(null);
    if (op) {
      setDevolutivaOpCodigo(op.codigo);
      setDevolutivaModalidade(op.modalidade || '1_marcha');
      const initialMarchas =
        op.devolutiva?.marchas && op.devolutiva.marchas.length > 0
          ? op.devolutiva.marchas
          : op.marchas && op.marchas.length > 0
            ? op.marchas
            : ['M1'];
      setDevolutivaMarchas(initialMarchas);
      setDevolutivaMateria(op.materiaCliente || op.materia || '');
      setDevolutivaOperacaoTipo((op.devolutiva?.operacao as any) || 'escolha');
      setDevolutivaRecipientEmail(op.clienteEmail || '');
      setDevolutivaText(op.devolutiva?.rawResponse || op.devolutivaOficial || getCanonicalTemplate(op.codigo, op.modalidade || '1_marcha', initialMarchas));
    } else {
      setDevolutivaOpCodigo('');
      setDevolutivaModalidade('1_marcha');
      setDevolutivaMarchas(['M1']);
      setDevolutivaMateria('');
      setDevolutivaOperacaoTipo('escolha');
      setDevolutivaRecipientEmail('');
      setDevolutivaText(getCanonicalTemplate('', '1_marcha', ['M1']));
    }
  };

  const handleDevolutivaCodeChange = (nextValue: string) => {
    const upper = nextValue.toUpperCase();
    const prevMatched = findDevolutivaLinkedOperation(devolutivaOpCodigo);
    setDevolutivaOpCodigo(upper);
    const nextMatched = findDevolutivaLinkedOperation(upper);
    if (nextMatched && nextMatched.codigo !== prevMatched?.codigo) {
      if (nextMatched.clienteEmail) {
        setDevolutivaRecipientEmail(nextMatched.clienteEmail);
      } else if (prevMatched?.clienteEmail && devolutivaRecipientEmail === prevMatched.clienteEmail) {
        setDevolutivaRecipientEmail('');
      }
      if (nextMatched.modalidade) {
        setDevolutivaModalidade(nextMatched.modalidade);
      }
      if (nextMatched.materiaCliente || nextMatched.materia) {
        setDevolutivaMateria(nextMatched.materiaCliente || nextMatched.materia || '');
      }
    }
  };

  const handleOpenDevolutivaModal = (op?: FACIOperacao) => {
    populateDevolutivaForm(op || null);
    setShowDevolutivaModal(true);
  };

  const handleDraftDevolutivaAI = async () => {
    if (isDraftingAI) return;
    setIsDraftingAI(true);
    try {
      const targetOp = findDevolutivaLinkedOperation(devolutivaOpCodigo);
      const res = await fetch('/api/faci/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {})
        },
        body: JSON.stringify({
          codigo: targetOp ? targetOp.codigo : (devolutivaOpCodigo.trim() || 'AVULSO'),
          materia: devolutivaMateria.trim() || 'Desafio de alinhamento estrutural e tomada de decisão estratégica',
          modalidade: devolutivaModalidade,
          operacaoTipo: devolutivaOperacaoTipo === 'd8' ? 'd8' : 'escolha',
          marchasEscolhidas: devolutivaMarchas
        })
      });

      const data = await res.json();
      if (data.rawResponse) {
        setDevolutivaText(data.rawResponse);
      } else {
        alert(data.error || 'Não foi possível gerar a devolutiva com o Operador F.A.C.I..');
      }
    } catch (err) {
      console.error('Error drafting F.A.C.I. devolutiva:', err);
      alert('Erro de conexão ao acionar o Operador F.A.C.I..');
    } finally {
      setIsDraftingAI(false);
    }
  };

  const handleSaveDevolutiva = async (marcarConcluida: boolean = true) => {
    if (!adminToken) return;
    const targetOp = findDevolutivaLinkedOperation(devolutivaOpCodigo);
    if (!devolutivaOpCodigo.trim() || !targetOp) {
      alert('Para salvar no histórico de pedidos, informe um código #F cadastrado. Para envios avulsos sem venda, utilize Enviar E-mail ou Baixar (.txt).');
      return;
    }
    if (!devolutivaText.trim()) {
      alert('O texto da devolutiva não pode estar vazio.');
      return;
    }

    setIsSavingDevolutiva(true);
    try {
      const res = await fetch('/api/faci/admin/save-devolutiva', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          codigo: targetOp.codigo,
          devolutivaText: devolutivaText.trim(),
          marchas: devolutivaMarchas,
          operacaoTipo: devolutivaOperacaoTipo,
          modalidade: devolutivaModalidade,
          clienteNome: targetOp.clienteNome,
          clienteEmail: targetOp.clienteEmail,
          marcarConcluida
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setDevolutivaSaveSuccess({
          codigo: data.codigo || targetOp.codigo,
          message: data.message || 'Devolutiva oficial salva e registrada com sucesso!'
        });
        fetchOperations();
      } else {
        alert(data.error || 'Erro ao salvar devolutiva.');
      }
    } catch (err) {
      console.error('Error saving devolutiva:', err);
      alert('Erro de conexão ao salvar devolutiva.');
    } finally {
      setIsSavingDevolutiva(false);
    }
  };

  if (!adminToken) {
    return (
      <div id="faci-admin-auth-gate" className="w-full bg-[#0a0f18] border border-amber-500/40 rounded-2xl p-6 sm:p-8 text-slate-200 shadow-2xl space-y-5 max-w-md mx-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-mono font-bold text-amber-200">Autenticação Administrativa F.A.C.I.</h3>
              <p className="text-[11px] text-slate-400">Insira suas credenciais de acesso para prosseguir</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleAuthenticate} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-mono font-bold text-slate-300">
              Usuário / Credencial:
            </label>
            <input
              type="text"
              placeholder="Digite o identificador de usuário..."
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-mono font-bold text-slate-300">
              Senha de Acesso:
            </label>
            <input
              type="password"
              placeholder="Digite a senha..."
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
            />
          </div>

          {authError && (
            <div className="p-2.5 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="submit"
              disabled={isAuthenticating || !passwordInput.trim()}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold font-mono flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all shadow-md shadow-amber-500/20"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isAuthenticating ? 'Validando Credenciais...' : 'Acessar Painel Administrativo'}</span>
            </button>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs font-mono border border-slate-800 transition-colors cursor-pointer text-center"
              >
                ← Voltar para Área do Cliente
              </button>
            )}
          </div>
        </form>
      </div>
    );
  }

  const handleCheckInfinitePayApi = async (codigo: string, order_nsu: string) => {
    setCheckingApiPayment(true);
    setOpActionFeedback(null);
    try {
      const res = await fetch('/api/faci/check-payment-api', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(adminToken ? { 'x-admin-key': adminToken, 'Authorization': `Bearer ${adminToken}` } : {})
        },
        body: JSON.stringify({ codigo, order_nsu })
      });
      const data = await res.json();
      if (data.operacao) {
        setSelectedOp(data.operacao);
        fetchOperations();
        setOpActionFeedback({
          type: data.isApproved ? 'success' : 'error',
          message: data.message || (data.isApproved ? 'Pagamento APROVADO confirmado via API!' : 'Pagamento ainda não aprovado na API.')
        });
      } else {
        setOpActionFeedback({
          type: 'error',
          message: data.error || 'Erro ao consultar pagamento na API InfinitePay.'
        });
      }
    } catch (err) {
      console.error('Error checking API payment:', err);
      setOpActionFeedback({ type: 'error', message: 'Erro de conexão ao consultar API InfinitePay.' });
    } finally {
      setCheckingApiPayment(false);
    }
  };

  const handleRetryPostPaymentEmail = async (codigo: string, order_nsu: string) => {
    if (!adminToken) return;
    setRetryingEmail(true);
    setOpActionFeedback(null);
    try {
      const res = await fetch('/api/faci/admin/retry-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ codigo, order_nsu })
      });
      const data = await res.json();
      if (data.operacao) {
        setSelectedOp(data.operacao);
        fetchOperations();
      }
      if (res.ok && data.success) {
        setOpActionFeedback({
          type: 'success',
          message: data.message || 'E-mail pós-pagamento enviado ao comprador cadastrado.'
        });
      } else {
        setOpActionFeedback({
          type: 'error',
          message: data.error || 'Falha ao reenviar e-mail pós-pagamento.'
        });
      }
    } catch {
      setOpActionFeedback({
        type: 'error',
        message: 'Erro de conexão ao tentar reenviar o e-mail pós-pagamento.'
      });
    } finally {
      setRetryingEmail(false);
    }
  };

  const resetModalContingencyState = () => {
    setManualTxNsuInput('');
    setManualObsInput('');
    setContingencyPreview(null);
    setManualDeliveryChannel('E-mail Manual (treorianova@gmail.com)');
    setManualDeliveryNote('');
  };

  const openSelectedOperationModal = (op: FACIOperacao) => {
    setOpActionFeedback(null);
    resetModalContingencyState();
    setEditClienteNome(op.clienteNome || '');
    setEditClienteEmail(op.clienteEmail || '');
    setEditResetEmailForResend(false);
    setSelectedOp(op);
  };

  const handleSaveCustomerInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || !selectedOp || savingCustomer) return;
    setSavingCustomer(true);
    setOpActionFeedback(null);
    try {
      const res = await fetch('/api/faci/admin/update-customer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          codigo: selectedOp.codigo,
          clienteNome: editClienteNome.trim(),
          clienteEmail: editClienteEmail.trim(),
          resetEmailForResend: editResetEmailForResend
        })
      });
      const data = await res.json();
      if (data.operacao) {
        setSelectedOp(data.operacao);
        setEditClienteNome(data.operacao.clienteNome || '');
        setEditClienteEmail(data.operacao.clienteEmail || '');
        setEditResetEmailForResend(false);
        fetchOperations();
      }
      if (res.ok && data.success) {
        setOpActionFeedback({
          type: 'success',
          message: data.message || 'Dados do cliente atualizados com sucesso.'
        });
      } else {
        setOpActionFeedback({
          type: 'error',
          message: data.error || 'Não foi possível atualizar os dados do cliente.'
        });
      }
    } catch {
      setOpActionFeedback({
        type: 'error',
        message: 'Erro de conexão ao salvar dados do cliente.'
      });
    } finally {
      setSavingCustomer(false);
    }
  };

  const handleConfirmManualPayment = async (codigo: string, order_nsu: string) => {
    if (!adminToken) return;
    setConfirmingManualPayment(true);
    setOpActionFeedback(null);
    try {
      const res = await fetch('/api/faci/admin/confirm-operation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          codigo,
          order_nsu,
          transaction_nsu: manualTxNsuInput.trim() || undefined,
          observacao: manualObsInput.trim() || 'Confirmado manualmente pelo operador no painel após conferência.',
          triggerEmail: true
        })
      });
      const data = await res.json();
      if (data.operacao) {
        setSelectedOp(data.operacao);
        fetchOperations();
      }
      if (res.ok && data.success) {
        setManualTxNsuInput('');
        setManualObsInput('');
        setOpActionFeedback({
          type: 'success',
          message: data.message || 'Pagamento confirmado manualmente com rastreabilidade (ADMIN).'
        });
      } else {
        setOpActionFeedback({
          type: 'error',
          message: data.error || 'Não foi possível confirmar o pagamento manualmente.'
        });
      }
    } catch {
      setOpActionFeedback({
        type: 'error',
        message: 'Erro de conexão ao registrar confirmação manual de pagamento.'
      });
    } finally {
      setConfirmingManualPayment(false);
    }
  };

  const handleLoadContingencyEmailPreview = async (codigo: string, order_nsu: string) => {
    if (!adminToken) return;
    setLoadingContingencyPreview(true);
    setOpActionFeedback(null);
    try {
      const res = await fetch('/api/faci/admin/contingency-email-preview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ codigo, order_nsu })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setContingencyPreview({
          recipient: data.recipient || '',
          replyTo: data.replyTo || 'treorianova@gmail.com',
          subject: data.subject || '',
          text: data.text || '',
          templateKey: data.templateKey || '',
          alreadySent: Boolean(data.alreadySent)
        });
      } else {
        setOpActionFeedback({
          type: 'error',
          message: data.error || 'Não foi possível gerar o modelo oficial para contingência manual.'
        });
      }
    } catch {
      setOpActionFeedback({
        type: 'error',
        message: 'Erro de conexão ao carregar modelo oficial de entrega.'
      });
    } finally {
      setLoadingContingencyPreview(false);
    }
  };

  const handleMarkManualDelivery = async (codigo: string, order_nsu: string) => {
    if (!adminToken) return;
    setMarkingManualDelivery(true);
    setOpActionFeedback(null);
    try {
      const res = await fetch('/api/faci/admin/mark-manual-delivery', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          codigo,
          order_nsu,
          deliveryChannel: manualDeliveryChannel,
          observacao: manualDeliveryNote.trim() || undefined
        })
      });
      const data = await res.json();
      if (data.operacao) {
        setSelectedOp(data.operacao);
        fetchOperations();
      }
      if (res.ok && data.success) {
        setManualDeliveryNote('');
        setContingencyPreview((prev) => (prev ? { ...prev, alreadySent: true } : prev));
        setOpActionFeedback({
          type: 'success',
          message: data.message || 'Entrega pós-pagamento registrada com sucesso na contingência manual.'
        });
      } else {
        setOpActionFeedback({
          type: 'error',
          message: data.error || 'Não foi possível registrar a entrega manual.'
        });
      }
    } catch {
      setOpActionFeedback({
        type: 'error',
        message: 'Erro de conexão ao registrar conclusão de entrega manual.'
      });
    } finally {
      setMarkingManualDelivery(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filtered = operations.filter((op) => {
    const term = searchTerm.toLowerCase().trim();
    const matchesTerm =
      !term ||
      op.codigo.toLowerCase().includes(term) ||
      (op.clienteNome && op.clienteNome.toLowerCase().includes(term)) ||
      (op.clienteEmail && op.clienteEmail.toLowerCase().includes(term)) ||
      op.order_nsu.toLowerCase().includes(term) ||
      (op.transaction_nsu && op.transaction_nsu.toLowerCase().includes(term));

    const matchesState = filterState === 'ALL' || op.estado === filterState;
    const normalizedOrigin = op.origem === 'MANUAL' ? 'MANUAL' : 'ONLINE_INFINITEPAY';
    const matchesOrigin = filterOrigin === 'ALL' || normalizedOrigin === filterOrigin;
    return matchesTerm && matchesState && matchesOrigin;
  });

  return (
    <div id="faci-admin-panel" className="w-full bg-[#0a0f18] border border-amber-500/30 rounded-2xl p-4 sm:p-6 text-slate-200 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-amber-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400">
            {adminRole === 'master' ? <ShieldCheck className="w-5 h-5 text-amber-400" /> : <UserCheck className="w-5 h-5 text-blue-400" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-amber-200">Painel Administrativo F.A.C.I.</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                adminRole === 'master'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-blue-500/20 text-blue-300 border-blue-500/40'
              }`}>
                {adminRole === 'master' ? 'MPW (eu.wolvo)' : 'OPERADOR (admin)'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {adminRole === 'master'
                ? `Sessão autenticada como MPW (${adminName}) — Acesso pleno a todas as funções e auditorias.`
                : `Sessão autenticada como Operador Padrão (${adminName}) — Acesso focado no ciclo operacional e acompanhamento de pedidos.`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {adminRole === 'master' && (
            <button
              id="admin-test-email-btn"
              onClick={handleTestEmail}
              disabled={isTestingEmail}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
              title="Disparar teste de e-mail de notificação para os destinatários cadastrados sem alterar dados"
            >
              <Mail className={`w-3.5 h-3.5 ${isTestingEmail ? 'animate-bounce' : ''}`} />
              <span>{isTestingEmail ? 'Testando...' : 'Testar E-mail'}</span>
            </button>
          )}

          <button
            id="admin-create-manual-btn"
            onClick={() => {
              setCreatedSuccessOp(null);
              setCreatedEmailDispatch(null);
              setManualCreateError(null);
              setManualPaymentStatus('PENDENTE');
              setManualSendPostPaymentEmail(true);
              setManualCreateTxNsu('');
              setShowCreateModal(true);
            }}
            className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-lg shadow-amber-500/10 cursor-pointer"
            title="Criar pedido/serviço e gerar código F.A.C.I."
          >
            <PlusCircle className="w-4 h-4" />
            <span>Comprar / Criar Serviço F.A.C.I.</span>
          </button>

          <button
            id="admin-open-devolutiva-btn"
            onClick={() => handleOpenDevolutivaModal()}
            className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-lg shadow-purple-600/20 cursor-pointer"
            title="Criar e emitir devolutiva oficial para o cliente"
          >
            <Edit3 className="w-4 h-4" />
            <span>Emitir Devolutiva</span>
          </button>

          <button
            id="admin-refresh-btn"
            onClick={fetchOperations}
            disabled={loading}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            title="Atualizar lista"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={handleLogout}
            className="px-3 py-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold transition-colors cursor-pointer"
            title="Encerrar sessão administrativa"
          >
            Sair
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {emailTestResult && (
        <div className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
          emailTestResult.ok
            ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
            : 'bg-rose-950/50 border-rose-500/40 text-rose-200'
        }`}>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono font-bold">
              Diagnóstico SMTP — {emailTestResult.ok ? 'ENVIO REAL ACEITO' : 'FALHA / PENDÊNCIA'}
            </span>
            <button
              type="button"
              onClick={() => setEmailTestResult(null)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>{emailTestResult.message}</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1 text-[11px] font-mono text-slate-300">
            <div>smtpConfigured: <strong>{String(Boolean(emailTestResult.smtpConfigured))}</strong></div>
            <div>Conexão Gmail: <strong>{emailTestResult.connectionEstablished ? 'SIM' : 'NÃO'}</strong></div>
            {emailTestResult.fromAddress && <div>Remetente: <strong>{emailTestResult.fromAddress}</strong></div>}
            {emailTestResult.replyTo && <div>Reply-To: <strong>{emailTestResult.replyTo}</strong></div>}
            {emailTestResult.destinatarios && emailTestResult.destinatarios.length > 0 && (
              <div>Destinatários: <strong>{emailTestResult.destinatarios.join(', ')}</strong></div>
            )}
            {emailTestResult.messageId && <div className="truncate">Message-ID: <strong>{emailTestResult.messageId}</strong></div>}
            {emailTestResult.subject && <div className="sm:col-span-2 truncate">Assunto: <strong>{emailTestResult.subject}</strong></div>}
            {emailTestResult.error && <div className="sm:col-span-2 text-rose-300">Erro: {emailTestResult.error}</div>}
          </div>
        </div>
      )}

      {/* Admin Operational Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-amber-500/20 pb-3">
        <button
          type="button"
          onClick={() => setAdminTab('wizard')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
            adminTab === 'wizard'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Executar F.A.C.I. (Operação Canônica)</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('operations')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
            adminTab === 'operations'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Gestão de Operações & Pedidos ({operations.length})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setAdminTab('devolutiva');
            if (!devolutivaOpCodigo && !devolutivaText.trim()) {
              populateDevolutivaForm(operations[0] || null);
            }
          }}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
            adminTab === 'devolutiva'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'bg-slate-900/80 text-slate-400 hover:text-purple-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Emitir / Gerenciar Devolutivas</span>
        </button>

        {adminRole === 'master' && (
          <button
            type="button"
            onClick={() => {
              setAdminTab('webhooks');
              fetchWebhooks();
            }}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
              adminTab === 'webhooks'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Webhooks InfinitePay (MPW)</span>
          </button>
        )}

        {adminRole === 'master' && (
          <button
            type="button"
            onClick={() => setAdminTab('architecture')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
              adminTab === 'architecture'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Arquitetura & Fluxo (MPW)</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setAdminTab('sophira')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
            adminTab === 'sophira'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
              : 'bg-slate-900/80 text-slate-400 hover:text-emerald-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Wand2 className="w-4 h-4" />
          <span>Sophira Operacional</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('studies')}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
            adminTab === 'studies'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          <span>Estudos do Ecossistema (N.O.V.A.)</span>
        </button>
      </div>

      {adminTab === 'sophira' && (
        <FACIAdminSophiraTab
          adminToken={adminToken}
          operations={operations}
          onOperationsChanged={fetchOperations}
          onOpenDevolutivaFromSophira={(draft) => {
            setDevolutivaSaveSuccess(null);
            setDevolutivaEmailFeedback(null);
            if (draft.codigo !== undefined) setDevolutivaOpCodigo(draft.codigo);
            if (draft.modalidade) setDevolutivaModalidade(draft.modalidade);
            if (draft.marchas && draft.marchas.length > 0) setDevolutivaMarchas(draft.marchas);
            if (draft.recipientEmail !== undefined) setDevolutivaRecipientEmail(draft.recipientEmail);
            if (draft.materia !== undefined) setDevolutivaMateria(draft.materia);
            if (draft.devolutivaText !== undefined) setDevolutivaText(draft.devolutivaText);
            setAdminTab('devolutiva');
          }}
        />
      )}

      {adminTab === 'devolutiva' && (() => {
        const linkedDevolutivaOp = findDevolutivaLinkedOperation(devolutivaOpCodigo);
        const linkedEmailHistory = linkedDevolutivaOp?.devolutiva?.enviosEmail || [];
        return (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="p-4 rounded-xl bg-slate-900/90 border border-purple-500/40 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-purple-300 font-mono font-bold text-sm">
                  <Edit3 className="w-4 h-4 text-purple-400" />
                  <span>Central de Emissão & Redação de Devolutivas F.A.C.I.</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => populateDevolutivaForm(null)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
                    title="Limpar código #F para redigir e enviar uma devolutiva avulsa"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Envio Avulso (Sem #F)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenDevolutivaModal()}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Nova Devolutiva</span>
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Redija, gere e envie devolutivas vinculadas a uma operação <strong>#F</strong> (preservando associação, estado e histórico) ou realize envios manuais <strong>avulsos</strong> diretamente para qualquer e-mail de destino informado.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1 space-y-2">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  Operações Disponíveis ({operations.length})
                </h4>
                <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
                  {operations.map((op) => (
                    <div
                      key={op.codigo}
                      onClick={() => populateDevolutivaForm(op)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${
                        linkedDevolutivaOp?.codigo === op.codigo
                          ? 'bg-purple-950/60 border-purple-500 text-purple-100 shadow-md shadow-purple-500/10'
                          : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-900 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-xs font-bold">
                        <span className="text-amber-300">{op.codigo}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                          op.estado === 'CONCLUÍDA'
                            ? 'bg-slate-800 text-slate-400'
                            : 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                        }`}>
                          {op.estado}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 truncate mt-1">
                        {op.clienteNome || 'Cliente Anônimo'} • {op.modalidadeNome || op.modalidade}
                      </div>
                      {op.clienteEmail && (
                        <div className="text-[10px] text-sky-300/80 truncate mt-0.5 font-mono">
                          {op.clienteEmail}
                        </div>
                      )}
                      {op.devolutiva ? (
                        <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          <span>
                            Devolutiva Registrada
                            {Array.isArray(op.devolutiva.enviosEmail) && op.devolutiva.enviosEmail.length > 0
                              ? ` • ${op.devolutiva.enviosEmail.length} envio(s)`
                              : ''}
                          </span>
                        </div>
                      ) : (
                        <div className="text-[10px] text-amber-400 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>Pendente de Devolutiva</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div>
                    <span className="text-xs font-mono font-bold text-slate-400">Modo / Operação em Edição:</span>
                    <div className="text-sm font-mono font-bold text-amber-300 flex items-center gap-2">
                      <span>{linkedDevolutivaOp ? `${linkedDevolutivaOp.codigo} (${linkedDevolutivaOp.estado})` : (devolutivaOpCodigo.trim() ? `${devolutivaOpCodigo.trim()} (Referência Avulsa)` : 'Envio Avulso (Sem vínculo #F)')}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDevolutivaText(getCanonicalTemplate(devolutivaOpCodigo, devolutivaModalidade, devolutivaMarchas))}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1 border border-slate-700 cursor-pointer"
                      title="Carregar layout canônico F.A.C.I."
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Modelo Canônico</span>
                    </button>
                    <button
                      type="button"
                      disabled={isDraftingAI}
                      onClick={handleDraftDevolutivaAI}
                      className="px-2.5 py-1.5 rounded-lg bg-purple-600/80 hover:bg-purple-600 text-white text-xs font-mono font-bold flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                      title="Executar intervenção e gerar devolutiva com o Operador F.A.C.I."
                    >
                      <Wand2 className={`w-3.5 h-3.5 ${isDraftingAI ? 'animate-spin' : ''}`} />
                      <span>{isDraftingAI ? 'Operando...' : 'Devolutiva F.A.C.I.'}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-3 text-xs font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-slate-400 font-bold font-mono">Código da Operação (opcional):</label>
                        {devolutivaOpCodigo && (
                          <button
                            type="button"
                            onClick={() => {
                              setDevolutivaOpCodigo('');
                              setDevolutivaEmailFeedback(null);
                              setDevolutivaSaveSuccess(null);
                            }}
                            className="text-[10px] font-mono text-amber-400 hover:text-amber-300 underline cursor-pointer"
                          >
                            Desvincular (Avulso)
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={devolutivaOpCodigo}
                        onChange={(e) => handleDevolutivaCodeChange(e.target.value)}
                        placeholder="Ex.: #F0001 ou deixe vazio p/ avulso"
                        className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 font-bold mb-1 font-mono">Modalidade:</label>
                      <select
                        value={devolutivaModalidade}
                        onChange={(e) => setDevolutivaModalidade(e.target.value)}
                        className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                      >
                        <option value="rapido">R$30 — Rápido (1 Conceito)</option>
                        <option value="1_marcha">R$50 — Deixa Acontecer (1 Marcha)</option>
                        <option value="2_marchas">R$70 — Composição (2 Marchas)</option>
                        <option value="3_marchas">R$90 — Abre o Campo (3 Marchas)</option>
                        <option value="assessoria_personalizada">R$150 — Agenciamento de Clareza / Assessoria</option>
                        <option value="oficina_lentes">R$200 — Oficina de Lentes Informacionais N.O.V.A.</option>
                      </select>
                    </div>
                  </div>

                  {/* Destinatário editável & opções de disparo SMTP */}
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="text-slate-300 font-bold font-mono flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-emerald-400" />
                        <span>E-mail(s) do Destinatário (editável):</span>
                      </label>
                      {linkedDevolutivaOp?.clienteEmail && (
                        <button
                          type="button"
                          onClick={() => setDevolutivaRecipientEmail(linkedDevolutivaOp.clienteEmail || '')}
                          className="text-[10px] font-mono text-sky-300 hover:text-sky-200 underline cursor-pointer"
                        >
                          Restaurar e-mail da operação ({linkedDevolutivaOp.clienteEmail})
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={devolutivaRecipientEmail}
                      onChange={(e) => setDevolutivaRecipientEmail(e.target.value)}
                      placeholder="cliente@exemplo.com (ou vários separados por vírgula)"
                      className="w-full p-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 font-mono text-xs focus:outline-none focus:border-emerald-500"
                    />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-300">
                      <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={devolutivaIncludeInternalCopies}
                          onChange={(e) => setDevolutivaIncludeInternalCopies(e.target.checked)}
                          className="rounded border-slate-600 bg-slate-900 text-amber-500 focus:ring-amber-500"
                        />
                        <span>Enviar cópia para os e-mails internos (treorianova@gmail.com / equipe)</span>
                      </label>
                      {linkedDevolutivaOp && (
                        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={devolutivaMarcarConcluidaOnSend}
                            onChange={(e) => setDevolutivaMarcarConcluidaOnSend(e.target.checked)}
                            className="rounded border-slate-600 bg-slate-900 text-purple-500 focus:ring-purple-500"
                          />
                          <span>Concluir {linkedDevolutivaOp.codigo} após entrega SMTP</span>
                        </label>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-bold mb-1.5 font-mono">
                      Marcha(s) Aplicada(s) na Devolutiva:
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {MARCHAS_CATALOGO.map((m) => {
                        const isSelected = devolutivaMarchas.includes(m.id);
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => {
                              if (isSelected) {
                                setDevolutivaMarchas(devolutivaMarchas.filter(x => x !== m.id));
                              } else {
                                setDevolutivaMarchas([...devolutivaMarchas, m.id]);
                              }
                            }}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                              isSelected
                                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                            }`}
                          >
                            <MarchaSymbol id={m.id} size="xs" showFrame={false} />
                            <span>{m.id} ({m.name.split(' ')[0]})</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-bold mb-1 font-mono">Matéria do Cliente / Contexto:</label>
                    <textarea
                      rows={2}
                      value={devolutivaMateria}
                      onChange={(e) => setDevolutivaMateria(e.target.value)}
                      placeholder="Descreva brevemente a matéria enviada pelo cliente..."
                      className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 font-sans focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-bold mb-1 font-mono">Texto Oficial da Devolutiva (Markdown / Texto):</label>
                    <textarea
                      rows={12}
                      value={devolutivaText}
                      onChange={(e) => setDevolutivaText(e.target.value)}
                      placeholder="Escreva a devolutiva final para o cliente..."
                      className="w-full p-3 bg-slate-900/90 border border-slate-700/80 rounded-xl text-slate-200 font-mono text-xs focus:outline-none focus:border-purple-500 whitespace-pre-wrap leading-relaxed"
                    />
                  </div>

                  {devolutivaEmailFeedback && (
                    <div className={`p-3 rounded-xl border text-xs space-y-2 ${
                      devolutivaEmailFeedback.type === 'success'
                        ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
                        : devolutivaEmailFeedback.type === 'warning'
                          ? 'bg-amber-950/80 border-amber-500/40 text-amber-200'
                          : 'bg-rose-950/80 border-rose-500/40 text-rose-200'
                    }`}>
                      <div className="flex items-start gap-2 font-bold">
                        {devolutivaEmailFeedback.type === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${devolutivaEmailFeedback.type === 'warning' ? 'text-amber-400' : 'text-rose-400'}`} />
                        )}
                        <span>{devolutivaEmailFeedback.message}</span>
                      </div>
                      {devolutivaEmailFeedback.resultados && devolutivaEmailFeedback.resultados.length > 0 && (
                        <div className="space-y-1 pl-6 text-[11px] font-mono">
                          {devolutivaEmailFeedback.resultados.map((r, idx) => (
                            <div key={`${r.email}-${idx}`} className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/60 px-2 py-1 rounded">
                              <span>{r.email}</span>
                              {r.accepted ? (
                                <span className="text-emerald-300">Entregue {r.messageId ? `(${r.messageId})` : ''}</span>
                              ) : (
                                <span className="text-rose-300">Falha: {r.error || 'Erro SMTP'}</span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {devolutivaSaveSuccess && (
                    <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{devolutivaSaveSuccess.message} (Código: <strong>{devolutivaSaveSuccess.codigo}</strong>)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(devolutivaSaveSuccess.codigo, 'dev-success')}
                        className="px-2 py-1 rounded bg-emerald-900 text-emerald-200 text-[10px] font-mono font-bold"
                      >
                        {copiedCode === 'dev-success' ? 'Copiado!' : 'Copiar Código'}
                      </button>
                    </div>
                  )}

                  {linkedEmailHistory.length > 0 && (
                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5 text-[11px]">
                      <div className="font-mono font-bold text-slate-400 uppercase text-[10px]">
                        Histórico de Envios da Operação {linkedDevolutivaOp?.codigo} ({linkedEmailHistory.length})
                      </div>
                      <div className="space-y-1 max-h-28 overflow-y-auto">
                        {[...linkedEmailHistory].reverse().map((h) => (
                          <div key={h.id} className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/70 px-2 py-1 rounded border border-slate-800/80 font-mono">
                            <span className="text-slate-300">
                              {h.timestampBr} • {h.recipients.join(', ')}
                            </span>
                            <span className={
                              h.status === 'delivered'
                                ? 'text-emerald-400'
                                : h.status === 'partial'
                                  ? 'text-amber-400'
                                  : 'text-rose-400'
                            }>
                              {h.status === 'delivered' ? 'Entregue' : h.status === 'partial' ? 'Parcial' : 'Falhou'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={isDownloadingDevolutiva || isProcessingCombinedDevolutiva || !devolutivaText.trim()}
                        onClick={() => handleDownloadDevolutivaAdmin()}
                        className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 border border-slate-700 cursor-pointer disabled:opacity-50"
                        title="Baixar arquivo de texto da devolutiva"
                      >
                        {isDownloadingDevolutiva ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                        ) : (
                          <Download className="w-3.5 h-3.5 text-amber-400" />
                        )}
                        <span>Baixar (.txt)</span>
                      </button>

                      <button
                        type="button"
                        disabled={isSendingDevolutivaEmail || isProcessingCombinedDevolutiva || !devolutivaText.trim()}
                        onClick={() => handleSendDevolutivaEmailAdmin()}
                        className="px-3.5 py-2 rounded-xl bg-emerald-950 hover:bg-emerald-900/80 text-emerald-200 border border-emerald-500/40 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        title="Enviar devolutiva para o(s) destinatário(s) informado(s)"
                      >
                        {isSendingDevolutivaEmail ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                        ) : (
                          <Mail className="w-3.5 h-3.5 text-emerald-400" />
                        )}
                        <span>Enviar E-mail</span>
                      </button>

                      <button
                        type="button"
                        disabled={isProcessingCombinedDevolutiva || isDownloadingDevolutiva || isSendingDevolutivaEmail || !devolutivaText.trim()}
                        onClick={handleBaixarEEnviarAdmin}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20 disabled:opacity-50"
                        title="Baixar e enviar para os destinatários informados"
                      >
                        {isProcessingCombinedDevolutiva ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-950" />
                        ) : (
                          <Download className="w-3.5 h-3.5" />
                        )}
                        <span>Baixar & Enviar</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isSavingDevolutiva || !linkedDevolutivaOp}
                        onClick={() => handleSaveDevolutiva(false)}
                        title={linkedDevolutivaOp ? 'Salvar rascunho na operação vinculada' : 'Disponível quando houver uma operação #F vinculada'}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold transition-colors cursor-pointer disabled:opacity-40"
                      >
                        Salvar Rascunho
                      </button>
                      <button
                        type="button"
                        disabled={isSavingDevolutiva || !devolutivaText.trim() || !linkedDevolutivaOp}
                        onClick={() => handleSaveDevolutiva(true)}
                        title={linkedDevolutivaOp ? 'Salvar e concluir operação #F' : 'Disponível quando houver uma operação #F vinculada'}
                        className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-bold flex items-center gap-2 shadow-lg shadow-purple-600/30 cursor-pointer disabled:opacity-40"
                      >
                        <CheckCheck className="w-4 h-4" />
                        <span>{isSavingDevolutiva ? 'Salvando...' : 'Salvar & Concluir Operação'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {adminTab === 'studies' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <FACIEcosystemStudiesView adminToken={adminToken} />
        </div>
      )}

      {adminTab === 'wizard' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-amber-500/30 flex items-center justify-between gap-3 text-xs font-mono text-amber-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Ambiente Operacional Autenticado — Token Ativo em Memória</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Intervenções F.A.C.I. autenticadas enviadas com autorização formal.
            </span>
          </div>

          <FACICycleWizard
            adminToken={adminToken}
            onComplete={() => {
              fetchOperations();
            }}
          />
        </div>
      )}

      {adminTab === 'webhooks' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-200 font-mono">Webhooks (InfinitePay) & Reconciliador Pós-Pagamento</h3>
              <p className="text-xs text-slate-400">Eventos persistidos no PostgreSQL, fallback headless e reprocessamento durável de pendências.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                id="admin-reprocess-pending-btn"
                type="button"
                onClick={handleReprocessPending}
                disabled={reprocessingPending}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${reprocessingPending ? 'animate-spin' : ''}`} />
                <span>{reprocessingPending ? 'Reprocessando...' : 'Reprocessar Pendências'}</span>
              </button>
              <button
                onClick={fetchWebhooks}
                disabled={loadingWebhooks}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingWebhooks ? 'animate-spin' : ''}`} />
                <span>Atualizar</span>
              </button>
            </div>
          </div>

          {reprocessFeedback && (
            <div className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
              reprocessFeedback.type === 'success'
                ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/70 border-rose-500/40 text-rose-200'
            }`}>
              {reprocessFeedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>{reprocessFeedback.message}</span>
            </div>
          )}

          {webhooksReconcilerInfo && (
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-[11px] font-mono">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-amber-300 font-bold">
                  Fila Assíncrona & Reconciliador Durável
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                  cloudTasksConfigured
                    ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
                    : 'bg-amber-950/80 border-amber-500/40 text-amber-300'
                }`}>
                  {cloudTasksConfigured ? 'Cloud Tasks Ativo + Fallback Inline' : 'Fallback Inline PG + Reconciliador'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-slate-300">
                <div>Timer em memória: <strong>{webhooksReconcilerInfo.active ? `Ativo (${Math.round((webhooksReconcilerInfo.intervalMs || 60000) / 1000)}s)` : 'Inativo'}</strong></div>
                <div>Última execução: <strong>{webhooksReconcilerInfo.lastRunAt || 'Ainda não executado'}</strong></div>
                <div>Gatilho: <strong>{webhooksReconcilerInfo.lastTrigger || '—'}</strong></div>
              </div>
              {webhooksReconcilerInfo.lastError && (
                <div className="text-rose-300">Último erro do reconciliador: {webhooksReconcilerInfo.lastError}</div>
              )}
              {webhooksReconcilerInfo.scaleToZeroNotice && (
                <div className="p-2 rounded-lg bg-slate-950/80 border border-amber-500/20 text-slate-300 font-sans">
                  {webhooksReconcilerInfo.scaleToZeroNotice}
                </div>
              )}
            </div>
          )}

          <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-950/60 p-4 font-mono text-xs">
            {webhooksList.length === 0 ? (
              <div className="py-8 text-center text-slate-500">
                {loadingWebhooks ? 'Carregando webhooks...' : 'Nenhum webhook registrado recentemente no banco.'}
              </div>
            ) : (
              <div className="space-y-3">
                {webhooksList.map((wh, idx) => (
                  <div key={wh.id || idx} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 border-b border-slate-800 pb-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-amber-400 font-bold">{wh.status || 'payment_event'}</span>
                        {wh.codigo && <span className="text-slate-300">({wh.codigo})</span>}
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          wh.isApproved
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}>
                          {wh.isApproved ? 'VERIFICADO' : 'PENDENTE/NÃO APROVADO'}
                        </span>
                        {wh.processingStatus && (
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                            wh.processingStatus === 'processed' || wh.processingStatus === 'ignored_duplicate'
                              ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/30'
                              : wh.processingStatus === 'dead_letter'
                              ? 'bg-rose-950/70 text-rose-300 border-rose-500/30'
                              : 'bg-amber-950/70 text-amber-300 border-amber-500/30'
                          }`}>
                            fila: {wh.processingStatus}
                          </span>
                        )}
                      </div>
                      <span>{wh.timestamp || 'Recente'}</span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-400">
                      <span>order_nsu: <strong className="text-slate-200">{wh.order_nsu || '—'}</strong></span>
                      <span>transaction_nsu: <strong className="text-slate-200">{wh.transaction_nsu || '—'}</strong></span>
                      {wh.slug && <span>slug: <strong className="text-slate-200">{wh.slug}</strong></span>}
                      {typeof wh.processingAttempts === 'number' && (
                        <span>tentativas: <strong className="text-slate-200">{wh.processingAttempts}</strong></span>
                      )}
                      {wh.nextReconcileAt && (
                        <span>próxima reconciliação: <strong className="text-slate-200">{wh.nextReconcileAt}</strong></span>
                      )}
                    </div>
                    {wh.lastProcessingError && (
                      <div className="p-2 rounded bg-rose-950/40 border border-rose-500/30 text-[10px] text-rose-200">
                        Último erro: {wh.lastProcessingError}
                      </div>
                    )}
                    <pre className="text-[10px] text-slate-300 overflow-x-auto whitespace-pre-wrap">
                      {JSON.stringify(wh.rawPayload || wh, null, 2)}
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {adminTab === 'architecture' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-mono font-bold text-xs">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Arquitetura & Fluxo Interno de Operação F.A.C.I.</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              <strong>Contratação / Pagamento</strong> (Loja / Checkout InfinitePay) → <strong>Entrada da Matéria & Configuração</strong> (via Wizard Administrativo ou Formulário) → <strong>Execução F.A.C.I.</strong> (conduzida pelo <strong>Operador Especializado Operador F.A.C.I.</strong> ou Operador Humano) → <strong>Devolutiva</strong> oficial entregue ao cliente.
            </p>
            <p className="text-[11px] text-slate-400 italic">
              *Nota Operacional: A SophiRa atua como interface pública exploratória do ecossistema e não executa intervenções; os operadores F.A.C.I. são técnico especializado responsável pela intervenção F.A.C.I. e emissão da devolutiva padronizada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
              <span className="text-amber-400 font-bold block">1. Modalidades de Intervenção Causal</span>
              <ul className="text-slate-300 text-[11px] font-sans space-y-1 list-disc list-inside">
                <li><strong>Rápido (R$ 30)</strong>: 1 Conceito / intervenção pontual direta.</li>
                <li><strong>Deixa Acontecer (R$ 50)</strong>: 1 Marcha (sorteio D8 ou escolha técnica).</li>
                <li><strong>Composição (R$ 70)</strong>: 2 Marchas combinadas (vetor duplo).</li>
                <li><strong>Abre o Campo (R$ 90)</strong>: 3 Marchas + abertura de múltiplas hipóteses.</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
              <span className="text-amber-400 font-bold block">2. Segurança de Execução e Token</span>
              <p className="text-slate-300 text-[11px] font-sans leading-relaxed">
                As rotas de execução do ciclo operacional (<code>/api/faci/execute</code>, <code>/api/faci/admin/*</code>) exigem token de autenticação administrativa. Clientes no frontend público acessam apenas a vitrine e a contratação.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-mono font-bold text-slate-200">
                  Prontidão de Produção & Pós-Pagamento Automatizado
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fetchReadiness(false)}
                  disabled={loadingReadiness}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-mono flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingReadiness ? 'animate-spin' : ''}`} />
                  <span>Verificar Prontidão</span>
                </button>
                <button
                  type="button"
                  onClick={() => fetchReadiness(true)}
                  disabled={loadingReadiness}
                  className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 text-[11px] font-mono flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Testar Conexão SMTP</span>
                </button>
              </div>
            </div>

            {readinessError && (
              <div className="p-2.5 rounded-lg bg-rose-950/50 border border-rose-500/30 text-rose-300 text-[11px] font-mono">
                {readinessError}
              </div>
            )}

            {readinessReport ? (
              <div className="space-y-3 text-[11px] font-mono">
                <div className={`p-2.5 rounded-lg border flex items-center justify-between ${
                  readinessReport.readyForAutomatedPostPayment
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                    : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                }`}>
                  <span className="flex items-center gap-2 font-bold">
                    {readinessReport.readyForAutomatedPostPayment ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                    )}
                    {readinessReport.readyForAutomatedPostPayment
                      ? 'Pronto para pós-pagamento automatizado em produção'
                      : 'Pendências de infraestrutura / ambiente detectadas'}
                  </span>
                  <span className="text-[10px] opacity-80">
                    modo: {readinessReport.storageMode} ({readinessReport.environment})
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                    <span className="text-slate-400 block">Banco Durável (PostgreSQL)</span>
                    <span className={readinessReport.checks?.database?.connected ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {readinessReport.checks?.database?.connected
                        ? `Conectado (${readinessReport.checks?.database?.connectionType})`
                        : readinessReport.checks?.database?.failClosedActive
                        ? 'Fail-closed ativo (503)'
                        : 'Não conectado / não configurado'}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                    <span className="text-slate-400 block">InfinitePay & Webhook</span>
                    <span className={readinessReport.checks?.infinitePay?.handleConfigured ? 'text-emerald-400 font-bold' : 'text-amber-300 font-bold'}>
                      Handle: {readinessReport.checks?.infinitePay?.handleConfigured ? 'OK' : 'Pendente'} | API Key: {readinessReport.checks?.infinitePay?.apiKeyConfigured ? 'OK' : 'Opcional'}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                    <span className="text-slate-400 block">SMTP & Formulário Privado</span>
                    <span className={readinessReport.checks?.smtp?.configured ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      SMTP: {readinessReport.checks?.smtp?.configured ? 'Configurado' : 'Ausente'} | Form: {(readinessReport.checks?.privateClientForm?.envOverrideConfigured || readinessReport.checks?.privateClientForm?.configured) ? 'Configurado' : 'Padrão Protegido'}
                    </span>
                  </div>
                </div>

                {readinessReport.checks?.asyncQueue && (
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-slate-300 font-bold">
                        Processamento Durável & Reconciliação: {readinessReport.checks.asyncQueue.webhookFallbackMode}
                      </span>
                      <span className={readinessReport.checks.asyncQueue.cloudTasksConfigured ? 'text-emerald-400 font-bold' : 'text-amber-300 font-bold'}>
                        Cloud Tasks: {readinessReport.checks.asyncQueue.cloudTasksConfigured ? 'Configurado' : 'Modo Inline + Reconciliador'}
                      </span>
                    </div>
                    {readinessReport.checks.asyncQueue.inProcessReconciler && (
                      <div className="text-slate-400">
                        Reconciliador em memória: {readinessReport.checks.asyncQueue.inProcessReconciler.active ? 'Ativo' : 'Inativo'} • Última execução: {readinessReport.checks.asyncQueue.inProcessReconciler.lastRunAt || '—'} • Último Cloud Scheduler: {readinessReport.checks.asyncQueue.lastScheduledRunAt || 'Aguardando disparo externo'}
                      </div>
                    )}
                    <div className={readinessReport.checks.asyncQueue.schedulerAuthConfigured ? 'text-emerald-400' : 'text-amber-300'}>
                      Autenticação Cloud Scheduler (OIDC / Token): {readinessReport.checks.asyncQueue.schedulerAuthConfigured ? 'Configurada no backend' : 'Pendente de variável externa'}
                    </div>
                    {readinessReport.checks.asyncQueue.scaleToZeroCaveat && (
                      <div className="text-slate-300 font-sans pt-0.5">
                        {readinessReport.checks.asyncQueue.scaleToZeroCaveat}
                      </div>
                    )}
                  </div>
                )}

                {Array.isArray(readinessReport.missingOrPending) && readinessReport.missingOrPending.length > 0 && (
                  <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1">
                    <span className="text-amber-300 font-bold block">Pendências / Alertas:</span>
                    <ul className="list-disc list-inside text-slate-300 font-sans space-y-0.5">
                      {readinessReport.missingOrPending.map((item: string, idx: number) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-[11px] text-slate-400 font-sans">
                Clique em &quot;Verificar Prontidão&quot; para consultar o estado atual do banco PostgreSQL, InfinitePay, SMTP, URL pública e credenciais administrativas.
              </p>
            )}
          </div>
        </div>
      )}

      {adminTab === 'operations' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Filters and Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar por identificador, cliente, e-mail, order_nsu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-900/90 border border-slate-700/80 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
          {['ALL', 'DISPONÍVEL', 'AGUARDANDO HUMANO', 'EM OPERAÇÃO', 'CONCLUÍDA', 'PENDENTE', 'CANCELADA'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterState(st)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-medium transition-colors whitespace-nowrap cursor-pointer ${
                filterState === st
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
              }`}
            >
              {st === 'ALL' ? 'Todos' : st}
            </button>
          ))}
          <span className="text-slate-700 px-1">|</span>
          {(
            [
              { id: 'ALL', label: 'Todas Origens' },
              { id: 'ONLINE_INFINITEPAY', label: 'Online InfinitePay' },
              { id: 'MANUAL', label: 'Manual' }
            ] as const
          ).map((org) => (
            <button
              key={org.id}
              onClick={() => setFilterOrigin(org.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-medium transition-colors whitespace-nowrap cursor-pointer ${
                filterOrigin === org.id
                  ? 'bg-purple-600 text-white font-bold'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
              }`}
            >
              {org.label}
            </button>
          ))}
        </div>
      </div>

      {/* Operations Table */}
      <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-950/60">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-wider font-mono">
            <tr>
              <th className="py-3 px-3">Código</th>
              <th className="py-3 px-3">Modalidade</th>
              <th className="py-3 px-3">Origem</th>
              <th className="py-3 px-3">Cliente</th>
              <th className="py-3 px-3">Pagamento</th>
              <th className="py-3 px-3">Estado</th>
              <th className="py-3 px-3">Data</th>
              <th className="py-3 px-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-slate-500">
                  {loading ? 'Carregando operações...' : 'Nenhuma operação encontrada com os filtros atuais.'}
                </td>
              </tr>
            ) : (
              filtered.map((op) => {
                const isAvail = op.estado === 'DISPONÍVEL';
                const isHuman = op.estado === 'AGUARDANDO HUMANO';
                const isDone = op.estado === 'CONCLUÍDA';
                const isPending = op.estado === 'PENDENTE';

                return (
                  <tr key={op.codigo} className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-3 px-3 font-bold text-amber-300">
                      <div className="flex items-center gap-1.5">
                        <span>{op.codigo}</span>
                        <button
                          onClick={() => copyToClipboard(op.codigo, op.codigo)}
                          className="text-slate-500 hover:text-slate-300"
                          title="Copiar código"
                        >
                          {copiedCode === op.codigo ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      <div>R$ {op.valor.toFixed(2)}</div>
                      <div className="text-[10px] text-slate-500">{op.modalidade}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          op.origem === 'MANUAL'
                            ? 'bg-purple-950/80 border border-purple-500/40 text-purple-300'
                            : 'bg-blue-950/80 border border-blue-500/40 text-blue-300'
                        }`}
                      >
                        {op.origem || 'ONLINE'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      <div className="font-sans font-medium text-slate-200">{op.clienteNome || 'Anônimo'}</div>
                      <div className="text-[10px] text-slate-500">{op.clienteEmail || '—'}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-col items-start gap-1">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            op.pagamento === 'APROVADO'
                              ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-300'
                              : 'bg-amber-950/80 border border-amber-500/40 text-amber-300'
                          }`}
                        >
                          {op.pagamento}
                        </span>
                        {op.emailStatus && op.emailStatus !== 'pending_payment' && (
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                              op.emailStatus === 'email_sent'
                                ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/30'
                                : op.emailStatus === 'email_failed'
                                ? 'bg-rose-950/70 text-rose-300 border border-rose-500/30'
                                : 'bg-amber-950/70 text-amber-300 border border-amber-500/30'
                            }`}
                          >
                            {op.emailStatus === 'email_sent'
                              ? 'E-MAIL ENVIADO'
                              : op.emailStatus === 'email_failed'
                              ? 'FALHA NO E-MAIL'
                              : op.emailStatus === 'email_sending'
                              ? 'ENVIANDO E-MAIL'
                              : 'E-MAIL PENDENTE'}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isAvail
                            ? 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-300'
                            : isHuman
                            ? 'bg-amber-950/80 border border-amber-500/50 text-amber-300'
                            : isDone
                            ? 'bg-slate-800 border border-slate-700 text-slate-300'
                            : isPending
                            ? 'bg-rose-950/80 border border-rose-500/50 text-rose-300'
                            : 'bg-slate-900 text-slate-400'
                        }`}
                      >
                        {op.estado}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-400 text-[10px]">
                      {op.paidAt || op.createdAt}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            handleOpenDevolutivaModal(op);
                          }}
                          className="px-2 py-1 rounded bg-purple-950/80 hover:bg-purple-900 text-purple-300 text-[10px] font-sans font-bold border border-purple-500/40 transition-colors"
                          title="Emitir ou editar devolutiva desta operação"
                        >
                          Devolutiva
                        </button>
                        <button
                          onClick={() => openSelectedOperationModal(op)}
                          className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-sans font-medium border border-slate-700 transition-colors cursor-pointer"
                        >
                          Detalhes
                        </button>
                        {onSelectCodeToUse && isAvail && (
                          <button
                            onClick={() => onSelectCodeToUse(op.codigo)}
                            className="px-2 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[10px] font-sans font-bold border border-amber-500/40 transition-colors"
                          >
                            Usar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )}

      {/* MODAL: Criar Operação Manual */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0e1626] border border-amber-500/40 rounded-2xl p-6 shadow-2xl space-y-4 text-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-amber-200">Comprar / Criar Serviço F.A.C.I. (Admin)</h3>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {createdSuccessOp ? (
              <div className="space-y-4 py-3">
                <div className={`p-4 rounded-xl border text-center space-y-2 ${
                  createdSuccessOp.pagamento === 'APROVADO'
                    ? 'bg-emerald-950/60 border-emerald-500/40'
                    : 'bg-amber-950/50 border-amber-500/40'
                }`}>
                  {createdSuccessOp.pagamento === 'APROVADO' ? (
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  ) : (
                    <Clock className="w-8 h-8 text-amber-400 mx-auto" />
                  )}
                  <h4 className="text-sm font-bold text-slate-100">
                    {createdSuccessOp.pagamento === 'APROVADO'
                      ? 'Operação F.A.C.I. Criada e Liberada!'
                      : 'Operação F.A.C.I. Criada como PENDENTE!'}
                  </h4>
                  <div className="text-2xl font-mono font-bold text-white tracking-wider bg-slate-900/80 py-2 rounded-lg border border-slate-700">
                    {createdSuccessOp.codigo}
                  </div>
                  <p className="text-xs text-slate-300">
                    Modalidade: {createdSuccessOp.modalidadeNome} • Origem: MANUAL • Pagamento: <strong>{createdSuccessOp.pagamento}</strong> • Estado: <strong>{createdSuccessOp.estado}</strong>
                  </p>
                  {createdSuccessOp.pagamento !== 'APROVADO' ? (
                    <p className="text-[11px] text-amber-200/90">
                      Instruções pós-pagamento e formulário privado bloqueados até que o pagamento seja confirmado em &quot;Detalhes&quot;.
                    </p>
                  ) : createdEmailDispatch?.sent ? (
                    <p className="text-[11px] text-emerald-300">
                      E-mail pós-pagamento com as instruções oficiais e link do formulário privado enviado para {createdSuccessOp.clienteEmail}.
                    </p>
                  ) : createdEmailDispatch?.error ? (
                    <p className="text-[11px] text-rose-300">
                      Operação liberada, porém houve falha no envio automático de e-mail: {createdEmailDispatch.error}
                    </p>
                  ) : (
                    <p className="text-[11px] text-slate-400">
                      Operação liberada. Você pode reenviar ou enviar instruções em &quot;Detalhes&quot; ou emitir a devolutiva abaixo.
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <button
                    onClick={() => copyToClipboard(createdSuccessOp.codigo, 'modal-created')}
                    className="flex-1 min-w-[120px] py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 border border-slate-700 cursor-pointer"
                  >
                    {copiedCode === 'modal-created' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>Copiar Código</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                      handleOpenDevolutivaModal(createdSuccessOp);
                    }}
                    className="flex-1 min-w-[140px] py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-purple-600/20 cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Emitir Devolutiva</span>
                  </button>

                  {onSelectCodeToUse && createdSuccessOp.estado === 'DISPONÍVEL' && (
                    <button
                      onClick={() => {
                        onSelectCodeToUse(createdSuccessOp.codigo);
                        setShowCreateModal(false);
                      }}
                      className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Executar no Ciclo F.A.C.I.</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreateManual} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Modalidade Contratada</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                    <button
                      type="button"
                      onClick={() => setModalidade('rapido')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        modalidade === 'rapido'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-mono text-sm font-bold text-amber-300">R$ 30</div>
                      <div className="text-[10px]">Rápido (1 Conc.)</div>
                      <div className="text-[9px] text-slate-500">Até 24h</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalidade('1_marcha')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        modalidade === '1_marcha'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-mono text-sm font-bold text-amber-300">R$ 50</div>
                      <div className="text-[10px]">Deixa Acontecer</div>
                      <div className="text-[9px] text-slate-500">Até 48h</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalidade('assessoria_personalizada')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        modalidade === 'assessoria_personalizada'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-mono text-sm font-bold text-amber-300">R$ 150</div>
                      <div className="text-[10px]">Sessão Clareza</div>
                      <div className="text-[9px] text-slate-500">Até 1h</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalidade('2_marchas')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        modalidade === '2_marchas'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-mono text-sm font-bold text-amber-300">R$ 70</div>
                      <div className="text-[10px]">Composição</div>
                      <div className="text-[9px] text-slate-500">Até 48h</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalidade('3_marchas')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        modalidade === '3_marchas'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-mono text-sm font-bold text-amber-300">R$ 90</div>
                      <div className="text-[10px]">Abre o Campo</div>
                      <div className="text-[9px] text-slate-500">Até 48h</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalidade('oficina_lentes')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        modalidade === 'oficina_lentes'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-mono text-sm font-bold text-amber-300">R$ 200</div>
                      <div className="text-[10px]">Oficina Lentes</div>
                      <div className="text-[9px] text-slate-500">Até 48h</div>
                    </button>
                  </div>
                </div>

                {/* Situação Financeira Inicial: PENDENTE vs APROVADO */}
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                  <label className="block text-slate-300 font-bold font-mono text-[11px]">Situação do Pagamento nesta Criação Manual</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setManualPaymentStatus('PENDENTE')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        manualPaymentStatus === 'PENDENTE'
                          ? 'bg-amber-950/60 border-amber-500 text-amber-200'
                          : 'bg-slate-950 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-mono font-bold text-xs">PENDENTE (Aguardando pagamento)</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">Bloqueia formulário privado e e-mail pós-pagamento até confirmação posterior.</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setManualPaymentStatus('APROVADO')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        manualPaymentStatus === 'APROVADO'
                          ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                          : 'bg-slate-950 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-mono font-bold text-xs">APROVADO (Pagamento já conferido)</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">Libera a operação para DISPONÍVEL e permite enviar instruções pós-pagamento.</div>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Nome do Cliente</label>
                    <input
                      type="text"
                      placeholder="Ex: Nome do Cliente"
                      value={clienteNome}
                      onChange={(e) => setClienteNome(e.target.value)}
                      className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">E-mail {manualPaymentStatus === 'APROVADO' && manualSendPostPaymentEmail ? '(Obrigatório para envio)' : '(Opcional)'}</label>
                    <input
                      type="email"
                      placeholder="cliente@email.com"
                      value={clienteEmail}
                      onChange={(e) => setClienteEmail(e.target.value)}
                      className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Método de Recebimento</label>
                    <select
                      value={metodoPagamento}
                      onChange={(e: any) => setMetodoPagamento(e.target.value)}
                      className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-amber-500"
                    >
                      <option value="Pix">Pix Direto</option>
                      <option value="Dinheiro">Dinheiro / Presencial</option>
                      <option value="Cartão">Cartão (Maquininha/Outro)</option>
                      <option value="Cortesia">Cortesia / Validação Técnica</option>
                    </select>
                  </div>
                  {manualPaymentStatus === 'APROVADO' && (
                    <div>
                      <label className="block text-slate-300 font-bold mb-1">Referência / Comprovante (Opcional)</label>
                      <input
                        type="text"
                        placeholder="Ex: TX-PIX-123 ou comprovante"
                        value={manualCreateTxNsu}
                        onChange={(e) => setManualCreateTxNsu(e.target.value)}
                        className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 font-mono focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  )}
                </div>

                {manualPaymentStatus === 'APROVADO' && (
                  <label className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-200 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={manualSendPostPaymentEmail}
                      onChange={(e) => setManualSendPostPaymentEmail(e.target.checked)}
                      className="rounded border-slate-600 bg-slate-900 text-emerald-500 focus:ring-emerald-500"
                    />
                    <span>Enviar instruções pós-pagamento e formulário privado por e-mail ao cliente agora</span>
                  </label>
                )}

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Observação Interna</label>
                  <textarea
                    rows={2}
                    placeholder="Ex: Acordo direto via WhatsApp / Atendimento manual"
                    value={observacao}
                    onChange={(e) => setObservacao(e.target.value)}
                    className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>

                {manualCreateError && (
                  <div className="p-2.5 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-200 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{manualCreateError}</span>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting
                      ? 'Gerando...'
                      : manualPaymentStatus === 'APROVADO'
                        ? 'Confirmar e Liberar Operação'
                        : 'Registrar como PENDENTE'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL DEDICADO: Redigir / Emitir Devolutiva */}
      {showDevolutivaModal && (() => {
        const modalLinkedOp = findDevolutivaLinkedOperation(devolutivaOpCodigo);
        const modalEmailHistory = modalLinkedOp?.devolutiva?.enviosEmail || [];
        return (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-3xl bg-[#0e1626] border border-purple-500/40 rounded-2xl p-6 shadow-2xl space-y-4 text-slate-200 max-h-[92vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-purple-950 border border-purple-500/40 flex items-center justify-center text-purple-300">
                    <Edit3 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-purple-200">Redigir & Emitir Devolutiva F.A.C.I.</h3>
                    <p className="text-[11px] text-slate-400">
                      {modalLinkedOp
                        ? `Vinculada a ${modalLinkedOp.codigo} (${modalLinkedOp.estado}) — preserva associação e histórico`
                        : 'Modo avulso ativo: gere e envie por e-mail sem precisar de venda cadastrada'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowDevolutivaModal(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-slate-300 font-bold font-mono">Código #F (opcional):</label>
                      {devolutivaOpCodigo && (
                        <button
                          type="button"
                          onClick={() => {
                            setDevolutivaOpCodigo('');
                            setDevolutivaEmailFeedback(null);
                            setDevolutivaSaveSuccess(null);
                          }}
                          className="text-[10px] font-mono text-amber-400 hover:text-amber-300 underline cursor-pointer"
                        >
                          Avulso
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={devolutivaOpCodigo}
                      onChange={(e) => handleDevolutivaCodeChange(e.target.value)}
                      placeholder="Ex.: #F0001 ou vazio"
                      className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1 font-mono">Modalidade:</label>
                    <select
                      value={devolutivaModalidade}
                      onChange={(e) => setDevolutivaModalidade(e.target.value)}
                      className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 font-mono"
                    >
                      <option value="rapido">R$30 — Rápido (1 Conceito)</option>
                      <option value="1_marcha">R$50 — Deixa Acontecer (1 Marcha)</option>
                      <option value="2_marchas">R$70 — Composição (2 Marchas)</option>
                      <option value="3_marchas">R$90 — Abre o Campo (3 Marchas)</option>
                      <option value="assessoria_personalizada">R$150 — Agenciamento de Clareza / Assessoria</option>
                      <option value="oficina_lentes">R$200 — Oficina de Lentes Informacionais N.O.V.A.</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1 font-mono">Tipo de Operação:</label>
                    <select
                      value={devolutivaOperacaoTipo}
                      onChange={(e) => setDevolutivaOperacaoTipo(e.target.value as any)}
                      className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 font-mono"
                    >
                      <option value="escolha">Escolha Direta de Marchas</option>
                      <option value="d8">Sorteio Canônico D8</option>
                      <option value="tanto_faz">Intervenção Completa (Tanto Faz)</option>
                    </select>
                  </div>
                </div>

                {/* Destinatário editável no modal */}
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-slate-300 font-bold font-mono flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-emerald-400" />
                      <span>E-mail(s) do Destinatário (editável):</span>
                    </label>
                    {modalLinkedOp?.clienteEmail && (
                      <button
                        type="button"
                        onClick={() => setDevolutivaRecipientEmail(modalLinkedOp.clienteEmail || '')}
                        className="text-[10px] font-mono text-sky-300 hover:text-sky-200 underline cursor-pointer"
                      >
                        Usar e-mail de {modalLinkedOp.codigo} ({modalLinkedOp.clienteEmail})
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={devolutivaRecipientEmail}
                    onChange={(e) => setDevolutivaRecipientEmail(e.target.value)}
                    placeholder="cliente@exemplo.com (ou vários separados por vírgula)"
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 font-mono text-xs focus:outline-none focus:border-emerald-500"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-300">
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={devolutivaIncludeInternalCopies}
                        onChange={(e) => setDevolutivaIncludeInternalCopies(e.target.checked)}
                        className="rounded border-slate-600 bg-slate-900 text-amber-500 focus:ring-amber-500"
                      />
                      <span>Enviar cópia para os e-mails internos</span>
                    </label>
                    {modalLinkedOp && (
                      <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={devolutivaMarcarConcluidaOnSend}
                          onChange={(e) => setDevolutivaMarcarConcluidaOnSend(e.target.checked)}
                          className="rounded border-slate-600 bg-slate-900 text-purple-500 focus:ring-purple-500"
                        />
                        <span>Concluir {modalLinkedOp.codigo} após entrega SMTP</span>
                      </label>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5 font-mono">
                    Marcha(s) Aplicada(s) na Análise:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {MARCHAS_CATALOGO.map((m) => {
                      const isSelected = devolutivaMarchas.includes(m.id);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setDevolutivaMarchas(devolutivaMarchas.filter(x => x !== m.id));
                            } else {
                              setDevolutivaMarchas([...devolutivaMarchas, m.id]);
                            }
                          }}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                            isSelected
                              ? 'bg-amber-500 text-slate-950 font-bold shadow'
                              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                          }`}
                        >
                          <MarchaSymbol id={m.id} size="xs" showFrame={false} />
                          <span>{m.id} ({m.name.split(' ')[0]})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1 font-mono">Matéria do Cliente:</label>
                  <textarea
                    rows={2}
                    value={devolutivaMateria}
                    onChange={(e) => setDevolutivaMateria(e.target.value)}
                    placeholder="Contexto ou texto original enviado pelo cliente..."
                    className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 font-sans focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-slate-300 font-bold font-mono">Texto Oficial da Devolutiva:</label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setDevolutivaText(getCanonicalTemplate(devolutivaOpCodigo, devolutivaModalidade, devolutivaMarchas))}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-mono flex items-center gap-1 border border-slate-700 cursor-pointer"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Estrutura Canônica</span>
                      </button>
                      <button
                        type="button"
                        disabled={isDraftingAI}
                        onClick={handleDraftDevolutivaAI}
                        className="px-2 py-1 rounded bg-purple-600/80 hover:bg-purple-600 text-white text-[11px] font-mono font-bold flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                        title="Executar intervenção e gerar devolutiva com o Operador F.A.C.I."
                      >
                        <Wand2 className={`w-3 h-3 ${isDraftingAI ? 'animate-spin' : ''}`} />
                        <span>{isDraftingAI ? 'Operando...' : 'Devolutiva F.A.C.I.'}</span>
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={12}
                    value={devolutivaText}
                    onChange={(e) => setDevolutivaText(e.target.value)}
                    placeholder="Escreva aqui a devolutiva formal..."
                    className="w-full p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-slate-100 font-mono text-xs focus:outline-none focus:border-purple-500 whitespace-pre-wrap leading-relaxed"
                  />
                </div>

                {devolutivaEmailFeedback && (
                  <div className={`p-3 rounded-xl border text-xs space-y-2 ${
                    devolutivaEmailFeedback.type === 'success'
                      ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
                      : devolutivaEmailFeedback.type === 'warning'
                        ? 'bg-amber-950/80 border-amber-500/40 text-amber-200'
                        : 'bg-rose-950/80 border-rose-500/40 text-rose-200'
                  }`}>
                    <div className="flex items-start gap-2 font-bold">
                      {devolutivaEmailFeedback.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${devolutivaEmailFeedback.type === 'warning' ? 'text-amber-400' : 'text-rose-400'}`} />
                      )}
                      <span>{devolutivaEmailFeedback.message}</span>
                    </div>
                    {devolutivaEmailFeedback.resultados && devolutivaEmailFeedback.resultados.length > 0 && (
                      <div className="space-y-1 pl-6 text-[11px] font-mono">
                        {devolutivaEmailFeedback.resultados.map((r, idx) => (
                          <div key={`${r.email}-${idx}`} className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/60 px-2 py-1 rounded">
                            <span>{r.email}</span>
                            {r.accepted ? (
                              <span className="text-emerald-300">Entregue {r.messageId ? `(${r.messageId})` : ''}</span>
                            ) : (
                              <span className="text-rose-300">Falha: {r.error || 'Erro SMTP'}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {devolutivaSaveSuccess && (
                  <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs space-y-2">
                    <div className="flex items-center gap-2 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{devolutivaSaveSuccess.message}</span>
                    </div>
                    <div className="flex items-center justify-between bg-slate-900/90 p-2 rounded-lg border border-emerald-500/30">
                      <span className="font-mono text-sm text-amber-300 font-bold">{devolutivaSaveSuccess.codigo}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(devolutivaSaveSuccess.codigo, 'modal-dev-success')}
                        className="px-2 py-1 rounded bg-emerald-900 text-emerald-200 text-[10px] font-mono font-bold"
                      >
                        {copiedCode === 'modal-dev-success' ? 'Copiado!' : 'Copiar Código'}
                      </button>
                    </div>
                  </div>
                )}

                {modalEmailHistory.length > 0 && (
                  <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5 text-[11px]">
                    <div className="font-mono font-bold text-slate-400 uppercase text-[10px]">
                      Histórico de Envios da Operação {modalLinkedOp?.codigo} ({modalEmailHistory.length})
                    </div>
                    <div className="space-y-1 max-h-24 overflow-y-auto">
                      {[...modalEmailHistory].reverse().map((h) => (
                        <div key={h.id} className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/70 px-2 py-1 rounded border border-slate-800/80 font-mono">
                          <span className="text-slate-300">{h.timestampBr} • {h.recipients.join(', ')}</span>
                          <span className={h.status === 'delivered' ? 'text-emerald-400' : h.status === 'partial' ? 'text-amber-400' : 'text-rose-400'}>
                            {h.status === 'delivered' ? 'Entregue' : h.status === 'partial' ? 'Parcial' : 'Falhou'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={isDownloadingDevolutiva || isProcessingCombinedDevolutiva || !devolutivaText.trim()}
                      onClick={() => handleDownloadDevolutivaAdmin()}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 border border-slate-700 cursor-pointer disabled:opacity-50"
                    >
                      {isDownloadingDevolutiva ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                      ) : (
                        <Download className="w-3.5 h-3.5 text-amber-400" />
                      )}
                      <span>Baixar (.txt)</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSendingDevolutivaEmail || isProcessingCombinedDevolutiva || !devolutivaText.trim()}
                      onClick={() => handleSendDevolutivaEmailAdmin()}
                      className="px-3 py-2 rounded-xl bg-emerald-950 hover:bg-emerald-900/80 text-emerald-200 border border-emerald-500/40 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      {isSendingDevolutivaEmail ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                      ) : (
                        <Mail className="w-3.5 h-3.5 text-emerald-400" />
                      )}
                      <span>Enviar E-mail</span>
                    </button>

                    <button
                      type="button"
                      disabled={isProcessingCombinedDevolutiva || isDownloadingDevolutiva || isSendingDevolutivaEmail || !devolutivaText.trim()}
                      onClick={handleBaixarEEnviarAdmin}
                      className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20 disabled:opacity-50"
                    >
                      {isProcessingCombinedDevolutiva ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-950" />
                      ) : (
                        <Download className="w-3.5 h-3.5" />
                      )}
                      <span>Baixar & Enviar</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowDevolutivaModal(false)}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer"
                    >
                      Fechar
                    </button>
                    <button
                      type="button"
                      disabled={isSavingDevolutiva || !modalLinkedOp}
                      onClick={() => handleSaveDevolutiva(false)}
                      title={modalLinkedOp ? 'Salvar rascunho na operação vinculada' : 'Disponível quando houver uma operação #F vinculada'}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 border border-purple-500/30 font-bold cursor-pointer disabled:opacity-40"
                    >
                      Salvar Rascunho
                    </button>
                    <button
                      type="button"
                      disabled={isSavingDevolutiva || !devolutivaText.trim() || !modalLinkedOp}
                      onClick={() => handleSaveDevolutiva(true)}
                      title={modalLinkedOp ? 'Salvar e concluir operação #F' : 'Disponível quando houver uma operação #F vinculada'}
                      className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-2 shadow-lg shadow-purple-600/30 disabled:opacity-40 cursor-pointer"
                    >
                      <CheckCheck className="w-4 h-4" />
                      <span>{isSavingDevolutiva ? 'Salvando...' : 'Salvar & Concluir Operação'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* MODAL: Detalhes da Operação */}
      {selectedOp && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#0e1626] border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4 text-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xl font-mono font-bold text-amber-300">{selectedOp.codigo}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    selectedOp.estado === 'DISPONÍVEL'
                      ? 'bg-emerald-950 border border-emerald-500/50 text-emerald-300'
                      : selectedOp.estado === 'AGUARDANDO HUMANO'
                      ? 'bg-amber-950 border border-amber-500/50 text-amber-300'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {selectedOp.estado}
                </span>
              </div>
              <button
                onClick={() => {
                  resetModalContingencyState();
                  setSelectedOp(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-[10px] text-slate-500 font-mono">MODALIDADE</div>
                <div className="font-bold text-slate-200 mt-0.5">R$ {selectedOp.valor.toFixed(2)}</div>
                <div className="text-[10px] text-slate-400">{selectedOp.modalidadeNome}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-[10px] text-slate-500 font-mono">ORIGEM / MÉTODO</div>
                <div className="font-bold text-slate-200 mt-0.5">{selectedOp.origem || 'ONLINE'}</div>
                <div className="text-[10px] text-slate-400">{selectedOp.metodoPagamento || 'Pix / Cartão'}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-[10px] text-slate-500 font-mono">CLIENTE</div>
                <div className="font-bold text-slate-200 mt-0.5">{selectedOp.clienteNome || 'Não informado'}</div>
                <div className="text-[10px] text-slate-400 truncate">{selectedOp.clienteEmail || '—'}</div>
              </div>
            </div>

            {/* Edição Auditável dos Dados do Cliente */}
            <form onSubmit={handleSaveCustomerInfo} className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-slate-300 text-[11px] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>Editar Dados do Cliente ({selectedOp.codigo})</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500">Registrado em auditoria</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={editClienteNome}
                  onChange={(e) => setEditClienteNome(e.target.value)}
                  placeholder="Nome do cliente"
                  className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
                <input
                  type="email"
                  value={editClienteEmail}
                  onChange={(e) => setEditClienteEmail(e.target.value)}
                  placeholder="E-mail do cliente"
                  className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                {selectedOp.pagamento === 'APROVADO' ? (
                  <label className="inline-flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={editResetEmailForResend}
                      onChange={(e) => setEditResetEmailForResend(e.target.checked)}
                      className="rounded border-slate-600 bg-slate-900 text-amber-500 focus:ring-amber-500"
                    />
                    <span>Reabilitar reenvio pós-pagamento após corrigir e-mail</span>
                  </label>
                ) : (
                  <span className="text-[10px] font-mono text-amber-300">
                    Pós-pagamento e formulário privado bloqueados enquanto PENDENTE.
                  </span>
                )}
                <button
                  type="submit"
                  disabled={savingCustomer}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-[11px] font-mono font-bold cursor-pointer disabled:opacity-50"
                >
                  {savingCustomer ? 'Salvando...' : 'Salvar Dados do Cliente'}
                </button>
              </div>
            </form>

            {/* Identificadores técnicos */}
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] font-mono space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">order_nsu:</span>
                <span className="text-slate-300">{selectedOp.order_nsu}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">transaction_nsu:</span>
                <span className="text-slate-300">{selectedOp.transaction_nsu || '—'}</span>
              </div>
              {selectedOp.slug && (
                <div className="flex justify-between">
                  <span className="text-slate-500">slug:</span>
                  <span className="text-slate-300">{selectedOp.slug}</span>
                </div>
              )}
              {selectedOp.paymentVerificationSource && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Verificação de pagamento:</span>
                  <span className="text-emerald-300">
                    {selectedOp.paymentVerificationSource}
                    {selectedOp.paymentVerifiedAt ? ` (${selectedOp.paymentVerifiedAt})` : ''}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">Criado em:</span>
                <span className="text-slate-400">{selectedOp.createdAt}</span>
              </div>
              {selectedOp.paidAt && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Pago em:</span>
                  <span className="text-emerald-400">{selectedOp.paidAt}</span>
                </div>
              )}
            </div>

            {/* Rastreio de E-mail Pós-Pagamento */}
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] font-mono space-y-1.5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400 font-bold">E-mail Pós-Pagamento</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  selectedOp.emailStatus === 'email_sent'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                    : selectedOp.emailStatus === 'email_failed'
                    ? 'bg-rose-950 text-rose-300 border border-rose-500/40'
                    : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                }`}>
                  {selectedOp.emailStatus || 'pending_payment'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Destinatário:</span>
                <span className="text-slate-300">{selectedOp.emailRecipient || selectedOp.clienteEmail || '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Template / Tentativas:</span>
                <span className="text-slate-300">
                  {selectedOp.emailTemplateUsed || '—'} ({selectedOp.emailAttempts || 0} tentativa(s))
                </span>
              </div>
              {selectedOp.emailSentAt && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Enviado em:</span>
                  <span className="text-emerald-400">{selectedOp.emailSentAt}</span>
                </div>
              )}
              {selectedOp.emailMessageId && (
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 shrink-0">Message-ID:</span>
                  <span className="text-slate-400 truncate">{selectedOp.emailMessageId}</span>
                </div>
              )}
              {selectedOp.emailLastError && (
                <div className="p-2 rounded-lg bg-rose-950/50 border border-rose-500/30 text-rose-200 text-[10px] font-sans">
                  Último erro: {selectedOp.emailLastError}
                </div>
              )}
            </div>

            {selectedOp.observacao && (
              <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-[11px] font-sans text-slate-300">
                <span className="font-mono text-[10px] text-slate-500 uppercase block mb-0.5">Observação / Trilha de Auditoria:</span>
                <span>{selectedOp.observacao}</span>
              </div>
            )}

            {/* Contingência Manual Operacional (Pós-Pagamento & Entrega) */}
            <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20 pb-2">
                <div>
                  <div className="font-mono font-bold text-amber-300 text-[11px] uppercase">
                    Contingência Manual (Pós-Pagamento & Entrega)
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Fluxo complementar à automação sem duplicidade e com rastreabilidade integral.
                  </p>
                </div>
                {selectedOp.pagamento === 'APROVADO' && (
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                    selectedOp.paymentVerificationSource === 'ADMIN'
                      ? 'bg-amber-950/80 border-amber-500/50 text-amber-300'
                      : 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                  }`}>
                    {selectedOp.paymentVerificationSource === 'ADMIN'
                      ? 'ORIGEM: CONFIRMAÇÃO MANUAL (ADMIN)'
                      : `ORIGEM: ${selectedOp.paymentVerificationSource || 'AUTOMÁTICA'}`}
                  </span>
                )}
              </div>

              {selectedOp.pagamento !== 'APROVADO' ? (
                <div className="space-y-2.5">
                  <div className="p-2 rounded-lg bg-rose-950/40 border border-rose-500/30 text-[11px] text-rose-200 font-mono">
                    Bloqueio operacional ativo: instruções pós-pagamento e formulário privado permanecem bloqueados até confirmação real do pagamento.
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Caso o pagamento já esteja comprovado fora do fluxo automático (Pix conferido, recibo ou consulta InfinitePay), registre a aprovação abaixo:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={manualTxNsuInput}
                      onChange={(e) => setManualTxNsuInput(e.target.value)}
                      placeholder="transaction_nsu ou ID do comprovante (opcional)"
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 placeholder-slate-500 font-mono focus:outline-none focus:border-amber-500"
                    />
                    <input
                      type="text"
                      value={manualObsInput}
                      onChange={(e) => setManualObsInput(e.target.value)}
                      placeholder="Observação de conferência manual (opcional)"
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={confirmingManualPayment}
                    onClick={() => handleConfirmManualPayment(selectedOp.codigo, selectedOp.order_nsu)}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{confirmingManualPayment ? 'Confirmando...' : 'Confirmar Pagamento Manualmente (Contingência)'}</span>
                  </button>
                </div>
              ) : selectedOp.emailStatus === 'email_sent' ? (
                <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-[11px] text-emerald-200 flex items-center justify-between gap-2">
                  <span>
                    Pagamento confirmado e entrega pós-pagamento já concluída ({selectedOp.emailMessageId || 'registrada'}).
                  </span>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={loadingContingencyPreview}
                      onClick={() => handleLoadContingencyEmailPreview(selectedOp.codigo, selectedOp.order_nsu)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/40 text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{loadingContingencyPreview ? 'Gerando...' : 'Gerar / Copiar E-mail Oficial (Contingência)'}</span>
                    </button>
                  </div>

                  {contingencyPreview && (
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-[11px]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-slate-400">
                          Modelo: <strong className="text-amber-300">{contingencyPreview.templateKey}</strong>
                        </span>
                        <span className="font-mono text-slate-400">
                          Reply-To: <strong className="text-slate-200">{contingencyPreview.replyTo}</strong>
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 bg-slate-900 p-2 rounded-lg border border-slate-800">
                        <div className="truncate font-mono text-slate-200">
                          <span className="text-slate-500">Para: </span>{contingencyPreview.recipient || '—'}
                        </div>
                        {contingencyPreview.recipient && (
                          <button
                            type="button"
                            onClick={() => copyToClipboard(contingencyPreview.recipient, 'cont-recipient')}
                            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 text-[10px] font-mono shrink-0"
                          >
                            {copiedCode === 'cont-recipient' ? 'Copiado!' : 'Copiar'}
                          </button>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 bg-slate-900 p-2 rounded-lg border border-slate-800">
                        <div className="truncate font-mono text-slate-200">
                          <span className="text-slate-500">Assunto: </span>{contingencyPreview.subject}
                        </div>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(contingencyPreview.subject, 'cont-subject')}
                          className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 text-[10px] font-mono shrink-0"
                        >
                          {copiedCode === 'cont-subject' ? 'Copiado!' : 'Copiar'}
                        </button>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-slate-500">Corpo Oficial da Entrega:</span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(contingencyPreview.text, 'cont-body')}
                            className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[10px] font-mono font-bold"
                          >
                            {copiedCode === 'cont-body' ? 'Mensagem Copiada!' : 'Copiar Mensagem Completa'}
                          </button>
                        </div>
                        <pre className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-sans text-slate-200 whitespace-pre-wrap max-h-48 overflow-y-auto">
                          {contingencyPreview.text}
                        </pre>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t border-amber-500/20 space-y-2">
                    <div className="text-[11px] font-mono text-slate-300 font-bold">
                      Registrar Conclusão da Entrega Manual:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <select
                        value={manualDeliveryChannel}
                        onChange={(e) => setManualDeliveryChannel(e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                      >
                        <option value="E-mail Manual (treorianova@gmail.com)">E-mail Manual (treorianova@gmail.com)</option>
                        <option value="Instagram (@eu.wolvo / @teorianova)">Instagram (@eu.wolvo / @teorianova)</option>
                        <option value="Contato Direto">Contato Direto</option>
                      </select>
                      <input
                        type="text"
                        value={manualDeliveryNote}
                        onChange={(e) => setManualDeliveryNote(e.target.value)}
                        placeholder="Observação do envio manual (opcional)"
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={markingManualDelivery}
                      onClick={() => handleMarkManualDelivery(selectedOp.codigo, selectedOp.order_nsu)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span>{markingManualDelivery ? 'Registrando...' : 'Registrar Entrega Manual Concluída'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {opActionFeedback && (
              <div className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
                opActionFeedback.type === 'success'
                  ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/70 border-rose-500/40 text-rose-200'
              }`}>
                {opActionFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
                <span>{opActionFeedback.message}</span>
              </div>
            )}

            {/* Devolutiva se existir */}
            {selectedOp.devolutiva && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <FileText className="w-4 h-4" />
                  <span>Devolutiva Gerada</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono whitespace-pre-wrap max-h-48 overflow-y-auto text-slate-300">
                  {selectedOp.devolutiva.rawResponse || JSON.stringify(selectedOp.devolutiva, null, 2)}
                </div>
                {Array.isArray(selectedOp.devolutiva.enviosEmail) && selectedOp.devolutiva.enviosEmail.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-[11px] font-mono">
                    <div className="text-[10px] text-slate-400 uppercase font-bold">
                      Histórico de Envios da Devolutiva ({selectedOp.devolutiva.enviosEmail.length})
                    </div>
                    {[...selectedOp.devolutiva.enviosEmail].reverse().map((h) => (
                      <div key={h.id} className="flex flex-wrap items-center justify-between gap-2 text-slate-300">
                        <span>{h.timestampBr} • {h.recipients.join(', ')}</span>
                        <span className={h.status === 'delivered' ? 'text-emerald-400' : h.status === 'partial' ? 'text-amber-400' : 'text-rose-400'}>
                          {h.status === 'delivered' ? 'Entregue' : h.status === 'partial' ? 'Parcial' : 'Falhou'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Ações de Estado & Devolutiva */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400">Ações Administrativas</span>
                <button
                  type="button"
                  onClick={() => {
                    const op = selectedOp;
                    setSelectedOp(null);
                    handleOpenDevolutivaModal(op);
                  }}
                  className="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Emitir / Editar Devolutiva</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedOp.estado !== 'DISPONÍVEL' && (
                  <button
                    disabled={updatingStatus}
                    onClick={() => handleUpdateStatus(selectedOp.codigo, 'DISPONÍVEL')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600/80 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                  >
                    Marcar como DISPONÍVEL
                  </button>
                )}

                {selectedOp.estado !== 'AGUARDANDO HUMANO' && (
                  <button
                    disabled={updatingStatus}
                    onClick={() => handleUpdateStatus(selectedOp.codigo, 'AGUARDANDO HUMANO')}
                    className="px-3 py-1.5 rounded-lg bg-amber-600/80 hover:bg-amber-500 text-white text-xs font-bold transition-colors"
                  >
                    Marcar Atendimento Humano
                  </button>
                )}

                {selectedOp.estado !== 'CONCLUÍDA' && (
                  <button
                    disabled={updatingStatus}
                    onClick={() => handleUpdateStatus(selectedOp.codigo, 'CONCLUÍDA')}
                    className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold transition-colors"
                  >
                    Marcar como CONCLUÍDA
                  </button>
                )}

                {adminRole === 'master' && selectedOp.estado !== 'CANCELADA' && (
                  <button
                    disabled={updatingStatus}
                    onClick={() => handleUpdateStatus(selectedOp.codigo, 'CANCELADA')}
                    className="px-3 py-1.5 rounded-lg bg-rose-900/60 hover:bg-rose-800 text-rose-300 text-xs font-bold border border-rose-700/50 transition-colors"
                  >
                    Cancelar Operação (MPW)
                  </button>
                )}

                {selectedOp.origem !== 'MANUAL' && (
                  <button
                    disabled={checkingApiPayment}
                    onClick={() => handleCheckInfinitePayApi(selectedOp.codigo, selectedOp.order_nsu)}
                    className="px-3 py-1.5 rounded-lg bg-blue-900/60 hover:bg-blue-800 text-blue-300 text-xs font-bold border border-blue-700/50 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${checkingApiPayment ? 'animate-spin' : ''}`} />
                    <span>Verificar na API InfinitePay</span>
                  </button>
                )}

                {selectedOp.pagamento === 'APROVADO' && selectedOp.emailStatus !== 'email_sent' && (
                  <button
                    disabled={retryingEmail}
                    onClick={() => handleRetryPostPaymentEmail(selectedOp.codigo, selectedOp.order_nsu)}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                    title="Reenviar e-mail de confirmação pós-pagamento sem alterar o status financeiro"
                  >
                    <Send className={`w-3.5 h-3.5 ${retryingEmail ? 'animate-pulse' : ''}`} />
                    <span>{retryingEmail ? 'Enviando...' : 'Reenviar E-mail Pós-Pagamento'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
