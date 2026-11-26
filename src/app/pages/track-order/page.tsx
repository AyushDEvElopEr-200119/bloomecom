import { TextPage } from "@/components/Shell";
import { contact } from "@/lib/data";

export default function Track() {
  return (
    <TextPage title="Track Your Order">
      <p>Thank you for shopping with Bloom!</p>
      <p>Once your order is confirmed, you&apos;ll receive an email with a link to check its status at any time. Keep this link handy — it&apos;s updated as your order moves along.</p>
      <h2 className="!mt-10 font-serif !text-[40px] !font-normal">Track Your Shipment</h2>
      <p>When your order ships, we&apos;ll email you the items sent, the courier&apos;s name and website, and your tracking number. Use these on the courier&apos;s website to follow your parcel.</p>
      <p>Didn&apos;t receive a shipment email? Write to <a href="#">{contact.email}</a> or call <a href="#">{contact.phone}</a> ({contact.hours}).</p>
    </TextPage>
  );
}
