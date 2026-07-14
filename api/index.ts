import type { VercelRequest, VercelResponse } from "@vercel/node";
import serverless from "serverless-http";
import { createApp } from "../server/app";

const app = createApp();
const serverlessHandler = serverless(app);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return await (serverlessHandler as any)(req, res);
  } catch (err: any) {
    console.error("Serverless handler failed:", err);
    if (!res.headersSent) {
      res.status(500).json({
        error: "API crashed",
        message: err?.message || String(err),
      });
    }
  }
}
