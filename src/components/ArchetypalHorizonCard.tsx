"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Shield,
  Sparkles,
  ArrowRight,
  Layers,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  ARCHETYPES,
  type ArchetypeHorizonState,
  type ArchetypeId,
} from "@/lib/archetypes";
import { cn } from "@/lib/utils";

interface ArchetypalHorizonCardProps {
  horizon: ArchetypeHorizonState;
  completedPractices: number;
}

const DRIVE_GROUPS: {
  drive: string;
  element: string;
  color: string;
  ids: [ArchetypeId, ArchetypeId, ArchetypeId];
}[] = [
  {
    drive: "Leave a Mark",
    element: "Fire · Choleric",
    color: "#EF4444",
    ids: ["hero", "outlaw", "magician"],
  },
  {
    drive: "Spiritual Journey",
    element: "Air · Sanguine",
    color: "#F59E0B",
    ids: ["explorer", "innocent", "sage"],
  },
  {
    drive: "Connect to Others",
    element: "Water · Phlegmatic",
    color: "#3B82F6",
    ids: ["jester", "everyman", "lover"],
  },
  {
    drive: "Provide Structure",
    element: "Earth · Melancholic",
    color: "#10B981",
    ids: ["caregiver", "ruler", "creator"],
  },
];

export function ArchetypalHorizonCard({
  horizon,
  completedPractices,
}: ArchetypalHorizonCardProps) {
  const [activeLayer, setActiveLayer] = useState<
    "current" | "bridge" | "northStar"
  >("current");
  const [showAtlas, setShowAtlas] = useState(false);

  const { current, northStar, maturationProgress, fireAirPolarity, itidalDistance } =
    horizon;

  return (
    <section className="mt-10 space-y-6">
      {/* Main 3-Layer Horizon Card */}
      <div className="rounded-2xl border border-[#F5EFE6]/15 bg-[#17131D]/70 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#F5EFE6]/10">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#E7C182] flex items-center gap-2">
              <Compass className="size-3.5" /> Archetypal Horizon · Where You Are vs. Where You&apos;re Going
            </p>
            <h2 className="font-headline text-2xl sm:text-3xl text-[#F5EFE6] mt-1">
              {current.name} <span className="text-[#F5EFE6]/45">→</span>{" "}
              <span className="text-[#E7C182]">{northStar.name}</span>
            </h2>
          </div>

          {/* 3-Layer Switcher */}
          <div className="flex flex-wrap gap-1.5 rounded-xl bg-black/30 p-1 border border-[#F5EFE6]/10">
            {[
              { id: "current" as const, label: "1. Where You Are" },
              { id: "bridge" as const, label: "2. The Bridge" },
              { id: "northStar" as const, label: "3. North Star" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveLayer(tab.id)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-mono transition-all",
                  activeLayer === tab.id
                    ? "bg-[#E7C182] text-[#17131D] font-semibold shadow"
                    : "text-[#F5EFE6]/70 hover:text-white"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Maturation Progress Bar */}
        <div className="py-4 space-y-2 border-b border-[#F5EFE6]/10">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#F5EFE6]/65">
            <span>Persona (Mask)</span>
            <span>Ego (Agency)</span>
            <span className="text-[#E7C182]">Soul (I&apos;tidal · {northStar.name})</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#EF4444] via-[#F59E0B] to-[#E7C182] transition-all duration-700"
              style={{ width: `${maturationProgress}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#F5EFE6]/55">
            <span>
              Maturation Index: <strong className="text-[#F5EFE6]">{maturationProgress}%</strong> ({completedPractices} practices logged)
            </span>
            <span>
              Distance from 25/25/25/25 I&apos;tidal: <strong className="text-[#E7C182]">{itidalDistance} pts</strong>
            </span>
          </div>
        </div>

        {fireAirPolarity && (
          <div className="mt-4 rounded-xl border border-[#E7C182]/40 bg-[#E7C182]/10 px-4 py-2.5 text-xs text-[#F5EFE6]/90 flex items-center gap-2">
            <Sparkles className="size-4 text-[#E7C182] shrink-0" />
            <span>
              <strong>Fire + Air Polarity Synthesis:</strong> Oscillating between Innocent denial and detached control points directly to{" "}
              <strong className="text-[#E7C182]">The Magician</strong> as your unified North Star.
            </span>
          </div>
        )}

        {/* Active 3-Layer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-center">
          {/* Left: Current & North Star Artwork Comparison */}
          <div className="lg:col-span-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActiveLayer("current")}
              className={cn(
                "group relative w-36 sm:w-40 aspect-[164/286] rounded-xl overflow-hidden border transition-all text-left",
                activeLayer === "current"
                  ? "border-white/70 ring-2 ring-white/30 scale-[1.03]"
                  : "border-white/15 opacity-75 hover:opacity-100"
              )}
            >
              <Image
                src={current.image}
                alt={current.name}
                fill
                className="object-cover"
                sizes="160px"
              />
              <span className="absolute top-2 left-2 rounded-full bg-black/75 border border-white/20 px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider text-white">
                {current.layer}
              </span>
            </button>

            <ArrowRight className="size-5 text-[#E7C182] shrink-0" />

            <button
              type="button"
              onClick={() => setActiveLayer("northStar")}
              className={cn(
                "group relative w-36 sm:w-40 aspect-[164/286] rounded-xl overflow-hidden border transition-all text-left",
                activeLayer === "northStar"
                  ? "border-[#E7C182] ring-2 ring-[#E7C182]/40 scale-[1.03]"
                  : "border-[#E7C182]/30 opacity-85 hover:opacity-100"
              )}
            >
              <Image
                src={northStar.image}
                alt={northStar.name}
                fill
                className="object-cover"
                sizes="160px"
              />
              <span className="absolute top-2 left-2 rounded-full bg-[#17131D]/85 border border-[#E7C182]/50 px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider text-[#E7C182]">
                North Star
              </span>
            </button>
          </div>

          {/* Right: 3-Layer Details */}
          <div className="lg:col-span-7 space-y-4">
            {activeLayer === "current" && (
              <motion.div
                key="current"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <p className="text-xs font-mono uppercase tracking-widest text-[#F5EFE6]/60">
                  Layer 1 · Current Coordinates
                </p>
                <h3 className="font-headline text-2xl sm:text-3xl text-[#F5EFE6]">
                  Active Posture: {current.name} — {current.element} / {current.temperament}
                </h3>
                <p className="text-sm text-[#F5EFE6]/85 leading-relaxed">
                  {current.summary}
                </p>
                <div className="rounded-xl bg-black/30 border border-white/10 p-4 space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#FCA5A5]">
                    Current Energy Leak ({current.layer} Stage)
                  </p>
                  <p className="text-sm text-[#F5EFE6]/85">{current.shadowLeak}</p>
                </div>
              </motion.div>
            )}

            {activeLayer === "bridge" && (
              <motion.div
                key="bridge"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <p className="text-xs font-mono uppercase tracking-widest text-[#87ADA2] flex items-center gap-1.5">
                  <Shield className="size-3.5" /> Layer 2 · The Bridge (Master Splinter Counter-Move)
                </p>
                <h3 className="font-headline text-2xl sm:text-3xl text-[#F5EFE6]">
                  {current.counterWeapon}
                </h3>
                <div className="rounded-xl bg-[#87ADA2]/10 border border-[#87ADA2]/30 p-4 space-y-1.5">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#87ADA2]">
                    Physical Push / Pull Shift
                  </p>
                  <p className="text-sm text-[#F5EFE6]/90 leading-relaxed">
                    {current.counterMove}
                  </p>
                </div>
                <Link
                  href="/practices"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#E7C182] hover:underline pt-1"
                >
                  Train this shift in Practices <ArrowRight className="size-3.5" />
                </Link>
              </motion.div>
            )}

            {activeLayer === "northStar" && (
              <motion.div
                key="northStar"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <p className="text-xs font-mono uppercase tracking-widest text-[#E7C182]">
                  Layer 3 · North Star (Where You&apos;re Going)
                </p>
                <h3 className="font-headline text-2xl sm:text-3xl text-[#E7C182]">
                  {northStar.name} — {northStar.classicalTerm} ({northStar.element})
                </h3>
                <p className="text-sm text-[#F5EFE6]/85 leading-relaxed">
                  {northStar.summary}
                </p>
                <div className="rounded-xl bg-[#E7C182]/10 border border-[#E7C182]/30 p-4 text-sm text-[#F5EFE6]/90">
                  Moving toward <strong>25/25/25/25 I&apos;tidal</strong> dissolves{" "}
                  <em>{current.name}&apos;s</em> friction and unlocks{" "}
                  <strong>{northStar.name}</strong> cleanly.
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Toggle Full 12-Archetype Atlas */}
        <div className="mt-6 pt-4 border-t border-[#F5EFE6]/10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAtlas((s) => !s)}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5EFE6]/70 hover:text-[#E7C182] transition-colors"
          >
            <Layers className="size-3.5" />
            {showAtlas ? "Hide 12 Archetypes Atlas" : "Explore All 12 Jungian Archetypes"}
            {showAtlas ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
          </button>
        </div>

        {showAtlas && (
          <div className="mt-6 space-y-6">
            {DRIVE_GROUPS.map((group) => (
              <div key={group.drive} className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                  <h4 className="font-headline text-lg text-[#F5EFE6]">
                    {group.drive}
                  </h4>
                  <span
                    className="text-[11px] font-mono uppercase tracking-wider"
                    style={{ color: group.color }}
                  >
                    {group.element}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {group.ids.map((id) => {
                    const arch = ARCHETYPES[id];
                    const isCurrent = arch.id === current.id;
                    const isNorth = arch.id === northStar.id;
                    return (
                      <div
                        key={arch.id}
                        className={cn(
                          "rounded-xl border p-3.5 bg-black/30 flex gap-3.5 items-center",
                          isCurrent
                            ? "border-white/60 bg-white/[0.06]"
                            : isNorth
                            ? "border-[#E7C182]/60 bg-[#E7C182]/[0.06]"
                            : "border-white/10"
                        )}
                      >
                        <div className="relative w-16 aspect-[164/286] rounded-lg overflow-hidden shrink-0 border border-white/15">
                          <Image
                            src={arch.image}
                            alt={arch.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/10"
                              style={{ color: arch.color }}
                            >
                              {arch.layer}
                            </span>
                            {isCurrent && (
                              <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-white text-black font-semibold">
                                You Are Here
                              </span>
                            )}
                            {isNorth && (
                              <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#E7C182] text-black font-semibold">
                                North Star
                              </span>
                            )}
                          </div>
                          <p className="font-headline text-base text-[#F5EFE6] truncate">
                            {arch.name}
                          </p>
                          <p className="text-xs text-[#F5EFE6]/70 leading-snug">
                            {arch.summary}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
