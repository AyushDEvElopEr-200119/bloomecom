import { TextPage } from "@/components/Shell";

const jobs = [
  { t: "Product Merchandiser — Women", d: "Buying", l: "New Delhi", n: 1, e: "4-6 years", s: ["Range planning and assortment", "Vendor development with artisan clusters", "Sales and stock analysis", "Trend research"] },
  { t: "Key Account Manager", d: "E-Commerce", l: "Gurugram", n: 1, e: "3-5 years", s: ["Marketplace management", "Promotions and pricing", "Excel and reporting"] },
  { t: "Store Manager", d: "Retail", l: "Bengaluru", n: 2, e: "5-8 years", s: ["Team leadership", "Customer experience", "Store operations and P&L", "Visual merchandising"] },
  { t: "Customer Care Executive", d: "Customer Service", l: "Remote", n: 3, e: "1-2 years", s: ["Clear written and spoken English and Hindi", "Patience and problem solving"] },
  { t: "Interior Design Studio Sales Executive", d: "Services", l: "Mumbai", n: 1, e: "2-4 years", s: ["Client consultations", "Space planning basics", "Sales follow-through"] },
  { t: "Graphic Designer", d: "Marketing", l: "New Delhi", n: 1, e: "2-4 years", s: ["Photoshop, Illustrator, Figma", "Social and web creatives", "Typography and layout"] },
];

export default function Careers() {
  return (
    <TextPage title="Careers">
      <p>Bloom is built by people who care about craft, design and community. If that sounds like you, we&apos;d love to hear from you.</p>
      <h2 className="!mt-8 font-serif !text-[32px] !font-normal">Open Positions at Bloom</h2>
      {jobs.map((j) => (
        <div key={j.t} className="border-b border-ink/10 py-5">
          <p className="text-[15px] font-medium">{j.t}</p>
          <p className="mt-1 text-[13px]"><b>Department:</b> {j.d} · <b>Location:</b> {j.l} · <b>Openings:</b> {j.n} · <b>Experience:</b> {j.e}</p>
          <p className="mt-2 text-[13px] font-medium">Skills</p>
          <ul>{j.s.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      ))}
      <p className="mt-8">To apply, email your CV to <a href="#">careers@bloom.example</a> with the role in the subject line.</p>
    </TextPage>
  );
}
