export type DatasetSplit = 'train' | 'val' | 'test';

export interface CorpusItem {
  id: string;
  text: string;
  label: string;
  split: DatasetSplit;
  createdAt: string;
}

export interface IntentLabel {
  id: string;
  name: string;
  color: string;
  count: number;
}

export interface SynonymGroup {
  id: string;
  canonical: string;
  synonyms: string[];
}

export type OptimizerType = 'adam' | 'sgd' | 'adamw';

export interface TrainingConfig {
  modelName: string;
  learningRate: number;
  batchSize: number;
  epochs: number;
  maxSeqLength: number;
  optimizer: OptimizerType;
  dropout: number;
  randomSeed: number;
}

export type TaskStatus = 'pending' | 'running' | 'completed' | 'failed';

export interface TrainingTask {
  id: string;
  version: string;
  status: TaskStatus;
  config: TrainingConfig;
  progress: number;
  startTime?: string;
  endTime?: string;
  lossHistory: number[];
  accHistory: number[];
  logs: string[];
}

export interface PerClassMetric {
  label: string;
  precision: number;
  recall: number;
  f1: number;
  support: number;
}

export interface EvaluationMetrics {
  version: string;
  accuracy: number;
  macroPrecision: number;
  macroRecall: number;
  macroF1: number;
  weightedF1: number;
  perClassMetrics: PerClassMetric[];
  confusionMatrix: number[][];
  labels: string[];
}

export interface ErrorSample {
  id: string;
  text: string;
  trueLabel: string;
  predLabel: string;
  confidence: number;
}

export interface Prediction {
  label: string;
  confidence: number;
}

export interface InferenceResult {
  text: string;
  predictions: Prediction[];
  latency: number;
  timestamp: string;
}

export interface ModelVersion {
  id: string;
  version: string;
  createdAt: string;
  status: TaskStatus;
  macroF1: number;
  accuracy: number;
  configSummary: string;
  description?: string;
}

export interface SplitConfig {
  trainRatio: number;
  valRatio: number;
  testRatio: number;
  seed: number;
}
