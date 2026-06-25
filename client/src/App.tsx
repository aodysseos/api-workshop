import { useEffect, useState, useCallback } from "react";
import { getProducts, getCart, addToCart } from "./api.js";
import type { Product, CartResponse, SortState } from "./types.js";
import ProductList from "./components/ProductList.js";
import SortControl from "./components/SortControl.js";
import Cart from "./components/Cart.js";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartResponse>({ items: [], total: 0 });
  const [sort, setSort] = useState<SortState>({ field: "name", order: "asc" });
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Load products whenever the sort changes. The sorting is done by the API
  // via query params (the GET /api/products endpoint is already complete).
  useEffect(() => {
    getProducts({ sort: sort.field, order: sort.order })
      .then(setProducts)
      .catch((e: Error) => setError(e.message));
  }, [sort]);

  // Load the cart. (GET /api/cart is already complete.)
  const refreshCart = useCallback(() => {
    getCart()
      .then(setCart)
      .catch((e: Error) => setError(e.message));
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  // This calls POST /api/cart/items — a TODO endpoint. Until you implement it
  // on the server it will throw and show the error banner below.
  async function handleAdd(productId: number) {
    setError(null);
    setNotice(null);
    try {
      await addToCart(productId, 1);
      setNotice("Added to cart!");
      refreshCart();
    } catch (e) {
      setError(`Could not add to cart: ${(e as Error).message}`);
    }
  }

  return (
    <div className="layout">
      <header className="header">
        <h1>🛍️ API Workshop Shop</h1>
        <p className="subtitle">
          A learning project — finish the API to make the cart work.
        </p>
      </header>

      {error && <div className="banner banner-error">{error}</div>}
      {notice && <div className="banner banner-ok">{notice}</div>}

      <div className="content">
        <main>
          <div className="toolbar">
            <h2>Products</h2>
            <SortControl sort={sort} onChange={setSort} />
          </div>
          <ProductList products={products} onAdd={handleAdd} />
        </main>

        <aside>
          <Cart cart={cart} onChanged={refreshCart} onError={setError} />
        </aside>
      </div>
    </div>
  );
}
