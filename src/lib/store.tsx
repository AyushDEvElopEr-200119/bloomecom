"use client";
import { createContext, useContext, useEffect, useState } from "react";

export type CartItem = { id: number; size: string; qty: number };
export type Currency = "INR" | "USD";

type Store = {
  cart: CartItem[];
  wishlist: number[];
  add: (id: number, size: string, qty?: number) => void;
  setQty: (id: number, size: string, qty: number) => void;
  remove: (id: number, size: string) => void;
  toggleWish: (id: number) => void;
  cartOpen: boolean;
  setCartOpen: (o: boolean) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  price: (inr: number) => string;
};

const Ctx = createContext<Store | null>(null);
const USD_RATE = 85; // placeholder conversion rate

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [currency, setCurrency] = useState<Currency>("INR");

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("bloom-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("bloom-wish") || "[]"));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("bloom-cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("bloom-wish", JSON.stringify(wishlist)); }, [wishlist, ready]);

  const store: Store = {
    cart, wishlist, cartOpen, setCartOpen, currency, setCurrency,
    price: (n) => (currency === "INR" ? "₹" + n.toLocaleString("en-IN") : "$" + (n / USD_RATE).toFixed(2)),
    add: (id, size, qty = 1) =>
      setCart((c) => {
        const f = c.find((i) => i.id === id && i.size === size);
        return f ? c.map((i) => (i === f ? { ...i, qty: i.qty + qty } : i)) : [...c, { id, size, qty }];
      }),
    setQty: (id, size, qty) =>
      setCart((c) => c.map((i) => (i.id === id && i.size === size ? { ...i, qty: Math.max(1, qty) } : i))),
    remove: (id, size) => setCart((c) => c.filter((i) => !(i.id === id && i.size === size))),
    toggleWish: (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside StoreProvider");
  return s;
};
