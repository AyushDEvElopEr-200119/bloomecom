import { TextPage } from "@/components/Shell";
import { contact } from "@/lib/data";

export default function Returns() {
  return (
    <TextPage title="Return & Exchanges">
      <p>Our products are handcrafted, so each one is unique. An uneven weave or a slight variation in print is part of its character, not a defect.</p>
      <p>We stand behind the quality of what we make. If you are not satisfied, eligible items can be returned, exchanged or refunded within <b>15 days of delivery</b>. This policy applies to orders placed on our website only.</p>
      <p>The following items <b>cannot be returned</b> unless they arrive damaged or defective:</p>
      <ul>
        {["Sarees", "Dupattas, stoles & scarves", "Furniture", "Organic food", "Personal care products", "Customised or made-to-order products", "Jewellery", "Innerwear", "Gift cards and prepacked gifts"].map((x) => <li key={x}>{x}</li>)}
      </ul>
      <p>To request a return, call us on <a href="#">{contact.phone}</a> or email <a href="#">{contact.email}</a> within 15 days of delivery.</p>
      <p><b>If your item arrives damaged, missing or defective, please tell us within 48 hours of delivery.</b></p>
      <p>Returned items must be unworn, unwashed and undamaged, with tags intact.</p>
      <h2>Reverse Pick Up</h2>
      <ul>
        <li>Mention your order number when you contact us.</li>
        <li>Pack the item securely. Pickup is usually arranged within 5 business days.</li>
        <li>Exchanges are dispatched within 3–5 business days of pickup.</li>
        <li>Where pickup isn&apos;t available for your PIN code, you may need to ship the item back yourself.</li>
      </ul>
      <h2>Claiming Refunds</h2>
      <ul>
        <li>Prepaid orders are refunded to the original payment method, usually within 4–5 business days.</li>
        <li>Cash on Delivery orders are refunded by bank transfer or store credit.</li>
        <li>Refunds are processed once we receive the returned item.</li>
      </ul>
    </TextPage>
  );
}
