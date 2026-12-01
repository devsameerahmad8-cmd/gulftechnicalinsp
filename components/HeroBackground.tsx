"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Homepage hero media — GTI's own hero videos, in order, looping forever.
 *
 * 01-welding.mp4 -> 02-inspection.mp4 -> 03-testing.mp4 -> back to 01.
 * Muted, autoplay, no controls, no sound. Restarts from the first video
 * on every visit. The colourful hero photo stays underneath as the
 * poster/fallback, so if a video cannot play (for example on mobile)
 * the photo shows instead and the white hero text stays readable.
 */
const HERO_VIDEOS = [
  "/videos/hero/01-welding.mp4",
  "/videos/hero/02-inspection.mp4",
  "/videos/hero/03-testing.mp4",
] as const;

const HERO_PHOTO = "/images/hero-yard.jpg";

export function HeroBackground() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [index, setIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const failedRef = useRef(new Set<number>());

  // Restart from the first video on every visit.
  useEffect(() => {
    setIndex(0);
    failedRef.current = new Set();
    setVideoFailed(false);
  }, []);

  // (Re)start playback whenever the active video changes.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    video.load();
    const play = video.play();
    if (play) play.catch(() => undefined);
  }, [index, videoFailed]);

  const playNext = useCallback(() => {
    setIndex((current) => (current + 1) % HERO_VIDEOS.length);
  }, []);

  const handleError = useCallback(() => {
    failedRef.current.add(index);
    if (failedRef.current.size >= HERO_VIDEOS.length) {
      // Every video failed — leave the hero photo showing.
      setVideoFailed(true);
      return;
    }
    playNext();
  }, [index, playNext]);

  return (
    <>
      {/* Colourful photo fallback — always present while videos load / if they cannot play */}
      <Image
        src={HERO_PHOTO}
        alt="A surveyor standing beside a mobile crane"
        fill
        priority
        className="object-cover brightness-[1.05] contrast-[1.05] saturate-[1.08]"
        sizes="100vw"
      />

      {!videoFailed ? (
        <video
          ref={videoRef}
          key={HERO_VIDEOS[index]}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster={HERO_PHOTO}
          aria-hidden="true"
          onEnded={playNext}
          onError={handleError}
        >
          <source src={HERO_VIDEOS[index]} type="video/mp4" />
        </video>
      ) : null}

      {/* Dark enough for white hero text on every video — strongest on the
          left where the headline sits, plus a bottom shade for mobile,
          where the hero copy sits at the bottom of the section. The
          videos stay colourful on the right. */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/85 via-navy/62 to-navy/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/65 via-navy-deep/15 to-transparent" />
    </>
  );
}
