import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CertificateVerifyForm } from "@/components/CertificateVerifyForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Verification",
  description: "Look up a testing certificate issued by Gulf Technical Inspection.",
};

const points = [
  {
    title: "What we read",
    copy: "The certificate number, the laboratory or company that issued it, the method, the acceptance limit, the result, and the date. A missing line is written down, not guessed.",
  },
  {
    title: "Against the item",
    copy: "The serial, tag, weld map, or sample mark on the certificate is compared with the equipment in front of us. If the paper and the item do not match, the certificate is not accepted for that item.",
  },
  {
    title: "Whether it is still current",
    copy: "We check the interval the specification or the issuer set. A certificate that has run past that date, or that covers a different scope, is reported as such.",
  },
  {
    title: "What you receive",
    copy: "A short note: accepted, accepted with a limit, or not accepted, with the reason. A certificate issued by this office can be looked up in the form on this page.",
  },
];

export default function VerificationPage() {
  return (
    <>
      <PageHero
        title="Verification"
        kicker="Certificate desk"
        image="/images/certificate-verification.jpg"
        imageAlt="Certificate verification at the GTI desk"
      />
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Testing Certificate Verification</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 font-medium text-muted">
          Bring a testing certificate from this office or from another laboratory. We compare it with the item and say whether the site can still rely on that record.
        </p>
        <div className="mt-8">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:p-8">
                <p className="text-sm font-medium text-muted">Loading verification form…</p>
              </div>
            }
          >
            <CertificateVerifyForm />
          </Suspense>
        </div>
        <div className="mt-8 space-y-4">
          {points.map((point) => (
            <p key={point.title} className="text-sm leading-7 font-medium text-muted">
              <span className="font-bold text-navy">{point.title}: </span>
              {point.copy}
            </p>
          ))}
        </div>
        <Link
          href="/contact"
          className="mt-8 inline-flex rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-deep"
        >
          Ask the duty desk
        </Link>
      </section>
    </>
  );
}
