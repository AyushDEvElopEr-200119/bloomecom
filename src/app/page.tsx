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

const h2 = "font-serif text-[28px] leading-[1.1] font-medium md:text-[38px]";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />

        {/* Crafted with Purpose */}
        <section className="bg-forest text-paper">
          <div className="wrap flex flex-col justify-center py-12 lg:h-[339px] lg:py-0">
            <h2 data-reveal className="font-serif text-[28px] font-medium md:text-[38px]">
              Crafted with Purpose <span className="block font-sans text-[14px] font-light uppercase md:ml-2 md:inline md:text-[18px]">For you, for our planet</span>
            </h2>
            <div data-stagger className="mt-8 grid grid-cols-2 gap-6 md:mt-12 md:gap-8 lg:grid-cols-4">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-3">
                  <span className="mt-1"><Leaf /></span>
                  <div>
                    <p className="font-serif text-[18px] md:text-[20px]">{p.title}</p>
                    <p className="mt-1 max-w-[180px] text-[12px] font-light text-white">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="bg-paper py-12 md:py-20">
          <div className="wrap">
            <SectionHead title="Shop by Category" sub="Crafting every corner of your life" />
            <div data-stagger className="grid grid-cols-2 gap-2 md:h-[360px] md:grid-cols-[2fr_2fr_1fr_1fr] md:grid-rows-2">
              <CatTile seed="men" label="Men" className="aspect-[3/4] md:row-span-2 md:aspect-auto" />
              <CatTile seed="women" label="Women" className="aspect-[3/4] md:row-span-2 md:aspect-auto" />
              {["Kids", "Home", "Beauty", "Food"].map((c) => (
                <CatTile key={c} seed={c.toLowerCase()} label={c} className="aspect-square md:aspect-auto" />
              ))}
            </div>
          </div>
        </section>

        {/* Craft Treasures */}
        <section className="overflow-hidden bg-stone py-12 md:py-20">
          <div className="wrap">
            <Carousel head={
              <div>
                <h2 className={h2}>Craft Treasures of India</h2>
                <p className="mt-2 text-[14px] font-light text-earth">Curated artisanal stories from every corner of India</p>
              </div>
            }>
              {crafts.map((c, i) => (
                <a key={c.title} href="#" className="group w-[160px] shrink-0 snap-start md:w-[203px]">
                  <div className="h-[210px] overflow-hidden md:h-[265px]"><Img seed={`craft${i}`} className="transition duration-700 group-hover:scale-105" /></div>
                  <p className="mt-3 text-[16px] leading-snug md:mt-4 md:text-[20px]">{c.title}</p>
                  <p className="mt-2 text-[12px] font-medium uppercase md:text-[14px]">{c.cta}</p>
                </a>
              ))}
            </Carousel>
          </div>
        </section>

        <FilmReveal />

        {/* Bloom Home */}
        <section className="bg-paper py-12 md:py-20">
          <div className="wrap">
            <SectionHead title="bloomHOME" sub="Play with limitless possibilities" />
            <div data-stagger className="grid grid-cols-2 gap-2 md:h-[361px] md:grid-cols-[2fr_1fr_1fr] md:grid-rows-2 md:gap-3">
              <CatTile seed="cushions" label="Cushions" className="col-span-2 aspect-[4/3] md:col-span-1 md:row-span-2 md:aspect-auto" />
              {[["bed", "Bed Linen"], ["table", "Tableware"], ["tlinen", "Table Linen"], ["lamp", "Lighting"]].map(([s, l]) => (
                <CatTile key={s} seed={s} label={l} className="aspect-square md:aspect-auto" />
              ))}
            </div>
          </div>
        </section>

        {/* Sale banner */}
        <section className="relative h-[420px] overflow-hidden md:h-[500px]">
          <div data-parallax="0.3" className="absolute -inset-y-[15%] inset-x-0"><Img seed="sale" w={1920} h={800} /></div>
          <div className="absolute inset-0 bg-ink/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-paper">
            <Eyebrow className="text-bone">Limited Time Offer</Eyebrow>
            <h2 data-split className="mt-4 font-serif text-[44px] leading-none italic md:text-[72px]">bloomfest SALE</h2>
            <p className="mt-3 text-[14px] font-light tracking-[4px] uppercase md:text-[18px]">Up to 50% off</p>
            <div className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:flex">
              {["Women", "Men", "Kids", "Home"].map((c) => (
                <a key={c} href={`/collections/${c.toLowerCase()}`} className="border border-paper/60 px-6 py-2 text-[14px] tracking-[0.56px] backdrop-blur-sm hover:bg-paper hover:text-ink">{c}</a>
              ))}
            </div>
            <p className="mt-6 text-[12px] font-extralight">T&amp;C Apply</p>
          </div>
        </section>

        <ShopTheLook />

        {/* Promo split */}
        <section className="grid grid-cols-2 bg-clay text-paper md:h-[390px] md:grid-cols-[3fr_4fr_3fr]">
          <div className="aspect-[3/4] md:aspect-auto"><Img seed="promo1" w={600} h={780} /></div>
          <div data-reveal="scale" className="order-first col-span-2 flex flex-col items-center justify-center px-6 py-12 text-center md:order-none md:col-span-1 md:px-8 md:py-0">
            <p className="text-[14px] font-medium md:text-[16px]">Western Layers</p>
            <h2 className="mt-3 leading-none uppercase">
              <span className="block text-[26px] font-thin md:text-[35px]">Never meant to</span>
              <span className="block font-serif text-[48px] font-light md:text-[65px]">Blend In</span>
            </h2>
            <p className="mt-4 max-w-xs text-[13px] font-light">Sharp layers built to stand apart this season.</p>
            <div className="mt-6 flex items-center gap-6">
              <SolidBtn>Shop Men</SolidBtn>
              <LinkBtn>Shop Women</LinkBtn>
            </div>
          </div>
          <div className="aspect-[3/4] md:aspect-auto"><Img seed="promo2" w={600} h={780} /></div>
        </section>

        <TopPicks />

        {/* Gifting */}
        <section className="grid bg-olive text-bone md:h-[452px] md:grid-cols-[2fr_3fr]">
          <div data-reveal="left" className="flex flex-col justify-center px-5 py-12 md:py-0 md:pr-10 md:pl-10 lg:pl-20">
            <Eyebrow>Thoughtfully chosen</Eyebrow>
            <h2 className="mt-4 font-serif text-[36px] leading-[1.05] text-paper md:text-[48px]"><em>The Craft</em><br />of Gifting</h2>
            <p className="mt-4 max-w-xs text-[14px] font-light text-bone/80">Celebrate meaningful moments with handcrafted gifts they will treasure.</p>
            <div className="mt-8"><SolidBtn>View gift ideas</SolidBtn></div>
          </div>
          <div className="aspect-[4/3] md:aspect-auto"><Img seed="gift" w={1200} h={900} /></div>
        </section>

        {/* Offers marquee */}
        <section className="overflow-hidden bg-maroon py-4 text-bone md:py-5">
          <div className="marquee flex w-max gap-10 text-[13px] font-light whitespace-nowrap md:text-[14px]">
            {[...offers, ...offers].map((o, i) => (
              <span key={i} className="flex items-center gap-10">{o}<span>•</span></span>
            ))}
          </div>
        </section>

        {/* Curated offers */}
        <section className="bg-paper py-12 md:py-20">
          <div data-stagger className="wrap grid gap-3 sm:grid-cols-2 md:gap-4 lg:h-[547px] lg:grid-cols-3 lg:grid-rows-[342px_1fr]">
            <a href="#" className="group relative aspect-[4/5] overflow-hidden sm:row-span-2 sm:aspect-auto">
              <Img seed="rewards" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-[10px] tracking-[4px] uppercase">Rewards</p>
                <p className="mt-2 text-[22px] font-light">Bloom Loyalty Club</p>
                <span className="mt-4 inline-block bg-ink px-5 py-2.5 text-[13px] font-medium text-paper uppercase">Join us</span>
              </div>
            </a>
            <div className="flex flex-col items-start justify-center bg-stone p-6 md:p-8">
              <div className="mb-5 grid h-[90px] w-[62px] place-items-center border border-maroon font-serif text-3xl text-maroon italic md:h-[118px] md:w-[80px]">b</div>
              <Eyebrow className="text-maroon">Concierge</Eyebrow>
              <p className="mt-3 font-serif text-[28px] leading-[1.05] uppercase md:text-[34px]">Services,<br />Support,<br />Solutions</p>
              <span className="mt-5 inline-block bg-ink px-5 py-2.5 text-[13px] font-medium tracking-[0.7px] text-paper uppercase">View all</span>
            </div>
            <OfferTile seed="giftcard" tag="Gifts" title="The Gift of Choice" cta="Buy a gift card" />
            <OfferTile seed="interior" tag="Services" title="Interior Design Studio" cta="Book now" />
            <OfferTile seed="bespoke" tag="Services" title="Bespoke Kurtas" cta="Order now" />
          </div>
        </section>

        {/* Trending on Insta */}
        <section className="overflow-hidden bg-stone py-12 md:py-20">
          <div className="wrap">
            <Carousel gap={16} head={
              <div>
                <h2 className={h2}>Trending on Insta</h2>
                <p className="mt-2 text-[14px] font-light text-ink/65">@bloomofficial</p>
              </div>
            }>
              {[112, 94, 62, 300, 211, 276].map((v, i) => (
                <a key={i} href="#" className="relative aspect-[9/16] w-[62vw] max-w-[411px] shrink-0 snap-start overflow-hidden sm:w-[300px] lg:w-[411px]">
                  <Img seed={`ig${i}`} w={540} h={960} />
                  <span className="absolute top-3 right-3 flex items-center gap-1 rounded bg-black/50 px-2 py-0.5 text-[13px] text-white md:text-[15px]">▶ {v}</span>
                </a>
              ))}
            </Carousel>
          </div>
        </section>

        {/* Brand story */}
        <section className="bg-white">
          <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:gap-16 lg:h-[638px] lg:py-0">
            <div>
              <Eyebrow className="font-medium text-maroon">Since 2026</Eyebrow>
              <h2 data-split className="mt-5 leading-[1.1]">
                <span className="block text-[30px] font-extralight text-black md:text-[40px]">Rooted in Craft.</span>
                <span className="block font-serif text-[36px] italic md:text-[48px]">Designed for Impact.</span>
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-relaxed font-light text-earth">
                We partner directly with artisan communities across India, keeping heritage techniques alive and
                bringing their work into modern homes and wardrobes.
              </p>
              <div data-stagger className="mt-8 flex gap-6 md:mt-10 md:gap-12">
                {[["5,000+", "Artisans Empowered"], ["100+", "Craft Clusters"], ["20", "States"]].map(([n, l]) => (
                  <div key={l}>
                    <p className="font-serif text-[28px] text-ink/80 md:text-[36px]">{n}</p>
                    <p className="text-[12px] font-light text-earth md:text-[13px]">{l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 md:mt-10"><SolidBtn tone="maroon">Read Our Story</SolidBtn></div>
            </div>
            <div data-reveal="right" className="relative h-[380px] md:h-[500px]">
              <div className="absolute inset-y-0 right-0 w-[70%] max-w-[304px]"><Img seed="impact" w={600} h={1000} /></div>
              <div className="absolute bottom-8 left-0 h-[170px] w-[150px] border-8 border-white md:bottom-10 md:h-[220px] md:w-[200px]"><Img seed="impact2" w={400} h={440} /></div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="bg-maroon text-paper">
          <div className="wrap grid items-center gap-8 py-12 md:grid-cols-2 md:gap-10 lg:h-[246px] lg:py-0">
            <div>
              <h2 className="font-serif text-[30px] md:text-[38px]">Stay in the Story</h2>
              <p className="mt-2 text-[13px] font-light text-paper/75">New collections, artisan stories and seasonal edits — straight to your inbox.</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {["New Collections", "Artisan Stories", "Seasonal Edits", "Offers"].map((t) => (
                  <span key={t} className="text-[10px] tracking-[4px] text-bone/60 uppercase">{t}</span>
                ))}
              </div>
            </div>
            <form className="w-full">
              <div className="flex border-b border-paper/50">
                <input type="email" placeholder="Enter your email address" className="min-w-0 flex-1 bg-transparent py-3 text-[14px] placeholder:text-paper/50 outline-none" />
                <button className="text-[13px] font-medium tracking-[2px] uppercase">Subscribe</button>
              </div>
              <p className="mt-3 text-[10px] font-light text-bone">We respect your inbox — unsubscribe anytime.</p>
            </form>
          </div>
        </section>

        {/* SEO content */}
        <section className="bg-paper py-12 md:py-14">
          <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr] md:gap-12">
            <div className="space-y-4">
              <p className="text-[16px] md:text-[18px]">Celebrate the Diversity of India and Make Online Shopping Effortless with Bloom</p>
              <p className="text-[12px] leading-relaxed font-light">
                At Bloom, we bring together handcrafted clothing, home décor and wellness products made by artisan
                communities across the country. Every purchase supports traditional craft and fair livelihoods.
              </p>
              <p className="text-[16px] md:text-[18px]">Define your Style Statement</p>
              <p className="text-[12px] leading-relaxed font-light">
                Explore our women&apos;s, men&apos;s and kids&apos; collections — kurtas, sarees, shirts, jackets and festive sets
                in natural fabrics and timeless silhouettes.
              </p>
            </div>
            <div className="bg-stone p-6">
              <p className="mb-4 text-[16px] md:text-[18px]">Popular Searches</p>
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
    <a href="#" className="group relative aspect-[4/3] overflow-hidden lg:aspect-auto">
      <Img seed={seed} className="transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <span className="absolute top-4 left-4 bg-paper px-2 py-1 text-[10px] tracking-[4px] text-ink uppercase">{tag}</span>
      <div className="absolute bottom-5 left-5 text-white">
        <p className="text-[20px] font-light md:text-[22px]">{title}</p>
        <span className="mt-3 inline-block bg-ink px-4 py-2 text-[12px] font-medium text-paper uppercase md:text-[13px]">{cta}</span>
      </div>
    </a>
  );
}
