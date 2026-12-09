import type { ReactNode, SVGProps } from "react";

/**
 * GTI icon set — every service pictogram below is hand-drawn for GTI
 * (Dec 2026) in this file: Inspection (clipboard), Training (users),
 * Personal Certification (badge), ISO Certification (shield),
 * Calibration (gauge), Testing (flask), and the six inspection
 * disciplines (forklift, scaffold, harness, elevator, vessel,
 * container). None is copied from Times United or any other site:
 * each is an original composition (magnifier on the clipboard,
 * three-person training group, star rosette, double-outline shield,
 * ticked gauge dial, flask + test tube, forklift carrying a crate,
 * X-braced scaffold, harness as equipment, elevator doors with
 * direction arrows, vertical vessel with its own gauge, container
 * with an open door). The remaining names (phone, mail, pin, check,
 * file, clock, building, search, user, message, anchor, bolt, hook)
 * are generic single-purpose UI symbols, not service pictograms.
 */
export type IconName =
  | "phone"
  | "whatsapp"
  | "mail"
  | "pin"
  | "clipboard"
  | "users"
  | "shield"
  | "file"
  | "clock"
  | "check"
  | "building"
  | "anchor"
  | "bolt"
  | "hook"
  | "search"
  | "user"
  | "message"
  | "badge"
  | "gauge"
  | "flask"
  | "forklift"
  | "scaffold"
  | "harness"
  | "elevator"
  | "vessel"
  | "container";

type Props = SVGProps<SVGSVGElement> & { name: IconName };

export function Icon({ name, className = "h-5 w-5", ...props }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export function IconBadge({
  name,
  className = "h-11 w-11",
  iconClassName = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-xl border border-navy bg-navy text-amber shadow-md shadow-navy/20 ${className}`}>
      <Icon name={name} className={iconClassName} />
    </span>
  );
}

const paths: Record<IconName, ReactNode> = {
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.55 2.81.68A2 2 0 0 1 22 16.92z" />
  ),
  whatsapp: (
    <path
      fill="currentColor"
      stroke="none"
      d="M16.6 14.2c-.3-.1-1.6-.8-1.8-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-1 .9-.2.2-.4.2-.7.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.3zM12 2.1C6.5 2.1 2.1 6.5 2.1 12c0 1.8.5 3.5 1.3 5L2 22l5.1-1.3c1.4.8 3.1 1.2 4.9 1.2 5.5 0 9.9-4.4 9.9-9.9S17.5 2.1 12 2.1zm0 18.1c-1.6 0-3.2-.4-4.6-1.3l-.3-.2-3 .8.8-2.9-.2-.3c-.8-1.4-1.3-3-1.3-4.6 0-4.7 3.8-8.5 8.5-8.5s8.5 3.8 8.5 8.5-3.7 8.5-8.4 8.5z"
    />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 2.8h6v3.2H9zM9 10.5h6M9 14h4" />
      <circle cx="16.5" cy="17" r="3.2" />
      <path d="m18.8 19.3 2.2 2.2" />
    </>
  ),
  users: (
    <>
      <circle cx="5.8" cy="8" r="2.4" />
      <circle cx="12" cy="6.8" r="2.8" />
      <circle cx="18.2" cy="8" r="2.4" />
      <path d="M2.6 19.5c.6-3 1.9-4.6 3.2-4.6s2.7 1.6 3.2 4.6" />
      <path d="M8.2 19.5c.7-3.4 2.1-5.2 3.8-5.2s3.1 1.8 3.8 5.2" />
      <path d="M15 19.5c.5-3 1.9-4.6 3.2-4.6s2.6 1.6 3.2 4.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.5 19.5 5.5v6c0 4.8-3.2 8.2-7.5 9.7-4.3-1.5-7.5-4.9-7.5-9.7v-6z" />
      <path d="M12 6.2l3.8 1.8v3.4c0 2.6-1.6 4.4-3.8 5.4-2.2-1-3.8-2.8-3.8-5.4V8z" />
      <path d="m10 12.2 1.4 1.4 2.6-2.8" />
    </>
  ),
  file: (
    <>
      <path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v5l3 2" />
    </>
  ),
  check: <path d="M5 12.5 9.2 17 19 7" />,
  building: (
    <>
      <path d="M4 20h16M6 20V5h8v15M14 9h4v11" />
      <path d="M8.5 8.5h2M8.5 12h2M8.5 15.5h2" />
    </>
  ),
  anchor: (
    <>
      <circle cx="12" cy="6" r="2" />
      <path d="M12 8v11M8 12H5.5A6.5 6.5 0 0 0 18.5 12H16" />
    </>
  ),
  bolt: <path d="M13 2 5 13h6l-1 9 9-13h-6l0-7z" />,
  hook: (
    <>
      <path d="M8 4h8M12 4v7" />
      <path d="M8.5 11h7v3.2a3.5 3.5 0 0 1-7 0V14" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-3.6-3.6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 19c1.1-3.2 3.4-5 7-5s5.9 1.8 7 5" />
    </>
  ),
  message: <path d="M5 6h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H9l-4 3v-3H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />,
  badge: (
    <>
      <circle cx="12" cy="8.5" r="5.5" />
      <path d="M12 5.6l1.7 3.4 3.7.5-2.7 2.6.7 3.7-3.4-1.8-3.4 1.8.7-3.7-2.7-2.6 3.7-.5z" />
      <path d="M8.8 13.2 7.2 21l2.6-1.4L12 21l2.2-1.4L16.8 21l-1.6-7.8" />
    </>
  ),
  gauge: (
    <>
      <path d="M4.5 15.5a7.5 7.5 0 1 1 15 0" />
      <path d="M12 8v1.8M6.3 11.2l1.6.9M17.7 11.2l-1.6.9" />
      <path d="M12 15.5 16.2 10.8" />
      <circle cx="12" cy="15.5" r="1.3" />
      <path d="M3 19.5h18" />
    </>
  ),
  flask: (
    <>
      <path d="M10 3h4M11 3v5.2L6.6 16.4A2.6 2.6 0 0 0 8.9 20.5h6.2a2.6 2.6 0 0 0 2.3-4.1L13 8.2V3" />
      <path d="M8.3 14h7.4" />
      <circle cx="10.6" cy="17" r="1" />
      <circle cx="13.6" cy="18" r="0.8" />
      <rect x="18.6" y="8" width="3.4" height="9" rx="1.7" />
      <path d="M18.6 13.5h3.4" />
    </>
  ),
  forklift: (
    <>
      <path d="M17.5 3v15M20 3v15" />
      <path d="M17.5 14.5H22" />
      <rect x="18.2" y="9.5" width="4.6" height="5" rx="0.6" />
      <path d="M3.5 13.5h11l1.8-5.5H9" />
      <path d="M9 8V5.5h5.5" />
      <path d="M3.5 13.5V16h13" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="14" cy="18" r="2" />
    </>
  ),
  scaffold: (
    <>
      <path d="M6 3.5v17M18 3.5v17" />
      <path d="M6 8h12M6 14h12" />
      <path d="M6 8l12 6M18 8L6 14" />
      <path d="M4.5 20.5h15" />
      <path d="M4 20.5v1.5M20 20.5v1.5" />
      <path d="M18 3.5 21.5 5 18 6.5" />
    </>
  ),
  harness: (
    <>
      <circle cx="12" cy="3.8" r="2.2" />
      <path d="M10.4 5.8 7.5 12M13.6 5.8l2.9 6.2" />
      <path d="M7.5 12h9" />
      <path d="M8.6 9.5h6.8" />
      <rect x="10.4" y="11" width="3.2" height="2.6" rx="0.8" />
      <path d="M8.2 14.6 7 20.5M15.8 14.6 17 20.5" />
      <path d="M7 20.5h3.4M13.6 20.5H17" />
    </>
  ),
  elevator: (
    <>
      <rect x="6" y="3.5" width="12" height="17" rx="1.2" />
      <path d="M10 3.5v17M14 3.5v17" />
      <path d="M9.3 9.5l2.7-2.7 2.7 2.7" />
      <path d="M9.3 15.5l2.7 2.7 2.7-2.7" />
      <path d="M12 3.5V1.8" />
    </>
  ),
  vessel: (
    <>
      <path d="M8 9a4 4 0 0 1 8 0v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />
      <path d="M8 13h8M8 16.5h8" />
      <path d="M4 13h4M16 13h3.5" />
      <path d="M10 20v1.8M14 20v1.8" />
      <circle cx="19" cy="5" r="2.6" />
      <path d="M19 5l1.5-1.5" />
      <path d="M17.5 7.2 16 9.5" />
    </>
  ),
  container: (
    <>
      <rect x="2.5" y="6" width="15" height="12" rx="1" />
      <path d="M6.5 6v12M10.5 6v12M14.5 6v12" />
      <path d="M17.5 6l4-2.2v14.4l-4 2.2z" />
      <path d="M19.6 4.6v13.8" />
      <circle cx="4.5" cy="8" r="0.9" />
      <circle cx="4.5" cy="16" r="0.9" />
    </>
  ),
};
