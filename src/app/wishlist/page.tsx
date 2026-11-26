"use client";
import Link from "next/link";
import Shell from "@/components/Shell";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const list = products.filter((p) => wishlist.includes(p.id));
  return (
    <Shell>
      <div className="wrap pt-12 pb-24">
        <h1 className="border-b border-ink/15 pb-5 font-serif text-[40px]">My Wishlist</h1>
        {list.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-[16px] text-ink/80">Your wishlist is empty. Tap the heart on any product to save it here.</p>
            <Link href="/collections/all" className="mt-6 inline-block bg-maroon px-8 py-3.5 text-[15px] font-medium tracking-[0.7px] text-paper uppercase">Continue Shopping</Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        )}
      </div>
    </Shell>
  );
}
