import { useState } from 'react';
import { Search, Trash2, Filter } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import LabelChip from '@/components/common/LabelChip';
import { useCorpusStore } from '@/store/corpusStore';
import type { DatasetSplit } from '@/types';

const splitMap: Record<DatasetSplit, { label: string; className: string }> = {
  train: { label: '训练集', className: 'bg-emerald-500/15 text-emerald-300' },
  val: { label: '验证集', className: 'bg-amber-500/15 text-amber-300' },
  test: { label: '测试集', className: 'bg-violet-500/15 text-violet-300' },
};

export default function CorpusTable() {
  const { items, labels, selectedLabel, searchText, setSelectedLabel, setSearchText, removeItem, getFilteredItems } =
    useCorpusStore();
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const filtered = getFilteredItems();
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <DataCard
      title="语料列表"
      subtitle={`共 ${items.length} 条，当前显示 ${filtered.length} 条`}
      action={
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="搜索文本..."
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setPage(1);
              }}
              className="input-field pl-9 pr-3 py-1.5 w-56 text-sm"
            />
          </div>
          <button className="btn-secondary text-sm py-1.5">
            <Filter className="w-4 h-4" />
            高级筛选
          </button>
        </div>
      }
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => {
            setSelectedLabel(null);
            setPage(1);
          }}
          className={`chip px-3 py-1 ${
            selectedLabel === null
              ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
              : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
          }`}
        >
          全部 ({items.length})
        </button>
        {labels.map((l) => (
          <button
            key={l.id}
            onClick={() => {
              setSelectedLabel(l.name);
              setPage(1);
            }}
            className={`chip px-3 py-1 transition-all ${
              selectedLabel === l.name
                ? 'border'
                : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
            }`}
            style={
              selectedLabel === l.name
                ? { backgroundColor: `${l.color}20`, color: l.color, borderColor: `${l.color}40` }
                : {}
            }
          >
            {l.name} ({l.count})
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-white/5">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-navy-800/60 text-slate-400 text-xs uppercase tracking-wider">
              <th className="text-left px-4 py-3 font-medium">ID</th>
              <th className="text-left px-4 py-3 font-medium">文本</th>
              <th className="text-left px-4 py-3 font-medium">标签</th>
              <th className="text-left px-4 py-3 font-medium">数据集</th>
              <th className="text-left px-4 py-3 font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {paged.map((item) => (
              <tr
                key={item.id}
                className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{item.id}</td>
                <td className="px-4 py-3 text-slate-200 max-w-md truncate">{item.text}</td>
                <td className="px-4 py-3">
                  <LabelChip label={item.label} />
                </td>
                <td className="px-4 py-3">
                  <span className={`chip ${splitMap[item.split].className}`}>
                    {splitMap[item.split].label}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="btn-ghost p-1.5 text-slate-500 hover:text-rose-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {paged.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-slate-500">
                  暂无匹配数据
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="text-xs text-slate-500">
          第 {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, filtered.length)} 条，共 {filtered.length} 条
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="btn-secondary text-xs py-1.5 px-3 disabled:opacity-40"
          >
            上一页
          </button>
          <span className="px-3 text-sm text-slate-400 font-mono">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="btn-secondary text-xs py-1.5 px-3 disabled:opacity-40"
          >
            下一页
          </button>
        </div>
      </div>
    </DataCard>
  );
}
