import express, { type Express, type Request, type Response, type NextFunction } from "express";
import { registerRoutes } from "./routes";
import { connectDB } from "./db";

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}

/** Sync Express app for Vercel + local. DB connects on first request. */
export function createApp(): Express {
  const app = express();

  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: false }));

  // Ensure Mongo is ready before API handlers
  app.use(async (req, res, next) => {
    if (!req.path.startsWith("/api")) return next();
    try {
      await connectDB();
      next();
    } catch (err: any) {
      console.error("MongoDB connection failed:", err);
      res.status(500).json({
        error: "Database connection failed",
        message: err?.message || String(err),
        hint: "Check Vercel env DATABASE_URL and MongoDB Atlas Network Access (allow 0.0.0.0/0).",
      });
    }
  });

  app.get("/api/health", async (_req, res) => {
    try {
      const database = await connectDB();
      await database.command({ ping: 1 });
      res.json({
        ok: true,
        db: true,
        database: process.env.DATABASE_NAME || "bloodflow_manager",
        hasSessionSecret: Boolean(process.env.SESSION_SECRET),
      });
    } catch (err: any) {
      res.status(500).json({ ok: false, error: err?.message || String(err) });
    }
  });

  app.use((req, res, next) => {
    const start = Date.now();
    const path = req.path;
    res.on("finish", () => {
      if (path.startsWith("/api")) {
        log(`${req.method} ${path} ${res.statusCode} in ${Date.now() - start}ms`);
      }
    });
    next();
  });

  registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    console.error("API error:", err);
    res.status(status).json({ message });
  });

  return app;
}
