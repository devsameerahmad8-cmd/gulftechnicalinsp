import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { InspectionQuote } from "@/components/InspectionQuote";
import { PageHero } from "@/components/PageHero";
import { ServiceAside } from "@/components/ServiceAside";
import { inspectionTopics } from "@/lib/inspectionTopics";

export const metadata: Metadata = {
  title: "Third-Party Inspection Services in Saudi Arabia",
  description:
    "Third-party inspection of cranes, lifting gear, pressure systems and welded plant across Saudi Arabia — Dammam, Riyadh, Jeddah, Jubail.",
  alternates: { canonical: "/services/inspection" },
  openGraph: { url: "https://www.gulftechnicalinspection.com/services/inspection" },
};

const reasons = [
  "Experienced team with a comprehensive understanding of the latest regulations",
  "Expert team of qualified inspectors operating nationwide, supported by a central planning team",
  "Innovative approach to inspections with online tools to add value including 24/7 access to inspection report verification",
  "Mobile plant team of inspectors who specialise in the inspection of \u2018on hire\u2019 equipment to support inspections of mobile assets",
];

export default function InspectionPage() {
  return (
    <>
      <PageHero
        title="Inspection"
        kicker="Services"
        image="/images/hero-yard.jpg"
        imageAlt="Surveyor beside heavy equipment"
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[280px_1fr]">
        <ServiceAside active="/services/inspection" />
        <div className="min-w-0 space-y-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Inspection Services</h2>
              <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-amber to-sky" aria-hidden="true" />
              <p className="mt-4 text-base leading-8 font-medium text-muted">
                Gulf Technical Inspection is a well-recognized authority in ensuring the safety and compliance of customer-owned equipment and personnel within the workplace. Our expertise extends to a wide spectrum of workplace equipment, including but not limited to lifting equipment, earthmoving machinery, access equipment, industrial doors, pressure systems, local exhaust ventilation systems, fall protection systems, height safety equipment, electrical equipment and building facades. In the realm of Electrical Testing, our division offers a comprehensive range of services, including Electrical Testing and Fixed Wire Testing, among others.
              </p>
            </div>
            <a
              href="#quote"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-navy px-6 py-4 text-center text-sm font-bold tracking-[0.14em] text-white uppercase shadow-md shadow-navy/20 transition hover:bg-amber hover:text-navy-deep sm:h-28 sm:w-36"
            >
              Get a quote!
            </a>
          </div>

          <div className="space-y-4 text-base leading-8 font-medium text-muted">
            <p>
              Over the years, Gulf Technical Inspection has emerged as the foremost independent inspection body in Saudi Arabia. We specialize in conducting Thorough Examinations on a diverse array of equipment, encompassing mobile, tower, and overhead cranes, lifting accessories, earthmoving machinery, elevators and escalators, access equipment, industrial doors, pressure systems, ventilation systems, fall protection systems, height safety equipment, electrical equipment and building facades.
            </p>
            <p>
              Our team of seasoned inspectors conducts inspections across a multitude of workplace environments, ensuring compliance with health and safety standards as outlined in SASO regulations, ASME, LOLER, PUWER, ASTM and Aama.
            </p>
            <p>
              At the core of our mission is an unwavering commitment to customer satisfaction. The majority of our clients have chosen to avail of our services for several years, providing them with a profound sense of security. We cater to diverse industries, including oil &amp; gas, automotive, telecommunications, construction, transportation, energy, marine, manufacturing, healthcare, warehousing, logistics, and many others.
            </p>
            <p>
              Our independence assures you of a proficient and top-tier inspection experience delivered by our well-trained and highly competent inspectors.
            </p>
            <p className="font-semibold text-navy">Our inspection capabilities cover a wide range of disciplines, including:</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {inspectionTopics.map((item) => (
              <article key={item.slug} className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white text-center shadow-sm transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(11,42,74,0.12)]">
                <span className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-amber via-sky to-navy" aria-hidden="true" />
                <div className="relative h-44">
                  <Image src={item.image} alt={item.alt} fill className="object-cover transition duration-700 group-hover:scale-[1.04]" sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" aria-hidden="true" />
                </div>
                <div className="flex flex-1 flex-col items-center px-5 py-6">
                  <h3 className="flex min-h-14 items-center text-lg leading-snug font-bold text-navy">{item.title}</h3>
                  <Link
                    href={`/services/inspection/${item.slug}`}
                    className="mt-5 inline-flex rounded-lg border border-navy/15 bg-navy px-4 py-2 text-xs font-bold tracking-[0.14em] text-white uppercase transition group-hover:border-amber group-hover:bg-amber group-hover:text-navy-deep"
                  >
                    Read more
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight text-navy">Why Us?</h2>
            <p className="mt-3 text-base leading-8 font-medium text-muted">
              Benefits of choosing Gulf Technical Inspection for your lifting equipment inspections:
            </p>
            <ul className="mt-5 space-y-3">
              {reasons.map((reason) => (
                <li key={reason} className="flex gap-3 text-sm leading-7 font-medium text-muted">
                  <Icon name="check" className="mt-1.5 h-4 w-4 shrink-0 text-sky" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="quote" className="scroll-mt-36 grid items-start gap-6 lg:grid-cols-2">
            <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80 lg:h-full lg:min-h-[28rem]">
              <Image
                src="/images/inspection.jpg"
                alt="Gloved hands checking a crane hook"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 36vw, 100vw"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-navy">Get a quote</h2>
              <p className="mt-3 mb-6 text-sm leading-7 font-medium text-muted">
                Tell us the site, the equipment, and the date you need someone there.
              </p>
              <InspectionQuote />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
