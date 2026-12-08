/**
 * Calibration capability cards — GTI's own design (white cards, navy
 * border, gold top accent, light-blue icon disc, navy bold label).
 * Content (the 11 capability names, in Times United's order) is word
 * for word from tuvinsp.com/calibration/. No TU layout copied.
 */
const ICONS: Record<string, React.ReactNode> = {
  Dimensional: (
    <>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
    </>
  ),
  Pressure: (
    <>
      <path d="M4 14a8 8 0 1 1 16 0" />
      <path d="M12 14l4-4" />
      <path d="M4 18h16" />
    </>
  ),
  Temperature: (
    <>
      <path d="M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z" />
      <path d="M12 9v6" />
    </>
  ),
  Torque: (
    <path d="M14.5 6.5a4 4 0 0 0-5.6 4.9L4 16.3V20h3.7l4.9-4.9a4 4 0 0 0 4.9-5.6L14 13l-3-3z" />
  ),
  Flow: (
    <>
      <path d="M2 8c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2" />
      <path d="M2 13c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2" />
      <path d="M2 18c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2" />
    </>
  ),
  Force: (
    <>
      <path d="M12 3v10" />
      <path d="M8 9l4 4 4-4" />
      <path d="M4 17h16" />
      <path d="M6 21h12" />
    </>
  ),
  Mass: (
    <>
      <path d="M12 4v16M8 20h8" />
      <path d="M5 7h14" />
      <path d="M7 7l-2.5 5a2.5 2.5 0 0 0 5 0L7 7z" />
      <path d="M17 7l-2.5 5a2.5 2.5 0 0 0 5 0L17 7z" />
    </>
  ),
  Vacuum: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 12l3.5-3.5" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
    </>
  ),
  Electrical: <path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5z" />,
  Humidity: (
    <>
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  "On-site": (
    <>
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
};

export function CalibrationCapabilities({ items }: { items: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => {
        const key = item.replace(" Calibration", "");
        return (
          <div
            key={item}
            className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-navy/10 bg-white px-3 py-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-navy/25 hover:shadow-lg hover:shadow-navy/10"
          >
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy via-sky to-amber" />
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-soft text-navy transition group-hover:bg-navy group-hover:text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
                aria-hidden="true"
              >
                {ICONS[key]}
              </svg>
            </span>
            <span className="mt-4 text-sm font-bold leading-snug text-navy sm:text-base">
              {item}
            </span>
          </div>
        );
      })}
    </div>
  );
}
