"use client";
import Link from "next/link";
import { inr, products } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Logo, Icon, icons } from "@/components/Header";
import { Img } from "@/components/ui";
import { PayBadges } from "@/components/Footer";

export default function CartPage() {
  const { cart, setQty, remove, toggleWish } = useStore();
  const lines = cart.map((c) => ({ ...c, p: products.find((p) => p.id === c.id)! })).filter((l) => l.p);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const mrp = lines.reduce((n, l) => n + l.p.price * l.qty, 0);
  const delivery = mrp === 0 || mrp >= 1000 ? 0 : 99;

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="border-b border-ink/10 bg-white">
        <div className="wrap relative flex h-[64px] items-center justify-between md:h-[76px]">
          <Logo dark />
          <h1 className="text-[18px] md:absolute md:left-1/2 md:-translate-x-1/2 md:text-[30px]">My Shopping Bag{count > 0 && ` (${count})`}</h1>
        </div>
      </header>

      <main className="flex-1">
        {lines.length === 0 ? (
          <div className="py-24 text-center">
            <p className="px-5 font-serif text-[26px] md:text-[32px]">Your shopping bag is empty</p>
            <Link href="/collections/all" className="mt-6 inline-block bg-maroon px-14 py-3 text-[14px] font-medium tracking-[0.7px] text-paper uppercase">Continue Shopping</Link>
          </div>
        ) : (
          <div className="wrap grid gap-8 py-6 lg:grid-cols-[1fr_425px] lg:gap-14">
            <div className="space-y-4">
              {lines.map((l) => (
                <div key={`${l.id}-${l.size}`} className="flex bg-white">
                  <Link href={`/products/${l.id}`} className="h-[150px] w-[110px] shrink-0 md:h-[234px] md:w-[180px]"><Img seed={l.p.seed} w={360} h={470} /></Link>
                  <div className="flex flex-1 justify-between p-4">
                    <div>
                      <p className="text-[14px] md:text-[16px]">{l.p.name}</p>
                      <p className="mt-1 flex items-center gap-2 text-[14px] text-ink/60">
                        {l.p.colors[0] && <span className="h-4 w-4 rounded-full border border-ink/20" style={{ background: l.p.colors[0] }} />}
                        {l.size}
                      </p>
                      <div className="mt-3 inline-flex items-center border border-ink/20">
                        <button onClick={() => setQty(l.id, l.size, l.qty - 1)} className="px-3 py-1">−</button>
                        <span className="w-6 text-center text-[13px]">{l.qty}</span>
                        <button onClick={() => setQty(l.id, l.size, l.qty + 1)} className="px-3 py-1">+</button>
                      </div>
                      <p className="mt-4 text-[16px]">{inr(l.p.price * l.qty)}</p>
                      <p className="mt-3 text-[12px] text-ink/60">15-days return available</p>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => { toggleWish(l.id); remove(l.id, l.size); }} aria-label="Move to wishlist"><Icon d={icons.heart} size={20} /></button>
                      <button onClick={() => remove(l.id, l.size)} aria-label="Remove"><Icon d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13" size={20} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="space-y-3">
              <div className="flex bg-white px-4 py-5 text-[14px]">
                <input placeholder="Enter your PIN code" className="flex-1 outline-none placeholder:text-ink/50" />
                <button className="font-medium tracking-[1px] uppercase">Apply</button>
              </div>
              <div className="bg-white p-4">
                <p className="border-b border-ink/10 pb-3 text-[16px] font-medium tracking-[1px] uppercase">Bill Details</p>
                <Row k="Total MRP" v={inr(mrp)} />
                <Row k="Delivery Fee" v={delivery ? inr(delivery) : "FREE"} />
                <div className="mt-2 flex justify-between border-t border-ink/10 pt-3 text-[16px] font-medium tracking-[1px] uppercase">
                  <span>Total Amount</span><span>{inr(mrp + delivery)}</span>
                </div>
              </div>
              <div className="bg-[#efefe2] px-4 py-3 text-[12px]">◎ Save more with Bloom Rewards, <a href="#" className="underline">Login now</a></div>
              <label className="flex items-center gap-3 px-4 py-2 text-[14px] text-ink/60">
                <input type="checkbox" className="h-5 w-5 accent-maroon" /> Use GST invoice
              </label>
              <Link href="/checkout" className="block bg-maroon py-3 text-center text-[14px] font-medium tracking-[1px] text-paper uppercase">Proceed to Checkout</Link>
            </aside>
          </div>
        )}
      </main>

      <footer className="border-t border-ink/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5 text-[14px]">
          <div className="flex gap-2"><span className="rounded border border-ink/15 bg-white px-2 py-1 text-[10px] font-semibold">🔒 SSL</span><PayBadges light /></div>
          <span>Need help? <Link href="/pages/contact" className="underline">Contact Us</Link></span>
        </div>
      </footer>
    </div>
  );
}

const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex justify-between py-2 text-[14px] text-ink/80"><span>{k}</span><span>{v}</span></div>
);
