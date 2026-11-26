"use client";
import { useState } from "react";
import { products } from "@/lib/data";
import { Img, SectionHead } from "./ui";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function ShopTheLook() {
  const [open, setOpen] = useState<number | null>(null);
  const items = open === null ? [] : products.slice(open % 4, (open % 4) + 3);

  return (
    <section className="bg-paper py-12 md:py-20">
      <div className="wrap">
        <SectionHead title="Shop the Look" sub="Complete handcrafted ensembles, styled for you" cta={null} />
        <div data-stagger className="grid grid-cols-2 gap-2 md:h-[371px] md:grid-cols-4 md:gap-3">
          {[1, 2, 3, 4].map((n, i) => (
            <button key={n} onClick={() => setOpen(i)} className="group relative aspect-[3/4] overflow-hidden text-left md:aspect-auto">
              <Img seed={`look${n}`} className="transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <span className="absolute bottom-3 left-3 text-[30px] md:bottom-4 md:left-5 md:text-[40px] leading-none font-extralight text-white">{n}</span>
              <span className="absolute right-2 bottom-3 bg-white/35 md:right-4 md:bottom-5 px-3 py-1.5 text-[11px] tracking-[1px] text-white uppercase backdrop-blur-sm">Shop look</span>
            </button>
          ))}
        </div>
      </div>

      {/* Drawer */}
      <div className={`fixed inset-0 z-50 bg-ink/40 transition-opacity ${open !== null ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setOpen(null)} />
      <aside className={`fixed top-0 right-0 z-50 flex h-full w-[420px] max-w-[90vw] flex-col bg-white transition-transform duration-300 ${open !== null ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <p className="font-serif text-[24px]">Items in this look</p>
          <button onClick={() => setOpen(null)} aria-label="Close" className="text-2xl leading-none">×</button>
        </div>
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {items.map((p) => (
            <div key={p.id} className="flex gap-4">
              <div className="h-[128px] w-[96px] shrink-0"><Img seed={p.seed} w={200} h={260} /></div>
              <div className="flex-1">
                <p className="text-[15px] tracking-[-0.03em]">{p.name}</p>
                <p className="mt-1 text-[15px]">{inr(p.price)}</p>
                <div className="mt-3 flex gap-2">
                  {["XS", "S", "M", "L", "XL"].map((s) => (
                    <button key={s} className="h-7 min-w-7 border border-ink/20 px-1.5 text-[12px] font-medium text-ink/55 hover:border-ink hover:text-ink">{s}</button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-ink/10 p-6">
          <button className="w-full bg-ink py-3.5 text-[13px] font-medium tracking-[0.7px] text-paper uppercase">Add all to bag</button>
        </div>
      </aside>
    </section>
  );
}
