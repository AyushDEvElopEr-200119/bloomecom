"use client";
/**
 * Global motion layer:
 *  - Lenis smooth scrolling, synced with GSAP ScrollTrigger
 *  - Declarative scroll animations via data attributes:
 *      data-reveal            fade + rise when entering viewport
 *      data-reveal="left|right|scale"
 *      data-stagger           children reveal one after another
 *      data-parallax="0.15"   image drifts while scrolling (speed factor)
 *      data-split             heading words rise from a mask
 *  Re-runs on every route change. Respects prefers-reduced-motion.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

export default function Motion() {
  const path = usePathname();

  // Smooth scroll — created once.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; };
  }, []);

  // Scroll animations — rebuilt per page.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: gsap.Context | undefined;
    // Small delay so the incoming route's DOM is mounted before we scan it.
    const start = setTimeout(() => { ctx = gsap.context(() => {
      const from: Record<string, gsap.TweenVars> = {
        up: { y: 60, opacity: 0 }, left: { x: -80, opacity: 0 }, right: { x: 80, opacity: 0 }, scale: { scale: 0.9, opacity: 0 },
      };

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          ...(from[el.dataset.reveal || "up"] ?? from.up),
          duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 50, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        if (!el.dataset.splitDone) {
          el.dataset.splitDone = "1";
          el.innerHTML = el.innerHTML
            .split(/(<br\s*\/?>)/)
            .map((part) => (part.startsWith("<br") ? part : part.replace(/(<[^>]+>[^<]*<\/[^>]+>|[^\s<]+)/g,
              '<span style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:0.08em"><span class="split-w" style="display:inline-block">$1</span></span>')))
            .join("");
        }
        gsap.from(el.querySelectorAll(".split-w"), {
          yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const s = parseFloat(el.dataset.parallax || "0.15");
        gsap.fromTo(el, { yPercent: -s * 50 }, {
          yPercent: s * 50, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }); }, 60);

    const t = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => { clearTimeout(start); clearTimeout(t); ctx?.revert(); };
  }, [path]);

  return null;
}
