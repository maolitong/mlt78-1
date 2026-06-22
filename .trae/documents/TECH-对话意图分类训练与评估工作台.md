## 1. 架构设计

```mermaid
graph TD
    subgraph "前端 (React 18)"
        A["路由层 (React Router)"] --> B["页面层 (Pages)"]
        B --> C["组件层 (Components)"]
        C --> D["状态层 (Zustand)"]
        D --> E["数据层 (Mock Data + Utils)"]
    end
    subgraph "数据"
        F["Mock 语料数据"]
        G["Mock 训练结果"]
        H["Mock 评估指标"]
    end
    E --> F
    E --> G
    E --> H
```

## 2. 技术选型
- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：Tailwind CSS 3
- **状态管理**：Zustand
- **路由**：React Router DOM 6
- **图表库**：Recharts（折线图、饼图、热力图）
- **图标库**：Lucide React
- **后端**：纯前端 Mock，模拟所有 API 行为

## 3. 路由定义

| 路由 | 页面 | 功能 |
|------|------|------|
| `/corpus` | CorpusPage | 语料管理（导入、列表、拆分） |
| `/preprocess` | PreprocessPage | 数据预处理（分词、同义词） |
| `/training` | TrainingPage | 训练任务（超参、监控） |
| `/evaluation` | EvaluationPage | 模型评估（指标、混淆矩阵、错误样本） |
| `/playground` | PlaygroundPage | 在线试跑 API |
| `/versions` | VersionsPage | 版本管理与对比 |
| `/export` | ExportPage | 模型导出 ONNX |

## 4. 数据模型

### 4.1 类型定义

```typescript
// 语料样本
interface CorpusItem {
  id: string;
  text: string;
  label: string;
  split: 'train' | 'val' | 'test';
  createdAt: string;
}

// 意图标签
interface IntentLabel {
  id: string;
  name: string;
  color: string;
  count: number;
}

// 同义词组
interface SynonymGroup {
  id: string;
  canonical: string;
  synonyms: string[];
}

// 训练超参
interface TrainingConfig {
  modelName: string;
  learningRate: number;
  batchSize: number;
  epochs: number;
  maxSeqLength: number;
  optimizer: 'adam' | 'sgd' | 'adamw';
  dropout: number;
  randomSeed: number;
}

// 训练任务
interface TrainingTask {
  id: string;
  version: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  config: TrainingConfig;
  progress: number;
  startTime?: string;
  endTime?: string;
  lossHistory: number[];
  accHistory: number[];
}

// 评估指标
interface EvaluationMetrics {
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

// 单类指标
interface PerClassMetric {
  label: string;
  precision: number;
  recall: number;
  f1: number;
  support: number;
}

// 错误样本
interface ErrorSample {
  id: string;
  text: string;
  trueLabel: string;
  predLabel: string;
  confidence: number;
}

// 推理结果
interface InferenceResult {
  text: string;
  predictions: Prediction[];
  latency: number;
}

interface Prediction {
  label: string;
  confidence: number;
}
```

### 4.2 Zustand Store 划分

```
src/store/
  corpusStore.ts      - 语料数据、标签、拆分状态
  preprocessStore.ts  - 分词配置、同义词映射
  trainingStore.ts    - 训练任务、超参、进度
  evaluationStore.ts  - 评估指标、错误样本
  inferenceStore.ts   - 在线推理结果
  versionStore.ts     - 模型版本管理
```

## 5. 项目结构

```
src/
  components/
    layout/
      Sidebar.tsx         - 侧边栏导航
      Navbar.tsx          - 顶部栏
      Layout.tsx          - 整体布局容器
    corpus/
      CorpusImport.tsx    - 语料导入
      CorpusTable.tsx     - 语料列表
      SplitConfig.tsx     - 数据集拆分
    preprocess/
      TokenizerConfig.tsx - 分词配置
      SynonymEditor.tsx   - 同义词编辑器
    training/
      HyperParamForm.tsx  - 超参表单
      TrainingMonitor.tsx - 训练监控
    evaluation/
      MetricCards.tsx     - 指标卡片
      ConfusionMatrix.tsx - 混淆矩阵
      ErrorSamples.tsx    - 错误样本
    playground/
      InferencePanel.tsx  - 推理面板
    versions/
      VersionList.tsx     - 版本列表
      VersionCompare.tsx  - 版本对比
    export/
      ExportPanel.tsx     - 导出面板
    common/
      DataCard.tsx        - 通用数据卡片
      StatusBadge.tsx     - 状态徽章
      ProgressRing.tsx    - 环形进度
  pages/
    CorpusPage.tsx
    PreprocessPage.tsx
    TrainingPage.tsx
    EvaluationPage.tsx
    PlaygroundPage.tsx
    VersionsPage.tsx
    ExportPage.tsx
  store/
    corpusStore.ts
    preprocessStore.ts
    trainingStore.ts
    evaluationStore.ts
    inferenceStore.ts
    versionStore.ts
  data/
    mockCorpus.ts
    mockTraining.ts
    mockEvaluation.ts
    mockVersions.ts
  utils/
    textProcessing.ts
    metrics.ts
    colors.ts
  types/
    index.ts
  App.tsx
  main.tsx
  index.css
```
