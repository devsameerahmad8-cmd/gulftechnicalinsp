import Image from "next/image";
import Link from "next/link";
import { IconBadge, type IconName } from "@/components/Icons";

export function ServiceCard({
  href,
  label,
  copy,
  icon,
  image,
  alt,
  items,
  level = "h3",
  action = "Learn more",
}: {
  href: string;
  label: string;
  copy: string;
  icon: IconName;
  image: string;
  alt: string;
  items?: string[];
  level?: "h2" | "h3";
  action?: string;
}) {
  const Title = level;

  return (
    <Link
      href={href}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_12px_36px_rgba(11,42,74,0.08)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_44px_rgba(11,42,74,0.16)]"
    >
      <span className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-amber via-sky to-navy" aria-hidden="true" />
      <div className="relative h-44 overflow-hidden sm:h-48">
        <Image
          src={image}
          alt={alt}
          fill
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-navy/5 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="inline-block w-fit transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.04]">
          <IconBadge name={icon} />
        </span>
        <Title className="mt-5 text-2xl font-bold text-navy">{label}</Title>
        <p className="mt-3 text-sm leading-7 font-medium text-muted">{copy}</p>
        {items && items.length > 0 ? (
          <ul className="mt-4 flex-1 space-y-1.5">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm leading-6 font-medium text-navy/80">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <span className="flex-1" aria-hidden="true" />
        )}
        <span className="mt-6 inline-flex w-fit rounded-lg bg-navy px-5 py-2.5 text-sm font-bold tracking-wide text-white transition group-hover:bg-amber group-hover:text-navy-deep">
          {action}
        </span>
      </div>
    </Link>
  );
}
