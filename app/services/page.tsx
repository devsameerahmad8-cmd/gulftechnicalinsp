import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServiceAside } from "@/components/ServiceAside";
import { ServiceCard } from "@/components/ServiceCard";
import { serviceLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Inspection, Testing, Calibration & Training Services in Saudi Arabia",
  description:
    "Third-party inspection, testing, calibration, ISO certification, training and personal certification across Saudi Arabia — Dammam, Riyadh, Jeddah, Jubail.",
  alternates: { canonical: "/services" },
  openGraph: { url: "https://www.gulftechnicalinspection.com/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        kicker="What we offer"
        image="/images/iso.jpg"
        imageAlt="Inspectors reviewing quality documents together"
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[280px_1fr]">
        <ServiceAside active="/services" />
        <div className="grid gap-5 sm:grid-cols-2">
          {serviceLinks.map((service) => (
            <ServiceCard key={service.href} {...service} level="h2" action="Open this service" />
          ))}
        </div>
      </section>
    </>
  );
}
