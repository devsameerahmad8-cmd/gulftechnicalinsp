import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicPage } from "@/components/TopicPage";
import { findPolicyPage, policyPages } from "@/lib/policyPages";

const policySlugs = ["quality-policy", "confidentiality-policy-statement", "impartiality-policy"];

export function generateStaticParams() {
  return policyPages
    .filter((page) => policySlugs.includes(page.slug))
    .map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = findPolicyPage(slug);
  return {
    title: page?.title ?? "Policies",
    alternates: { canonical: `/policies/${slug}` },
  };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = findPolicyPage(slug);
  if (!page || !policySlugs.includes(slug)) notFound();
  return (
    <TopicPage
      topic={page}
      kicker="Policies"
      active="/contact"
      image="/images/iso.jpg"
      imageAlt="Three people reviewing a quality manual at a table"
    />
  );
}
