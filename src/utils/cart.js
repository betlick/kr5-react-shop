export const CART_STORAGE_KEY = 'beat-store-cart';
export const MAX_QUANTITY = 99;

export function parseCart(data) {
  if (!Array.isArray(data)) return [];

  const seen = new Set();
  return data.filter((item) => {
    if (!Number.isSafeInteger(item?.productId) || item.productId < 1 ||
        !Number.isInteger(item.quantity) || item.quantity < 1 ||
        item.quantity > MAX_QUANTITY || seen.has(item.productId)) {
      return false;
    }

    seen.add(item.productId);
    return true;
  });
}

export function changeCart(items, productId, difference) {
  const current = items.find((item) => item.productId === productId);
  const quantity = (current?.quantity ?? 0) + difference;

  if (quantity > MAX_QUANTITY) return items;
  if (quantity < 1) return items.filter((item) => item.productId !== productId);
  if (!current) return [...items, { productId, quantity }];

  return items.map((item) => item.productId === productId ? { productId, quantity } : item);
}

export function getCartSummary(items, products) {
  const byId = new Map(products.map((product) => [product.id, product]));
  const lines = items.map((item) => ({ ...item, product: byId.get(item.productId) }));
  const available = lines.filter(({ product }) => product?.isAvailable);
  const total = available.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);

  return { lines, total, hasUnavailable: available.length !== lines.length };
}
