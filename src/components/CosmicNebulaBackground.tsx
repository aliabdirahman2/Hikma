"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  color: string;
}

export function CosmicNebulaBackground({
  variant = "cosmic",
}: {
  variant?: "cosmic" | "bronze";
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const palette = [
      "255, 248, 235",
      "251, 191, 36",
      "192, 132, 252",
      "56, 189, 248",
      "52, 211, 153",
    ];

    const stars: Star[] = Array.from({ length: 110 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.8,
      alpha: 0.2 + Math.random() * 0.75,
      speed: 0.001 + Math.random() * 0.003,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Left Violet/Amethyst Nebula Cloud
      const leftNebula = ctx.createRadialGradient(
        width * 0.14,
        height * 0.36,
        20,
        width * 0.14,
        height * 0.36,
        width * 0.48
      );
      if (variant === "bronze") {
        leftNebula.addColorStop(0, "rgba(155, 105, 190, 0.24)");
        leftNebula.addColorStop(0.5, "rgba(120, 82, 145, 0.12)");
        leftNebula.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        leftNebula.addColorStop(0, "rgba(147, 83, 211, 0.34)");
        leftNebula.addColorStop(0.5, "rgba(98, 52, 155, 0.16)");
        leftNebula.addColorStop(1, "rgba(0, 0, 0, 0)");
      }
      ctx.fillStyle = leftNebula;
      ctx.fillRect(0, 0, width, height);

      // Right Golden-Amber / Warm Bronze Nebula Cloud
      const rightNebula = ctx.createRadialGradient(
        width * 0.86,
        height * 0.38,
        20,
        width * 0.86,
        height * 0.38,
        width * 0.48
      );
      rightNebula.addColorStop(0, "rgba(217, 142, 74, 0.32)");
      rightNebula.addColorStop(0.5, "rgba(165, 98, 48, 0.15)");
      rightNebula.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = rightNebula;
      ctx.fillRect(0, 0, width, height);

      if (variant === "bronze") {
        const centerWarm = ctx.createRadialGradient(
          width * 0.45,
          height * 0.45,
          10,
          width * 0.45,
          height * 0.45,
          width * 0.45
        );
        centerWarm.addColorStop(0, "rgba(218, 172, 120, 0.22)");
        centerWarm.addColorStop(0.6, "rgba(140, 102, 75, 0.1)");
        centerWarm.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = centerWarm;
        ctx.fillRect(0, 0, width, height);
      }

      // Faint Celestial Orbital Rings
      ctx.save();
      ctx.strokeStyle = "rgba(245, 239, 230, 0.07)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.46, Math.min(width, height) * 0.38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.46, Math.min(width, height) * 0.52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      for (const s of stars) {
        const twinkle = 0.45 + 0.55 * Math.sin(time * s.speed + s.x);
        ctx.fillStyle = `rgba(${s.color}, ${s.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 w-full h-full z-0"
    />
  );
}
