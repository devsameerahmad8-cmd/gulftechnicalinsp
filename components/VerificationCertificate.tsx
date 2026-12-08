"use client";

import { Qr } from "@/components/dashboard/Outputs";
import { fmtDate, isWelder, verificationCode, verificationUrl } from "@/lib/dashboard/store";

// The record shape stored in Firestore `records` (project gti-dashboard-86fc5).
// Photo is a downscaled data URL (or null); welder fields are '' on operator
// records. Model / Level was removed and is deliberately not part of this type.
export type VerificationRecord = {
  id: string;
  name: string;
  iqama: string;
  employeeNo: string;
  company: string;
  trade: string;
  certNo: string;
  stickerNo: string;
  referenceId: string;
  issueDate: string;
  expiryDate: string;
  examiner: string;
  examinerSignature?: string;
  city: string;
  status?: string;
  recordType?: string;
  photo: string | null;
  awsStandard?: string;
  testingWoNo?: string;
  symbolId?: string;
  weldingProcess?: string;
  welderType?: string;
  wpsNo?: string;
  pNo?: string;
  diaThickness?: string;
  rangeQualified?: string;
  testPosition?: string;
  positionsQualified?: string;
  electrodeClass?: string;
  fNo?: string;
  jointType?: string;
  testMethod?: string;
  placeOfIssue?: string;
  certificatePdf: { name: string; dataUrl: string | null } | null;
};

function dashDate(iso: string) {
  // 30-11-2027, the format printed on the card.
  const d = fmtDate(iso);
  return d === "—" ? d : d.replaceAll("/", "-");
}

function statusOf(rec: VerificationRecord) {
  if (!rec.expiryDate) return "Valid";
  const expiry = new Date(rec.expiryDate + "T00:00:00");
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  if (expiry < now) return "Expired";
  const daysLeft = Math.ceil((expiry.getTime() - now.getTime()) / 86400000);
  if (daysLeft <= 30) return "Expiring soon";
  return "Valid";
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

// Signature image for the record's examiner: an uploaded signature wins;
// otherwise Mehtab Ur Rahman and Engr. Ziad use their saved signature
// images. Any other examiner falls back to script text.
function examinerSigSrc(rec: VerificationRecord) {
  const name = (rec.examiner || "").trim();
  const uploaded = (rec.examinerSignature || "").trim();
  const plain = name.toLowerCase().replace(/^engr\.?\s*/, "").trim();
  if (uploaded) return uploaded;
  if (plain === "mehtab ur rahman") return "/card-logos/examiner-signature-mehtab.png";
  if (plain === "ziad") return "/card-logos/examiner-signature-ziad.png";
  return "";
}

function LogoImg({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} />
  );
}

// Teal + dark-navy diagonal corner accent, like the framed validation
// result Sameer sent (teal band with a dark corner triangle). Flip it for
// the bottom-right corner.
function Corner({ flip }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 110"
      className={`pointer-events-none absolute h-[110px] w-[110px] ${flip ? "right-0 bottom-0 rotate-180" : "top-0 left-0"}`}
    >
      <polygon points="0,0 46,0 0,46" fill="#16233a" />
      <polygon points="0,64 64,0 86,0 0,86" fill="#1fbfa5" />
      <polygon points="0,86 86,0 92,0 0,92" fill="#16233a" opacity="0.25" />
    </svg>
  );
}

/**
 * Public verification result — rebuilt 2026-12-08 to look like the
 * certificate-style validation result Sameer sent: a thin dark frame with
 * teal/dark corner accents, GTI logo centred at the top, photo, underlined
 * name, trade, certification number and expiry, two signatures at the
 * bottom with the QR in the centre and the accreditation logos below it.
 *
 * GTI branding only — GTI shield and GTI contacts throughout. It is NOT
 * a copy of Inspectify's validation card: no Inspectify name, logo or
 * watermark anywhere. The sticker number is a lookup key only and is
 * NEVER shown in the result; the GTI contact number (+966 50 962 4697)
 * stays visible in the result, as Sameer asked.
 */
// Print ONLY the verification result card (never the whole page).
// Copies the result into a hidden same-origin iframe that contains just
// the card plus the page's stylesheets, then prints that document.
// This avoids the page furniture and the offset/blank-page problems of
// hiding the page with print CSS (the card sat mid-page and split across
// pages on the live main site).
export function printVerificationResult() {
  if (typeof document === 'undefined') return;
  const node = document.querySelector('.verification-print-area');
  if (!node) {
    window.print();
    return;
  }
  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  document.body.appendChild(iframe);
  const doc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
  if (!doc) {
    iframe.remove();
    window.print();
    return;
  }
  const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
    .map((el) => el.outerHTML)
    .join('\n');
  doc.open();
  doc.write(
    '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Verification Result</title>' +
      styles +
      '<style>@page{size:A4;margin:12mm}body{margin:0;background:#fff}' +
      '.verification-print-area{position:static !important;max-width:170mm !important;margin:0 auto !important;box-shadow:none !important}' +
      '.verification-print-area *{visibility:visible !important}</style>' +
      '</head><body>' +
      node.outerHTML +
      '</body></html>',
  );
  doc.close();
  const win = iframe.contentWindow;
  if (!win) {
    iframe.remove();
    window.print();
    return;
  }
  win.focus();
  // Images are same-origin/data URLs and already cached from the parent
  // page, so a short pause is enough for them to paint in the iframe.
  setTimeout(() => {
    win.print();
    setTimeout(() => iframe.remove(), 3000);
  }, 400);
}

export function VerificationCertificate({ record }: { record: VerificationRecord }) {
  const welder = isWelder(record);
  const status = statusOf(record);
  const code = verificationCode(record);
  const url = verificationUrl(record);
  const tradeLine = welder
    ? `Welder — ${record.weldingProcess || "—"}`
    : (record.trade || "").toUpperCase();
  const sigSrc = examinerSigSrc(record);

  return (
    <>
      {/* Print: only this result card prints — no page header, form,
          buttons, footer or blank pages. The card is the whole print. */}
      <style>{`@media print {
  @page { size: A4; margin: 12mm; }
  body * { visibility: hidden !important; }
  .verification-print-area, .verification-print-area * { visibility: visible !important; }
  .verification-print-area { position: absolute !important; left: 0; right: 0; top: 0; width: 100%; max-width: 170mm; margin: 0 auto !important; }
  .verification-print-watermark { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
}`}</style>
    <div className="verification-print-area relative overflow-hidden rounded-md border-[1.5px] border-[#16233a] bg-white shadow-sm">
      <Corner />
      <Corner flip />

      {/* Faint GTI shield watermark, repeated across the background behind
          all content — low opacity so no text is hidden. */}
      <div
        aria-hidden="true"
        className="verification-print-watermark pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "url(/card-logos/gti-shield.webp)",
          backgroundRepeat: "repeat",
          backgroundSize: "120px 120px",
          printColorAdjust: "exact",
        }}
      />

      {/* GTI header, centred like the reference */}
      <div className="relative z-10 flex flex-col items-center px-10 pt-7 text-center">
        <LogoImg src="/card-logos/gti-shield-ref.webp" alt="GTI shield" className="h-12 w-12 object-contain" />
        <p className="mt-2 text-lg font-extrabold tracking-wide text-navy sm:text-xl">
          GULF TECHNICAL INSPECTION
        </p>
        <p className="mt-1 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">
          Inspection&nbsp;|&nbsp;Training&nbsp;|&nbsp;Certification
        </p>
      </div>

      {/* Certificate body */}
      <div className="relative z-10 px-8 pt-6 pb-8 text-center sm:px-12">
        {record.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={record.photo}
            alt={`Photo of ${record.name}`}
            className="mx-auto h-[132px] w-[112px] rounded-lg border border-navy/15 object-cover"
          />
        ) : (
          <div
            className="mx-auto grid h-[132px] w-[112px] place-items-center rounded-lg bg-navy text-3xl font-bold text-white"
            style={{ printColorAdjust: "exact" }}
          >
            {initials(record.name)}
          </div>
        )}
        <p className="mt-5 inline-block border-b-2 border-navy pb-1 text-xl font-extrabold tracking-wide text-navy uppercase sm:text-[22px]">
          {record.name}
        </p>
        <p className="mt-3 text-sm font-medium text-muted">has completed training session in</p>
        <p className="mt-1 text-lg font-extrabold tracking-wide text-navy uppercase">{tradeLine}</p>
        <p className="mt-4 text-sm font-medium text-muted">
          Certification number <span className="font-bold text-navy">{record.certNo || code}</span>
        </p>
        <p className="mt-1 text-sm font-medium text-muted">
          will be expired on{" "}
          <span className={`font-bold ${status === "Expired" ? "text-red-700" : "text-navy"}`}>
            {dashDate(record.expiryDate)}
          </span>
          .
        </p>
        <p className="mt-2 text-xs font-semibold text-muted">
          GTI Contact <span className="font-bold text-navy">+966 50 962 4697</span>
        </p>
        {welder ? (
          <p className="mt-1 text-xs font-medium text-muted">
            Welding Process: <span className="font-bold text-navy">{record.weldingProcess || "—"}</span>
            &nbsp;•&nbsp; WPS No.: <span className="font-bold text-navy">{record.wpsNo || "—"}</span>
          </p>
        ) : null}
        {status === "Expired" ? (
          <p className="mx-auto mt-3 max-w-md rounded-lg border border-amber/30 bg-amber-soft px-4 py-2 text-xs font-semibold text-muted">
            This certificate has passed its expiry date. Contact the duty desk to check its current status.
          </p>
        ) : null}

        {/* One signature only — the record's examiner (Cluster Director). */}
        <div className="mx-auto mt-7 flex max-w-xl items-end justify-between gap-6 border-t border-navy/20 pt-5">
          <div className="text-left">
            {sigSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={sigSrc}
                alt={`Signature of ${record.examiner}`}
                className="h-9 object-contain"
              />
            ) : (
              <p className="font-serif text-2xl text-navy italic">{record.examiner || "—"}</p>
            )}
            <div className="mt-1 border-t border-navy/30 pt-1">
              <p className="text-xs font-bold text-navy">{record.examiner || "—"}</p>
              <p className="text-[11px] font-medium text-muted">Cluster Director</p>
            </div>
          </div>
          <div className="shrink-0 text-center">
            <Qr text={url} size={104} />
            <p className="mt-2 text-xs font-bold text-navy">{code}</p>
            <p className="text-[11px] font-medium text-muted">Scan to verify</p>
          </div>
        </div>

        {/* Accreditation logos */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
          <LogoImg src="/card-logos/iadc-trans.webp" alt="IADC" className="h-8 object-contain" />
          <LogoImg src="/card-logos/ias-trans.webp" alt="IAS Accredited" className="h-8 object-contain" />
          <LogoImg src="/card-logos/iaf-trans.webp" alt="IAF — International Accreditation Forum" className="h-8 object-contain" />
          <LogoImg src="/card-logos/leea-trans.webp" alt="LEEA" className="h-8 object-contain" />
          <LogoImg src="/card-logos/vision-2030-trans.webp" alt="Vision 2030" className="h-8 object-contain" />
        </div>
        <p className="mt-4 text-center text-[11px] font-medium text-muted">
          gulftechnicalinspection.com&nbsp;&nbsp;•&nbsp;&nbsp;info@gulftechnicalinspection.com&nbsp;&nbsp;•&nbsp;&nbsp;+966 50 962 4697
        </p>
      </div>
    </div>
    </>
  );
}
