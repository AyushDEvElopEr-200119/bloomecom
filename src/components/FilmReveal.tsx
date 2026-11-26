"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { img, videos } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

/** Pinned section: a small video window grows to full screen as you scroll, with words sliding apart. */
export default function FilmReveal() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=120%", scrub: 1, pin: true },
      });
      tl.fromTo(".film-box", { width: window.innerWidth < 768 ? "70vw" : "34vw", height: "44vh", borderRadius: 24 }, { width: "100vw", height: "100vh", borderRadius: 0, ease: "power2.inOut" })
        .to(".film-l", { xPercent: -120, opacity: 0, ease: "power2.in" }, 0)
        .to(".film-r", { xPercent: 120, opacity: 0, ease: "power2.in" }, 0)
        .fromTo(".film-cap", { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 0.6);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative grid h-screen place-items-center overflow-hidden bg-paper">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-[4vw] font-serif text-[clamp(48px,9vw,150px)] leading-none text-ink">
        <span className="film-l">Made</span>
        <span className="film-r italic">slowly</span>
      </div>
      <div className="film-box relative h-[44vh] w-[34vw] overflow-hidden rounded-3xl">
        <video src={videos.film} poster={img("film", 1600, 900)} autoPlay muted loop playsInline className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/25" />
        <div className="film-cap absolute bottom-[10vh] left-1/2 w-full -translate-x-1/2 px-6 text-center text-paper opacity-0">
          <p className="text-[11px] tracking-[8px] uppercase">The Bloom Film</p>
          <p className="mt-4 font-serif text-[clamp(32px,4vw,60px)] leading-tight">Every thread carries a story</p>
        </div>
      </div>
    </section>
  );
}
