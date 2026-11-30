import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useCart } from "../context/CartContext";
import { ALL_PRODUCTS_URL } from "../api/products";
import Filters from "../components/Filters";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { formatCategory } from "../utils/format";

function sortProducts(products, sort) {
  const sorted = [...products];
  if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
  return sorted;
}

function Products() {
  // React Router: category and sort are kept in the URL
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "featured";
  // Lifting state up: search lives here and is passed down to Filters
  const [search, setSearch] = useState("");
  // Custom hook: filter only after the user stops typing
  const debouncedSearch = useDebounce(search);

  const { data, loading, error } = useFetch(ALL_PRODUCTS_URL);
  const { addToCart } = useCart();
  useDocumentTitle(category === "all" ? "Shop" : formatCategory(category));

  const products = useMemo(() => data?.products ?? [], [data]);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))].sort(),
    [products]
  );

  // useMemo: filter and sort only when one of the inputs changes
  const visibleProducts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesSearch =
        product.title.toLowerCase().includes(query) ||
        (product.brand ?? "").toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    return sortProducts(filtered, sort);
  }, [products, category, debouncedSearch, sort]);

  function updateParam(key, value, defaultValue) {
    const next = new URLSearchParams(searchParams);
    if (value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  }

  function clearFilters() {
    setSearch("");
    setSearchParams({});
  }

  return (
    <>
      <div className="page-header">
        <h1>{category === "all" ? "All products" : formatCategory(category)}</h1>
        {!loading && !error && (
          <p className="muted">
            {visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}
          </p>
        )}
      </div>

      {/* Lifting state up: Filters gets the values and the functions to change them */}
      <Filters
        search={search}
        onSearchChange={setSearch}
        category={category}
        categories={categories}
        onCategoryChange={(value) => updateParam("category", value, "all")}
        sort={sort}
        onSortChange={(value) => updateParam("sort", value, "featured")}
      />

      {loading && <Loader />}
      {error && <ErrorMessage message="We couldn't load products right now. Please try again later." />}

      {/* Conditional rendering: nothing matched the filters */}
      {!loading && !error && visibleProducts.length === 0 && (
        <div className="empty-state">
          <h2>No products found</h2>
          <p className="muted">Try a different search or category.</p>
          <button className="secondary" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}

      <ProductGrid products={visibleProducts} onAddToCart={addToCart} />
    </>
  );
}

export default Products;
