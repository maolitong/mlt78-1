export function tokenizeZh(text: string): string[] {
  const tokens: string[] = [];
  const punctuation = /[\s，。！？、；：""''（）\[\]【】]/g;
  const parts = text.split(punctuation).filter(Boolean);
  parts.forEach(part => {
    let i = 0;
    while (i < part.length) {
      const two = part.slice(i, i + 2);
      const three = part.slice(i, i + 3);
      if (three.length === 3 && /^[\u4e00-\u9fa5]{3}$/.test(three)) {
        tokens.push(three);
        i += 3;
      } else if (two.length === 2 && /^[\u4e00-\u9fa5]{2}$/.test(two)) {
        tokens.push(two);
        i += 2;
      } else {
        tokens.push(part[i]);
        i += 1;
      }
    }
  });
  return tokens;
}

export function applySynonyms(text: string, synonymMap: Record<string, string>): string {
  let result = text;
  Object.entries(synonymMap).forEach(([syn, canonical]) => {
    result = result.split(syn).join(canonical);
  });
  return result;
}

export function formatPercent(value: number, digits = 2): string {
  return `${(value * 100).toFixed(digits)}%`;
}

export function formatDate(isoString: string): string {
  const d = new Date(isoString);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function shortId(id: string): string {
  return id.slice(0, 8);
}
