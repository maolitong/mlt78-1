import { useMemo } from 'react';
import { Clock, Calendar, ListChecks } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import DataCard from '@/components/common/DataCard';
import StatusBadge from '@/components/common/StatusBadge';
import ProgressRing from '@/components/common/ProgressRing';
import { useTrainingStore } from '@/store/trainingStore';
import { formatDate } from '@/utils/textProcessing';

export default function TrainingMonitor() {
  const { tasks, selectedTaskId, selectTask, getSelectedTask } = useTrainingStore();
  const task = getSelectedTask();

  const chartData = useMemo(() => {
    if (!task) return [];
    const maxLen = Math.max(task.lossHistory.length, task.accHistory.length);
    return Array.from({ length: maxLen }).map((_, i) => ({
      step: i + 1,
      Loss: task.lossHistory[i],
      Accuracy: task.accHistory[i],
    }));
  }, [task]);

  return (
    <div className="space-y-4">
      <DataCard
        title="训练任务列表"
        subtitle="选择查看不同训练任务的进度"
      >
        <div className="space-y-2">
          {tasks.map((t) => (
            <button
              key={t.id}
              onClick={() => selectTask(t.id)}
              className={`w-full text-left p-3 rounded-xl flex items-center gap-3 transition-all ${
                selectedTaskId === t.id
                  ? 'bg-brand-500/10 border border-brand-500/20'
                  : 'bg-white/[0.02] border border-white/5 hover:bg-white/[0.04]'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-navy-800/80 flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold font-mono text-brand-300">{t.version.split('.')[1]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-slate-200 font-mono">{t.version}</span>
                  <StatusBadge status={t.status} />
                </div>
                <div className="text-xs text-slate-500 font-mono truncate">{t.config.modelName} · lr={t.config.learningRate} · bs={t.config.batchSize}</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold font-mono text-brand-300">{t.progress.toFixed(0)}%</div>
                <div className="w-24 h-1.5 rounded-full bg-white/10 mt-1 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-500"
                    style={{ width: `${t.progress}%` }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </DataCard>

      {task && (
        <>
          <DataCard title="训练进度">
            <div className="flex items-start gap-6">
              <ProgressRing value={task.progress} label={task.status === 'running' ? '训练中' : '进度'} />
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-xs text-slate-500">版本</span>
                    <div className="text-sm font-semibold font-mono text-brand-300">{task.version}</div>
                  </div>
                  <StatusBadge status={task.status} />
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  {task.startTime && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      开始：{formatDate(task.startTime)}
                    </span>
                  )}
                  {task.endTime && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      结束：{formatDate(task.endTime)}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <ListChecks className="w-3.5 h-3.5" />
                    {task.config.epochs} Epochs
                  </span>
                </div>
                {chartData.length > 0 && (
                  <div className="flex gap-4 mt-1">
                    <div>
                      <div className="text-xs text-slate-500">最终 Loss</div>
                      <div className="text-lg font-bold font-mono text-rose-300">
                        {task.lossHistory[task.lossHistory.length - 1]?.toFixed(4) || '-'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">最终 Acc</div>
                      <div className="text-lg font-bold font-mono text-emerald-300">
                        {task.accHistory[task.accHistory.length - 1]
                          ? (task.accHistory[task.accHistory.length - 1] * 100).toFixed(2) + '%'
                          : '-'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </DataCard>

          <DataCard title="训练曲线" subtitle="Loss 与 Accuracy 随训练步数变化">
            <div className="h-64">
              {chartData.length > 1 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="step" stroke="#64748b" fontSize={11} />
                    <YAxis
                      yAxisId="left"
                      stroke="#64748b"
                      fontSize={11}
                      tickFormatter={(v) => v.toFixed(2)}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      stroke="#64748b"
                      fontSize={11}
                      tickFormatter={(v) => (v * 100).toFixed(0) + '%'}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(15,30,54,0.95)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        color: '#e2e8f0',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="Loss"
                      stroke="#f43f5e"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="Accuracy"
                      stroke="#22d3ee"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-sm text-slate-500">
                  暂无训练数据
                </div>
              )}
            </div>
          </DataCard>

          <DataCard title="训练日志">
            <div className="h-48 overflow-y-auto rounded-lg bg-navy-950/80 border border-white/5 p-3 font-mono text-xs space-y-1">
              {task.logs.map((log, i) => (
                <div
                  key={i}
                  className={
                    log.includes('[INFO]') ? 'text-slate-400' :
                    log.includes('[WARN]') ? 'text-amber-400' :
                    log.includes('[ERROR]') ? 'text-rose-400' : 'text-slate-300'
                  }
                >
                  {log}
                </div>
              ))}
              {task.status === 'running' && (
                <div className="text-brand-400 animate-pulse">█</div>
              )}
            </div>
          </DataCard>
        </>
      )}
    </div>
  );
}
