export function simpleMovingAverage(values: number[], period: number): number[] {
  const result: number[] = [];
  let sum = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
    if (i >= period) sum -= values[i - period];
    if (i >= period - 1) result.push(sum / period);
    else result.push(NaN);
  }
  return result;
}

export function exponentialMovingAverage(values: number[], period: number): number[] {
  const k = 2 / (period + 1);
  const ema: number[] = [];
  let prev = values[0];
  ema[0] = prev;
  for (let i = 1; i < values.length; i++) {
    const current = values[i] * k + prev * (1 - k);
    ema[i] = current;
    prev = current;
  }
  return ema;
}

export function relativeStrengthIndex(values: number[], period = 14): number[] {
  const rsi: number[] = [];
  let gain = 0;
  let loss = 0;
  for (let i = 1; i <= period; i++) {
    const diff = values[i] - values[i - 1];
    if (diff >= 0) gain += diff; else loss -= diff;
  }
  gain /= period; loss /= period;
  rsi[period] = 100 - 100 / (1 + (gain / (loss || 1e-12)));
  for (let i = period + 1; i < values.length; i++) {
    const diff = values[i] - values[i - 1];
    const currentGain = Math.max(diff, 0);
    const currentLoss = Math.max(-diff, 0);
    gain = (gain * (period - 1) + currentGain) / period;
    loss = (loss * (period - 1) + currentLoss) / period;
    rsi[i] = 100 - 100 / (1 + (gain / (loss || 1e-12)));
  }
  for (let i = 0; i < values.length; i++) if (rsi[i] === undefined) rsi[i] = NaN;
  return rsi;
}

export function bollingerBands(values: number[], period = 20, mult = 2): { middle: number[]; upper: number[]; lower: number[] } {
  const middle = simpleMovingAverage(values, period);
  const upper: number[] = [];
  const lower: number[] = [];
  for (let i = 0; i < values.length; i++) {
    let variance = 0;
    if (i >= period - 1) {
      const start = i - period + 1;
      const mean = middle[i];
      for (let j = start; j <= i; j++) variance += Math.pow(values[j] - mean, 2);
      const std = Math.sqrt(variance / period);
      upper[i] = mean + mult * std;
      lower[i] = mean - mult * std;
    } else {
      upper[i] = NaN; lower[i] = NaN;
    }
  }
  return { middle, upper, lower };
}

export function averageTrueRange(high: number[], low: number[], close: number[], period = 14): number[] {
  const tr: number[] = [];
  for (let i = 0; i < close.length; i++) {
    if (i === 0) tr[i] = high[i] - low[i];
    else tr[i] = Math.max(
      high[i] - low[i],
      Math.abs(high[i] - close[i - 1]),
      Math.abs(low[i] - close[i - 1])
    );
  }
  const atr: number[] = [];
  let sum = 0;
  for (let i = 0; i < tr.length; i++) {
    sum += tr[i];
    if (i >= period) sum -= tr[i - period];
    if (i >= period - 1) atr[i] = sum / period; else atr[i] = NaN;
  }
  return atr;
}


