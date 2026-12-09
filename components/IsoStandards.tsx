import Image from "next/image";
import Link from "next/link";

/**
 * ISO standard cards — GTI's own layout, not a grid: a featured
 * navy band for ISO 9001, then alternating horizontal rows, each
 * with its own standard's badge, a small number, the bold name,
 * and a READ MORE link. Each card's icon is its own standard's
 * badge, so the icon represents the service it sits next to:
 *
 * - ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018 use the
 *   website footer's own badge logos
 *   (public/images/badges/iso-*.png).
 * - ISO/IEC 27001:2013, ISO 50001:2018 and ISO 22000:2018 have
 *   no footer badge, so each has a badge drawn here in the same
 *   blue circular "CERTIFIED / ISO / COMPANY" seal style
 *   (public/images/badges/iso-*.svg). All six badges are GTI's
 *   own; none is copied from Times United or any other site.
 *
 * Content (the 6 standard names, in Times United's order) is
 * word for word from tuvinsp.com/certification/.
 */

const STANDARDS: {
  title: string;
  lines: [string, string?];
  href: string;
  badge: string;
  badgeAlt: string;
}[] = [
  {
    title: "ISO 9001:2015 Certification",
    lines: ["ISO 9001:2015", "Certification"],
    href: "/services/iso/iso-9001-2015",
    badge: "/images/badges/iso-9001-2015.png",
    badgeAlt: "ISO 9001:2015 certified company badge",
  },
  {
    title: "ISO 14001:2015 Certification",
    lines: ["ISO 14001:2015", "Certification"],
    href: "/services/iso/iso-14001-2015",
    badge: "/images/badges/iso-14001-2015.png",
    badgeAlt: "ISO 14001:2015 certified company badge",
  },
  {
    title: "ISO 45001:2018 Certification",
    lines: ["ISO 45001:2018", "Certification"],
    href: "/services/iso/iso-45001-2018",
    badge: "/images/badges/iso-45001-2018.png",
    badgeAlt: "ISO 45001:2018 certified company badge",
  },
  {
    title: "ISO/IEC 27001:2013 Certification",
    lines: ["ISO/IEC 27001:2013", "Certification"],
    href: "/services/iso/iso-iec-27001-2013",
    badge: "/images/badges/iso-iec-27001-2013.svg",
    badgeAlt: "ISO 27001:2013 certified company badge",
  },
  {
    title: "ISO 50001:2018 Certification",
    lines: ["ISO 50001:2018", "Certification"],
    href: "/services/iso/iso-50001-2018",
    badge: "/images/badges/iso-50001-2018.svg",
    badgeAlt: "ISO 50001:2018 certified company badge",
  },
  {
    title: "ISO 22000:2018 Certification",
    lines: ["ISO 22000:2018", "Certification"],
    href: "/services/iso/iso-22000-2018",
    badge: "/images/badges/iso-22000-2018.svg",
    badgeAlt: "ISO 22000:2018 certified company badge",
  },
];

/**
 * GTI's own standards layout: no uniform grid. The first
 * standard is a full-width navy feature band; the rest are
 * horizontal rows that alternate the badge left / right, each
 * with its number, bold name and a READ MORE link at the far
 * end. Every READ MORE opens that standard's own page.
 */
export function IsoStandards() {
  return (
    <div className="space-y-4">
      {STANDARDS.map(({ title, lines, href, badge, badgeAlt }, index) => {
        const [first, second] = lines;
        const featured = index === 0;
        const flip = index % 2 === 1;
        return (
          <div
            key={title}
            className={
              featured
                ? "rounded-2xl bg-navy p-5 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:p-6"
                : "rounded-2xl border border-navy/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:p-6"
            }
          >
            <div
              className={`flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-6 ${
                flip ? "sm:flex-row-reverse sm:text-right" : "sm:text-left"
              }`}
            >
              <div className="shrink-0 rounded-full bg-white p-1.5 shadow-sm ring-1 ring-navy/10">
                <Image
                  src={badge}
                  alt={badgeAlt}
                  width={featured ? 88 : 72}
                  height={featured ? 88 : 72}
                  className={featured ? "h-20 w-20 sm:h-[88px] sm:w-[88px]" : "h-16 w-16 sm:h-[72px] sm:w-[72px]"}
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-bold tracking-[0.22em] text-amber uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p
                  className={`mt-1 text-lg leading-snug font-extrabold sm:text-xl ${
                    featured ? "text-white" : "text-[#0b2a4a]"
                  }`}
                >
                  {first}
                  {second ? (
                    <>
                      <br />
                      {second}
                    </>
                  ) : null}
                </p>
              </div>
              <Link
                href={href}
                className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-bold whitespace-nowrap underline decoration-2 underline-offset-4 transition ${
                  featured
                    ? "text-[#C9A227] decoration-[#C9A227]/60 hover:text-white"
                    : "text-[#0b2a4a] decoration-amber hover:text-amber"
                }`}
              >
                Read More <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
