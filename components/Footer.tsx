import Link from "next/link";
import { company, mainNav, overviewLinks, serviceLinks, whatsAppHref } from "@/lib/site";
import { Icon } from "./Icons";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-16 w-full border-t border-navy/10 bg-navy text-white">
      <div className="w-full px-4 py-12 sm:px-8 sm:py-14 lg:px-16">
        <div className="grid w-full gap-10 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="rounded-xl bg-white/95 p-3 inline-block">
              <Logo />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 font-medium text-white/80">{company.summary}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-[0.18em] text-sky uppercase">Overview</h2>
            <ul className="mt-4 space-y-2">
              {overviewLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-medium text-white/80 transition hover:text-sky">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-[0.18em] text-sky uppercase">Services</h2>
            <ul className="mt-4 space-y-2">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-medium text-white/80 transition hover:text-sky">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-[0.18em] text-sky uppercase">Contacts</h2>
            <ul className="mt-4 space-y-3 text-sm font-medium text-white/80">
              <li className="flex gap-3">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                <span>
                  {company.offices}
                  <span className="mt-1 block">{company.country}</span>
                </span>
              </li>
              {company.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={whatsAppHref(phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 transition hover:text-sky"
                  >
                    <Icon name="whatsapp" className="h-4 w-4 shrink-0 text-sky" />
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${company.email}`} className="inline-flex max-w-full items-center gap-3 break-all transition hover:text-sky">
                  <Icon name="mail" className="h-4 w-4 shrink-0 text-sky" />
                  {company.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {mainNav
                .filter((item) => item.href !== "/")
                .slice(0, 4)
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white/85 transition hover:border-sky hover:text-sky"
                  >
                    {item.label}
                  </Link>
                ))}
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {["ISO 9001", "ISO 14001", "ISO 45001"].map((mark) => (
              <span
                key={mark}
                className="rounded-md border border-sky/40 bg-sky/10 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-sky uppercase"
              >
                {mark}
              </span>
            ))}
          </div>
          <Link
            href="/contact"
            className="rounded-lg bg-amber px-5 py-2.5 text-sm font-bold text-navy-deep transition hover:bg-[#f0a048]"
          >
            Contact us
          </Link>
        </div>
        <p className="mt-6 text-center text-xs font-medium tracking-wide text-white/55">
          Copyright © 2026 Gulf Technical Inspection. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
