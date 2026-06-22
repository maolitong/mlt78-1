import { useState } from 'react';
import { Upload, FileText, X, Check } from 'lucide-react';
import DataCard from '@/components/common/DataCard';

export default function CorpusImport() {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<{ name: string; size: string; status: 'uploading' | 'done' }[]>([]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const fileList = Array.from(e.dataTransfer.files).slice(0, 3);
    const newFiles = fileList.map((f) => ({
      name: f.name,
      size: `${(f.size / 1024).toFixed(1)} KB`,
      status: 'uploading' as const,
    }));
    setFiles((prev) => [...prev, ...newFiles]);
    setTimeout(() => {
      setFiles((prev) =>
        prev.map((f, i) =>
          i >= prev.length - newFiles.length ? { ...f, status: 'done' } : f,
        ),
      );
    }, 1200);
  };

  return (
    <DataCard
      title="语料导入"
      subtitle="支持 CSV / JSONL 格式，包含 text 和 label 字段"
    >
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer ${
          dragging
            ? 'border-brand-500/60 bg-brand-500/5'
            : 'border-white/10 bg-navy-900/40 hover:border-brand-500/30 hover:bg-navy-900/60'
        }`}
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-500/10 flex items-center justify-center mb-3">
          <Upload className="w-7 h-7 text-brand-400" />
        </div>
        <div className="text-sm font-medium text-slate-200">拖拽文件到此处，或点击选择</div>
        <div className="text-xs text-slate-500 mt-1">支持 .csv 或 .jsonl，单个文件最大 50MB</div>
        <button className="btn-secondary mt-4 text-sm">
          <FileText className="w-4 h-4" />
          选择文件
        </button>
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5"
            >
              <FileText className="w-4 h-4 text-brand-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm text-slate-200 truncate">{f.name}</div>
                <div className="text-xs text-slate-500">{f.size}</div>
              </div>
              {f.status === 'done' ? (
                <span className="chip bg-emerald-500/15 text-emerald-300">
                  <Check className="w-3 h-3" /> 已导入
                </span>
              ) : (
                <span className="chip bg-brand-500/15 text-brand-300">
                  <div className="w-3 h-3 rounded-full border-2 border-brand-300/40 border-t-brand-300 animate-spin" />
                  导入中
                </span>
              )}
              <button className="btn-ghost p-1.5">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-navy-800/40 border border-white/5">
          <div className="text-xs font-semibold text-slate-300 mb-1 font-mono">CSV 格式</div>
          <pre className="text-[11px] text-slate-500 font-mono leading-relaxed">
{`text,label
"今天天气怎么样",查询天气
"帮我放首歌",播放音乐`}
          </pre>
        </div>
        <div className="p-3 rounded-lg bg-navy-800/40 border border-white/5">
          <div className="text-xs font-semibold text-slate-300 mb-1 font-mono">JSONL 格式</div>
          <pre className="text-[11px] text-slate-500 font-mono leading-relaxed">
{`{"text":"...","label":"..."}
{"text":"...","label":"..."}`}
          </pre>
        </div>
      </div>
    </DataCard>
  );
}
