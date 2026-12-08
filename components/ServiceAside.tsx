import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { company, serviceLinks, whatsAppHref } from "@/lib/site";

export function ServiceAside({ active }: { active: string }) {
  return (
    <aside className="space-y-4 lg:sticky lg:top-36 lg:self-start">
      <nav className="relative overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm" aria-label="Services">
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber via-sky to-navy" aria-hidden="true" />
        <p className="border-b border-navy/10 bg-navy px-5 py-3.5 text-xs font-bold tracking-[0.22em] text-white uppercase">
          Our Services
        </p>
        {serviceLinks.map((link) => {
          const current = link.href === active;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current ? "page" : undefined}
              className={`flex items-center gap-3 border-l-4 px-5 py-4 text-sm font-semibold transition ${
                current
                  ? "border-amber bg-navy text-white"
                  : "border-transparent text-navy/80 hover:border-sky hover:bg-sky-soft hover:text-navy"
              }`}
            >
              <Icon name={link.icon} className={`h-4 w-4 shrink-0 ${current ? "text-amber" : "text-sky"}`} />
              {link.label.replace(" Service", "")}
            </Link>
          );
        })}
      </nav>
      <div className="relative h-48 overflow-hidden rounded-2xl">
        <Image
          src="/images/inspection.jpg"
          alt="A surveyor checking lifting gear"
          fill
          className="object-cover"
          sizes="320px"
        />
      </div>
      <div className="rounded-2xl bg-navy px-6 py-7 text-white">
        <h2 className="text-2xl font-bold text-white">Need help?</h2>
        <p className="mt-3 text-sm leading-6 font-medium text-white/85">
          Write or call. A coordinator replies within 24 hours.
        </p>
        <p className="mt-5 text-[13px] leading-6 font-medium">
          Email:{" "}
          <a href={`mailto:${company.email}`} className="break-all text-sky underline decoration-sky/40 underline-offset-4">
            {company.email}
          </a>
        </p>
        <p className="mt-4 text-sm font-medium">Mobile:</p>
        <ul className="mt-1 space-y-1">
          {company.phones.slice(0, 2).map((phone) => (
            <li key={phone}>
              <a
                href={whatsAppHref(phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-amber underline decoration-amber/40 underline-offset-4"
              >
                {phone}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
