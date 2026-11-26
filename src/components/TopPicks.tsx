"use client";
import { useState } from "react";
import { products } from "@/lib/data";
import { Img, OutlineBtn } from "./ui";

const tabs = ["New Arrivals", "Bestsellers", "Sale"] as const;
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function TopPicks() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("New Arrivals");
  const list = tab === "Sale" ? products.filter((p) => p.mrp) : tab === "Bestsellers" ? [...products].reverse() : products;

  return (
    <section className="bg-linen py-20">
      <div className="wrap">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-[38px] leading-[1.1] font-medium">Top Picks for You</h2>
            <p className="mt-2 text-[14px] font-light text-ink/65">Curated artisanal favourites, chosen just for you</p>
          </div>
          <OutlineBtn>View all</OutlineBtn>
        </div>
        <div className="mb-8 flex gap-10">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`pb-1.5 text-[16px] font-medium tracking-[1px] uppercase ${tab === t ? "border-b border-maroon text-maroon" : "text-ink/65"}`}>
              {t}
            </button>
          ))}
        </div>
        <div data-stagger className="no-scrollbar -mr-20 flex gap-5 overflow-x-auto pr-20">
          {list.map((p) => (
            <a key={p.id} href="#" className="group w-[196px] shrink-0">
              <div className="relative h-[255px] overflow-hidden bg-paper">
                <Img seed={p.seed} className="transition duration-700 group-hover:scale-105" />
                {p.mrp && (
                  <span className="absolute top-2 left-2 bg-paper/85 px-1.5 py-0.5 text-[10px] font-medium text-maroon uppercase">
                    -{Math.round((1 - p.price / p.mrp) * 100)}%
                  </span>
                )}
                <span className="absolute top-2 right-2 text-ink">♡</span>
              </div>
              <p className="mt-3 text-[10px] font-light tracking-[4px] text-[#8e8e8e] uppercase">{p.cat}</p>
              <p className="mt-1 line-clamp-1 text-[16px] tracking-[-0.03em]">{p.name}</p>
              <p className="mt-1 text-[16px]">
                {inr(p.price)}
                {p.mrp && <span className="ml-2 text-[14px] font-light text-ink/30 line-through">{inr(p.mrp)}</span>}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
