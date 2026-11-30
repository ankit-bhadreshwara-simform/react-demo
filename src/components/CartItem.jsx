import { Link } from "react-router-dom";
import QuantityInput from "./QuantityInput";
import { formatPrice } from "../utils/format";

// Props: callbacks let the parent decide what happens on change and remove
function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <li className="cart-item">
      <img src={item.thumbnail} alt={item.title} />

      <div className="cart-item-info">
        <Link to={`/products/${item.id}`}>{item.title}</Link>
        <span className="muted">{formatPrice(item.price)} each</span>
        <button className="link-button" onClick={() => onRemove(item.id)}>
          Remove
        </button>
      </div>

      <div className="cart-item-side">
        <QuantityInput
          value={item.quantity}
          max={item.stock}
          onChange={(quantity) => onQuantityChange(item.id, quantity)}
        />
        <strong>{formatPrice(item.price * item.quantity)}</strong>
      </div>
    </li>
  );
}

export default CartItem;
