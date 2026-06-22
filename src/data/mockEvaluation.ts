import type { EvaluationMetrics, ErrorSample } from '@/types';

const labels = ['查询天气', '播放音乐', '设置提醒', '导航路线', '订酒店', '订餐外卖', '查询股票', '翻译服务'];

function generateConfusionMatrix(): number[][] {
  const n = labels.length;
  const matrix: number[][] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) {
      if (i === j) {
        row.push(Math.floor(8 + Math.random() * 5));
      } else {
        row.push(Math.random() < 0.2 ? Math.floor(Math.random() * 3) : 0);
      }
    }
    matrix.push(row);
  }
  return matrix;
}

function generatePerClass() {
  return labels.map((label) => {
    const precision = 0.78 + Math.random() * 0.2;
    const recall = 0.75 + Math.random() * 0.22;
    return {
      label,
      precision: parseFloat(precision.toFixed(4)),
      recall: parseFloat(recall.toFixed(4)),
      f1: parseFloat(((2 * precision * recall) / (precision + recall)).toFixed(4)),
      support: Math.floor(8 + Math.random() * 8),
    };
  });
}

function generateMetrics(version: string, quality: number): EvaluationMetrics {
  const perClass = generatePerClass();
  return {
    version,
    accuracy: parseFloat((0.82 + quality * 0.12).toFixed(4)),
    macroPrecision: parseFloat((0.8 + quality * 0.13).toFixed(4)),
    macroRecall: parseFloat((0.79 + quality * 0.13).toFixed(4)),
    macroF1: parseFloat((0.8 + quality * 0.13).toFixed(4)),
    weightedF1: parseFloat((0.81 + quality * 0.12).toFixed(4)),
    perClassMetrics: perClass,
    confusionMatrix: generateConfusionMatrix(),
    labels,
  };
}

export const mockEvaluations: Record<string, EvaluationMetrics> = {
  'v1.0.0': generateMetrics('v1.0.0', 0),
  'v1.1.0': generateMetrics('v1.1.0', 0.7),
  'v1.2.0-beta': generateMetrics('v1.2.0-beta', 0.85),
};

const errorTextSamples = [
  { text: '北京今天下不下雨', trueLabel: '查询天气', predLabel: '导航路线' },
  { text: '放点歌听听', trueLabel: '播放音乐', predLabel: '设置提醒' },
  { text: '提醒我带伞出门', trueLabel: '设置提醒', predLabel: '查询天气' },
  { text: '帮我找条近路', trueLabel: '导航路线', predLabel: '查询股票' },
  { text: '订个住的地方', trueLabel: '订酒店', predLabel: '订餐外卖' },
  { text: '来点吃的', trueLabel: '订餐外卖', predLabel: '播放音乐' },
  { text: '看看茅台怎么样', trueLabel: '查询股票', predLabel: '翻译服务' },
  { text: '翻一下这段话', trueLabel: '翻译服务', predLabel: '查询天气' },
  { text: '上海明天温度', trueLabel: '查询天气', predLabel: '订酒店' },
  { text: '来首周杰伦', trueLabel: '播放音乐', predLabel: '订餐外卖' },
];

export const mockErrorSamples: ErrorSample[] = errorTextSamples.map((s, i) => ({
  id: `e${i + 1}`,
  text: s.text,
  trueLabel: s.trueLabel,
  predLabel: s.predLabel,
  confidence: parseFloat((0.5 + Math.random() * 0.4).toFixed(4)),
}));
