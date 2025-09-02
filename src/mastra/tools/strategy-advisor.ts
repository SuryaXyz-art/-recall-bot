import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { selectConsensusSignal } from "../../strategies/strategies";

export const strategyAdvisor = createTool({
  id: "strategy-advisor",
  description: "Compute multi-strategy consensus signal from OHLCV arrays",
  inputSchema: z.object({
    open: z.array(z.number()),
    high: z.array(z.number()),
    low: z.array(z.number()),
    close: z.array(z.number()),
    volume: z.array(z.number()).optional(),
  }),
  outputSchema: z.object({
    signal: z.enum(["buy", "sell", "hold"]),
    reasons: z.array(z.string()),
  }),
  execute: async ({ context }) => {
    const { open, high, low, close, volume } = context as {
      open: number[]; high: number[]; low: number[]; close: number[]; volume?: number[];
    };
    const { signal, reasons } = selectConsensusSignal({ open, high, low, close, volume });
    return { signal, reasons };
  },
});


