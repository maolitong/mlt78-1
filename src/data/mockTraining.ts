import type { TrainingTask, TrainingConfig } from '@/types';

export const defaultTrainingConfig: TrainingConfig = {
  modelName: 'bert-base-chinese',
  learningRate: 2e-5,
  batchSize: 16,
  epochs: 10,
  maxSeqLength: 128,
  optimizer: 'adamw',
  dropout: 0.1,
  randomSeed: 42,
};

function generateHistory() {
  const loss: number[] = [];
  const acc: number[] = [];
  let l = 2.5;
  let a = 0.1;
  for (let i = 0; i < 20; i++) {
    l = Math.max(0.05, l - Math.random() * 0.15 - 0.05);
    a = Math.min(0.98, a + Math.random() * 0.06);
    loss.push(parseFloat(l.toFixed(4)));
    acc.push(parseFloat(a.toFixed(4)));
  }
  return { loss, acc };
}

export const mockTrainingTasks: TrainingTask[] = [
  {
    id: 't1',
    version: 'v1.0.0',
    status: 'completed',
    config: { ...defaultTrainingConfig, epochs: 5, learningRate: 1e-5 },
    progress: 100,
    startTime: '2026-06-18T09:00:00Z',
    endTime: '2026-06-18T09:45:00Z',
    ...(() => {
      const h = generateHistory();
      return { lossHistory: h.loss, accHistory: h.acc };
    })(),
    logs: [
      '[INFO] Loaded dataset: 256 train, 48 val, 48 test',
      '[INFO] Model: bert-base-chinese',
      '[INFO] Epoch 1/5 - loss: 1.8721 - acc: 0.3125',
      '[INFO] Epoch 2/5 - loss: 1.2345 - acc: 0.5623',
      '[INFO] Epoch 3/5 - loss: 0.6712 - acc: 0.7934',
      '[INFO] Epoch 4/5 - loss: 0.3421 - acc: 0.8945',
      '[INFO] Epoch 5/5 - loss: 0.1873 - acc: 0.9481',
      '[INFO] Training completed in 45m 23s',
    ],
  },
  {
    id: 't2',
    version: 'v1.1.0',
    status: 'completed',
    config: { ...defaultTrainingConfig, epochs: 8, batchSize: 32 },
    progress: 100,
    startTime: '2026-06-19T14:00:00Z',
    endTime: '2026-06-19T15:10:00Z',
    ...(() => {
      const h = generateHistory();
      return { lossHistory: h.loss.map(v => v * 0.85), accHistory: h.acc.map(v => Math.min(0.99, v + 0.02)) };
    })(),
    logs: [
      '[INFO] Loaded dataset: 256 train, 48 val, 48 test',
      '[INFO] Model: bert-base-chinese',
      '[INFO] Using AdamW optimizer, lr=2e-5',
      '[INFO] Epoch 1/8 - loss: 1.6721 - acc: 0.3825',
      '[INFO] Epoch 2/8 - loss: 0.9876 - acc: 0.6543',
      '[INFO] Epoch 3/8 - loss: 0.5123 - acc: 0.8354',
      '[INFO] Epoch 4/8 - loss: 0.2876 - acc: 0.9156',
      '[INFO] Epoch 5/8 - loss: 0.1765 - acc: 0.9567',
      '[INFO] Epoch 6/8 - loss: 0.1187 - acc: 0.9723',
      '[INFO] Epoch 7/8 - loss: 0.0834 - acc: 0.9812',
      '[INFO] Epoch 8/8 - loss: 0.0621 - acc: 0.9865',
      '[INFO] Training completed in 1h 10m 12s',
    ],
  },
  {
    id: 't3',
    version: 'v1.2.0-beta',
    status: 'running',
    config: { ...defaultTrainingConfig, epochs: 10, learningRate: 3e-5, dropout: 0.2 },
    progress: 65,
    startTime: '2026-06-20T20:00:00Z',
    ...(() => {
      const h = generateHistory();
      return { lossHistory: h.loss.slice(0, 13), accHistory: h.acc.slice(0, 13) };
    })(),
    logs: [
      '[INFO] Loaded dataset: 256 train, 48 val, 48 test',
      '[INFO] Model: bert-base-chinese',
      '[INFO] Using AdamW optimizer, lr=3e-5',
      '[INFO] Epoch 1/10 - loss: 1.9231 - acc: 0.2981',
      '[INFO] Epoch 2/10 - loss: 1.3124 - acc: 0.5432',
      '[INFO] Epoch 3/10 - loss: 0.7231 - acc: 0.7745',
      '[INFO] Epoch 4/10 - loss: 0.4012 - acc: 0.8867',
      '[INFO] Epoch 5/10 - loss: 0.2345 - acc: 0.9345',
      '[INFO] Epoch 6/10 - loss: 0.1567 - acc: 0.9612',
      '[INFO] Epoch 7/10 - running...',
    ],
  },
];
