// The cart lives in the visitor's browser: a map of "slug:size" to quantity.
// Prices are never stored here; checkout must look them up on the server.
const KEY = 'belgurinn-karfa';
export const MAX = 20;
type Cart = Record<string, number>;

let memory: Cart = {}; // used when the browser blocks storage
const listeners: (() => void)[] = [];

export function getCart(): Cart {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return { ...memory };
    const entries = Object.entries(JSON.parse(raw) ?? {});
    return Object.fromEntries(
      entries.filter(([, n]) => Number.isInteger(n) && (n as number) > 0 && (n as number) <= MAX),
    ) as Cart;
  } catch {
    return { ...memory };
  }
}

export function setQuantity(key: string, quantity: number) {
  const cart = getCart();
  if (quantity > 0) cart[key] = Math.min(quantity, MAX);
  else delete cart[key];
  memory = cart;
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* memory only */ }
  listeners.forEach((f) => f());
}

export const addToCart = (key: string, n: number) => setQuantity(key, (getCart()[key] ?? 0) + n);
export const cartCount = () => Object.values(getCart()).reduce((a, b) => a + b, 0);

/** Runs now, and again whenever the cart changes (other tabs and Back included). */
export function onCartChange(f: () => void) {
  listeners.push(f);
  addEventListener('storage', f);
  addEventListener('pageshow', f);
  f();
}
