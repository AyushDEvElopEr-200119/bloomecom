"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { videos } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.2 })
        .from(".hero-eyebrow", { opacity: 0, y: 16, duration: 0.8 })
        .from(".hero-line", { yPercent: 110, duration: 1.1, stagger: 0.12 }, "-=0.4")
        .from(".hero-sub", { opacity: 0, y: 16, duration: 0.8 }, "-=0.6")
        .fromTo(".hero-cta > *", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, "-=0.5");
      // Gentle parallax on scroll
      gsap.to(".hero-content", {
        yPercent: -25, opacity: 0, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-screen min-h-[600px] overflow-hidden bg-[#9a9d9c]">
      <video src={videos.hero} autoPlay muted loop playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover" />
      {/* Soft darkening on the left for text, and at the top for the header */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent md:bg-gradient-to-r md:from-black/60 md:via-black/25" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/35 to-transparent" />

      <div className="hero-content wrap absolute inset-0 flex flex-col justify-end pt-10 pb-20 md:justify-center md:pb-0 text-paper [text-shadow:0_2px_12px_rgba(0,0,0,0.35)]">
        <p className="hero-eyebrow text-[11px] font-bold tracking-[8px] uppercase">Step into</p>
        <h1 className="mt-5 font-serif font-normal leading-[1.02]">
          <span className="block overflow-hidden"><span className="hero-line block text-[32px] italic md:text-[44px]">The</span></span>
          <span className="block overflow-hidden pb-2"><span className="hero-line block text-[44px] md:text-[62px]">World <em>of</em> Bloom</span></span>
        </h1>
        <p className="hero-sub mt-3 max-w-[320px] text-[14px] font-light text-paper/90 md:max-w-none md:text-[15px]">Handcrafted ensembles crafted for every moment, from rituals to celebrations.</p>
        <div className="hero-cta mt-8 flex items-center gap-6 md:mt-12 md:gap-7">
          <Link href="/collections/all" className="bg-white px-[26px] py-[11px] text-[14px] font-medium tracking-[0.7px] text-ink uppercase shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-colors hover:bg-maroon hover:text-paper">Shop Apparel</Link>
          <Link href="/collections/home" className="border-b-2 border-paper pb-0.5 text-[14px] font-semibold tracking-[0.7px] text-paper uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">Shop Home</Link>
        </div>
      </div>
    </section>
  );
}
