/** Numbered list of disciplines / standards, in GTI navy / light blue / gold styling. */
export function ServiceList({ items }: { items: string[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {items.map((item, index) => (
        <li
          key={item}
          className="flex gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-medium text-navy shadow-sm"
        >
          <span className="font-bold text-sky">{index + 1}.</span>
          {item}
        </li>
      ))}
    </ol>
  );
}
