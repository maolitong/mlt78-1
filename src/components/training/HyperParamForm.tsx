import { PlayCircle, Cpu } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import { useTrainingStore } from '@/store/trainingStore';

export default function HyperParamForm() {
  const { currentConfig, setConfig, startTraining } = useTrainingStore();

  return (
    <DataCard
      title="超参数配置"
      subtitle="调整模型训练的超参数"
      action={
        <button onClick={startTraining} className="btn-primary text-sm py-1.5">
          <PlayCircle className="w-4 h-4" />
          开始训练
        </button>
      }
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label-text">模型架构</label>
          <select
            value={currentConfig.modelName}
            onChange={(e) => setConfig({ modelName: e.target.value })}
            className="input-field"
          >
            <option value="bert-base-chinese">bert-base-chinese</option>
            <option value="roberta-wwm-ext">chinese-roberta-wwm-ext</option>
            <option value="ernie-3.0-base">ernie-3.0-base-zh</option>
            <option value="macbert-base">chinese-macbert-base</option>
          </select>
        </div>

        <div>
          <label className="label-text">优化器</label>
          <select
            value={currentConfig.optimizer}
            onChange={(e) => setConfig({ optimizer: e.target.value as any })}
            className="input-field"
          >
            <option value="adamw">AdamW</option>
            <option value="adam">Adam</option>
            <option value="sgd">SGD</option>
          </select>
        </div>

        <div>
          <label className="label-text">学习率 (Learning Rate)</label>
          <input
            type="number"
            step="0.00001"
            value={currentConfig.learningRate}
            onChange={(e) => setConfig({ learningRate: parseFloat(e.target.value) })}
            className="input-field font-mono"
          />
        </div>

        <div>
          <label className="label-text">批次大小 (Batch Size)</label>
          <input
            type="number"
            min={1}
            value={currentConfig.batchSize}
            onChange={(e) => setConfig({ batchSize: parseInt(e.target.value) })}
            className="input-field font-mono"
          />
        </div>

        <div>
          <label className="label-text">训练轮次 (Epochs)</label>
          <input
            type="number"
            min={1}
            value={currentConfig.epochs}
            onChange={(e) => setConfig({ epochs: parseInt(e.target.value) })}
            className="input-field font-mono"
          />
        </div>

        <div>
          <label className="label-text">最大序列长度</label>
          <input
            type="number"
            min={16}
            step={16}
            value={currentConfig.maxSeqLength}
            onChange={(e) => setConfig({ maxSeqLength: parseInt(e.target.value) })}
            className="input-field font-mono"
          />
        </div>

        <div>
          <label className="label-text">Dropout 比率</label>
          <input
            type="number"
            min={0}
            max={1}
            step={0.05}
            value={currentConfig.dropout}
            onChange={(e) => setConfig({ dropout: parseFloat(e.target.value) })}
            className="input-field font-mono"
          />
        </div>

        <div>
          <label className="label-text">随机种子</label>
          <input
            type="number"
            value={currentConfig.randomSeed}
            onChange={(e) => setConfig({ randomSeed: parseInt(e.target.value) })}
            className="input-field font-mono"
          />
        </div>
      </div>

      <div className="mt-5 p-3 rounded-lg bg-brand-500/5 border border-brand-500/15 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
          <Cpu className="w-5 h-5 text-brand-400" />
        </div>
        <div className="text-xs text-slate-400">
          <div className="font-medium text-slate-300 mb-0.5">资源预估</div>
          预计使用显存约 <span className="text-brand-300 font-mono">6.8 GB</span>，训练时长约{' '}
          <span className="text-brand-300 font-mono">45-90 分钟</span>
        </div>
      </div>
    </DataCard>
  );
}
