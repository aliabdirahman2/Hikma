"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame,
  Wind,
  Droplets,
  Mountain,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CosmicNebulaBackground } from "@/components/CosmicNebulaBackground";
import { ElementalAlchemist } from "@/components/ElementalAlchemist";

const ALCHEMY_STAGES = [
  {
    codeLetter: "C",
    codeWord: "Capture",
    element: "Fire",
    temperament: "Choleric",
    index: "/0.1",
    color: "#EF4444",
    gradient:
      "linear-gradient(135deg, rgba(127, 29, 29, 0.85) 0%, rgba(217, 119, 6, 0.75) 100%)",
    icon: Flame,
    ancientTitle: "The Spark of Intention",
    summary: "Allow yourself to be captured by new ideas again.",
    ancientWisdom:
      "Ancient practitioners taught that every manifestation begins with Fire—the raw, luminous spark of desire, vision, or calling that suddenly catches the heart.",
    modernRhyme:
      "In the modern CODE framework, this rhymes with Capture: gathering only what truly resonates and ignites your curiosity before the spark fades into forgetfulness.",
    promptQuestion:
      "What is the raw spark, dream, or decision calling for your attention right now?",
    placeholder:
      "Write the unfiltered spark or vision without judging whether it is possible yet...",
  },
  {
    codeLetter: "O",
    codeWord: "Organize",
    element: "Air",
    temperament: "Sanguine",
    index: "/0.2",
    color: "#F59E0B",
    gradient:
      "linear-gradient(135deg, rgba(120, 82, 50, 0.9) 0%, rgba(217, 158, 70, 0.8) 100%)",
    icon: Wind,
    ancientTitle: "Seeing From All Sides",
    summary: "Allowing yourself to think fully again from all perspectives.",
    ancientWisdom:
      "Once the spark is lit, ancient alchemists fed it with Air—lifting the vision into the realm of intellect, mapping the winds of possibility, and examining the idea from every angle.",
    modernRhyme:
      "In the CODE method, this is Organize: structuring your thoughts around active projects and contexts so you can see the whole architecture clearly from all perspectives.",
    promptQuestion:
      "When you look at this spark from every angle, what are the possibilities, contexts, and perspectives surrounding it?",
    placeholder:
      "Map out the different sides, contexts, people involved, and what success looks like...",
  },
  {
    codeLetter: "D",
    codeWord: "Distill",
    element: "Water",
    temperament: "Phlegmatic",
    index: "/0.3",
    color: "#3B82F6",
    gradient:
      "linear-gradient(135deg, rgba(22, 78, 99, 0.9) 0%, rgba(2, 132, 199, 0.8) 100%)",
    icon: Droplets,
    ancientTitle: "Emotional Resonance & Essence",
    summary: "Allowing yourself to feel deeply again.",
    ancientWisdom:
      "In classical alchemy, Water dissolves what is superficial so only the pure essence remains. Practitioners used deep feeling and emotional truth to sense which part of the vision truly belonged to the soul.",
    modernRhyme:
      "In the CODE method, this rhymes with Distill: stripping away the excess noise until only the most meaningful, emotionally resonant core remains.",
    promptQuestion:
      "When you feel deeply into this, what is the single most meaningful truth or emotional core at the center of it?",
    placeholder:
      "Filter away the noise—what part of this genuinely moves your heart and aligns with your values?",
  },
  {
    codeLetter: "E",
    codeWord: "Express",
    element: "Earth",
    temperament: "Melancholic",
    index: "/0.4",
    color: "#10B981",
    gradient:
      "linear-gradient(135deg, rgba(20, 83, 45, 0.9) 0%, rgba(5, 150, 105, 0.8) 100%)",
    icon: Mountain,
    ancientTitle: "Grounded Embodiment",
    summary: "Allowing yourself to do grounded actions again.",
    ancientWisdom:
      "Finally, the vision must descend into Earth—turning subtle intention into tangible, disciplined form. Without Earth, a dream remains a phantom in the mind.",
    modernRhyme:
      "In the CODE method, this is Express: shipping, building, and stepping into concrete, grounded action in the physical world.",
    promptQuestion:
      "What is the immediate, grounded physical action you will take to bring this distilled truth into reality?",
    placeholder:
      "Define the concrete, tangible action step you will execute in the real world...",
  },
];

export default function DecisionAlchemyPage() {
  const [entries, setEntries] = useState<Record<string, string>>({
    C: "",
    O: "",
    D: "",
    E: "",
  });

  const completedCount = Object.values(entries).filter(
    (v) => v.trim().length > 0
  ).length;

  return (
    <div className="relative min-h-screen inner-bronze-cosmos text-[#F5EFE6] py-14 px-4 overflow-hidden">
      <CosmicNebulaBackground variant="bronze" />

      <div className="container mx-auto max-w-5xl relative z-10 space-y-16">
        {/* Hero Essay Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-5"
        >
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#E7C182] flex items-center justify-center gap-2">
            <Sparkles className="size-3.5" /> Fire · Air · Water · Earth // C · O · D · E
          </p>
          <h1 className="font-headline text-4xl sm:text-6xl text-[#F5EFE6] tracking-wide leading-tight">
            Decision Alchemy
          </h1>
          <p className="text-base sm:text-lg text-[#F5EFE6]/80 font-sans leading-relaxed">
            How ancient practitioners turned unseen dreams into physical reality—and how that same elemental sequence rhymes with modern scientific systems of thought.
          </p>
        </motion.div>

        {/* Core Philosophy Card: "History Doesn't Repeat, It Rhymes" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="tan-surface rounded-2xl p-8 sm:p-12 border border-[#D8CBB8] shadow-[0_20px_60px_rgba(0,0,0,0.45)] space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#D8CBB8]">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#8C7A6B]">
                The Alchemical Bridge
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl text-[#2A211B] mt-1">
                &ldquo;History Doesn&apos;t Repeat Itself, But It Rhymes&rdquo;
              </h2>
            </div>
            <Compass className="size-8 text-[#638D82] shrink-0 hidden sm:block" />
          </div>

          <div className="space-y-4 text-[#3D3027] text-base sm:text-lg leading-relaxed font-sans">
            <p>
              For centuries, ancient manifestation and alchemical practitioners spoke of a deliberate process for turning an inner dream into outer reality. To bring something from the unseen world into the physical world, an intention had to pass through all four elements in sequence: it had to begin as a <strong>Spark of Fire</strong>, expand through the <strong>Clarity of Air</strong>, be purified by the <strong>Feeling of Water</strong>, and finally solidify into the <strong>Action of Earth</strong>.
            </p>
            <p>
              Today, we see this exact ancient architecture surface again in modern, scientific workflows—most notably the <strong>CODE Method</strong> (<em>Capture, Organize, Distill, Express</em>). While not a rigid one-to-one copy, it is an unmistakable rhyme:
            </p>
          </div>

          {/* 4-Column Quick Rhyme Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {ALCHEMY_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.codeLetter}
                  className="tan-card rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border"
                        style={{
                          color: stage.color,
                          borderColor: `${stage.color}44`,
                          backgroundColor: `${stage.color}12`,
                        }}
                      >
                        {stage.element} · {stage.index}
                      </span>
                      <Icon className="size-5" style={{ color: stage.color }} />
                    </div>
                    <h3 className="font-headline text-xl text-[#2A211B]">
                      {stage.codeLetter} — {stage.codeWord}
                    </h3>
                    <p className="text-xs font-medium text-[#6E5D4F] mt-0.5 mb-3">
                      {stage.ancientTitle}
                    </p>
                  </div>
                  <p className="text-xs text-[#4A3B31] leading-relaxed italic border-t border-[#E2D7C5] pt-3">
                    &ldquo;{stage.summary}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Detailed 4-Stage Breakdown Banners */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="font-headline text-3xl sm:text-4xl text-[#F5EFE6]">
              The Four Stages of Transmutation
            </h2>
            <p className="text-sm sm:text-base text-[#F5EFE6]/70 mt-1">
              From the first spark of inspiration to grounded embodiment.
            </p>
          </div>

          <div className="space-y-5">
            {ALCHEMY_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={stage.codeLetter}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  viewport={{ once: true }}
                  style={{ background: stage.gradient }}
                  className="rounded-2xl border border-[#F5EFE6]/20 p-6 sm:p-8 shadow-xl"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#F5EFE6]/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-black/25 border border-white/20 flex items-center justify-center shrink-0">
                        <Icon className="size-6 text-[#F5EFE6]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5EFE6]/80">
                          <span>Stage {stage.index}</span>
                          <span>·</span>
                          <span>{stage.element} ({stage.temperament})</span>
                        </div>
                        <h3 className="font-headline text-2xl sm:text-3xl text-[#F5EFE6]">
                          {stage.codeWord}: {stage.ancientTitle}
                        </h3>
                      </div>
                    </div>
                    <span className="font-headline text-4xl sm:text-5xl text-[#F5EFE6]/30 select-none">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base leading-relaxed">
                    <div className="bg-black/20 rounded-xl p-4 border border-white/10">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#F5EFE6]/70 mb-1.5">
                        Ancient Alchemical Root ({stage.element})
                      </p>
                      <p className="text-[#F5EFE6]/95">{stage.ancientWisdom}</p>
                    </div>
                    <div className="bg-black/20 rounded-xl p-4 border border-white/10">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#F5EFE6]/70 mb-1.5">
                        Modern Scientific Rhyme ({stage.codeWord})
                      </p>
                      <p className="text-[#F5EFE6]/95">{stage.modernRhyme}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Decision Alchemy Crucible */}
        <div className="tan-surface rounded-2xl p-6 sm:p-10 border border-[#D8CBB8] shadow-2xl space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D8CBB8]">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#8C7A6B]">
                Interactive Crucible
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl text-[#2A211B] mt-1">
                Practice Decision Alchemy Now
              </h2>
              <p className="text-sm text-[#6E5D4F] mt-1">
                Walk any dream, project, or decision through the four elements to turn your spark into grounded action.
              </p>
            </div>
            <div className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-[#FAF6F0] border border-[#DFD3C0] text-[#2A211B] shrink-0">
              {completedCount} / 4 Stages Distilled
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ALCHEMY_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.codeLetter}
                  className="tan-card rounded-xl p-5 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-headline text-lg text-[#2A211B] flex items-center gap-2">
                        <Icon
                          className="size-4"
                          style={{ color: stage.color }}
                        />
                        {stage.codeWord} ({stage.element})
                      </span>
                      {entries[stage.codeLetter]?.trim() && (
                        <CheckCircle2 className="size-4 text-[#15803D]" />
                      )}
                    </div>
                    <p className="text-xs text-[#5C4B3E] mb-3 leading-relaxed">
                      {stage.promptQuestion}
                    </p>
                  </div>

                  <Textarea
                    value={entries[stage.codeLetter]}
                    onChange={(e) =>
                      setEntries((prev) => ({
                        ...prev,
                        [stage.codeLetter]: e.target.value,
                      }))
                    }
                    rows={3}
                    placeholder={stage.placeholder}
                    className="bg-[#FFFFFF] border-[#D8CBB8] text-[#2A211B] placeholder:text-[#8C7A6B]/70 text-sm"
                  />
                </div>
              );
            })}
          </div>

          {completedCount === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-xl bg-[#FAF6F0] border-2 border-[#638D82] p-6 space-y-3"
            >
              <p className="text-xs font-mono uppercase tracking-widest text-[#638D82]">
                Alchemical Synthesis Complete
              </p>
              <h3 className="font-headline text-2xl text-[#2A211B]">
                Your Grounded Expression (Earth)
              </h3>
              <p className="text-base text-[#2A211B] italic">
                &ldquo;{entries.E}&rdquo;
              </p>
              <div className="pt-2">
                <Button
                  asChild
                  className="bg-gradient-to-r from-[#87ADA2] to-[#638D82] text-[#17131D] font-headline"
                >
                  <Link href="/reflect">
                    Bring This Into Reflection <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Premium: AI Elemental Alchemist — each stage performed in its element's true nature */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#E7C182]">
              Premium · Guided by Hikma
            </p>
            <h2 className="font-headline text-3xl sm:text-4xl text-[#F5EFE6]">
              The Elemental Alchemist
            </h2>
            <p className="text-sm sm:text-base text-[#F5EFE6]/70 max-w-2xl mx-auto">
              Capture with fire. Organize like air—from everywhere at once. Distill with the feeling and empathy of water. Express with the steadiness of earth.
            </p>
          </div>
          <ElementalAlchemist />
        </section>
      </div>
    </div>
  );
}

