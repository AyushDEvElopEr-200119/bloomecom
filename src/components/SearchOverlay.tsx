"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { products } from "@/lib/data";
import ProductCard from "./ProductCard";
import { Icon, icons } from "./Header";

const trending = ["Women's Indian Wear", "Men's Indian Wear", "Kids Wear", "Home Décor"];

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  const term = q.trim().toLowerCase();
  const results = term
    ? products.filter((p) => `${p.name} ${p.cat} ${p.type}`.toLowerCase().includes(term))
    : products.filter((p) => p.badge);

  return (
    <div className="fixed inset-0 z-50 bg-ink/50" onClick={onClose}>
      <div className="max-h-[80vh] overflow-y-auto bg-paper" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-ink/10 px-3 py-3">
          <Icon d={icons.search} size={18} />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for Kids wear, Kurtas, Home décor…" className="flex-1 bg-transparent text-[14px] outline-none" />
          <button onClick={onClose} aria-label="Close"><Icon d={icons.close} /></button>
        </div>
        <div className="grid gap-10 px-8 py-6 md:grid-cols-[280px_1fr]">
          <div>
            <p className="text-[14px] font-medium tracking-[1px] uppercase">Trending Searches</p>
            <ul className="mt-4 space-y-3 text-[14px]">
              {trending.map((t) => <li key={t}><button onClick={() => setQ(t.split(" ")[0].replace("'s", ""))} className="hover:text-maroon">{t}</button></li>)}
            </ul>
          </div>
          <div>
            <p className="text-[14px] font-medium tracking-[1px] uppercase">{term ? `${results.length} results` : "Top Products"}</p>
            {results.length === 0 ? (
              <p className="mt-6 text-[14px] text-ink/60">No products found for “{q}”.</p>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4" onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()}>
                {results.slice(0, 8).map((p) => <ProductCard key={p.id} p={p} />)}
              </div>
            )}
            {term && results.length > 0 && <Link href="/collections/all" onClick={onClose} className="mt-6 inline-block text-[13px] underline">View all products</Link>}
          </div>
        </div>
      </div>
    </div>
  );
}
