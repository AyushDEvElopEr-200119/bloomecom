import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import Listing from "@/components/Listing";
import { collections } from "@/lib/data";

export const instant = false;

export function generateStaticParams() {
  return Object.keys(collections).map((slug) => ({ slug }));
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!collections[slug]) notFound();
  return (
    <Shell crumb={collections[slug]}>
      <Listing slug={slug} />
    </Shell>
  );
}
