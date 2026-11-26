import Shell from "@/components/Shell";
import { contact } from "@/lib/data";

const groups: [string, [string, string][]][] = [
  ["About Bloom", [
    ["What is Bloom?", "Bloom is a home for handcrafted clothing, home and wellness products made with artisan communities across India."],
    ["Where are Bloom's offices?", "Our registered office address is listed in the footer of every page."],
    ["Can I buy Bloom products in stores?", "Yes — use our store locator to find your nearest Bloom store."],
  ]],
  ["About Our Products", [
    ["Are Bloom products handmade?", "Most of our products are handcrafted. Small irregularities in weave, print or stitch are a natural part of handwork."],
    ["How do I care for my product?", "Each product page lists care instructions. Most cottons do best with a gentle hand wash in cold water."],
  ]],
  ["Shopping", [
    ["How do I place an order?", "Add items to your bag, click Proceed to Checkout, fill in your delivery details and pay."],
    ["Can I change my order after placing it?", `Contact us within 2 hours of ordering at ${contact.phone} and we'll do our best to help.`],
  ]],
  ["Shipping", [
    ["Will I be charged for shipping?", "Shipping is free on orders above ₹1,000. A flat ₹99 applies below that."],
    ["How long will delivery take?", "Orders ship within 2 business days and typically arrive in 3–7 days within India."],
    ["Do you ship internationally?", "Yes, we ship to many countries. See our Shipping & Delivery page for details."],
  ]],
  ["Billing & Payments", [
    ["Which payment methods do you accept?", "Cards, UPI, net banking, wallets and Cash on Delivery on eligible orders."],
    ["Is it safe to use my card?", "Yes. All payments are processed by secure, encrypted payment gateways."],
  ]],
  ["Returns & Exchanges", [
    ["What is your return policy?", "Most products can be returned or exchanged within 15 days of delivery. See the Returns page for exclusions."],
    ["When will I get my refund?", "Refunds are processed within 4–5 business days of us receiving the returned item."],
  ]],
];

export default function FAQ() {
  return (
    <Shell>
      <div className="wrap pt-10 pb-24">
        <h1 className="font-serif text-[40px]">Frequently Asked Questions</h1>
        {groups.map(([g, qs]) => (
          <section key={g} className="mt-8">
            <h2 className="mb-2 text-[16px] font-medium">{g}</h2>
            {qs.map(([q, a], i) => (
              <details key={q} className="group border-b border-ink/10 py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[14px]">
                  <span>{i + 1}. {q}</span><span className="transition group-open:rotate-180">⌄</span>
                </summary>
                <p className="mt-3 text-[13px] leading-relaxed text-ink/70">{a}</p>
              </details>
            ))}
          </section>
        ))}
      </div>
    </Shell>
  );
}
