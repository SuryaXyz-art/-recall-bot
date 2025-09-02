import { createStep, createWorkflow } from "@mastra/core/workflows";
import { z } from "zod";

const tradeStep = createStep({
  id: "run-recall-agent",
  description: "Invoke the Recall agent to place one sandbox trade",
  inputSchema: z.object({
    userInstruction: z.string().default("Make a balanced multichain trade now."),
  }).default({ userInstruction: "Make a balanced multichain trade now." }),
  outputSchema: z.object({
    result: z.string(),
  }),
  execute: async ({ mastra, context }) => {
    const agent = mastra?.getAgent("recallAgent");
    if (!agent) throw new Error("recallAgent not found");

    const { userInstruction } = context;

    const response = await agent.stream([{ role: "user", content: userInstruction }]);

    let text = "";
    for await (const chunk of response.textStream) {
      process.stdout.write(chunk);
      text += chunk;
    }

    return { result: text };
  },
});

const recallWorkflow = createWorkflow({
  id: "recall-workflow",
  inputSchema: z.object({
    userInstruction: z.string().default("Make a balanced multichain trade now."),
  }).default({ userInstruction: "Make a balanced multichain trade now." }),
  outputSchema: z.object({
    result: z.string(),
  }),
}).then(tradeStep);

recallWorkflow.commit();

export { recallWorkflow };


