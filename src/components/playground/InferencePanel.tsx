import { Send, Trash2, Clock, Zap, ChevronDown, History } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import LabelChip from '@/components/common/LabelChip';
import { useInferenceStore } from '@/store/inferenceStore';
import { formatPercent, formatDate } from '@/utils/textProcessing';
import { getIntentColor } from '@/utils/colors';

export default function InferencePanel() {
  const {
    inputText,
    setInputText,
    topK,
    setTopK,
    selectedModelVersion,
    setSelectedModelVersion,
    history,
    isLoading,
    runInference,
    clearHistory,
  } = useInferenceStore();

  const latest = history[0];

  return (
    <div className="grid grid-cols-5 gap-4 h-full">
      <div className="col-span-3 flex flex-col gap-4">
        <DataCard title="在线推理" subtitle="输入文本进行意图分类预测">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={selectedModelVersion}
                  onChange={(e) => setSelectedModelVersion(e.target.value)}
                  className="input-field appearance-none pr-8 py-2 text-sm cursor-pointer bg-navy-800/80 w-40"
                >
                  <option value="v1.2.0-beta">v1.2.0-beta</option>
                  <option value="v1.1.0">v1.1.0</option>
                  <option value="v1.0.0">v1.0.0</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              <div>
                <label className="label-text mb-0 inline-block mr-2">Top-K</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={topK}
                  onChange={(e) => setTopK(parseInt(e.target.value) || 5)}
                  className="input-field w-20 py-1.5 text-sm font-mono inline-block"
                />
              </div>
            </div>

            <div>
              <label className="label-text">输入文本</label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    runInference();
                  }
                }}
                rows={5}
                placeholder="请输入要进行意图分类的中文文本...&#10;快捷键：Ctrl+Enter 发送"
                className="input-field resize-none text-base"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="text-xs text-slate-500">
                示例：帮我查一下北京今天的天气
              </div>
              <button
                onClick={runInference}
                disabled={isLoading || !inputText.trim()}
                className="btn-primary"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-navy-950/40 border-t-navy-950 animate-spin" />
                    推理中...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    提交预测
                  </>
                )}
              </button>
            </div>
          </div>
        </DataCard>

        {latest && (
          <DataCard
            title="推理结果"
            subtitle={`延迟 ${latest.latency}ms · ${formatDate(latest.timestamp)}`}
          >
            <div className="mb-3 p-3 rounded-lg bg-navy-800/50 border border-white/5">
              <div className="text-xs text-slate-500 mb-1">输入文本</div>
              <div className="text-sm text-slate-200">{latest.text}</div>
            </div>
            <div className="space-y-2.5">
              {latest.predictions.map((p, i) => {
                const color = getIntentColor(p.label);
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono"
                      style={{ backgroundColor: `${color}25`, color }}
                    >
                      {i + 1}
                    </div>
                    <LabelChip label={p.label} size="md" />
                    <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${p.confidence * 100}%`,
                          background: `linear-gradient(90deg, ${color}80, ${color})`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-mono w-20 text-right text-slate-300">
                      {formatPercent(p.confidence)}
                    </span>
                  </div>
                );
              })}
            </div>
          </DataCard>
        )}

        {!latest && !isLoading && (
          <DataCard>
            <div className="py-10 text-center">
              <Zap className="w-10 h-10 text-brand-500/40 mx-auto mb-3" />
              <div className="text-sm text-slate-500">输入文本后点击"提交预测"查看结果</div>
            </div>
          </DataCard>
        )}
      </div>

      <div className="col-span-2">
        <DataCard
          title="推理历史"
          subtitle={`最近 ${history.length} 条记录`}
          action={
            history.length > 0 ? (
              <button onClick={clearHistory} className="btn-ghost text-xs py-1">
                <Trash2 className="w-3.5 h-3.5" />
                清空
              </button>
            ) : null
          }
          className="h-full flex flex-col"
        >
          <div className="space-y-2 flex-1 overflow-y-auto max-h-[calc(100vh-220px)] pr-1">
            {history.length === 0 ? (
              <div className="py-10 text-center">
                <History className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <div className="text-xs text-slate-500">暂无推理记录</div>
              </div>
            ) : (
              history.map((h, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setInputText(h.text);
                  }}
                  className="p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] cursor-pointer transition-all"
                >
                  <div className="text-sm text-slate-200 line-clamp-1 mb-1.5">{h.text}</div>
                  <div className="flex items-center justify-between">
                    {h.predictions[0] && <LabelChip label={h.predictions[0].label} />}
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                      <Clock className="w-3 h-3" />
                      {h.latency}ms
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </DataCard>
      </div>
    </div>
  );
}
