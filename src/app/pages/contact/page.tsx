"use client";
import { useState } from "react";
import Shell from "@/components/Shell";
import { contact } from "@/lib/data";

const input = "w-full border border-ink/15 bg-white px-3 py-3 text-[14px] outline-none focus:border-ink";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Shell>
      <div className="mx-auto max-w-[1100px] px-5 pt-12 pb-24 md:px-20">
        <h1 className="font-serif text-[36px]">Contact Us</h1>
        <p className="mt-3 text-[14px] leading-relaxed">
          If you have a question or a comment, please call us on <b>{contact.phone}</b> ({contact.hours}) or email us at{" "}
          <a href="#" className="underline">{contact.email}</a> or use the form below to contact us.
        </p>

        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mx-auto mt-10 max-w-[470px] space-y-5">
          <label className="block text-[14px]">Email *<input required type="email" className={`${input} mt-2`} /></label>
          <label className="block text-[14px]">Name *<input required className={`${input} mt-2`} /></label>
          <label className="block text-[14px]">Subject<input className={`${input} mt-2`} /></label>
          <label className="block text-[14px]">Description *<textarea required rows={4} className={`${input} mt-2`} /></label>
          <label className="block text-[14px]">Attachment
            <input type="file" className="mt-2 block text-[14px] text-ink/50 file:mr-3 file:border file:border-ink file:bg-white file:px-4 file:py-2 file:text-[13px] file:uppercase" />
          </label>
          <p className="text-[14px]">Each of your <b>file(s)</b> can be up to 20MB in size.</p>
          <button className="w-full bg-maroon py-3.5 text-[14px] font-medium tracking-[1px] text-paper uppercase">{sent ? "Thank you — we'll be in touch" : "Submit"}</button>
          <button type="reset" onClick={() => setSent(false)} className="block w-full text-center text-[14px] underline">Reset</button>
        </form>

        <div className="mt-10 space-y-3 text-[14px]">
          <p>If you are looking for a Bloom store near you, please use our <a href="#" className="underline">Stores page</a>.</p>
          <p>If you or your company would like to work with us, please write to us using the form above.</p>
          <p>We look forward to being of service. We aim to answer all questions within 48 hours.</p>
        </div>

        <h2 className="mt-12 font-serif text-[28px] md:text-[36px]">Grievances (For online purchase only)</h2>
        <div className="mt-3 space-y-3 text-[14px]">
          <p>Please contact our Customer Support first. If your issue is not resolved, you may write to our <b>Grievance Officer</b>.</p>
          <p>1. Write to us at <a href="#" className="underline">grievances@bloom.example</a><br />2. Call <a href="#" className="underline">{contact.phone}</a> ({contact.hours})</p>
          <p>* The officer will respond within 3 business days.<br />* Every grievance is given a ticket number to track its status.<br />* Resolution may take up to one month from the date of the complaint.</p>
        </div>
      </div>
    </Shell>
  );
}
