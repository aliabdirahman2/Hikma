"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  RotateCw,
  Wind,
  Flame,
  Droplets,
  Mountain,
  AlertTriangle,
  Compass,
  Check,
  Plus,
} from "lucide-react";
import useLocalStorage from "@/hooks/useLocalStorage";
import type { PsychospiritualProfile, TrackedHabit } from "@/lib/types";
import { INITIAL_PROFILE } from "@/lib/constants";
import { TemperamentWheel, type ElementKey } from "@/components/TemperamentWheel";
import { CosmicNebulaBackground } from "@/components/CosmicNebulaBackground";
import { ArchetypalHorizonCard } from "@/components/ArchetypalHorizonCard";
import { computeArchetypalHorizon } from "@/lib/archetypes";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

interface ElementBreakdown {
  key: ElementKey;
  element: string;
  name: string;
  color: string;
  badgeBg: string;
  icon: typeof Wind;
  primaryDesc: string;
  shadowName: string;
  shadowDesc: string;
  drawbacksByTier: {
    high: string;
    moderate: string;
    low: string;
  };
  whatToDoByTier: {
    high: string;
    moderate: string;
    low: string;
  };
  practices: {
    name: string;
    frequency: "Daily" | "Weekly";
    why: string;
  }[];
}

const ELEMENT_BREAKDOWNS: ElementBreakdown[] = [
  {
    key: "sanguine",
    element: "Air",
    name: "Sanguine",
    color: "#F59E0B",
    badgeBg: "bg-amber-500/15 border-amber-400/40 text-amber-300",
    icon: Wind,
    primaryDesc:
      "Air in balance grants clarity, social warmth, and creative vision. You inspire movement in others and see patterns others miss.",
    shadowName: "Sanguine (Scattered)",
    shadowDesc:
      "High Air in shadow leads to a loss of focus. You become a 'floating leaf,' easily distracted and unable to ground your vision into reality.",
    drawbacksByTier: {
      high: "With a high concentration of Air, your primary drawback is mental scattering—chasing new ideas before finishing existing commitments, talking past deeper emotions, and using novelty or humor to escape stillness.",
      moderate:
        "At a moderate Air level, your drawback appears under stress as restlessness, over-promising in social settings, and losing anchor when routines feel repetitive.",
      low: "With lower Air, you may struggle with mental rigidity or heaviness, yet when Air flares in shadow it can still manifest as sudden anxious overthinking.",
    },
    whatToDoByTier: {
      high: "Anchor your Air with Earth (Melancholic discipline). Commit to finishing one single task before opening another, and practice sitting in silence without reaching for stimulation.",
      moderate:
        "Channel your quick perspective-taking into structured writing. Pause for three breaths before speaking so your words carry weight.",
      low: "Invite healthy Air by exploring new perspectives and open-ended brainstorming while keeping a single grounded next step.",
    },
    practices: [
      {
        name: "Single-Task Completion Block (25 min)",
        frequency: "Daily",
        why: "Trains scattered Air to stay rooted in one commitment until completion.",
      },
      {
        name: "5-Minute Silent Stillness Before Phone",
        frequency: "Daily",
        why: "Calms the impulse for constant mental novelty and social stimulation.",
      },
    ],
  },
  {
    key: "choleric",
    element: "Fire",
    name: "Choleric",
    color: "#EF4444",
    badgeBg: "bg-red-500/15 border-red-400/40 text-red-300",
    icon: Flame,
    primaryDesc:
      "Fire in balance becomes courageous leadership and transformative warmth. You channel passion into purposeful action and protect those you care for.",
    shadowName: "Choleric (Aggressive)",
    shadowDesc:
      "Excessive Fire turns to anger. You may find yourself burning bridges or using force where gentle heat was required.",
    drawbacksByTier: {
      high: "With a high concentration of Fire, your chief drawback is impatience and forceful control—viewing vulnerability as weakness, snapping when others move slowly, and mistaking urgency for importance.",
      moderate:
        "At a moderate Fire level, your drawback surfaces when plans are blocked: irritation in the chest/jaw, interrupting others, and pushing through fatigue instead of listening.",
      low: "With lower Fire, you may hesitate to assert boundaries until frustration builds into a sudden, uncharacteristic flare-up.",
    },
    whatToDoByTier: {
      high: "Cool excessive Fire with Water (Phlegmatic empathy). Deliberately yield control in one interaction each day, listen without correcting, and release physical heat before responding.",
      moderate:
        "Notice the first physical sign of heat (jaw clenching, rapid speech) and insert a 10-second pause before replying.",
      low: "Train healthy, measured Fire by stating one clear boundary or decision early before resentment accumulates.",
    },
    practices: [
      {
        name: "4-4-4-4 Box Breathing Reset",
        frequency: "Daily",
        why: "Cools reactive Choleric heat by activating the calming Water element.",
      },
      {
        name: "Listen Without Interrupting or Fixing",
        frequency: "Daily",
        why: "Trains high Fire to hold space for others instead of dominating outcomes.",
      },
    ],
  },
  {
    key: "phlegmatic",
    element: "Water",
    name: "Phlegmatic",
    color: "#3B82F6",
    badgeBg: "bg-blue-500/15 border-blue-400/40 text-blue-300",
    icon: Droplets,
    primaryDesc:
      "Water in balance flows as genuine empathy, adaptability, and healing calm. You absorb the storms of others and reflect back their own peace.",
    shadowName: "Phlegmatic (Passive)",
    shadowDesc:
      "Stagnant Water leads to suppression. You allow others to override your will, resurfacing later as deep-seated resentment or fatigue.",
    drawbacksByTier: {
      high: "With a high concentration of Water, your main drawback is self-erasure and passivity—saying 'it's fine' when it isn't, absorbing everyone else's emotional weight, and procrastinating on hard decisions to preserve surface peace.",
      moderate:
        "At a moderate Water level, your drawback is conflict avoidance: delaying necessary conversations and numbing out when demands pile up.",
      low: "With lower Water, you may struggle to slow down and empathize, or swing into sudden emotional exhaustion when pushed too far.",
    },
    whatToDoByTier: {
      high: "Ignite stagnant Water with purposeful Fire. Voice your true preference in the moment—even when it creates mild friction—and take decisive action within 5 minutes of knowing what needs to be done.",
      moderate:
        "Distinguish true peace-making from people-pleasing. State one honest boundary today without apologizing for it.",
      low: "Cultivate restorative Water by scheduling deliberate rest and empathetic listening.",
    },
    practices: [
      {
        name: "Speak One Unfiltered Boundary Today",
        frequency: "Daily",
        why: "Prevents high Water from stagnating into silent resentment.",
      },
      {
        name: "5-Minute Decisive Action Sprint",
        frequency: "Daily",
        why: "Breaks Phlegmatic inertia by igniting immediate purposeful movement.",
      },
    ],
  },
  {
    key: "melancholic",
    element: "Earth",
    name: "Melancholic",
    color: "#10B981",
    badgeBg: "bg-emerald-500/15 border-emerald-400/40 text-emerald-300",
    icon: Mountain,
    primaryDesc:
      "Earth in balance provides deep introspection, patience, and structural wisdom. You offer grounding presence and see the long arc of things.",
    shadowName: "Melancholic (Withdrawn)",
    shadowDesc:
      "Dense Earth turns to stubbornness or despair. You may feel stuck in the past, unable to shift your perspective even when it causes you pain.",
    drawbacksByTier: {
      high: "With a high concentration of Earth, your primary drawback is perfectionistic paralysis and rumination—replaying past mistakes, fixating on flaws, and withdrawing into isolation when reality falls short of your ideals.",
      moderate:
        "At a moderate Earth level, your drawback is over-researching before acting and holding onto grievances longer than necessary.",
      low: "With lower Earth, routines and follow-through may feel difficult to sustain, or self-criticism may hit sharply when structure breaks down.",
    },
    whatToDoByTier: {
      high: "Lighten heavy Earth with Air (Sanguine perspective). Release the need for 100% perfection—ship or act at 80% readiness, and share your thoughts aloud with a trusted person instead of brooding alone.",
      moderate:
        "Set a strict time limit on analysis, then take one imperfect physical step forward.",
      low: "Build gentle Earth by anchoring your day with one simple, repeatable morning or evening ritual.",
    },
    practices: [
      {
        name: "Release at 80% (Imperfect Action)",
        frequency: "Daily",
        why: "Trains heavy Earth to overcome perfectionism and analysis paralysis.",
      },
      {
        name: "Gratitude & Perspective Shift Walk",
        frequency: "Daily",
        why: "Introduces fresh Air movement to dissolve Melancholic rumination.",
      },
    ],
  },
];

const SYMBOL_PROMPTS = [
  {
    id: "wind",
    title: "Wind",
    sub: "(Air)",
    icon: <Wind className="w-10 h-10 stroke-[1.4] text-[#2A211B]" />,
  },
  {
    id: "flame",
    title: "Flame",
    sub: "(Fire)",
    icon: <Flame className="w-10 h-10 stroke-[1.4] text-[#2A211B]" />,
  },
  {
    id: "water",
    title: "Water",
    sub: "(Water)",
    icon: <Droplets className="w-10 h-10 stroke-[1.4] text-[#2A211B]" />,
  },
  {
    id: "earth",
    title: "Earth",
    sub: "(Earth)",
    icon: <Mountain className="w-10 h-10 stroke-[1.4] text-[#2A211B]" />,
  },
];

export default function DashboardPage() {
  const [profile] = useLocalStorage<PsychospiritualProfile>(
    "hikma-profile",
    INITIAL_PROFILE
  );
  const [habits, setHabits] = useLocalStorage<TrackedHabit[]>(
    "hikma-habits",
    []
  );
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.location.search.includes("upgraded=true") &&
      user
    ) {
      user.getIdToken(true).catch(() => {});
      toast({
        title: "Welcome to SeekHikma Mastery",
        description:
          "Your payment is confirmed. Go Deeper with Hikma and The Elemental Alchemist are now unlocked.",
      });
      window.history.replaceState({}, "", "/dashboard");
    }
  }, [user, toast]);

  const [showShadow, setShowShadow] = useState(false);
  const [wheelMode, setWheelMode] = useState<"elements" | "archetypes">("elements");
  const [selectedElement, setSelectedElement] = useState<ElementKey | null>(
    null
  );

  const completedPracticeCount = useMemo(
    () =>
      habits.reduce(
        (sum, h) => sum + (h.completedDates?.length || 0),
        0
      ),
    [habits]
  );

  const horizon = useMemo(
    () =>
      computeArchetypalHorizon(
        profile || INITIAL_PROFILE,
        completedPracticeCount
      ),
    [profile, completedPracticeCount]
  );

  const balance =
    profile?.temperamentBalance || INITIAL_PROFILE.temperamentBalance;
  const shadow = profile?.shadowBalance || INITIAL_PROFILE.shadowBalance;

  const dominantPrimary = useMemo(() => {
    return ELEMENT_BREAKDOWNS.map((item) => ({
      ...item,
      val: balance[item.key] ?? 0,
    })).reduce((a, b) => (a.val > b.val ? a : b));
  }, [balance]);

  const dominantShadow = useMemo(() => {
    return ELEMENT_BREAKDOWNS.map((item) => ({
      ...item,
      val: shadow[item.key] ?? 0,
    })).reduce((a, b) => (a.val > b.val ? a : b));
  }, [shadow]);

  const activeState = showShadow ? dominantShadow : dominantPrimary;

  const focusedElementData = useMemo(
    () => ELEMENT_BREAKDOWNS.find((e) => e.key === selectedElement) || null,
    [selectedElement]
  );

  const isHabitTracked = (name: string) => habits.some((h) => h.name === name);

  const handleAddPractice = (practice: {
    name: string;
    frequency: "Daily" | "Weekly";
    why: string;
  }) => {
    if (isHabitTracked(practice.name)) return;
    const newHabit: TrackedHabit = {
      ...practice,
      label: focusedElementData
        ? `${focusedElementData.name} (${focusedElementData.element})`
        : "Elemental Balance",
      id: `${Date.now()}-${practice.name.replace(/\s/g, "")}`,
      createdAt: new Date().toISOString(),
      completedDates: [],
    };
    setHabits((prev) => [...prev, newHabit]);
    toast({
      title: "Practice Added to Daily Garden",
      description: `"${practice.name}" is now tracked on your Practices page.`,
    });
  };

  return (
    <div className="relative min-h-screen inner-bronze-cosmos text-[#F5EFE6] overflow-hidden">
      <CosmicNebulaBackground variant="bronze" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-8 relative z-10">
        {/* Main 3-Column Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[560px]">
          {/* Left Column: Interactive Elemental Breakdown & Drawback Training Sidebar */}
          <aside className="lg:col-span-3 flex flex-col justify-between bg-[#F5EFE6]/[0.06] backdrop-blur-md border border-[#F5EFE6]/15 rounded-2xl p-5 lg:min-h-[520px] shadow-xl">
            <AnimatePresence mode="wait">
              {!focusedElementData ? (
                /* DEFAULT VIEW: List all 4 Elements with their % */
                <motion.div
                  key="element-list"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col flex-1"
                >
                  <div className="mb-4 pb-3 border-b border-[#F5EFE6]/15">
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E7C182]">
                      Elemental Breakdown
                    </p>
                    <h2 className="font-headline text-xl text-[#F5EFE6] mt-0.5">
                      Select an Element
                    </h2>
                    <p className="text-xs text-[#F5EFE6]/65 mt-1 leading-relaxed">
                      Click any element to highlight it on the wheel and inspect its drawbacks &amp; training practices for your percentage.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 flex-1">
                    {ELEMENT_BREAKDOWNS.map((item) => {
                      const Icon = item.icon;
                      const pct = balance[item.key] ?? 25;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setSelectedElement(item.key)}
                          className="group w-full text-left rounded-xl border border-[#F5EFE6]/15 bg-[#F5EFE6]/[0.04] hover:bg-[#F5EFE6]/[0.12] hover:border-[#F5EFE6]/30 p-3.5 transition-all"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2.5">
                              <div
                                className="p-2 rounded-lg border border-white/10"
                                style={{ backgroundColor: `${item.color}22` }}
                              >
                                <Icon
                                  className="size-4"
                                  style={{ color: item.color }}
                                />
                              </div>
                              <div>
                                <p className="font-headline text-base text-[#F5EFE6] leading-none">
                                  {item.element}
                                </p>
                                <p className="text-xs text-[#F5EFE6]/60 mt-0.5">
                                  {item.name}
                                </p>
                              </div>
                            </div>

                            <span
                              className="text-sm font-mono font-semibold px-2.5 py-0.5 rounded-full border"
                              style={{
                                color: item.color,
                                borderColor: `${item.color}55`,
                                backgroundColor: `${item.color}18`,
                              }}
                            >
                              {pct}%
                            </span>
                          </div>

                          {/* Mini % bar */}
                          <div className="w-full h-1.5 bg-[#F5EFE6]/10 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${Math.min(100, pct)}%`,
                                backgroundColor: item.color,
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                /* FOCUSED VIEW: Other elements disappear; shows Drawbacks, What to Do, and Practices for selected Element */
                (() => {
                  const Icon = focusedElementData.icon;
                  const pct = balance[focusedElementData.key] ?? 25;
                  const shadowPct = shadow[focusedElementData.key] ?? 10;
                  const tier: "high" | "moderate" | "low" =
                    pct >= 30 ? "high" : pct >= 20 ? "moderate" : "low";
                  const tierLabel =
                    tier === "high"
                      ? "High Concentration — Priority to Train"
                      : tier === "moderate"
                      ? "Balanced / Moderate Concentration"
                      : "Low Concentration";

                  return (
                    <motion.div
                      key={focusedElementData.key}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 14 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col flex-1 space-y-4"
                    >
                      {/* Back button to restore all 4 elements */}
                      <button
                        type="button"
                        onClick={() => setSelectedElement(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#E7C182] hover:text-[#F5EFE6] transition-colors w-fit"
                      >
                        <ArrowLeft className="size-3.5" /> All 4 Elements
                      </button>

                      {/* Selected Element Header + Percentage */}
                      <div
                        className="rounded-xl p-3.5 border"
                        style={{
                          borderColor: `${focusedElementData.color}55`,
                          backgroundColor: `${focusedElementData.color}14`,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <Icon
                              className="size-5"
                              style={{ color: focusedElementData.color }}
                            />
                            <div>
                              <h3 className="font-headline text-xl text-[#F5EFE6] leading-none">
                                {focusedElementData.element} ({focusedElementData.name})
                              </h3>
                              <p className="text-[11px] text-[#F5EFE6]/70 mt-1">
                                {tierLabel}
                              </p>
                            </div>
                          </div>
                          <span
                            className="font-headline text-2xl"
                            style={{ color: focusedElementData.color }}
                          >
                            {pct}%
                          </span>
                        </div>

                        <div className="w-full h-1.5 bg-black/30 rounded-full overflow-hidden mt-3">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.min(100, pct)}%`,
                              backgroundColor: focusedElementData.color,
                            }}
                          />
                        </div>
                        <div className="flex justify-between text-[11px] text-[#F5EFE6]/65 mt-1.5 font-mono">
                          <span>Primary: {pct}%</span>
                          <span>Shadow Strain: {shadowPct}%</span>
                        </div>
                      </div>

                      {/* Drawbacks for Your Percentage */}
                      <div className="rounded-xl bg-black/25 border border-[#F5EFE6]/10 p-3.5 space-y-1.5">
                        <p className="text-xs font-mono uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                          <AlertTriangle className="size-3.5" /> Drawbacks to Train ({pct}%)
                        </p>
                        <p className="text-xs text-[#F5EFE6]/85 leading-relaxed">
                          {focusedElementData.drawbacksByTier[tier]}
                        </p>
                      </div>

                      {/* What To Do */}
                      <div className="rounded-xl bg-black/25 border border-[#F5EFE6]/10 p-3.5 space-y-1.5">
                        <p className="text-xs font-mono uppercase tracking-wider text-[#E7C182] flex items-center gap-1.5">
                          <Compass className="size-3.5" /> What To Do
                        </p>
                        <p className="text-xs text-[#F5EFE6]/85 leading-relaxed">
                          {focusedElementData.whatToDoByTier[tier]}
                        </p>
                      </div>

                      {/* Recommended Practices */}
                      <div className="space-y-2">
                        <p className="text-xs font-mono uppercase tracking-wider text-[#87ADA2]">
                          Recommended Practices
                        </p>
                        {focusedElementData.practices.map((prac) => {
                          const tracked = isHabitTracked(prac.name);
                          return (
                            <div
                              key={prac.name}
                              className="rounded-xl bg-[#F5EFE6]/[0.06] border border-[#F5EFE6]/15 p-3 space-y-1.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <p className="text-xs font-medium text-[#F5EFE6] leading-snug">
                                  {prac.name}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => handleAddPractice(prac)}
                                  disabled={tracked}
                                  className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-1 rounded border border-[#87ADA2]/50 bg-[#87ADA2]/20 text-[#F5EFE6] hover:bg-[#87ADA2]/35 disabled:opacity-50 transition-colors"
                                >
                                  {tracked ? (
                                    <>
                                      <Check className="size-3" /> Added
                                    </>
                                  ) : (
                                    <>
                                      <Plus className="size-3" /> Train
                                    </>
                                  )}
                                </button>
                              </div>
                              <p className="text-[11px] text-[#F5EFE6]/65 leading-relaxed">
                                {prac.why}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })()
              )}
            </AnimatePresence>

            <div className="flex items-center justify-between gap-3 pt-4 mt-4 border-t border-[#F5EFE6]/10 text-xs font-mono text-[#F5EFE6]/50">
              <span className="shrink-0">/0.2</span>
              <span className="truncate text-right">
                {profile?.soulStage || "Seeker"}
              </span>
            </div>
          </aside>

          {/* Center Column: Soul Mapping 4-Element Wheel */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <h1 className="font-headline text-3xl sm:text-4xl text-[#F5EFE6] tracking-wide mb-2 text-center">
              Soul Mapping
            </h1>
            <div className="inline-flex rounded-lg border border-[#F5EFE6]/15 bg-black/30 p-0.5 mb-2">
              <button
                type="button"
                onClick={() => setWheelMode("elements")}
                className={`px-3 py-1 rounded-md text-[11px] font-mono transition-colors ${
                  wheelMode === "elements"
                    ? "bg-[#E7C182] text-[#17131D] font-semibold"
                    : "text-[#F5EFE6]/70 hover:text-white"
                }`}
              >
                4 Elements
              </button>
              <button
                type="button"
                onClick={() => setWheelMode("archetypes")}
                className={`px-3 py-1 rounded-md text-[11px] font-mono transition-colors ${
                  wheelMode === "archetypes"
                    ? "bg-[#E7C182] text-[#17131D] font-semibold"
                    : "text-[#F5EFE6]/70 hover:text-white"
                }`}
              >
                12 Archetypes
              </button>
            </div>
            {selectedElement && (
              <p className="text-xs font-mono text-[#E7C182] mb-2">
                Highlighting {focusedElementData?.element} ({focusedElementData?.name}) ·{" "}
                <button
                  type="button"
                  onClick={() => setSelectedElement(null)}
                  className="underline hover:text-white"
                >
                  Reset view
                </button>
              </p>
            )}
            <TemperamentWheel
              data={balance}
              shadowData={shadow}
              selectedElement={selectedElement}
              onSelectElement={setSelectedElement}
              mode={wheelMode}
              activeArchetypeId={horizon.current.id}
              northStarId={horizon.northStar.id}
            />
          </div>

          {/* Right Column: SeekHikma Depth + Primary State + Begin Reflection */}
          <div className="lg:col-span-4 space-y-5">
            <h2 className="font-headline text-2xl sm:text-3xl text-[#F5EFE6] tracking-wide">
              SeekHikma Depth
            </h2>

            <div className="space-y-3">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-[#F5EFE6]/60 font-sans">
                    {showShadow ? "Shadow State (Nafs)" : "Primary State"}
                  </p>
                  <p className="font-headline text-2xl text-[#F5EFE6]">
                    {showShadow ? "Shadow State" : "Primary State"}
                  </p>
                  <p className="text-sm text-[#F5EFE6]/85 mt-0.5">
                    Dominant:{" "}
                    <span className="text-[#E7C182] font-medium">
                      {showShadow
                        ? activeState.shadowName
                        : `${activeState.name} (${activeState.element})`}
                    </span>
                  </p>
                </div>

                <div className="text-right">
                  <span className="font-headline text-3xl sm:text-4xl text-[#F5EFE6]">
                    {profile?.unveilingQuestions ?? 3}/10
                  </span>
                </div>
              </div>

              {/* Warm Gold/Cream Progress Bar */}
              <div className="w-full h-1.5 bg-[#F5EFE6]/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D4A27A] to-[#F5EFE6] rounded-full transition-all duration-500"
                  style={{
                    width: `${((profile?.unveilingQuestions ?? 3) / 10) * 100}%`,
                  }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-[#F5EFE6]/65 pt-1">
                <span>Unveiling Questions</span>
                <button
                  type="button"
                  onClick={() => setShowShadow((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-[#E7C182] hover:underline"
                >
                  <RotateCw className="size-3" />
                  {showShadow ? "Show Primary State" : "Inspect Shadow State"}
                </button>
              </div>
            </div>

            {/* Frosted Warm Bronze Description Box */}
            <div
              onClick={() => setShowShadow((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setShowShadow((prev) => !prev);
                }
              }}
              className="rounded-xl border border-[#F5EFE6]/20 bg-[#F5EFE6]/[0.08] backdrop-blur-md p-5 text-sm sm:text-base text-[#F5EFE6]/90 leading-relaxed shadow-lg cursor-pointer hover:border-[#F5EFE6]/35 transition-all"
            >
              {showShadow ? activeState.shadowDesc : activeState.primaryDesc}
            </div>

            {/* Sage-Celadon "Begin Reflection →" Button */}
            <Link
              href="/reflect"
              className="flex items-center justify-center gap-2 w-full h-13 py-3.5 rounded-lg bg-gradient-to-r from-[#87ADA2] to-[#638D82] hover:from-[#96BBAF] hover:to-[#719B90] text-[#17131D] font-headline text-xl tracking-wide shadow-[0_8px_25px_rgba(99,141,130,0.35)] transition-all"
            >
              <Sparkles className="size-5" />
              <span>Begin Reflection</span>
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>

        {/* Archetypal Horizon: Where You Are vs. Where You're Going */}
        <ArchetypalHorizonCard
          horizon={horizon}
          completedPractices={completedPracticeCount}
        />

        {/* Bottom Warm Tan / Parchment "A Symbolic Prompt" Drawer */}
        <div className="tan-surface rounded-2xl p-6 sm:p-8 mt-10 border border-[#D8CBB8] shadow-2xl">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#D8CBB8]">
            <div>
              <h3 className="font-headline text-2xl sm:text-3xl text-[#2A211B]">
                A Symbolic Prompt
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5D4F] mt-0.5">
                Traditional cultures recognized the &ldquo;Perfected Mirror&rdquo;—choose the energy most active in your storm today.
              </p>
            </div>
            <Link
              href="/reflect"
              className="text-xs font-sans font-medium px-4 py-1.5 rounded-md border border-[#CBBBA2] bg-[#FAF6F0] text-[#2A211B] hover:bg-[#EFE6D8] transition-colors shrink-0"
            >
              Open Mirror →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SYMBOL_PROMPTS.map((item) => (
              <Link
                key={item.id}
                href="/reflect"
                className="tan-card rounded-xl p-5 flex flex-col items-center justify-between text-center min-h-[175px] hover:-translate-y-1 hover:shadow-md transition-all group"
              >
                <div>
                  <h4 className="font-headline text-lg text-[#2A211B]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#6E5D4F]">{item.sub}</p>
                </div>
                <div className="my-3 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <span className="text-[11px] text-[#6E5D4F]">
                  Select Symbol
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
