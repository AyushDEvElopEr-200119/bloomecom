"use client";
import { useRef } from "react";

export function Arrows({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  return (
    <div className="flex gap-2">
      <button onClick={onPrev} aria-label="Previous" className="grid h-9 w-9 place-items-center bg-khaki text-ink">‹</button>
      <button onClick={onNext} aria-label="Next" className="grid h-9 w-9 place-items-center bg-ink text-paper">›</button>
    </div>
  );
}

/** Horizontal scroller with heading row + square arrow buttons on the right. */
export default function Carousel({ head, children, gap = 20 }: { head: React.ReactNode; children: React.ReactNode; gap?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <>
      <div className="mb-10 flex items-end justify-between gap-4">
        {head}
        <Arrows onPrev={() => go(-1)} onNext={() => go(1)} />
      </div>
      <div ref={ref} className="no-scrollbar -mr-20 flex snap-x overflow-x-auto pr-20" style={{ gap }}>
        {children}
      </div>
    </>
  );
}
