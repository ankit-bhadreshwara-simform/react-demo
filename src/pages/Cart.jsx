import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";
import { formatPrice } from "../utils/format";
import { FREE_SHIPPING_MIN, shippingCost } from "../utils/shipping";

function Cart() {
  // Context API: everything about the cart comes from useCart()
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  useDocumentTitle("Your cart");

  // Conditional rendering: empty cart
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h1>Your cart is empty</h1>
        <p className="muted">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="button">
          Browse products
        </Link>
      </div>
    );
  }

  const shipping = shippingCost(subtotal);
  const amountForFreeShipping = FREE_SHIPPING_MIN - subtotal;

  return (
    <>
      <h1 className="page-title">Your cart</h1>

      <div className="two-column">
        <div>
          {amountForFreeShipping > 0 && (
            <p className="notice">
              Add {formatPrice(amountForFreeShipping)} more to get free shipping.
            </p>
          )}

          <ul className="cart-list">
            {/* Lists and keys */}
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onQuantityChange={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </ul>

          <button className="link-button" onClick={clearCart}>
            Clear cart
          </button>
        </div>

        {/* children: the checkout links are passed inside OrderSummary */}
        <OrderSummary subtotal={subtotal} shipping={shipping}>
          <Link to="/checkout" className="button block">
            Proceed to checkout
          </Link>
          <Link to="/products" className="continue-link">
            Continue shopping
          </Link>
        </OrderSummary>
      </div>
    </>
  );
}

export default Cart;
