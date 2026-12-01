import Image from "next/image";

/**
 * Homepage hero media.
 *
 * No GTI video file was found under public/ (checked for mp4/webm/mov).
 * When Sameer supplies a real GTI video, set GTI_HERO_VIDEO_SRC below
 * (for example "/videos/gti-hero.mp4") and place the file in public/videos/.
 * Until then the colourful hero photo is used on all viewports.
 */
const GTI_HERO_VIDEO_SRC: string | null = null;
// Placeholder slot — do not invent or download a stock video:
// const GTI_HERO_VIDEO_SRC = "/videos/gti-hero.mp4";

const HERO_PHOTO = "/images/hero-yard.jpg";

export function HeroBackground() {
  const hasVideo = Boolean(GTI_HERO_VIDEO_SRC);

  return (
    <>
      {/* Colourful photo fallback — always present for mobile / slow connections */}
      <Image
        src={HERO_PHOTO}
        alt="A surveyor standing beside a mobile crane"
        fill
        priority
        className="object-cover brightness-[1.05] contrast-[1.05] saturate-[1.08]"
        sizes="100vw"
      />

      {hasVideo && GTI_HERO_VIDEO_SRC ? (
        <video
          className="absolute inset-0 hidden h-full w-full object-cover md:block"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_PHOTO}
          aria-hidden="true"
        >
          <source src={GTI_HERO_VIDEO_SRC} type="video/mp4" />
        </video>
      ) : null}

      {/* Light enough to keep media colourful; dark enough for white hero text */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/78 via-navy/55 to-navy/28" />
    </>
  );
}
