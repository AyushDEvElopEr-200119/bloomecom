"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";
import { megaMenu } from "@/lib/menu";
import { useStore } from "@/lib/store";
import { Img } from "./ui";
import SearchOverlay from "./SearchOverlay";
import CartDrawer from "./CartDrawer";
import MobileMenu from "./MobileMenu";

export const Icon = ({ d, size = 22 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
export const icons = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16-4-4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9a7 7 0 0 1 14 0",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  bag: "M6 8h12l-1 12H7L6 8zm3 0V6a3 3 0 0 1 6 0v2",
  close: "M6 6l12 12M18 6 6 18",
};

export function Logo({ dark }: { dark?: boolean }) {
  return (
    <Link href="/" className={`block leading-none ${dark ? "text-maroon" : ""}`}>
      <span className="block font-serif text-[28px] font-semibold italic md:text-[34px]">bloom</span>
      <span className={`block text-center text-[7px] tracking-[3px] uppercase ${dark ? "text-ink" : ""}`}>Celebrate India</span>
    </Link>
  );
}

export default function Header() {
  const isHome = usePathname() === "/";
  const { cart, wishlist, currency, setCurrency, setCartOpen } = useStore();
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState(false);
  const [cur, setCur] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const solid = !isHome || scrolled || menu !== null;
  const mm = menu ? megaMenu[menu] : null;
  const t = mm ? mm.tabs[Math.min(tab, mm.tabs.length - 1)] : null;
  const menuHref = navLinks.find((n) => n.label === menu)?.href ?? "/collections/all";

  return (
    <>
      <header className={`${isHome ? "fixed" : "sticky"} inset-x-0 top-0 z-40`} onMouseLeave={() => setMenu(null)}>
        <div className="bg-ink py-2 text-center text-[9px] font-medium tracking-[2px] text-paper uppercase md:text-[11px] md:tracking-[3px]">
          Free shipping on order above ₹1000
        </div>
        <div className={`transition-colors duration-300 ${solid ? "border-b border-ink/10 bg-paper text-ink" : "bg-transparent text-paper"}`}>
          <div className="wrap flex h-[60px] items-center gap-3 md:h-[67px] md:gap-8">
            <button onClick={() => setMobile(true)} aria-label="Open menu" className="-ml-1 p-1 lg:hidden"><Icon d="M4 7h16M4 12h16M4 17h16" /></button>
            <Logo dark={solid} />
            <nav className="hidden h-full gap-6 lg:flex">
              {navLinks.map((l) => (
                <Link key={l.label} href={l.href}
                  onMouseEnter={() => { setMenu(megaMenu[l.label] ? l.label : null); setTab(0); }}
                  className="relative flex items-center text-[13px] font-medium tracking-[0.3px] uppercase hover:opacity-70">
                  {l.label}
                  {menu === l.label && <span className="absolute bottom-0 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-white" />}
                </Link>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-3.5 md:gap-5">
              <button onClick={() => setSearch(true)} aria-label="Search"
                className={`flex items-center gap-2 text-[14px] xl:w-[240px] xl:px-4 xl:py-3 ${solid ? "border-ink/10 text-ink/60 xl:border xl:bg-white" : "xl:bg-white/80 xl:text-ink"}`}>
                <Icon d={icons.search} size={18} /><span className="hidden xl:inline">Search...</span>
              </button>
              <div className="relative hidden md:block">
                <button onClick={() => setCur((c) => !c)} className="text-[14px]">{currency} ⌄</button>
                {cur && (
                  <div className="absolute top-9 -left-4 w-[150px] rounded-xl bg-white py-2 text-ink shadow-lg">
                    {(["INR", "USD"] as const).map((c) => (
                      <button key={c} onClick={() => { setCurrency(c); setCur(false); }}
                        className={`block w-full px-4 py-2 text-left text-[14px] hover:bg-stone ${c === currency ? "font-medium" : ""}`}>{c}</button>
                    ))}
                  </div>
                )}
              </div>
              <Link href="/pages/contact" aria-label="Account" className={`hidden sm:block ${solid ? "text-maroon" : ""}`}><Icon d={icons.user} /></Link>
              <Link href="/wishlist" aria-label="Wishlist" className={`relative ${solid ? "text-maroon" : ""}`}>
                <Icon d={icons.heart} />
                {wishlist.length > 0 && <Badge n={wishlist.length} />}
              </Link>
              <button onClick={() => setCartOpen(true)} aria-label="Bag" className={`relative ${solid ? "text-maroon" : ""}`}>
                <Icon d={icons.bag} />
                {count > 0 && <Badge n={count} />}
              </button>
            </div>
          </div>
        </div>

        {mm && t && (
          <div className="absolute inset-x-0 hidden bg-paper/95 text-ink shadow-lg backdrop-blur lg:block">
            <div className="mx-6 flex gap-10 border-b border-ink/15 pt-3">
              {mm.tabs.map((x, i) => (
                <button key={x.name} onMouseEnter={() => setTab(i)} onClick={() => setTab(i)}
                  className={`border-b pb-2 text-[13px] ${x === t ? "border-maroon text-maroon" : "border-transparent"}`}>{x.name}</button>
              ))}
            </div>
            <div className="flex gap-6 px-6 py-6">
              <div className="flex">
                {t.cols.map(([h, links], ci) => (
                  <div key={h} className={`flex w-[222px] flex-col pr-6 ${ci > 0 ? "border-l border-ink/15 pl-6" : ""}`}>
                    <p className="mb-4 text-[13px] font-medium">{h}</p>
                    <ul className="space-y-[11px]">
                      {links.map((l) => <li key={l}><Link href={menuHref} onClick={() => setMenu(null)} className="text-[13px] text-ink/75 hover:text-maroon">{l}</Link></li>)}
                    </ul>
                    {ci === 0 && <Link href={menuHref} onClick={() => setMenu(null)} className="mt-auto pt-8 text-[13px] font-medium uppercase underline">{mm.shopAll}</Link>}
                  </div>
                ))}
              </div>
              <div className="ml-auto hidden gap-6 xl:flex">
                {t.cards.map(([label, seed]) => (
                  <Link key={label} href={menuHref} onClick={() => setMenu(null)} className="group relative h-[350px] w-[310px] overflow-hidden rounded-lg">
                    <Img seed={seed} w={620} h={700} className="transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-5 left-5 text-[24px] text-white uppercase">{label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
      {search && <SearchOverlay onClose={() => setSearch(false)} />}
      <CartDrawer />
      <MobileMenu open={mobile} onClose={() => setMobile(false)} />
    </>
  );
}

const Badge = ({ n }: { n: number }) => (
  <span className="absolute -top-1.5 -right-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[9px] text-white">{n}</span>
);
