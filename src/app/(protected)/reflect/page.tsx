"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Wind,
  Droplets,
  Mountain,
  Flame,
  Loader2,
  AlertTriangle,
  Check,
  Plus,
  Users,
  Send,
} from "lucide-react";
import { reflectionAction } from "@/app/actions";
import useLocalStorage from "@/hooks/useLocalStorage";
import type {
  FullReflection,
  PsychospiritualProfile,
  ArchivedReflection,
  Message,
  TrackedHabit,
  PrescribedHabit,
} from "@/lib/types";
import { INITIAL_PROFILE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { UnveilingChat } from "@/components/UnveilingChat";
import { TemperamentWheel } from "@/components/TemperamentWheel";
import { ChatWithHikma } from "@/components/ChatWithHikma";
import { CosmicNebulaBackground } from "@/components/CosmicNebulaBackground";

const symbols = [
  {
    id: "wind",
    icon: <Wind className="w-12 h-12 stroke-[1.4] text-[#2A211B]" />,
    title: "Wind",
    sub: "(Air)",
    label: "Wind (Air)",
    desc: "Intellect, vision, and social movement. When balanced, it brings clarity; when excessive, it scatters focus.",
  },
  {
    id: "flame",
    icon: <Flame className="w-12 h-12 stroke-[1.4] text-[#2A211B]" />,
    title: "Flame",
    sub: "(Fire)",
    label: "Flame (Fire)",
    desc: "Passionate action and transformation. When balanced, it leads with warmth; when excessive, it burns in anger.",
  },
  {
    id: "water",
    icon: <Droplets className="w-12 h-12 stroke-[1.4] text-[#2A211B]" />,
    title: "Water",
    sub: "(Water)",
    label: "Water (Water)",
    desc: "Emotion, empathy, and flow. When balanced, it adapts and heals; when excessive, it stagnates into passivity.",
  },
  {
    id: "earth",
    icon: <Mountain className="w-12 h-12 stroke-[1.4] text-[#2A211B]" />,
    title: "Earth",
    sub: "(Earth)",
    label: "Earth (Earth)",
    desc: "Stability, structure, and endurance. When balanced, it provides grounding; when excessive, it hardens into stubbornness.",
  },
] as const;

type Symbol = (typeof symbols)[number]["id"];

export default function ReflectionPage() {
  const [step, setStep] = useState<
    "symbol" | "journal" | "diagnostic" | "reflection" | "veiled"
  >("symbol");
  const [selectedSymbol, setSelectedSymbol] = useState<Symbol | null>(null);
  const [journalText, setJournalText] = useState("");
  const [diagnosticAnswers, setDiagnosticAnswers] = useState("");
  const [unveilingHistory, setUnveilingHistory] = useState<
    Message[] | undefined
  >(undefined);
  const [reflection, setReflection] = useState<FullReflection | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUnveilingTransition, setIsUnveilingTransition] = useState(false);
  const [veiledChat, setVeiledChat] = useState(false);
  const [profile, setProfile] = useLocalStorage<PsychospiritualProfile>(
    "hikma-profile",
    INITIAL_PROFILE
  );
  const [archive, setArchive] = useLocalStorage<ArchivedReflection[]>(
    "hikma-archive",
    []
  );
  const [habits, setHabits] = useLocalStorage<TrackedHabit[]>(
    "hikma-habits",
    []
  );
  const { toast } = useToast();

  const handleSymbolSelect = (symbol: Symbol) => {
    setSelectedSymbol(symbol);
    setStep("journal");
  };

  const handleAddHabit = (habit: PrescribedHabit) => {
    const newHabit: TrackedHabit = {
      ...habit,
      id: `${Date.now()}-${habit.name.replace(/\s/g, "")}`,
      createdAt: new Date().toISOString(),
      completedDates: [],
    };
    setHabits((currentHabits) => [...currentHabits, newHabit]);
    toast({
      title: "Practice Added",
      description: `"${habit.name}" has been added to your daily practices.`,
    });
  };

  const isHabitTracked = (habitName: string) =>
    habits.some((h) => h.name === habitName);

  const handleSubmit = async (
    diagAnswers?: string,
    unveilingHistoryArg?: Message[]
  ) => {
    const effectiveUnveilingHistory = unveilingHistoryArg || unveilingHistory;
    if (!selectedSymbol || !journalText) return;
    setIsLoading(true);

    try {
      const result = await reflectionAction({
        symbol: selectedSymbol,
        journal: journalText,
        previousProfile: profile,
        conflictDiagnosticAnswers: diagAnswers,
        unveilingHistory: effectiveUnveilingHistory,
      });

      setIsUnveilingTransition(false);

      if (result.isVeiled && !effectiveUnveilingHistory) {
        setReflection(result);
        setProfile((p) => ({ ...p, veiledCount: (p.veiledCount || 0) + 1 }));
        setStep("veiled");
      } else if (
        result.isConflictDetected &&
        result.diagnosticQuestions &&
        !diagAnswers
      ) {
        setReflection(result);
        setStep("diagnostic");
      } else {
        setReflection(result);
        if (result.soulStage && result.temperamentBalance) {
          const nowIso = new Date().toISOString();
          const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
          setProfile((prev) => {
            const existingHistory = (prev.archetypeHistory ?? []).filter(
              (h) => new Date(h.date).getTime() >= sevenDaysAgo
            );
            const nextHistory = result.archetypeDiagnostic
              ? [
                  ...existingHistory,
                  {
                    date: nowIso,
                    element: result.archetypeDiagnostic.element,
                    developmentalLayer:
                      result.archetypeDiagnostic.developmental_layer,
                    activeArchetype:
                      result.archetypeDiagnostic.active_archetype,
                    shadowLeak:
                      result.archetypeDiagnostic.shadow_leak_detected,
                    severityRating:
                      result.archetypeDiagnostic.severity_rating,
                  },
                ]
              : existingHistory;

            return {
              ...prev,
              soulStage: result.soulStage!,
              temperamentBalance: result.temperamentBalance!,
              shadowBalance:
                result.shadowBalance ||
                prev.shadowBalance ||
                INITIAL_PROFILE.shadowBalance,
              veiledCount: 0,
              archetypeHistory: nextHistory,
            };
          });
          const newArchiveEntry: ArchivedReflection = {
            date: new Date().toISOString(),
            reflection: result,
            journal: journalText,
            symbol: selectedSymbol,
          };
          setArchive((prevArchive) => [...prevArchive, newArchiveEntry]);
          setStep("reflection");
        } else {
          setStep("reflection");
        }
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description:
          error instanceof Error
            ? error.message
            : "Could not get a reflection.",
      });
      setIsUnveilingTransition(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDiagnosticSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit(diagnosticAnswers, unveilingHistory);
  };

  const resetFlow = () => {
    setStep("symbol");
    setReflection(null);
    setJournalText("");
    setSelectedSymbol(null);
    setVeiledChat(false);
    setIsUnveilingTransition(false);
    setDiagnosticAnswers("");
    setUnveilingHistory(undefined);
  };

  const handleUnveilingReady = (history: Message[]) => {
    setUnveilingHistory(history);
    setIsUnveilingTransition(true);
    handleSubmit(undefined, history);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] inner-bronze-cosmos flex flex-col justify-center py-12 px-4 overflow-hidden">
      <CosmicNebulaBackground variant="bronze" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <AnimatePresence mode="wait">
          {/* Warm Tan / Parchment Symbolic Prompt matching Frame 00:04 - 00:05 */}
          {step === "symbol" && (
            <motion.div
              key="symbol"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="tan-surface rounded-2xl p-6 sm:p-10 border border-[#D8CBB8] shadow-2xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-[#D8CBB8]">
                <div>
                  <h1 className="font-headline text-3xl md:text-4xl text-[#2A211B]">
                    A Symbolic Prompt
                  </h1>
                  <p className="text-[#6E5D4F] text-sm sm:text-base mt-1 max-w-2xl">
                    Traditional cultures recognized the &ldquo;Perfected Mirror&rdquo;—the spiritual master who balanced all elements. Choose the energy most active in your storm today.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {symbols.map((symbol) => (
                  <button
                    key={symbol.id}
                    onClick={() => handleSymbolSelect(symbol.id)}
                    className="tan-card group flex flex-col items-center justify-between p-7 rounded-xl transition-all duration-300 text-center hover:-translate-y-1 hover:shadow-lg min-h-[260px]"
                  >
                    <div>
                      <h3 className="font-headline text-2xl text-[#2A211B]">
                        {symbol.title}
                      </h3>
                      <p className="text-xs text-[#6E5D4F]">{symbol.sub}</p>
                    </div>

                    <div className="my-5 group-hover:scale-110 transition-transform">
                      {symbol.icon}
                    </div>

                    <div>
                      <p className="font-headline text-sm text-[#2A211B] mb-1">
                        {symbol.label}
                      </p>
                      <p className="text-xs text-[#6E5D4F] leading-relaxed">
                        {symbol.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === "journal" &&
            (() => {
              const wordCount = journalText.trim()
                ? journalText.trim().split(/\s+/).length
                : 0;
              const meetsMinimum = wordCount >= 50;
              return (
                <motion.div
                  key="journal"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="tan-surface rounded-2xl p-8 sm:p-10 border border-[#D8CBB8] shadow-2xl max-w-3xl mx-auto"
                >
                  <h1 className="font-headline text-3xl md:text-4xl text-center mb-3 text-[#2A211B]">
                    Speak Your Heart
                  </h1>
                  <p className="text-[#5C4B3E] text-center text-base md:text-lg mb-2">
                    What tension, conflict, or environment is present for you?
                  </p>
                  <p className="text-sm text-[#6E5D4F] text-center mb-6 italic max-w-xl mx-auto">
                    Pour your heart out. The more detail you share—physical sensations, specific moments, what you saw and felt—the deeper Hikma can see.
                  </p>
                  <div className="relative">
                    <Textarea
                      value={journalText}
                      onChange={(e) => setJournalText(e.target.value)}
                      placeholder="Describe your current landscape, or a conflict you are facing..."
                      rows={8}
                      className="text-base md:text-lg pb-8 bg-[#FAF6F0] border-[#D8CBB8] text-[#2A211B] placeholder:text-[#8C7A6B]"
                      disabled={isLoading}
                    />
                    <span
                      className={`absolute bottom-3 right-4 text-xs font-medium transition-colors ${
                        meetsMinimum ? "text-emerald-700" : "text-[#8C7A6B]"
                      }`}
                    >
                      {wordCount} / 50 words
                    </span>
                  </div>
                  <div className="mt-8 flex justify-center gap-4">
                    <Button
                      variant="outline"
                      onClick={() => setStep("symbol")}
                      disabled={isLoading}
                      className="border-[#CBBBA2] bg-[#FAF6F0] text-[#2A211B] hover:bg-[#EFE6D8]"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => handleSubmit()}
                      size="lg"
                      disabled={isLoading || !meetsMinimum}
                      className="bg-gradient-to-r from-[#87ADA2] to-[#638D82] hover:from-[#96BBAF] hover:to-[#719B90] text-[#17131D] font-headline text-lg px-8"
                    >
                      {isLoading ? (
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      ) : (
                        <Sparkles className="mr-2 h-5 w-5" />
                      )}
                      Receive Reflection
                    </Button>
                  </div>
                </motion.div>
              );
            })()}

          {step === "diagnostic" && reflection?.diagnosticQuestions && (
            <motion.div
              key="diagnostic"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="max-w-xl mx-auto tan-surface border-[#D8CBB8] text-[#2A211B]">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-[#2A211B] flex items-center gap-2">
                    <Users /> Diagnostic Unveiling
                  </CardTitle>
                  <CardDescription className="text-[#6E5D4F]">
                    SeekHikma senses a shadow between you and another. To find the bridge, please reflect on these:
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    {reflection.diagnosticQuestions.map((q, i) => (
                      <div
                        key={i}
                        className="p-3.5 bg-[#FAF6F0] rounded-md italic text-sm text-[#2A211B] border-l-2 border-[#638D82]"
                      >
                        {q}
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleDiagnosticSubmit}>
                    <Textarea
                      value={diagnosticAnswers}
                      onChange={(e) => setDiagnosticAnswers(e.target.value)}
                      placeholder="Share your observations of their behavior and the interaction..."
                      rows={6}
                      className="bg-[#FAF6F0] border-[#D8CBB8] text-[#2A211B]"
                      required
                    />
                    <Button
                      type="submit"
                      className="w-full mt-6 bg-gradient-to-r from-[#87ADA2] to-[#638D82] text-[#17131D] font-headline text-lg"
                      disabled={isLoading || !diagnosticAnswers.trim()}
                    >
                      {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="mr-2 h-4 w-4" />
                      )}
                      Unveil the Bridge
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === "reflection" && reflection && (
            <motion.div
              key="reflection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="sufi-mihrab">
                <div className="p-8 text-center">
                  <h2 className="font-headline text-3xl text-[#2A211B] mb-4">
                    Poetic Reflection
                  </h2>
                  <p className="text-xl text-[#2A211B] italic whitespace-pre-wrap leading-relaxed">
                    &ldquo;{reflection.poeticReflection}&rdquo;
                  </p>
                </div>
              </div>

              {reflection.interpersonalInsight && (
                <Card className="border-[#F5EFE6]/20 bg-[#1E1824]/85 text-[#F5EFE6]">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2 text-[#F5EFE6]">
                      <Users className="text-[#E7C182]" /> Interpersonal Bridge
                    </CardTitle>
                    <CardDescription className="text-[#F5EFE6]/65">
                      Analysis of the elements clashing in your relationships.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-base leading-relaxed italic text-[#F5EFE6]/90">
                      {reflection.interpersonalInsight}
                    </p>

                    {reflection.otherPersonTemperament &&
                      reflection.temperamentBalance && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#F5EFE6]/15">
                          <div>
                            <p className="text-xs font-bold text-center uppercase mb-2 text-[#F5EFE6]/80">
                              Your State
                            </p>
                            <TemperamentWheel
                              data={reflection.temperamentBalance}
                            />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-center uppercase mb-2 text-[#F5EFE6]/80">
                              Their State
                            </p>
                            <TemperamentWheel
                              data={reflection.otherPersonTemperament}
                            />
                          </div>
                        </div>
                      )}
                  </CardContent>
                </Card>
              )}

              <Card className="tan-surface border-[#D8CBB8] text-[#2A211B]">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-[#2A211B]">
                    Inner Practices
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {reflection.prescribedHabits?.map((habit, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-4 p-4 rounded-lg tan-card"
                    >
                      <div className="flex-1">
                        <p className="font-bold text-[#2A211B]">{habit.name}</p>
                        <p className="text-sm text-[#6E5D4F] mt-1 italic">
                          {habit.why}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handleAddHabit(habit)}
                        disabled={isHabitTracked(habit.name)}
                        className="bg-[#638D82] text-white hover:bg-[#52786E]"
                      >
                        {isHabitTracked(habit.name) ? (
                          <Check className="mr-2 size-4" />
                        ) : (
                          <Plus className="mr-2 size-4" />
                        )}
                        {isHabitTracked(habit.name) ? "Accepted" : "Accept"}
                      </Button>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="border-t border-[#D8CBB8] text-center py-4 flex flex-col gap-2">
                  <p className="text-xs font-mono text-[#6E5D4F] uppercase tracking-widest">
                    Wisdom Seed
                  </p>
                  <p className="text-xl font-headline text-[#2A211B] italic">
                    “{reflection.wisdomSeed}”
                  </p>
                </CardFooter>
              </Card>

              {reflection.archetypeDiagnostic && (
                <Card className="tan-surface border-[#D8CBB8] shadow-xl">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl text-[#2A211B]">
                      Archetypal Horizon · {reflection.archetypeDiagnostic.active_archetype} ({reflection.archetypeDiagnostic.developmental_layer})
                    </CardTitle>
                    <CardDescription className="text-[#6E5D4F]">
                      Drive: {reflection.archetypeDiagnostic.dominant_drive} · Element: {reflection.archetypeDiagnostic.element} · Counter-Move: {reflection.archetypeDiagnostic.counter_weapon}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-[#3D3027]">
                    <div className="rounded-lg bg-[#FAF6F0] border border-[#E2D7C5] p-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C7A6B] block mb-1">
                        Shadow Leak Detected (Severity {reflection.archetypeDiagnostic.severity_rating}/5)
                      </span>
                      <p>{reflection.archetypeDiagnostic.shadow_leak_detected}</p>
                    </div>
                    {reflection.archetypeDiagnostic.reverse_wave_detox && (
                      <div className="rounded-lg bg-[#FAF6F0] border border-[#E2D7C5] p-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C7A6B] block mb-1">
                          Reverse Wave Detox (Earth → Water → Air → Fire)
                        </span>
                        <p>{reflection.archetypeDiagnostic.reverse_wave_detox}</p>
                      </div>
                    )}
                    <div className="rounded-lg bg-[#FAF6F0] border border-[#E2D7C5] p-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#638D82] block mb-1">
                        Forward Wave → North Star: {reflection.archetypeDiagnostic.north_star_archetype}
                      </span>
                      <p>{reflection.archetypeDiagnostic.prescribed_action}</p>
                    </div>
                  </CardContent>
                </Card>
              )}

              <ChatWithHikma reflection={reflection} journal={journalText} />

              <div className="flex justify-center pt-8">
                <Button onClick={resetFlow} variant="outline" size="lg">
                  Begin a New Reflection
                </Button>
              </div>
            </motion.div>
          )}

          {step === "veiled" && reflection && (
            <motion.div
              key="veiled"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {isUnveilingTransition ? (
                <div className="flex flex-col items-center justify-center p-12 text-center space-y-6">
                  <Loader2 className="h-12 w-12 animate-spin text-[#E7C182]" />
                  <div className="space-y-2">
                    <h2 className="font-headline text-3xl text-[#F5EFE6]">
                      Unveiling the Mirror
                    </h2>
                    <p className="text-[#F5EFE6]/70 max-w-sm">
                      SeekHikma is integrating your honesty into your final reflection...
                    </p>
                  </div>
                </div>
              ) : !veiledChat ? (
                <Card className="max-w-md mx-auto text-center tan-surface border-[#D8CBB8] text-[#2A211B]">
                  <CardHeader>
                    <AlertTriangle className="mx-auto size-12 text-amber-600 mb-4" />
                    <CardTitle className="font-headline text-2xl text-[#2A211B]">
                      The Mirror is Veiled
                    </CardTitle>
                    <CardDescription className="text-[#6E5D4F]">
                      &ldquo;{reflection.reasoning}&rdquo;
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      onClick={() => setStep("journal")}
                      className="bg-[#2A211B] text-[#F5EFE6]"
                    >
                      Try Again
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setVeiledChat(true)}
                      className="border-[#2A211B]/30 text-[#2A211B]"
                    >
                      Talk to Unveil
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="mt-4">
                  <UnveilingChat
                    journal={journalText}
                    reasoning={
                      reflection.reasoning || "Surface level exploration."
                    }
                    onReady={handleUnveilingReady}
                    symbol={selectedSymbol!}
                    maxQuestions={profile.unveilingQuestions ?? 3}
                  />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
