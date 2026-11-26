import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import ProductView from "@/components/ProductView";
import { products } from "@/lib/data";

export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = products.find((x) => x.id === Number(id));
  if (!p) notFound();
  return (
    <Shell crumb={p.name}>
      <ProductView p={p} />
    </Shell>
  );
}
