import React from 'react';
import { LucideIcon } from 'lucide-react';

export type MetricTone = 'amber' | 'emerald' | 'cyan' | 'rose' | 'slate' | 'purple';

export interface DynamicMetricProps {
  label: string;
  value: string | number;
  subValue?: string;
  badge?: string;
  icon?: LucideIcon;
  tone?: MetricTone;
  trend?: {
    direction: 'up' | 'down' | 'neutral';
    text: string;
  };
  onClick?: () => void;
  className?: string;
}

const TONE_STYLES: Record<MetricTone, {
  border: string;
  bg: string;
  text: string;
  badgeBg: string;
  badgeText: string;
  iconBg: string;
}> = {
  amber: {
    border: 'border-amber-500/30 hover:border-amber-500/50',
    bg: 'bg-gradient-to-br from-slate-900 to-amber-950/15',
    text: 'text-amber-400',
    badgeBg: 'bg-amber-500/10 border-amber-500/30',
    badgeText: 'text-amber-300',
    iconBg: 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
  },
  emerald: {
    border: 'border-emerald-500/30 hover:border-emerald-500/50',
    bg: 'bg-gradient-to-br from-slate-900 to-emerald-950/15',
    text: 'text-emerald-400',
    badgeBg: 'bg-emerald-500/10 border-emerald-500/30',
    badgeText: 'text-emerald-300',
    iconBg: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
  },
  cyan: {
    border: 'border-cyan-500/30 hover:border-cyan-500/50',
    bg: 'bg-gradient-to-br from-slate-900 to-cyan-950/15',
    text: 'text-cyan-400',
    badgeBg: 'bg-cyan-500/10 border-cyan-500/30',
    badgeText: 'text-cyan-300',
    iconBg: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
  },
  rose: {
    border: 'border-rose-500/30 hover:border-rose-500/50',
    bg: 'bg-gradient-to-br from-slate-900 to-rose-950/15',
    text: 'text-rose-400',
    badgeBg: 'bg-rose-500/10 border-rose-500/30',
    badgeText: 'text-rose-300',
    iconBg: 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
  },
  purple: {
    border: 'border-purple-500/30 hover:border-purple-500/50',
    bg: 'bg-gradient-to-br from-slate-900 to-purple-950/15',
    text: 'text-purple-400',
    badgeBg: 'bg-purple-500/10 border-purple-500/30',
    badgeText: 'text-purple-300',
    iconBg: 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
  },
  slate: {
    border: 'border-slate-800 hover:border-slate-700',
    bg: 'bg-slate-900',
    text: 'text-slate-200',
    badgeBg: 'bg-slate-800 border-slate-700',
    badgeText: 'text-slate-300',
    iconBg: 'bg-slate-800 text-slate-300 border border-slate-700'
  }
};

export const DynamicMetricCard: React.FC<DynamicMetricProps> = ({
  label,
  value,
  subValue,
  badge,
  icon: Icon,
  tone = 'amber',
  trend,
  onClick,
  className = ''
}) => {
  const styles = TONE_STYLES[tone];

  return (
    <div
      onClick={onClick}
      className={`p-3.5 sm:p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between space-y-2.5 ${
        styles.border
      } ${styles.bg} ${onClick ? 'cursor-pointer hover:scale-[1.01]' : ''} ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-mono font-medium text-slate-400 uppercase tracking-wider block">
          {label}
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          {badge && (
            <span
              className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${styles.badgeBg} ${styles.badgeText}`}
            >
              {badge}
            </span>
          )}
          {Icon && (
            <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${styles.iconBg}`}>
              <Icon className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
      </div>

      <div className="space-y-0.5">
        <div className={`text-base sm:text-xl font-mono font-bold tracking-tight truncate ${styles.text}`}>
          {value}
        </div>
        {subValue && (
          <div className="text-[10px] sm:text-[11px] font-sans text-slate-400 truncate">
            {subValue}
          </div>
        )}
      </div>

      {trend && (
        <div className="pt-1 border-t border-slate-800/80 text-[10px] font-mono flex items-center gap-1 text-slate-400">
          <span className={trend.direction === 'up' ? 'text-emerald-400' : trend.direction === 'down' ? 'text-rose-400' : 'text-slate-400'}>
            {trend.direction === 'up' ? '▲' : trend.direction === 'down' ? '▼' : '●'}
          </span>
          <span>{trend.text}</span>
        </div>
      )}
    </div>
  );
};
