import { create } from 'zustand';
import type { EvaluationMetrics, ErrorSample } from '@/types';
import { mockEvaluations, mockErrorSamples } from '@/data/mockEvaluation';

interface EvaluationState {
  evaluations: Record<string, EvaluationMetrics>;
  errorSamples: ErrorSample[];
  selectedVersion: string;
  filterTrueLabel: string | null;
  filterPredLabel: string | null;
  setSelectedVersion: (v: string) => void;
  setFilterTrueLabel: (l: string | null) => void;
  setFilterPredLabel: (l: string | null) => void;
  getCurrentMetrics: () => EvaluationMetrics | undefined;
  getFilteredErrors: () => ErrorSample[];
}

export const useEvaluationStore = create<EvaluationState>((set, get) => ({
  evaluations: mockEvaluations,
  errorSamples: mockErrorSamples,
  selectedVersion: 'v1.1.0',
  filterTrueLabel: null,
  filterPredLabel: null,
  setSelectedVersion: (v) => set({ selectedVersion: v }),
  setFilterTrueLabel: (l) => set({ filterTrueLabel: l }),
  setFilterPredLabel: (l) => set({ filterPredLabel: l }),
  getCurrentMetrics: () => {
    const { evaluations, selectedVersion } = get();
    return evaluations[selectedVersion];
  },
  getFilteredErrors: () => {
    const { errorSamples, filterTrueLabel, filterPredLabel } = get();
    return errorSamples.filter((e) => {
      if (filterTrueLabel && e.trueLabel !== filterTrueLabel) return false;
      if (filterPredLabel && e.predLabel !== filterPredLabel) return false;
      return true;
    });
  },
}));
