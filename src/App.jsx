import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import ErrorBoundary from "./components/ErrorBoundary";
import Loader from "./components/Loader";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

// Lazy loading: these pages are downloaded only when first opened
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess"));

function App() {
  // Lifting state up: App owns the drawer state used by Header and CartDrawer
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();

  // useCallback: same functions on every render, so effects and memo don't re-run
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  // useEffect: close the drawer and scroll to the top when the page changes
  useEffect(() => {
    setIsCartOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="layout">
      <Header onCartClick={openCart} />

      <main className="container main">
        {/* Error boundary: the key resets it every time the page changes */}
        <ErrorBoundary key={location.pathname}>
          {/* Suspense: shows the loader while a lazy page is downloading */}
          <Suspense fallback={<Loader />}>
            {/* React Router: one route per page, :id and :orderId are URL parameters */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order/:orderId" element={<OrderSuccess />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />

      {/* Conditional rendering: the drawer only exists while it is open */}
      {isCartOpen && <CartDrawer onClose={closeCart} />}
    </div>
  );
}

export default App;
