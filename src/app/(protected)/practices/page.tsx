"use client";

import { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import useLocalStorage from "@/hooks/useLocalStorage";
import type { TrackedHabit, PsychospiritualProfile } from "@/lib/types";
import { formatISO, startOfToday } from 'date-fns';
import { Leaf, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { INITIAL_PROFILE } from "@/lib/constants";
import { motion } from "framer-motion";

const PHASES = ["Inhale", "Hold", "Exhale", "Hold"] as const;
const PHASE_DURATION = 4; // seconds per phase

function useBreathingCycle() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [countdown, setCountdown] = useState(PHASE_DURATION);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          setPhaseIndex(pi => (pi + 1) % 4);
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
  const [habits, setHabits] = useLocalStorage<TrackedHabit[]>("hikma-habits", []);
  const [profile, setProfile] = useLocalStorage<PsychospiritualProfile>("hikma-profile", INITIAL_PROFILE);
  const { toast } = useToast();
  const today = formatISO(startOfToday(), { representation: 'date' });
  const { phase, countdown, phaseIndex } = useBreathingCycle();

  const handleHabitCheck = (habitId: string, checked: boolean) => {
    setHabits(currentHabits =>
      currentHabits.map(habit => {
        if (habit.id === habitId) {
          const completedToday = habit.completedDates.includes(today);
          let newCompletedDates;
          
          if (checked && !completedToday) {
            newCompletedDates = [...habit.completedDates, today];
            toast({ title: "Practice Completed", description: "You've tended to your inner garden." });
          } else if (!checked && completedToday) {
            newCompletedDates = habit.completedDates.filter(date => date !== today);
          } else {
            return habit;
          }
          return { ...habit, completedDates: newCompletedDates };
        }
        return habit;
      })
    );
  };

  // Box size for the animation (in px). The ball traces the inside edges.
  const boxSize = 180;
  const ballOffset = 8; // half of ball size, to keep it on the edge

  // Keyframes: top-left → top-right → bottom-right → bottom-left → top-left
  const positions = [
    { x: ballOffset, y: ballOffset },                        // top-left
    { x: boxSize - ballOffset, y: ballOffset },              // top-right
    { x: boxSize - ballOffset, y: boxSize - ballOffset },    // bottom-right
    { x: ballOffset, y: boxSize - ballOffset },              // bottom-left
  ];

  // Build the full keyframe arrays for the animation
  const xKeyframes = positions.map(p => p.x);
  xKeyframes.push(positions[0].x); // close the loop
  const yKeyframes = positions.map(p => p.y);
  yKeyframes.push(positions[0].y);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center gap-4 mb-10">
        <Leaf className="text-primary size-10" />
        <h1 className="font-headline text-4xl text-primary">Sacred Practices</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="font-headline text-2xl mb-4">Daily Garden</h2>
          {habits.length === 0 ? (
            <p className="text-muted-foreground italic">Your garden is empty. Complete a reflection to plant a practice.</p>
          ) : (
            habits.map(habit => (
              <Card key={habit.id} className={cn("transition-all", habit.completedDates.includes(today) ? 'bg-primary/5' : '')}>
                <CardHeader className="p-4 flex-row items-center gap-4 space-y-0">
                  <Checkbox 
                    checked={habit.completedDates.includes(today)}
                    onCheckedChange={(c) => handleHabitCheck(habit.id, !!c)}
                    className="size-6"
                  />
                  <div>
                    <CardTitle className="text-lg">{habit.name}</CardTitle>
                    <CardDescription>{habit.frequency}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))
          )}
        </div>

        <div className="space-y-6">
          <h2 className="font-headline text-2xl mb-4">Methodology</h2>
          <Card className="border-accent/40 overflow-hidden">
            <CardHeader className="bg-accent/10">
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="size-5" /> Visual Guide: Box Breathing
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex justify-center mb-8">
                <div className="relative" style={{ width: boxSize, height: boxSize }}>
                  {/* Dashed square border */}
                  <div className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-lg" />
                  
                  {/* Edge labels */}
                  <span className={cn("absolute top-[-20px] left-1/2 -translate-x-1/2 text-[10px] font-bold transition-colors duration-300", phaseIndex === 0 ? "text-primary" : "text-muted-foreground/40")}>Inhale →</span>
                  <span className={cn("absolute right-[-14px] top-1/2 -translate-y-1/2 text-[10px] font-bold transition-colors duration-300 [writing-mode:vertical-rl]", phaseIndex === 1 ? "text-primary" : "text-muted-foreground/40")}>Hold ↓</span>
                  <span className={cn("absolute bottom-[-20px] left-1/2 -translate-x-1/2 text-[10px] font-bold transition-colors duration-300", phaseIndex === 2 ? "text-primary" : "text-muted-foreground/40")}>← Exhale</span>
                  <span className={cn("absolute left-[-14px] top-1/2 -translate-y-1/2 text-[10px] font-bold transition-colors duration-300 [writing-mode:vertical-rl] rotate-180", phaseIndex === 3 ? "text-primary" : "text-muted-foreground/40")}>↑ Hold</span>

                  {/* Animated ball tracing edges */}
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
                    className="absolute size-4 bg-primary rounded-full shadow-lg shadow-primary/30"
                    style={{ top: -8, left: -8 }}
                  />

                  {/* Dynamic center label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-headline text-primary">{phase}</span>
                    <span className="text-2xl font-bold text-primary/70">{countdown}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Box breathing is a powerful tool to reset the Phlegmatic (Water) element when the Choleric (Fire) becomes excessive. Inhale for 4 seconds, hold for 4, exhale for 4, and hold for 4.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">The Sincere Journal</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To move from "veiled" to "unveiled," focus on sensory details. Instead of "I am angry," try "My chest feels hot and I am clenching my jaw." SeekHikma responds to physical presence.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
