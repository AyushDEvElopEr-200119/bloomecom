"use client";
import { useRef } from "react";
import Shell from "@/components/Shell";
import { Img } from "@/components/ui";

const legacy = ["2026", "2027", "2028", "2029", "2030"];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * 350, behavior: "smooth" });
  return (
    <Shell>
      <div className="wrap pt-6 pb-24 text-[13px] leading-relaxed">
        <h1 className="font-serif text-[36px]">About Us.</h1>
        <p className="mt-5">Bloom brings handcrafted products made with traditional techniques to modern homes.</p>
        <p>We work directly with craft communities, creating steady livelihoods and keeping India&apos;s craft traditions alive.</p>
        <p>Our products are natural, craft-based, contemporary and affordable.</p>

        <div className="relative mt-8">
          <div className="absolute inset-x-0 top-0 h-[243px] bg-maroon" />
          <div className="relative px-4 pt-6 md:px-7 md:pt-8">
            <h2 className="font-serif text-[32px] text-paper">Our legacy</h2>
            <div ref={ref} className="no-scrollbar mt-4 flex gap-4 overflow-x-auto">
              {legacy.map((y, i) => (
                <div key={y} className="relative h-[240px] w-[240px] shrink-0 md:h-[330px] md:w-[330px]">
                  <Img seed={`legacy${i}`} w={660} h={660} />
                  <span className="absolute bottom-0 left-4 rounded-t-full bg-maroon px-6 pt-2 font-serif text-[36px] text-paper">{y}</span>
                </div>
              ))}
            </div>
            <button onClick={() => go(-1)} className="absolute top-[215px] left-4 grid h-9 w-9 place-items-center bg-white shadow">‹</button>
            <button onClick={() => go(1)} className="absolute top-[215px] right-4 grid h-9 w-9 place-items-center bg-ink text-white">›</button>
          </div>
        </div>

        <h3 className="mt-10 text-[14px] font-medium">The Vision</h3>
        <p className="mt-3">To celebrate India&apos;s crafts and share them with people everywhere.</p>
        <h3 className="mt-8 text-[14px] font-medium">The Mission</h3>
        <p className="mt-3">To build a responsible, growing business that supports artisans, delights customers and protects the environment.</p>
        <h3 className="mt-8 text-[14px] font-medium">Values &amp; Guiding Principles</h3>
        <ul className="mt-3 list-none space-y-1">
          <li>Fair and long-term partnerships with the people who make our products.</li>
          <li>Honest quality and genuine value for our customers.</li>
          <li>Original design rooted in traditional knowledge.</li>
          <li>Care for the planet in how we source, make and ship.</li>
        </ul>
        <h3 className="mt-8 text-[14px] font-medium uppercase">Bloom</h3>
        <p className="mt-3">Registered office: your company address here.<br />Email: {"hello@bloom.example"}</p>
      </div>
    </Shell>
  );
}
