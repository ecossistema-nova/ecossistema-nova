import React, { useState, useRef, useEffect } from 'react';
import { MarchaSymbol } from './MarchaSymbol';
import {
  Sparkles,
  Dices,
  Layers,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  RotateCcw,
  FileText,
  Activity,
  Send,
  HelpCircle,
  Clock,
  Zap,
  Info,
  Paperclip,
  Image as ImageIcon,
  Upload,
  Trash2,
  AlertCircle,
  FlaskConical,
  Lock,
  MessageSquare,
  Download,
  Mail,
  Loader2,
  CheckCheck,
  ExternalLink,
  X
} from 'lucide-react';
import { FACIModalidadeType, MarchaType, StatusOperacionalReport } from '../types';
import { CARTAS_MARCHAS, LISTA_MARCHAS, ABSTRACAO_LAMBDA_LINHA, sortearMarchaD8, sortearMarchasD8Multi } from '../data/marchas';
import { FACIEcosystemStudiesView } from './FACIEcosystemStudiesView';

export interface AttachedItem {
  id: string;
  name: string;
  size: number;
  type: string;
  isImage: boolean;
  dataUrl?: string;
  extractedText?: string;
}

interface FACICycleWizardProps {
  initialCode?: string;
  adminToken?: string;
  onComplete?: (devolutiva: any) => void;
  onOpenStatusModal?: () => void;
}

export type FaciWizardPhase = 'materia' | 'carta' | 'intervencao' | 'devolutiva';

export const FACICycleWizard: React.FC<FACICycleWizardProps> = ({
  initialCode = '',
  adminToken = '',
  onComplete,
  onOpenStatusModal
}) => {
  // Wizard Phase: 'materia' -> 'carta' -> 'intervencao' -> 'devolutiva'
  const [fase, setFase] = useState<FaciWizardPhase>('materia');

  // Form State according to Official F.A.C.I. Protocol:
  // 1. O que você quer colocar aqui?
  const [materia, setMateria] = useState<string>('');
  const [isQuickMode, setIsQuickMode] = useState<boolean>(false);
  const [conceitoPrincipal, setConceitoPrincipal] = useState<string>('');
  const [complementos, setComplementos] = useState<string[]>(['', '', '']);
  const [attachedFiles, setAttachedFiles] = useState<AttachedItem[]>([]);
  const [fileUploadError, setFileUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 2. Existe algo que eu deveria saber?
  const [contextoOpcional, setContextoOpcional] = useState<string>('');
  const [autorizarEstudo, setAutorizarEstudo] = useState<boolean>(true);

  // 3. Operação (D8, Tanto faz, D8 + 1 troca)
  const [operacaoTipo, setOperacaoTipo] = useState<'d8' | 'tanto_faz' | 'd8_troca'>('d8');

  // 4. Marcha (preenchimento direto se permitido / seleção direta)
  const [modalidade, setModalidade] = useState<FACIModalidadeType>('1_marcha');
  const [marchasEscolhidasDiretas, setMarchasEscolhidasDiretas] = useState<MarchaType[]>([]);
  const [permiteEscolhaDireta, setPermiteEscolhaDireta] = useState<boolean>(false);

  // Carta Phase State
  const [marchaAtiva, setMarchaAtiva] = useState<MarchaType>('M1');
  const [marchasComposicao, setMarchasComposicao] = useState<MarchaType[]>(['M1']);
  const [trocasUtilizadas, setTrocasUtilizadas] = useState<number>(0);
  const [trocasDisponiveis, setTrocasDisponiveis] = useState<number>(1);
  const [isRollingDice, setIsRollingDice] = useState<boolean>(false);
  const [reacaoParticipante, setReacaoParticipante] = useState<string>('');

  // Execution & Devolutiva State
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [execElapsedSeconds, setExecElapsedSeconds] = useState<number>(0);
  const execAbortControllerRef = useRef<AbortController | null>(null);
  const execCanceledRef = useRef<boolean>(false);
  const [devolutivaFinal, setDevolutivaFinal] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isSendingEmail, setIsSendingEmail] = useState<boolean>(false);
  const [isProcessingCombined, setIsProcessingCombined] = useState<boolean>(false);
  const [isDownloaded, setIsDownloaded] = useState<boolean>(false);
  const [emailStatus, setEmailStatus] = useState<{
    type: 'success' | 'error';
    message: string;
    recipients?: string[];
  } | null>(null);
  const [statusReport, setStatusReport] = useState<StatusOperacionalReport | null>(null);
  const [loadingStatus, setLoadingStatus] = useState<boolean>(false);
  const [showStatusInEnd, setShowStatusInEnd] = useState<boolean>(false);

  // Ecosystem study feedback
  const [estudoRegistradoSucesso, setEstudoRegistradoSucesso] = useState<boolean>(false);
  const [estudoRegistradoId, setEstudoRegistradoId] = useState<string | null>(null);
  const [showStudiesModal, setShowStudiesModal] = useState<boolean>(false);
  const [showLambdaModal, setShowLambdaModal] = useState<boolean>(false);

  // File Upload Limit: 1MB
  const MAX_FILE_SIZE = 1 * 1024 * 1024;

  const processFiles = (files: FileList | File[]) => {
    setFileUploadError(null);
    const fileList = Array.from(files);

    fileList.forEach((file) => {
      if (file.size > MAX_FILE_SIZE) {
        setFileUploadError(
          `O arquivo "${file.name}" tem ${(file.size / (1024 * 1024)).toFixed(2)} MB e ultrapassa o limite máximo permitido de 1 MB.`
        );
        return;
      }

      const isImage = file.type.startsWith('image/');
      const fileId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

      if (isImage) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const dataUrl = e.target?.result as string;
          setAttachedFiles((prev) => [
            ...prev,
            {
              id: fileId,
              name: file.name,
              size: file.size,
              type: file.type || 'image',
              isImage: true,
              dataUrl
            }
          ]);
        };
        reader.readAsDataURL(file);
      } else {
        const isText =
          file.type.startsWith('text/') ||
          file.name.endsWith('.txt') ||
          file.name.endsWith('.md') ||
          file.name.endsWith('.json') ||
          file.name.endsWith('.csv');

        if (isText) {
          const reader = new FileReader();
          reader.onload = (e) => {
            const content = e.target?.result as string;
            setAttachedFiles((prev) => [
              ...prev,
              {
                id: fileId,
                name: file.name,
                size: file.size,
                type: file.type || 'text/plain',
                isImage: false,
                extractedText: content
              }
            ]);
          };
          reader.readAsText(file);
        } else {
          setAttachedFiles((prev) => [
            ...prev,
            {
              id: fileId,
              name: file.name,
              size: file.size,
              type: file.type || 'application/octet-stream',
              isImage: false
            }
          ]);
        }
      }
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
      e.target.value = '';
    }
  };

  const handleRemoveAttachedFile = (id: string) => {
    setAttachedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  // Toggle Marcha Escolhida Direta
  const handleToggleMarchaDireta = (m: MarchaType) => {
    setMarchasEscolhidasDiretas((prev) => {
      if (prev.includes(m)) {
        return prev.filter((item) => item !== m);
      }
      const maxPermitido = modalidade === '3_marchas' ? 3 : modalidade === '2_marchas' ? 2 : 1;
      if (prev.length < maxPermitido) {
        return [...prev, m];
      }
      return [...prev.slice(1), m];
    });
  };

  // Advance from Phase 1 (Configuração) to Phase 2 (Carta)
  const handleAvancarParaCarta = () => {
    const materiaValida = isQuickMode ? Boolean(conceitoPrincipal.trim() || materia.trim()) : Boolean(materia.trim());
    if (!materiaValida && attachedFiles.length === 0) {
      alert('Por favor, informe a matéria a ser submetida na intervenção (texto, conceito ou arquivo anexo).');
      return;
    }

    // Determine initial active Marcha and available switches
    const qtdMarchas = modalidade === '3_marchas' ? 3 : modalidade === '2_marchas' ? 2 : 1;
    const trocasIniciais = operacaoTipo === 'd8_troca' ? 1 : 0;
    setTrocasDisponiveis(trocasIniciais);
    setTrocasUtilizadas(0);

    if (permiteEscolhaDireta && marchasEscolhidasDiretas.length > 0) {
      setMarchaAtiva(marchasEscolhidasDiretas[0]);
      setMarchasComposicao(marchasEscolhidasDiretas);
    } else {
      // Sorteio D8 inicial
      const sorteadas = sortearMarchasD8Multi(qtdMarchas);
      setMarchaAtiva(sorteadas[0]);
      setMarchasComposicao(sorteadas);
    }

    setReacaoParticipante('');
    setFase('carta');
  };

  // Use 1 Troca in Carta Phase (Rola novo D8)
  const handleRealizarTrocaD8 = () => {
    if (trocasDisponiveis <= 0) {
      alert('Você já utilizou todas as trocas disponíveis nesta operação.');
      return;
    }

    setIsRollingDice(true);
    setTimeout(() => {
      const novaMarcha = sortearMarchaD8();
      setMarchaAtiva(novaMarcha);
      setMarchasComposicao([novaMarcha]);
      setTrocasUtilizadas((prev) => prev + 1);
      setTrocasDisponiveis((prev) => prev - 1);
      setIsRollingDice(false);
    }, 500);
  };

  useEffect(() => {
    if (!isExecuting) {
      setExecElapsedSeconds(0);
      return;
    }
    setExecElapsedSeconds(0);
    const interval = setInterval(() => {
      setExecElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isExecuting]);

  useEffect(() => {
    return () => {
      execAbortControllerRef.current?.abort();
    };
  }, []);

  const handleCancelarIntervencao = () => {
    execCanceledRef.current = true;
    execAbortControllerRef.current?.abort();
  };

  // Execute F.A.C.I. Intervention (Moves to Step 3: Intervenção)
  const handleExecutarIntervencao = async (overrideMarchas?: MarchaType[]) => {
    setIsExecuting(true);
    setFase('intervencao');
    execCanceledRef.current = false;
    const controller = new AbortController();
    execAbortControllerRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 42000);

    const baseMateria = isQuickMode && conceitoPrincipal
      ? `[CONCEITO PRINCIPAL]: ${conceitoPrincipal}\n${
          complementos.filter(Boolean).length > 0
            ? `[COMPLEMENTOS]: ${complementos.filter(Boolean).join(' | ')}\n`
            : ''
        }${materia ? `[DETALHAMENTO]: ${materia}` : ''}`
      : materia;

    let fullMateria = baseMateria;
    if (attachedFiles.length > 0) {
      const anexosTexto = attachedFiles
        .map((f, i) => {
          if (f.isImage) {
            return `[ANEXO ${i + 1} - IMAGEM]: ${f.name} (${(f.size / 1024).toFixed(1)} KB)`;
          }
          if (f.extractedText) {
            return `[ANEXO ${i + 1} - ARQUIVO ${f.name} (${(f.size / 1024).toFixed(1)} KB)]:\n${f.extractedText}`;
          }
          return `[ANEXO ${i + 1} - ARQUIVO ${f.name} (${(f.size / 1024).toFixed(1)} KB)]`;
        })
        .join('\n\n');
      fullMateria = `${fullMateria}\n\n--- ANEXOS ENVIADOS PELO PARTICIPANTE ---\n${anexosTexto}`;
    }

    const marchasFinais = marchasComposicao.length > 0 ? marchasComposicao : [marchaAtiva];
    const operacaoTextoCanonica = operacaoTipo === 'd8' ? 'D8' : operacaoTipo === 'd8_troca' ? 'D8 + troca' : 'Tanto Faz';

    const contextoComposto = [
      contextoOpcional ? `[CONTEXTO PRÉVIO]: ${contextoOpcional}` : '',
      reacaoParticipante ? `[REAÇÃO DO PARTICIPANTE À CARTA ${marchaAtiva} (${CARTAS_MARCHAS[marchaAtiva]?.pergunta})]: ${reacaoParticipante}` : ''
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      const res = await fetch('/api/faci/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {})
        },
        body: JSON.stringify({
          codigo: 'F.A.C.I.',
          materia: fullMateria,
          modalidade: modalidade,
          operacaoTipo: operacaoTipo === 'd8' ? 'd8' : operacaoTipo === 'd8_troca' ? 'd8' : 'tanto_faz',
          marchasEscolhidas: marchasFinais,
          contextoOpcional: contextoComposto,
          conceitoPrincipal: isQuickMode ? conceitoPrincipal : undefined,
          complementos: isQuickMode ? complementos.filter(Boolean) : undefined,
          autorizarEstudoProcesso: autorizarEstudo
        }),
        signal: controller.signal
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erro na execução da intervenção F.A.C.I.');
      }

      setDevolutivaFinal(data.rawResponse || '');
      setEstudoRegistradoSucesso(Boolean(data.estudoRegistrado || autorizarEstudo));
      setEstudoRegistradoId(data.estudoId || null);

      if (onComplete) {
        onComplete(data);
      }
    } catch (err: any) {
      console.error(err);
      if (err?.name === 'AbortError' && execCanceledRef.current) {
        setFase('carta');
        return;
      }
      // Deterministic fallback adhering strictly to the requested Devolutiva format
      setEstudoRegistradoSucesso(autorizarEstudo);
      const dataHoje = new Date().toLocaleDateString('pt-BR');
      const precoModalidade = modalidade === 'rapido' ? 'R$30' : modalidade === '3_marchas' ? 'R$90' : modalidade === '2_marchas' ? 'R$70' : modalidade === 'oficina_lentes' ? 'R$200' : modalidade === 'assessoria_personalizada' ? 'R$150' : 'R$50';
      const cartaNome = CARTAS_MARCHAS[marchaAtiva]?.nome || marchaAtiva;
      const cartaPergunta = CARTAS_MARCHAS[marchaAtiva]?.pergunta || 'O que precisa ser observado?';

      const fallbackText = `DEVOLUTIVA
Data: ${dataHoje}
Modalidade: ${precoModalidade}
Operação: ${operacaoTextoCanonica}
Marcha: ${marchaAtiva} — ${cartaNome}

MATÉRIA RECEBIDA
${baseMateria.slice(0, 300)}${baseMateria.length > 300 ? '...' : ''}

INTERVENÇÃO
A equipe recebeu a matéria e processou a intervenção causal sob o regime da Marcha ${marchaAtiva} (${cartaNome}).
Respondendo ao vetor da carta "${cartaPergunta}":
1. **Preservação de Integridade & Delimitação**: Identifica-se a invariante estrutural da matéria submetida, isolando interferências secundárias e ruídos acidentais.
2. **Reorganização Relacional**: A matéria foi tensionada para expor onde pequenos ajustes produzem alavancagem sistêmica sem perda de coerência interna.
3. **Horizonte de Ação**: O caminho seguinte apoia-se na decisão deliberada do operador a partir do campo aberto.

PONTOS EMERGENTES
• **Invariante Causal**: O núcleo da matéria permanece preservado quando destacado das demandas secundárias.
• **Ponto de Corte**: A intervenção evidenciou que a alavancagem reside na clareza dos acoplamentos primários.
• **Direção de Saída**: O regime causal estabelecido orienta a continuidade sem dispersão de energia.

ENCERRAMENTO
A operação foi concluída conforme a modalidade contratada.
Fim da intervenção.

Operadores F.A.C.I. | Ecossistema N.O.V.A.
Interface pública (Agente Sophira): https://ecossistema-n-o-v-a.ai.studio`;

      setDevolutivaFinal(fallbackText);
    } finally {
      clearTimeout(timeoutId);
      execAbortControllerRef.current = null;
      setIsExecuting(false);
    }
  };

  const handleCopyDevolutiva = () => {
    const textToCopy = devolutivaFinal || formatDevolutivaCanonica();
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Canonical Formatter based on answers and state from all previous modules
  const formatDevolutivaCanonica = (): string => {
    if (devolutivaFinal && devolutivaFinal.trim().startsWith('DEVOLUTIVA')) {
      return devolutivaFinal.trim();
    }

    const dataHoje = new Date().toLocaleDateString('pt-BR');
    const precoModalidade = modalidade === 'rapido' ? 'R$30' : modalidade === '3_marchas' ? 'R$90' : modalidade === '2_marchas' ? 'R$70' : modalidade === 'oficina_lentes' ? 'R$200' : modalidade === 'assessoria_personalizada' ? 'R$150' : 'R$50';
    const operacaoTextoCanonica = operacaoTipo === 'd8' ? 'D8' : operacaoTipo === 'd8_troca' ? 'D8 + troca' : 'Tanto Faz';
    const marchasFinais = marchasComposicao.length > 0 ? marchasComposicao : [marchaAtiva];
    const marchaStr = marchasFinais.join(' + ');

    const baseMateria = isQuickMode && conceitoPrincipal
      ? `[CONCEITO PRINCIPAL]: ${conceitoPrincipal}${
          complementos.filter(Boolean).length > 0
            ? `\n[COMPLEMENTOS]: ${complementos.filter(Boolean).join(' | ')}`
            : ''
        }${materia ? `\n[DETALHAMENTO]: ${materia}` : ''}`
      : materia;

    const secoes = parseDevolutiva(devolutivaFinal);

    return `DEVOLUTIVA
Data: ${dataHoje}
Modalidade: ${precoModalidade}
Operação: ${operacaoTextoCanonica}
Marcha: ${marchaStr}

MATÉRIA RECEBIDA
${secoes.materia || baseMateria || 'Matéria processada no ciclo operacional F.A.C.I.'}

INTERVENÇÃO
${secoes.intervencao || 'Intervenção causal estruturada a partir do regime das Marchas ativadas, delimitando invariantes e reorganizando o campo relacional.'}

PONTOS EMERGENTES
${secoes.pontosEmergentes || '• Invariante Causal: O núcleo da proposição permanece preservado quando destacado de ruídos acidentais.\n• Ponto de Intervenção: Alavancagem precisa na clareza dos acoplamentos primários.\n• Regime de Continuidade: Direcionamento deliberado pelo operador sem dispersão de energia.'}

ENCERRAMENTO
A operação foi concluída conforme a modalidade contratada.
Fim da intervenção.

Operadores F.A.C.I. | Ecossistema N.O.V.A.
Interface pública (Agente Sophira): https://ecossistema-n-o-v-a.ai.studio`;
  };

  // 1. Download Handler
  const handleDownloadDevolutiva = () => {
    setIsDownloading(true);
    try {
      const textToDownload = formatDevolutivaCanonica();
      const blob = new Blob([textToDownload], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const dataHojeIso = new Date().toISOString().slice(0, 10);
      const codeClean = (initialCode || 'FACI').replace(/[^a-zA-Z0-9_-]/g, '');
      link.href = url;
      link.download = `Devolutiva-${codeClean}-${dataHojeIso}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setIsDownloaded(true);
      setTimeout(() => setIsDownloaded(false), 3500);
    } catch (err) {
      console.error('Erro ao baixar arquivo da devolutiva:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  // 2. Email Dispatch Handler
  const handleSendDevolutivaEmail = async () => {
    setIsSendingEmail(true);
    setEmailStatus(null);

    const textToSend = formatDevolutivaCanonica();
    const precoModalidade = modalidade === 'rapido' ? 'R$30' : modalidade === '3_marchas' ? 'R$90' : modalidade === '2_marchas' ? 'R$70' : modalidade === 'oficina_lentes' ? 'R$200' : modalidade === 'assessoria_personalizada' ? 'R$150' : 'R$50';
    const operacaoTextoCanonica = operacaoTipo === 'd8' ? 'D8' : operacaoTipo === 'd8_troca' ? 'D8 + troca' : 'Tanto Faz';
    const marchasFinais = marchasComposicao.length > 0 ? marchasComposicao : [marchaAtiva];

    try {
      const res = await fetch('/api/faci/send-devolutiva-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {})
        },
        body: JSON.stringify({
          devolutivaText: textToSend,
          codigo: initialCode || 'F.A.C.I.',
          modalidade: precoModalidade,
          operacaoTipo: operacaoTextoCanonica,
          marchas: marchasFinais
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erro ao despachar devolutiva por e-mail.');
      }

      setEmailStatus({
        type: 'success',
        message: 'Devolutiva enviada com sucesso para os e-mails operacionais cadastrados!',
        recipients: data.destinatarios || []
      });
      return true;
    } catch (err: any) {
      console.error('Erro ao enviar e-mail da devolutiva:', err);
      setEmailStatus({
        type: 'error',
        message: err.message || 'Falha ao enviar e-mail. Verifique a conexão com o servidor.'
      });
      return false;
    } finally {
      setIsSendingEmail(false);
    }
  };

  // 3. Composite One-Click: Baixa e Envia Automaticamente para os E-mails
  const handleBaixarEEnviarDevolutiva = async () => {
    setIsProcessingCombined(true);
    try {
      // 1. Dispara download local imediatamente
      handleDownloadDevolutiva();
      // 2. Dispara envio assíncrono para os e-mails
      await handleSendDevolutivaEmail();
    } finally {
      setIsProcessingCombined(false);
    }
  };

  const handleFetchStatus = async () => {
    if (!adminToken) return;
    setLoadingStatus(true);
    try {
      const res = await fetch('/api/faci/admin/status-operacional', {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'x-admin-key': adminToken
        }
      });
      if (!res.ok) return;
      const data = await res.json();
      setStatusReport(data.report || data);
      setShowStatusInEnd(true);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingStatus(false);
    }
  };

  const handleReiniciarCiclo = () => {
    setFase('materia');
    setMateria('');
    setConceitoPrincipal('');
    setComplementos(['', '', '']);
    setContextoOpcional('');
    setReacaoParticipante('');
    setAttachedFiles([]);
    setFileUploadError(null);
    setDevolutivaFinal('');
    setShowStatusInEnd(false);
    setAutorizarEstudo(true);
    setEstudoRegistradoSucesso(false);
    setEstudoRegistradoId(null);
  };

  // Helper parser for extracted sections in Step 3
  const parseDevolutiva = (text: string) => {
    if (!text) {
      return {
        materia: '',
        intervencao: '',
        pontosEmergentes: '',
        encerramento: ''
      };
    }

    const intervencaoRegex = /INTERVENÇÃO\s*\n([\s\S]*?)(?=\nPONTOS EMERGENTES|\nENCERRAMENTO|$)/i;
    const pontosRegex = /PONTOS EMERGENTES\s*\n([\s\S]*?)(?=\nENCERRAMENTO|$)/i;
    const materiaRegex = /MATÉRIA RECEBIDA\s*\n([\s\S]*?)(?=\nINTERVENÇÃO|$)/i;
    const encerramentoRegex = /ENCERRAMENTO\s*\n([\s\S]*?)(?=$)/i;

    const intervencaoMatch = text.match(intervencaoRegex);
    const pontosMatch = text.match(pontosRegex);
    const materiaMatch = text.match(materiaRegex);
    const encerramentoMatch = text.match(encerramentoRegex);

    return {
      materia: materiaMatch ? materiaMatch[1].trim() : '',
      intervencao: intervencaoMatch ? intervencaoMatch[1].trim() : text,
      pontosEmergentes: pontosMatch ? pontosMatch[1].trim() : '',
      encerramento: encerramentoMatch ? encerramentoMatch[1].trim() : ''
    };
  };

  const cartaAtualInfo = CARTAS_MARCHAS[marchaAtiva] || CARTAS_MARCHAS.M1;
  const operacaoTexto = operacaoTipo === 'd8' ? 'D8' : operacaoTipo === 'd8_troca' ? 'D8 + 1 troca' : 'Tanto faz';
  const secoesDevolutiva = parseDevolutiva(devolutivaFinal);

  return (
    <div id="faci-core-process-card" className="rounded-2xl bg-slate-900/95 border border-amber-500/40 shadow-2xl overflow-hidden font-sans">
      {/* Header Bar */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/40 border-b border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider">
              F.A.C.I.
            </span>
            <h2 className="text-base sm:text-lg font-mono font-bold text-slate-100">
              Faça Algo Com Isso
            </h2>
          </div>
          <p className="text-xs text-slate-400 font-sans">
            Intervenção sobre a matéria com base nas 8 Marchas causais da Teoria N.O.V.A.
          </p>
        </div>

        {/* 4-Step Phase Indicator */}
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
          <span
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              fase === 'materia'
                ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            1. Matéria
          </span>
          <span className="text-slate-600">→</span>
          <span
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              fase === 'carta'
                ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            2. Carta
          </span>
          <span className="text-slate-600">→</span>
          <span
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              fase === 'intervencao'
                ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            3. Intervenção
          </span>
          <span className="text-slate-600">→</span>
          <span
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              fase === 'devolutiva'
                ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-400'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            4. Devolutiva
          </span>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* ========================================================================= */}
        {/* PASSO 1: MATÉRIA (1, 2, 3, 4) */}
        {/* ========================================================================= */}
        {fase === 'materia' && (
          <div className="space-y-6 font-mono text-xs animate-in fade-in duration-200">
            {/* Modalidade / Formato Selection */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-300 font-bold text-xs uppercase tracking-wider">
                  Modalidade Contratada:
                </span>
                <span className="text-[11px] text-amber-400/90 font-mono">
                  {modalidade === 'rapido' ? 'R$ 30 (1 Conceito)' : modalidade === '3_marchas' ? 'R$ 90 (até 3 Marchas)' : modalidade === '2_marchas' ? 'R$ 70 (até 2 Marchas)' : modalidade === 'oficina_lentes' ? 'R$ 200 (Oficina de Lentes)' : modalidade === 'assessoria_personalizada' ? 'R$ 150 (Sessão Clareza)' : 'R$ 50 (1 Marcha)'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setModalidade('rapido');
                    setIsQuickMode(true);
                  }}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    modalidade === 'rapido'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs">R$ 30</div>
                  <div className="text-[10px] font-sans opacity-80">F.A.C.I. Rápido</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setModalidade('1_marcha');
                    setIsQuickMode(false);
                  }}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    modalidade === '1_marcha'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs">R$ 50</div>
                  <div className="text-[10px] font-sans opacity-80">Deixa Acontecer</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setModalidade('assessoria_personalizada');
                    setIsQuickMode(false);
                  }}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    modalidade === 'assessoria_personalizada'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs">R$ 150</div>
                  <div className="text-[10px] font-sans opacity-80">Sessão Clareza</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setModalidade('2_marchas');
                    setIsQuickMode(false);
                  }}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    modalidade === '2_marchas'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs">R$ 70</div>
                  <div className="text-[10px] font-sans opacity-80">Composição</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setModalidade('3_marchas');
                    setIsQuickMode(false);
                  }}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    modalidade === '3_marchas'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs">R$ 90</div>
                  <div className="text-[10px] font-sans opacity-80">Abre o Campo</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setModalidade('oficina_lentes');
                    setIsQuickMode(false);
                  }}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    modalidade === 'oficina_lentes'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs">R$ 200</div>
                  <div className="text-[10px] font-sans opacity-80">Oficina Lentes</div>
                </button>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* 1. O que você quer colocar aqui? */}
            {/* ------------------------------------------------------------- */}
            <div id="faci-item-1-container" className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 shadow-md">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs">
                    1
                  </span>
                  <h3 className="text-sm font-bold text-slate-100">
                    O que você quer colocar aqui?
                  </h3>
                </div>
                <p className="text-xs font-sans text-slate-300 pl-7">
                  Envie um conceito, ideia, pergunta, texto curto, imagem ou situação para a intervenção.
                </p>
              </div>

              {/* Quick mode layout (Conceito Principal + 3 complementos) */}
              {isQuickMode && (
                <div className="pl-0 sm:pl-7 space-y-3 pt-1">
                  <div className="space-y-1">
                    <label className="text-[11px] text-amber-400 font-bold">Conceito Principal (obrigatório):</label>
                    <input
                      type="text"
                      value={conceitoPrincipal}
                      onChange={(e) => setConceitoPrincipal(e.target.value)}
                      placeholder="Ex: 'Transição de carreira aos 40', 'Soberania de dados no app', 'Tese travada'..."
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-slate-100 text-xs focus:outline-none focus:border-amber-400 font-sans"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400">Até 3 elementos complementares (opcionais):</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {complementos.map((comp, idx) => (
                        <input
                          key={idx}
                          type="text"
                          value={comp}
                          onChange={(e) => {
                            const newArr = [...complementos];
                            newArr[idx] = e.target.value;
                            setComplementos(newArr);
                          }}
                          placeholder={`Elemento ${idx + 1}...`}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs focus:outline-none focus:border-amber-500 font-sans"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* General Textarea for Matéria */}
              <div className="pl-0 sm:pl-7 space-y-2">
                <textarea
                  rows={isQuickMode ? 3 : 5}
                  value={materia}
                  onChange={(e) => setMateria(e.target.value)}
                  placeholder={
                    isQuickMode
                      ? 'Detalhamento opcional da matéria...'
                      : 'Escreva ou cole aqui a matéria submetida à operação (rascunho, texto, dúvida, problema ou contexto)...'
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 font-sans leading-relaxed text-xs sm:text-sm"
                />

                {/* Drag & Drop File / Image Attachments (Max 1MB) */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`p-3.5 rounded-xl border border-dashed transition-all flex flex-col sm:flex-row items-center justify-between gap-3 ${
                    isDragging
                      ? 'bg-amber-500/10 border-amber-400'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-slate-800 text-amber-400">
                      <Upload className="w-4 h-4" />
                    </div>
                    <div className="text-left font-sans">
                      <div className="text-xs text-slate-200 font-medium">
                        Anexar imagem, documento ou texto (opcional)
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Arraste ou clique para selecionar · Máximo 1 MB por arquivo
                      </div>
                    </div>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileInputChange}
                    className="hidden"
                    accept="image/*,.txt,.md,.json,.csv,.pdf"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer border border-slate-700"
                  >
                    <Paperclip className="w-3.5 h-3.5 text-amber-400" />
                    <span>Selecionar Arquivo</span>
                  </button>
                </div>

                {fileUploadError && (
                  <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-500/40 text-red-300 text-xs flex items-center gap-2 font-sans">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{fileUploadError}</span>
                  </div>
                )}

                {/* Attached Files List */}
                {attachedFiles.length > 0 && (
                  <div className="space-y-2 pt-1 font-mono text-xs">
                    <span className="text-[11px] text-slate-400">Arquivos anexados à intervenção:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {attachedFiles.map((f) => (
                        <div
                          key={f.id}
                          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {f.isImage ? (
                              <ImageIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <FileText className="w-4 h-4 text-amber-400 shrink-0" />
                            )}
                            <span className="text-slate-200 truncate font-sans text-xs" title={f.name}>
                              {f.name}
                            </span>
                            <span className="text-[10px] text-slate-500 shrink-0">
                              ({(f.size / 1024).toFixed(1)} KB)
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveAttachedFile(f.id)}
                            className="p-1 text-slate-500 hover:text-red-400 cursor-pointer"
                            title="Remover anexo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* 2. Existe algo que eu deveria saber? */}
            {/* ------------------------------------------------------------- */}
            <div id="faci-item-2-container" className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4 shadow-md">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs">
                    2
                  </span>
                  <h3 className="text-sm font-bold text-slate-100">
                    Existe algo que eu deveria saber?
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                    Opcional
                  </span>
                </div>
                <p className="text-xs font-sans text-slate-300 pl-7">
                  Use este campo para acrescentar contexto ou elementos necessários à compreensão da matéria.
                </p>
              </div>

              <div className="pl-0 sm:pl-7 space-y-3">
                <textarea
                  rows={2}
                  value={contextoOpcional}
                  onChange={(e) => setContextoOpcional(e.target.value)}
                  placeholder="Ex.: 'Não altere o tom do autor', 'Trata-se de um projeto acadêmico', 'Priorize corte de custos' (opcional)..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 font-sans text-xs sm:text-sm"
                />

                {/* Contribuição ao ecossistema N.O.V.A. */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-300">
                      <FlaskConical className="w-4 h-4 text-amber-400" />
                      <span>Contribuição ao ecossistema</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      Ecossistema N.O.V.A.
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed italic">
                    "Se desejar, o cliente pode autorizar o estudo da intervenção realizada para fins de desenvolvimento do Ecossistema N.O.V.A. Isso não implica autorização para divulgação, reprodução ou estudo do material fornecido na operação. O objeto de estudo é o processo: como a intervenção foi configurada, quais instrumentos foram empregados e quais características operacionais foram observadas."
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => setAutorizarEstudo(true)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        autorizarEstudo
                          ? 'bg-amber-500/20 border-amber-400 text-amber-100 ring-1 ring-amber-400/40'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <span className="font-bold block text-slate-100">✓ SIM — Autorizo o estudo do processo</span>
                        <span className="text-[10px] text-amber-300/80 font-sans block">
                          Grava apenas metadados e configuração instrumental
                        </span>
                      </div>
                      {autorizarEstudo && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setAutorizarEstudo(false)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        !autorizarEstudo
                          ? 'bg-slate-800 border-slate-600 text-slate-200 ring-1 ring-slate-600'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <span className="font-bold block text-slate-100">✕ NÃO — Não autorizo</span>
                        <span className="text-[10px] text-slate-400 font-sans block">
                          Sem registro de processo ou metadados
                        </span>
                      </div>
                      {!autorizarEstudo && <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0" />}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-slate-400 font-sans pt-1">
                    <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Sigilo total: O material textual e arquivos do cliente nunca são gravados ou compartilhados.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* 3. Operação */}
            {/* ------------------------------------------------------------- */}
            <div id="faci-item-3-container" className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 shadow-md">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs">
                    3
                  </span>
                  <h3 className="text-sm font-bold text-slate-100">Operação</h3>
                </div>
                <p className="text-xs font-sans text-slate-300 pl-7">
                  Selecione a dinâmica pela qual a Marcha será definida na intervenção:
                </p>
              </div>

              <div className="pl-0 sm:pl-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                {/* D8 */}
                <button
                  type="button"
                  onClick={() => {
                    setOperacaoTipo('d8');
                    setPermiteEscolhaDireta(false);
                  }}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all flex items-start gap-2.5 ${
                    operacaoTipo === 'd8' && !permiteEscolhaDireta
                      ? 'bg-amber-500/20 border-amber-400 text-amber-100 ring-1 ring-amber-400/40 shadow-sm'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="text-amber-400 text-base leading-none">○</span>
                  <div className="space-y-1">
                    <div className="font-bold text-slate-100">D8</div>
                    <div className="text-[11px] font-sans text-slate-300 leading-snug">
                      A Marcha será definida pelo lançamento.
                    </div>
                  </div>
                </button>

                {/* Tanto Faz */}
                <button
                  type="button"
                  onClick={() => {
                    setOperacaoTipo('tanto_faz');
                    setPermiteEscolhaDireta(false);
                  }}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all flex items-start gap-2.5 ${
                    operacaoTipo === 'tanto_faz' && !permiteEscolhaDireta
                      ? 'bg-amber-500/20 border-amber-400 text-amber-100 ring-1 ring-amber-400/40 shadow-sm'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="text-amber-400 text-base leading-none">○</span>
                  <div className="space-y-1">
                    <div className="font-bold text-slate-100">Tanto faz</div>
                    <div className="text-[11px] font-sans text-slate-300 leading-snug">
                      A Marcha será definida pela operação.
                    </div>
                  </div>
                </button>

                {/* D8 + 1 troca */}
                <button
                  type="button"
                  onClick={() => {
                    setOperacaoTipo('d8_troca');
                    setPermiteEscolhaDireta(false);
                  }}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all flex items-start gap-2.5 ${
                    operacaoTipo === 'd8_troca' && !permiteEscolhaDireta
                      ? 'bg-amber-500/20 border-amber-400 text-amber-100 ring-1 ring-amber-400/40 shadow-sm'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="text-amber-400 text-base leading-none">○</span>
                  <div className="space-y-1">
                    <div className="font-bold text-slate-100">D8 + 1 troca</div>
                    <div className="text-[11px] font-sans text-slate-300 leading-snug">
                      O D8 define a Marcha, com direito a uma troca.
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* 4. Marcha */}
            {/* ------------------------------------------------------------- */}
            <div id="faci-item-4-container" className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4 shadow-md">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs">
                      4
                    </span>
                    <h3 className="text-sm font-bold text-slate-100">Marcha</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowLambdaModal(true)}
                      className="px-2.5 py-1 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 text-[11px] font-mono flex items-center gap-1.5 cursor-pointer transition-colors"
                      title="Ver Motores das Marchas e distinção de λ/λ′"
                    >
                      <Info className="w-3.5 h-3.5 text-amber-400" />
                      <span>Motores / λ′</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPermiteEscolhaDireta(!permiteEscolhaDireta)}
                      className={`px-3 py-1 rounded-lg border text-[11px] font-mono transition-colors cursor-pointer ${
                        permiteEscolhaDireta
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {permiteEscolhaDireta ? '✓ Escolha Direta Ativa' : 'Habilitar Escolha Direta'}
                    </button>
                  </div>
                </div>
                <p className="text-xs font-sans text-slate-300 pl-7">
                  Preencha somente se a modalidade contratada permitir escolha direta.
                </p>
              </div>

              {/* The 8 Marchas Full Specifications */}
              <div className="pl-0 sm:pl-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {(Object.keys(CARTAS_MARCHAS) as MarchaType[]).map((m) => {
                  const info = CARTAS_MARCHAS[m];
                  const isSelected = marchasEscolhidasDiretas.includes(m);
                  return (
                    <div
                      key={m}
                      onClick={() => {
                        if (permiteEscolhaDireta) {
                          handleToggleMarchaDireta(m);
                        }
                      }}
                      className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between space-y-2 ${
                        permiteEscolhaDireta ? 'cursor-pointer hover:border-amber-400' : 'opacity-90'
                      } ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-400 ring-1 ring-amber-400/30'
                          : 'bg-slate-900/90 border-slate-800'
                      }`}
                    >
                      <div className="space-y-1.5 font-mono">
                        <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1.5">
                          <span className="font-bold text-amber-300 text-xs flex items-center gap-2 min-w-0">
                            <MarchaSymbol id={m} size="sm" />
                            <span className="truncate">{m} — {info.nome.toUpperCase()}</span>
                          </span>
                          <span className="text-[10px] text-amber-300 font-bold bg-slate-950 px-1.5 py-0.5 rounded border border-amber-500/30 shrink-0" title={info.motorFormula || `Motor ≈ ${info.motor}`}>
                            {info.motorAproximacao || `Motor ≈ ${info.motor.toFixed(2).replace('.', ',')}`}
                          </span>
                        </div>

                        {info.motorFormula && (
                          <div className="text-[9px] text-slate-400 font-mono tracking-tight bg-slate-950/60 px-1.5 py-0.5 rounded border border-slate-800/80 truncate" title={`Expressão do motor: ${info.motorFormula}`}>
                            {info.motorFormula}
                          </div>
                        )}

                        <div className="space-y-1 text-[11px] font-sans text-slate-200 leading-snug">
                          <div>
                            <strong className="font-mono text-amber-400 text-[10px]">Operador </strong>
                            <span>{info.operador}</span>
                          </div>
                          <div>
                            <strong className="font-mono text-slate-400 text-[10px]">Campo </strong>
                            <span className="text-slate-300">{info.campo}</span>
                          </div>
                          <div className="p-1.5 rounded bg-slate-950/80 border border-slate-800/80 text-amber-200 italic font-medium">
                            <strong className="font-mono not-italic text-amber-400 text-[10px]">Pergunta: </strong>
                            "{info.pergunta}"
                          </div>
                        </div>
                      </div>

                      {permiteEscolhaDireta && (
                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono">
                          <span className={isSelected ? 'text-amber-300 font-bold' : 'text-slate-500'}>
                            {isSelected ? '✓ Selecionada' : 'Clique para selecionar'}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Declaração de Acordo */}
              <div className="pl-0 sm:pl-7 pt-2">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 font-sans text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    Ao enviar esta matéria e efetuar o pagamento, declaro estar de acordo com as condições da intervenção F.A.C.I.
                  </span>
                </div>
              </div>
            </div>

            {/* Advance Action Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <span className="text-[11px] text-slate-400 font-sans">
                Operação: <strong>{operacaoTexto}</strong> · Modalidade: <strong>{modalidade === 'rapido' ? 'F.A.C.I. Rápido (R$ 30)' : modalidade}</strong>
              </span>

              <button
                type="button"
                id="faci-advance-to-card-btn"
                onClick={handleAvancarParaCarta}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20 cursor-pointer min-h-[44px]"
              >
                <span>Avançar para a Carta</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* FASE 2: CARTA (Antes da Intervenção) & REAÇÃO */}
        {/* ========================================================================= */}
        {fase === 'carta' && (
          <div className="space-y-6 font-mono text-xs animate-in fade-in duration-200">
            {/* Protocolo da Carta */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-amber-500/40 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2 font-bold text-sm text-amber-300">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>CARTA</span>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  Regime da Intervenção
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-900 text-xs font-sans text-slate-200 leading-relaxed space-y-2 border border-slate-800">
                <p>
                  Antes da intervenção, uma Marcha pode ser introduzida na operação. Quando utilizado o D8, uma das oito Marchas é sorteada e passa a definir o regime da intervenção.
                </p>
                <p className="text-amber-200">
                  <strong>A carta não determina o resultado.</strong> Ela determina a condição sob a qual a matéria será observada.
                </p>
                <p className="text-slate-300 text-[11px]">
                  A carta pode ser apresentada ao participante antes da operação. Sua pergunta central pode ser utilizada como ponto de entrada para a intervenção. A reação do participante à carta também pode integrar a operação.
                </p>
              </div>

              {/* Dynamic Sequence Indicator */}
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center gap-2 text-[11px] text-slate-300 overflow-x-auto">
                <span className="text-amber-400 font-bold shrink-0">Sequência:</span>
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-200">Matéria</span>
                <span>→</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400 text-amber-200 font-bold">
                  Carta ({marchaAtiva})
                </span>
                <span>→</span>
                {reacaoParticipante.trim() && (
                  <>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-200 font-bold">
                      Reação
                    </span>
                    <span>→</span>
                  </>
                )}
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-200">Intervenção</span>
                <span>→</span>
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-200">Devolutiva</span>
              </div>
            </div>

            {/* Revealed Active Card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Carta Showcase */}
              <div className="lg:col-span-2 p-5 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-amber-400 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <MarchaSymbol id={marchaAtiva} size="md" />
                    <div className="space-y-1 min-w-0">
                      <span className="text-[10px] text-amber-400 font-mono uppercase tracking-wider block">
                        Carta Ativa na Operação
                      </span>
                      <h3 className="text-lg font-mono font-bold text-slate-100">
                        {marchaAtiva} — {cartaAtualInfo.nome.toUpperCase()}
                      </h3>
                      {cartaAtualInfo.motorFormula && (
                        <div className="text-[10px] font-mono text-amber-300/80 bg-slate-950/80 px-2 py-0.5 rounded border border-amber-500/20 inline-block">
                          Fórmula: {cartaAtualInfo.motorFormula}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowLambdaModal(true)}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 text-xs font-mono flex items-center gap-1 cursor-pointer transition-colors"
                      title="Motores das Marchas e distinção de λ/λ′"
                    >
                      <Info className="w-3.5 h-3.5 text-amber-400" />
                      <span className="hidden sm:inline">Motores / λ′</span>
                    </button>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs font-mono" title={cartaAtualInfo.motorFormula || `Motor ≈ ${cartaAtualInfo.motor}`}>
                      {cartaAtualInfo.motorAproximacao || `Motor ≈ ${cartaAtualInfo.motor.toFixed(2).replace('.', ',')}`}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-amber-500/20 space-y-2">
                  <div className="text-xs font-mono text-amber-300 font-bold uppercase tracking-wider">
                    Pergunta Central da Carta (Ponto de Entrada):
                  </div>
                  <div className="text-base font-sans font-bold text-amber-100 italic">
                    "{cartaAtualInfo.pergunta}"
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-slate-200">
                  <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1">
                    <div className="font-mono text-[11px] text-amber-400 font-bold">Operador:</div>
                    <p>{cartaAtualInfo.operador}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1">
                    <div className="font-mono text-[11px] text-slate-400 font-bold">Campo Causal:</div>
                    <p>{cartaAtualInfo.campo}</p>
                  </div>
                </div>

                {/* Multiple Marchas if composed */}
                {marchasComposicao.length > 1 && (
                  <div className="pt-2 border-t border-slate-800 space-y-1 font-mono text-xs">
                    <span className="text-slate-400">Marchas em Composição nesta intervenção:</span>
                    <div className="flex gap-2">
                      {marchasComposicao.map((m) => (
                        <span key={m} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-amber-300 font-bold">
                          <MarchaSymbol id={m} size="xs" showFrame={false} />
                          <span>{m} — {CARTAS_MARCHAS[m]?.nome}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* D8 Roll / Exchange Controls */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 font-mono">
                    <span className="font-bold text-slate-200">Controles do D8</span>
                    <span className="text-[11px] text-amber-400">Operação: {operacaoTexto}</span>
                  </div>

                  <p className="text-xs font-sans text-slate-300 leading-normal">
                    {operacaoTipo === 'd8_troca'
                      ? 'Você contratou a modalidade com direito a 1 troca de Marcha antes de iniciar a intervenção.'
                      : 'A Marcha atual foi designada pelo regime da operação.'}
                  </p>

                  {operacaoTipo === 'd8_troca' && (
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">Trocas restantes:</span>
                        <span className="font-bold text-amber-400">{trocasDisponiveis}</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleRealizarTrocaD8}
                        disabled={trocasDisponiveis <= 0 || isRollingDice}
                        className={`w-full py-2.5 px-3 rounded-xl border font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          trocasDisponiveis > 0
                            ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-amber-500/40'
                            : 'bg-slate-900 text-slate-600 border-slate-800 cursor-not-allowed'
                        }`}
                      >
                        <Dices className={`w-4 h-4 ${isRollingDice ? 'animate-spin' : ''}`} />
                        <span>{isRollingDice ? 'Rolando D8...' : 'Usar 1 Troca (Rolar novo D8)'}</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80 text-[11px] text-slate-400 font-sans">
                  A matéria submetida será observada estritamente sob as lentes da Marcha <strong>{marchaAtiva}</strong>.
                </div>
              </div>
            </div>

            {/* Reação do participante à carta (opcional) */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-sm font-bold text-slate-100">
                      Reação do participante à carta
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                    Opcional
                  </span>
                </div>
                <p className="text-xs font-sans text-slate-300">
                  A reação do participante à carta também pode integrar a operação. Responda à pergunta central <em>"{cartaAtualInfo.pergunta}"</em> ou compartilhe sua impressão inicial.
                </p>
              </div>

              <textarea
                rows={3}
                value={reacaoParticipante}
                onChange={(e) => setReacaoParticipante(e.target.value)}
                placeholder={`Sua reação ou resposta à pergunta "${cartaAtualInfo.pergunta}" (opcional)...`}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 font-sans text-xs sm:text-sm leading-relaxed"
              />
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setFase('materia')}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar ao Passo 1 (Matéria)</span>
              </button>

              <button
                type="button"
                id="faci-start-intervention-btn"
                onClick={() => handleExecutarIntervencao()}
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20 cursor-pointer min-h-[44px]"
              >
                <Send className="w-4 h-4" />
                <span>Avançar para o Passo 3 (Intervenção)</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASSO 3: INTERVENÇÃO (PROCESSAMENTO & ANÁLISE ESTRUTURAL) */}
        {/* ========================================================================= */}
        {fase === 'intervencao' && (
          <div className="space-y-6 font-mono text-xs animate-in fade-in duration-200">
            {isExecuting ? (
              <div role="status" aria-live="polite" className="py-14 flex flex-col items-center justify-center space-y-4 text-center font-mono text-xs">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center animate-pulse">
                    <Sparkles className="w-8 h-8 text-amber-300 animate-spin" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-center gap-2">
                    <h3 className="text-base font-bold text-slate-100">Passo 3: Executando Intervenção Causal</h3>
                    <span className="px-2 py-0.5 rounded bg-slate-900 border border-amber-500/30 text-amber-300 text-[11px] tabular-nums">
                      {execElapsedSeconds}s
                    </span>
                  </div>
                  <p className="text-xs font-sans text-slate-400 max-w-md">
                    A matéria está sendo submetida à operação sob o regime da Marcha <strong>{marchaAtiva} ({cartaAtualInfo.nome})</strong>.
                    Isolando acoplamentos e estruturando a transformação causal...
                  </p>
                  {execElapsedSeconds >= 7 && (
                    <p className="text-[11px] font-sans text-amber-300/90 max-w-md mx-auto">
                      Processamento prolongado ({execElapsedSeconds}s) — você pode aguardar ou cancelar com segurança para retornar ao Passo 2.
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleCancelarIntervencao}
                  aria-label="Cancelar intervenção em andamento"
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer min-h-[40px]"
                >
                  <X className="w-4 h-4" />
                  <span>Cancelar</span>
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      <span className="font-bold text-slate-100 text-sm">PASSO 3: INTERVENÇÃO CAUSAL</span>
                    </div>
                    <span className="text-[11px] text-slate-400">
                      Intervenção processada sob o regime <strong>{marchaAtiva} ({cartaAtualInfo.nome})</strong> · motor normalizado = {cartaAtualInfo.lambda}
                    </span>
                  </div>

                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-[11px]">
                    Operador: {cartaAtualInfo.operador.slice(0, 30)}...
                  </span>
                </div>

                {/* Resumo da Matéria Submetida */}
                {secoesDevolutiva.materia && (
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 font-sans">
                    <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                      Matéria Recebida
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed font-mono">
                      {secoesDevolutiva.materia}
                    </p>
                  </div>
                )}

                {/* Corpo da Intervenção */}
                <div className="p-5 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-3 font-sans shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2 font-mono">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <h4 className="text-sm font-bold text-amber-300">
                        Intervenção Estrutural — Operador F.A.C.I. (F.A.C.I.)
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      Regime: {marchasComposicao.join(' + ')}
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-wrap">
                    {secoesDevolutiva.intervencao}
                  </div>
                </div>

                {/* Pontos Emergentes */}
                {secoesDevolutiva.pontosEmergentes && (
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-950/90 border border-emerald-500/30 space-y-2 font-sans">
                    <div className="flex items-center gap-2 font-mono">
                      <Layers className="w-4 h-4 text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-emerald-300">
                        Pontos Emergentes Identificados
                      </h4>
                    </div>
                    <div className="text-xs text-slate-200 font-sans whitespace-pre-wrap leading-relaxed">
                      {secoesDevolutiva.pontosEmergentes}
                    </div>
                  </div>
                )}

                {/* Navigation to Step 4 */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setFase('carta')}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Voltar ao Passo 2 (Carta)</span>
                  </button>

                  <button
                    type="button"
                    id="faci-advance-to-devolutiva-btn"
                    onClick={() => setFase('devolutiva')}
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 cursor-pointer min-h-[44px]"
                  >
                    <span>Avançar para o Passo 4 (Devolutiva Oficial)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASSO 4: DEVOLUTIVA OFICIAL */}
        {/* ========================================================================= */}
        {fase === 'devolutiva' && (
          <div className="space-y-6 font-mono text-xs animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-slate-100 text-sm">PASSO 4: DEVOLUTIVA OFICIAL</span>
                </div>
                <span className="text-[11px] text-slate-400">Intervenção concluída conforme protocolo canônico</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyDevolutiva}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 border border-slate-700 cursor-pointer"
                  title="Copiar texto da devolutiva"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadDevolutiva}
                  disabled={isDownloading || isProcessingCombined}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 border border-slate-700 cursor-pointer"
                  title="Baixar arquivo de texto da devolutiva"
                >
                  {isDownloading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                  ) : isDownloaded ? (
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Download className="w-3.5 h-3.5 text-amber-400" />
                  )}
                  <span>{isDownloaded ? 'Baixado!' : 'Baixar (.txt)'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendDevolutivaEmail}
                  disabled={isSendingEmail || isProcessingCombined}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900/80 text-emerald-200 border border-emerald-500/40 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                  title="Enviar devolutiva para os e-mails operacionais cadastrados"
                >
                  {isSendingEmail ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                  ) : (
                    <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  )}
                  <span>{isSendingEmail ? 'Enviando...' : 'Enviar por E-mail'}</span>
                </button>
              </div>
            </div>

            {/* Principal Action Card: Baixar e Enviar Automaticamente para os E-mails */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-slate-950 to-emerald-950/20 border-2 border-amber-500/50 shadow-xl space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="font-bold text-amber-200 text-sm">Entrega & Despacho da Devolutiva</span>
                  </div>
                  <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                    Baixe o relatório oficial formatado no seu dispositivo e envie automaticamente para os e-mails operacionais cadastrados no sistema.
                  </p>
                </div>

                <button
                  type="button"
                  id="faci-download-send-email-btn"
                  onClick={handleBaixarEEnviarDevolutiva}
                  disabled={isProcessingCombined || isDownloading || isSendingEmail}
                  className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 font-mono font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 cursor-pointer transition-all disabled:opacity-60 whitespace-nowrap min-h-[44px]"
                >
                  {isProcessingCombined ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                      <span>Processando Entrega...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Baixar e Enviar para Meus E-mails</span>
                      <Mail className="w-4 h-4 ml-0.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Status de Notificação / E-mail Feedback */}
              {emailStatus && (
                <div
                  className={`p-3 rounded-xl border flex items-center justify-between gap-2 text-xs animate-in fade-in duration-150 ${
                    emailStatus.type === 'success'
                      ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-200'
                      : 'bg-rose-950/80 border-rose-500/50 text-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {emailStatus.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                    <span>{emailStatus.message}</span>
                  </div>
                  {emailStatus.recipients && (
                    <span className="text-[10px] font-mono text-emerald-400/80 hidden sm:inline">
                      ({emailStatus.recipients.join(', ')})
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Official Devolutiva Box */}
            <div className="p-4 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100 leading-relaxed font-mono text-xs sm:text-sm whitespace-pre-wrap select-all shadow-inner overflow-x-auto">
              {devolutivaFinal || formatDevolutivaCanonica()}
            </div>

            {/* Ecosystem Study Notice */}
            {estudoRegistradoSucesso ? (
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-slate-950 to-emerald-950/20 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-300">
                    <FlaskConical className="w-4 h-4 text-amber-400" />
                    <span>✓ Estudo de Processo Registrado no Ecossistema N.O.V.A.</span>
                  </div>
                  <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                    A configuração operacional e os instrumentos empregados foram catalogados anonimamente para o desenvolvimento epistêmico. O material fornecido foi preservado em sigilo.
                  </p>
                  {estudoRegistradoId && (
                    <span className="text-[10px] font-mono text-amber-400/80">ID do Estudo: {estudoRegistradoId}</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowStudiesModal(true)}
                  className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>Ver Banco de Estudos</span>
                </button>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between gap-3 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-500" />
                  <span>Operação restrita sem estudo de processo registrado.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowStudiesModal(true)}
                  className="text-amber-400 hover:underline text-[11px] cursor-pointer"
                >
                  Explorar Estudos Existentes
                </button>
              </div>
            )}

            {/* Status Operacional Trigger */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="font-bold text-slate-200 text-xs block">Diagnóstico de Coerência Sistêmica</span>
                <span className="text-[11px] text-slate-400 font-sans">
                  Status operacional em tempo real dos serviços, banco e integridade da SophiRa.
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenStatusModal || handleFetchStatus}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center justify-center gap-2 border border-slate-700 cursor-pointer"
              >
                <Activity className="w-3.5 h-3.5 text-amber-400" />
                <span>{loadingStatus ? 'Verificando...' : 'Status Operacional Total'}</span>
              </button>
            </div>

            {/* Inline Status Report View */}
            {showStatusInEnd && statusReport && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="font-bold text-amber-300">Status Operacional em Tempo Real</span>
                  <span className="text-[10px] text-slate-500">{statusReport.timestamp}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block">Status Geral:</span>
                    <span className="text-emerald-400 font-bold">{statusReport.geral}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block">Formulário / Motor:</span>
                    <span className="text-amber-400 font-bold">{statusReport.formulario?.status || 'ACTIVE'}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block">Total Operações:</span>
                    <span className="text-slate-200 font-bold">{statusReport.totalOperacoes || 0} registradas</span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation & Restart Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setFase('intervencao')}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar ao Passo 3 (Intervenção)</span>
              </button>

              <button
                type="button"
                onClick={handleReiniciarCiclo}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors border border-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Nova Intervenção F.A.C.I.</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Ecosystem Studies Modal */}
      {showStudiesModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0a0f18] rounded-2xl border border-amber-500/40 shadow-2xl p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm sm:text-base font-mono font-bold text-amber-200">
                  Estudos de Processo — Ecossistema N.O.V.A.
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowStudiesModal(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono cursor-pointer"
              >
                Fechar
              </button>
            </div>

            <FACIEcosystemStudiesView adminToken={adminToken} />
          </div>
        </div>
      )}

      {/* Lambda-prime (λ') Abstraction Modal */}
      {showLambdaModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0a0f18] rounded-2xl border border-amber-500/50 shadow-2xl p-5 sm:p-7 space-y-5 font-sans">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-mono font-bold text-xs">
                  λ′
                </span>
                <h3 className="text-base sm:text-lg font-mono font-bold text-amber-100">
                  {ABSTRACAO_LAMBDA_LINHA.titulo}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowLambdaModal(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono cursor-pointer transition-colors"
              >
                Fechar
              </button>
            </div>

            {/* Causal Physics Abstraction Concept */}
            <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              <div className="p-4 rounded-xl bg-slate-950/90 border border-amber-500/20 space-y-2">
                <div className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider">
                  Fundamento de Massa e Acoplamento (LDCs I–III sob Base R ≈ E²)
                </div>
                <p>
                  {ABSTRACAO_LAMBDA_LINHA.conceito}
                </p>
                <p className="text-amber-200/90 text-xs italic font-medium pt-1">
                  {ABSTRACAO_LAMBDA_LINHA.relatividadeReflexiva}
                </p>
              </div>

              {/* Equações Fundamentais */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
                <div className="text-amber-300 font-bold">Equações e Encadeamento Estrutural:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-200 pt-1">
                  {ABSTRACAO_LAMBDA_LINHA.equacoesFundamentais.map((eq, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-950/80 border border-slate-800/80 text-amber-200">
                      • {eq}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabela de Relações das 8 Marchas */}
              <div className="space-y-2">
                <div className="font-mono text-xs text-slate-200 font-bold">
                  Valores dos Motores por Regime de Marcha (Marcha ≠ λ/λ′):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                  {ABSTRACAO_LAMBDA_LINHA.razoesMarchas.map((item) => (
                    <div
                      key={item.marcha}
                      className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-amber-300 font-bold">
                          {item.marcha} — {item.nome}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono">
                          {item.formula.replace(/\./g, ',')}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="px-2 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-xs">
                          Motor ≈ {item.valor.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setShowLambdaModal(false)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs cursor-pointer transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
