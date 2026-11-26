"use client";
import Link from "next/link";
import { useState } from "react";
import { inr, products } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Logo, Icon, icons } from "@/components/Header";
import { Img } from "@/components/ui";

const field = "w-full rounded-md border border-ink/15 bg-white px-3 py-3.5 text-[14px] outline-none focus:border-ink placeholder:text-ink/50";
const states = ["Andhra Pradesh", "Delhi", "Gujarat", "Karnataka", "Kerala", "Maharashtra", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal"];

export default function Checkout() {
  const { cart } = useStore();
  const [pay, setPay] = useState<"online" | "cod">("online");
  const [bill, setBill] = useState<"same" | "diff">("same");
  const [done, setDone] = useState(false);
  const lines = cart.map((c) => ({ ...c, p: products.find((p) => p.id === c.id)! })).filter((l) => l.p);
  const subtotal = lines.reduce((n, l) => n + l.p.price * l.qty, 0);

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex h-[76px] max-w-[980px] items-center justify-between px-5">
          <Logo dark />
          <Link href="/cart" aria-label="Bag"><Icon d={icons.bag} /></Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-[980px] gap-10 px-5 py-8 md:grid-cols-[1fr_340px] md:gap-12 md:py-10 lg:grid-cols-[1fr_400px] lg:gap-20">
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-3">
          <div className="flex items-baseline justify-between"><h2 className="text-[20px] font-semibold">Contact</h2><a href="#" className="text-[14px] underline">Sign in</a></div>
          <input required type="email" placeholder="Email" className={field} />
          <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" className="accent-ink" /> Email me with news and offers</label>

          <h2 className="pt-6 text-[20px] font-semibold">Delivery</h2>
          <select className={field} defaultValue="India"><option>India</option></select>
          <div className="grid grid-cols-2 gap-3"><input required placeholder="First name" className={field} /><input required placeholder="Last name" className={field} /></div>
          <input required placeholder="Address" className={field} />
          <input placeholder="Apartment, suite, etc. (optional)" className={field} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <input required placeholder="City" className={field} />
            <select className={field} defaultValue="Karnataka">{states.map((s) => <option key={s}>{s}</option>)}</select>
            <input required placeholder="PIN code" className={field} />
          </div>
          <input required placeholder="Phone" className={field} />
          <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" className="accent-ink" /> Save this information for next time</label>

          <h2 className="pt-6 text-[16px] font-semibold">Shipping method</h2>
          <div className="rounded-md bg-ink/5 px-4 py-4 text-center text-[14px] text-ink/60">
            {subtotal >= 1000 ? "Standard shipping — FREE" : "Enter your shipping address to view available shipping methods."}
          </div>

          <h2 className="pt-8 text-[20px] font-semibold">Payment</h2>
          <p className="-mt-2 text-[14px] text-ink/60">All transactions are secure and encrypted.</p>
          <div className="overflow-hidden rounded-md border border-ink/15 bg-white">
            <Radio on={pay === "online"} onClick={() => setPay("online")} label="Secure online payment (UPI, Cards, Netbanking)" />
            {pay === "online" && <p className="border-y border-ink/10 bg-ink/5 px-6 py-4 text-center text-[14px]">You&apos;ll be redirected to the payment gateway to complete your purchase.</p>}
            <Radio on={pay === "cod"} onClick={() => setPay("cod")} label="Cash on Delivery (COD)" />
          </div>

          <h2 className="pt-6 text-[16px] font-semibold">Billing address</h2>
          <div className="overflow-hidden rounded-md border border-ink/15 bg-white">
            <Radio on={bill === "same"} onClick={() => setBill("same")} label="Same as shipping address" />
            <Radio on={bill === "diff"} onClick={() => setBill("diff")} label="Use a different billing address" />
          </div>

          <button className="mt-8 w-full rounded-md bg-[#8b2231] py-4 text-[16px] font-semibold text-white">{done ? "Order placed (demo) ✓" : "Pay now"}</button>
          <div className="flex gap-4 pt-10 text-[14px] underline"><Link href="/pages/returns">Terms and policies</Link><a href="#">Cookies</a></div>
        </form>

        <aside className="order-first space-y-4 border-b border-ink/10 pb-8 md:order-none md:border-0 md:pb-0">
          {lines.length === 0 && <p className="text-[14px] text-ink/60">Your bag is empty. <Link href="/collections/all" className="underline">Shop now</Link></p>}
          {lines.map((l) => (
            <div key={`${l.id}-${l.size}`} className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-ink/10">
                <Img seed={l.p.seed} w={120} h={120} />
                <span className="absolute -top-0 -right-0 grid h-5 w-5 place-items-center rounded-full bg-ink text-[11px] text-white">{l.qty}</span>
              </div>
              <div className="flex-1"><p className="text-[14px]">{l.p.name}</p><p className="text-[12px] text-ink/60">{l.size}</p></div>
              <p className="text-[14px]">{inr(l.p.price * l.qty)}.00</p>
            </div>
          ))}
          <div className="flex gap-2"><input placeholder="Discount Code" className={field} /><button type="button" className="rounded-md border border-ink/15 bg-ink/5 px-4 text-[14px] text-ink/60">Apply</button></div>
          <div className="rounded-md border border-ink/15 bg-white p-4"><p className="text-[14px] font-semibold">Bloom Rewards</p><p className="mt-3 text-[14px] text-ink/60">Log in to use your reward points.</p></div>
          <div className="rounded-md border border-ink/15 bg-white p-4"><p className="text-[14px] font-semibold">Bloom gift card</p><p className="mt-3 text-[14px] text-ink/60">Log in to use your gift card balance.</p></div>
          <div className="space-y-1 pt-6 text-[14px]">
            <div className="flex justify-between"><span>Subtotal</span><span>{inr(subtotal)}.00</span></div>
            <div className="flex justify-between"><span>Shipping</span><span className="text-ink/60">{subtotal >= 1000 ? "FREE" : "Enter shipping address"}</span></div>
            <div className="flex items-baseline justify-between pt-3 text-[18px] font-semibold"><span>Total</span><span><span className="mr-1 text-[12px] font-normal text-ink/60">INR</span>{inr(subtotal)}.00</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Radio({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} className={`flex w-full items-center gap-3 px-4 py-4 text-left text-[14px] font-semibold ${on ? "ring-1 ring-ink ring-inset" : "border-t border-ink/10 first:border-0"}`}>
      <span className={`grid h-5 w-5 place-items-center rounded-full border ${on ? "border-ink bg-ink" : "border-ink/30"}`}>{on && <span className="h-2 w-2 rounded-full bg-white" />}</span>
      {label}
    </button>
  );
}
