"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import type { OrbElement } from "@/components/ElementOrb";

const ElementOrb = dynamic(
  () => import("@/components/ElementOrb").then((m) => m.ElementOrb),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full animate-pulse rounded-full bg-white/5" />
    ),
  }
);

// ------- Temperament data -------
const temperaments = [
  {
    id: "sanguine",
    name: "Sanguine",
    element: "Air",
    subtitle: "The Optimist",
    traits: ["Social", "Enthusiastic", "Quick-thinking", "Joyful"],
    description:
      "Bright, airy, optimistic. The Sanguine temperament thrives on social interaction and quick‑thinking. It seeks joy and connection, balancing enthusiasm with mindful presence.",
    colorHex: "#FDE047",
    glowColor: "rgba(253, 224, 71, 0.4)",
    borderColor: "border-yellow-400/60",
    bgGradient: "from-yellow-900/40 to-yellow-800/20",
    textColor: "text-yellow-300",
    badgeColor: "bg-yellow-400/20 text-yellow-300 border-yellow-400/30",
    image: "/characters/sanguine.png",
  },
  {
    id: "choleric",
    name: "Choleric",
    element: "Fire",
    subtitle: "The Commander",
    traits: ["Driven", "Ambitious", "Decisive", "Passionate"],
    description:
      "Bold, intense, driven. Choleric energy fuels ambition and decisive action. It channels passion into purposeful leadership while learning to temper impulsiveness.",
    colorHex: "#EF4444",
    glowColor: "rgba(239, 68, 68, 0.4)",
    borderColor: "border-red-500/60",
    bgGradient: "from-red-900/40 to-red-800/20",
    textColor: "text-red-400",
    badgeColor: "bg-red-500/20 text-red-300 border-red-500/30",
    image: "/characters/choleric.png",
  },
  {
    id: "phlegmatic",
    name: "Phlegmatic",
    element: "Water",
    subtitle: "The Peacekeeper",
    traits: ["Calm", "Empathetic", "Steady", "Harmonious"],
    description:
      "Calm, fluid, supportive. The Phlegmatic temperament brings steadiness and empathy, flowing around challenges and nurturing harmony.",
    colorHex: "#60A5FA",
    glowColor: "rgba(96, 165, 250, 0.4)",
    borderColor: "border-blue-400/60",
    bgGradient: "from-blue-900/40 to-blue-800/20",
    textColor: "text-blue-400",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    image: "/characters/phlegmatic.png",
  },
  {
    id: "melancholic",
    name: "Melancholic",
    element: "Earth",
    subtitle: "The Thinker",
    traits: ["Reflective", "Detailed", "Wise", "Grounded"],
    description:
      "Grounded, reflective, detailed. Melancholic insight builds depth and wisdom, turning introspection into purposeful growth.",
    colorHex: "#10B981",
    glowColor: "rgba(16, 185, 129, 0.4)",
    borderColor: "border-emerald-500/60",
    bgGradient: "from-emerald-900/40 to-emerald-800/20",
    textColor: "text-emerald-400",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    image: "/characters/melancholic.png",
  },
];

// Floating animation keyframes via inline style
const floatKeyframes = `
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}
@keyframes pulseGlow {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
}
@keyframes scanline {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100%); }
}
`;

export default function CharacterSelect() {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const handleSelect = (id: string) => setSelected(id);
  const handleBack = () => setSelected(null);

  return (
    <>
      <style>{floatKeyframes}</style>
      <section className="relative py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 overflow-hidden">
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Ambient glow orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-mono tracking-[0.3em] uppercase text-white/40 mb-3">
              Choose Your Element
            </p>
            <h2 className="text-4xl md:text-6xl font-headline text-white tracking-tight mb-4">
              The Four Temperaments
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-white/50">
              Each temperament represents an elemental force within you. Spin
              an orb, then tap it to discover its traits, strengths, and the
              path to mastering your inner balance.
            </p>
          </motion.div>

          {/* Character grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {temperaments.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHovered(t.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => handleSelect(t.id)}
                role="button"
                tabIndex={0}
                aria-label={`Explore the ${t.name} (${t.element}) temperament`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(t.id);
                  }
                }}
                onFocus={() => setHovered(t.id)}
                onBlur={() => setHovered(null)}
                className="cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-2xl"
                style={{ perspective: "1000px" }}
              >
                <motion.div
                  whileHover={{
                    rotateY: 5,
                    rotateX: -3,
                    scale: 1.03,
                  }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`relative rounded-2xl border ${t.borderColor} bg-gradient-to-b ${t.bgGradient} backdrop-blur-sm overflow-hidden`}
                  style={{
                    boxShadow:
                      hovered === t.id
                        ? `0 0 40px ${t.glowColor}, 0 20px 60px rgba(0,0,0,0.5)`
                        : "0 4px 30px rgba(0,0,0,0.3)",
                    transition: "box-shadow 0.4s ease",
                  }}
                >
                  {/* Scanline effect on hover */}
                  {hovered === t.id && (
                    <div
                      className="absolute inset-0 pointer-events-none z-20"
                      style={{
                        background: `linear-gradient(transparent, ${t.glowColor}, transparent)`,
                        animation: "scanline 1.5s ease-in-out infinite",
                        opacity: 0.15,
                      }}
                    />
                  )}

                  {/* 3D elemental orb */}
                  <div className="relative flex items-center justify-center pt-6 pb-2">
                    <div
                      className="relative w-52 h-52 md:w-56 md:h-56"
                      style={{
                        animation: "float 5s ease-in-out infinite",
                        animationDelay: `${i * 0.5}s`,
                      }}
                    >
                      <ElementOrb
                        element={t.element.toLowerCase() as OrbElement}
                        hovered={hovered === t.id}
                        className="absolute inset-0 cursor-grab active:cursor-grabbing"
                      />
                    </div>
                  </div>

                  {/* Character info */}
                  <div className="px-5 pb-6 text-center">
                    <p
                      className={`text-xs font-mono tracking-widest uppercase ${t.textColor} mb-1`}
                    >
                      {t.element}
                    </p>
                    <h3 className="text-2xl font-headline text-white mb-1">
                      {t.name}
                    </h3>
                    <p className="text-sm text-white/40 italic mb-3">
                      {t.subtitle}
                    </p>

                    {/* Trait badges */}
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {t.traits.map((trait) => (
                        <span
                          key={trait}
                          className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${t.badgeColor}`}
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom glow bar */}
                  <div
                    className="h-1 w-full"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${t.colorHex}, transparent)`,
                      opacity: hovered === t.id ? 1 : 0.3,
                      transition: "opacity 0.4s ease",
                    }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Detail overlay */}
        <AnimatePresence>
          {selected && (() => {
            const t = temperaments.find((x) => x.id === selected);
            if (!t) return null;
            return (
              <motion.div
                key="overlay"
                className="fixed inset-0 flex items-center justify-center z-50 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Backdrop */}
                <motion.div
                  className="absolute inset-0 bg-black/80 backdrop-blur-md"
                  onClick={handleBack}
                />

                {/* Panel */}
                <motion.div
                  className={`relative max-w-2xl w-full rounded-2xl border ${t.borderColor} overflow-hidden`}
                  style={{
                    background: "linear-gradient(135deg, rgba(17,17,27,0.95), rgba(10,10,20,0.98))",
                    boxShadow: `0 0 80px ${t.glowColor}, 0 0 200px ${t.glowColor}`,
                  }}
                  initial={{ scale: 0.85, y: 40 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.85, y: 40 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  {/* Close button */}
                  <button
                    onClick={handleBack}
                    className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white/60 hover:text-white hover:bg-white/20 transition-colors"
                  >
                    ✕
                  </button>

                  <div className="flex flex-col md:flex-row items-center p-8 gap-8">
                    {/* Orb */}
                    <div className="flex-shrink-0">
                      <div
                        className="relative w-60 h-60"
                        style={{ animation: "float 5s ease-in-out infinite" }}
                      >
                        <ElementOrb
                          element={t.element.toLowerCase() as OrbElement}
                          hovered
                          className="absolute inset-0 cursor-grab active:cursor-grabbing"
                        />
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center md:text-left">
                      <p
                        className={`text-xs font-mono tracking-[0.3em] uppercase ${t.textColor} mb-1`}
                      >
                        {t.element}
                      </p>
                      <h2 className="text-4xl font-headline text-white mb-1">
                        {t.name}
                      </h2>
                      <p className="text-white/40 italic mb-4">{t.subtitle}</p>
                      <p className="text-white/70 leading-relaxed mb-6">
                        {t.description}
                      </p>

                      {/* Trait badges */}
                      <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                        {t.traits.map((trait) => (
                          <span
                            key={trait}
                            className={`text-xs px-3 py-1 rounded-full border font-medium ${t.badgeColor}`}
                          >
                            {trait}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={handleBack}
                        className="px-6 py-2.5 rounded-lg font-medium text-white transition-all hover:scale-105"
                        style={{
                          background: `linear-gradient(135deg, ${t.colorHex}88, ${t.colorHex}44)`,
                          border: `1px solid ${t.colorHex}66`,
                        }}
                      >
                        Back to Selection
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </section>
    </>
  );
}
