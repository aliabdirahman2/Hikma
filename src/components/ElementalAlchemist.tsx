"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Wind,
  Droplets,
  Mountain,
  Loader2,
  ArrowRight,
  RotateCcw,
  Check,
  Crown,
} from "lucide-react";
import { elementalAlchemyAction } from "@/app/actions";
import type { AlchemyStage, ElementalAlchemyOutput } from "@/ai/flows/elemental-alchemy";
import { usePremium } from "@/hooks/usePremium";
import { PremiumUpsell, PremiumBadge } from "@/components/PremiumUpsell";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const STAGES: {
  key: AlchemyStage;
  code: string;
  label: string;
  element: string;
  icon: typeof Flame;
  mode: string;
  question: string;
  placeholder: string;
  optional?: boolean;
  cta: string;
}[] = [
  {
    key: "fire",
    code: "C",
    label: "Capture",
    element: "Fire",
    icon: Flame,
    mode: "Ignite. Let the spark burn bright before the mind can douse it.",
    question: "What spark is burning in you? Write it raw, hot, and unfiltered.",
    placeholder: "The dream, decision, or idea that won't leave you alone...",
    cta: "Ignite the Spark",
  },
  {
    key: "air",
    code: "O",
    label: "Organize",
    element: "Air",
    icon: Wind,
    mode: "Air is everywhere at once. See every side, then let thought give it structure.",
    question: "What angles do you already see? (Optional — Air will reveal the rest.)",
    placeholder: "Options, people involved, doubts, constraints...",
    optional: true,
    cta: "Rise Into Every Perspective",
  },
  {
    key: "water",
    code: "D",
    label: "Distill",
    element: "Water",
    icon: Droplets,
    mode: "Feel it. Let empathy dissolve what doesn't matter until only essence remains.",
    question: "Reading those perspectives, what do you feel? What moved your heart, and what felt hollow?",
    placeholder: "I felt a pull when... I felt heavy when... What I truly care about is...",
    cta: "Distill the Essence",
  },
  {
    key: "earth",
    code: "E",
    label: "Express",
    element: "Earth",
    icon: Mountain,
    mode: "Ground it. Make it physical, specific, and doable with your own two hands.",
    question: "What is one real action you're willing to take this week?",
    placeholder: "The smallest concrete thing I can do is...",
    cta: "Ground It in Reality",
  },
];

/* ---------- Elemental atmospheres ---------- */

function FireAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#4A0D05] via-[#2A0A08] to-[#140707]" />
      <div className="absolute -bottom-24 left-1/2 h-80 w-[140%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,120,30,0.55),rgba(220,38,38,0.25)_45%,transparent_70%)] animate-[flicker_2.4s_ease-in-out_infinite]" />
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="absolute bottom-0 size-1 rounded-full bg-[#FFB347] shadow-[0_0_8px_#FF7A1A]"
          style={{
            left: `${(i * 53) % 100}%`,
            animation: `ember ${3 + (i % 5)}s linear ${i * 0.35}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function AirAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#2B2A3A] via-[#3B4256] to-[#5B5A6E]" />
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="absolute h-px w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          style={{
            top: `${12 + i * 15}%`,
            animation: `drift ${9 + i * 2}s linear ${i * 1.2}s infinite`,
          }}
        />
      ))}
      <div className="absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 animate-[spin_60s_linear_infinite]" />
      <div className="absolute left-1/2 top-1/2 size-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10 animate-[spin_40s_linear_infinite_reverse]" />
    </div>
  );
}

function WaterAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#06182E] via-[#0A2747] to-[#0B3A5C]" />
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/3 size-40 -translate-x-1/2 rounded-full border border-sky-300/30"
          style={{ animation: `ripple 6s ease-out ${i * 2}s infinite` }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(ellipse_at_bottom,rgba(56,189,248,0.25),transparent_70%)]" />
    </div>
  );
}

function EarthAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A2216] via-[#23301D] to-[#2E2418]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 28px), repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 28px)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#3B2A1A] to-transparent" />
    </div>
  );
}

const ATMOSPHERE: Record<AlchemyStage, () => React.JSX.Element> = {
  fire: FireAtmosphere,
  air: AirAtmosphere,
  water: WaterAtmosphere,
  earth: EarthAtmosphere,
};

const ACCENT: Record<AlchemyStage, { text: string; border: string; btn: string; card: string }> = {
  fire: {
    text: "text-[#FFB070]",
    border: "border-[#FF7A1A]/40",
    btn: "bg-gradient-to-r from-[#DC2626] to-[#F97316] text-white shadow-[0_0_30px_rgba(249,115,22,0.5)]",
    card: "bg-[#2A0C08]/70 border-[#FF7A1A]/40 shadow-[0_0_24px_rgba(255,90,20,0.25)]",
  },
  air: {
    text: "text-[#F3E7C9]",
    border: "border-white/25",
    btn: "bg-gradient-to-r from-[#E9E3D3] to-[#C9D6E8] text-[#1F2433]",
    card: "bg-white/10 border-white/25 backdrop-blur-md",
  },
  water: {
    text: "text-sky-200",
    border: "border-sky-300/30",
    btn: "bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] text-white shadow-[0_0_30px_rgba(56,189,248,0.4)]",
    card: "bg-[#0A2A4A]/60 border-sky-300/30 backdrop-blur-md rounded-[2rem]",
  },
  earth: {
    text: "text-[#C9DDB0]",
    border: "border-[#8FA876]/40",
    btn: "bg-gradient-to-r from-[#4D7C3A] to-[#7A5A34] text-[#F5EFE6]",
    card: "bg-[#2A2A1C]/80 border-[#8FA876]/40",
  },
};

/* ---------- Stage result renderers ---------- */

function FireResult({ r }: { r: ElementalAlchemyOutput }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {r.items.map((it, i) => (
        <motion.div
          key={it.label}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: i * 0.15, type: "spring", stiffness: 200 }}
          className={cn("rounded-xl border p-4", ACCENT.fire.card)}
        >
          <Flame className="mb-2 size-5 text-[#FF8A3D] animate-[flameicon_1.6s_ease-in-out_infinite]" />
          <p className="font-headline text-lg text-[#FFD7B0]">{it.label}</p>
          <p className="mt-1 text-sm text-[#FBE3D0]/85">{it.detail}</p>
        </motion.div>
      ))}
    </div>
  );
}

function AirResult({ r }: { r: ElementalAlchemyOutput }) {
  const structure = r.items.find((i) => i.label.toLowerCase().includes("structure"));
  const perspectives = r.items.filter((i) => i !== structure);
  return (
    <div className="space-y-6">
      {/* Radial "all perspectives" view on desktop */}
      <div className="relative mx-auto hidden aspect-square max-w-[640px] md:block">
        <div className="absolute left-1/2 top-1/2 flex size-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-center backdrop-blur-md">
          <Wind className="size-8 text-white/80" />
        </div>
        {perspectives.map((p, i) => {
          const angle = (i / perspectives.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * 36;
          const y = 50 + Math.sin(angle) * 36;
          return (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, left: "50%", top: "50%" }}
              animate={{ opacity: 1, left: `${x}%`, top: `${y}%` }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
              className="absolute w-44 -translate-x-1/2 -translate-y-1/2"
            >
              <div className={cn("rounded-xl border p-3", ACCENT.air.card)} style={{ animation: `float 6s ease-in-out ${i * 0.4}s infinite` }}>
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#F3E7C9]">{p.label}</p>
                <p className="mt-1 text-xs leading-snug text-white/85">{p.detail}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
      {/* Mobile list */}
      <div className="grid gap-3 md:hidden">
        {perspectives.map((p) => (
          <div key={p.label} className={cn("rounded-xl border p-3", ACCENT.air.card)}>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#F3E7C9]">{p.label}</p>
            <p className="mt-1 text-sm text-white/85">{p.detail}</p>
          </div>
        ))}
      </div>
      {structure && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="rounded-xl border border-white/30 bg-white/15 p-5 backdrop-blur-md"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-[#F3E7C9]">Thinking Organizes · The Structure</p>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-white/90">{structure.detail}</p>
        </motion.div>
      )}
    </div>
  );
}

function WaterResult({ r }: { r: ElementalAlchemyOutput }) {
  const dissolve = r.items.find((i) => i.label.toLowerCase().includes("dissolve"));
  const essences = r.items.filter((i) => i !== dissolve);
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        {essences.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.25, duration: 0.9, ease: "easeOut" }}
            className={cn("border p-5 text-center", ACCENT.water.card)}
          >
            <Droplets className="mx-auto mb-2 size-5 text-sky-300" />
            <p className="font-headline text-lg text-sky-100">{it.label}</p>
            <p className="mt-1 text-sm text-sky-100/80">{it.detail}</p>
          </motion.div>
        ))}
      </div>
      {dissolve && (
        <motion.div
          initial={{ opacity: 0.9, filter: "blur(0px)" }}
          animate={{ opacity: 0.45, filter: "blur(0.5px)" }}
          transition={{ delay: 1.2, duration: 2.5 }}
          className="rounded-2xl border border-dashed border-sky-300/20 p-4 text-center"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-sky-200/70">Let It Dissolve</p>
          <p className="mt-1 text-sm italic text-sky-100/70">{dissolve.detail}</p>
        </motion.div>
      )}
    </div>
  );
}

function EarthResult({ r }: { r: ElementalAlchemyOutput }) {
  const [done, setDone] = useState<Record<number, boolean>>({});
  return (
    <ol className="space-y-3">
      {r.items.map((it, i) => {
        const isAnchor = it.label.toLowerCase().startsWith("anchor");
        return (
          <motion.li
            key={it.label + i}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12, type: "spring", stiffness: 260, damping: 22 }}
            className={cn(
              "flex items-start gap-4 rounded-md border p-4",
              ACCENT.earth.card,
              isAnchor && "border-[#C9A56B]/60 bg-[#3A2E1C]/80"
            )}
          >
            <button
              type="button"
              onClick={() => setDone((d) => ({ ...d, [i]: !d[i] }))}
              aria-label={done[i] ? "Mark step incomplete" : "Mark step complete"}
              className={cn(
                "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-sm border text-xs font-mono transition-colors",
                done[i] ? "border-[#8FA876] bg-[#4D7C3A] text-white" : "border-[#8FA876]/60 text-[#C9DDB0]"
              )}
            >
              {done[i] ? <Check className="size-4" /> : isAnchor ? "∞" : i + 1}
            </button>
            <div className={cn(done[i] && "opacity-60")}>
              <p className={cn("font-headline text-lg text-[#E8EFDC]", done[i] && "line-through")}>{it.label}</p>
              <p className="mt-0.5 text-sm text-[#E8EFDC]/80">{it.detail}</p>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}

const RESULT: Record<AlchemyStage, (p: { r: ElementalAlchemyOutput }) => React.JSX.Element> = {
  fire: FireResult,
  air: AirResult,
  water: WaterResult,
  earth: EarthResult,
};

/* ---------- Main ---------- */

export function ElementalAlchemist() {
  const { user, isPremium, loading, getIdToken } = usePremium();
  const { toast } = useToast();
  const [stageIdx, setStageIdx] = useState(0);
  const [input, setInput] = useState("");
  const [dream, setDream] = useState("");
  const [results, setResults] = useState<
    { stage: AlchemyStage; userInput: string; output: ElementalAlchemyOutput }[]
  >([]);
  const [busy, setBusy] = useState(false);

  const viewingStage = STAGES[Math.min(stageIdx, 3)];
  const currentResult = results.find((r) => r.stage === viewingStage.key);
  const isComplete = results.length === 4;
  const Atmosphere = ATMOSPHERE[viewingStage.key];
  const accent = ACCENT[viewingStage.key];
  const Result = RESULT[viewingStage.key];

  const previousNextPrompt = useMemo(() => {
    if (stageIdx === 0) return null;
    return results[stageIdx - 1]?.output.nextPrompt || null;
  }, [results, stageIdx]);

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="size-6 animate-spin text-[#E7C182]" />
      </div>
    );
  }

  if (!isPremium) {
    return (
      <PremiumUpsell
        title="The Elemental Alchemist"
        description={
          user
            ? "Let Hikma walk your dream through each element in its true nature: a fiery Capture that ignites you, an Air that shows you every perspective before thinking organizes it, a Water that uses feeling and empathy to distill what matters, and an Earth that grounds it into concrete action."
            : "Sign in and unlock Premium to let Hikma walk your dream through each element in its true nature — Fire, Air, Water, and Earth."
        }
        perks={[
          "Fire — Hikma fans your spark into its burning core desires",
          "Air — 6+ perspectives on your decision, organized into a clear structure",
          "Water — an empathic distillation of what your heart actually holds",
          "Earth — a grounded, step-by-step plan starting within 24 hours",
        ]}
      />
    );
  }

  const run = async () => {
    const stage = STAGES[stageIdx];
    const text = input.trim() || (stage.optional ? "Show me every side I'm not seeing." : "");
    if (!text) return;
    const thisDream = stageIdx === 0 ? text : dream;
    setBusy(true);
    try {
      const output = await elementalAlchemyAction(
        {
          stage: stage.key,
          dream: thisDream,
          userInput: text,
          priorStages: results.map((r) => ({
            stage: r.stage,
            userInput: r.userInput,
            synthesis: `${r.output.synthesis}\n${r.output.items.map((i) => `- ${i.label}: ${i.detail}`).join("\n")}`,
          })),
        },
        await getIdToken()
      );
      if (stageIdx === 0) setDream(text);
      setResults((prev) => [...prev.filter((p) => p.stage !== stage.key), { stage: stage.key, userInput: text, output }]);
      setInput("");
    } catch (e: any) {
      const premium = String(e?.message || "").includes("PREMIUM_REQUIRED");
      toast({
        variant: "destructive",
        title: premium ? "Premium required" : "The crucible cooled",
        description: premium ? "Your premium access could not be verified." : "Something went wrong. Please try again.",
      });
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setStageIdx(0);
    setResults([]);
    setDream("");
    setInput("");
  };

  return (
    <div className="space-y-5">
      {/* Stage rail */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <PremiumBadge />
          <span className="text-xs font-mono uppercase tracking-widest text-[#F5EFE6]/60">The Elemental Alchemist</span>
        </div>
        {results.length > 0 && (
          <button onClick={reset} className="inline-flex items-center gap-1 text-xs text-[#F5EFE6]/60 hover:text-[#F5EFE6]">
            <RotateCcw className="size-3.5" /> Begin anew
          </button>
        )}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {STAGES.map((s, i) => {
          const Icon = s.icon;
          const reached = i <= results.length;
          const active = i === stageIdx;
          return (
            <button
              key={s.key}
              type="button"
              disabled={!reached}
              onClick={() => setStageIdx(i)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-lg border px-2 py-2.5 text-xs sm:text-sm transition-all",
                active ? `${ACCENT[s.key].border} bg-white/10 text-[#F5EFE6]` : "border-white/10 text-[#F5EFE6]/50",
                !reached && "cursor-not-allowed opacity-40"
              )}
            >
              <Icon className="size-4" />
              <span className="hidden sm:inline">{s.code} · {s.label}</span>
              <span className="sm:hidden">{s.code}</span>
              {results.some((r) => r.stage === s.key) && <Check className="size-3.5 text-emerald-300" />}
            </button>
          );
        })}
      </div>

      {/* Elemental chamber */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewingStage.key}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5 }}
          className={cn("relative isolate overflow-hidden rounded-2xl border p-6 sm:p-10", accent.border)}
        >
          <Atmosphere />
          <div className="relative z-10 space-y-6">
            <div>
              <p className={cn("text-xs font-mono uppercase tracking-[0.3em]", accent.text)}>
                {viewingStage.element} · {viewingStage.code} — {viewingStage.label}
              </p>
              <p className="mt-2 font-headline text-2xl sm:text-3xl text-[#F5EFE6]">{viewingStage.mode}</p>
            </div>

            {currentResult ? (
              <div className="space-y-6">
                <div>
                  <h3 className={cn("font-headline text-3xl", accent.text)}>{currentResult.output.headline}</h3>
                  <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#F5EFE6]/90">{currentResult.output.synthesis}</p>
                </div>
                <Result r={currentResult.output} />
                {stageIdx < 3 && (
                  <div className="flex flex-col items-start gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm italic text-[#F5EFE6]/75">{currentResult.output.nextPrompt}</p>
                    <button
                      type="button"
                      onClick={() => setStageIdx(stageIdx + 1)}
                      className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2 text-sm text-[#F5EFE6] hover:bg-white/20"
                    >
                      Continue to {STAGES[stageIdx + 1].element} <ArrowRight className="size-4" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {previousNextPrompt && (
                  <p className="text-sm italic text-[#F5EFE6]/70">&ldquo;{previousNextPrompt}&rdquo;</p>
                )}
                <label className="block text-base text-[#F5EFE6]/90">{viewingStage.question}</label>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  rows={4}
                  placeholder={viewingStage.placeholder}
                  className="w-full rounded-xl border border-white/20 bg-black/30 p-4 text-[#F5EFE6] placeholder:text-[#F5EFE6]/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
                <button
                  type="button"
                  onClick={run}
                  disabled={busy || (!viewingStage.optional && !input.trim())}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-medium transition-transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100",
                    accent.btn
                  )}
                >
                  {busy ? <Loader2 className="size-4 animate-spin" /> : <viewingStage.icon className="size-4" />}
                  {viewingStage.cta}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {isComplete && stageIdx === 3 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 rounded-xl border border-[#E7C182]/40 bg-[#E7C182]/10 p-4 text-sm text-[#F5EFE6]"
        >
          <Crown className="size-5 text-[#E7C182]" />
          Your spark has passed through all four elements. What began as Fire now stands on Earth.
        </motion.div>
      )}
    </div>
  );
}
