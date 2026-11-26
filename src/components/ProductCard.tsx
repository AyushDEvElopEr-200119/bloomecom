"use client";
import Link from "next/link";
import { type Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Img } from "./ui";
import { Icon, icons } from "./Header";

export default function ProductCard({ p }: { p: Product }) {
  const { wishlist, toggleWish, price } = useStore();
  const wished = wishlist.includes(p.id);
  return (
    <div className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-stone">
        <Link href={`/products/${p.id}`}><Img seed={p.seed} className="transition duration-700 group-hover:scale-105" /></Link>
        {p.badge && <span className="absolute top-2 left-2 bg-paper/90 px-1.5 py-0.5 text-[10px] font-medium tracking-[1px] uppercase">{p.badge}</span>}
        <button onClick={() => toggleWish(p.id)} aria-label="Wishlist" className={`absolute top-2 right-2 ${wished ? "text-maroon [&_path]:fill-maroon" : "text-ink"}`}>
          <Icon d={icons.heart} size={20} />
        </button>
      </div>
      <Link href={`/products/${p.id}`} className="block">
        <p className="mt-3 line-clamp-1 text-[14px] tracking-[-0.02em]">{p.name}</p>
        {p.colors.length > 0 && (
          <div className="mt-2 flex gap-1.5">
            {p.colors.map((c) => <span key={c} className="h-3.5 w-3.5 rounded-full border border-ink/20" style={{ background: c }} />)}
          </div>
        )}
        <p className="mt-1.5 text-[14px]">
          {price(p.price)}
          {p.mrp && <span className="ml-2 text-[12px] font-light text-ink/40 line-through">{price(p.mrp)}</span>}
        </p>
      </Link>
    </div>
  );
}
