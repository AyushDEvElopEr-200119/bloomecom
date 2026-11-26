import { TextPage } from "@/components/Shell";
import { PayBadges } from "@/components/Footer";

export default function Billing() {
  return (
    <TextPage title="Billing & Payments">
      <p>All online payments on Bloom are processed through secure, encrypted payment gateways. We never store your card details.</p>
      <h2>A. Payment methods accepted in India</h2>
      <ul>
        <li>Credit cards: Visa, Mastercard, American Express, RuPay</li>
        <li>Debit cards from most major banks</li>
        <li>Net banking</li>
        <li>UPI and UPI apps</li>
        <li>Popular wallets</li>
        <li>Bloom Rewards points and gift cards</li>
        <li>Cash on Delivery on eligible orders</li>
      </ul>
      <p>Note: amounts are charged in Indian Rupees.</p>
      <h2>B. International payments</h2>
      <p>International customers can pay using major international credit and debit cards.</p>
      <div className="mt-4 inline-block border border-ink/10 bg-white p-4"><PayBadges light /></div>
    </TextPage>
  );
}
