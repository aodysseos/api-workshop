// ---------------------------------------------------------------------------
// storage.ts — tiny file-based "database" helpers.
//
// This module is COMPLETE. You do not need to change it.
// It just reads and writes JSON files in the ./data folder so you can focus
// on the REST/HTTP logic in the route files instead of file I/O.
//
// Usage:
//   import { readData, writeData } from "../lib/storage.js";
//   import type { Product } from "../types.js";
//   const products = await readData<Product[]>("products.json");
//   await writeData("products.json", products);
//
// Note: imports use the ".js" extension even though the files are ".ts" —
// that's the standard for ESM + TypeScript ("moduleResolution: Bundler"/NodeNext).
// ---------------------------------------------------------------------------

import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, "..", "data");

/** Read and parse a JSON file from the data directory. */
export async function readData<T>(fileName: string): Promise<T> {
  const raw = await readFile(join(DATA_DIR, fileName), "utf-8");
  return JSON.parse(raw) as T;
}

/** Serialize and write a value to a JSON file in the data directory. */
export async function writeData<T>(fileName: string, value: T): Promise<void> {
  const raw = JSON.stringify(value, null, 2);
  await writeFile(join(DATA_DIR, fileName), raw, "utf-8");
}
