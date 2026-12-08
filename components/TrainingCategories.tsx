import Link from "next/link";
import { trainingCategories } from "@/lib/trainingCategories";

/**
 * Training category cards — rich 4 x 4 grid like the Times United
 * training screenshot, but GTI's own styling and GTI's own
 * hand-drawn icons. Every icon below is drawn here as inline SVG
 * for GTI; none is copied from Times United or any other site.
 * Each icon shows what its training category is about.
 *
 * Content (the 16 category names, in Times United's order) is
 * word for word from tuvinsp.com/training/.
 */

const ICON = "h-16 w-16";

function HealthSafetyIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* hard hat over a shield */}
      <path d="M32 8a16 16 0 0 1 16 16v4H16v-4A16 16 0 0 1 32 8z" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M12 28h40v4H12z" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M32 34l10 4v8c0 7-5 12-10 14-5-2-10-7-10-14v-8z" fill="#e8f6fc" stroke="#00a651" strokeWidth="2.5" />
      <path d="M27 43l4 4 7-8" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FirstAidIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* first-aid kit with a red cross */}
      <rect x="12" y="20" width="40" height="30" rx="5" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="24" y="14" width="16" height="8" rx="3" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M32 27v16M24 35h16" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" />
      <path d="M12 34h40" stroke="#0b7cc4" strokeWidth="2" />
    </svg>
  );
}

function FireSafetyIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* flame over a fire extinguisher */}
      <path d="M32 6c6 9 12 13 12 22a12 12 0 0 1-24 0c0-5 3-8 5-12 1 3 3 4 4 4 .5-5 1-10 3-14z" fill="#f59e0b" stroke="#e11d48" strokeWidth="2" />
      <rect x="24" y="40" width="16" height="14" rx="4" fill="#e11d48" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M32 40v-4" stroke="#0b2a4a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M40 46h8" stroke="#0b2a4a" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function FoodSafetyIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* serving cloche with a check */}
      <path d="M12 44a20 14 0 0 1 40 0z" fill="#e8f6fc" stroke="#0b7cc4" strokeWidth="2.5" />
      <circle cx="32" cy="26" r="3" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M8 48h48" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 36l3 3 5-6" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RiskAssessmentIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* clipboard with a warning triangle */}
      <rect x="16" y="10" width="32" height="44" rx="4" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="24" y="6" width="16" height="8" rx="3" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M32 22l9 14H23z" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 29v5" stroke="#0b2a4a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="38" r="1.6" fill="#0b2a4a" />
      <path d="M22 46h20" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function HeightRescueIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* worker in a harness hanging from a rope, lifeline */}
      <path d="M32 4v14" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="24" r="6" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M32 30v12M32 34l-9 5M32 34l9 5M32 42l-6 12M32 42l6 12" fill="none" stroke="#0b7cc4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 54h36" stroke="#00a651" strokeWidth="3" strokeLinecap="round" />
      <path d="M46 14a8 8 0 0 1 8 8" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function ManualHandlingIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* person lifting a box */}
      <circle cx="24" cy="14" r="6" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M24 22v14M24 26l-8 6M24 26l8-2" fill="none" stroke="#0b7cc4" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 36l-5 16M24 36l7 16" fill="none" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <rect x="38" y="24" width="16" height="14" rx="2" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M38 31h16" stroke="#0b2a4a" strokeWidth="2" />
    </svg>
  );
}

function LeadAuditorIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* magnifier over an audit checklist */}
      <rect x="10" y="10" width="30" height="40" rx="4" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M18 20l4 4 6-7M18 32h12M18 40h12" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="44" cy="40" r="11" fill="#e8f6fc" stroke="#0b7cc4" strokeWidth="3" />
      <path d="M52 48l8 8" stroke="#0b2a4a" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function AccidentInvestigationIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* crashed vehicle mark under a magnifier */}
      <path d="M10 40l10-12 8 6 10-10 12 8" fill="none" stroke="#e11d48" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="44" r="10" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M42 44h4l2-3 2 5" fill="none" stroke="#00a651" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M54 52l6 6" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function ConfinedSpacesIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* tunnel / pipe opening with a worker inside */}
      <ellipse cx="32" cy="34" rx="20" ry="22" fill="#0b2a4a" />
      <ellipse cx="32" cy="34" rx="14" ry="16" fill="#e8f6fc" stroke="#0b7cc4" strokeWidth="2.5" />
      <circle cx="32" cy="28" r="4" fill="#fde68a" stroke="#0b2a4a" strokeWidth="1.5" />
      <path d="M26 40h12l-3 8H29z" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="1.5" />
      <path d="M14 56h36" stroke="#00a651" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function TeachingTrainingIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* trainer at a presentation board */}
      <rect x="12" y="10" width="40" height="28" rx="3" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M18 20h16M18 26h10M18 32h20" stroke="#0b7cc4" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M40 26l5 5-5 5" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="28" cy="48" r="5" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M20 56a8 8 0 0 1 16 0" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2" />
    </svg>
  );
}

function EnvironmentalIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* leaf over a globe */}
      <circle cx="32" cy="34" r="18" fill="#e8f6fc" stroke="#0b7cc4" strokeWidth="2.5" />
      <path d="M16 30c6-2 12 0 16 4M18 42c8 2 18-2 24-8" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M34 8c10 2 14 10 12 18-8 2-16-2-18-10-1-4 2-8 6-8z" fill="#00a651" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M38 14c-2 5-5 8-9 10" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function RiggingIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* crane hook with a sling holding a load */}
      <path d="M32 6v10" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 16a8 8 0 1 0 12 6" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
      <path d="M36 22l-6 4" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 26L18 44M34 26l12 18" stroke="#0b7cc4" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="14" y="44" width="36" height="10" rx="2" fill="#0b2a4a" />
      <path d="M20 49h24" stroke="#00a651" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ScaffoldingIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* scaffold frame with planks */}
      <path d="M16 8v48M48 8v48M16 16h32M16 32h32M16 48h32" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 16l32 16M48 16L16 32" stroke="#0b7cc4" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="12" y="48" width="40" height="5" rx="2" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <circle cx="32" cy="8" r="3" fill="#00a651" stroke="#0b2a4a" strokeWidth="1.5" />
    </svg>
  );
}

function OperatorTrainingIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* operator in a crane cab with a hard hat */}
      <path d="M14 12h28a8 8 0 0 1 8 8v14H14z" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" />
      <circle cx="30" cy="26" r="6" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M24 24a6 6 0 0 1 12 0v-2a6 6 0 0 0-12 0" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="1.5" />
      <path d="M20 36h20l-3 8H23z" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M14 50h36" stroke="#00a651" strokeWidth="3" strokeLinecap="round" />
      <circle cx="22" cy="50" r="4" fill="#fff" stroke="#0b2a4a" strokeWidth="2" />
      <circle cx="42" cy="50" r="4" fill="#fff" stroke="#0b2a4a" strokeWidth="2" />
    </svg>
  );
}

function AuditingIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* audit report with ticks and a seal */}
      <rect x="12" y="8" width="34" height="48" rx="4" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M20 18l3 3 5-6M20 30l3 3 5-6M20 42l3 3 5-6" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="46" r="10" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M42 46l3 3 5-6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS: Record<string, () => React.ReactNode> = {
  "health-safety": HealthSafetyIcon,
  "first-aid": FirstAidIcon,
  "fire-safety": FireSafetyIcon,
  "food-safety": FoodSafetyIcon,
  "risk-assessment": RiskAssessmentIcon,
  "height-rescue": HeightRescueIcon,
  "manual-handling": ManualHandlingIcon,
  "lead-auditor": LeadAuditorIcon,
  "accident-investigation": AccidentInvestigationIcon,
  "working-in-confined-spaces": ConfinedSpacesIcon,
  "teaching-training": TeachingTrainingIcon,
  "environmental-protection": EnvironmentalIcon,
  "rigging-slinging": RiggingIcon,
  "scaffolding-safety": ScaffoldingIcon,
  "operator-training": OperatorTrainingIcon,
  "auditing-inspection": AuditingIcon,
};

/**
 * Rich category cards: white card inside a thick GTI navy-to-gold
 * gradient border (#002855 / #003A77 navy to #a27b35 / #C9A227 gold),
 * GTI's own coloured icon on top, bold centred
 * title, and a READ MORE button — the rich look of the reference,
 * GTI's own icons and styling. 4 across on desktop, like the
 * reference. Every READ MORE opens that category's own page.
 */
export function TrainingCategories() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {trainingCategories.map((category) => {
        const Icon = ICONS[category.icon] ?? HealthSafetyIcon;
        const [first, second] = category.lines;
        return (
          <div
            key={category.slug}
            className="rounded-sm bg-[linear-gradient(135deg,#002855,#003A77,#a27b35,#C9A227)] p-[5px] shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-full min-h-[240px] flex-col items-center justify-between gap-3 bg-white px-3 py-6 text-center">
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
                href={`/services/training/${category.slug}`}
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
