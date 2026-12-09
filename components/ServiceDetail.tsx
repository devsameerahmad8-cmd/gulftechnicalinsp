import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceAside } from "@/components/ServiceAside";

export function ServiceDetail({
  title,
  lede,
  points = [],
  pointsHeading,
  active,
  panel,
  panelAfterPoints = false,
  image,
  imageAlt = "",
}: {
  title: string;
  lede: string;
  points?: { title: string; copy: string }[];
  pointsHeading?: string;
  active: string;
  panel?: ReactNode;
  /** When true, the panel renders after the points instead of before them. */
  panelAfterPoints?: boolean;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <>
      <PageHero title={title} kicker="Services" image={image} imageAlt={imageAlt} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[280px_1fr]">
        <ServiceAside active={active} />
        <article className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{title}</h2>
            <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-amber to-sky" aria-hidden="true" />
            <p className="mt-4 max-w-2xl text-base leading-8 font-medium text-muted">{lede}</p>
          </div>
          {image ? (
            <div className="relative h-56 overflow-hidden rounded-2xl sm:h-72">
              <Image src={image} alt={imageAlt} fill className="object-cover" sizes="(min-width: 1024px) 60vw, 100vw" />
            </div>
          ) : null}
          {panel && !panelAfterPoints ? panel : null}
          {points.length > 0 ? (
            <>
              {pointsHeading ? (
                <h3 className="text-2xl font-bold tracking-tight text-navy">{pointsHeading}</h3>
              ) : null}
              <div className="grid gap-4 sm:grid-cols-2">
                {points.map((point, index) => (
              <div key={point.title} className="relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(11,42,74,0.10)]">
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber to-sky" aria-hidden="true" />
                <span className="text-xs font-bold tracking-[0.22em] text-amber uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-bold text-navy">{point.title}</h3>
                <p className="mt-2 text-sm leading-7 font-medium text-muted">{point.copy}</p>
              </div>
                ))}
              </div>
            </>
          ) : null}
          {panel && panelAfterPoints ? panel : null}
          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white shadow-md shadow-navy/20 transition hover:bg-amber hover:text-navy-deep"
          >
            Ask the duty desk
          </Link>
        </article>
      </section>
    </>
  );
}
