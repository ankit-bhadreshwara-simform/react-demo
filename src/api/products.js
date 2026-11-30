const BASE_URL = "https://dummyjson.com";

export const ALL_PRODUCTS_URL = `${BASE_URL}/products?limit=100`;

export function productUrl(id) {
  return `${BASE_URL}/products/${id}`;
}
