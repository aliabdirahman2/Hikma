"use client";

import { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import useLocalStorage from "@/hooks/useLocalStorage";
import type { TrackedHabit } from "@/lib/types";
import { formatISO, startOfToday } from "date-fns";
import { Leaf, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { CosmicNebulaBackground } from "@/components/CosmicNebulaBackground";

const PHASES = ["Inhale", "Hold", "Exhale", "Hold"] as const;
const PHASE_DURATION = 4;

function useBreathingCycle() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [countdown, setCountdown] = useState(PHASE_DURATION);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setPhaseIndex((pi) => (pi + 1) % 4);
          return PHASE_DURATION;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return { phase: PHASES[phaseIndex], countdown, phaseIndex };
}

export default function PracticesPage() {
  const [habits, setHabits] = useLocalStorage<TrackedHabit[]>(
    "hikma-habits",
    []
  );
  const { toast } = useToast();
  const today = formatISO(startOfToday(), { representation: "date" });
  const { phase, countdown, phaseIndex } = useBreathingCycle();

  const handleHabitCheck = (habitId: string, checked: boolean) => {
    setHabits((currentHabits) =>
      currentHabits.map((habit) => {
        if (habit.id === habitId) {
          const completedToday = habit.completedDates.includes(today);
          let newCompletedDates;

          if (checked && !completedToday) {
            newCompletedDates = [...habit.completedDates, today];
            toast({
              title: "Practice Completed",
              description: "You've tended to your inner garden.",
            });
          } else if (!checked && completedToday) {
            newCompletedDates = habit.completedDates.filter(
              (date) => date !== today
            );
          } else {
            return habit;
          }
          return { ...habit, completedDates: newCompletedDates };
        }
        return habit;
      })
    );
  };

  const boxSize = 180;
  const ballOffset = 8;

  const positions = [
    { x: ballOffset, y: ballOffset },
    { x: boxSize - ballOffset, y: ballOffset },
    { x: boxSize - ballOffset, y: boxSize - ballOffset },
    { x: ballOffset, y: boxSize - ballOffset },
  ];

  const xKeyframes = positions.map((p) => p.x);
  xKeyframes.push(positions[0].x);
  const yKeyframes = positions.map((p) => p.y);
  yKeyframes.push(positions[0].y);

  return (
    <div className="relative min-h-[calc(100vh-80px)] inner-bronze-cosmos py-12 px-4 overflow-hidden">
      <CosmicNebulaBackground variant="bronze" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="flex items-center gap-4 mb-10">
          <Leaf className="text-[#87ADA2] size-10" />
          <h1 className="font-headline text-4xl text-[#F5EFE6]">
            Sacred Practices
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="font-headline text-2xl text-[#F5EFE6] mb-4">
              Daily Garden
            </h2>
            {habits.length === 0 ? (
              <div className="tan-surface rounded-xl p-6 border border-[#D8CBB8]">
                <p className="text-[#6E5D4F] italic">
                  Your garden is empty. Complete a reflection to plant a practice.
                </p>
              </div>
            ) : (
              habits.map((habit) => (
                <Card
                  key={habit.id}
                  className={cn(
                    "tan-surface border-[#D8CBB8] text-[#2A211B] transition-all",
                    habit.completedDates.includes(today) ? "opacity-85" : ""
                  )}
                >
                  <CardHeader className="p-4 flex-row items-center gap-4 space-y-0">
                    <Checkbox
                      checked={habit.completedDates.includes(today)}
                      onCheckedChange={(c) => handleHabitCheck(habit.id, !!c)}
                      className="size-6 border-[#2A211B]"
                    />
                    <div>
                      <CardTitle className="text-lg text-[#2A211B]">
                        {habit.name}
                      </CardTitle>
                      <CardDescription className="text-[#6E5D4F]">
                        {habit.frequency}
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              ))
            )}
          </div>

          <div className="space-y-6">
            <h2 className="font-headline text-2xl text-[#F5EFE6] mb-4">
              Methodology
            </h2>
            <Card className="tan-surface border-[#D8CBB8] text-[#2A211B] overflow-hidden">
              <CardHeader className="border-b border-[#D8CBB8]">
                <CardTitle className="text-lg text-[#2A211B] flex items-center gap-2 font-headline">
                  <Info className="size-5 text-[#638D82]" /> Visual Guide: Box
                  Breathing
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-8">
                <div className="flex justify-center mb-8">
                  <div
                    className="relative"
                    style={{ width: boxSize, height: boxSize }}
                  >
                    <div className="absolute inset-0 border-2 border-dashed border-[#2A211B]/30 rounded-lg" />

                    <span
                      className={cn(
                        "absolute top-[-20px] left-1/2 -translate-x-1/2 text-[10px] font-bold transition-colors duration-300",
                        phaseIndex === 0
                          ? "text-[#2A211B]"
                          : "text-[#6E5D4F]/50"
                      )}
                    >
                      Inhale →
                    </span>
                    <span
                      className={cn(
                        "absolute right-[-14px] top-1/2 -translate-y-1/2 text-[10px] font-bold transition-colors duration-300 [writing-mode:vertical-rl]",
                        phaseIndex === 1
                          ? "text-[#2A211B]"
                          : "text-[#6E5D4F]/50"
                      )}
                    >
                      Hold ↓
                    </span>
                    <span
                      className={cn(
                        "absolute bottom-[-20px] left-1/2 -translate-x-1/2 text-[10px] font-bold transition-colors duration-300",
                        phaseIndex === 2
                          ? "text-[#2A211B]"
                          : "text-[#6E5D4F]/50"
                      )}
                    >
                      ← Exhale
                    </span>
                    <span
                      className={cn(
                        "absolute left-[-14px] top-1/2 -translate-y-1/2 text-[10px] font-bold transition-colors duration-300 [writing-mode:vertical-rl] rotate-180",
                        phaseIndex === 3
                          ? "text-[#2A211B]"
                          : "text-[#6E5D4F]/50"
                      )}
                    >
                      ↑ Hold
                    </span>

                    <motion.div
                      animate={{
                        x: xKeyframes,
                        y: yKeyframes,
                      }}
                      transition={{
                        duration: 16,
                        repeat: Infinity,
                        ease: "linear",
                        times: [0, 0.25, 0.5, 0.75, 1],
                      }}
                      className="absolute size-4 bg-[#638D82] rounded-full shadow-lg"
                      style={{ top: -8, left: -8 }}
                    />

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-headline text-[#2A211B]">
                        {phase}
                      </span>
                      <span className="text-2xl font-bold text-[#638D82]">
                        {countdown}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#5C4B3E] leading-relaxed">
                  Box breathing is a powerful tool to reset the Phlegmatic (Water) element when the Choleric (Fire) becomes excessive. Inhale for 4 seconds, hold for 4, exhale for 4, and hold for 4.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#F5EFE6]/20 bg-[#F5EFE6]/[0.08] text-[#F5EFE6]">
              <CardHeader>
                <CardTitle className="text-lg font-headline text-[#F5EFE6]">
                  The Sincere Journal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#F5EFE6]/80 leading-relaxed">
                  To move from &ldquo;veiled&rdquo; to &ldquo;unveiled,&rdquo; focus on sensory details. Instead of &ldquo;I am angry,&rdquo; try &ldquo;My chest feels hot and I am clenching my jaw.&rdquo; SeekHikma responds to physical presence.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
