import Link from "next/link";
import Shell from "@/components/Shell";

const cards = [
  ["Contact Us", "Got a question or a comment? Write to us.", "/pages/contact", "M3 6h18v12H3zM3 6l9 7 9-7"],
  ["How to Order", "Ordering from Bloom, a step-by-step guide.", "/pages/faq", "M3 4h2l2 11h11l2-8H6M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"],
  ["Billing and Payments", "Accepted payment methods, invoices and receipts.", "/pages/billing", "M3 6h18v12H3zM3 10h18M7 15h4"],
  ["Shipping and Delivery", "Domestic & international shipping. Delivery methods, times and costs.", "/pages/shipping", "M2 7h11v9H2zm11 3h4l3 3v3h-7M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  ["Track Your Order", "Your order status with us and tracking your shipment.", "/pages/track-order", "M4 4h12v16H4zM8 9h6M8 13h6M14 17l6-10"],
  ["Returns and Exchanges", "Returning goods, exchanging them, or claiming a refund.", "/pages/returns", "M4 9h14l-3-3M20 15H6l3 3"],
  ["FAQ's", "Questions frequently asked by our customers.", "/pages/faq", "M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V15M12 19v.01"],
  ["Fabric Care", "Caring for your handmade Bloom product.", "/pages/faq", "M12 7a2 2 0 1 1 2 2l-2 2-9 6h18l-9-6"],
];

export default function CustomerService() {
  return (
    <Shell>
      <div className="wrap pt-10 pb-24">
        <h1 data-split className="font-serif text-[40px]">Customer Service</h1>
        <div data-stagger className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(([t, d, h, icon]) => (
            <Link key={t} href={h} className="flex h-[190px] flex-col md:h-[220px] items-center justify-center border border-ink/40 bg-white px-8 text-center transition hover:border-maroon hover:shadow-sm">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
              <p className="mt-6 text-[16px] tracking-[1px] uppercase">{t}</p>
              <p className="mt-2 text-[14px] text-ink/80">{d}</p>
            </Link>
          ))}
        </div>
      </div>
    </Shell>
  );
}
