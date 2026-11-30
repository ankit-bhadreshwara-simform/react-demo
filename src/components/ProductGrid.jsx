import ProductCard from "./ProductCard";

function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="product-grid">
      {/* Lists and keys: product.id is a stable, unique key */}
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductGrid;
