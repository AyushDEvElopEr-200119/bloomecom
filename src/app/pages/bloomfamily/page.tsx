import Link from "next/link";
import { Img } from "@/components/ui";

const tiers = [
  ["Bronze", "On first purchase", ["Access to curated rewards"]],
  ["Silver", "₹20,000 annual spend", ["2% back in points", "Curated rewards"]],
  ["Gold", "₹50,000 annual spend", ["3% back in points", "Early collection previews", "Preview to sale"]],
  ["Platinum", "₹1,00,000 annual spend", ["5% back in points", "Early previews", "Shopping by appointment"]],
  ["Black", "₹2,00,000 annual spend", ["7% back in points", "All Platinum benefits", "Dedicated relationship manager"]],
] as const;

export default function BloomFamily() {
  return (
    <div className="bg-white text-ink">
      <header className="wrap flex h-[70px] items-center justify-between">
        <Link href="/" className="font-serif text-[30px] font-semibold text-maroon italic">bloom<span className="text-[16px] not-italic">family</span></Link>
        <nav className="hidden gap-10 text-[11px] tracking-[2px] uppercase md:flex"><a href="#">About</a><a href="#tiers">Rewards</a><Link href="/collections/all">Shopping</Link></nav>
        <a href="#" className="bg-maroon px-4 py-2 text-[11px] text-white uppercase">Join or Login</a>
      </header>

      <section className="relative h-[380px] md:h-[520px]">
        <Img seed="fam-hero" w={1800} h={900} />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute top-1/2 left-5 -translate-y-1/2 text-white md:left-20">
          <p className="font-serif text-[44px] leading-none md:text-[64px]">WELCOME</p>
          <p className="mt-2 font-serif text-[22px] tracking-[3px] uppercase">To Bloom Family</p>
          <a href="#" className="mt-6 inline-block bg-white px-5 py-2 text-[11px] text-ink uppercase">Join or Login</a>
        </div>
      </section>

      <p className="py-16 text-center text-[12px] tracking-[3px] uppercase">An exclusive membership program that<br /><span className="font-serif text-[22px] tracking-[4px]">opens up a world <em className="normal-case">of</em> rewards.</span></p>
      <div className="wrap grid grid-cols-3 gap-2 pb-12 md:gap-4 md:pb-16">{[1, 2, 3].map((n) => <div key={n} className="h-[120px] md:h-[220px]"><Img seed={`fam-p${n}`} w={500} h={440} /></div>)}</div>

      <section className="relative bg-stone py-16">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div className="h-[320px] md:h-[420px]"><Img seed="fam-1" w={700} h={840} /></div>
          <div className="bg-white p-6 shadow-sm md:p-10">
            <p className="font-serif text-[18px] leading-loose italic">Bloom Family is a close-knit circle of people who love India&apos;s craft heritage and share the values we hold dear.</p>
            <a href="#" className="mt-6 inline-block bg-maroon px-5 py-2 text-[11px] text-white uppercase">Join us</a>
          </div>
        </div>
      </section>

      <section className="mx-5 my-12 max-w-[1100px] bg-maroon px-5 py-8 md:mx-auto md:my-16 md:px-10 md:py-10 text-center text-white">
        <p className="text-[16px] tracking-[2px] uppercase md:text-[22px] md:tracking-[3px]">Becoming a member <em className="font-serif normal-case">is</em> super easy!</p>
        <p className="mt-2 font-serif text-[16px] italic">Sign up in store or online and start earning on your very first purchase.</p>
      </section>
      <div className="wrap grid gap-8 bg-stone py-12 text-center md:grid-cols-3">
        {[["Enroll", "Become a member and get access to exclusive in-store and online offers."], ["Earn", "Shop in store or online and earn points on every purchase."], ["Enjoy", "Spend your points on more shopping or with our reward partners."]].map(([t, d]) => (
          <div key={t}><p className="text-[22px] tracking-[3px] uppercase">{t}</p><p className="mx-auto mt-3 max-w-[240px] text-[11px] tracking-[1px] uppercase">{d}</p></div>
        ))}
      </div>

      <section id="tiers" className="wrap py-20">
        <h2 className="text-center font-serif text-[28px] tracking-[4px] uppercase md:text-[36px]">Tiers of Joy</h2>
        <p className="mx-auto mt-3 max-w-lg text-center font-serif text-[16px] italic">Unlock more privileges at every step of your journey with us.</p>
        <div data-stagger className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-5">
          {tiers.map(([t, req, perks]) => (
            <div key={t}>
              <p className="font-serif text-[22px] tracking-[4px] text-maroon uppercase">{t}</p>
              <p className="mt-2 text-[12px]">{req}</p>
              <ul className="mt-4 space-y-3 text-[12px] text-ink/70">{perks.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-maroon py-6 text-center text-[12px] text-paper">© 2026 Bloom · <Link href="/" className="underline">Back to store</Link></footer>
    </div>
  );
}
