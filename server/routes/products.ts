// ---------------------------------------------------------------------------
// routes/products.ts — the "products" resource.
//
// Some endpoints are DONE (use them as a reference). Others are marked TODO
// and return "501 Not Implemented" until YOU build them. Each TODO has a
// recipe explaining what to do, which status codes to use, and which edge
// cases to handle.
//
// REST refresher for a collection of "products":
//   GET    /api/products        -> list products            (DONE)
//   GET    /api/products/:id    -> get one product          (TODO)
//   POST   /api/products        -> create a product         (TODO)
//   PUT    /api/products/:id    -> replace/update a product  (TODO)
//   DELETE /api/products/:id    -> delete a product          (TODO)
// ---------------------------------------------------------------------------

import { Router, type Request, type Response, type NextFunction } from "express";
import { readData, writeData } from "../lib/storage.js";
import type { Product } from "../types.js";

const router = Router();
const FILE = "products.json";

// ===========================================================================
// GET /api/products  — DONE (reference implementation)
//
// Supports optional query parameters:
//   ?category=audio          filter by category
//   ?sort=price|name         field to sort by
//   ?order=asc|desc          sort direction (default asc)
//
// Notes:
//  - A GET must be "safe": it never changes data.
//  - Filtering/sorting belong in the query string, NOT the URL path.
// ===========================================================================
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    let products = await readData<Product[]>(FILE);

    const category = req.query.category as string | undefined;
    const sort = req.query.sort as string | undefined;
    const order = req.query.order as string | undefined;

    if (category) {
      products = products.filter((p) => p.category === category);
    }

    if (sort === "price" || sort === "name") {
      const dir = order === "desc" ? -1 : 1;
      products = [...products].sort((a, b) => {
        if (a[sort] < b[sort]) return -1 * dir;
        if (a[sort] > b[sort]) return 1 * dir;
        return 0;
      });
    }

    res.json(products);
  } catch (err) {
    next(err);
  }
});

// ===========================================================================
// GET /api/products/:id  — TODO
//
// Goal: return a single product by its id.
//
// Recipe:
//  1. Read all products with `await readData<Product[]>(FILE)`.
//  2. The id from the URL is a string (`req.params.id`). Product ids are
//     numbers, so convert with Number(...) before comparing.
//  3. Find the matching product.
//  4. If found  -> res.json(product)            (200 is the default)
//     If missing -> res.status(404).json({ error: "Product not found" })
//
// Why 404? The request was valid, but the resource does not exist.
// ===========================================================================
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    // TODO: implement me (see recipe above). Remove the stub below when done.
    res.status(501).json({ error: "Not implemented: GET /api/products/:id" });
  } catch (err) {
    next(err);
  }
});

// ===========================================================================
// POST /api/products  — TODO
//
// Goal: create a new product from the JSON body and save it.
//
// Recipe:
//  1. Read the incoming data from `req.body` (express.json() already parsed it).
//     Expect: { name, description, price, category, image, stock }
//  2. VALIDATE: at minimum `name` (non-empty string) and `price` (a number)
//     are required. If invalid -> res.status(400).json({ error: "..." }).
//     400 = "you sent me something I can't accept".
//  3. Read existing products, compute a new id (e.g. max existing id + 1).
//  4. Build the new product object, push it, and `await writeData(FILE, ...)`.
//  5. Respond with 201 (Created), set the Location header to the new resource,
//     and return the created product:
//        res.status(201)
//           .location(`/api/products/${newProduct.id}`)
//           .json(newProduct);
//
// Why 201 + Location? It tells the client a new resource was created and where
// to find it — a REST best practice.
// ===========================================================================
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    // TODO: implement me (see recipe above). Remove the stub below when done.
    res.status(501).json({ error: "Not implemented: POST /api/products" });
  } catch (err) {
    next(err);
  }
});

// ===========================================================================
// PUT /api/products/:id  — TODO
//
// Goal: update an existing product.
//
// Recipe:
//  1. Read all products and find the one matching Number(req.params.id).
//  2. If it doesn't exist -> 404.
//  3. Merge the fields from req.body onto the existing product (keep the same
//     id!). A simple approach: { ...existing, ...req.body, id: existing.id }.
//  4. Save with writeData(FILE, ...) and return the updated product (200).
//
// PUT should be "idempotent": sending the same request twice leaves the
// resource in the same state.
// ===========================================================================
router.put("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    // TODO: implement me (see recipe above). Remove the stub below when done.
    res.status(501).json({ error: "Not implemented: PUT /api/products/:id" });
  } catch (err) {
    next(err);
  }
});

// ===========================================================================
// DELETE /api/products/:id  — TODO
//
// Goal: remove a product.
//
// Recipe:
//  1. Read all products. Check whether one with Number(req.params.id) exists.
//  2. If not -> 404.
//  3. Filter it out, save the smaller array with writeData(FILE, ...).
//  4. Respond with 204 (No Content) and no body: res.status(204).end();
//
// Why 204? The delete succeeded and there's nothing meaningful to return.
// ===========================================================================
router.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    // TODO: implement me (see recipe above). Remove the stub below when done.
    res.status(501).json({ error: "Not implemented: DELETE /api/products/:id" });
  } catch (err) {
    next(err);
  }
});

export default router;
