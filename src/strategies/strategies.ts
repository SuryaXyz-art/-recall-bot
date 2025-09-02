import { bollingerBands, exponentialMovingAverage, relativeStrengthIndex, simpleMovingAverage } from "./indicators";

export type Signal = "buy" | "sell" | "hold";

export interface OHLCV {
  open: number[];
  high: number[];
  low: number[];
  close: number[];
  volume?: number[];
}

export interface StrategyContext {
  ohlcv: OHLCV;
  params?: Record<string, number>;
}

export interface Strategy {
  id: string;
  describe(): string;
  signal(ctx: StrategyContext): { signal: Signal; reason: string };
}

export const smaCrossover: Strategy = {
  id: "sma-crossover",
  describe() { return "Buy when short SMA crosses above long SMA; sell on cross down."; },
  signal(ctx) {
    const { close } = ctx.ohlcv;
    const shortPeriod = ctx.params?.short ?? 10;
    const longPeriod = ctx.params?.long ?? 50;
    const s = simpleMovingAverage(close, shortPeriod);
    const l = simpleMovingAverage(close, longPeriod);
    const i = close.length - 1;
    if (i < 1) return { signal: "hold", reason: "insufficient data" };
    const crossedUp = s[i] > l[i] && s[i - 1] <= l[i - 1];
    const crossedDown = s[i] < l[i] && s[i - 1] >= l[i - 1];
    if (crossedUp) return { signal: "buy", reason: `SMA cross up (${shortPeriod}/${longPeriod})` };
    if (crossedDown) return { signal: "sell", reason: `SMA cross down (${shortPeriod}/${longPeriod})` };
    return { signal: "hold", reason: "no crossover" };
  },
};

export const emaRsi: Strategy = {
  id: "ema-rsi",
  describe() { return "Trend by EMA with RSI filter (avoid overbought/oversold)."; },
  signal(ctx) {
    const { close } = ctx.ohlcv;
    const trendPeriod = ctx.params?.ema ?? 21;
    const rsiPeriod = ctx.params?.rsi ?? 14;
    const ema = exponentialMovingAverage(close, trendPeriod);
    const rsi = relativeStrengthIndex(close, rsiPeriod);
    const i = close.length - 1;
    if (close[i] > ema[i] && rsi[i] < 70) return { signal: "buy", reason: `Price above EMA${trendPeriod} and RSI ${Math.round(rsi[i])}` };
    if (close[i] < ema[i] && rsi[i] > 30) return { signal: "sell", reason: `Price below EMA${trendPeriod} and RSI ${Math.round(rsi[i])}` };
    return { signal: "hold", reason: "no edge" };
  },
};

export const bollingerReversion: Strategy = {
  id: "bollinger-reversion",
  describe() { return "Fade band extremes, target reversion to middle band."; },
  signal(ctx) {
    const { close } = ctx.ohlcv;
    const { upper, lower, middle } = bollingerBands(close, ctx.params?.period ?? 20, ctx.params?.mult ?? 2);
    const i = close.length - 1;
    if (close[i] < lower[i]) return { signal: "buy", reason: "Below lower band (oversold)" };
    if (close[i] > upper[i]) return { signal: "sell", reason: "Above upper band (overbought)" };
    if (Math.abs(close[i] - middle[i]) / middle[i] < 0.002) return { signal: "hold", reason: "At mid band" };
    return { signal: "hold", reason: "Inside bands" };
  },
};

export const strategies: Strategy[] = [smaCrossover, emaRsi, bollingerReversion];

export function selectConsensusSignal(ohlcv: OHLCV): { signal: Signal; reasons: string[] } {
  const reasons: string[] = [];
  const votes = { buy: 0, sell: 0, hold: 0 } as Record<Signal, number>;
  for (const s of strategies) {
    const { signal, reason } = s.signal({ ohlcv });
    votes[signal] += 1;
    reasons.push(`${s.id}: ${signal} (${reason})`);
  }
  let signal: Signal = "hold";
  if (votes.buy > votes.sell && votes.buy >= 2) signal = "buy";
  else if (votes.sell > votes.buy && votes.sell >= 2) signal = "sell";
  return { signal, reasons };
}


