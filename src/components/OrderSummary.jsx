import { formatPrice } from "../utils/format";

// children: each page adds its own buttons or item list under the totals
function OrderSummary({ subtotal, shipping, children }) {
  return (
    <aside className="summary">
      <h2>Order summary</h2>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="summary-row">
        <span>Shipping</span>
        <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
      </div>
      <div className="summary-row total">
        <span>Total</span>
        <span>{formatPrice(subtotal + shipping)}</span>
      </div>

      {children}
    </aside>
  );
}

export default OrderSummary;
