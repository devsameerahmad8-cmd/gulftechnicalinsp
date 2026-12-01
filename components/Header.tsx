"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { aboutLinks, company, mainNav, serviceLinks, telHref } from "@/lib/site";
import { Icon } from "./Icons";
import { Logo } from "./Logo";

function isCurrent(pathname: string, href: string) {
  const path = href.split("#")[0];
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  const linkClass = (href: string) =>
    `text-[13px] font-semibold tracking-wide transition whitespace-nowrap ${
      isCurrent(pathname, href) ? "text-sky" : "text-navy/80 hover:text-navy"
    }`;

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 text-sm sm:px-6">
          <a href={telHref(company.phones[0])} className="inline-flex items-center gap-2 font-medium text-white/95 transition hover:text-sky">
            <Icon name="phone" className="h-3.5 w-3.5 text-sky" />
            {company.phones[0]}
          </a>
          <a
            href={`mailto:${company.email}`}
            className="inline-flex max-w-full items-center gap-2 break-all font-medium text-white/95 transition hover:text-sky"
          >
            <Icon name="mail" className="h-3.5 w-3.5 shrink-0 text-sky" />
            {company.email}
          </a>
        </div>
      </div>

      <div className="border-b border-navy/10 bg-white/95 shadow-[0_8px_30px_rgba(11,42,74,0.06)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
          <Logo />
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Main">
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/verification"
              className="hidden rounded-lg bg-sky px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#2f96c4] sm:inline-flex"
            >
              Verify a Certificate
            </Link>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-lg border border-navy/15 bg-sky-soft text-navy transition hover:bg-white xl:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="text-lg leading-none">{open ? "×" : "☰"}</span>
            </button>
          </div>
        </div>

        {open ? (
          <nav className="menu-panel border-t border-navy/10 bg-white px-4 py-4 sm:px-6 xl:hidden" aria-label="Mobile">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-navy hover:bg-sky-soft"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/verification"
                onClick={closeMenu}
                className="mt-2 rounded-lg bg-sky px-3 py-3 text-center text-sm font-bold text-white"
              >
                Verify a Certificate
              </Link>
              <p className="mt-4 px-3 text-[11px] font-bold tracking-[0.22em] text-muted uppercase">About</p>
              {aboutLinks.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-medium text-navy/80 hover:bg-sky-soft">
                  {item.label}
                </Link>
              ))}
              <p className="mt-3 px-3 text-[11px] font-bold tracking-[0.22em] text-muted uppercase">All services</p>
              {serviceLinks.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-medium text-navy/80 hover:bg-sky-soft">
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
