import type { TaskStatus } from '@/types';
import { CheckCircle2, Loader2, Clock, XCircle } from 'lucide-react';

interface Props {
  status: TaskStatus;
}

const statusMap: Record<TaskStatus, { label: string; className: string; icon: typeof CheckCircle2 }> = {
  pending: { label: '等待中', className: 'bg-slate-500/20 text-slate-300', icon: Clock },
  running: { label: '运行中', className: 'bg-brand-500/20 text-brand-300', icon: Loader2 },
  completed: { label: '已完成', className: 'bg-emerald-500/20 text-emerald-300', icon: CheckCircle2 },
  failed: { label: '失败', className: 'bg-rose-500/20 text-rose-300', icon: XCircle },
};

export default function StatusBadge({ status }: Props) {
  const cfg = statusMap[status];
  const Icon = cfg.icon;
  return (
    <span className={`chip ${cfg.className}`}>
      <Icon className={`w-3 h-3 ${status === 'running' ? 'animate-spin' : ''}`} />
      {cfg.label}
    </span>
  );
}
