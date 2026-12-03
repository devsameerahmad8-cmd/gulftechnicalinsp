"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { collection, getDocs } from "firebase/firestore";
import { db, firebaseConfigured } from "@/lib/firebase";
import { Icon } from "@/components/Icons";
import { VerificationCertificate, type VerificationRecord } from "@/components/VerificationCertificate";

type Result = "idle" | "loading" | "found" | "missing" | "error" | "not-configured";

function normalize(input: string) {
  // Accept GTI-IRC2633456 or IRC2633456, case-insensitive.
  return input.trim().toUpperCase().replace(/^GTI-/, "");
}

const fieldClass =
  "w-full rounded-xl border border-navy/15 bg-mist px-4 py-3.5 text-sm font-medium text-navy outline-none placeholder:text-[#8aa0ab] focus:border-sky focus:bg-white";

export function CertificateVerifyForm() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState("");
  const [result, setResult] = useState<Result>("idle");
  const [record, setRecord] = useState<VerificationRecord | null>(null);
  const deepLinkHandled = useRef(false);

  async function lookup(input: string) {
    const key = normalize(input);
    if (!key) {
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
      const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VerificationRecord, "id">) }));
      const found =
        list.find((r) => normalize(String(r.certNo || "")) === key) ||
        list.find((r) => String(r.stickerNo || "").trim().toUpperCase() === key) ||
        null;
      if (!found) {
        setResult("missing");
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
    void lookup(code);
  }

  // Deep link: /verification?code=GTI-IRC2633456 (&type=operator) pre-fills
  // and auto-runs the lookup, so a QR scan lands straight on the result —
  // no extra Validate click needed.
  useEffect(() => {
    if (deepLinkHandled.current) return;
    const codeParam = searchParams.get("code");
    if (!codeParam) return;
    deepLinkHandled.current = true;
    setCode(codeParam);
    void lookup(codeParam);
    // Run once on mount for the deep link only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div>
      <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:p-8">
        <h3 className="text-2xl font-bold tracking-tight text-navy">Certificate verification</h3>
        <p className="mt-2 text-sm leading-7 font-medium text-muted">
          Scan the QR code on a GTI card or certificate, or enter the certificate or sticker number below. This
          is a live lookup against the GTI card and certificate register — no login needed.
        </p>
        <form onSubmit={onSubmit} className="mt-6">
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-navy">
            <Icon name="file" className="h-4 w-4 text-sky" />
            Enter Certificate Number or Sticker Number:
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={code}
              onChange={(event) => setCode(event.target.value)}
              required
              placeholder="GTI-IRC2633456"
              className={fieldClass}
            />
            <button
              type="submit"
              disabled={result === "loading"}
              className="shrink-0 rounded-lg bg-navy px-8 py-3.5 text-sm font-bold text-white transition hover:bg-navy-deep disabled:opacity-60"
            >
              {result === "loading" ? "Looking up…" : "Validate"}
            </button>
          </div>
        </form>

        {result === "missing" ? (
          <p className="mt-6 rounded-2xl border border-navy/10 bg-mist px-5 py-4 text-sm font-medium text-muted">
            No record matches that number in the GTI register. Check the characters and try again, or contact the
            duty desk at +966 50 962 4697 / info@gulftechnicalinspection.com.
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

      {result === "found" && record ? (
        <div className="mt-6">
          <p className="mb-3 text-sm font-semibold text-navy">Validation Result:</p>
          <VerificationCertificate record={record} />
          <button
            type="button"
            onClick={() => window.print()}
            className="mt-4 rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-deep"
          >
            Print
          </button>
        </div>
      ) : null}
    </div>
  );
}
