"use client";

import { useEffect, useRef, useState } from "react";

/** Krátká smyčka bez zvuku. Hraje, jen když je vidět, a dá se zastavit. */
export function Loop({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) void element.play().catch(() => {});
        else element.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    stopped.current = !element.paused;
    if (element.paused) void element.play().catch(() => {});
    else element.pause();
  };

  return (
    <div className="loop">
      <video
        ref={video}
        src={src}
        poster={poster}
        aria-label={label}
        width={960}
        height={720}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={toggle}>
        {playing ? "Zastavit" : "Přehrát"}
      </button>
    </div>
  );
}
