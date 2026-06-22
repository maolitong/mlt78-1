import { create } from 'zustand';
import type { SynonymGroup } from '@/types';
import { mockSynonyms } from '@/data/mockCorpus';
import { tokenizeZh, applySynonyms } from '@/utils/textProcessing';

interface PreprocessState {
  tokenizer: string;
  synonyms: SynonymGroup[];
  sampleText: string;
  previewTokens: string[];
  previewProcessed: string;
  setTokenizer: (t: string) => void;
  setSampleText: (t: string) => void;
  addSynonym: (canonical: string, synonyms: string[]) => void;
  removeSynonym: (id: string) => void;
  updateSynonym: (id: string, canonical: string, synonyms: string[]) => void;
  runPreview: () => void;
}

export const usePreprocessStore = create<PreprocessState>((set, get) => ({
  tokenizer: 'jieba',
  synonyms: mockSynonyms,
  sampleText: '帮我查一下北京今天的天气怎么样啊',
  previewTokens: [],
  previewProcessed: '',
  setTokenizer: (t) => set({ tokenizer: t }),
  setSampleText: (t) => set({ sampleText: t }),
  addSynonym: (canonical, synonyms) =>
    set((state) => ({
      synonyms: [
        ...state.synonyms,
        { id: `s${Date.now()}`, canonical, synonyms },
      ],
    })),
  removeSynonym: (id) =>
    set((state) => ({
      synonyms: state.synonyms.filter((s) => s.id !== id),
    })),
  updateSynonym: (id, canonical, synonyms) =>
    set((state) => ({
      synonyms: state.synonyms.map((s) =>
        s.id === id ? { ...s, canonical, synonyms } : s,
      ),
    })),
  runPreview: () => {
    const { sampleText, synonyms } = get();
    const map: Record<string, string> = {};
    synonyms.forEach((g) => {
      g.synonyms.forEach((syn) => {
        map[syn] = g.canonical;
      });
    });
    const processed = applySynonyms(sampleText, map);
    const tokens = tokenizeZh(processed);
    set({ previewTokens: tokens, previewProcessed: processed });
  },
}));
