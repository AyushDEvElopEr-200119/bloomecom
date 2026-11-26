"use client";
import { useState } from "react";
import Shell from "@/components/Shell";
import { Img } from "@/components/ui";

const menu = ["Board of Directors", "Committees of the Board", "Corporate Governance", "Dividend", "Financial Information", "Policies", "Shareholders' Communication", "Statutory Notices", "Contact us", "In The News"];
const execs = [["Director Name", "Managing Director"], ["Director Name", "Executive Director"]];
const nonExecs = [["Director Name", "Independent Director"], ["Director Name", "Non-Executive Director"], ["Director Name", "Independent Director"], ["Director Name", "Non-Executive Director"], ["Director Name", "Nominee Director"]];

export default function Investors() {
  const [tab, setTab] = useState(menu[0]);
  return (
    <Shell crumb="Investor Relations">
      <div className="relative h-[258px] overflow-hidden bg-ink">
        <Img seed="investors" w={1600} h={500} className="opacity-60 grayscale" />
        <h1 className="absolute inset-0 grid place-items-center text-[56px] tracking-[0.25em] text-white uppercase md:text-[64px]">
          <span><span className="font-thin">Investor </span><span className="font-black">Relations</span></span>
        </h1>
      </div>
      <div className="mx-auto grid max-w-[1100px] gap-10 px-5 py-10 md:grid-cols-[290px_1fr]">
        <aside className="md:border-r md:border-ink/15 md:pr-4">
          {menu.map((m) => (
            <button key={m} onClick={() => setTab(m)} className={`block w-full border-b border-ink/20 py-3 text-left text-[14px] ${tab === m ? "font-medium" : "text-ink/80"}`}>{m}</button>
          ))}
        </aside>
        <section>
          <h2 className="font-serif text-[36px]">{tab}</h2>
          {tab === "Board of Directors" ? (
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              {[["Executive Directors", execs], ["Non-Executive / Independent Directors", nonExecs]].map(([h, list]) => (
                <div key={h as string}>
                  <p className="text-[14px] font-medium">{h as string}</p>
                  {(list as string[][]).map(([n, r], i) => (
                    <div key={i} className="border-b border-ink/10 py-3 text-[14px]"><p>{n}</p><p className="text-ink/70">{r}</p></div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-[14px] text-ink/70">Documents for this section will be published here.</p>
          )}
        </section>
      </div>
    </Shell>
  );
}
