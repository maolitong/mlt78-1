import { Shuffle, PieChart } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import { useCorpusStore } from '@/store/corpusStore';
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#10b981', '#f59e0b', '#8b5cf6'];

export default function SplitConfig() {
  const { splitConfig, setSplitConfig, applySplit, getSplitCounts } = useCorpusStore();
  const counts = getSplitCounts();
  const total = counts.train + counts.val + counts.test;

  const pieData = [
    { name: '训练集', value: counts.train, color: COLORS[0] },
    { name: '验证集', value: counts.val, color: COLORS[1] },
    { name: '测试集', value: counts.test, color: COLORS[2] },
  ];

  const updateRatio = (type: 'train' | 'val' | 'test', value: number) => {
    const remaining = 1 - value;
    if (type === 'train') {
      const otherRatio = remaining / 2;
      setSplitConfig({ ...splitConfig, trainRatio: value, valRatio: otherRatio, testRatio: otherRatio });
    } else if (type === 'val') {
      setSplitConfig({ ...splitConfig, valRatio: value, trainRatio: (remaining) * 0.7 / (0.7 + 0.15 + (splitConfig.testRatio)), testRatio: (remaining) * 0.15 / (0.7 + 0.15 + splitConfig.testRatio) });
    } else {
      setSplitConfig({ ...splitConfig, testRatio: value, trainRatio: (remaining) * 0.7 / (0.7 + splitConfig.valRatio), valRatio: (remaining) * splitConfig.valRatio / (0.7 + splitConfig.valRatio) });
    }
  };

  return (
    <DataCard
      title="数据集拆分"
      subtitle="按比例随机划分训练集、验证集、测试集"
      action={
        <button onClick={applySplit} className="btn-primary text-sm py-1.5">
          <Shuffle className="w-4 h-4" />
          应用拆分
        </button>
      }
    >
      <div className="grid grid-cols-5 gap-6">
        <div className="col-span-3 space-y-4">
          {([
            { key: 'train', label: '训练集', ratio: splitConfig.trainRatio, color: 'from-emerald-500 to-emerald-600' },
            { key: 'val', label: '验证集', ratio: splitConfig.valRatio, color: 'from-amber-500 to-amber-600' },
            { key: 'test', label: '测试集', ratio: splitConfig.testRatio, color: 'from-violet-500 to-violet-600' },
          ] as const).map((item) => (
            <div key={item.key}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-200">{item.label}</span>
                  <span className="text-xs text-slate-500">
                    {counts[item.key]} 条 ({((counts[item.key] / Math.max(1, total)) * 100).toFixed(1)}%)
                  </span>
                </div>
                <span className="text-sm font-mono text-brand-300">{(item.ratio * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min={0.05}
                max={0.9}
                step={0.05}
                value={item.ratio}
                onChange={(e) => updateRatio(item.key, parseFloat(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-brand-500"
              />
            </div>
          ))}

          <div className="pt-4 border-t border-white/5">
            <label className="label-text">随机种子</label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={splitConfig.seed}
                onChange={(e) => setSplitConfig({ ...splitConfig, seed: parseInt(e.target.value) || 42 })}
                className="input-field w-40 py-2 font-mono"
              />
              <span className="text-xs text-slate-500">固定种子可复现拆分结果</span>
            </div>
          </div>
        </div>

        <div className="col-span-2 flex flex-col items-center justify-center">
          <div className="w-44 h-44">
            <ResponsiveContainer>
              <RechartsPie>
                <Pie
                  data={pieData}
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} fillOpacity={0.8} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 30, 54, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#e2e8f0',
                    fontSize: '12px',
                  }}
                />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {pieData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: d.color }} />
                <span className="text-xs text-slate-400">{d.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
            <PieChart className="w-3.5 h-3.5" />
            总计 {total} 条样本
          </div>
        </div>
      </div>
    </DataCard>
  );
}
