import "dotenv/config";
import { createServer } from "http";
import { createApp, log } from "./app";
import { connectDB } from "./db";
import { serveStatic } from "./static";

(async () => {
  try {
    await connectDB();
    log("Connected to MongoDB");

    const app = createApp();
    const httpServer = createServer(app);

    if (process.env.NODE_ENV === "production") {
      serveStatic(app);
    } else {
      const { setupVite } = await import("./vite");
      await setupVite(httpServer, app);
    }

    const port = parseInt(process.env.PORT || "5000", 10);
    httpServer.listen(port, "0.0.0.0", () => {
      log(`serving on port ${port}`);
    });
  } catch (error) {
    log(`Failed to start server: ${error}`, "error");
    process.exit(1);
  }
})();
