import Shell from "@/components/Shell";
import { Img } from "@/components/ui";

export default function Shipping() {
  return (
    <Shell>
      <div className="wrap pb-24">
        <div className="relative h-[280px] overflow-hidden md:h-[400px]">
          <Img seed="ship-hero" w={1600} h={600} />
          <div className="absolute inset-0 grid place-items-center">
            <p className="mx-4 max-w-[530px] bg-white/60 px-6 py-6 text-center font-serif text-[17px] md:px-12 md:py-12 md:text-[22px] leading-snug italic backdrop-blur-sm">
              Every parcel carries the work of many hands. Thank you for being part of the Bloom community.
            </p>
          </div>
        </div>
        <h1 className="mt-6 font-serif text-[32px]">Shipping &amp; Delivery</h1>
        <div className="prose-bloom mt-3 text-[13px] leading-relaxed">
          <p>Our aim is to ship your order quickly, safely and affordably, within India and internationally.</p>
          <h2>Processing your order</h2>
          <p>On average, orders leave our warehouse within 2 business days. Large quantities or made-to-order items may take longer — we&apos;ll keep you informed by email.</p>
          <h2>Delivery methods, Times &amp; Cost</h2>
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-[13px]">
          <thead>
            <tr className="uppercase">{["Shipping Destination", "Shipping Service", "Dispatch Times", "Cost"].map((h) => <th key={h} className="py-3 pr-6 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            <tr className="border-t border-ink/10"><td className="py-4 pr-6">Within India</td><td className="pr-6">Domestic courier partners</td><td className="pr-6">2 business days</td><td>Flat ₹99 for orders below ₹1,000. Free above ₹1,000.</td></tr>
            <tr className="border-t border-ink/10"><td className="py-4 pr-6">International</td><td className="pr-6">International courier</td><td className="pr-6">10 business days</td><td>Flat USD 20 for orders below USD 100. Free above USD 100.</td></tr>
          </tbody>
        </table></div>
        <div className="prose-bloom mt-6 text-[13px] leading-relaxed">
          <h2>Customs &amp; International orders</h2>
          <p>International orders may attract import duties and taxes in the destination country. These are payable by the recipient and are not included in your order total.</p>
          <p>Items in one order may ship separately depending on stock location.</p>
          <p>For more help, see our FAQs or contact customer care.</p>
        </div>
      </div>
    </Shell>
  );
}
