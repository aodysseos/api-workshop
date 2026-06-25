// ---------------------------------------------------------------------------
// index.ts — application entry point.
//
// This file is COMPLETE. It wires up Express, common middleware, and mounts
// the two route modules. Your work happens in ./routes/products.ts and
// ./routes/cart.ts (look for the TODO markers).
// ---------------------------------------------------------------------------

import express, { type Request, type Response, type NextFunction } from "express";
import cors from "cors";

import productsRouter from "./routes/products.js";
import cartRouter from "./routes/cart.js";

const app = express();
const PORT = process.env.PORT || 4000;

// --- Middleware ---
app.use(cors()); // allow the React dev server to call us
app.use(express.json()); // parse JSON request bodies into req.body

// --- Routes ---
// Everything related to a "resource" lives under a noun-based, plural URL.
// This is a core REST convention: /api/products, /api/cart, etc.
app.use("/api/products", productsRouter);
app.use("/api/cart", cartRouter);

// Simple health check so you can confirm the server is up.
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

// --- 404 fallback for unknown routes ---
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: `Not found: ${req.method} ${req.path}` });
});

// --- Centralized error handler ---
// Any error thrown in an async route (and passed to next(err)) ends up here.
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`🛍️  API workshop server running at http://localhost:${PORT}`);
});
