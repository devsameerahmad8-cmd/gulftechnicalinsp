import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicPage } from "@/components/TopicPage";
import { findTestingTopic, testingTopics } from "@/lib/testingTopics";

export function generateStaticParams() {
  return testingTopics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = findTestingTopic(slug);
  return {
    title: topic?.title ?? "Testing",
    alternates: { canonical: `/services/testing/${slug}` },
  };
}

export default async function TestingTopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = findTestingTopic(slug);
  if (!topic) notFound();
  return (
    <TopicPage
      topic={topic}
      kicker="Testing"
      active="/services/testing"
      image="/images/testing.jpg"
      imageAlt="A surveyor checking a weld with dye penetrant"
    />
  );
}
