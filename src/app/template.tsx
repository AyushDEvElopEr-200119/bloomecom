"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Fades each page in on navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Opacity only: a transform here would break position:fixed children (header, drawers).
    gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" });
  }, []);
  return <div ref={ref}>{children}</div>;
}
