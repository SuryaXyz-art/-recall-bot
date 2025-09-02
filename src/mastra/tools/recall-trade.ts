import { createTool } from "@mastra/core/tools";
import axios from "axios";
import axiosRetry from "axios-retry";
import { z } from "zod";

axiosRetry(axios, { retries: 2, retryDelay: axiosRetry.exponentialDelay });

export const recallTrade = createTool({
  id: "recall-trade",
  description: "Execute a spot trade on the Recall Network across multiple chains",
  inputSchema: z.object({
    chain: z
      .enum(["ethereum", "sepolia", "solana", "base", "arbitrum", "polygon"]) // extendable, includes Ethereum Sepolia testnet
      .describe("Target chain for the trade"),
    fromToken: z.string().describe("Token contract/mint address on the selected chain"),
    toToken: z.string().describe("Token contract/mint address on the selected chain"),
    amount: z
      .string()
      .describe("Human-readable amount in FROM token, e.g. '100' for 100 units"),
    reason: z.string().optional(),
  }),
  outputSchema: z.any(),
  execute: async ({ context }) => {
    const { chain, fromToken, toToken, amount, reason } = context as {
      chain: string;
      fromToken: string;
      toToken: string;
      amount: string;
      reason?: string;
    };

    const { RECALL_API_URL, RECALL_API_KEY, MOCK_RECALL } = process.env as Record<string, string | undefined>;

    if (MOCK_RECALL === "1") {
      return {
        mock: true,
        message: "Mock trade executed (no network call)",
        request: { chain, fromToken, toToken, amount, reason },
        timestamp: new Date().toISOString(),
      };
    }

    if (!RECALL_API_URL || !RECALL_API_KEY) {
      throw new Error("Missing RECALL_API_URL or RECALL_API_KEY in environment");
    }

    const { data } = await axios.post(
      `${RECALL_API_URL}/api/trade/execute`,
      { chain, fromToken, toToken, amount, reason },
      {
        headers: { Authorization: `Bearer ${RECALL_API_KEY}` },
        timeout: 30_000,
      }
    );

    return data;
  },
});


