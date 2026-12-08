import Link from "next/link";

/** Numbered list of disciplines / standards, in GTI navy / light blue / gold styling. Items with an entry in `links` render as a link to their detail page. */
export function ServiceList({ items, links }: { items: string[]; links?: Record<string, string> }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {items.map((item, index) => (
        <li
          key={item}
          className="flex gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-medium text-navy shadow-sm"
        >
          <span className="font-bold text-sky">{index + 1}.</span>
          {links?.[item] ? (
            <Link href={links[item]} className="font-bold text-navy underline decoration-sky/50 underline-offset-4 transition hover:text-sky">
              {item}
            </Link>
          ) : (
            item
          )}
        </li>
      ))}
    </ol>
  );
}
