"use client";

import React, { useState } from "react";
import useLocalStorage from "@/hooks/useLocalStorage";
import type { PsychospiritualProfile } from "@/lib/types";
import { INITIAL_PROFILE } from "@/lib/constants";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, Info, BrainCircuit, RefreshCcw, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BASELINE_CALIBRATION_QUESTIONS,
  scoreBaselineCalibration,
  type BaselineQuestionOption,
} from "@/lib/archetypes";

export default function SettingsPage() {
  const [profile, setProfile] = useLocalStorage<PsychospiritualProfile>("hikma-profile", INITIAL_PROFILE);
  const [isAssessing, setIsAssessing] = useState(false);
  const [answers, setAnswers] = useState<Record<string, BaselineQuestionOption>>({});
  const [showSaved, setShowSaved] = useState(false);
  const [calibratedName, setCalibratedName] = useState<string | null>(null);

  const handleAssessmentComplete = () => {
    const scored = scoreBaselineCalibration(answers);
    const finalProfile: PsychospiritualProfile = {
      ...profile,
      temperamentBalance: scored.temperamentBalance,
      baselineLayer: scored.baselineLayer,
      baselineCompleted: true,
      soulStage: `${scored.startingArchetype.name} (${scored.baselineLayer})`,
    };
    setProfile(finalProfile);
    setCalibratedName(`${scored.startingArchetype.name} — ${scored.baselineLayer} Layer`);
    setIsAssessing(false);
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 4000);
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-headline text-4xl text-primary mb-8">Settings</h1>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="text-primary size-6" />
              <CardTitle className="font-headline text-2xl">Hikma Depth</CardTitle>
            </div>
            <CardDescription>Control how many unveiling questions SeekHikma asks before giving your reflection.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 pt-4">
            <div className="space-y-6">
              <div className="flex justify-between text-sm font-medium">
                <span>Brief Check-in</span>
                <span>Deep Unveiling</span>
              </div>
              <Slider 
                value={[profile.unveilingQuestions ?? 3]} 
                onValueChange={(val) => setProfile(prev => ({ ...prev, unveilingQuestions: val[0] }))} 
                min={1}
                max={10} 
                step={1} 
                className="py-4"
              />
              <div className="text-center font-headline text-xl text-primary">
                {profile.unveilingQuestions ?? 3} {(profile.unveilingQuestions ?? 3) === 1 ? 'Question' : 'Questions'}
              </div>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg flex gap-3 text-sm italic">
              <Info className="size-5 shrink-0 text-primary" />
              <p>
                {(profile.unveilingQuestions ?? 3) <= 3 && "A brief check-in. Hikma will gently probe before reflecting."}
                {(profile.unveilingQuestions ?? 3) > 3 && (profile.unveilingQuestions ?? 3) <= 6 && "A moderate exploration. Hikma will dig deeper before reflecting."}
                {(profile.unveilingQuestions ?? 3) > 6 && "A thorough unveiling. Hikma will leave no stone unturned."}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <BrainCircuit className="text-primary size-6" />
              <CardTitle className="font-headline text-2xl">Soul Assessment</CardTitle>
            </div>
            <CardDescription>Recalibrate your baseline temperament assessment.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <AnimatePresence mode="wait">
              {!isAssessing ? (
                <motion.div 
                  key="start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-6"
                >
                  <Button onClick={() => setIsAssessing(true)} variant="outline">
                    <RefreshCcw className="mr-2 h-4 w-4" />
                    Retake Soul Assessment
                  </Button>
                  {showSaved && (
                    <p className="mt-4 text-green-600 flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4" /> Calibrated: {calibratedName || "Soul Balance updated."}
                    </p>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  key="questions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {BASELINE_CALIBRATION_QUESTIONS.map((bq, idx) => (
                    <div key={bq.id} className="space-y-2">
                      <p className="font-semibold text-sm">{idx + 1}. {bq.prompt}</p>
                      <div className="grid grid-cols-1 gap-2">
                        {bq.options.map((opt) => (
                          <Button
                            key={opt.id}
                            variant={answers[bq.id]?.id === opt.id ? "default" : "outline"}
                            size="sm"
                            className="justify-start text-left h-auto py-2.5 whitespace-normal"
                            onClick={() => setAnswers(prev => ({ ...prev, [bq.id]: opt }))}
                          >
                            {opt.label}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 flex gap-4">
                    <Button 
                      className="flex-1" 
                      onClick={handleAssessmentComplete}
                      disabled={Object.keys(answers).length < BASELINE_CALIBRATION_QUESTIONS.length}
                    >
                      Save Baseline Archetype
                    </Button>
                    <Button variant="ghost" onClick={() => setIsAssessing(false)}>Cancel</Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
