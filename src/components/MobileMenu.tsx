"use client";
import Link from "next/link";
import { useState } from "react";
import { navLinks } from "@/lib/data";
import { megaMenu } from "@/lib/menu";
import { useStore } from "@/lib/store";

/** Slide-in navigation for phones and tablets (below lg). */
export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [openNav, setOpenNav] = useState<string | null>(null);
  const { currency, setCurrency } = useStore();

  return (
    <>
      <div onClick={onClose} className={`fixed inset-0 z-50 bg-black/40 transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside className={`fixed top-0 left-0 z-50 flex h-full w-[86vw] max-w-[380px] flex-col bg-paper text-ink transition-transform duration-300 lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <span className="font-serif text-[28px] font-semibold text-maroon italic">bloom</span>
          <button onClick={onClose} aria-label="Close menu" className="text-3xl leading-none">×</button>
        </div>
        <nav className="flex-1 overflow-y-auto">
          {navLinks.map((l) => {
            const mm = megaMenu[l.label];
            const expanded = openNav === l.label;
            return (
              <div key={l.label} className="border-b border-ink/10">
                <div className="flex items-center justify-between">
                  <Link href={l.href} onClick={onClose} className="flex-1 px-5 py-4 text-[14px] font-medium tracking-[1px] uppercase">{l.label}</Link>
                  {mm && (
                    <button onClick={() => setOpenNav(expanded ? null : l.label)} aria-label={`Expand ${l.label}`} className="px-5 py-4 text-lg">
                      <span className={`inline-block transition ${expanded ? "rotate-45" : ""}`}>+</span>
                    </button>
                  )}
                </div>
                {mm && expanded && (
                  <div className="space-y-4 bg-stone px-5 py-4">
                    {mm.tabs.map((t) => (
                      <div key={t.name}>
                        <p className="text-[12px] font-medium tracking-[1px] text-maroon uppercase">{t.name}</p>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                          {t.cols[0][1].map((x) => (
                            <Link key={x} href={l.href} onClick={onClose} className="text-[13px] text-ink/75">{x}</Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    <Link href={l.href} onClick={onClose} className="block text-[12px] font-medium uppercase underline">{mm.shopAll}</Link>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="space-y-3 border-t border-ink/10 px-5 py-5 text-[13px]">
          <div className="flex gap-6">
            <Link href="/wishlist" onClick={onClose}>Wishlist</Link>
            <Link href="/pages/track-order" onClick={onClose}>Track Order</Link>
            <Link href="/pages/contact" onClick={onClose}>Contact</Link>
          </div>
          <div className="flex gap-2">
            {(["INR", "USD"] as const).map((c) => (
              <button key={c} onClick={() => setCurrency(c)} className={`border px-3 py-1 ${currency === c ? "border-ink bg-ink text-paper" : "border-ink/20"}`}>{c}</button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
