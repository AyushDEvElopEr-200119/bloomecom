"use client";
import { useRef, useState } from "react";
import { products, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Img } from "./ui";
import ProductCard from "./ProductCard";
import { Icon, icons } from "./Header";
import { Arrows } from "./Carousel";

const sizeRows = [
  ["2-3 Years", "34-38", "10", "21", "20", "22"], ["3-4 Years", "38-42", "10.5", "22", "21", "23"],
  ["4-6 Years", "42-47", "11", "24", "22", "24"], ["6-8 Years", "47-52", "12", "26", "23.5", "27.5"],
  ["8-10 Years", "52-56", "13", "28", "25", "30"], ["10-12 Years", "56-59", "14.5", "30", "26.5", "32"],
];

export default function ProductView({ p }: { p: Product }) {
  const { add, wishlist, toggleWish, setCartOpen, price } = useStore();
  const [size, setSize] = useState(p.sizes.length === 1 ? p.sizes[0] : "");
  const [color, setColor] = useState(p.colors[0]);
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState(false);
  const similar = products.filter((x) => x.type === p.type && x.id !== p.id);
  const pool = similar.length ? similar : products.filter((x) => x.id !== p.id);
  const strip = useRef<HTMLDivElement>(null);

  const addToBag = () => {
    if (!size) return setErr(true);
    add(p.id, size, qty);
    setCartOpen(true);
  };

  return (
    <>
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-8 pb-12 md:pb-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
        {/* Gallery */}
        <div>
          <div className="grid grid-cols-2 gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`aspect-[3/4] bg-stone ${i === 3 ? "col-span-2 aspect-[3/2]" : ""}`}>
                <Img seed={`${p.seed}-${i}`} w={i === 3 ? 1200 : 700} h={i === 3 ? 800 : 930} />
              </div>
            ))}
          </div>
          {p.sizes.length > 1 && (
            <div className="mt-6 overflow-x-auto bg-white p-4 md:p-8">
              <p className="text-center text-[16px] tracking-[4px] uppercase">Size Chart</p>
              <p className="mt-1 text-center text-[11px] text-ink/60">All measurements are in inches</p>
              <table className="mt-6 w-full min-w-[460px] text-center text-[12px]">
                <thead><tr className="border-b border-ink/10">{["Age", "Height", "Shoulder", "Chest", "Waist", "Hip"].map((h) => <th key={h} className="py-2 font-medium">{h}</th>)}</tr></thead>
                <tbody>{sizeRows.map((r) => <tr key={r[0]} className="border-b border-ink/5">{r.map((c, i) => <td key={i} className="py-2.5">{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          )}
        </div>

        {/* Buy box */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="font-serif text-[24px] leading-tight md:text-[28px]">{p.name}</h1>
          <p className="mt-2 text-[20px]">
            {price(p.price)}
            {p.mrp && <span className="ml-3 text-[14px] text-ink/40 line-through">{price(p.mrp)}</span>}
          </p>
          <p className="text-[11px] text-ink/50">MRP inclusive of all taxes</p>

          {p.colors.length > 0 && (
            <>
              <p className="mt-7 text-[11px] tracking-[2px] uppercase">Colour</p>
              <div className="mt-2 flex gap-2">
                {p.colors.map((c) => (
                  <button key={c} onClick={() => setColor(c)} aria-label={c}
                    className={`h-7 w-7 rounded-full border ${color === c ? "ring-1 ring-ink ring-offset-2" : "border-ink/20"}`} style={{ background: c }} />
                ))}
              </div>
            </>
          )}

          <div className="mt-6 flex items-center justify-between">
            <p className="text-[11px] tracking-[2px] uppercase">Size</p>
            <a href="#" className="text-[11px] underline">Size Guide</a>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {p.sizes.map((s) => (
              <button key={s} onClick={() => { setSize(s); setErr(false); }}
                className={`min-w-12 border px-3 py-2 text-[12px] ${size === s ? "border-ink bg-ink text-paper" : "border-ink/20 bg-white hover:border-ink"}`}>
                {s}
              </button>
            ))}
          </div>
          {err && <p className="mt-2 text-[12px] text-maroon">Please select a size</p>}

          <div className="mt-6 flex gap-3">
            <div className="flex items-center border border-ink/20 bg-white">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-3">−</button>
              <span className="w-6 text-center text-[13px]">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-3 py-3">+</button>
            </div>
            <button onClick={addToBag} className="flex flex-1 items-center justify-center gap-2 bg-maroon text-[13px] font-medium tracking-[0.7px] text-paper uppercase">
              <Icon d={icons.bag} size={16} /> Add to bag
            </button>
            <button onClick={() => toggleWish(p.id)} aria-label="Wishlist"
              className={`border border-ink/20 bg-white px-3 ${wishlist.includes(p.id) ? "text-maroon [&_path]:fill-maroon" : ""}`}>
              <Icon d={icons.heart} size={20} />
            </button>
          </div>

          <div className="mt-8 flex border-b border-ink/20 pb-2 text-[13px]">
            <input placeholder="Enter your PIN code" className="flex-1 bg-transparent outline-none" />
            <button className="font-medium uppercase">Apply</button>
          </div>
          <ul className="mt-4 space-y-2 text-[12px] text-ink/70">
            <li>🚚 Free shipping for all orders above ₹1,000</li>
            <li>↺ Easy 15-day returns <a href="/pages/returns" className="underline">Read More</a></li>
          </ul>
        </div>
      </div>

      {/* Details */}
      <section className="wrap pb-16">
        <h2 data-split className="font-serif text-[26px] md:text-[32px]">Product Details</h2>
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4 text-[12px] md:gap-6">
            {[["Material", p.cat], ["Pattern", "Solid"], ["Craft", "Hand Work"], ["Care", "Gentle hand wash"]].map(([k, v]) => (
              <div key={k} className="border-b border-ink/10 pb-3"><p className="text-ink/50 uppercase">{k}</p><p className="mt-1">{v}</p></div>
            ))}
          </div>
          <div>
            <p className="text-[11px] tracking-[2px] text-ink/50 uppercase">Description</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/80">
              Made by artisans using natural fibres and traditional techniques, this piece is designed for everyday comfort
              and lasting wear. Small variations in weave and print are a mark of handwork and make each piece unique.
            </p>
          </div>
        </div>
      </section>

      {/* Material story */}
      <section className="bg-stone py-16">
        <div className="wrap grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-[10px] tracking-[8px] uppercase">The Material Edit</p>
            <h2 className="mt-4 font-serif text-[30px] leading-tight md:text-[40px]">{p.cat}<br /><em>Breathable by Nature</em></h2>
            <p className="mt-4 text-[13px] font-light text-earth">Spun, woven and finished by hand — a fabric that softens with every wash.</p>
            <a href="#" className="mt-6 inline-block border-b border-ink text-[12px] uppercase">Explore the fabric</a>
          </div>
          <div data-stagger className="grid h-[320px] grid-cols-2 grid-rows-2 gap-2 md:h-[420px]">
            <div className="row-span-2"><Img seed={`${p.seed}-m1`} /></div>
            <Img seed={`${p.seed}-m2`} w={600} h={400} />
            <Img seed={`${p.seed}-m3`} w={600} h={400} />
          </div>
        </div>
      </section>

      {/* Shop similar */}
      <section className="wrap py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-serif text-[26px] md:text-[32px]">Shop Similar</h2>
          <Arrows onPrev={() => strip.current?.scrollBy({ left: -600, behavior: "smooth" })} onNext={() => strip.current?.scrollBy({ left: 600, behavior: "smooth" })} />
        </div>
        <div ref={strip} className="no-scrollbar flex gap-4 overflow-x-auto">
          {pool.slice(0, 8).map((x) => <div key={x.id} className="w-[160px] shrink-0 md:w-[220px]"><ProductCard p={x} /></div>)}
        </div>
      </section>
    </>
  );
}
