"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Wind, Droplets, Mountain } from "lucide-react";
import { SeekHikmaLogo } from "./SeekHikmaLogo";

const systemBanners = [
  {
    index: "/0.1",
    element: "FIRE",
    description: "Allow yourself to be captured by new ideas again.",
    gradient:
      "linear-gradient(90deg, rgba(58,16,20,0.95) 0%, rgba(112,26,30,0.92) 42%, rgba(188,72,24,0.88) 76%, rgba(238,148,42,0.92) 100%)",
    borderColor: "border-[#E58C26]/40",
    artwork: (
      <svg
        viewBox="0 0 500 140"
        className="absolute right-0 top-0 h-full w-2/3 object-cover pointer-events-none opacity-90"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="fireStream" x1="0%" y1="50%" x2="100%" y2="30%">
            <stop offset="0%" stopColor="#7F1D1D" stopOpacity="0" />
            <stop offset="45%" stopColor="#EA580C" stopOpacity="0.65" />
            <stop offset="85%" stopColor="#FBBF24" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="1" />
          </linearGradient>
          <filter id="fireGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Fiery wisps and glowing comet trail matching Frame 00:02 */}
        <path
          d="M60,120 C150,95 210,30 300,65 C360,88 410,45 470,58"
          fill="none"
          stroke="url(#fireStream)"
          strokeWidth="5"
          filter="url(#fireGlow)"
        />
        <path
          d="M120,140 C180,80 230,20 290,10 C270,55 310,75 350,35 C335,85 385,95 440,55 L500,140 Z"
          fill="url(#fireStream)"
          opacity="0.38"
        />
        <circle cx="385" cy="64" r="9" fill="#FFFBEB" filter="url(#fireGlow)" />
        <circle cx="260" cy="48" r="3" fill="#FDE68A" />
        <circle cx="320" cy="32" r="2.5" fill="#FDE68A" />
        <circle cx="430" cy="42" r="3.5" fill="#FEF3C7" />
      </svg>
    ),
  },
  {
    index: "/0.2",
    element: "AIR",
    description: "Allowing yourself to think fully again from all perspectives.",
    gradient:
      "linear-gradient(90deg, rgba(54,41,31,0.95) 0%, rgba(98,74,52,0.92) 45%, rgba(176,132,82,0.9) 78%, rgba(232,195,132,0.92) 100%)",
    borderColor: "border-[#E7C182]/40",
    artwork: (
      <svg
        viewBox="0 0 500 140"
        className="absolute right-0 top-0 h-full w-2/3 pointer-events-none opacity-85"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="airClouds" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#785A3C" stopOpacity="0" />
            <stop offset="50%" stopColor="#D4A359" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        {/* Warm sunlit cloud billows matching Frame 00:02 */}
        <path
          d="M80,140 Q140,75 210,95 Q260,40 340,70 Q410,25 500,60 L500,140 Z"
          fill="url(#airClouds)"
        />
        <path
          d="M150,140 Q220,85 290,105 Q360,55 430,85 Q470,65 500,80 L500,140 Z"
          fill="url(#airClouds)"
          opacity="0.7"
        />
        <path
          d="M40,95 C160,65 280,105 450,45"
          fill="none"
          stroke="#FEF3C7"
          strokeWidth="1.8"
          strokeOpacity="0.6"
        />
      </svg>
    ),
  },
  {
    index: "/0.3",
    element: "WATER",
    description: "Allowing yourself to feel deeply again.",
    gradient:
      "linear-gradient(90deg, rgba(16,40,56,0.95) 0%, rgba(23,74,98,0.92) 45%, rgba(36,122,156,0.9) 78%, rgba(92,184,216,0.92) 100%)",
    borderColor: "border-[#5BB5D5]/40",
    artwork: (
      <svg
        viewBox="0 0 500 140"
        className="absolute right-0 top-0 h-full w-2/3 pointer-events-none opacity-90"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waterWaves" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#164E63" stopOpacity="0" />
            <stop offset="45%" stopColor="#0284C7" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        {/* Flowing ocean wave crests matching Frame 00:02 */}
        <path
          d="M40,90 C130,60 210,115 310,75 C390,45 440,95 500,70 L500,140 L40,140 Z"
          fill="url(#waterWaves)"
        />
        <path
          d="M90,110 C180,82 260,128 360,92 C420,70 465,105 500,88 L500,140 L90,140 Z"
          fill="url(#waterWaves)"
          opacity="0.75"
        />
        <path
          d="M70,88 C160,58 240,112 340,72 C410,45 455,88 500,68"
          fill="none"
          stroke="#E0F2FE"
          strokeWidth="2"
          strokeOpacity="0.7"
        />
      </svg>
    ),
  },
  {
    index: "/0.4",
    element: "EARTH",
    description: "Allowing yourself to do grounded actions again.",
    gradient:
      "linear-gradient(90deg, rgba(16,40,32,0.95) 0%, rgba(24,74,56,0.92) 45%, rgba(36,118,86,0.9) 78%, rgba(72,168,128,0.92) 100%)",
    borderColor: "border-[#48A880]/40",
    artwork: (
      <svg
        viewBox="0 0 500 140"
        className="absolute right-0 top-0 h-full w-2/3 pointer-events-none opacity-90"
        preserveAspectRatio="none"
      >
        {/* Low-poly crystalline emerald facets matching Frame 00:02 - 00:03 */}
        <polygon
          points="180,140 240,55 305,140"
          fill="#34D399"
          fillOpacity="0.22"
        />
        <polygon
          points="240,55 335,28 305,140"
          fill="#6EE7B7"
          fillOpacity="0.28"
        />
        <polygon
          points="305,140 335,28 415,115"
          fill="#10B981"
          fillOpacity="0.35"
        />
        <polygon
          points="335,28 445,18 415,115"
          fill="#A7F3D0"
          fillOpacity="0.32"
        />
        <polygon
          points="415,115 445,18 500,85 500,140 305,140"
          fill="#059669"
          fillOpacity="0.4"
        />
        <circle cx="290" cy="82" r="3" fill="#D1FAE5" />
        <circle cx="380" cy="64" r="4" fill="#ECFDF5" />
        <circle cx="445" cy="95" r="2.5" fill="#A7F3D0" />
      </svg>
    ),
  },
];

const symbolicPrompts = [
  {
    id: "wind",
    title: "Wind",
    subtitle: "(Air)",
    bottomTitle: "Wind",
    bottomSub: "(Air)",
    icon: <Wind className="w-12 h-12 stroke-[1.4] text-[#2A211B]" />,
  },
  {
    id: "flame",
    title: "Flame",
    subtitle: "(Fire)",
    bottomTitle: "Flame",
    bottomSub: "(Fire)",
    icon: <Flame className="w-12 h-12 stroke-[1.4] text-[#2A211B]" />,
  },
  {
    id: "water",
    title: "Water",
    subtitle: "(Water)",
    bottomTitle: "Water",
    bottomSub: "(Water)",
    icon: <Droplets className="w-12 h-12 stroke-[1.4] text-[#2A211B]" />,
  },
  {
    id: "earth",
    title: "Earth",
    subtitle: "(Earth)",
    bottomTitle: "Earth",
    bottomSub: "(Earth)",
    icon: <Mountain className="w-12 h-12 stroke-[1.4] text-[#2A211B]" />,
  },
];

export function OurSystemSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8 max-w-5xl relative z-10">
        {/* Centered Serif Heading matching Frame 00:02 */}
        <div className="text-center mb-10">
          <h2 className="font-headline text-4xl md:text-5xl text-[#F5EFE6] tracking-wide">
            Our System
          </h2>
        </div>

        {/* 4 Elemental Horizontal Banners matching Frame 00:02 - 00:03 */}
        <div className="flex flex-col gap-4">
          {systemBanners.map((item, idx) => (
            <motion.div
              key={item.element}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              viewport={{ once: true }}
              style={{ background: item.gradient }}
              className={`relative overflow-hidden rounded-xl border ${item.borderColor} px-7 py-6 sm:px-9 sm:py-7 min-h-[118px] flex items-center justify-between shadow-[0_10px_35px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.01]`}
            >
              {item.artwork}

              <div className="relative z-10 max-w-md">
                <h3 className="font-headline text-2xl sm:text-3xl text-[#F5EFE6] tracking-wider uppercase mb-1">
                  {item.element}
                </h3>
                <p className="font-sans text-sm sm:text-base text-[#F5EFE6]/85 leading-snug">
                  {item.description}
                </p>
              </div>

              <span className="relative z-10 self-end text-xs font-mono text-[#F5EFE6]/80 tracking-widest">
                {item.index}
              </span>
            </motion.div>
          ))}
        </div>

        {/* The Elemental Ontology Hub matching Frame 00:03 - 00:04 */}
        <div className="relative mt-16 mb-16 py-10 px-6 rounded-2xl border border-white/10 bg-[#171324]/70 backdrop-blur-xl overflow-hidden">
          {/* Decorative Elemental Light Streams radiating from center */}
          <svg
            viewBox="0 0 800 220"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
            preserveAspectRatio="none"
          >
            <path
              d="M400,110 C310,60 200,45 40,80"
              fill="none"
              stroke="#34D399"
              strokeWidth="2"
            />
            <path
              d="M400,110 C310,145 190,165 40,145"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
            />
            <path
              d="M400,110 C490,60 600,45 760,80"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="2"
            />
            <path
              d="M400,110 C490,145 610,165 760,145"
              fill="none"
              stroke="#F87171"
              strokeWidth="2"
            />
            <circle
              cx="400"
              cy="110"
              r="76"
              fill="none"
              stroke="rgba(245,239,230,0.18)"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 items-center gap-8">
            {/* Left: The Elemental Ontology */}
            <div>
              <h3 className="font-headline text-2xl text-[#F5EFE6] mb-2">
                The Elemental Ontology
              </h3>
              <p className="text-xs sm:text-sm text-[#F5EFE6]/70 leading-relaxed font-sans">
                An AI-guided space that blends temperament theory with modern
                psychology to map your inner landscape, foster
                self-understanding, and help you harmoniously navigate your
                relationships.
              </p>
            </div>

            {/* Center: Glowing SeekHikma Emblem */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-[#F5EFE6]/20 bg-[#120F1D]/80 flex items-center justify-center shadow-[0_0_50px_rgba(251,191,36,0.2)]">
                <SeekHikmaLogo size="sm" />
              </div>
            </div>

            {/* Right: Authentic State Readings (fixing video's hallucinated text) */}
            <div className="flex flex-col md:items-end text-left md:text-right">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5EFE6]/50 mb-1">
                Active Diagnostics
              </span>
              <h3 className="font-headline text-2xl text-[#F5EFE6] mb-3">
                Elemental State Readings
              </h3>
              <div className="flex flex-wrap md:justify-end gap-2">
                <Link
                  href="/dashboard"
                  className="text-xs px-3 py-1.5 rounded-md border border-[#F5EFE6]/20 bg-white/5 text-[#F5EFE6]/90 hover:bg-white/10 transition-colors"
                >
                  Primary State (I&apos;tidal)
                </Link>
                <Link
                  href="/dashboard"
                  className="text-xs px-3 py-1.5 rounded-md border border-[#F5EFE6]/20 bg-white/5 text-[#F5EFE6]/90 hover:bg-white/10 transition-colors"
                >
                  Shadow State (Nafs)
                </Link>
                <Link
                  href="/surroundedbygeniuses"
                  className="text-xs px-3 py-1.5 rounded-md border border-[#F5EFE6]/20 bg-white/5 text-[#F5EFE6]/90 hover:bg-white/10 transition-colors"
                >
                  Relational Harmony →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Warm Tan / Parchment "A Symbolic Prompt" Section matching Frame 00:04 */}
        <div className="tan-surface rounded-2xl p-6 sm:p-10 border border-[#D8CBB8] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between pb-5 mb-8 border-b border-[#D8CBB8]">
            <h3 className="font-headline text-2xl sm:text-3xl text-[#2A211B]">
              A Symbolic Prompt
            </h3>
            <Link
              href="/reflect"
              className="text-xs font-sans font-medium px-4 py-1.5 rounded-md border border-[#CBBBA2] bg-[#FAF6F0] text-[#2A211B] hover:bg-[#EFE6D8] transition-colors"
            >
              Explore All
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {symbolicPrompts.map((item) => (
              <Link
                key={item.id}
                href="/reflect"
                className="tan-card rounded-xl p-6 flex flex-col items-center justify-between text-center min-h-[230px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
              >
                <div>
                  <h4 className="font-headline text-xl text-[#2A211B]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#6E5D4F]">{item.subtitle}</p>
                </div>

                <div className="my-5 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>

                <div>
                  <p className="font-headline text-sm text-[#2A211B]">
                    {item.bottomTitle}
                  </p>
                  <p className="text-[11px] text-[#6E5D4F]">{item.bottomSub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
