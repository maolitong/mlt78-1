import { ArrowUpRight, ArrowDownRight, Minus, Scale } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import { useVersionStore } from '@/store/versionStore';
import { formatPercent } from '@/utils/textProcessing';

export default function VersionCompare() {
  const { getCompareVersions } = useVersionStore();
  const [va, vb] = getCompareVersions();

  const metrics = [
    { label: 'Macro F1', aKey: 'macroF1' as const, bKey: 'macroF1' as const },
    { label: 'Accuracy', aKey: 'accuracy' as const, bKey: 'accuracy' as const },
  ];

  if (!va || !vb) {
    return (
      <DataCard title="版本对比" subtitle="在左侧列表选择两个版本进行对比">
        <div className="py-12 text-center">
          <Scale className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <div className="text-sm text-slate-500">请选择两个版本进行对比</div>
          <div className="text-xs text-slate-600 mt-1">点击列表中的"对比 A"和"对比 B"按钮</div>
        </div>
      </DataCard>
    );
  }

  const Arrow = ({ diff }: { diff: number }) => {
    if (Math.abs(diff) < 0.001) return <Minus className="w-3.5 h-3.5 text-slate-500" />;
    if (diff > 0) return <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />;
    return <ArrowDownRight className="w-3.5 h-3.5 text-rose-400" />;
  };

  const diffColor = (diff: number) => {
    if (Math.abs(diff) < 0.001) return 'text-slate-400';
    return diff > 0 ? 'text-emerald-400' : 'text-rose-400';
  };

  return (
    <DataCard title="版本对比" subtitle={`${va.version}  vs  ${vb.version}`}>
      <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
        <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
          <div className="flex items-center gap-2 mb-3">
            <span className="chip bg-emerald-500/15 text-emerald-300">A</span>
            <span className="text-base font-semibold font-mono text-slate-100">{va.version}</span>
          </div>
          {metrics.map((m) => (
            <div key={m.label} className="py-1.5">
              <div className="text-[10px] text-slate-500 uppercase tracking-wider">{m.label}</div>
              <div className="text-lg font-bold font-mono text-slate-200">
                {formatPercent(va[m.aKey])}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3 px-2">
          {metrics.map((m) => {
            const diff = va[m.aKey] - vb[m.bKey];
            return (
              <div key={m.label} className="flex items-center gap-1.5 py-3">
                <Arrow diff={diff} />
                <span className={`text-sm font-mono font-bold ${diffColor(diff)}`}>
                  {diff > 0 ? '+' : ''}
                  {(diff * 100).toFixed(2)}pp
                </span>
              </div>
            );
          })}
        </div>

        <div className="p-4 rounded-xl bg-violet-500/5 border border-violet-500/20">
          <div className="flex items-center gap-2 mb-3">
            <span className="chip bg-violet-500/15 text-violet-300">B</span>
            <span className="text-base font-semibold font-mono text-slate-100">{vb.version}</span>
          </div>
          {metrics.map((m) => (
            <div key={m.label} className="py-1.5">
              <div className="text-[10px] text-slate-500 uppercase tracking-wider">{m.label}</div>
              <div className="text-lg font-bold font-mono text-slate-200">
                {formatPercent(vb[m.bKey])}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-white/5 space-y-3">
        <div className="text-sm font-medium text-slate-300">配置差异</div>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
            <div className="text-[10px] text-emerald-400 uppercase tracking-wider mb-1">{va.version} 配置</div>
            <div className="text-xs text-slate-400 font-mono break-all">{va.configSummary}</div>
          </div>
          <div className="p-3 rounded-lg bg-violet-500/5 border border-violet-500/10">
            <div className="text-[10px] text-violet-400 uppercase tracking-wider mb-1">{vb.version} 配置</div>
            <div className="text-xs text-slate-400 font-mono break-all">{vb.configSummary}</div>
          </div>
        </div>
      </div>
    </DataCard>
  );
}
