import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About Us",
  description: "Who Gulf Technical Inspection is, and the values behind the work — third-party inspection, testing, calibration and training in Saudi Arabia.",
  alternates: { canonical: "/about" },
};

/*
 * About Us page — content word by word from Times United
 * (tuvinsp.com/about-us/), swapping only the company name to
 * Gulf Technical Inspection. GTI layout only; no TU layout or design.
 * Includes TU's Mission and Vision sections and the
 * "Prioritizing Safety and Compliance" section, all word for word.
 * TU's Legal Notice (about TU not being affiliated with TÜV) is
 * TU-specific and is not carried over.
 */
const intro = [
  "Welcome to Gulf Technical Inspection, a distinguished leader in the realm of Third Party Inspection, Testing, Calibration, Management Systems Auditing, Certifications, and Training. With a steadfast commitment to excellence, we have carved a niche as one of the foremost quality service providers, catering to Government, Semi-Government entities, private sectors, and discerning individuals seeking unparalleled Quality Control and Quality Assurance compliance.",
  "Gulf Technical Inspection has consistently maintained its position among the region\u2019s prominent quality service providers for Third Party Inspection, Testing, Calibration and Management Systems Auditing, Certifications and Training to Government, Semi-Government entities as well as the private sector along with individuals who seek top-notch Quality Control and Quality Assurance compliance according to international standards in different fields. As a trusted partner we offer innovative solutions that go beyond simple compliance to regulations and standards thereby reducing risk, improving performance and maintaining the integrity of assets",
  "We\u2019re focusing on a number of strategic growth areas in rapidly developing markets, enabling our customers to improve their performance, identify opportunities and reduce risks across both onshore and offshore. Not forgetting the essential health, safety and compliance support services on which our business is built. Our highest priority is reducing, if not eliminating, risk thereby raising standards and providing the best possible service to our customers.",
  "Customer satisfaction is paramount. The overwhelming majority of our customers continue to use our services and have done so for many years having peace of mind. We inspect equipment for oil & gas, automotive, telecommunication, construction, transportation, energy, marine, manufacturing, medical sector, warehouse, logistics, and many other industries. Our independence means you can rely on an efficient, high-quality inspection with one of our own fully trained and competent inspectors.",
];

const sections = [
  {
    title: "Our Distinct Approach",
    copy: "At Gulf Technical Inspection, we transcend conventional norms by offering innovative solutions that extend beyond mere compliance with regulations and standards. Our focus is on risk reduction, performance improvement, and the preservation of asset integrity. As your trusted partner, we strive to deliver services that not only meet but exceed international standards in various fields.",
  },
  {
    title: "Strategic Growth and Market Presence",
    copy: "In the dynamic landscape of rapidly developing markets, we concentrate on strategic growth areas, empowering our customers to enhance performance, identify opportunities, and mitigate risks, both onshore and offshore. Our commitment extends to providing essential health, safety, and compliance support services, forming the cornerstone of our business.",
  },
  {
    title: "Prioritizing Safety and Compliance",
    copy: "At Gulf Technical Inspection, our highest priority is the reduction, if not elimination, of risks. By upholding rigorous standards, we aim to elevate industry benchmarks and offer the best possible service to our valued customers.",
  },
  {
    title: "Customer Satisfaction at the Core",
    copy: "Customer satisfaction is paramount to our ethos. A significant majority of our clientele has chosen to partner with us for many years, finding peace of mind in our unwavering commitment to delivering exceptional services. Our expertise spans across diverse industries, including oil & gas, automotive, telecommunication, construction, transportation, energy, marine, manufacturing, medical, warehousing, logistics, and more.",
  },
  {
    title: "Unrivaled Independence and Expertise",
    copy: "As an independent entity, our clients benefit from the assurance of efficient, high-quality inspections conducted by our fully trained and competent inspectors. Gulf Technical Inspection is your dedicated partner in ensuring compliance, instilling confidence, and fostering excellence in quality across industries.",
  },
  {
    title: "Our Mission",
    copy: "Our mission at Gulf Technical Inspection is to deliver unparalleled quality services, leveraging our expertise in third-party inspection, testing, calibration and management systems auditing. We are committed to ensuring the highest standards of safety, compliance, and performance across diverse sectors. Through continuous innovation, ethical practices, and a customer-centric approach, we aim to be the preferred choice for organizations and individuals seeking reliable and efficient quality control solutions. Our mission is to contribute to the success and longevity of our clients by mitigating risks, improving performance, and upholding the integrity of assets in accordance with international standards.",
  },
  {
    title: "Our Vision",
    copy: "To be the preeminent global provider of inspection, verification, training and quality assurance services, setting the standard for excellence and innovation in every industry we serve. We aspire to be recognized as the trusted partner, driving positive change and contributing to a safer, more reliable, and sustainable world.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" kicker="The practice" image="/images/training.jpg" imageAlt="The team reviewing a drawing" />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border border-navy/10 bg-sky-soft p-8 sm:p-10">
            <p className="text-xs font-bold tracking-[0.28em] text-sky uppercase">Company overview</p>
            <p className="mt-4 text-base leading-8 font-medium text-muted">{intro[0]}</p>
          </div>
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl shadow-lg">
            <Image src="/images/hero-yard.jpg" alt="A surveyor on an equipment yard" fill className="object-cover" sizes="40vw" />
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-3xl space-y-4 text-base leading-8 font-medium text-muted">
          {intro.slice(1).map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <article key={section.title} className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-navy">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 font-medium text-muted">{section.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
