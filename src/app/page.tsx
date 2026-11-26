import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TopPicks from "@/components/TopPicks";
import Carousel from "@/components/Carousel";
import ShopTheLook from "@/components/ShopTheLook";
import Hero from "@/components/Hero";
import FilmReveal from "@/components/FilmReveal";
import { CatTile, Eyebrow, Img, LinkBtn, SectionHead, SolidBtn } from "@/components/ui";
import { crafts, offers, pillars } from "@/lib/data";

const Leaf = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15zm0 0 8-8" />
  </svg>
);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1 — Hero (768px) */}
        <Hero />

        {/* 2 — Crafted with Purpose (339px) */}
        <section className="bg-forest text-paper">
          <div className="wrap flex h-[339px] flex-col justify-center">
            <h2 data-reveal className="font-serif text-[38px] font-medium">
              Crafted with Purpose <span className="ml-2 font-sans text-[18px] font-light uppercase">For you, for our planet</span>
            </h2>
            <div data-stagger className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-3">
                  <span className="mt-1"><Leaf /></span>
                  <div>
                    <p className="font-serif text-[20px]">{p.title}</p>
                    <p className="mt-1 max-w-[180px] text-[12px] font-light text-white">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3 — Shop by Category (628px): 276 | 276 | 2×2 of 134×176, gap 8 */}
        <section className="bg-paper py-20">
          <div className="wrap">
            <SectionHead title="Shop by Category" sub="Crafting every corner of your life" />
            <div data-stagger className="grid h-[360px] grid-cols-[2fr_2fr_1fr_1fr] grid-rows-2 gap-2">
              <CatTile seed="men" label="Men" className="row-span-2" />
              <CatTile seed="women" label="Women" className="row-span-2" />
              <CatTile seed="kids" label="Kids" />
              <CatTile seed="home" label="Home" />
              <CatTile seed="beauty" label="Beauty" />
              <CatTile seed="food" label="Food" />
            </div>
          </div>
        </section>

        {/* 4 — Craft Treasures (622px): cards 203×265 */}
        <section className="overflow-hidden bg-stone py-20">
          <div className="wrap">
            <Carousel head={
              <div>
                <h2 className="font-serif text-[38px] leading-[1.1] font-medium">Craft Treasures of India</h2>
                <p className="mt-2 text-[14px] font-light text-earth">Curated artisanal stories from every corner of India</p>
              </div>
            }>
              {crafts.map((c, i) => (
                <a key={c.title} href="#" className="group w-[203px] shrink-0 snap-start">
                  <div className="h-[265px] overflow-hidden"><Img seed={`craft${i}`} className="transition duration-700 group-hover:scale-105" /></div>
                  <p className="mt-4 text-[20px] leading-snug">{c.title}</p>
                  <p className="mt-2 text-[14px] font-medium uppercase">{c.cta}</p>
                </a>
              ))}
            </Carousel>
          </div>
        </section>

        <FilmReveal />

        {/* 5 — Bloom Home split (641px): 416×361 + 2×2 of 202×175 */}
        <section className="bg-paper py-20">
          <div className="wrap">
            <SectionHead title="bloomHOME" sub="Play with limitless possibilities" />
            <div data-stagger className="grid h-[361px] grid-cols-[2fr_1fr_1fr] grid-rows-2 gap-3">
              <CatTile seed="cushions" label="Cushions" className="row-span-2" />
              <CatTile seed="bed" label="Bed Linen" />
              <CatTile seed="table" label="Tableware" />
              <CatTile seed="tlinen" label="Table Linen & Accessories" />
              <CatTile seed="lamp" label="Lighting" />
            </div>
          </div>
        </section>

        {/* 6 — Sale banner (500px) */}
        <section className="relative h-[500px] overflow-hidden">
          <div data-parallax="0.3" className="absolute -inset-y-[15%] inset-x-0"><Img seed="sale" w={1920} h={800} /></div>
          <div className="absolute inset-0 bg-ink/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-paper">
            <Eyebrow className="text-bone">Limited Time Offer</Eyebrow>
            <h2 data-split className="mt-4 font-serif text-[72px] leading-none italic">bloomfest SALE</h2>
            <p className="mt-3 text-[18px] font-light tracking-[4px] uppercase">Up to 50% off</p>
            <div className="mt-10 flex gap-3">
              {["Women", "Men", "Kids", "Home"].map((c) => (
                <a key={c} href="#" className="border border-paper/60 px-6 py-2 text-[14px] tracking-[0.56px] backdrop-blur-sm hover:bg-paper hover:text-ink">{c}</a>
              ))}
            </div>
            <p className="mt-6 text-[12px] font-extralight">T&amp;C Apply</p>
          </div>
        </section>

        {/* 7 — Shop the Look (643px) */}
        <ShopTheLook />

        {/* 8 — Promo split (390px): 30% image | brown | 30% image */}
        <section className="grid h-[390px] grid-cols-[3fr_4fr_3fr] bg-clay text-paper">
          <Img seed="promo1" w={600} h={780} />
          <div data-reveal="scale" className="flex flex-col items-center justify-center px-8 text-center">
            <p className="text-[16px] font-medium">Western Layers</p>
            <h2 className="mt-3 leading-none uppercase">
              <span className="block text-[35px] font-thin">Never meant to</span>
              <span className="block font-serif text-[65px] font-light">Blend In</span>
            </h2>
            <p className="mt-4 max-w-xs text-[13px] font-light">Sharp layers built to stand apart this season.</p>
            <div className="mt-6 flex items-center gap-6">
              <SolidBtn>Shop Men</SolidBtn>
              <LinkBtn>Shop Women</LinkBtn>
            </div>
          </div>
          <Img seed="promo2" w={600} h={780} />
        </section>

        {/* 9 — Top Picks (739px) */}
        <TopPicks />

        {/* 10 — Gifting hero (452px): 40% olive | 60% image */}
        <section className="grid h-[452px] grid-cols-[2fr_3fr] bg-olive text-bone">
          <div data-reveal="left" className="flex flex-col justify-center pr-10 pl-20">
            <Eyebrow>Thoughtfully chosen</Eyebrow>
            <h2 className="mt-4 font-serif text-[48px] leading-[1.05] text-paper"><em>The Craft</em><br />of Gifting</h2>
            <p className="mt-4 max-w-xs text-[14px] font-light text-bone/80">Celebrate meaningful moments with handcrafted gifts they will treasure.</p>
            <div className="mt-8"><SolidBtn>View gift ideas</SolidBtn></div>
          </div>
          <Img seed="gift" w={1200} h={900} />
        </section>

        {/* 11 — Offers marquee */}
        <section className="overflow-hidden bg-maroon py-5 text-bone">
          <div className="marquee flex w-max gap-10 text-[14px] font-light whitespace-nowrap">
            {[...offers, ...offers].map((o, i) => (
              <span key={i} className="flex items-center gap-10">{o}<span>•</span></span>
            ))}
          </div>
        </section>

        {/* 12 — Curated offers (707px) */}
        <section className="bg-paper py-20">
          <div data-stagger className="wrap grid h-[547px] grid-cols-3 grid-rows-[342px_1fr] gap-4">
            <a href="#" className="group relative row-span-2 overflow-hidden">
              <Img seed="rewards" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-[10px] tracking-[4px] uppercase">Rewards</p>
                <p className="mt-2 text-[22px] font-light">Bloom Loyalty Club</p>
                <span className="mt-4 inline-block bg-ink px-5 py-2.5 text-[13px] font-medium text-paper uppercase">Join us</span>
              </div>
            </a>
            <div className="flex flex-col items-start justify-center bg-stone p-8">
              <div className="mb-5 grid h-[118px] w-[80px] place-items-center border border-maroon font-serif text-3xl text-maroon italic">b</div>
              <Eyebrow className="text-maroon">Concierge</Eyebrow>
              <p className="mt-3 font-serif text-[34px] leading-[1.05] uppercase">Services,<br />Support,<br />Solutions</p>
              <span className="mt-5 inline-block bg-ink px-5 py-2.5 text-[13px] font-medium tracking-[0.7px] text-paper uppercase">View all</span>
            </div>
            <OfferTile seed="giftcard" tag="Gifts" title="The Gift of Choice" cta="Buy a gift card" />
            <OfferTile seed="interior" tag="Services" title="Interior Design Studio" cta="Book now" />
            <OfferTile seed="bespoke" tag="Services" title="Bespoke Kurtas" cta="Order now" />
          </div>
        </section>

        {/* 13 — Trending on Insta (954px): reels 411×731 */}
        <section className="overflow-hidden bg-stone py-20">
          <div className="wrap">
            <Carousel gap={22} head={
              <div>
                <h2 className="font-serif text-[38px] leading-[1.1] font-medium">Trending on Insta</h2>
                <p className="mt-2 text-[14px] font-light text-ink/65">@bloomofficial</p>
              </div>
            }>
              {[112, 94, 62, 300, 211, 276].map((v, i) => (
                <a key={i} href="#" className="relative h-[731px] w-[411px] shrink-0 snap-start overflow-hidden">
                  <Img seed={`ig${i}`} w={540} h={960} />
                  <span className="absolute top-3 right-3 flex items-center gap-1 rounded bg-black/50 px-2 py-0.5 text-[15px] text-white">▶ {v}</span>
                </a>
              ))}
            </Carousel>
          </div>
        </section>

        {/* 14 — Brand story (638px) */}
        <section className="bg-white">
          <div className="wrap grid h-[638px] grid-cols-[1.2fr_1fr] items-center gap-16">
            <div>
              <Eyebrow className="font-medium text-maroon">Since 2026</Eyebrow>
              <h2 data-split className="mt-5 leading-[1.1]">
                <span className="block text-[40px] font-extralight text-black">Rooted in Craft.</span>
                <span className="block font-serif text-[48px] italic">Designed for Impact.</span>
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-relaxed font-light text-earth">
                We partner directly with artisan communities across India, keeping heritage techniques alive and
                bringing their work into modern homes and wardrobes.
              </p>
              <div data-stagger className="mt-10 flex gap-12">
                {[["5,000+", "Artisans Empowered"], ["100+", "Craft Clusters"], ["20", "States"]].map(([n, l]) => (
                  <div key={l}>
                    <p className="font-serif text-[36px] text-ink/80">{n}</p>
                    <p className="text-[13px] font-light text-earth">{l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10"><SolidBtn tone="maroon">Read Our Story</SolidBtn></div>
            </div>
            <div data-reveal="right" className="relative h-[500px]">
              <div className="absolute inset-y-0 right-0 w-[304px]"><Img seed="impact" w={600} h={1000} /></div>
              <div className="absolute bottom-10 left-0 h-[220px] w-[200px] border-8 border-white"><Img seed="impact2" w={400} h={440} /></div>
            </div>
          </div>
        </section>

        {/* 15 — Newsletter (246px) */}
        <section className="bg-maroon text-paper">
          <div className="wrap grid h-[246px] items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-[38px]">Stay in the Story</h2>
              <p className="mt-2 text-[13px] font-light text-paper/75">New collections, artisan stories and seasonal edits — straight to your inbox.</p>
              <div className="mt-5 flex flex-wrap gap-6">
                {["New Collections", "Artisan Stories", "Seasonal Edits", "Offers"].map((t) => (
                  <span key={t} className="text-[10px] tracking-[4px] text-bone/60 uppercase">{t}</span>
                ))}
              </div>
            </div>
            <form className="w-full">
              <div className="flex border-b border-paper/50">
                <input type="email" placeholder="Enter your email address" className="flex-1 bg-transparent py-3 text-[14px] placeholder:text-paper/50 outline-none" />
                <button className="text-[13px] font-medium tracking-[2px] uppercase">Subscribe</button>
              </div>
              <p className="mt-3 text-[10px] font-light text-bone">We respect your inbox — unsubscribe anytime.</p>
            </form>
          </div>
        </section>

        {/* 16 — SEO content (360px) */}
        <section className="bg-paper py-14">
          <div className="wrap grid gap-12 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4">
              <p className="text-[18px]">Celebrate the Diversity of India and Make Online Shopping Effortless with Bloom</p>
              <p className="text-[12px] leading-relaxed font-light">
                At Bloom, we bring together handcrafted clothing, home décor and wellness products made by artisan
                communities across the country. Every purchase supports traditional craft and fair livelihoods.
              </p>
              <p className="text-[18px]">Define your Style Statement</p>
              <p className="text-[12px] leading-relaxed font-light">
                Explore our women&apos;s, men&apos;s and kids&apos; collections — kurtas, sarees, shirts, jackets and festive sets
                in natural fabrics and timeless silhouettes.
              </p>
            </div>
            <div className="bg-stone p-6">
              <p className="mb-4 text-[18px]">Popular Searches</p>
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-[12px] font-light">
                {["Kurtas for Women", "Cotton Sarees", "Men's Shirts", "Nehru Jackets", "Kids Ethnic Wear", "Bed Covers",
                  "Cushion Covers", "Dupattas", "Linen Shirts", "Festive Wear", "Home Décor", "Gift Hampers"].map((s, i) => (
                  <a key={s} href="#" className="hover:text-maroon">{s}{i < 11 && <span className="ml-3 text-[#d3d3d3]">|</span>}</a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function OfferTile({ seed, tag, title, cta }: { seed: string; tag: string; title: string; cta: string }) {
  return (
    <a href="#" className="group relative overflow-hidden">
      <Img seed={seed} className="transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <span className="absolute top-4 left-4 bg-paper px-2 py-1 text-[10px] tracking-[4px] text-ink uppercase">{tag}</span>
      <div className="absolute bottom-5 left-5 text-white">
        <p className="text-[22px] font-light">{title}</p>
        <span className="mt-3 inline-block bg-ink px-4 py-2 text-[13px] font-medium text-paper uppercase">{cta}</span>
      </div>
    </a>
  );
}
