import { useEffect } from 'react';
import { Wand2, Play } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import { usePreprocessStore } from '@/store/preprocessStore';

export default function TokenizerConfig() {
  const { tokenizer, setTokenizer, sampleText, setSampleText, previewTokens, previewProcessed, runPreview } =
    usePreprocessStore();

  useEffect(() => {
    runPreview();
  }, []);

  return (
    <DataCard
      title="分词器配置"
      subtitle="选择分词算法并预览分词效果"
    >
      <div className="space-y-4">
        <div>
          <label className="label-text">分词器</label>
          <select
            value={tokenizer}
            onChange={(e) => setTokenizer(e.target.value)}
            className="input-field w-64"
          >
            <option value="jieba">Jieba (结巴分词)</option>
            <option value="thulac">THULAC</option>
            <option value="hanlp">HanLP</option>
            <option value="bert">BERT Tokenizer</option>
          </select>
        </div>

        <div>
          <label className="label-text">示例文本</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              className="input-field flex-1"
              placeholder="输入要预览分词的文本..."
            />
            <button onClick={runPreview} className="btn-primary">
              <Play className="w-4 h-4" />
              预览
            </button>
          </div>
        </div>

        {previewProcessed && (
          <div className="p-4 rounded-xl bg-navy-800/60 border border-white/5 space-y-3">
            <div>
              <div className="text-xs font-medium text-slate-400 mb-1.5 flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5" />
                同义词替换后文本
              </div>
              <div className="text-sm text-slate-200">{previewProcessed}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-400 mb-1.5">分词结果</div>
              <div className="flex flex-wrap gap-1.5">
                {previewTokens.map((tok, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 rounded-md bg-brand-500/10 text-brand-300 text-sm font-mono border border-brand-500/20"
                  >
                    {tok}
                  </span>
                ))}
                {previewTokens.length === 0 && (
                  <span className="text-sm text-slate-500">暂无结果</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DataCard>
  );
}
