declare module "serverless-http" {
  import type { Application } from "express";
  import type { IncomingMessage, ServerResponse } from "http";

  type Handler = (req: IncomingMessage, res: ServerResponse) => Promise<unknown>;

  export default function serverless(
    app: Application,
    options?: Record<string, unknown>,
  ): Handler;
}
