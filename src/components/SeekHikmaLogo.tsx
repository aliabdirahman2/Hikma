"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SeekHikmaLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  textClassName?: string;
}

export function SeekHikmaLogo({
  size = "md",
  className,
  textClassName,
}: SeekHikmaLogoProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  const dimensions = {
    sm: { icon: 26, text: "text-lg" },
    md: { icon: 32, text: "text-xl" },
    lg: { icon: 52, text: "text-3xl md:text-5xl" },
  }[size];

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = "/seekhikma-logo.jpg";

    let animId: number;
    let offscreen: HTMLCanvasElement | null = null;

    img.onload = () => {
      // Crop tightly around the chevron + orb (in the 1024x1024 source, x: 220..804, y: 190..774)
      const cropX = Math.floor(img.width * 0.215);
      const cropY = Math.floor(img.height * 0.185);
      const cropW = Math.floor(img.width * 0.57);
      const cropH = Math.floor(img.height * 0.57);

      offscreen = document.createElement("canvas");
      offscreen.width = cropW;
      offscreen.height = cropH;
      const octx = offscreen.getContext("2d");
      if (!octx) return;

      octx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
      const imgData = octx.getImageData(0, 0, cropW, cropH);
      const data = imgData.data;

      // Key out the flat maroon background (~RGB 110, 68, 79) smoothly
      const bgR = data[0];
      const bgG = data[1];
      const bgB = data[2];

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
        if (dist < 26) {
          data[i + 3] = 0;
        } else if (dist < 52) {
          // Smooth anti-aliased edge
          const alpha = (dist - 26) / (52 - 26);
          data[i + 3] = Math.round(255 * alpha);
        }
      }

      octx.putImageData(imgData, 0, 0);
      setReady(true);

      const render = (time: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !offscreen) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        // Subtle animated glow on the white orb (bottom center of the chevron)
        const pulse = 0.5 + 0.5 * Math.sin(time * 0.0035);
        const orbX = w * 0.5;
        const orbY = h * 0.72;
        const grad = ctx.createRadialGradient(
          orbX,
          orbY,
          w * 0.04,
          orbX,
          orbY,
          w * (0.24 + pulse * 0.08)
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.45 + pulse * 0.3})`);
        grad.addColorStop(0.5, `rgba(180, 230, 255, ${0.2 + pulse * 0.15})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orbX, orbY, w * 0.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.drawImage(offscreen, 0, 0, w, h);
        animId = requestAnimationFrame(render);
      };

      animId = requestAnimationFrame(render);
    };

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ width: dimensions.icon, height: dimensions.icon }}
      >
        <canvas
          ref={canvasRef}
          width={128}
          height={128}
          className={cn(
            "w-full h-full object-contain transition-opacity duration-200",
            ready ? "opacity-100" : "opacity-0"
          )}
        />
        {!ready && (
          <img
            src="/seekhikma-logo.jpg"
            alt="SeekHikma logo"
            className="w-full h-full object-cover rounded-sm"
          />
        )}
      </div>
      <span
        className={cn(
          "font-headline tracking-tight font-normal text-white",
          dimensions.text,
          textClassName
        )}
      >
        SeekHikma
      </span>
    </div>
  );
}

