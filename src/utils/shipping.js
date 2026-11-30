export const FREE_SHIPPING_MIN = 50;
export const STANDARD_SHIPPING = 5;
export const EXPRESS_SHIPPING = 15;

export function shippingCost(subtotal, method = "standard") {
  if (subtotal === 0) return 0;
  if (method === "express") return EXPRESS_SHIPPING;
  return subtotal >= FREE_SHIPPING_MIN ? 0 : STANDARD_SHIPPING;
}
