import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex min-w-0 items-center" aria-label="Gulf Technical Inspection home">
      <Image
        src="/images/GTI-Logo-Uploaded-2026-11-29.png"
        alt="Gulf Technical Inspection"
        width={2400}
        height={1700}
        priority
        className="h-14 w-auto shrink-0 sm:h-16 lg:h-[4.5rem]"
      />
    </Link>
  );
}
