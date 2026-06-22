import type { CorpusItem, IntentLabel, SynonymGroup } from '@/types';

const intentLabels = [
  { name: '查询天气', color: '#22d3ee' },
  { name: '播放音乐', color: '#a78bfa' },
  { name: '设置提醒', color: '#f59e0b' },
  { name: '导航路线', color: '#34d399' },
  { name: '订酒店', color: '#f472b6' },
  { name: '订餐外卖', color: '#fb923c' },
  { name: '查询股票', color: '#60a5fa' },
  { name: '翻译服务', color: '#facc15' },
];

const sampleTexts: Record<string, string[]> = {
  '查询天气': [
    '今天北京天气怎么样',
    '明天上海会下雨吗',
    '广州现在温度多少',
    '深圳这周天气预报',
    '杭州下雪了吗',
    '成都空气质量如何',
    '武汉今天穿什么衣服合适',
    '西安有雾霾吗',
  ],
  '播放音乐': [
    '给我放一首周杰伦的歌',
    '来一首轻音乐',
    '播放我喜欢的音乐',
    '随机播放流行歌曲',
    '放点节奏感强的音乐',
    '播放睡前催眠曲',
    '来首经典老歌',
    '放一下今天的热门榜单',
  ],
  '设置提醒': [
    '提醒我明天下午3点开会',
    '半小时后叫我起床',
    '设置每周一早上9点的闹钟',
    '提醒我买牛奶',
    '晚上8点提醒我吃药',
    '设置生日提醒',
    '明天出门前提醒我带伞',
    '每周五提醒我做周报',
  ],
  '导航路线': [
    '帮我导航到最近的地铁站',
    '从这里到天安门怎么走',
    '查一下去机场的路线',
    '附近有什么好吃的',
    '开车去上海需要多久',
    '步行到公司多长时间',
    '避开拥堵的路线',
    '最近的加油站在哪',
  ],
  '订酒店': [
    '帮我订一间北京的酒店',
    '上海有没有性价比高的酒店推荐',
    '查一下今晚有空房的酒店',
    '预订一间大床房',
    '附近有五星级酒店吗',
    '带早餐的酒店有哪些',
    '可以取消预订的酒店',
    '靠近地铁站的酒店',
  ],
  '订餐外卖': [
    '帮我点一份外卖',
    '附近有什么好吃的餐厅',
    '来一份麻辣香锅',
    '订一杯奶茶',
    '推荐一家评分高的餐厅',
    '点一份汉堡套餐',
    '送一份寿司过来',
    '帮我找一下24小时营业的店',
  ],
  '查询股票': [
    '今天茅台股价多少',
    '查看上证指数走势',
    '推荐几只潜力股',
    '腾讯控股最近怎么样',
    '查一下比亚迪的财报',
    '帮我分析一下这只股票',
    '纳斯达克最新行情',
    '有没有涨停的股票',
  ],
  '翻译服务': [
    '帮我翻译一下这句话',
    '你好用英文怎么说',
    '翻译成日文',
    '这个单词是什么意思',
    '法语的谢谢怎么说',
    '帮我把这段文字翻译成英文',
    '韩语的我爱你怎么说',
    '翻译一下这句话的意思',
  ],
};

function generateCorpus(): CorpusItem[] {
  const items: CorpusItem[] = [];
  let id = 1;
  const now = new Date();

  intentLabels.forEach((label) => {
    const texts = sampleTexts[label.name];
    texts.forEach((text, idx) => {
      const rand = Math.random();
      let split: 'train' | 'val' | 'test';
      if (rand < 0.7) split = 'train';
      else if (rand < 0.85) split = 'val';
      else split = 'test';

      items.push({
        id: `c${id++}`,
        text,
        label: label.name,
        split,
        createdAt: new Date(now.getTime() - Math.random() * 7 * 24 * 3600 * 1000).toISOString(),
      });

      if (idx < 3) {
        for (let k = 0; k < 2; k++) {
          items.push({
            id: `c${id++}`,
            text: `${text}${k === 0 ? '啊' : '呢'}`,
            label: label.name,
            split: Math.random() < 0.7 ? 'train' : 'val',
            createdAt: new Date(now.getTime() - Math.random() * 7 * 24 * 3600 * 1000).toISOString(),
          });
        }
      }
    });
  });

  return items;
}

function generateLabels(corpus: CorpusItem[]): IntentLabel[] {
  const counts: Record<string, number> = {};
  corpus.forEach((item) => {
    counts[item.label] = (counts[item.label] || 0) + 1;
  });

  return intentLabels.map((label, i) => ({
    id: `l${i + 1}`,
    name: label.name,
    color: label.color,
    count: counts[label.name] || 0,
  }));
}

export const mockCorpus: CorpusItem[] = generateCorpus();
export const mockLabels: IntentLabel[] = generateLabels(mockCorpus);

export const mockSynonyms: SynonymGroup[] = [
  {
    id: 's1',
    canonical: '播放',
    synonyms: ['放', '来点', '来一首', '放一下', '播'],
  },
  {
    id: 's2',
    canonical: '查询',
    synonyms: ['查一下', '看看', '查', '查看', '查下'],
  },
  {
    id: 's3',
    canonical: '提醒',
    synonyms: ['叫我', '提醒我', '记得叫我', '通知我'],
  },
  {
    id: 's4',
    canonical: '帮助',
    synonyms: ['帮我', '麻烦', '帮忙', '替我'],
  },
  {
    id: 's5',
    canonical: '附近',
    synonyms: ['周边', '旁边', '离这近的', '这附近'],
  },
];
