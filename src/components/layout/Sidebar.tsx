import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import {
  Database,
  Wand2,
  PlayCircle,
  BarChart3,
  Terminal,
  GitBranch,
  Download,
  BrainCircuit,
} from 'lucide-react';

const navItems = [
  { to: '/corpus', label: '语料管理', icon: Database },
  { to: '/preprocess', label: '数据预处理', icon: Wand2 },
  { to: '/training', label: '模型训练', icon: PlayCircle },
  { to: '/evaluation', label: '模型评估', icon: BarChart3 },
  { to: '/playground', label: '在线试跑', icon: Terminal },
  { to: '/versions', label: '版本管理', icon: GitBranch },
  { to: '/export', label: '模型导出', icon: Download },
];

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 h-screen flex flex-col bg-navy-950/80 backdrop-blur-sm border-r border-white/5">
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-white/5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-glow">
          <BrainCircuit className="w-5 h-5 text-navy-950" />
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-100 leading-tight">意图分类工作台</div>
          <div className="text-[11px] text-slate-500 font-mono">Intent Classifier</div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-brand-500/15 text-brand-300 shadow-inner border border-brand-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5',
                )
              }
            >
              <Icon className="w-[18px] h-[18px]" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/5">
        <div className="card p-3">
          <div className="text-xs font-medium text-slate-300 mb-1.5">模型运行环境</div>
          <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            GPU: NVIDIA A10 · 24GB
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-1">PyTorch 2.3 · CUDA 12.1</div>
        </div>
      </div>
    </aside>
  );
}
