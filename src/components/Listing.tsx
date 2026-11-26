"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { collections, products } from "@/lib/data";
import ProductCard from "./ProductCard";
import { Img } from "./ui";

const tiles = ["men", "women", "kids", "home", "furniture", "food"];
const sorts = ["Relevance", "Price: Low to High", "Price: High to Low", "New Arrivals"] as const;

type F = { cats: string[]; max: number };
const priceBands: [string, number][] = [["Under ₹1,000", 1000], ["Under ₹2,500", 2500], ["Under ₹5,000", 5000], ["All", 15000]];

function FilterDrawer({ open, onClose, allCats, applied, onApply }: { open: boolean; onClose: () => void; allCats: string[]; applied: F; onApply: (f: F) => void }) {
  const [draft, setDraft] = useState<F>(applied);
  const [section, setSection] = useState<string | null>("Category");
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) { setPrevOpen(open); if (open) setDraft(applied); }

  const sections: [string, string, React.ReactNode][] = [
    ["Department", "All", <p key="d" className="text-[13px] text-ink/60">Use the tiles above to switch department.</p>],
    ["Category", draft.cats.length ? draft.cats.join(", ") : "All",
      <div key="c" className="flex flex-wrap gap-2">{allCats.map((c) => (
        <button key={c} onClick={() => setDraft((d) => ({ ...d, cats: d.cats.includes(c) ? d.cats.filter((x) => x !== c) : [...d.cats, c] }))}
          className={`border px-3 py-1 text-[12px] ${draft.cats.includes(c) ? "border-ink bg-ink text-paper" : "border-ink/20"}`}>{c}</button>
      ))}</div>],
    ["Price", draft.max >= 15000 ? "All" : `Under ₹${draft.max.toLocaleString("en-IN")}`,
      <div key="p" className="space-y-2">{priceBands.map(([l, v]) => (
        <label key={l} className="flex items-center gap-2 text-[13px]"><input type="radio" checked={draft.max === v} onChange={() => setDraft((d) => ({ ...d, max: v }))} className="w-24 accent-maroon md:w-auto" />{l}</label>
      ))}</div>],
  ];

  return (
    <>
      <div onClick={onClose} className={`fixed inset-0 z-50 bg-black/30 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside className={`fixed top-0 left-0 z-50 flex h-full w-[413px] max-w-[90vw] flex-col bg-white transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-ink/10 px-4 py-6">
          <p className="text-[16px] font-medium tracking-[1px] uppercase">Filter By</p>
          <button onClick={onClose} aria-label="Close" className="text-xl">×</button>
        </div>
        <div className="flex-1 overflow-y-auto px-4">
          {sections.map(([name, summary, body]) => (
            <div key={name} className="border-b border-ink/10 py-4">
              <button onClick={() => setSection((s) => (s === name ? null : name))} className="flex w-full items-center justify-between text-left">
                <span><span className="block text-[14px] font-medium tracking-[1px] uppercase">{name}</span><span className="text-[11px] text-ink/50">{summary}</span></span>
                <span className={`transition ${section === name ? "rotate-180" : ""}`}>⌄</span>
              </button>
              {section === name && <div className="mt-4">{body}</div>}
            </div>
          ))}
        </div>
        <div className="flex gap-4 border-t border-ink/10 p-4">
          <button onClick={() => setDraft({ cats: [], max: 15000 })} className="flex-1 border border-ink py-3 text-[13px] font-medium tracking-[1px] uppercase">Clear All</button>
          <button onClick={() => onApply(draft)} className="flex-1 bg-maroon py-3 text-[13px] font-medium tracking-[1px] text-paper uppercase">Apply</button>
        </div>
      </aside>
    </>
  );
}

export default function Listing({ slug }: { slug: string }) {
  const [sort, setSort] = useState<(typeof sorts)[number]>("Relevance");
  const [max, setMax] = useState(15000);
  const [showFilter, setShowFilter] = useState(false);
  const [cats, setCats] = useState<string[]>([]);

  const list = useMemo(() => {
    let l = products.filter((p) =>
      slug === "all" ? true : slug === "sale" ? !!p.mrp : p.type === slug);
    l = l.filter((p) => p.price <= max && (cats.length === 0 || cats.includes(p.cat)));
    if (sort === "Price: Low to High") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "New Arrivals") l = [...l].sort((a, b) => Number(b.badge === "New") - Number(a.badge === "New"));
    return l;
  }, [slug, sort, max, cats]);

  const allCats = [...new Set(products.filter((p) => slug === "all" || slug === "sale" || p.type === slug).map((p) => p.cat))];

  return (
    <div className="wrap pb-24">
      <div data-stagger className="no-scrollbar flex gap-2 overflow-x-auto">
        {tiles.map((t) => (
          <Link key={t} href={`/collections/${t}`} className="group relative h-[110px] w-[96px] shrink-0 overflow-hidden md:h-[150px] md:w-[130px]">
            <Img seed={`tile-${t}`} w={300} h={360} className="transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <span className="absolute bottom-2 left-3 text-[13px] text-white">{collections[t]}</span>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex items-baseline gap-3">
        <h1 className="font-serif text-[26px] md:text-[32px]">{collections[slug]}</h1>
        <span className="text-[12px] text-ink/50">{list.length} items</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-y border-ink/10 py-3">
        <button onClick={() => setShowFilter((s) => !s)} className="border border-ink/20 bg-white px-4 py-1.5 text-[12px]">☰ Filter</button>
        <div className="flex flex-wrap items-center gap-4 text-[12px] md:gap-6">
          <label className="flex items-center gap-2">
            <span className="text-ink/60">Up to ₹{max.toLocaleString("en-IN")}</span>
            <input type="range" min={300} max={15000} step={100} value={max} onChange={(e) => setMax(+e.target.value)} className="w-24 accent-maroon md:w-auto" />
          </label>
          <label className="flex items-center gap-2">
            <span className="text-ink/60">Sort by:</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="bg-transparent outline-none">
              {sorts.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>
      </div>

      <FilterDrawer open={showFilter} onClose={() => setShowFilter(false)} allCats={allCats}
        applied={{ cats, max }} onApply={(f) => { setCats(f.cats); setMax(f.max); setShowFilter(false); }} />

      {list.length === 0 ? (
        <p className="py-24 text-center text-[14px] text-ink/60">No products match these filters.</p>
      ) : (
        <div data-stagger className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );
}
