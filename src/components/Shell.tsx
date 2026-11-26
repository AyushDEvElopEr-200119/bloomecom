import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";

export default function Shell({ children, crumb }: { children: React.ReactNode; crumb?: string }) {
  return (
    <>
      <Header />
      <main className="min-h-[60vh] bg-paper">
        {crumb && (
          <div className="wrap py-3 text-[12px] text-ink/60">
            <Link href="/" className="hover:text-ink">Home</Link> <span className="mx-1">/</span> <span className="text-ink">{crumb}</span>
          </div>
        )}
        {children}
      </main>
      <Footer />
    </>
  );
}

/** Simple text page: serif H1 + body. */
export function TextPage({ title, children, crumb, narrow }: { title: string; children: React.ReactNode; crumb?: string; narrow?: boolean }) {
  return (
    <Shell crumb={crumb}>
      <div className={`wrap pt-6 pb-24 ${narrow ? "max-w-[1100px]" : ""}`}>
        <h1 data-split className="font-serif text-[30px] leading-tight md:text-[40px]">{title}</h1>
        <div data-reveal className="prose-bloom mt-5 text-[14px] leading-[1.75] text-ink/85">{children}</div>
      </div>
    </Shell>
  );
}
