import { GitBranch, TrendingUp, Calendar, CheckSquare, Square } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import StatusBadge from '@/components/common/StatusBadge';
import { useVersionStore } from '@/store/versionStore';
import { formatDate, formatPercent } from '@/utils/textProcessing';

export default function VersionList() {
  const { versions, compareA, compareB, selectCompareA, selectCompareB } = useVersionStore();

  return (
    <DataCard title="模型版本" subtitle="所有训练完成的模型版本列表">
      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500/40 via-brand-500/20 to-transparent" />
        <div className="space-y-3">
          {versions.map((v, idx) => {
            const isA = compareA === v.id;
            const isB = compareB === v.id;
            return (
              <div key={v.id} className="relative pl-12">
                <div
                  className="absolute left-2.5 top-5 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10"
                  style={{
                    backgroundColor: idx === 0 ? '#0a1628' : '#0a1628',
                    borderColor: idx === 0 ? '#22d3ee' : 'rgba(255,255,255,0.2)',
                  }}
                >
                  <GitBranch
                    className="w-3 h-3"
                    style={{ color: idx === 0 ? '#22d3ee' : '#64748b' }}
                  />
                </div>
                <div
                  className={`card p-4 transition-all ${
                    isA || isB ? 'border-brand-500/40 bg-brand-500/5' : 'card-hover'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-base font-semibold font-mono text-slate-100">
                          {v.version}
                        </span>
                        <StatusBadge status={v.status} />
                        {isA && (
                          <span className="chip bg-emerald-500/15 text-emerald-300">
                            <CheckSquare className="w-3 h-3" /> A
                          </span>
                        )}
                        {isB && (
                          <span className="chip bg-violet-500/15 text-violet-300">
                            <CheckSquare className="w-3 h-3" /> B
                          </span>
                        )}
                      </div>
                      {v.description && (
                        <div className="text-sm text-slate-400 mb-2">{v.description}</div>
                      )}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(v.createdAt)}
                        </span>
                        <span className="font-mono">{v.configSummary}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="text-right">
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider">Macro F1</div>
                        <div className="text-lg font-bold font-mono text-brand-300">
                          {formatPercent(v.macroF1)}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider">Accuracy</div>
                        <div className="text-lg font-bold font-mono text-emerald-300">
                          {formatPercent(v.accuracy)}
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <button
                          onClick={() => selectCompareA(isA ? null : v.id)}
                          className={`chip px-2 py-1 text-[10px] transition-all ${
                            isA
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-emerald-500/10 hover:text-emerald-300'
                          }`}
                        >
                          <Square className="w-3 h-3" /> 对比 A
                        </button>
                        <button
                          onClick={() => selectCompareB(isB ? null : v.id)}
                          className={`chip px-2 py-1 text-[10px] transition-all ${
                            isB
                              ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                              : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-violet-500/10 hover:text-violet-300'
                          }`}
                        >
                          <Square className="w-3 h-3" /> 对比 B
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DataCard>
  );
}
