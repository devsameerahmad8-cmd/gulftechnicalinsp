import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicPage } from "@/components/TopicPage";
import { findTrainingCourse, trainingCourses } from "@/lib/trainingCourses";

export function generateStaticParams() {
  return trainingCourses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = findTrainingCourse(slug);
  return {
    title: course?.title ?? "Training",
    alternates: { canonical: `/services/training/${slug}` },
  };
}

export default async function TrainingCoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = findTrainingCourse(slug);
  if (!course) notFound();
  return (
    <TopicPage
      topic={course}
      kicker="Training"
      active="/services/training"
      image="/images/training.jpg"
      imageAlt="A crew in a training room"
    />
  );
}
