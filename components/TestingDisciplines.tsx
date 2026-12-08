import Link from "next/link";

/**
 * Testing discipline cards — rich 4 / 3 grid like the Times United
 * testing screenshot, but GTI's own styling and GTI's own
 * hand-drawn icons. Every icon below is drawn here as inline SVG
 * for GTI; none is copied from Times United or any other site.
 * Each icon shows what its testing discipline tests.
 *
 * Content (the 7 discipline names, in Times United's order) is
 * word for word from tuvinsp.com/testing/.
 */

const ICON = "h-16 w-16";

function ConstructionMaterialIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* stacked bricks / concrete test blocks with a trowel */}
      <rect x="10" y="36" width="18" height="12" rx="1" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="30" y="36" width="18" height="12" rx="1" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="20" y="22" width="18" height="12" rx="1" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="38" y="22" width="10" height="12" rx="1" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="28" y="8" width="14" height="12" rx="1" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M10 52h44" stroke="#00a651" strokeWidth="3" strokeLinecap="round" />
      <path d="M52 14l4-4M56 18l4-4" stroke="#00a651" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function NonDestructiveIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* ultrasonic probe over a weld seam, sound waves */}
      <rect x="10" y="38" width="44" height="12" rx="2" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M32 38v12" stroke="#e11d48" strokeWidth="3" strokeLinecap="round" />
      <path d="M26 38l3 6 3-6 3 6" fill="none" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 30l4-6 4 6 4-6" fill="none" stroke="#0b7cc4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 26a14 14 0 0 1 6-10M40 26a14 14 0 0 0-6-10" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="12" r="3" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
    </svg>
  );
}

function FacadeIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* building facade with windows, water spray on the glass */}
      <rect x="16" y="10" width="32" height="44" rx="2" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="22" y="16" width="8" height="8" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="1.5" />
      <rect x="34" y="16" width="8" height="8" fill="#fff" stroke="#0b2a4a" strokeWidth="1.5" />
      <rect x="22" y="28" width="8" height="8" fill="#fff" stroke="#0b2a4a" strokeWidth="1.5" />
      <rect x="34" y="28" width="8" height="8" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="1.5" />
      <rect x="22" y="40" width="20" height="8" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="1.5" />
      <path d="M52 12c2 3 2 5 0 6s-4-1-2-4 0-2 2-2z" fill="#3ba8d8" />
      <path d="M56 22c2 3 2 5 0 6s-4-1-2-4 0-2 2-2z" fill="#3ba8d8" />
      <path d="M8 54h48" stroke="#00a651" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function PullOutIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* anchor bolt in a concrete block, pulled upward */}
      <rect x="12" y="40" width="40" height="14" rx="2" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M28 40v-8a4 4 0 0 1 8 0v8" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M32 32V12" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M26 18l6-6 6 6" fill="none" stroke="#00a651" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 46h8M38 46h8" stroke="#0b7cc4" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M44 8a8 8 0 0 1 6 6" fill="none" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function TorqueTestingIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* torque wrench on a hex bolt, with a round torque dial */}
      <path d="M12 50l22-22" stroke="#0b2a4a" strokeWidth="7" strokeLinecap="round" />
      <path d="M12 50l22-22" stroke="#3ba8d8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M34 28l6-6 8 2-2 8-6 6z" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <circle cx="48" cy="14" r="10" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M48 14l5-5" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M44 8v2M52 8v2M48 6v1" stroke="#0b7cc4" strokeWidth="2" strokeLinecap="round" />
      <rect x="8" y="48" width="10" height="7" rx="3" fill="#00a651" />
    </svg>
  );
}

function ElectricalSafetyIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* plug and socket with a safety-check shield */}
      <rect x="12" y="20" width="20" height="26" rx="5" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M18 20v-6M26 20v-6" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 30l-4 8h8z" fill="#e11d48" stroke="#0b2a4a" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M40 22l10 4v8c0 7-5 12-10 14-5-2-10-7-10-14v-8z" fill="#e8f6fc" stroke="#00a651" strokeWidth="2.5" />
      <path d="M35 33l4 4 7-8" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 46v8" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function PaintingThicknessIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* paint roller coating a surface, thickness gauge below */}
      <rect x="12" y="14" width="26" height="12" rx="6" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M38 20h8v6a4 4 0 0 1-4 4h-4" fill="none" stroke="#0b2a4a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M38 30v18" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 26c2 3 2 5 0 6s-4-1-2-4 0-2 2-2z" fill="#3ba8d8" />
      <rect x="12" y="48" width="40" height="6" rx="2" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M16 48V40M28 48V40M40 48V40" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const DISCIPLINES: {
  title: string;
  lines: [string, string?];
  href: string;
  Icon: () => React.ReactNode;
}[] = [
  {
    title: "Construction Material Testing",
    lines: ["Construction Material", "Testing"],
    href: "/services/testing/construction-material-testing",
    Icon: ConstructionMaterialIcon,
  },
  {
    title: "Non-Destructive Testing",
    lines: ["Non-Destructive", "Testing"],
    href: "/services/testing/non-destructive-testing",
    Icon: NonDestructiveIcon,
  },
  {
    title: "Façade / AAMA Testing",
    lines: ["Façade / AAMA", "Testing"],
    href: "/services/testing/facade-aama-testing",
    Icon: FacadeIcon,
  },
  {
    title: "Pull Out Load Testing",
    lines: ["Pull Out Load", "Testing"],
    href: "/services/testing/pull-out-load-testing",
    Icon: PullOutIcon,
  },
  {
    title: "Torque Testing",
    lines: ["Torque", "Testing"],
    href: "/services/testing/torque-testing",
    Icon: TorqueTestingIcon,
  },
  {
    title: "Electrical Safety Testing",
    lines: ["Electrical Safety", "Testing"],
    href: "/services/testing/electrical-safety-testing",
    Icon: ElectricalSafetyIcon,
  },
  {
    title: "Painting/Coating Thickness Testing",
    lines: ["Painting/Coating", "Thickness Testing"],
    href: "/services/testing/painting-thickness-testing",
    Icon: PaintingThicknessIcon,
  },
];

/**
 * Rich discipline cards: white card inside a thick GTI navy-to-gold
 * gradient border (#002855 / #003A77 navy to #a27b35 / #C9A227 gold),
 * name, and a READ MORE button — the rich look of the reference,
 * GTI's own icons and styling. 4 across on the first row, 3 on the
 * second, like the reference. Every READ MORE opens that
 * discipline's own page.
 */
export function TestingDisciplines() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {DISCIPLINES.map(({ title, lines, href, Icon }) => {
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
