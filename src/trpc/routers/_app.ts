import { inngest } from "@/inngest/client";
import { createTRPCRouter, protectedProcedure } from "../init";
import prisma from "@/lib/db";
import { google } from "@ai-sdk/google";
import { generateText } from "ai";

// gemini-3.5-flash
// gemini-3.5-flash-lite  5.69 sec, 11.88 sec
// gemini-3.6-flash       
// gemini-3.7-flash       1.8 min
// gemini-3.8-flash       1.7 min

export const appRouter = createTRPCRouter({
  testAi: protectedProcedure.mutation(async () => {
    await inngest.send({
      name: "execute/ai",
    })

    return { success: true, message: "Job queued"}
  }),
  getWorkflows: protectedProcedure.query(({ ctx }) => {
    return prisma.workflow.findMany();
  }),
  createWorkflow: protectedProcedure.mutation(async () => {
    await inngest.send({
      name: "test/hello.world",
      data: {
        email: "me@mail.com",
      },
    });

    return { success: true, message: "Job queued"}
  }),
});

// export type definition of API
export type AppRouter = typeof appRouter;
