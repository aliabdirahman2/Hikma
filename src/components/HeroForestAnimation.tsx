"use client";

import React, { useEffect, useRef } from "react";

export function HeroForestAnimation() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.play().catch(() => {
      // Autoplay fallback
    });
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#120F1D]">
      <video
        ref={videoRef}
        src="/hero-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center scale-[1.08]"
      />
    </div>
  );
}
