import { removeCartItem, updateCartItem } from "../api.js";
import type { CartResponse } from "../types.js";

interface Props {
  cart: CartResponse;
  onChanged: () => void;
  onError: (message: string) => void;
}

// The cart panel. The buttons here call TODO endpoints
// (PUT/DELETE /api/cart/items/:productId). They will fail until you implement
// those routes on the server.
export default function Cart({ cart, onChanged, onError }: Props) {
  async function changeQty(productId: number, quantity: number) {
    try {
      await updateCartItem(productId, quantity);
      onChanged();
    } catch (e) {
      onError(`Could not update item: ${(e as Error).message}`);
    }
  }

  async function remove(productId: number) {
    try {
      await removeCartItem(productId);
      onChanged();
    } catch (e) {
      onError(`Could not remove item: ${(e as Error).message}`);
    }
  }

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.items.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <ul className="cart-list">
          {cart.items.map((item) => (
            <li key={item.productId} className="cart-item">
              <span className="cart-name">
                {item.product ? item.product.name : `#${item.productId}`}
              </span>
              <div className="cart-controls">
                <button
                  className="qty-btn"
                  onClick={() => changeQty(item.productId, item.quantity - 1)}
                >
                  −
                </button>
                <span className="qty">{item.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => changeQty(item.productId, item.quantity + 1)}
                >
                  +
                </button>
                <span className="cart-line-total">
                  ${item.lineTotal.toFixed(2)}
                </span>
                <button className="remove" onClick={() => remove(item.productId)}>
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="cart-total">
        <strong>Total:</strong> ${cart.total.toFixed(2)}
      </div>
    </div>
  );
}
