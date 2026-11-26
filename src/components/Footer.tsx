import Link from "next/link";
import { contact, img } from "@/lib/data";

const help = [
  ["Help Centre", "/pages/customer-service"], ["Contact Us", "/pages/contact"], ["FAQs", "/pages/faq"],
  ["Order Tracking", "/pages/track-order"], ["Shipping & Delivery", "/pages/shipping"],
  ["Billing & Payments", "/pages/billing"], ["Returns & Exchanges", "/pages/returns"],
];
const cols: Record<string, [string, string][]> = {
  "Online Shopping": [["Women", "/collections/women"], ["Men", "/collections/men"], ["Kids", "/collections/kids"], ["Home", "/collections/home"], ["Furniture", "/collections/furniture"], ["Food", "/collections/food"], ["Gifting", "/collections/gifting"], ["Sale", "/collections/sale"]],
  "Company": [["About Us", "/pages/about"], ["Careers", "/pages/careers"], ["Investor Relations", "/pages/investors"], ["Bloom Family", "/pages/bloomfamily"], ["Blog", "/blog"]],
  "Useful Links": [["Bulk Orders", "/pages/contact"], ["Furniture Warranty Policy", "/pages/returns"], ["Franchise Enquiry", "/pages/contact"], ["Organic Certification", "/pages/about"]],
  "Stores & Services": [["Store Locator", "/pages/contact"], ["Custom Kurtas", "/pages/customer-service"], ["Interior Design Studio", "/pages/customer-service"], ["Corporate Gifting", "/collections/gifting"], ["Gift Cards", "/collections/gifting"]],
};
export const payments = ["VISA", "Mastercard", "UPI", "NetBanking", "GPay", "RuPay", "AMEX"];

export function PayBadges({ light }: { light?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {payments.map((p) => (
        <span key={p} className={`rounded px-2 py-1 text-[10px] font-semibold ${light ? "border border-ink/15 bg-white text-ink" : "bg-white text-[#1a1f71]"}`}>{p}</span>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cocoa text-bone">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img("footer", 1920, 1000)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className="relative wrap grid gap-10 pt-12 pb-10 md:grid-cols-2 md:pt-16 md:pb-12 lg:grid-cols-[1fr_1fr_1.2fr] lg:gap-12">
        <div className="border-b border-bone/20 pb-10 md:border-0 md:pb-0 lg:border-r lg:border-bone/20 lg:pr-10">
          <p className="font-serif text-[48px] leading-none font-semibold italic text-paper">bloom</p>
          <p className="mt-1 pl-6 text-[8px] tracking-[4px] uppercase">Celebrate India</p>
          <p className="mt-5 max-w-[280px] text-[12px] leading-relaxed font-light">
            Handcrafted clothing, home and wellness, made with artisan communities across India.
          </p>
          <div className="mt-6 flex gap-4">
            {["IG", "FB", "YT", "in", "P"].map((s) => (
              <a key={s} href="#" className="grid h-10 w-10 place-items-center rounded-full border border-bone/60 text-[12px] hover:bg-bone hover:text-cocoa">{s}</a>
            ))}
          </div>
          <p className="mt-10 text-[16px] font-light">Registered Office</p>
          <p className="mt-4 max-w-[260px] text-[12px] leading-relaxed font-light text-bone/75">Your registered office address, City, State — 000000, India.</p>
          <p className="mt-10 text-[16px] font-light">Our Store At Your Fingertips</p>
          <div className="mt-4 flex gap-3">
            {[["Download on the", "App Store"], ["Get it on", "Google Play"]].map(([a, b]) => (
              <a key={b} href="#" className="rounded border border-bone/70 px-4 py-1.5 leading-tight">
                <span className="block text-[8px]">{a}</span><span className="block text-[15px] font-medium">{b}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="border-b border-bone/20 pb-10 md:border-0 md:pb-0 lg:border-r lg:border-bone/20 lg:pr-10">
          <p className="text-[16px] uppercase">Need Help?</p>
          <div className="mt-5 flex max-w-[260px] flex-wrap gap-2.5">
            {help.map(([l, h]) => (
              <Link key={l} href={h} className="border border-bone/80 px-4 py-2.5 text-[13px] font-medium tracking-[0.7px] text-paper hover:bg-paper hover:text-cocoa">{l}</Link>
            ))}
          </div>
          <p className="mt-12 text-[16px] uppercase">Customer Care</p>
          <p className="mt-5"><span className="border-b border-bone/40 pb-1 text-[14px]">{contact.phone}</span></p>
          <p className="mt-4"><span className="border-b border-bone/40 pb-1 text-[14px] uppercase">{contact.email}</span></p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 md:col-span-2 lg:col-span-1 gap-y-10 md:gap-x-8 md:gap-y-12">
          {Object.entries(cols).map(([head, links]) => (
            <div key={head}>
              <p className="mb-4 text-[12px] font-medium uppercase">{head}</p>
              <ul className="space-y-2.5">
                {links.map(([l, h]) => (
                  <li key={l}><Link href={h} className="text-[12px] font-light text-paper/85 hover:text-paper">{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="relative wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-bone/20 py-6 text-[12px] font-light text-bone/80">
          <span>© 2026 Bloom. All rights reserved. · <a href="#">Privacy Policy</a> · <a href="#">Terms of Use</a></span>
          <PayBadges />
        </div>
      </div>
    </footer>
  );
}
