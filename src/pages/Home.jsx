import { useMemo } from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import useLocalStorage from "../hooks/useLocalStorage";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useCart } from "../context/CartContext";
import { ALL_PRODUCTS_URL } from "../api/products";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { formatCategory, formatPrice } from "../utils/format";
import { FREE_SHIPPING_MIN } from "../utils/shipping";

function Home() {
  // Custom hooks: fetch products and read recently viewed items
  const { data, loading, error } = useFetch(ALL_PRODUCTS_URL);
  const [recentlyViewed] = useLocalStorage("recently-viewed", []);
  const { addToCart } = useCart();
  useDocumentTitle("");

  // useMemo: derived lists are only recalculated when the data changes
  const products = useMemo(() => data?.products ?? [], [data]);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products]
  );

  const topRated = useMemo(
    () => [...products].sort((a, b) => b.rating - a.rating).slice(0, 4),
    [products]
  );

  return (
    <>
      <section className="hero">
        <h1>Everyday essentials, delivered.</h1>
        <p>
          Beauty, groceries, furniture and more from brands you already know. Free shipping on
          orders over {formatPrice(FREE_SHIPPING_MIN)}.
        </p>
        <Link to="/products" className="button">
          Start shopping
        </Link>
      </section>

      {/* Conditional rendering: loading and error states */}
      {loading && <Loader />}
      {error && <ErrorMessage message="We couldn't load products right now. Please try again later." />}

      {categories.length > 0 && (
        <section className="section">
          <h2>Shop by category</h2>
          <div className="category-list">
            {/* Lists and keys */}
            {categories.map((category) => (
              <Link key={category} to={`/products?category=${category}`} className="category-chip">
                {formatCategory(category)}
              </Link>
            ))}
          </div>
        </section>
      )}

      {topRated.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2>Top rated</h2>
            <Link to="/products?sort=rating">View all</Link>
          </div>
          <ProductGrid products={topRated} onAddToCart={addToCart} />
        </section>
      )}

      {recentlyViewed.length > 0 && (
        <section className="section">
          <h2>Recently viewed</h2>
          <div className="recent-list">
            {recentlyViewed.map((item) => (
              <Link key={item.id} to={`/products/${item.id}`} className="recent-item">
                <img src={item.thumbnail} alt="" />
                <div>
                  <p>{item.title}</p>
                  <span className="muted">{formatPrice(item.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default Home;
