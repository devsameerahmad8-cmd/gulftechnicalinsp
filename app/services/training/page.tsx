import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceAside } from "@/components/ServiceAside";

export const metadata: Metadata = {
  title: "Training Services",
};

/*
 * Training page — content word by word from Times United
 * (tuvinsp.com/training/), swapping only the company name to
 * Gulf Technical Inspection. GTI layout only; no TU layout or design.
 * All 16 training categories, in TU's order.
 */
const courses = [
  "Health & Safety",
  "First Aid",
  "Fire Safety",
  "Food Safety",
  "Risk Assessment",
  "Height & Rescue",
  "Manual Handling",
  "Lead Auditor",
  "Accident Investigation",
  "Working in Confined Spaces",
  "Teaching & Training",
  "Environmental Protection",
  "Rigging & Slinging",
  "Scaffolding Safety",
  "Operator Training",
  "Auditing & Inspection",
];

export default function TrainingPage() {
  return (
    <>
      <PageHero title="Training Services" image="/images/training.jpg" imageAlt="A crew in a training room" />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[280px_1fr]">
        <ServiceAside active="/services/training" />
        <article>
          <div className="relative mb-8 h-56 overflow-hidden rounded-2xl sm:h-72">
            <Image
              src="/images/iso.jpg"
              alt="Inspectors learning together over technical drawings"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Training Services</h2>
          <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-amber to-sky" aria-hidden="true" />
          <div className="mt-4 space-y-4 text-base leading-8 font-medium text-muted">
            <p>
              Gulf Technical Inspection has the experience, knowledge and technical expertise to improve your productivity and performance through training; helping you to reduce your risks and build a responsible, safe and sustainable business. Covering quality, health &amp; safety &amp; environmental and social accountability, our extensive training portfolio includes solutions that give your people the insight, knowledge and practical learnings they need to progress.
            </p>
            <p>
              We put professional development first, in the pursuit of individual and organisational success. With unrivalled expertise and experience delivering effective training solutions, our modules cover a wide range of compliance issues which affect businesses like yours.
            </p>
            <p>
              Working in high-risk environments can increase the risk of accidents, therefore correct training is essential. Employers have a legal requirement to ensure their employees are trained, and a duty of care to ensure the training provided is appropriate for the work being undertaken.
            </p>
            <p>
              We can provide your business with the most relevant training for your needs and help you to keep your workers competent and safe. Whether you&rsquo;re looking for off-the shelf or tailor-made, online instructor led, on or off-site training, we can help you can stay fully and legally compliant.
            </p>
          </div>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2">
            {courses.map((course, index) => (
              <li key={course} className="flex gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-medium text-navy shadow-sm">
                <span className="font-bold text-sky">{index + 1}.</span>
                {course}
              </li>
            ))}
          </ol>
          <Link href="/contact" className="mt-8 inline-flex rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-amber hover:text-navy-deep">
            Get a quote
          </Link>
        </article>
      </section>
    </>
  );
}
