import { img } from "@/lib/data";

export function Img({ seed, w = 800, h = 1000, className = "" }: { seed: string; w?: number; h?: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={img(seed, w, h)} alt="" className={`h-full w-full object-cover ${className}`} />;
}

export function SectionHead({ title, sub, cta = "View All", dark }: { title: string; sub?: string; cta?: string | null; dark?: boolean }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 md:mb-10">
      <div>
        <h2 data-split className={`font-serif text-[28px] leading-[1.1] md:text-[38px] font-medium ${dark ? "text-paper" : "text-[#1f1e1b]"}`}>{title}</h2>
        {sub && <p className="mt-2 text-[14px] font-light text-ink/65">{sub}</p>}
      </div>
      {cta && <OutlineBtn>{cta}</OutlineBtn>}
    </div>
  );
}

export function OutlineBtn({ children }: { children: React.ReactNode }) {
  return (
    <a href="#" className="shrink-0 border border-ink px-3 py-2 text-[11px] md:px-5 md:py-2.5 md:text-[13px] font-medium tracking-[0.7px] text-ink uppercase transition hover:bg-ink hover:text-paper">
      {children}
    </a>
  );
}

export function SolidBtn({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" | "maroon" }) {
  const cls = tone === "light" ? "bg-paper text-ink" : tone === "dark" ? "bg-ink text-paper" : "bg-maroon text-paper";
  return <a href="#" className={`inline-block px-6 py-3 text-[13px] font-medium tracking-[0.7px] uppercase ${cls}`}>{children}</a>;
}

export function LinkBtn({ children }: { children: React.ReactNode }) {
  return <a href="#" className="inline-block border-b border-current pb-0.5 text-[13px] font-medium tracking-[0.7px] text-paper uppercase">{children}</a>;
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[10px] tracking-[8px] uppercase ${className}`}>{children}</p>;
}

/** Image tile with a large thin uppercase label + EXPLORE, as in the category grids. */
export function CatTile({ seed, label, className = "" }: { seed: string; label: string; className?: string }) {
  return (
    <a href="#" className={`group relative block overflow-hidden ${className}`}>
      <Img seed={seed} className="transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
      <div className="absolute bottom-3 left-3 text-white md:bottom-5 md:left-5">
        <p className="text-[18px] leading-tight font-extralight uppercase md:text-[24px]">{label}</p>
        <p className="mt-1 text-[12px] font-medium tracking-[0.48px] text-bone uppercase opacity-90">Explore</p>
      </div>
    </a>
  );
}
