import DataCard from '@/components/common/DataCard';
import { useEvaluationStore } from '@/store/evaluationStore';
import { heatmapColor, getIntentColor } from '@/utils/colors';
import { ChevronDown } from 'lucide-react';

export default function ConfusionMatrix() {
  const { evaluations, selectedVersion, setSelectedVersion } = useEvaluationStore();
  const metrics = evaluations[selectedVersion];

  if (!metrics) return null;

  const maxVal = Math.max(...metrics.confusionMatrix.flat(), 1);

  return (
    <DataCard
      title="混淆矩阵"
      subtitle="行：真实标签 / 列：预测标签"
      action={
        <div className="relative">
          <select
            value={selectedVersion}
            onChange={(e) => setSelectedVersion(e.target.value)}
            className="input-field appearance-none pr-8 py-1.5 text-sm cursor-pointer bg-navy-800/80"
          >
            {Object.keys(evaluations).map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      }
    >
      <div className="overflow-auto max-h-[440px]">
        <table className="border-collapse text-xs">
          <thead>
            <tr>
              <th className="p-2 text-left text-slate-500 font-medium sticky top-0 left-0 bg-navy-900 z-10"></th>
              {metrics.labels.map((label) => (
                <th
                  key={label}
                  className="p-2 text-slate-300 font-medium sticky top-0 bg-navy-900 z-10 whitespace-nowrap text-center"
                  style={{ minWidth: 72 }}
                >
                  <div
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: `${getIntentColor(label)}20`,
                      color: getIntentColor(label),
                    }}
                  >
                    {label}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metrics.confusionMatrix.map((row, i) => (
              <tr key={i}>
                <td className="p-2 text-slate-300 font-medium sticky left-0 bg-navy-900 z-10 whitespace-nowrap">
                  <div
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: `${getIntentColor(metrics.labels[i])}20`,
                      color: getIntentColor(metrics.labels[i]),
                    }}
                  >
                    {metrics.labels[i]}
                  </div>
                </td>
                {row.map((val, j) => {
                  const isDiag = i === j;
                  return (
                    <td
                      key={j}
                      className="p-1 text-center"
                      style={{ minWidth: 72 }}
                    >
                      <div
                        className="w-full h-10 rounded-md flex items-center justify-center font-mono text-[11px] transition-all hover:scale-105"
                        style={{
                          backgroundColor: heatmapColor(val, maxVal),
                          color: isDiag ? '#0a1628' : val > maxVal * 0.5 ? '#0a1628' : '#94a3b8',
                          fontWeight: isDiag ? 700 : 500,
                          border: isDiag ? '1px solid rgba(34, 211, 238, 0.5)' : '1px solid transparent',
                        }}
                      >
                        {val || '-'}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-white/5">
        <span className="text-xs text-slate-500">低</span>
        <div className="flex gap-0.5">
          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((v, i) => (
            <div
              key={i}
              className="w-6 h-3 rounded-sm"
              style={{ backgroundColor: heatmapColor(v * maxVal, maxVal) }}
            />
          ))}
        </div>
        <span className="text-xs text-slate-500">高</span>
      </div>
    </DataCard>
  );
}
