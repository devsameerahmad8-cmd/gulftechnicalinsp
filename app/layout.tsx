import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SiteChrome } from "@/components/SiteChrome";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gulftechnicalinspection.com"),
  title: {
    default: "Third Party Inspection Company | Gulf Technical Inspection",
    template: "%s · Gulf Technical Inspection",
  },
  description:
    "Third-party inspection, testing, calibration, ISO certification, training & personal certification across Saudi Arabia — Dammam, Riyadh, Jeddah, Jubail.",
  openGraph: {
    type: "website",
    url: "https://www.gulftechnicalinspection.com/",
    siteName: "Gulf Technical Inspection",
    title: "Third Party Inspection Company | Gulf Technical Inspection",
    description:
      "Third-party inspection, testing, calibration, ISO certification, training & personal certification across Saudi Arabia — Dammam, Riyadh, Jeddah, Jubail.",
    images: [
      {
        url: "/images/hero-yard.jpg",
        width: 1800,
        height: 1012,
        alt: "Gulf Technical Inspection at work in Saudi Arabia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Third Party Inspection Company | Gulf Technical Inspection",
    description:
      "Third-party inspection, testing, calibration, ISO certification, training & personal certification across Saudi Arabia — Dammam, Riyadh, Jeddah, Jubail.",
    images: ["/images/hero-yard.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${plusJakarta.className} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
        >
          Skip to content
        </a>
        {/* NOTE: fallback must stay empty. An earlier fallback rendered
            {children} again, so the whole page (including its H1) appeared
            twice in the raw HTML served to search engines. */}
        <Suspense fallback={null}>
          <SiteChrome>{children}</SiteChrome>
        </Suspense>
      </body>
    </html>
  );
}
