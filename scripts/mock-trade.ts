process.env.MOCK_RECALL = "1";
import { recallTrade } from "../src/mastra/tools/recall-trade";

async function main() {
  const ctx = {
    chain: "sepolia",
    fromToken: "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    toToken: "0x0000000000000000000000000000000000000000",
    amount: "10",
    reason: "mock test trade",
  } as any;
  const result = await recallTrade.execute({ context: ctx } as any);
  console.log(JSON.stringify(result, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
