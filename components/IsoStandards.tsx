import Link from "next/link";

/**
 * ISO standard cards — rich 3 x 2 grid like the Times United
 * Management System Certifications screenshot, but GTI's own
 * styling and GTI's own hand-drawn icons. Every icon below is
 * drawn here as inline SVG for GTI; none is copied from Times
 * United or any other site. Each icon shows what its standard
 * is about.
 *
 * Content (the 6 standard names, in Times United's order) is
 * word for word from tuvinsp.com/certification/.
 */

const ICON = "h-16 w-16";

function QualityIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* clipboard with a quality checklist and a big check */}
      <rect x="16" y="8" width="32" height="48" rx="4" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="24" y="4" width="16" height="8" rx="3" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M24 22h16M24 30h16" stroke="#0b7cc4" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 40l4 4 8-9" fill="none" stroke="#00a651" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EnvironmentalIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* a leaf growing out of the earth, sun above */}
      <path d="M32 52V30" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 34C32 20 42 12 54 12c0 14-10 22-22 22z" fill="#00a651" stroke="#0b2a4a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 34C32 22 24 16 14 16c0 11 8 18 18 18z" fill="#3ba8d8" stroke="#0b2a4a" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="48" cy="10" r="5" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M12 52h40" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function SafetyIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* hard hat with a shield check */}
      <path d="M12 40a20 20 0 0 1 8-16 20 20 0 0 1 24 0 20 20 0 0 1 8 16v4H12z" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="8" y="40" width="48" height="7" rx="3" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M28 24v-8h8v8" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M44 48l3 3 5-6" fill="none" stroke="#00a651" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InfoSecurityIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* padlock over a shield, keyhole in the middle */}
      <path d="M32 8l18 7v14c0 12-8 20-18 25-10-5-18-13-18-25V15z" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="22" y="28" width="20" height="18" rx="3" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M26 28v-5a6 6 0 0 1 12 0v5" fill="none" stroke="#0b2a4a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="35" r="3" fill="#fff" stroke="#0b2a4a" strokeWidth="1.5" />
      <path d="M32 38v4" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function EnergyIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* lightning bolt in a plug / energy circle */}
      <circle cx="32" cy="32" r="24" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M36 12L18 36h10l-3 16 18-24H33z" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 54h10M40 54h10" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function FoodSafetyIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* wheat stalk on a plate with a check */}
      <path d="M32 52V20" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 36c-6-1-10-6-10-12 6 1 10 6 10 12z" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 36c6-1 10-6 10-12-6 1-10 6-10 12z" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 24c-5-1-8-5-8-10 5 1 8 5 8 10z" fill="#00a651" stroke="#0b2a4a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 24c5-1 8-5 8-10-5 1-8 5-8 10z" fill="#00a651" stroke="#0b2a4a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 52h40" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="48" r="7" fill="#fff" stroke="#00a651" strokeWidth="2.5" />
      <path d="M47 48l2 2 4-4" fill="none" stroke="#00a651" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const STANDARDS: {
  title: string;
  lines: [string, string?];
  href: string;
  Icon: () => React.ReactNode;
}[] = [
  {
    title: "ISO 9001:2015 Certification",
    lines: ["ISO 9001:2015", "Certification"],
    href: "/services/iso/iso-9001-2015",
    Icon: QualityIcon,
  },
  {
    title: "ISO 14001:2015 Certification",
    lines: ["ISO 14001:2015", "Certification"],
    href: "/services/iso/iso-14001-2015",
    Icon: EnvironmentalIcon,
  },
  {
    title: "ISO 45001:2018 Certification",
    lines: ["ISO 45001:2018", "Certification"],
    href: "/services/iso/iso-45001-2018",
    Icon: SafetyIcon,
  },
  {
    title: "ISO/IEC 27001:2013 Certification",
    lines: ["ISO/IEC 27001:2013", "Certification"],
    href: "/services/iso/iso-iec-27001-2013",
    Icon: InfoSecurityIcon,
  },
  {
    title: "ISO 50001:2018 Certification",
    lines: ["ISO 50001:2018", "Certification"],
    href: "/services/iso/iso-50001-2018",
    Icon: EnergyIcon,
  },
  {
    title: "ISO 22000:2018 Certification",
    lines: ["ISO 22000:2018", "Certification"],
    href: "/services/iso/iso-22000-2018",
    Icon: FoodSafetyIcon,
  },
];

/**
 * Rich standard cards: white card inside a thick GTI navy-to-gold
 * gradient border (#002855 / #003A77 navy to #a27b35 / #C9A227 gold),
 * GTI's own icon, bold name, and a READ MORE button — the rich look
 * of the Times United reference, GTI's own icons and styling.
 * 3 across on desktop, 2 rows of 3, like the reference.
 * Every READ MORE opens that standard's own page.
 */
export function IsoStandards() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
      {STANDARDS.map(({ title, lines, href, Icon }) => {
        const [first, second] = lines;
        return (
          <div
            key={title}
            className="rounded-sm bg-[linear-gradient(135deg,#002855,#003A77,#a27b35,#C9A227)] p-[5px] shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-full min-h-[250px] flex-col items-center justify-between gap-3 bg-white px-3 py-6 text-center">
              <div className="flex flex-col items-center gap-3">
                <Icon />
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
