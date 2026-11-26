"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { products } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Img } from "./ui";
import { Icon, icons } from "./Header";

const crafts = ["Ajrakh", "Bandhani", "Chikankari", "Ikat", "Kalamkari", "Block Print"];
const categories = ["Kurtas", "Sarees", "Dupattas", "Kids Wear", "Home Décor", "Furniture"];
const KEY = "bloom-recent-searches";

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const { price } = useStore();

  useEffect(() => {
    try { setRecent(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch {}
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);

  const remember = (s: string) => {
    const v = s.trim();
    if (!v) return;
    const next = [v, ...recent.filter((r) => r.toLowerCase() !== v.toLowerCase())].slice(0, 5);
    setRecent(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };
  const clearRecent = () => { setRecent([]); localStorage.removeItem(KEY); };

  const term = q.trim().toLowerCase();
  const results = term
    ? products.filter((p) => `${p.name} ${p.cat} ${p.type}`.toLowerCase().includes(term))
    : products.filter((p) => p.badge);
  const shown = results.slice(0, term ? 8 : 4);

  const Word = ({ w }: { w: string }) => (
    <li><button onClick={() => setQ(w)} className="text-left hover:text-accent hover:underline underline-offset-4">{w}</button></li>
  );

  return (
    <div className="fixed inset-0 z-50 bg-ink/30" onClick={onClose}>
      <div className="max-h-[100dvh] overflow-y-auto bg-white md:max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={(e) => { e.preventDefault(); remember(q); }}
          className="wrap sticky top-0 z-10 flex h-[64px] items-center gap-3 border-b border-ink/10 bg-white md:h-[76px]">
          <Icon d={icons.search} size={20} />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Bloom"
            className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-ink/40 md:text-[18px]" />
          {q && <button type="button" onClick={() => setQ("")} className="text-[13px] text-ink/50 underline underline-offset-2">Clear</button>}
          <span className="hidden h-6 w-px bg-ink/10 md:block" />
          <button type="button" onClick={onClose} className="flex items-center gap-1.5 text-[13px]">
            <span className="hidden md:inline">Close</span><Icon d={icons.close} size={20} />
          </button>
        </form>

        <div className="wrap grid gap-8 py-7 md:grid-cols-[220px_1fr] md:gap-12 md:py-10">
          <aside className={`space-y-7 text-[14px] ${term ? "order-2 md:order-none" : ""}`}>
            {recent.length > 0 && (
              <div>
                <div className="mb-2.5 flex items-baseline justify-between">
                  <h3 className="font-serif text-[19px] italic">Recently searched</h3>
                  <button onClick={clearRecent} className="text-[12px] text-ink/45 hover:text-ink">clear</button>
                </div>
                <ul className="space-y-1.5 text-ink/75">{recent.map((w) => <Word key={w} w={w} />)}</ul>
              </div>
            )}
            <div>
              <h3 className="mb-2.5 font-serif text-[19px] italic">By craft</h3>
              <ul className="grid grid-cols-2 gap-y-1.5 text-ink/75 md:grid-cols-1">{crafts.map((w) => <Word key={w} w={w} />)}</ul>
            </div>
            <div>
              <h3 className="mb-2.5 font-serif text-[19px] italic">By category</h3>
              <ul className="grid grid-cols-2 gap-y-1.5 text-ink/75 md:grid-cols-1">{categories.map((w) => <Word key={w} w={w} />)}</ul>
            </div>
          </aside>

          <section className={term ? "order-1 md:order-none" : ""}>
            <div className="mb-4 flex items-baseline justify-between border-b border-ink/10 pb-3">
              <h3 className="font-serif text-[22px] md:text-[26px]">
                {term ? <>Results for <em className="text-accent">“{q.trim()}”</em></> : "Loved this season"}
              </h3>
              {results.length > 0 && (
                <Link href="/collections/all" onClick={() => { remember(q); onClose(); }} className="shrink-0 text-[13px] underline underline-offset-4 hover:text-accent">
                  {term ? `See all ${results.length}` : "Shop all"}
                </Link>
              )}
            </div>

            {results.length === 0 ? (
              <div className="py-10">
                <p className="text-[15px]">We couldn’t find anything for “{q.trim()}”.</p>
                <p className="mt-1 text-[14px] text-ink/55">Try a craft or category from the list, or a simpler word like “kurta”.</p>
              </div>
            ) : (
              <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
                {shown.map((p) => (
                  <li key={p.id}>
                    <Link href={`/products/${p.id}`} onClick={() => { remember(q); onClose(); }} className="group block">
                      <div className="relative aspect-[3/4] overflow-hidden bg-stone">
                        <Img seed={p.seed} w={360} h={480} className="transition duration-700 group-hover:scale-[1.03]" />
                        {p.badge && <span className="absolute top-2 left-2 bg-white px-1.5 py-0.5 text-[10px] tracking-[1px] uppercase">{p.badge}</span>}
                      </div>
                      <p className="mt-2.5 text-[14px] leading-snug group-hover:underline underline-offset-2">{p.name}</p>
                      <p className="mt-0.5 text-[13px] text-ink/70">
                        {price(p.price)}
                        {p.mrp && <span className="ml-1.5 text-ink/40 line-through">{price(p.mrp)}</span>}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
