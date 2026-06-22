import { useLocation } from 'react-router-dom';
import { Bell, Settings, Search, ChevronRight } from 'lucide-react';
import { useCorpusStore } from '@/store/corpusStore';
import { useVersionStore } from '@/store/versionStore';

const pathTitles: Record<string, { title: string; breadcrumb: string[] }> = {
  '/corpus': { title: '语料管理', breadcrumb: ['工作台', '语料管理'] },
  '/preprocess': { title: '数据预处理', breadcrumb: ['工作台', '数据预处理'] },
  '/training': { title: '模型训练', breadcrumb: ['工作台', '模型训练'] },
  '/evaluation': { title: '模型评估', breadcrumb: ['工作台', '模型评估'] },
  '/playground': { title: '在线试跑', breadcrumb: ['工作台', '在线试跑'] },
  '/versions': { title: '版本管理', breadcrumb: ['工作台', '版本管理'] },
  '/export': { title: '模型导出', breadcrumb: ['工作台', '模型导出'] },
};

export default function Navbar() {
  const location = useLocation();
  const pageInfo = pathTitles[location.pathname] || { title: '工作台', breadcrumb: ['工作台'] };
  const { items } = useCorpusStore();
  const { versions } = useVersionStore();
  const latestVersion = versions[0];

  return (
    <header className="h-16 flex-shrink-0 flex items-center justify-between px-6 border-b border-white/5 bg-navy-950/40 backdrop-blur-sm">
      <div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          {pageInfo.breadcrumb.map((b, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="w-3 h-3" />}
              {b}
            </span>
          ))}
        </div>
        <h1 className="text-lg font-semibold text-slate-100 mt-0.5">{pageInfo.title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 w-64">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="搜索..."
            className="bg-transparent outline-none text-sm text-slate-200 placeholder-slate-500 flex-1"
          />
        </div>

        <div className="hidden lg:flex items-center gap-3 px-3 py-1.5 rounded-lg bg-navy-900/60 border border-white/5">
          <div className="text-xs text-slate-400">语料总量</div>
          <div className="text-sm font-semibold font-mono text-brand-300">{items.length}</div>
          <div className="w-px h-4 bg-white/10" />
          <div className="text-xs text-slate-400">最新版本</div>
          <div className="text-sm font-semibold font-mono text-amber-300">
            {latestVersion?.version || '-'}
          </div>
        </div>

        <button className="btn-ghost relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-400" />
        </button>
        <button className="btn-ghost">
          <Settings className="w-5 h-5" />
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-sm font-semibold text-navy-950">
          N
        </div>
      </div>
    </header>
  );
}
