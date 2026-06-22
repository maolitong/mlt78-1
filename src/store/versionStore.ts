import { create } from 'zustand';
import type { ModelVersion } from '@/types';
import { mockVersions } from '@/data/mockVersions';

interface VersionState {
  versions: ModelVersion[];
  compareA: string | null;
  compareB: string | null;
  selectCompareA: (id: string | null) => void;
  selectCompareB: (id: string | null) => void;
  clearCompare: () => void;
  getCompareVersions: () => [ModelVersion | undefined, ModelVersion | undefined];
}

export const useVersionStore = create<VersionState>((set, get) => ({
  versions: mockVersions,
  compareA: mockVersions[1]?.id || null,
  compareB: mockVersions[0]?.id || null,
  selectCompareA: (id) => set({ compareA: id }),
  selectCompareB: (id) => set({ compareB: id }),
  clearCompare: () => set({ compareA: null, compareB: null }),
  getCompareVersions: () => {
    const { versions, compareA, compareB } = get();
    return [
      versions.find((v) => v.id === compareA),
      versions.find((v) => v.id === compareB),
    ];
  },
}));
