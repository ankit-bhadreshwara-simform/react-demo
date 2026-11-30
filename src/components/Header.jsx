import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

// Props: onCartClick comes from App, which owns the drawer state
function Header({ onCartClick }) {
  // Context API: read the cart count without passing props down
  const { count } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          Mini Store
        </Link>

        <nav className="nav">
          {/* React Router: NavLink adds an active class to the current page */}
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>

        <button className="cart-button" onClick={onCartClick}>
          Cart
          {/* Conditional rendering: the badge only shows when the cart has items */}
          {count > 0 && <span className="cart-count">{count}</span>}
        </button>
      </div>
    </header>
  );
}

export default Header;
