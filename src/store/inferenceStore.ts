import { create } from 'zustand';
import type { InferenceResult } from '@/types';
import { mockLabels } from '@/data/mockCorpus';

interface InferenceState {
  inputText: string;
  selectedModelVersion: string;
  history: InferenceResult[];
  isLoading: boolean;
  topK: number;
  setInputText: (t: string) => void;
  setTopK: (k: number) => void;
  setSelectedModelVersion: (v: string) => void;
  runInference: () => void;
  clearHistory: () => void;
}

const labelNames = mockLabels.map((l) => l.name);

export const useInferenceStore = create<InferenceState>((set, get) => ({
  inputText: '',
  selectedModelVersion: 'v1.1.0',
  history: [],
  isLoading: false,
  topK: 5,
  setInputText: (t) => set({ inputText: t }),
  setTopK: (k) => set({ topK: k }),
  setSelectedModelVersion: (v) => set({ selectedModelVersion: v }),
  runInference: async () => {
    const { inputText, selectedModelVersion, topK, history } = get();
    if (!inputText.trim()) return;
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 500 + Math.random() * 800));

    const shuffled = [...labelNames]
      .map((name) => ({
        label: name,
        confidence: Math.random(),
      }))
      .sort((a, b) => b.confidence - a.confidence);
    const total = shuffled.reduce((s, p) => s + p.confidence, 0);
    const predictions = shuffled.slice(0, topK).map((p) => ({
      label: p.label,
      confidence: parseFloat((p.confidence / total).toFixed(4)),
    }));

    const result: InferenceResult = {
      text: inputText,
      predictions,
      latency: 45 + Math.floor(Math.random() * 80),
      timestamp: new Date().toISOString(),
    };
    set({
      history: [result, ...history].slice(0, 10),
      isLoading: false,
      inputText: '',
    });
  },
  clearHistory: () => set({ history: [] }),
}));
