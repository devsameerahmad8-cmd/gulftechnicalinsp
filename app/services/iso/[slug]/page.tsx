import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicPage } from "@/components/TopicPage";
import { findIsoStandard, isoStandards } from "@/lib/isoStandards";

export function generateStaticParams() {
  return isoStandards.map((standard) => ({ slug: standard.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const standard = findIsoStandard(slug);
  return {
    title: standard?.title ?? "ISO Certification",
    alternates: { canonical: `/services/iso/${slug}` },
  };
}

export default async function IsoStandardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const standard = findIsoStandard(slug);
  if (!standard) notFound();
  return (
    <TopicPage
      topic={standard}
      kicker="ISO Certification"
      active="/services/iso"
      image="/images/iso.jpg"
      imageAlt="Three people reviewing a quality manual at a table"
    />
  );
}
