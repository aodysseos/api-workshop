// ---------------------------------------------------------------------------
// routes/cart.ts — the shopping "cart" resource.
//
// The cart is stored in cart.json as: { items: [ { productId, quantity } ] }.
// GET is DONE as a reference. The mutating endpoints are TODO.
//
// REST map for the cart:
//   GET    /api/cart                     -> view cart (joined w/ products) (DONE)
//   POST   /api/cart/items               -> add an item to the cart        (TODO)
//   PUT    /api/cart/items/:productId    -> change an item's quantity      (TODO)
//   DELETE /api/cart/items/:productId    -> remove an item                 (TODO)
//   DELETE /api/cart                     -> empty the cart (stretch)       (TODO)
// ---------------------------------------------------------------------------

import { Router, type Request, type Response, type NextFunction } from "express";
import { readData, writeData } from "../lib/storage.js";
import type { Cart, Product } from "../types.js";

const router = Router();
const CART_FILE = "cart.json";
const PRODUCTS_FILE = "products.json";

// ===========================================================================
// GET /api/cart  — DONE (reference implementation)
//
// Returns the cart items "joined" with full product details plus a computed
// total. This shows how to compose data from two files into a useful response.
// ===========================================================================
router.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const cart = await readData<Cart>(CART_FILE);
    const products = await readData<Product[]>(PRODUCTS_FILE);

    const items = cart.items.map((item) => {
      const product = products.find((p) => p.id === item.productId) ?? null;
      const lineTotal = product ? product.price * item.quantity : 0;
      return {
        productId: item.productId,
        quantity: item.quantity,
        product,
        lineTotal: Number(lineTotal.toFixed(2)),
      };
    });

    const total = items.reduce((sum, i) => sum + i.lineTotal, 0);

    res.json({ items, total: Number(total.toFixed(2)) });
  } catch (err) {
    next(err);
  }
});

// ===========================================================================
// POST /api/cart/items  — TODO
//
// Goal: add a product to the cart.
//
// Expected body: { productId: number, quantity?: number }  (default qty = 1)
//
// Recipe:
//  1. Pull productId and quantity from req.body. Validate productId is present;
//     if missing/invalid -> 400.
//  2. Confirm the product actually exists in products.json. If not -> 404.
//  3. Read cart.json. If the item is already in the cart, INCREASE its
//     quantity; otherwise push a new { productId, quantity } entry.
//  4. Save with writeData(CART_FILE, cart).
//  5. Respond 201 (Created) with the updated cart (or the new line item).
//
// Tip: re-use the join logic from GET if you want to return a rich response.
// ===========================================================================
router.post("/items", async (req: Request, res: Response, next: NextFunction) => {
  try {
    // TODO: implement me (see recipe above). Remove the stub below when done.
    res.status(501).json({ error: "Not implemented: POST /api/cart/items" });
  } catch (err) {
    next(err);
  }
});

// ===========================================================================
// PUT /api/cart/items/:productId  — TODO
//
// Goal: set the quantity of an item already in the cart.
//
// Expected body: { quantity: number }
//
// Recipe:
//  1. productId comes from the URL (Number(req.params.productId)).
//  2. Validate quantity is a number >= 0. If invalid -> 400.
//  3. Read the cart and find the matching item. If it's not there -> 404.
//  4. If quantity === 0, REMOVE the item (treat 0 as "take it out").
//     Otherwise update the item's quantity.
//  5. Save and return the updated cart (200).
// ===========================================================================
router.put("/items/:productId", async (req: Request, res: Response, next: NextFunction) => {
  try {
    // TODO: implement me (see recipe above). Remove the stub below when done.
    res.status(501).json({ error: "Not implemented: PUT /api/cart/items/:productId" });
  } catch (err) {
    next(err);
  }
});

// ===========================================================================
// DELETE /api/cart/items/:productId  — TODO
//
// Goal: remove a single item from the cart.
//
// Recipe:
//  1. productId from the URL (Number(req.params.productId)).
//  2. Read the cart. If the item isn't present -> 404.
//  3. Filter it out, save, and respond 204 (No Content): res.status(204).end();
// ===========================================================================
router.delete("/items/:productId", async (req: Request, res: Response, next: NextFunction) => {
  try {
    // TODO: implement me (see recipe above). Remove the stub below when done.
    res.status(501).json({ error: "Not implemented: DELETE /api/cart/items/:productId" });
  } catch (err) {
    next(err);
  }
});

// ===========================================================================
// DELETE /api/cart  — TODO (stretch goal)
//
// Goal: empty the whole cart.
//
// Recipe:
//  1. Write { items: [] } to cart.json.
//  2. Respond 204 (No Content).
// ===========================================================================
router.delete("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    // TODO: implement me (see recipe above). Remove the stub below when done.
    res.status(501).json({ error: "Not implemented: DELETE /api/cart" });
  } catch (err) {
    next(err);
  }
});

export default router;
