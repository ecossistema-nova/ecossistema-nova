import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  AlertCircle, 
  RefreshCw, 
  Zap, 
  WifiOff, 
  ShieldCheck,
  Server
} from 'lucide-react';

export type ApiOperationalState = 
  | 'idle'
  | 'loading' 
  | 'success' 
  | 'empty' 
  | 'error' 
  | 'timeout' 
  | 'partial';

interface ApiStateIndicatorProps {
  state: ApiOperationalState;
  endpoint?: string;
  statusCode?: number;
  latencyMs?: number;
  dataCount?: number;
  errorMessage?: string;
  onRetry?: () => void;
  className?: string;
}

export const ApiStateIndicator: React.FC<ApiStateIndicatorProps> = ({
  state,
  endpoint,
  statusCode,
  latencyMs,
  dataCount,
  errorMessage,
  onRetry,
  className = ''
}) => {
  if (state === 'idle') return null;

  return (
    <div 
      className={`rounded-xl border transition-all duration-200 text-xs font-mono flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 ${
        state === 'loading'
          ? 'bg-amber-950/20 border-amber-500/30 text-amber-300'
          : state === 'success'
          ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
          : state === 'empty'
          ? 'bg-slate-900 border-slate-700 text-slate-300'
          : state === 'timeout'
          ? 'bg-orange-950/25 border-orange-500/40 text-orange-300'
          : state === 'partial'
          ? 'bg-yellow-950/25 border-yellow-500/40 text-yellow-300'
          : 'bg-rose-950/25 border-rose-500/40 text-rose-300'
      } ${className}`}
      role="status"
    >
      {/* State Icon & Main Label */}
      <div className="flex items-center gap-2">
        {state === 'loading' && (
          <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400 shrink-0" />
        )}
        {state === 'success' && (
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        )}
        {state === 'empty' && (
          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        )}
        {state === 'timeout' && (
          <Clock className="w-3.5 h-3.5 text-orange-400 shrink-0" />
        )}
        {state === 'partial' && (
          <AlertTriangle className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
        )}
        {state === 'error' && (
          <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
        )}

        <span className="font-bold tracking-tight">
          {state === 'loading' && 'Processando requisição da API...'}
          {state === 'success' && 'Resposta estruturada recebida com sucesso'}
          {state === 'empty' && 'Nenhum registro encontrado para este filtro'}
          {state === 'timeout' && 'Tempo limite de resposta excedido'}
          {state === 'partial' && 'Resposta parcial / Dados incompletos'}
          {state === 'error' && (errorMessage || 'Falha de comunicação com o endpoint')}
        </span>
      </div>

      {/* Meta Indicators (Endpoint, Status Code, Latency, Data Count) */}
      <div className="flex items-center gap-2 text-[10px] text-slate-400">
        {endpoint && (
          <span className="px-1.5 py-0.5 rounded bg-slate-950/60 border border-slate-800 text-slate-300 flex items-center gap-1 max-w-[160px] sm:max-w-none truncate">
            <Server className="w-2.5 h-2.5 text-slate-400 shrink-0" />
            <span className="truncate">{endpoint}</span>
          </span>
        )}

        {statusCode && (
          <span className={`px-1.5 py-0.5 rounded font-bold ${
            statusCode >= 200 && statusCode < 300 
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
              : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
          }`}>
            HTTP {statusCode}
          </span>
        )}

        {latencyMs !== undefined && latencyMs > 0 && (
          <span className="px-1.5 py-0.5 rounded bg-slate-950/60 border border-slate-800 text-slate-300 flex items-center gap-1">
            <Zap className="w-2.5 h-2.5 text-amber-400" />
            <span>{latencyMs}ms</span>
          </span>
        )}

        {dataCount !== undefined && (
          <span className="px-1.5 py-0.5 rounded bg-slate-950/60 border border-slate-800 text-slate-300">
            {dataCount} {dataCount === 1 ? 'item' : 'itens'}
          </span>
        )}

        {onRetry && (state === 'error' || state === 'timeout' || state === 'empty') && (
          <button
            type="button"
            onClick={onRetry}
            className="ml-1 px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1 transition-all cursor-pointer shadow-sm"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Tentar novamente</span>
          </button>
        )}
      </div>
    </div>
  );
};
