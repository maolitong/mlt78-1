export function calcAccuracy(matrix: number[][]): number {
  let correct = 0;
  let total = 0;
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      total += matrix[i][j];
      if (i === j) correct += matrix[i][j];
    }
  }
  return total > 0 ? correct / total : 0;
}

export function argSortLabel(matrix: number[][], i: number): { precision: number; recall: number } {
  let tp = matrix[i][i];
  let fp = 0;
  let fn = 0;
  for (let k = 0; k < matrix.length; k++) {
    if (k !== i) fp += matrix[k][i];
    if (k !== i) fn += matrix[i][k];
  }
  const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
  const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
  return { precision, recall };
}

export function f1Score(p: number, r: number): number {
  return p + r > 0 ? (2 * p * r) / (p + r) : 0;
}
