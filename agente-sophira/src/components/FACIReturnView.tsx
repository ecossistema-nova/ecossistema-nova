import React, { useEffect, useState, useCallback } from 'react';
import {
  ArrowRight,
  Mail,
  Instagram,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  RefreshCw
} from 'lucide-react';

interface FACIReturnViewProps {
  initialOrderNsu?: string | null;
  initialCodigo?: string | null;
  initialTransactionNsu?: string | null;
  initialSlug?: string | null;
  onNavigateToFACI: (codigo?: string) => void;
  onNavigateToChat: () => void;
}

interface OrderStatusResponse {
  found: boolean;
  paymentStatus: 'processing' | 'confirmed' | 'unconfirmed' | 'not_found';
  isApproved?: boolean;
  productName?: string;
  emailDispatched?: boolean;
  message?: string;
}

export const FACIReturnView: React.FC<FACIReturnViewProps> = ({
  initialOrderNsu,
  initialTransactionNsu,
  initialSlug,
  onNavigateToFACI,
  onNavigateToChat
}) => {
  const [statusData, setStatusData] = useState<OrderStatusResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(Boolean(initialOrderNsu));
  const [pollCount, setPollCount] = useState<number>(0);

  const checkOrderStatus = useCallback(async () => {
    if (!initialOrderNsu) return;
    setIsLoading(true);
    try {
      const qs = new URLSearchParams();
      if (initialTransactionNsu) qs.set('transaction_nsu', initialTransactionNsu);
      if (initialSlug) qs.set('slug', initialSlug);
      const queryString = qs.toString();
      const url = `/api/faci/status-by-nsu/${encodeURIComponent(initialOrderNsu)}${queryString ? `?${queryString}` : ''}`;

      const res = await fetch(url);
      const data: OrderStatusResponse = await res.json();
      setStatusData(data);
    } catch {
      setStatusData({
        found: false,
        paymentStatus: 'processing',
        message: 'Não foi possível verificar o status do pagamento agora. Aguarde alguns instantes ou confira seu e-mail.'
      });
    } finally {
      setIsLoading(false);
    }
  }, [initialOrderNsu, initialTransactionNsu, initialSlug]);

  useEffect(() => {
    if (!initialOrderNsu) return;
    checkOrderStatus();
  }, [initialOrderNsu, checkOrderStatus]);

  useEffect(() => {
    if (!initialOrderNsu) return;
    if (statusData?.paymentStatus !== 'processing') return;
    if (pollCount >= 5) return;

    const timer = setTimeout(() => {
      setPollCount((prev) => prev + 1);
      checkOrderStatus();
    }, 4000);

    return () => clearTimeout(timer);
  }, [initialOrderNsu, statusData?.paymentStatus, pollCount, checkOrderStatus]);

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-4 font-sans text-slate-100">
      {initialOrderNsu && (
        <div className="rounded-2xl bg-slate-900/95 border border-amber-500/40 p-5 sm:p-7 shadow-2xl space-y-4">
          {isLoading && !statusData ? (
            <div className="flex items-center gap-3 text-slate-200">
              <Loader2 className="w-5 h-5 text-amber-400 animate-spin shrink-0" />
              <div>
                <h2 className="text-base font-mono font-bold">Verificando confirmação do pagamento</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Consultando o provedor de pagamento para confirmar sua contratação com segurança.
                </p>
              </div>
            </div>
          ) : statusData?.paymentStatus === 'confirmed' ? (
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-mono font-bold text-emerald-300">
                    Pagamento confirmado
                  </h2>
                  {statusData.productName && (
                    <p className="text-xs font-mono text-slate-300 mt-0.5">
                      Serviço contratado: <strong className="text-slate-100">{statusData.productName}</strong>
                    </p>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/35 border border-emerald-500/30 text-xs sm:text-sm text-slate-200 leading-relaxed space-y-2">
                <p>
                  Recebemos a confirmação do seu pagamento. As orientações correspondentes à sua contratação foram enviadas para o e-mail informado antes do checkout.
                </p>
                <p className="text-xs text-slate-300">
                  Caso não localize a mensagem na caixa de entrada nos próximos minutos, verifique sua caixa de spam ou entre em contato pelo e-mail{' '}
                  <a href="mailto:treorianova@gmail.com" className="font-mono text-amber-300 underline underline-offset-2">
                    treorianova@gmail.com
                  </a>.
                </p>
              </div>
            </div>
          ) : statusData?.paymentStatus === 'unconfirmed' || statusData?.paymentStatus === 'not_found' ? (
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-mono font-bold text-rose-300">
                    {statusData.paymentStatus === 'not_found'
                      ? 'Contratação não localizada'
                      : 'Pagamento não confirmado'}
                  </h2>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {statusData.message || 'Não foi possível confirmar a aprovação deste pagamento. Caso você já tenha realizado a transação, entre em contato pelos canais oficiais abaixo.'}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-mono font-bold text-amber-300">
                      Pagamento em processamento
                    </h2>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {statusData?.message || 'Estamos aguardando a confirmação oficial do provedor de pagamento. Assim que aprovado, você receberá as orientações por e-mail.'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={checkOrderStatus}
                  disabled={isLoading}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-mono flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Atualizar</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="rounded-2xl bg-slate-900/90 border border-amber-500/30 p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-mono font-bold text-slate-100">
              Canais Oficiais de Contato
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              Para contratar um serviço ou produto, ou para atendimento após o pagamento, entre em contato pelos canais abaixo.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
          <a
            href="https://instagram.com/eu.wolvo"
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 hover:text-amber-300 border border-slate-800 hover:border-amber-500/40 flex items-center justify-between transition-colors"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
              <span className="truncate font-semibold">@eu.wolvo</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          </a>

          <a
            href="https://instagram.com/teorianova"
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 hover:text-amber-300 border border-slate-800 hover:border-amber-500/40 flex items-center justify-between transition-colors"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
              <span className="truncate font-semibold">@teorianova</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          </a>

          <a
            href="mailto:treorianova@gmail.com"
            className="p-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 transition-colors"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span className="truncate">treorianova@gmail.com</span>
          </a>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-[11px] font-sans text-slate-400 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p>
            Qualquer contato realizado permanece sob sigilo estrito e atendimento direto pelos canais oficiais do ecossistema N.O.V.A.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800 font-mono text-xs text-slate-400">
          <button
            type="button"
            onClick={() => onNavigateToFACI()}
            className="text-slate-300 hover:text-amber-300 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>Ver Catálogo de Serviços</span>
          </button>

          <button
            type="button"
            onClick={onNavigateToChat}
            className="text-slate-300 hover:text-amber-300 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
            <span>Conversar com a SophiRa</span>
          </button>
        </div>
      </div>
    </div>
  );
};
