import { useState } from 'react';
import { Download, FileCode, CheckCircle2, ChevronDown, Package, FileJson, Info } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import StatusBadge from '@/components/common/StatusBadge';
import { useVersionStore } from '@/store/versionStore';
import { formatDate, formatPercent } from '@/utils/textProcessing';

export default function ExportPanel() {
  const { versions } = useVersionStore();
  const [selectedVersion, setSelectedVersion] = useState(versions[1]?.id || '');
  const [exportFormat, setExportFormat] = useState<'onnx' | 'torchscript' | 'pytorch'>('onnx');
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exported, setExported] = useState(false);

  const version = versions.find((v) => v.id === selectedVersion);

  const handleExport = () => {
    if (!version) return;
    setIsExporting(true);
    setProgress(0);
    setExported(false);
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setIsExporting(false);
          setExported(true);
          return 100;
        }
        return Math.min(100, p + 8 + Math.random() * 12);
      });
    }, 300);
  };

  return (
    <div className="grid grid-cols-5 gap-4">
      <div className="col-span-3 space-y-4">
        <DataCard title="导出配置" subtitle="选择要导出的模型版本和格式">
          <div className="space-y-4">
            <div>
              <label className="label-text">选择模型版本</label>
              <div className="relative">
                <select
                  value={selectedVersion}
                  onChange={(e) => {
                    setSelectedVersion(e.target.value);
                    setExported(false);
                    setProgress(0);
                  }}
                  className="input-field appearance-none pr-10 py-2.5 cursor-pointer bg-navy-800/80"
                >
                  {versions.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.version} · Macro F1 {formatPercent(v.macroF1)}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="label-text">导出格式</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'onnx', label: 'ONNX', icon: FileCode, desc: '跨平台推理' },
                  { id: 'torchscript', label: 'TorchScript', icon: FileJson, desc: 'PyTorch 原生' },
                  { id: 'pytorch', label: 'PyTorch', icon: Package, desc: '完整权重' },
                ].map((f) => {
                  const Icon = f.icon;
                  const active = exportFormat === f.id;
                  return (
                    <button
                      key={f.id}
                      onClick={() => setExportFormat(f.id as any)}
                      className={`p-3.5 rounded-xl text-left transition-all ${
                        active
                          ? 'bg-brand-500/10 border border-brand-500/40 shadow-glow'
                          : 'bg-white/[0.02] border border-white/5 hover:bg-white/[0.04]'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 mb-2 ${active ? 'text-brand-400' : 'text-slate-500'}`}
                      />
                      <div className={`text-sm font-semibold ${active ? 'text-brand-300' : 'text-slate-300'}`}>
                        {f.label}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{f.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-navy-800/40 border border-white/5">
              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-slate-400 leading-relaxed">
                  <span className="text-slate-300 font-medium">ONNX 导出说明：</span>
                  将导出模型结构和权重为 .onnx 文件，支持 ONNX Runtime、TensorRT、OpenVINO 等多种推理引擎。
                  Opset 版本：17，量化方式：FP16，包含输入输出签名。
                </div>
              </div>
            </div>

            {isExporting && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-slate-400">导出进度</span>
                  <span className="text-sm font-mono text-brand-300">{progress.toFixed(0)}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 via-brand-400 to-brand-300 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {exported && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-emerald-300">导出成功</div>
                  <div className="text-xs text-slate-400 font-mono">
                    {version?.version}_{exportFormat}.zip · 412.6 MB
                  </div>
                </div>
                <button className="btn-secondary text-sm py-1.5">
                  <Download className="w-4 h-4" />
                  下载
                </button>
              </div>
            )}

            <button
              onClick={handleExport}
              disabled={isExporting || !version || version.status !== 'completed'}
              className="btn-primary w-full py-2.5"
            >
              <Download className="w-4 h-4" />
              {isExporting ? '正在导出...' : `导出为 ${exportFormat.toUpperCase()}`}
            </button>
          </div>
        </DataCard>
      </div>

      <div className="col-span-2">
        <DataCard title="模型信息" subtitle="导出模型的详细信息">
          {version ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div>
                  <div className="text-xl font-bold font-mono text-slate-100">{version.version}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{formatDate(version.createdAt)}</div>
                </div>
                <StatusBadge status={version.status} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">Macro F1</div>
                  <div className="text-xl font-bold font-mono text-brand-300 mt-0.5">
                    {formatPercent(version.macroF1)}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">Accuracy</div>
                  <div className="text-xl font-bold font-mono text-emerald-300 mt-0.5">
                    {formatPercent(version.accuracy)}
                  </div>
                </div>
              </div>

              {version.description && (
                <div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">描述</div>
                  <div className="text-sm text-slate-300">{version.description}</div>
                </div>
              )}

              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">配置摘要</div>
                <div className="text-xs text-slate-400 font-mono p-2.5 rounded-lg bg-navy-950/80 border border-white/5 break-all">
                  {version.configSummary}
                </div>
              </div>

              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">导出内容</div>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                    模型结构文件（model.onnx）
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                    权重参数（FP16 量化）
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                    标签映射（label_map.json）
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                    评估指标报告（metrics.json）
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                    推理示例代码（inference.py）
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-slate-500">请选择版本</div>
          )}
        </DataCard>
      </div>
    </div>
  );
}
