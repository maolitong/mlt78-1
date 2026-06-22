import type { ModelVersion } from '@/types';

export const mockVersions: ModelVersion[] = [
  {
    id: 'v3',
    version: 'v1.2.0-beta',
    createdAt: '2026-06-20T20:00:00Z',
    status: 'running',
    macroF1: 0.9123,
    accuracy: 0.9187,
    configSummary: 'bert-base-chinese, lr=3e-5, bs=16, epochs=10, dropout=0.2',
    description: '调整 dropout 至 0.2，学习率提升至 3e-5，防止过拟合',
  },
  {
    id: 'v2',
    version: 'v1.1.0',
    createdAt: '2026-06-19T15:10:00Z',
    status: 'completed',
    macroF1: 0.8923,
    accuracy: 0.8987,
    configSummary: 'bert-base-chinese, lr=2e-5, bs=32, epochs=8',
    description: '批次大小改为 32，训练 8 个 epoch，F1 提升约 6 个点',
  },
  {
    id: 'v1',
    version: 'v1.0.0',
    createdAt: '2026-06-18T09:45:00Z',
    status: 'completed',
    macroF1: 0.8256,
    accuracy: 0.8312,
    configSummary: 'bert-base-chinese, lr=1e-5, bs=16, epochs=5',
    description: '基线版本，快速迭代验证流程',
  },
];
