"use client";

import Link from "next/link";
import CharacterSelect from "@/components/CharacterSelect";
import { HeroForestAnimation } from "@/components/HeroForestAnimation";
import { OurSystemSection } from "@/components/OurSystemSection";
import { CosmicNebulaBackground } from "@/components/CosmicNebulaBackground";
import { SeekHikmaLogo } from "@/components/SeekHikmaLogo";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Universal Cosmic Nebula Background (Purple left, Golden-Amber right, Starfield) */}
      <CosmicNebulaBackground variant="cosmic" />

      {/* HERO SECTION with Light Being Running Towards the World + 4-Element Diamond Overlay */}
      <section className="relative isolate pt-28 flex items-center justify-center min-h-screen text-center text-[#F5EFE6] overflow-hidden">
        {/* Layer 0: Light Person Running Towards the World Video */}
        <HeroForestAnimation />

        {/* Layer 1: Subtle vignette so both the video and the diamond/text pop clearly */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(16, 13, 26, 0.15) 0%, rgba(16, 13, 26, 0.45) 100%)",
          }}
        />

        {/* Layer 2: Celestial Ring & 4-Element Diamond Overlay */}
        <div className="absolute inset-0 pt-24 flex items-center justify-center pointer-events-none z-[2] opacity-90">
          <div className="relative w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] md:w-[700px] md:h-[700px]">
            {/* Outer Celestial Circle Ring */}
            <div className="absolute inset-4 rounded-full border border-[#F5EFE6]/25" />
            <div className="absolute inset-16 rounded-full border border-[#F5EFE6]/15" />

            {/* Crosshair Grid Lines */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#F5EFE6]/20" />
            <div className="absolute left-1/2 top-0 h-full w-[1px] bg-[#F5EFE6]/20" />

            {/* Rotated Diamond Geometry */}
            <div className="absolute inset-12 border border-[#F5EFE6]/25 rotate-45" />
            <div className="absolute inset-[20%] border border-[#F5EFE6]/15 rotate-45" />

            {/* 4 Cardinal Labels */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <span className="font-mono text-[10px] text-[#F5EFE6]/80 tracking-[0.2em] uppercase mb-1">
                Air / Active
              </span>
              <span className="font-headline text-xl text-[#F5EFE6] tracking-wide drop-shadow">
                Sanguine
              </span>
            </div>

            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <span className="font-headline text-xl text-[#F5EFE6] tracking-wide mb-1 drop-shadow">
                Melancholic
              </span>
              <span className="font-mono text-[10px] text-[#F5EFE6]/80 tracking-[0.2em] uppercase">
                Earth / Passive
              </span>
            </div>

            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-24 flex flex-col items-end">
              <span className="font-mono text-[10px] text-[#F5EFE6]/80 tracking-[0.2em] uppercase mb-1">
                Fire / Active
              </span>
              <span className="font-headline text-xl text-[#F5EFE6] tracking-wide drop-shadow">
                Choleric
              </span>
            </div>

            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-24 flex flex-col items-start">
              <span className="font-mono text-[10px] text-[#F5EFE6]/80 tracking-[0.2em] uppercase mb-1">
                Water / Passive
              </span>
              <span className="font-headline text-xl text-[#F5EFE6] tracking-wide drop-shadow">
                Phlegmatic
              </span>
            </div>
          </div>
        </div>

        {/* Layer 3: Center Frosted Hero Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-8 py-10 md:px-12 md:py-12 max-w-2xl bg-[#1A1729]/65 backdrop-blur-md rounded-xl border border-[#F5EFE6]/20 shadow-[0_25px_80px_rgba(0,0,0,0.65)]"
        >
          <div className="flex items-center justify-center mb-6 w-fit mx-auto">
            <SeekHikmaLogo size="lg" />
          </div>
          <h1 className="text-4xl md:text-5xl font-headline tracking-tight mb-5 text-[#F5EFE6] leading-[1.15]">
            Find Inner Balance.
            <br />
            Connect With Others.
          </h1>
          <p className="max-w-xl mx-auto text-sm md:text-base font-sans text-[#F5EFE6]/85 mb-8 leading-relaxed">
            An AI-guided space that blends temperament theory with modern
            psychology to map your inner landscape, foster self-understanding,
            and help you harmoniously navigate your relationships.
          </p>
          <div className="flex items-center justify-center">
            <Button
              asChild
              size="lg"
              className="font-headline text-base bg-[#F5EFE6] text-[#171324] hover:bg-[#EAE0D0] px-7 h-11 rounded-md shadow-[0_0_25px_rgba(245,239,230,0.25)]"
            >
              <Link href="/signup">
                Begin the Journey <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* OUR SYSTEM + ELEMENTAL ONTOLOGY + TAN SYMBOLIC PROMPT */}
      <div className="relative z-10">
        <OurSystemSection />
      </div>

      {/* CHARACTER SELECT */}
      <div className="relative z-10">
        <CharacterSelect />
      </div>

      {/* CLOSING COSMIC EMBLEM SECTION */}
      <section className="relative z-10 py-28 text-center overflow-hidden border-t border-[#F5EFE6]/10">
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.22) 0%, rgba(217, 119, 6, 0.14) 45%, transparent 75%)",
          }}
        />
        <div className="container max-w-3xl flex flex-col items-center relative z-10">
          <div className="mb-6">
            <SeekHikmaLogo size="lg" />
          </div>
          <h2 className="text-4xl md:text-5xl font-headline text-[#F5EFE6] mb-4">
            Begin your path.
          </h2>
          <p className="text-[#F5EFE6]/70 max-w-lg mb-8 text-base">
            Enter the mirror of wisdom, map your four elements, and cultivate
            lasting inner harmony.
          </p>
          <Button
            asChild
            size="lg"
            className="font-headline text-lg px-9 h-12 rounded-md bg-[#F5EFE6] text-[#171324] hover:bg-[#EAE0D0] shadow-[0_0_30px_rgba(245,239,230,0.3)]"
          >
            <Link href="/signup">
              <span>Begin the Journey</span>
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
