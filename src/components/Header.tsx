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
    <Link href="/" className={`block shrink-0 whitespace-nowrap leading-none ${dark ? "text-accent" : ""}`}>
      <span className="relative mx-auto block w-fit font-serif text-[28px] font-semibold italic md:text-[36px]">
        bloom
        <svg className="absolute -top-1 -right-3 md:-right-4" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 22c0-6 2-10 8-14-1 7-4 11-8 14zm0 0C12 16 10 12 4 8c1 7 4 11 8 14zm0-6c-2-4-2-8 0-12 2 4 2 8 0 12z" /></svg>
      </span>
      <span className={`mt-1 block text-center text-[7px] tracking-[3px] uppercase md:text-[8px] ${dark ? "text-ink" : ""}`}>Celebrate India</span>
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

  // Perks bar: hidden past 260px, shown again back in the hero, auto-hides after 5s in the hero.
  const [inHero, setInHero] = useState(true);
  const [perksTimedOut, setPerksTimedOut] = useState(false);
  useEffect(() => {
    const on = () => setInHero(window.scrollY <= 260);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setPerksTimedOut(false);
    if (!inHero) return;
    const id = setTimeout(() => setPerksTimedOut(true), 5000);
    return () => clearTimeout(id);
  }, [inHero]);
  const showPerks = inHero && !perksTimedOut;
  const solid = !isHome || scrolled || menu !== null;
  const mm = menu ? megaMenu[menu] : null;
  const t = mm ? mm.tabs[Math.min(tab, mm.tabs.length - 1)] : null;
  const menuHref = navLinks.find((n) => n.label === menu)?.href ?? "/collections/all";

  return (
    <>
      <header className={`${isHome ? "fixed" : "sticky"} inset-x-0 top-0 z-40`} onMouseLeave={() => setMenu(null)}>
        <PerksBar show={showPerks} />
        <div className={`transition-all duration-300 ${solid ? "bg-white text-ink shadow-[0_8px_30px_-12px_rgba(120,60,20,0.18)]" : "bg-transparent text-paper"}`}>
          <div className="wrap flex h-[60px] items-center gap-3 md:h-[76px] lg:gap-4 xl:gap-5">
            <button onClick={() => setMobile(true)} aria-label="Open menu" className="-ml-1 p-1 lg:hidden"><Icon d="M4 7h16M4 12h16M4 17h16" /></button>
            <Logo dark={solid} />
            <span className={`hidden h-10 w-px lg:block ${solid ? "bg-ink/15" : "bg-white/30"}`} />
            <nav className="hidden h-full items-center gap-1 lg:flex">
              {navLinks.map((l) => {
                const active = menu === l.label;
                return (
                  <Link key={l.label} href={l.href}
                    onMouseEnter={() => { setMenu(megaMenu[l.label] ? l.label : null); setTab(0); }}
                    className={`flex items-center gap-1 rounded-full whitespace-nowrap px-2.5 py-2 text-[14px] xl:text-[15px] capitalize transition 2xl:px-4 ${active ? (solid ? "bg-accent-soft text-accent" : "bg-white/20") : "hover:text-accent"}`}>
                    {l.label.toLowerCase()}
                    {active && megaMenu[l.label] && <Icon d="M6 9l6 6 6-6" size={16} />}
                  </Link>
                );
              })}
            </nav>
            <div className="ml-auto flex items-center shrink-0 gap-4 md:gap-5">
              <button onClick={() => setSearch(true)} aria-label="Search"
                className={`flex items-center gap-3 rounded-full text-[14px] transition xl:w-[210px] 2xl:w-[300px] xl:px-4 xl:py-3 ${solid ? "text-ink/50 xl:bg-accent-soft xl:hover:bg-[#fbe6d6]" : "xl:bg-white/15 xl:backdrop-blur"}`}>
                <Icon d={icons.search} size={20} /><span className="hidden truncate xl:inline">Search for products, categories...</span>
              </button>
              <div className="relative hidden md:block">
                <button onClick={() => setCur((c) => !c)} className="flex items-center gap-1 text-[15px]">{currency}<Icon d="M6 9l6 6 6-6" size={15} /></button>
                {cur && (
                  <div className="absolute top-9 -left-4 w-[150px] rounded-xl bg-white py-2 text-ink shadow-lg">
                    {(["INR", "USD"] as const).map((c) => (
                      <button key={c} onClick={() => { setCurrency(c); setCur(false); }}
                        className={`block w-full px-4 py-2 text-left text-[14px] hover:bg-accent-soft ${c === currency ? "font-medium text-accent" : ""}`}>{c}</button>
                    ))}
                  </div>
                )}
              </div>
              <Link href="/pages/contact" aria-label="Account" className="hidden hover:text-accent sm:block"><Icon d={icons.user} size={24} /></Link>
              <Link href="/wishlist" aria-label="Wishlist" className="relative hover:text-accent">
                <Icon d={icons.heart} size={24} />
                {wishlist.length > 0 && <Badge n={wishlist.length} />}
              </Link>
              <button onClick={() => setCartOpen(true)} aria-label="Bag" className="relative hover:text-accent">
                <Icon d={icons.bag} size={24} />
                {count > 0 && <Badge n={count} />}
              </button>
            </div>
          </div>
        </div>

        {mm && t && (
          <div className="absolute inset-x-0 hidden max-h-[calc(100vh-120px)] overflow-y-auto overflow-x-hidden bg-white text-ink shadow-lg lg:block">
            <div className="mx-6 flex gap-10 border-b border-ink/15 pt-3">
              {mm.tabs.map((x, i) => (
                <button key={x.name} onMouseEnter={() => setTab(i)} onClick={() => setTab(i)}
                  className={`border-b pb-2 text-[13px] ${x === t ? "border-maroon text-maroon" : "border-transparent"}`}>{x.name}</button>
              ))}
            </div>
            <div className="flex gap-6 px-6 py-6 min-w-0">
              <div className="flex">
                {t.cols.map(([h, links], ci) => (
                  <div key={h} className={`flex w-[200px] shrink-0 xl:w-[222px] flex-col pr-6 ${ci > 0 ? "border-l border-ink/15 pl-6" : ""}`}>
                    <p className="mb-4 text-[13px] font-medium">{h}</p>
                    <ul className="space-y-[11px]">
                      {links.map((l) => <li key={l}><Link href={menuHref} onClick={() => setMenu(null)} className="text-[13px] text-ink/75 hover:text-maroon">{l}</Link></li>)}
                    </ul>
                    {ci === 0 && <Link href={menuHref} onClick={() => setMenu(null)} className="mt-auto pt-8 text-[13px] font-medium uppercase underline">{mm.shopAll}</Link>}
                  </div>
                ))}
              </div>
              <div className="ml-auto hidden min-w-0 flex-1 justify-end gap-5 xl:flex">
                {t.cards.map(([label, seed]) => (
                  <Link key={label} href={menuHref} onClick={() => setMenu(null)} className="group relative aspect-[4/5] max-h-[350px] w-full max-w-[280px] min-w-0 overflow-hidden rounded-lg">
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
  <span className="absolute -top-1.5 -right-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] font-medium text-white ring-2 ring-white">{n}</span>
);

const perks = [
  ["M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01", "Free Shipping on Orders Above ₹999"],
  ["M4 12a8 8 0 1 0 3-6.2M4 4v4h4M12 8v4l3 2", "Easy 7-Day Returns"],
  ["M12 3l2.5 2 3-.5.5 3 2 2.5-2 2.5-.5 3-3-.5L12 21l-2.5-2-3 .5-.5-3-2-2.5 2-2.5.5-3 3 .5zM9 12l2 2 4-4", "100% Authentic Products"],
  ["M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0", "Exclusive Offers & Gifting"],
];

function PerksBar({ show }: { show: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % perks.length), 3500);
    return () => clearInterval(id);
  }, []);
  const go = (d: number) => setI((n) => (n + d + perks.length) % perks.length);
  return (
    <div aria-hidden={!show} className={`grid overflow-hidden bg-accent-soft text-ink transition-[grid-template-rows,opacity] duration-500 ease-out ${show ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
      <div className="min-h-0">
      <div className="wrap flex h-9 items-center gap-4 text-[12px] md:h-10 md:text-[13px]">
        <ul className="hidden flex-1 items-center justify-around lg:flex">
          {perks.map(([d, label], k) => (
            <li key={label} className="flex items-center gap-2">
              {k > 0 && <span className="mr-6 h-4 w-px bg-ink/20 xl:mr-10" />}
              <span className="text-accent"><Icon d={d} size={18} /></span>{label}
            </li>
          ))}
        </ul>
        <p className="flex flex-1 items-center justify-center gap-2 lg:hidden">
          <span className="text-accent"><Icon d={perks[i][0]} size={16} /></span>{perks[i][1]}
        </p>
        <div className="flex items-center gap-1.5 text-ink/60">
          <button onClick={() => go(-1)} aria-label="Previous"><Icon d="M15 6l-6 6 6 6" size={14} /></button>
          {perks.map((_, k) => <span key={k} className={`h-1.5 w-1.5 rounded-full transition ${k === i ? "bg-accent" : "bg-accent/35"}`} />)}
          <button onClick={() => go(1)} aria-label="Next"><Icon d="M9 6l6 6-6 6" size={14} /></button>
        </div>
      </div>
      </div>
    </div>
  );
}
