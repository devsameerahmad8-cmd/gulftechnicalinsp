"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { collection, getDocs } from "firebase/firestore";
import { db, firebaseConfigured } from "@/lib/firebase";
import { Icon, type IconName } from "@/components/Icons";

const types = [
  { id: "equipment", label: "Equipment Certification" },
  { id: "operator", label: "Operator Certification" },
  { id: "training", label: "Training Certification" },
  { id: "ndt", label: "NDT and GTI certificate Verification" },
] as const;

type Kind = (typeof types)[number]["id"];

type OperatorRecord = {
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
  city: string;
  certificatePdf: { name: string; dataUrl: string | null } | null;
};

type Result = "idle" | "loading" | "found" | "sticker" | "missing" | "error" | "not-configured";

// Dashboard certificate view (signed-in dashboard) for a record, used when
// no uploaded PDF file is available to open directly. The dashboard now
// lives on this same site at /dashboard.
const DASHBOARD_URL = "/dashboard";

function fmtDate(iso: string) {
  if (!iso) return "—";
  const d = new Date(iso + (iso.length === 10 ? "T00:00:00" : ""));
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function statusOf(rec: OperatorRecord) {
  if (!rec.expiryDate) return "Valid";
  const expiry = new Date(rec.expiryDate + "T00:00:00");
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  if (expiry < now) return "Expired";
  const daysLeft = Math.ceil((expiry.getTime() - now.getTime()) / 86400000);
  if (daysLeft <= 30) return "Expiring soon";
  return "Valid";
}

function normalizeCard(input: string) {
  // Accept GTI-IRC2633456 or IRC2633456, case-insensitive.
  return input.trim().toUpperCase().replace(/^GTI-/, "");
}

const fieldClass =
  "w-full rounded-xl border border-navy/15 bg-mist px-4 py-3.5 text-sm font-medium text-navy outline-none placeholder:text-[#8aa0ab] focus:border-sky focus:bg-white";

function Label({ icon, children }: { icon: IconName; children: string }) {
  return (
    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-navy">
      <Icon name={icon} className="h-4 w-4 text-sky" />
      {children}
    </span>
  );
}

export function CertificateVerifyForm() {
  const searchParams = useSearchParams();
  const [kind, setKind] = useState<Kind>("operator");
  const [card, setCard] = useState("");
  const [sticker, setSticker] = useState("");
  const [result, setResult] = useState<Result>("idle");
  const [record, setRecord] = useState<OperatorRecord | null>(null);
  const deepLinkHandled = useRef(false);

  async function lookup(cardInput: string, stickerInput: string) {
    const cardKey = normalizeCard(cardInput);
    if (!cardKey) {
      setResult("missing");
      return;
    }
    if (!firebaseConfigured || !db) {
      setResult("not-configured");
      return;
    }
    setResult("loading");
    setRecord(null);
    try {
      const snap = await getDocs(collection(db, "records"));
      const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OperatorRecord, "id">) }));
      const found =
        list.find((r) => String(r.certNo || "").toUpperCase() === cardKey) || null;
      if (!found) {
        setResult("missing");
        return;
      }
      const stickerValue = stickerInput.trim().toUpperCase();
      if (stickerValue && String(found.stickerNo || "").toUpperCase() !== stickerValue) {
        setRecord(found);
        setResult("sticker");
        return;
      }
      setRecord(found);
      setResult("found");
    } catch {
      setResult("error");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void lookup(card, sticker);
  }

  // Deep link: /verification?code=GTI-IRC2633456 (&type=operator) pre-fills
  // and auto-runs the lookup, so a QR scan lands straight on the result.
  useEffect(() => {
    if (deepLinkHandled.current) return;
    const code = searchParams.get("code");
    if (!code) return;
    deepLinkHandled.current = true;
    const type = searchParams.get("type");
    if (type && types.some((t) => t.id === type)) setKind(type as Kind);
    setCard(code);
    void lookup(code, "");
    // Run once on mount for the deep link only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const status = record ? statusOf(record) : "";
  const pdf = record?.certificatePdf ?? null;
  const certificateHref = pdf?.dataUrl
    ? pdf.dataUrl
    : record
      ? `${DASHBOARD_URL}/records/${record.id}?view=certificate`
      : "#";

  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-2xl font-bold tracking-tight text-navy">Certificate verification</h3>
      <p className="mt-2 text-sm leading-7 font-medium text-muted">
        Choose the certificate type, then enter the number printed on the card and the sticker. This is a live
        lookup against the GTI card and certificate register.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-6">
        <fieldset>
          <legend className="text-sm font-semibold text-navy">Certificate type</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {types.map((type) => {
              const selected = kind === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setKind(type.id);
                    setResult("idle");
                    setRecord(null);
                  }}
                  className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                    selected
                      ? "border-sky bg-sky-soft text-navy shadow-sm"
                      : "border-navy/15 bg-mist text-navy/80 hover:border-sky/40 hover:text-navy"
                  }`}
                >
                  {type.label}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <Label icon="file">Certification / card number</Label>
            <input
              value={card}
              onChange={(event) => setCard(event.target.value)}
              required
              placeholder="GTI-IRC2633456"
              className={fieldClass}
            />
          </label>
          <label>
            <Label icon="badge">Sticker number</Label>
            <input
              value={sticker}
              onChange={(event) => setSticker(event.target.value)}
              placeholder="STK-2633456"
              className={fieldClass}
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={result === "loading"}
          className="rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-deep disabled:opacity-60"
        >
          {result === "loading" ? "Looking up…" : "Verify"}
        </button>
      </form>

      {result === "found" && record ? (
        <div className="mt-6">
          <dl className="grid gap-4 rounded-2xl border border-sky/20 bg-sky-soft p-6 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Certificate</dt>
              <dd className="mt-1 font-semibold text-navy">GTI-{record.certNo}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Status</dt>
              <dd className={`mt-1 font-semibold ${status === "Valid" ? "text-emerald-700" : "text-amber"}`}>
                {status}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Holder</dt>
              <dd className="mt-1 font-semibold text-navy">{record.name}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Trade / Scope</dt>
              <dd className="mt-1 font-semibold text-navy">{record.trade}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Company</dt>
              <dd className="mt-1 font-semibold text-navy">{record.company}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">ID / Iqama No.</dt>
              <dd className="mt-1 font-semibold text-navy">{record.iqama || "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Sticker</dt>
              <dd className="mt-1 font-semibold text-navy">{record.stickerNo || "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Reference ID</dt>
              <dd className="mt-1 font-semibold text-navy">{record.referenceId || "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Issued</dt>
              <dd className="mt-1 font-semibold text-navy">
                {fmtDate(record.issueDate)}, {record.city || "—"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Expiry</dt>
              <dd className="mt-1 font-semibold text-navy">{fmtDate(record.expiryDate)}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Examiner</dt>
              <dd className="mt-1 font-semibold text-navy">{record.examiner || "—"}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.22em] text-sky uppercase">Verification code</dt>
              <dd className="mt-1 font-semibold text-navy">GTI-{record.certNo}</dd>
            </div>
          </dl>
          <a
            href={certificateHref}
            target="_blank"
            rel="noreferrer"
            download={pdf?.dataUrl ? pdf.name : undefined}
            className="mt-4 inline-flex rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-deep"
          >
            {kind === "operator" ? "Operator Certificate" : "View Certificate"}
            {pdf?.dataUrl ? " — View / Download PDF" : ""}
          </a>
          {pdf && !pdf.dataUrl ? (
            <p className="mt-3 text-xs font-medium text-muted">
              The uploaded PDF ({pdf.name}) is stored in the browser where it was uploaded, so it cannot be
              downloaded from here — the button opens the certificate on the GTI dashboard instead.
            </p>
          ) : null}
          {!pdf ? (
            <p className="mt-3 text-xs font-medium text-muted">
              No PDF was uploaded for this record — the button opens the certificate on the GTI dashboard.
            </p>
          ) : null}
        </div>
      ) : null}
      {result === "sticker" ? (
        <p className="mt-6 rounded-2xl border border-amber/30 bg-amber-soft px-5 py-4 text-sm font-medium text-muted">
          The card number is on file, and the sticker number does not match it.
        </p>
      ) : null}
      {result === "missing" ? (
        <p className="mt-6 rounded-2xl border border-navy/10 bg-mist px-5 py-4 text-sm font-medium text-muted">
          No record matches that number in the GTI register. Check the characters and try again, or contact the
          duty desk.
        </p>
      ) : null}
      {result === "error" ? (
        <p className="mt-6 rounded-2xl border border-navy/10 bg-mist px-5 py-4 text-sm font-medium text-muted">
          The lookup could not reach the register. Check your connection and try again, or contact the duty desk.
        </p>
      ) : null}
      {result === "not-configured" ? (
        <p className="mt-6 rounded-2xl border border-navy/10 bg-mist px-5 py-4 text-sm font-medium text-muted">
          Verification is not connected yet. Please try again later or contact the duty desk.
        </p>
      ) : null}
    </div>
  );
}
