export const SHOP_CART_KEY = "petvibe-shop-cart";

function normalizeCart(input) {
  if (!Array.isArray(input)) return [];
  return input.filter(
    (item) =>
      item &&
      typeof item.slug === "string" &&
      typeof item.title === "string" &&
      typeof item.price === "string"
  );
}

export function readCart() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SHOP_CART_KEY);
    return normalizeCart(raw ? JSON.parse(raw) : []);
  } catch {
    return [];
  }
}

export function writeCart(items) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SHOP_CART_KEY, JSON.stringify(normalizeCart(items)));
}

export function addCartItem(item) {
  const cart = readCart();
  const existingIndex = cart.findIndex(
    (entry) => entry.slug === item.slug && entry.optionTitle === item.optionTitle
  );

  if (existingIndex >= 0) {
    const next = [...cart];
    const existing = next[existingIndex];
    next[existingIndex] = {
      ...existing,
      quantity: (existing.quantity || 1) + (item.quantity || 1)
    };
    writeCart(next);
    return next;
  }

  const next = [...cart, { ...item, quantity: item.quantity || 1 }];
  writeCart(next);
  return next;
}

export function formatCurrencyFromCart(price, quantity = 1) {
  const numeric = Number.parseInt(String(price).replace(/[^\d]/g, ""), 10);
  if (Number.isNaN(numeric)) return price;
  return `${(numeric * quantity).toLocaleString("vi-VN")}đ`;
}

export function buildCheckoutHref(slug, optionTitle) {
  const params = new URLSearchParams();
  params.set("product", slug);
  if (optionTitle) params.set("option", optionTitle);
  return `/checkout/?${params.toString()}`;
}
