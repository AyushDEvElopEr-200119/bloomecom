import Link from "next/link";
import { Img } from "@/components/ui";

const nav = ["Designed for Impact", "Experiences", "Style Guide", "Events"];
const posts = [
  ["Style Guide", "Festive Gifting Ideas for Every Budget"], ["Style Guide", "What to Wear for a Garba Night"],
  ["Style Guide", "A Saree for Every Day of the Festival"], ["Experiences", "Nine Colours, Nine Nights"],
  ["Experiences", "Jaipur Beyond the Postcards"], ["Style Guide", "Easy Co-ord Sets for Summer"],
];
const more = [
  ["Style Guide", "5 Ways to Drape a Dupatta"], ["Style Guide", "Two Weaves, Compared: Chanderi and Jamdani"],
  ["Style Guide", "Choosing the Right Saree Fabric"], ["Style Guide", "Cotton Care: 5 Simple Tips"],
  ["Food", "Healthy Snacks for Tea Time"], ["Style Guide", "Easy Shirts Every Man Should Own"],
];

const Tag = ({ t }: { t: string }) => <p className="text-[9px] tracking-[2px] text-maroon uppercase">{t}</p>;

export default function Blog() {
  return (
    <div className="bg-white text-ink">
      <div className="flex items-center justify-between bg-white px-6 py-1.5 text-[10px] uppercase"><span>Bloom Journal</span><Link href="/" className="bg-maroon px-3 py-1 text-white">Shop Online</Link></div>
      <header className="border-b border-ink/10 py-4 text-center">
        <Link href="/blog" className="font-serif text-[44px] font-semibold text-maroon italic">bloom</Link>
        <nav className="no-scrollbar mt-3 flex justify-start gap-6 overflow-x-auto px-4 whitespace-nowrap md:justify-center md:gap-10 border-t border-ink/10 pt-3 text-[11px] tracking-[1px] uppercase">{nav.map((n) => <a key={n} href="#">{n}</a>)}</nav>
      </header>

      <div className="wrap grid gap-8 py-10 lg:grid-cols-[1fr_2fr_1fr]">
        <div className="space-y-6">
          <div className="h-[160px]"><Img seed="b-l1" w={400} h={320} /></div>
          <Tag t="Experiences" /><p className="font-serif text-[20px] leading-tight">The Story Behind a Festival Tradition</p>
          <p className="border-t border-ink/10 pt-4 font-serif text-[18px]">What&apos;s in a Button?</p>
        </div>
        <div className="border border-ink/10 p-4 text-center">
          <div className="h-[260px]"><Img seed="b-hero" w={800} h={520} /></div>
          <Tag t="Designed for Impact" />
          <p className="mt-2 font-serif text-[34px]">The Warp and Weft of Handloom</p>
          <p className="mx-auto mt-2 max-w-md text-[12px] text-ink/70">How handloom weaving shapes the cloth — and the communities — behind every piece.</p>
        </div>
        <div className="space-y-6">
          <div className="bg-maroon p-6 text-center text-[12px] text-paper">
            <p className="tracking-[2px] uppercase">Our Vision</p>
            <p className="mt-4 italic">&ldquo;To celebrate India&apos;s crafts and share them with the world.&rdquo;</p>
          </div>
          <p className="font-serif text-[18px] italic">Follow us for fresh daily content</p>
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center gap-6 bg-stone py-6">
        <p className="font-serif text-[24px]">Newsletter</p>
        <input placeholder="Your email address" className="flex-1 border border-ink/15 bg-white px-3 py-2 text-[13px]" />
        <button className="bg-ink px-6 py-2 text-[11px] text-white uppercase">Sign up now</button>
      </div>

      <section className="wrap grid gap-6 py-12 lg:grid-cols-[220px_1fr]">
        <div className="bg-maroon p-6 font-serif text-[22px] leading-tight text-paper italic">Your trusted source for timely updates!</div>
        <div data-stagger className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {posts.map(([t, title], i) => (
            <a key={i} href="#"><div className="h-[150px]"><Img seed={`bp${i}`} w={400} h={300} /></div><div className="mt-2"><Tag t={t} /></div><p className="mt-1 font-serif text-[17px] leading-tight">{title}</p></a>
          ))}
        </div>
      </section>

      <p className="wrap bg-maroon py-5 text-center text-[13px] font-medium text-paper">&ldquo;Businesses should be a force for good in the world.&rdquo;</p>

      <section className="wrap space-y-10 py-14">
        <p className="inline-block bg-ink px-2 py-0.5 text-[10px] text-white uppercase">More Stories</p>
        {more.map(([t, title], i) => (
          <a key={i} href="#" className={`flex flex-col gap-4 md:flex-row md:items-center md:gap-8 ${i % 2 ? "md:flex-row-reverse" : ""}`}>
            <div className="h-[200px] w-full shrink-0 md:w-[340px]"><Img seed={`bm${i}`} w={680} h={400} /></div>
            <div><Tag t={t} /><p className="mt-2 font-serif text-[22px]">{title}</p><p className="mt-1 text-[10px] text-ink/50">3 min read</p></div>
          </a>
        ))}
        <p className="text-center text-[11px] tracking-[2px] uppercase">Show more</p>
      </section>

      <footer className="bg-maroon py-10 text-paper">
        <div className="wrap flex flex-wrap justify-between gap-8">
          <div><p className="font-serif text-[40px] font-semibold italic">bloom</p><p className="max-w-xs text-[11px]">Stories of craft, culture and the people who make Bloom.</p></div>
          <div className="text-[11px]"><p className="bg-white px-2 py-1 text-ink">Quick Links</p><div className="mt-3 flex gap-6">{nav.map((n) => <a key={n} href="#">{n}</a>)}</div></div>
        </div>
      </footer>
    </div>
  );
}
