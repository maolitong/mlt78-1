const intentColors: Record<string, string> = {
  '查询天气': '#22d3ee',
  '播放音乐': '#a78bfa',
  '设置提醒': '#f59e0b',
  '导航路线': '#34d399',
  '订酒店': '#f472b6',
  '订餐外卖': '#fb923c',
  '查询股票': '#60a5fa',
  '翻译服务': '#facc15',
};

export function getIntentColor(intent: string): string {
  return intentColors[intent] || '#64748b';
}

export function heatmapColor(value: number, max: number): string {
  const ratio = max > 0 ? value / max : 0;
  if (ratio === 0) return 'rgba(34, 211, 238, 0.05)';
  if (ratio < 0.3) return 'rgba(34, 211, 238, 0.2)';
  if (ratio < 0.6) return 'rgba(34, 211, 238, 0.45)';
  if (ratio < 0.85) return 'rgba(34, 211, 238, 0.7)';
  return 'rgba(34, 211, 238, 0.9)';
}
