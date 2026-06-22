import { create } from 'zustand';
import type { CorpusItem, IntentLabel, SplitConfig, DatasetSplit } from '@/types';
import { mockCorpus, mockLabels } from '@/data/mockCorpus';

interface CorpusState {
  items: CorpusItem[];
  labels: IntentLabel[];
  selectedLabel: string | null;
  searchText: string;
  splitConfig: SplitConfig;
  setSearchText: (t: string) => void;
  setSelectedLabel: (label: string | null) => void;
  setSplitConfig: (c: SplitConfig) => void;
  addItems: (items: CorpusItem[]) => void;
  removeItem: (id: string) => void;
  applySplit: () => void;
  getFilteredItems: () => CorpusItem[];
  getSplitCounts: () => Record<DatasetSplit, number>;
}

export const useCorpusStore = create<CorpusState>((set, get) => ({
  items: mockCorpus,
  labels: mockLabels,
  selectedLabel: null,
  searchText: '',
  splitConfig: { trainRatio: 0.7, valRatio: 0.15, testRatio: 0.15, seed: 42 },
  setSearchText: (t) => set({ searchText: t }),
  setSelectedLabel: (label) => set({ selectedLabel: label }),
  setSplitConfig: (c) => set({ splitConfig: c }),
  addItems: (newItems) =>
    set((state) => {
      const items = [...newItems, ...state.items];
      const counts: Record<string, number> = {};
      items.forEach((it) => {
        counts[it.label] = (counts[it.label] || 0) + 1;
      });
      const labels = state.labels.map((l) => ({ ...l, count: counts[l.name] || 0 }));
      return { items, labels };
    }),
  removeItem: (id) =>
    set((state) => {
      const items = state.items.filter((it) => it.id !== id);
      const counts: Record<string, number> = {};
      items.forEach((it) => {
        counts[it.label] = (counts[it.label] || 0) + 1;
      });
      const labels = state.labels.map((l) => ({ ...l, count: counts[l.name] || 0 }));
      return { items, labels };
    }),
  applySplit: () =>
    set((state) => {
      const { trainRatio, valRatio, seed } = state.splitConfig;
      let s = seed;
      const rand = () => {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280;
      };
      const items = state.items.map((it) => {
        const r = rand();
        let split: DatasetSplit;
        if (r < trainRatio) split = 'train';
        else if (r < trainRatio + valRatio) split = 'val';
        else split = 'test';
        return { ...it, split };
      });
      return { items };
    }),
  getFilteredItems: () => {
    const { items, selectedLabel, searchText } = get();
    return items.filter((it) => {
      if (selectedLabel && it.label !== selectedLabel) return false;
      if (searchText && !it.text.includes(searchText)) return false;
      return true;
    });
  },
  getSplitCounts: () => {
    const { items } = get();
    const counts: Record<DatasetSplit, number> = { train: 0, val: 0, test: 0 };
    items.forEach((it) => {
      counts[it.split]++;
    });
    return counts;
  },
}));
