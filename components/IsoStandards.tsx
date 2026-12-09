import Image from "next/image";
import Link from "next/link";

/**
 * ISO standard cards — rich 3 x 2 grid like the Times United
 * Management System Certifications screenshot, but GTI's own
 * styling. Each card's icon is its own standard's badge, so the
 * icon represents the service it sits next to:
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
 * Rich standard cards: white card inside a thick GTI navy-to-gold
 * gradient border (#002855 / #003A77 navy to #a27b35 / #C9A227 gold),
 * the standard's own badge, bold name, and a READ MORE button — the
 * rich look of the Times United reference, GTI's own badges and
 * styling. 3 across on desktop, 2 rows of 3, like the reference.
 * Every READ MORE opens that standard's own page.
 */
export function IsoStandards() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
      {STANDARDS.map(({ title, lines, href, badge, badgeAlt }) => {
        const [first, second] = lines;
        return (
          <div
            key={title}
            className="rounded-sm bg-[linear-gradient(135deg,#002855,#003A77,#a27b35,#C9A227)] p-[5px] shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-full min-h-[250px] flex-col items-center justify-between gap-3 bg-white px-3 py-6 text-center">
              <div className="flex flex-col items-center gap-3">
                <Image
                  src={badge}
                  alt={badgeAlt}
                  width={64}
                  height={64}
                  className="h-16 w-16"
                />
                <p className="text-base leading-snug font-extrabold text-[#0b2a4a] sm:text-lg">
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
                className="rounded-sm border-2 border-[#0b2a4a] px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#0b2a4a] uppercase transition hover:bg-navy hover:border-navy hover:text-white"
              >
                Read more
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
