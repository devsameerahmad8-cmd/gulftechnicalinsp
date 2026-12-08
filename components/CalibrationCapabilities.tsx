/**
 * Calibration capability cards — rich grid like the Times United
 * screenshot's layout, but with GTI's own styling and GTI's own
 * hand-drawn icons. Every icon below is drawn here as inline SVG
 * for GTI; none is copied from Times United or any other site.
 * Each icon shows what its calibration type measures.
 *
 * Content (the 11 capability names, in Times United's order) is
 * word for word from tuvinsp.com/calibration/.
 */

const ICON = "h-16 w-16";

function DimensionalIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* vernier caliper measuring a block, over a ruler */}
      <rect x="10" y="26" width="30" height="12" rx="2" fill="#0b7cc4" />
      <rect x="10" y="26" width="30" height="4" rx="2" fill="#3ba8d8" />
      <rect x="40" y="14" width="5" height="34" rx="1.5" fill="#0b2a4a" />
      <rect x="46" y="14" width="5" height="34" rx="1.5" fill="#0b2a4a" />
      <rect x="40" y="14" width="11" height="6" rx="1.5" fill="#00a651" />
      <path d="M12 52h40" stroke="#0b2a4a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 52v-4M22 52v-4M32 52v-4M42 52v-4M52 52v-4" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="25" cy="32" r="3" fill="#fff" />
    </svg>
  );
}

function PressureIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* round pressure gauge on a stand */}
      <circle cx="32" cy="28" r="18" fill="#fff" stroke="#0b2a4a" strokeWidth="3" />
      <path d="M20 28a12 12 0 0 1 24 0" fill="none" stroke="#00a651" strokeWidth="3" />
      <path d="M32 28 40 20" stroke="#e11d48" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="28" r="3" fill="#0b2a4a" />
      <path d="M24 22l2 2M40 22l-2 2M32 16v3" stroke="#0b7cc4" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="26" y="46" width="12" height="6" rx="2" fill="#0b7cc4" />
      <path d="M28 52h8" stroke="#0b2a4a" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function TemperatureIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* two thermometers, one cold one hot */}
      <rect x="14" y="8" width="10" height="34" rx="5" fill="#e8f6fc" stroke="#0b7cc4" strokeWidth="2.5" />
      <rect x="17" y="26" width="4" height="16" rx="2" fill="#0b7cc4" />
      <circle cx="19" cy="46" r="7" fill="#0b7cc4" />
      <rect x="40" y="8" width="10" height="34" rx="5" fill="#fff7ed" stroke="#e11d48" strokeWidth="2.5" />
      <rect x="43" y="16" width="4" height="26" rx="2" fill="#f59e0b" />
      <circle cx="45" cy="46" r="7" fill="#e11d48" />
    </svg>
  );
}

function TorqueIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* torque wrench turning a bolt */}
      <path d="M14 50 38 26" stroke="#0b2a4a" strokeWidth="7" strokeLinecap="round" />
      <path d="M14 50 38 26" stroke="#3ba8d8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M38 26l8-8 6 2-2 6-8 8z" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <circle cx="50" cy="16" r="5" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="8" y="48" width="12" height="8" rx="3" fill="#00a651" />
      <path d="M44 34a12 12 0 0 1 10 10" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M54 44l3-1" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function FlowIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* pipe bend with a flow meter and a drop */}
      <path d="M12 20h24a12 12 0 0 1 12 12v20" fill="none" stroke="#0b7cc4" strokeWidth="7" strokeLinecap="round" />
      <path d="M12 20h24a12 12 0 0 1 12 12v20" fill="none" stroke="#3ba8d8" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="20" r="8" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M32 20l4-4" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M48 44c3 4 3 7 0 9s-6-1-3-5 0-4 3-4z" fill="#0b7cc4" />
      <path d="M14 14h8M14 26h8" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function ForceIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* hydraulic press pushing down on a block */}
      <rect x="14" y="8" width="36" height="8" rx="2" fill="#0b2a4a" />
      <rect x="28" y="16" width="8" height="12" fill="#0b7cc4" />
      <path d="M20 28h24l-4 8H24z" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <rect x="18" y="40" width="28" height="8" rx="2" fill="#00a651" />
      <path d="M14 52h36" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 22l-3 4M42 22l3 4" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function MassIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* balance scale with weighing pans */}
      <path d="M32 10v38" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 16h36" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 16l-6 14h12z" fill="#e8f6fc" stroke="#0b7cc4" strokeWidth="2.5" />
      <path d="M50 16l-6 14h12z" fill="#e8f6fc" stroke="#0b7cc4" strokeWidth="2.5" />
      <circle cx="32" cy="8" r="3" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
      <rect x="24" y="48" width="16" height="5" rx="2" fill="#0b2a4a" />
      <path d="M10 22h8M46 22h8" stroke="#00a651" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function VacuumIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* vacuum chamber dome with a gauge inside */}
      <path d="M14 48a18 18 0 0 1 36 0z" fill="#e8f6fc" stroke="#0b7cc4" strokeWidth="3" />
      <circle cx="32" cy="36" r="6" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M32 36l4-4" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="10" y="48" width="44" height="6" rx="2" fill="#0b2a4a" />
      <path d="M46 18a10 10 0 0 1 6 8" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="52" cy="14" r="2.5" fill="#00a651" />
    </svg>
  );
}

function ElectricalIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* digital multimeter with red and black probes */}
      <rect x="20" y="10" width="24" height="38" rx="5" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2.5" />
      <rect x="25" y="16" width="14" height="9" rx="2" fill="#0b7cc4" />
      <path d="M28 20.5h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="34" r="6" fill="#fff" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M32 34l3-3" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 48l-6 8M40 48l6 8" stroke="#0b2a4a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="18" cy="56" r="2" fill="#e11d48" />
      <circle cx="46" cy="56" r="2" fill="#0b2a4a" />
    </svg>
  );
}

function HumidityIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* water drop with a humidity reading dial */}
      <path d="M32 8c8 12 14 20 14 28a14 14 0 0 1-28 0c0-8 6-16 14-28z" fill="#3ba8d8" stroke="#0b7cc4" strokeWidth="2.5" />
      <path d="M26 38a6 6 0 0 0 5 6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="38" r="9" fill="#fff" stroke="#0b2a4a" strokeWidth="2" />
      <path d="M28 38h3l2-3 2 5 2-2" fill="none" stroke="#00a651" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 12v6M53 15h-6" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function OnSiteIcon() {
  return (
    <svg viewBox="0 0 64 64" className={ICON} aria-hidden="true">
      {/* technician on site with a magnifier and tool case */}
      <circle cx="26" cy="16" r="7" fill="#fde68a" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M16 34a10 10 0 0 1 20 0v10H16z" fill="#0b7cc4" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M20 44v8M32 44v8" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="46" cy="24" r="8" fill="#e8f6fc" stroke="#0b2a4a" strokeWidth="2.5" />
      <path d="M52 30l6 6" stroke="#0b2a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M42 24h8M46 20v8" stroke="#00a651" strokeWidth="2" strokeLinecap="round" />
      <rect x="8" y="50" width="14" height="8" rx="2" fill="#f59e0b" stroke="#0b2a4a" strokeWidth="2" />
    </svg>
  );
}

const ICONS: Record<string, () => React.ReactNode> = {
  Dimensional: DimensionalIcon,
  Pressure: PressureIcon,
  Temperature: TemperatureIcon,
  Torque: TorqueIcon,
  Flow: FlowIcon,
  Force: ForceIcon,
  Mass: MassIcon,
  Vacuum: VacuumIcon,
  Electrical: ElectricalIcon,
  Humidity: HumidityIcon,
  "On-site": OnSiteIcon,
};

/**
 * Rich capability cards: white card inside a thick GTI navy-to-gold
 * gradient border (#002855 / #003A77 navy to #a27b35 / #C9A227 gold),
 * GTI's own coloured icon on top, bold centred
 * name in two lines — GTI's own navy and gold styling.
 * 4 / 3 / 4 across on desktop, like the reference.
 */
export function CalibrationCapabilities({ items }: { items: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {items.map((item) => {
        const key = item.replace(" Calibration", "");
        const Icon = ICONS[key] ?? DimensionalIcon;
        const [first, second] = item.split(" ");
        return (
          <div
            key={item}
            className="rounded-sm bg-[linear-gradient(135deg,#002855,#003A77,#a27b35,#C9A227)] p-[5px] shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-full min-h-[185px] flex-col items-center justify-center gap-3 bg-white px-3 py-6 text-center">
              <Icon />
              <p className="text-base leading-snug font-extrabold text-[#0b2a4a] sm:text-lg">
                {first}
                <br />
                {second}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
