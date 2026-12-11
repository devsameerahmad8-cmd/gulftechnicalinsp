import type { MetadataRoute } from "next";
import { inspectionTopics } from "@/lib/inspectionTopics";
import { isoStandards } from "@/lib/isoStandards";
import { policyPages } from "@/lib/policyPages";
import { testingTopics } from "@/lib/testingTopics";
import { trainingCourses } from "@/lib/trainingCourses";

const base = "https://www.gulftechnicalinspection.com";

// Only the policy pages that have their own /policies/<slug> route.
const policySlugs = [
  "quality-policy",
  "confidentiality-policy-statement",
  "impartiality-policy",
];

const staticPaths = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services/inspection", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services/training", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services/certification", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services/iso", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services/calibration", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services/testing", priority: 0.9, changeFrequency: "monthly" as const },
  {
    path: "/services/certificate-verification",
    priority: 0.7,
    changeFrequency: "monthly" as const,
  },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/about/clients", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/about/careers", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/verification", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/complaint-and-appeal", priority: 0.6, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticPaths.map((page) => ({
    url: `${base}${page.path}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const dynamic: { prefix: string; slugs: string[] }[] = [
    { prefix: "/services/inspection", slugs: inspectionTopics.map((t) => t.slug) },
    { prefix: "/services/iso", slugs: isoStandards.map((s) => s.slug) },
    { prefix: "/services/testing", slugs: testingTopics.map((t) => t.slug) },
    { prefix: "/services/training", slugs: trainingCourses.map((c) => c.slug) },
    {
      prefix: "/policies",
      slugs: policyPages
        .filter((p) => policySlugs.includes(p.slug))
        .map((p) => p.slug),
    },
  ];

  for (const group of dynamic) {
    for (const slug of group.slugs) {
      entries.push({
        url: `${base}${group.prefix}/${slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
