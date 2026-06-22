import { Target, Crosshair, TrendingUp, BarChart } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import { useEvaluationStore } from '@/store/evaluationStore';
import { formatPercent } from '@/utils/textProcessing';

const icons = [Target, Crosshair, TrendingUp, BarChart];
const colors = ['text-brand-300', 'text-emerald-300', 'text-violet-300', 'text-amber-300'];

export default function MetricCards() {
  const { evaluations, selectedVersion } = useEvaluationStore();
  const metrics = evaluations[selectedVersion];

  const items = metrics
    ? [
        { label: 'Accuracy', value: metrics.accuracy, icon: Target },
        { label: 'Macro Precision', value: metrics.macroPrecision, icon: Crosshair },
        { label: 'Macro Recall', value: metrics.macroRecall, icon: TrendingUp },
        { label: 'Macro F1', value: metrics.macroF1, icon: BarChart },
      ]
    : [];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((it, i) => {
        const Icon = it.icon;
        return (
          <div key={it.label} className="card p-4 animate-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center ${colors[i]}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs text-slate-500 font-mono">{selectedVersion}</span>
            </div>
            <div className="text-xs text-slate-400 mb-1">{it.label}</div>
            <div className={`text-2xl font-bold font-mono ${colors[i]}`}>
              {formatPercent(it.value, 2)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
