import { useState } from 'react';
import { Plus, Trash2, Edit3, X, Check } from 'lucide-react';
import DataCard from '@/components/common/DataCard';
import { usePreprocessStore } from '@/store/preprocessStore';

export default function SynonymEditor() {
  const { synonyms, addSynonym, removeSynonym, updateSynonym } = usePreprocessStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCanonical, setEditCanonical] = useState('');
  const [editSynonyms, setEditSynonyms] = useState('');
  const [newCanonical, setNewCanonical] = useState('');
  const [newSynonyms, setNewSynonyms] = useState('');

  const startEdit = (id: string, canonical: string, syns: string[]) => {
    setEditingId(id);
    setEditCanonical(canonical);
    setEditSynonyms(syns.join(', '));
  };

  const saveEdit = () => {
    if (editingId && editCanonical.trim()) {
      const syns = editSynonyms.split(',').map((s) => s.trim()).filter(Boolean);
      updateSynonym(editingId, editCanonical.trim(), syns);
      setEditingId(null);
    }
  };

  const handleAdd = () => {
    if (newCanonical.trim()) {
      const syns = newSynonyms.split(',').map((s) => s.trim()).filter(Boolean);
      addSynonym(newCanonical.trim(), syns);
      setNewCanonical('');
      setNewSynonyms('');
    }
  };

  return (
    <DataCard
      title="同义词映射"
      subtitle="将同义词统一替换为标准词，减少特征稀疏"
    >
      <div className="space-y-3 mb-4">
        {synonyms.map((g) => (
          <div
            key={g.id}
            className="p-3 rounded-xl bg-navy-800/40 border border-white/5"
          >
            {editingId === g.id ? (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editCanonical}
                    onChange={(e) => setEditCanonical(e.target.value)}
                    placeholder="标准词"
                    className="input-field flex-1 py-1.5 text-sm"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editSynonyms}
                    onChange={(e) => setEditSynonyms(e.target.value)}
                    placeholder="同义词（逗号分隔）"
                    className="input-field flex-1 py-1.5 text-sm"
                  />
                  <button onClick={saveEdit} className="btn-primary py-1.5 px-3 text-sm">
                    <Check className="w-4 h-4" />
                    保存
                  </button>
                  <button onClick={() => setEditingId(null)} className="btn-secondary py-1.5 px-3 text-sm">
                    <X className="w-4 h-4" />
                    取消
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-sm font-semibold text-brand-300 font-mono">{g.canonical}</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">标准词</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {g.synonyms.map((s, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-white/5 text-slate-300 text-xs border border-white/10"
                      >
                        {s}
                      </span>
                    ))}
                    {g.synonyms.length === 0 && (
                      <span className="text-xs text-slate-500">暂无同义词</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => startEdit(g.id, g.canonical, g.synonyms)}
                    className="btn-ghost p-1.5"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removeSynonym(g.id)}
                    className="btn-ghost p-1.5 hover:text-rose-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-3 rounded-xl border border-dashed border-white/10 bg-white/[0.02]">
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={newCanonical}
            onChange={(e) => setNewCanonical(e.target.value)}
            placeholder="输入标准词..."
            className="input-field flex-1 py-1.5 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSynonyms}
            onChange={(e) => setNewSynonyms(e.target.value)}
            placeholder="同义词，多个用逗号分隔（如：帮我, 麻烦, 替我）"
            className="input-field flex-1 py-1.5 text-sm"
          />
          <button onClick={handleAdd} className="btn-primary py-1.5 px-3 text-sm">
            <Plus className="w-4 h-4" />
            添加
          </button>
        </div>
      </div>
    </DataCard>
  );
}
