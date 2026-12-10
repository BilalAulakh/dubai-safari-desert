"use client";

import { useEffect, useRef, useState } from "react";

interface HeroVideoProps {
  src: string;
  className?: string;
}

// Background video layered over the hero photo. The photo stays the first paint (LCP); the video is only
// fetched on screens 768px and wider, never with reduced motion or data saver, and fades in once it plays.
export default function HeroVideo({ src, className = "" }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- decided once on the client, after hydration
    if (wide && !calm && !saveData) setEnabled(true);
  }, []);

  useEffect(() => {
    if (enabled) ref.current?.play().catch(() => {});
  }, [enabled]);

  if (!enabled) return null;

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={`transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"} ${className}`}
    />
  );
}
