"use client";
import Link from "next/link";
import { products } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Img } from "./ui";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, remove, price } = useStore();
  const lines = cart.map((c) => ({ ...c, p: products.find((p) => p.id === c.id)! })).filter((l) => l.p);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + l.p.price * l.qty, 0);
  const close = () => setCartOpen(false);

  return (
    <>
      <div onClick={close} className={`fixed inset-0 z-50 bg-black/30 backdrop-blur-sm transition-opacity ${cartOpen ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside className={`fixed top-0 right-0 z-50 flex h-full w-[635px] max-w-full flex-col bg-paper text-ink transition-transform duration-300 ${cartOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <p className="text-[20px]">My Shopping Bag ({count})</p>
          <button onClick={close} aria-label="Close" className="text-2xl leading-none">×</button>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto p-2.5">
          {lines.length === 0 && (
            <div className="py-20 text-center">
              <p className="font-serif text-[26px]">Your shopping bag is empty</p>
              <Link href="/collections/all" onClick={close} className="mt-5 inline-block bg-maroon px-10 py-3 text-[13px] font-medium tracking-[0.7px] text-paper uppercase">Continue Shopping</Link>
            </div>
          )}
          {lines.map((l) => (
            <div key={`${l.id}-${l.size}`} className="flex gap-3 bg-white p-3 md:gap-4 md:p-4">
              <div className="h-[128px] w-[96px] shrink-0 md:h-[152px] md:w-[120px]"><Img seed={l.p.seed} w={240} h={304} /></div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <p className="text-[16px]">{l.p.name}</p>
                  <button onClick={() => remove(l.id, l.size)} aria-label="Remove">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13" /></svg>
                  </button>
                </div>
                <p className="mt-1 flex items-center gap-2 text-[14px] text-ink/60">
                  {l.p.colors[0] && <span className="h-4 w-4 rounded-full border border-ink/20" style={{ background: l.p.colors[0] }} />}
                  {l.size}
                </p>
                <div className="mt-2 inline-flex items-center border border-ink/20">
                  <button onClick={() => setQty(l.id, l.size, l.qty - 1)} className="px-3 py-1">−</button>
                  <span className="w-6 text-center text-[13px]">{l.qty}</span>
                  <button onClick={() => setQty(l.id, l.size, l.qty + 1)} className="px-3 py-1">+</button>
                </div>
                <p className="mt-2 border-b border-ink/10 pb-3 text-[16px]">{price(l.p.price * l.qty)}</p>
                <p className="mt-3 text-[12px] text-ink/60">15-days return available</p>
              </div>
            </div>
          ))}
        </div>
        {lines.length > 0 && (
          <div className="border-t border-ink/10 px-6 py-5">
            <div className="flex justify-between text-[15px] font-medium tracking-[1px] uppercase"><span>Total Amount</span><span>{price(total)}</span></div>
            <div className="mt-5 flex items-center gap-6 md:gap-10">
              <Link href="/checkout" onClick={close} className="flex-1 bg-maroon px-6 py-3 text-center md:flex-none md:px-16 text-[14px] font-medium tracking-[1px] text-paper uppercase">Checkout</Link>
              <Link href="/cart" onClick={close} className="text-[14px] font-medium tracking-[1px] uppercase underline">View Bag</Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
