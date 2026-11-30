import { memo, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Rating from "./Rating";
import { formatCategory, formatPrice } from "../utils/format";

// Props: product data and a callback from the parent
function ProductCard({ product, onAddToCart }) {
  // useState: local state for the "Added" label
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock === 0;

  // useEffect with cleanup: reset the label after 1.5 seconds
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  // Event handler for the Add to cart button
  function handleAdd() {
    onAddToCart(product);
    setAdded(true);
  }

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {/* Conditional rendering: sale tag only for bigger discounts */}
        {product.discountPercentage >= 15 && (
          <span className="sale-tag">-{Math.round(product.discountPercentage)}%</span>
        )}
      </Link>

      <div className="product-body">
        <p className="product-category">{formatCategory(product.category)}</p>
        <Link to={`/products/${product.id}`} className="product-title">
          {product.title}
        </Link>
        <Rating value={product.rating} />

        <div className="product-footer">
          <span className="price">{formatPrice(product.price)}</span>
          <button className="small" onClick={handleAdd} disabled={outOfStock}>
            {/* Conditional rendering: the button text depends on stock and state */}
            {outOfStock ? "Sold out" : added ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

// memo: skip re-rendering when product and onAddToCart haven't changed
export default memo(ProductCard);
