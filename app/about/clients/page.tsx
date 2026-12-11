import type { Metadata } from "next";
import Image from "next/image";
import { ClientCarousel } from "@/components/ClientCarousel";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Our Clients",
  description:
    "Clients of Gulf Technical Inspection — government, semi-government and private-sector teams across Saudi Arabia.",
  alternates: { canonical: "/about/clients" },
};

export default function ClientsPage() {
  return (
    <>
      <PageHero
        title="Our Clients"
        kicker="Who we sit with"
        image="/images/iso.jpg"
        imageAlt="Inspectors meeting with client teams"
      />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="relative mb-10 h-56 overflow-hidden rounded-2xl sm:h-72">
          <Image
            src="/images/training.jpg"
            alt="GTI inspectors working with client crews"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <ClientCarousel />
        <div className="mx-auto mt-10 max-w-3xl space-y-4 text-base leading-8 font-medium text-muted">
          <p>
            We work with engineering and contracting teams across Saudi Arabia, supporting organisations that operate plants, ports, and buildings. Our inspections and training complement each client&rsquo;s safety and maintenance plans. We build long-term working relationships by delivering consistent, reliable reports at every site.
          </p>
        </div>
      </section>
    </>
  );
}
