import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex min-w-0 items-center">
      <Image
        src="/images/GTI-Logo-Uploaded-2026-11-29.png"
        alt="Gulf Technical Inspection"
        width={2400}
        height={1700}
        priority
        className="h-12 w-auto shrink-0 sm:h-14"
      />
    </Link>
  );
}
