import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";

// Context API: create the cart context
const CartContext = createContext(null);

// useReducer: every cart update lives here and always returns a new array
function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const existing = state.find((item) => item.id === action.product.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: Math.min(item.quantity + action.quantity, item.stock) }
            : item
        );
      }
      const { id, title, price, thumbnail, stock } = action.product;
      return [...state, { id, title, price, thumbnail, stock, quantity: action.quantity }];
    }
    case "update":
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: action.quantity } : item
      );
    case "remove":
      return state.filter((item) => item.id !== action.id);
    case "clear":
      return [];
    default:
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  // useReducer: loadCart builds the initial cart from localStorage
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);

  // useEffect: save the cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  // useCallback: stable functions, so memo components using them don't re-render
  const addToCart = useCallback((product, quantity = 1) => {
    dispatch({ type: "add", product, quantity });
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    if (quantity < 1) {
      dispatch({ type: "remove", id });
    } else {
      dispatch({ type: "update", id, quantity });
    }
  }, []);

  const removeFromCart = useCallback((id) => dispatch({ type: "remove", id }), []);
  const clearCart = useCallback(() => dispatch({ type: "clear" }), []);

  // useMemo: a new context value is only created when the cart changes
  const value = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return { items, count, subtotal, addToCart, updateQuantity, removeFromCart, clearCart };
  }, [items, addToCart, updateQuantity, removeFromCart, clearCart]);

  // Provider: shares the value with every component inside it
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Custom hook: shortcut for useContext(CartContext) with a helpful error
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
