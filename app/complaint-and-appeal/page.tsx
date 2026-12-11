import type { Metadata } from "next";
import { TopicPage } from "@/components/TopicPage";
import { findPolicyPage } from "@/lib/policyPages";

export const metadata: Metadata = {
  title: "Complaint and Appeal",
  description:
    "Raise a complaint or appeal with Gulf Technical Inspection — how to contact the duty desk and what happens next.",
  alternates: { canonical: "/complaint-and-appeal" },
};

export default function ComplaintAndAppealPage() {
  const page = findPolicyPage("complaint-and-appeal");
  if (!page) return null;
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
