import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import useLocalStorage from "../hooks/useLocalStorage";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useCart } from "../context/CartContext";
import { productUrl } from "../api/products";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import Rating from "../components/Rating";
import QuantityInput from "../components/QuantityInput";
import { formatCategory, formatPrice } from "../utils/format";

// Conditional rendering with early returns
function StockStatus({ stock }) {
  if (stock === 0) return <p className="stock out">Out of stock</p>;
  if (stock < 10) return <p className="stock low">Only {stock} left</p>;
  return <p className="stock">In stock</p>;
}

function ProductDetail() {
  // React Router: read :id from the URL
  const { id } = useParams();
  // Fetching data with the custom hook
  const { data: product, loading, error } = useFetch(productUrl(id));
  const { items, addToCart } = useCart();
  const [, setRecentlyViewed] = useLocalStorage("recently-viewed", []);
  // useState: selected gallery image and quantity
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useDocumentTitle(product?.title);

  // useEffect: add this product to recently viewed once it has loaded
  useEffect(() => {
    if (!product) return;

    setRecentlyViewed((previous) =>
      [
        { id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail },
        ...previous.filter((item) => item.id !== product.id),
      ].slice(0, 6)
    );
  }, [product, setRecentlyViewed]);

  // Early returns come after all the hooks, hooks must always run in the same order
  if (loading) return <Loader />;

  if (error) {
    return (
      <ErrorMessage message="We couldn't find this product.">
        <Link to="/products">Back to the shop</Link>
      </ErrorMessage>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];
  const inCart = items.find((item) => item.id === product.id);
  const originalPrice = product.price / (1 - product.discountPercentage / 100);

  return (
    <>
      <nav className="breadcrumb">
        <Link to="/products">Shop</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category}`}>{formatCategory(product.category)}</Link>
        <span>/</span>
        <span className="muted">{product.title}</span>
      </nav>

      <div className="detail">
        <div className="gallery">
          <div className="gallery-main">
            <img src={images[activeImage]} alt={product.title} />
          </div>

          {images.length > 1 && (
            <div className="gallery-thumbs">
              {/* Lists and keys: clicking a thumbnail updates state */}
              {images.map((src, index) => (
                <button
                  key={src}
                  className={index === activeImage ? "thumb active" : "thumb"}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          {product.brand && <p className="product-category">{product.brand}</p>}
          <h1>{product.title}</h1>

          <p>
            <Rating value={product.rating} />{" "}
            <span className="muted">({product.reviews?.length ?? 0} reviews)</span>
          </p>

          <div className="detail-price">
            <span className="price large">{formatPrice(product.price)}</span>
            {product.discountPercentage > 0 && (
              <span className="old-price">{formatPrice(originalPrice)}</span>
            )}
          </div>

          <StockStatus stock={product.stock} />
          <p className="description">{product.description}</p>

          {product.stock > 0 && (
            <div className="add-row">
              <QuantityInput value={quantity} min={1} max={product.stock} onChange={setQuantity} />
              <button onClick={() => addToCart(product, quantity)}>Add to cart</button>
            </div>
          )}

          {inCart && (
            <p className="muted">
              {inCart.quantity} in your cart · <Link to="/cart">View cart</Link>
            </p>
          )}

          <ul className="info-list">
            {product.shippingInformation && <li>{product.shippingInformation}</li>}
            {product.warrantyInformation && <li>{product.warrantyInformation}</li>}
            {product.returnPolicy && <li>{product.returnPolicy}</li>}
          </ul>
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <section className="section">
          <h2>Customer reviews</h2>
          <ul className="reviews">
            {/* Lists and keys: reviews have no id, so the key combines name and date */}
            {product.reviews.map((review) => (
              <li key={`${review.reviewerName}-${review.date}`} className="review">
                <div className="review-head">
                  <strong>{review.reviewerName}</strong>
                  <Rating value={review.rating} />
                </div>
                <p>{review.comment}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default ProductDetail;
