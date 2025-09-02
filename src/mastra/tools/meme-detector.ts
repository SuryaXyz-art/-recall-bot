import { createTool } from "@mastra/core/tools";
import { z } from "zod";

export const memeDetector = createTool({
  id: "meme-detector",
  description: "Analyze token metrics to detect trending meme tokens and trading opportunities",
  inputSchema: z.object({
    tokenAddress: z.string().describe("Token contract address to analyze"),
    chain: z.enum(["ethereum", "sepolia", "solana", "base", "arbitrum", "polygon"]).describe("Blockchain network"),
    marketCap: z.number().optional().describe("Market cap in USD"),
    volume24h: z.number().optional().describe("24h trading volume in USD"),
    liquidity: z.number().optional().describe("Liquidity in USD"),
    holders: z.number().optional().describe("Number of token holders"),
    launchDate: z.string().optional().describe("Token launch date"),
  }),
  outputSchema: z.object({
    isTrending: z.boolean(),
    riskLevel: z.enum(["low", "medium", "high"]),
    recommendation: z.string(),
    metrics: z.object({
      marketCap: z.number().optional(),
      volume24h: z.number().optional(),
      liquidity: z.number().optional(),
      holders: z.number().optional(),
    }),
  }),
  execute: async ({ context }) => {
    const { tokenAddress, chain, marketCap = 0, volume24h = 0, liquidity = 0, holders = 0 } = context as any;

    // Simple meme token detection logic
    let isTrending = false;
    let riskLevel: "low" | "medium" | "high" = "high";
    let recommendation = "";

    // Check if token meets basic criteria
    if (marketCap > 1000000 && liquidity > 500000 && volume24h > 100000) {
      isTrending = true;
      
      if (marketCap > 10000000 && liquidity > 2000000 && holders > 1000) {
        riskLevel = "low";
        recommendation = "Strong fundamentals, good for trading";
      } else if (marketCap > 5000000 && liquidity > 1000000) {
        riskLevel = "medium";
        recommendation = "Moderate risk, monitor closely";
      } else {
        riskLevel = "high";
        recommendation = "High risk, trade with caution";
      }
    } else {
      recommendation = "Token doesn't meet trending criteria";
    }

    return {
      isTrending,
      riskLevel,
      recommendation,
      metrics: {
        marketCap,
        volume24h,
        liquidity,
        holders,
      },
    };
  },
});
