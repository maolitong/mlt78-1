import { ChevronDown, AlertTriangle, FilterX } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import LabelChip from '@/components/common/LabelChip';
import { useEvaluationStore } from '@/store/evaluationStore';
import { formatPercent } from '@/utils/textProcessing';
import { useCorpusStore } from '@/store/corpusStore';

export default function ErrorSamples() {
  const { labels } = useCorpusStore();
  const { filterTrueLabel, filterPredLabel, setFilterTrueLabel, setFilterPredLabel, getFilteredErrors } =
    useEvaluationStore();
  const errors = getFilteredErrors();

  return (
    <DataCard
      title="错误样本下钻"
      subtitle={`共 ${errors.length} 条预测错误的样本`}
      action={
        (filterTrueLabel || filterPredLabel) ? (
          <button
            onClick={() => {
              setFilterTrueLabel(null);
              setFilterPredLabel(null);
            }}
            className="btn-ghost text-xs py-1"
          >
            <FilterX className="w-3.5 h-3.5" />
            清除筛选
          </button>
        ) : null
      }
    >
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative">
          <select
            value={filterTrueLabel || ''}
            onChange={(e) => setFilterTrueLabel(e.target.value || null)}
            className="input-field appearance-none pr-8 py-1.5 text-sm cursor-pointer bg-navy-800/80 w-44"
          >
            <option value="">全部真实标签</option>
            {labels.map((l) => (
              <option key={l.id} value={l.name}>{l.name}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        <div className="relative">
          <select
            value={filterPredLabel || ''}
            onChange={(e) => setFilterPredLabel(e.target.value || null)}
            className="input-field appearance-none pr-8 py-1.5 text-sm cursor-pointer bg-navy-800/80 w-44"
          >
            <option value="">全部预测标签</option>
            {labels.map((l) => (
              <option key={l.id} value={l.name}>{l.name}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
        {errors.map((e) => (
          <div
            key={e.id}
            className="p-3.5 rounded-xl bg-navy-800/30 border border-white/5 hover:bg-navy-800/50 transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span className="text-sm text-slate-200">{e.text}</span>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500">真实：</span>
                    <LabelChip label={e.trueLabel} />
                  </div>
                  <span className="text-slate-600">→</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500">预测：</span>
                    <LabelChip label={e.predLabel} />
                  </div>
                  <span className="text-xs text-slate-500 ml-auto font-mono">
                    置信度 {formatPercent(e.confidence)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
        {errors.length === 0 && (
          <div className="text-center py-12 text-sm text-slate-500">
            没有匹配的错误样本
          </div>
        )}
      </div>
    </DataCard>
  );
}
