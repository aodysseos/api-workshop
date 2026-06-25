// ---------------------------------------------------------------------------
// api.ts — all calls to the backend live here.
//
// This file is COMPLETE and correct. Some functions call endpoints that you
// haven't implemented yet on the server (the cart mutations). Until you build
// those routes, the matching UI actions will fail — that's expected and is the
// whole point of the workshop. Each function notes the endpoint it depends on.
// ---------------------------------------------------------------------------

import type { Product, CartResponse, SortState } from "./types.js";

const BASE = "/api";

async function handle<T>(res: Response): Promise<T | null> {
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body.error) message = body.error;
    } catch {
      // no JSON body, keep the default message
    }
    throw new Error(message);
  }
  // 204 No Content has no body to parse.
  if (res.status === 204) return null;
  return (await res.json()) as T;
}

// GET /api/products?sort=&order=&category=   (server endpoint: DONE)
export async function getProducts(
  opts: { sort?: SortState["field"]; order?: SortState["order"]; category?: string } = {}
): Promise<Product[]> {
  const params = new URLSearchParams();
  if (opts.sort) params.set("sort", opts.sort);
  if (opts.order) params.set("order", opts.order);
  if (opts.category) params.set("category", opts.category);
  const qs = params.toString();
  const res = await fetch(`${BASE}/products${qs ? `?${qs}` : ""}`);
  return (await handle<Product[]>(res)) as Product[];
}

// GET /api/cart   (server endpoint: DONE)
export async function getCart(): Promise<CartResponse> {
  const res = await fetch(`${BASE}/cart`);
  return (await handle<CartResponse>(res)) as CartResponse;
}

// POST /api/cart/items   (server endpoint: TODO — implement this on the server!)
export async function addToCart(productId: number, quantity = 1): Promise<unknown> {
  const res = await fetch(`${BASE}/cart/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });
  return handle(res);
}

// PUT /api/cart/items/:productId   (server endpoint: TODO)
export async function updateCartItem(productId: number, quantity: number): Promise<unknown> {
  const res = await fetch(`${BASE}/cart/items/${productId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity }),
  });
  return handle(res);
}

// DELETE /api/cart/items/:productId   (server endpoint: TODO)
export async function removeCartItem(productId: number): Promise<unknown> {
  const res = await fetch(`${BASE}/cart/items/${productId}`, {
    method: "DELETE",
  });
  return handle(res);
}
