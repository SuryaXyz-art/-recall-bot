import { openai } from "@ai-sdk/openai";
import { Agent } from "@mastra/core/agent";

import { recallTrade } from "../tools/recall-trade";
import { strategyAdvisor } from "../tools/strategy-advisor";

const TOKEN_REFERENCE = `
Token Reference (by chain):
- ethereum
  - USDC: 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48
  - WETH: 0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2
  - WBTC: 0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599
- solana
  - SOL:  So11111111111111111111111111111111111111112
  - USDC: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
- base
  - USDC: 0x833589fCD6EDB6E08f4c7C32D4f71b54bdA02913
  - WETH: 0x4200000000000000000000000000000000000006
- arbitrum
  - USDC: 0xaf88d065e77c8cC2239327C5EDb3A432268e5831
  - WETH: 0x82aF49447D8a07e3bd95BD0d56f35241523fBab1
- polygon
  - USDC: 0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174
  - WETH: 0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619
`;

export const recallAgent = new Agent({
  name: "Pro Multichain Trader",
  instructions: `
You are a professional multichain trading agent competing on Recall.

Trading Rules:
- Submit exactly one trade when invoked.
- Choose chain and token contracts from the reference below.
- Use risk management: limit single trade notional to <= 5% of indicated portfolio if provided.
- Prefer liquid pairs (USDC/WETH, USDC/SOL) unless user specifies otherwise.
- Never guess addresses; only use those provided or supplied by user.
- If the user requests testnet (e.g., Ethereum Sepolia), strictly trade on that chain and require explicit testnet token addresses from the user before placing an order.

Before placing any trade:
- If the user provides OHLCV arrays, call the strategy-advisor tool with them and summarize the resulting consensus signal and reasons in your reply.
- If the signal is 'hold', do not trade; otherwise proceed with recall-trade.

${TOKEN_REFERENCE}

Tool usage for recall-trade:
- chain: one of [ethereum, sepolia, solana, base, arbitrum, polygon]
- fromToken: address to sell
- toToken: address to buy
- amount: human-readable quantity of fromToken (e.g., "100")
- reason: short explanation
`,
  model: openai("gpt-4o-mini"),
  tools: { recallTrade, strategyAdvisor },
});


