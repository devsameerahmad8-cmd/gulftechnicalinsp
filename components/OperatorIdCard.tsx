"use client";

/* The card is a fixed CR80 layout of logos, a data-URL photo and a generated QR. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState, type ReactNode } from "react";
import { fmtDate } from "@/lib/dashboard/store";
import { company } from "@/lib/site";
import "./operator-id-card.css";

export type OperatorCardData = {
  name: string;
  iqama: string;
  employeeNo: string;
  company: string;
  companyShort?: string | null;
  trade: string;
  certNo: string;
  issueDate: string;
  expiryDate: string;
  examiner: string;
  photo?: string | null;
};

const SAMPLE_PHOTO = "/images/cards/sample-operator.webp";
const SAMPLE_CERT = "IRC2633456";

function text(value: string | undefined | null, fallback = "—") {
  const clean = (value || "").trim();
  return clean || fallback;
}

function cardDate(iso: string) {
  const formatted = fmtDate(iso);
  return formatted === "—" ? formatted : formatted.replaceAll("/", "-");
}

function certificateNumber(certNo: string) {
  const clean = text(certNo, "");
  if (!clean) return "—";
  return clean.toUpperCase().startsWith("GTI-") ? clean.toUpperCase() : `GTI-${clean.toUpperCase()}`;
}

function verifyHref(certNo: string) {
  const code = text(certNo, "").replace(/^GTI-/i, "");
  return `https://gulftechnicalinspection.com/verify/${encodeURIComponent(code)}`;
}

const COMPANY_SKIP = new Set([
  "a",
  "an",
  "the",
  "of",
  "and",
  "for",
  "co",
  "company",
  "ltd",
  "llc",
  "limited",
  "inc",
  "corp",
  "corporation",
]);

/** Uppercase initials of the significant words: "Energy Planet Trading Company" → "EPTC". */
export function companyInitials(name: string) {
  const words = name
    .split(/[^A-Za-z0-9]+/)
    .map((word) => word.trim())
    .filter((word) => word && !COMPANY_SKIP.has(word.toLowerCase()));
  const initials = words.map((word) => word[0]!.toUpperCase()).join("");
  return initials || "—";
}

/**
 * Full company name when it fits on one readable line. Longer names use
 * companyShort when that was filled in, otherwise the derived initials.
 */
export function companyOnCard(company: string | undefined | null, companyShort?: string | null) {
  const full = (company || "").trim();
  const short = (companyShort || "").trim();
  if (!full && !short) return "—";
  if (full && full.length <= 36) return full.toUpperCase();
  if (short) return short.toUpperCase();
  return companyInitials(full);
}

function photoSrc(record: OperatorCardData) {
  const photo = (record.photo || "").trim();
  if (photo) return photo;
  const cert = text(record.certNo, "").replace(/^GTI-/i, "").toUpperCase();
  return cert === SAMPLE_CERT ? SAMPLE_PHOTO : "";
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function CardDecor({ id }: { id: string }) {
  const light = `${id}-light`;
  const deep = `${id}-deep`;
  return (
    <svg className="oidc-decor" viewBox="0 0 1000 630" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={light} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6aaff2" />
          <stop offset="100%" stopColor="#1d6ed8" />
        </linearGradient>
        <linearGradient id={deep} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#165dbd" />
          <stop offset="100%" stopColor="#0a3c8c" />
        </linearGradient>
      </defs>
      <path d="M620 0C730 0 770 52 870 30C940 16 975 58 1000 34V0H620Z" fill="#e7f4fd" />
      <path d="M730 0C830 6 870 0 945 38C978 58 1000 30 1000 0H730Z" fill="#d0e7f8" />
      <path d="M830 0C900 0 948 46 1000 28V0H830Z" fill="#b9dbf5" />
      <path
        d="M0 546C150 512 280 598 460 552C650 502 790 598 1000 524V630H0V546Z"
        fill={`url(#${light})`}
      />
      <path
        d="M0 584C190 552 370 628 580 586C770 548 890 616 1000 576V630H0V584Z"
        fill={`url(#${deep})`}
      />
    </svg>
  );
}

function MachineMark() {
  return (
    <svg className="oidc-machine" viewBox="0 0 120 48" aria-hidden="true">
      <g fill="none" stroke="#8ebfed" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
        <path d="M8 22h70a9 9 0 0 1 0 18H8a9 9 0 0 1 0-18z" />
        <circle cx="24" cy="31" r="3.1" />
        <circle cx="42" cy="31" r="3.1" />
        <circle cx="60" cy="31" r="3.1" />
        <path d="M10 22 20 6h30l10 16" />
        <path d="M4 4v20l9-6" />
        <path d="M86 14h16v10h-9" />
      </g>
    </svg>
  );
}

function Line({
  label,
  value,
  strong,
  upper,
  date,
}: {
  label: string;
  value: string;
  strong?: boolean;
  upper?: boolean;
  date?: boolean;
}) {
  const classes = ["oidc-line", strong ? "is-strong" : "", upper ? "is-upper" : "", date ? "is-date" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <p className={classes}>
      <span className="oidc-k">{label}</span>
      <span className="oidc-v" title={value}>
        {value}
      </span>
    </p>
  );
}

function CardQr({ text }: { text: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let cancel = false;
    // qrcode ships without TypeScript types.
    // qrcode has no bundled types; the runtime export is { toDataURL }.
    // @ts-expect-error module has no declaration file
    import("qrcode")
      .then((mod: { default: { toDataURL: (value: string, options: Record<string, unknown>) => Promise<string> } }) => {
        const toDataURL = mod.default.toDataURL;
        return toDataURL(text, {
          width: 280,
          margin: 0,
          errorCorrectionLevel: "H",
          color: { dark: "#111111", light: "#ffffff" },
        });
      })
      .then((url) => {
        if (!cancel) setSrc(url);
      })
      .catch(() => {
        if (!cancel) setSrc("");
      });
    return () => {
      cancel = true;
    };
  }, [text]);

  return (
    <a className="oidc-qr" href={text} aria-label={`Verification QR code for ${text}`}>
      {src ? <img className="oidc-qr-img" src={src} alt="" /> : <span className="oidc-qr-ph" />}
      <img className="oidc-qr-badge" src="/card-logos/gti-shield.png" alt="" />
    </a>
  );
}

function ContactIcon({ kind }: { kind: "web" | "phone" | "mail" }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (kind === "web") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3c3 3.6 3 14.4 0 18" />
        <path d="M12 3c-3 3.6-3 14.4 0 18" />
      </svg>
    );
  }
  if (kind === "mail") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h2a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

const logos = [
  { src: "/images/cards/logos/leea.webp", alt: "LEEA" },
  { src: "/images/cards/logos/ias.webp", alt: "IAS Accredited Training Agency" },
  { src: "/images/cards/logos/iaf.webp", alt: "IAF — International Accreditation Forum" },
  { src: "/images/cards/logos/iadc.webp", alt: "IADC" },
  { src: "/images/cards/logos/vision-2030.webp", alt: "Vision 2030 — Kingdom of Saudi Arabia" },
];

export function OperatorCardFront({ record }: { record: OperatorCardData }) {
  const name = text(record.name);
  const trade = text(record.trade).replace(/\.$/, "");
  const photo = photoSrc(record);
  const href = verifyHref(record.certNo);
  const longTitle = trade.length > 26;
  return (
    <article className="oidc-face" aria-label={`Front of the operator card for ${name}`}>
      <CardDecor id="front" />
      <MachineMark />
      <img className="oidc-watermark front" src="/card-logos/gti-shield.png" alt="" />
      <header className="oidc-head">
        <img className="oidc-shield" src="/card-logos/gti-shield.png" alt="GTI shield" />
        <span className="oidc-headdiv" />
        <div className="oidc-brand">
          <p className="oidc-brand-name">GULF TECHNICAL INSPECTION (GTI)</p>
          <p className="oidc-brand-sub">
            INSPECTION <span>|</span> TRAINING <span>|</span> CERTIFICATION
          </p>
        </div>
      </header>
      <div className="oidc-rule top" />
      <div className="oidc-fields">
        <Line label="Name:" value={name} strong upper />
        <Line label="Iqama / Passport / ID No.:" value={text(record.iqama)} strong />
        <Line label="Employee No.:" value={text(record.employeeNo)} strong />
        <Line label="CO:" value={companyOnCard(record.company, record.companyShort)} strong />
      </div>
      <div className="oidc-photo">
        {photo ? (
          <img src={photo} alt={`Photo of ${name}`} />
        ) : (
          <div className="oidc-photo-fallback" aria-hidden="true">
            {initials(name) || "GTI"}
          </div>
        )}
      </div>
      <div className="oidc-rule mid" />
      <CardQr text={href} />
      <div className="oidc-meta">
        <Line label="Certificate No.:" value={certificateNumber(record.certNo)} strong />
        <Line label="Date of Issue:" value={cardDate(record.issueDate)} date />
        <Line label="Expiry Date:" value={cardDate(record.expiryDate)} date />
      </div>
      <span className="oidc-vbar" />
      <div className="oidc-sign">
        {/mehtab/i.test(record.examiner || "") ? (
          <img className="oidc-sign-mark" src="/images/cards/examiner-signature.png" alt="" />
        ) : (
          <span className="oidc-script">{text(record.examiner, "")}</span>
        )}
        <Line label="Examiner:" value={text(record.examiner)} strong />
      </div>
      <div className="oidc-banner">
        <span className={longTitle ? "is-long" : undefined}>{trade}</span>
      </div>
    </article>
  );
}

export function OperatorCardBack({ record }: { record: OperatorCardData }) {
  const trade = text(record.trade).replace(/\.$/, "");
  return (
    <article className="oidc-face" aria-label={`Back of the operator card for ${text(record.name)}`}>
      <CardDecor id="back" />
      <MachineMark />
      <p className="oidc-holder">
        The holder of this card has successfully completed the training session in
        <strong>{trade}.</strong>
      </p>
      <div className="oidc-logos">
        {logos.map((logo, index) => (
          <span key={logo.src} style={{ display: "contents" }}>
            {index > 0 ? <i /> : null}
            <img src={logo.src} alt={logo.alt} />
          </span>
        ))}
      </div>
      <div className="oidc-band">
        <p className="oidc-band-title">Gulf Technical Inspection (GTI)</p>
        <div className="oidc-contacts">
          <div className="oidc-contact">
            <span className="oidc-contact-label">
              <ContactIcon kind="web" /> Website:
            </span>
            <span className="oidc-contact-value">gulftechnicalinspection.com</span>
          </div>
          <span className="oidc-contact-rule" />
          <div className="oidc-contact">
            <span className="oidc-contact-label">
              <ContactIcon kind="phone" /> Phone:
            </span>
            <span className="oidc-contact-value">{company.phones[0]}</span>
          </div>
          <span className="oidc-contact-rule" />
          <div className="oidc-contact">
            <span className="oidc-contact-label">
              <ContactIcon kind="mail" /> Email:
            </span>
            <span className="oidc-contact-value">{company.email}</span>
          </div>
        </div>
      </div>
      <div className="oidc-tab">Statement</div>
      <div className="oidc-statement">
        <img className="oidc-watermark back" src="/card-logos/gti-shield.png" alt="" />
        <p>
          This card confirms that the named individual has completed the competency assessment and/or training
          specified on the front of this card, as recorded by Gulf Technical Inspection (GTI).
        </p>
        <span className="oidc-pill">This is not a Government Issued license.</span>
      </div>
    </article>
  );
}

export function OperatorCardSheet({ children }: { children: ReactNode }) {
  return (
    <div className="oidc-scroll">
      <div className="oidc-scale">{children}</div>
    </div>
  );
}

function Face({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="oidc-figure">
      <figcaption className="oidc-caption">{caption}</figcaption>
      <OperatorCardSheet>{children}</OperatorCardSheet>
    </figure>
  );
}

export function OperatorIdCard({ record }: { record: OperatorCardData }) {
  return (
    <div className="oidc-stack">
      <Face caption="Front">
        <OperatorCardFront record={record} />
      </Face>
      <Face caption="Back">
        <OperatorCardBack record={record} />
      </Face>
    </div>
  );
}
