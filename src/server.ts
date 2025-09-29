import express from "express";
import bodyParser from "body-parser";
import airdropRoutes from "../routes/airdrop.routes.js";
import questionRoutes from "../routes/question.routes.js"
export function createApp() {
  const app = express();
  app.use(bodyParser.json({ limit: "1mb" }));
  app.use(bodyParser.urlencoded({ extended: true }));
  // API routes
  app.use("/api", airdropRoutes);
  app.use("/api",questionRoutes)
  // health
  app.get("/health", (_, res) => res.json({ ok: true }));

  // basic error handler
  app.use((err: any, _req: express.Request, res: express.Response, _next: any) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: err?.message ?? "internal error" });
  });

  return app;
}
