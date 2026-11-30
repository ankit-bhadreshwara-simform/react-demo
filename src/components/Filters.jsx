import { useEffect, useRef } from "react";
import { formatCategory } from "../utils/format";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

// Lifting state up: the parent owns these values, Filters shows them and reports changes
function Filters({
  search,
  onSearchChange,
  category,
  categories,
  onCategoryChange,
  sort,
  onSortChange,
}) {
  // useRef: direct access to the search input element
  const searchRef = useRef(null);

  // useEffect: "/" keyboard shortcut, the listener is removed in the cleanup
  useEffect(() => {
    function handleKeyDown(e) {
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName);
      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        searchRef.current.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="filters">
      {/* Controlled input: the value comes from props, changes go back through onSearchChange */}
      <input
        ref={searchRef}
        type="search"
        className="search-input"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder='Search products (press "/")'
      />

      <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
        <option value="all">All categories</option>
        {/* Lists and keys */}
        {categories.map((name) => (
          <option key={name} value={name}>
            {formatCategory(name)}
          </option>
        ))}
      </select>

      <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filters;
