import { create } from 'zustand';
import type { TrainingTask, TrainingConfig, TaskStatus } from '@/types';
import { mockTrainingTasks, defaultTrainingConfig } from '@/data/mockTraining';

interface TrainingState {
  tasks: TrainingTask[];
  currentConfig: TrainingConfig;
  selectedTaskId: string | null;
  setConfig: (c: Partial<TrainingConfig>) => void;
  startTraining: () => void;
  selectTask: (id: string) => void;
  simulateProgress: () => void;
  getSelectedTask: () => TrainingTask | undefined;
}

let progressTimer: number | null = null;

export const useTrainingStore = create<TrainingState>((set, get) => ({
  tasks: mockTrainingTasks,
  currentConfig: { ...defaultTrainingConfig },
  selectedTaskId: mockTrainingTasks[2]?.id || null,
  setConfig: (c) =>
    set((state) => ({ currentConfig: { ...state.currentConfig, ...c } })),
  startTraining: () => {
    const { currentConfig, tasks } = get();
    const nextNum = tasks.length + 1;
    const version = `v1.${nextNum}.0`;
    const newTask: TrainingTask = {
      id: `t${Date.now()}`,
      version,
      status: 'running',
      config: { ...currentConfig },
      progress: 0,
      startTime: new Date().toISOString(),
      lossHistory: [],
      accHistory: [],
      logs: [
        '[INFO] Loaded dataset: 256 train, 48 val, 48 test',
        `[INFO] Model: ${currentConfig.modelName}`,
        `[INFO] Using ${currentConfig.optimizer.toUpperCase()} optimizer, lr=${currentConfig.learningRate}`,
        '[INFO] Training started...',
      ],
    };
    set({
      tasks: [newTask, ...tasks],
      selectedTaskId: newTask.id,
    });

    if (progressTimer) clearInterval(progressTimer);
    progressTimer = window.setInterval(() => {
      const { simulateProgress } = get();
      simulateProgress();
    }, 1500);
  },
  selectTask: (id) => set({ selectedTaskId: id }),
  simulateProgress: () =>
    set((state) => {
      const tasks: TrainingTask[] = state.tasks.map((task) => {
        if (task.status !== 'running') return task;
        const inc = 2 + Math.random() * 5;
        const progress = Math.min(100, task.progress + inc);
        const epoch = Math.floor((progress / 100) * task.config.epochs) + 1;
        const loss = Math.max(0.05, 2.5 - (progress / 100) * 2.3 + (Math.random() - 0.5) * 0.1);
        const acc = Math.min(0.99, 0.1 + (progress / 100) * 0.88 + (Math.random() - 0.5) * 0.03);
        const logs = [...task.logs];
        if (progress < 100 && epoch <= task.config.epochs) {
          if (!logs[logs.length - 1]?.includes(`Epoch ${epoch}`)) {
            logs.push(`[INFO] Epoch ${epoch}/${task.config.epochs} - loss: ${loss.toFixed(4)} - acc: ${acc.toFixed(4)}`);
          }
        }
        const isDone = progress >= 100;
        if (isDone && task.status === 'running') {
          logs.push('[INFO] Training completed successfully');
        }
        return {
          ...task,
          progress,
          status: (isDone ? 'completed' : 'running') as TaskStatus,
          endTime: isDone ? new Date().toISOString() : undefined,
          lossHistory: [...task.lossHistory, parseFloat(loss.toFixed(4))],
          accHistory: [...task.accHistory, parseFloat(acc.toFixed(4))],
          logs: logs.slice(-30),
        };
      });
      const allDone = tasks.every((t) => t.status !== 'running');
      if (allDone && progressTimer) {
        clearInterval(progressTimer);
        progressTimer = null;
      }
      return { tasks };
    }),
  getSelectedTask: () => {
    const { tasks, selectedTaskId } = get();
    return tasks.find((t) => t.id === selectedTaskId);
  },
}));
