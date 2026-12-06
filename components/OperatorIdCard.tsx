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

function CardDecor({ id, side }: { id: string; side: "front" | "back" }) {
  const deep = `${id}-deep`;
  const mid = `${id}-mid`;
  return (
    <svg className="oidc-decor" viewBox="0 0 1000 630" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={mid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d96ea" />
          <stop offset="100%" stopColor="#1569c8" />
        </linearGradient>
        <linearGradient id={deep} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0a4ea6" />
          <stop offset="50%" stopColor="#1570d4" />
          <stop offset="100%" stopColor="#0a4ea6" />
        </linearGradient>
      </defs>
      {/* Top-right rails: pale, mid, and deep curves hugging the corner. */}
      <path
        d="M688 10C790 2 860 34 940 16C978 8 1000 22 1000 46C948 24 870 48 790 20C742 8 710 16 688 10Z"
        fill="#e5f3fc"
      />
      <path
        d="M790 0C860 0 930 20 986 6C1000 2 1000 24 1000 36C944 20 878 36 812 12C798 6 790 2 790 0Z"
        fill="#b7d8f6"
      />
      <path
        d="M888 0C940 0 984 14 1000 6L1000 28C972 16 934 20 888 4Z"
        fill="#1b6fd4"
      />
      <path
        d="M720 22C820 10 900 46 1000 24"
        fill="none"
        stroke="#f7fbfe"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {side === "front" ? (
        <>
          <path
            d="M0 548C140 534 250 572 400 552C560 530 700 576 860 548C930 536 980 552 1000 542L1000 630H0Z"
            fill={`url(#${mid})`}
          />
          <path
            d="M0 572C150 556 280 598 440 574C610 548 760 598 920 568C970 556 1000 566 1000 560L1000 592C900 604 760 620 610 590C440 562 280 612 150 588C70 576 20 584 0 596Z"
            fill="#f7fbfe"
          />
          <path
            d="M0 586C170 572 320 610 500 586C680 562 830 608 1000 578L1000 630H0Z"
            fill={`url(#${deep})`}
          />
          <path
            d="M0 598C190 584 350 618 530 594C710 572 850 614 1000 588"
            fill="none"
            stroke="#4ec6ff"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M0 572C180 558 340 592 520 568C700 546 840 590 1000 562L1000 630H0Z"
            fill="#2f8ae4"
          />
          <path
            d="M0 590C200 576 380 612 560 588C740 566 880 608 1000 582"
            fill="none"
            stroke="#f7fbfe"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M0 602C210 590 400 622 600 600C780 582 900 616 1000 596L1000 630H0Z"
            fill={`url(#${deep})`}
          />
        </>
      )}
    </svg>
  );
}

function BulldozerMark() {
  return (
    <svg className="oidc-dozer" viewBox="0 0 124 74" aria-hidden="true">
      <g fill="none" stroke="#9ec8ee" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M4 10h12l4 8v28l-4 8H4V10z" />
        <path d="M16 22h14M16 38h14" />
        <path d="M30 26h22v14H30z" />
        <path d="M52 14h28v26H52z" />
        <path d="M58 20h16v10H58z" />
        <path d="M22 42h90a11 11 0 0 1 0 22H22a11 11 0 0 1 0-22z" />
        <circle cx="40" cy="53" r="3" />
        <circle cx="58" cy="53" r="3" />
        <circle cx="76" cy="53" r="3" />
        <circle cx="94" cy="53" r="3" />
        <path d="M28 64h6M46 64h6M64 64h6M82 64h6M100 64h6" />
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
      <CardDecor id="front" side="front" />
      <BulldozerMark />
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
      <CardDecor id="back" side="back" />
      <BulldozerMark />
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
