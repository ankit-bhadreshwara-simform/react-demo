import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";
import { formatPrice } from "../utils/format";

function CartDrawer({ onClose }) {
  // Context API: the drawer reads and updates the cart directly
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  // useEffect: Escape key listener and page scroll lock, both undone in the cleanup
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Portal: rendered straight into document.body, above the rest of the page
  return createPortal(
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your cart</h2>
          <button className="close-button" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </div>

        {/* Conditional rendering: empty message or the list of items */}
        {items.length === 0 ? (
          <p className="drawer-empty muted">Your cart is empty.</p>
        ) : (
          <ul className="cart-list drawer-list">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onQuantityChange={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </ul>
        )}

        <div className="drawer-footer">
          <div className="summary-row total">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          {items.length > 0 && (
            <Link to="/checkout" className="button block" onClick={onClose}>
              Checkout
            </Link>
          )}
          <Link to="/cart" className="button secondary block" onClick={onClose}>
            View cart
          </Link>
        </div>
      </aside>
    </div>,
    document.body
  );
}

export default CartDrawer;
