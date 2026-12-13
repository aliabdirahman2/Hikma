import { z } from 'zod';

export type Message = {
  role: "user" | "model";
  content: string;
};

const TemperamentBalanceSchema = z.object({
    sanguine: z.number().describe("Air - Social, creative, scattered."),
    choleric: z.number().describe("Fire - Ambitious, passionate, angry."),
    melancholic: z.number().describe("Earth - Analytical, introspective, stubborn."),
    phlegmatic: z.number().describe("Water - Calm, empathetic, passive."),
});

export type TemperamentBalance = z.infer<typeof TemperamentBalanceSchema>;

export type ArchetypeHistoryEntry = {
  date: string;
  element: "Fire" | "Air" | "Water" | "Earth";
  developmentalLayer: "Persona" | "Ego" | "Soul";
  activeArchetype: string;
  shadowLeak: string;
  severityRating: number;
};

export type PsychospiritualProfile = {
  soulStage: string;
  veiledCount: number;
  temperamentBalance: TemperamentBalance;
  shadowBalance: TemperamentBalance; // Shadow traits (excess/imbalance)
  hikmaDepth: number; // 1-100
  unveilingQuestions: number; // 1-10, how many questions the Open Your Heart portion asks
  baselineLayer?: "Persona" | "Ego" | "Soul";
  baselineCompleted?: boolean;
  archetypeHistory?: ArchetypeHistoryEntry[];
};

export const HabitSchema = z.object({
  name: z.string(),
  why: z.string(),
  frequency: z.string(),
  label: z.string(),
  visualGuide: z.enum(['box-breathing', 'journaling', 'silence', 'action']).optional(),
});
export type PrescribedHabit = z.infer<typeof HabitSchema>;

export type TrackedHabit = PrescribedHabit & {
  id: string;
  createdAt: string;
  completedDates: string[];
};

export const ReflectionInputSchema = z.object({
  symbol: z.enum(['flame', 'water', 'wind', 'earth']),
  journal: z.string(),
  previousProfile: z.custom<PsychospiritualProfile>(),
  unveilingHistory: z.array(z.custom<Message>()).optional(),
  conflictDiagnosticAnswers: z.string().optional(),
});
export type ReflectionInput = z.infer<typeof ReflectionInputSchema>;

export const ArchetypeDiagnosticSchema = z.object({
  dominant_drive: z.enum([
    "Leave a Mark",
    "Spiritual Journey",
    "Connect to Others",
    "Provide Structure",
  ]),
  element: z.enum(["Fire", "Air", "Water", "Earth"]),
  developmental_layer: z.enum(["Persona", "Ego", "Soul"]),
  active_archetype: z.string(),
  shadow_leak_detected: z.string(),
  severity_rating: z.number().min(1).max(5),
  north_star_archetype: z.string(),
  counter_weapon: z.enum(["The Sai", "The Bo Staff", "The Nunchaku", "The Katana"]),
  prescribed_action: z.string(),
  reverse_wave_detox: z.string().optional(),
});
export type ArchetypeDiagnostic = z.infer<typeof ArchetypeDiagnosticSchema>;

export const ReflectionOutputSchema = z.object({
  isVeiled: z.boolean(),
  reasoning: z.string(),
  soulStage: z.string().optional(),
  temperamentBalance: TemperamentBalanceSchema.optional(),
  shadowBalance: TemperamentBalanceSchema.optional(),
  poeticReflection: z.string().optional(),
  probingQuestions: z.array(z.string()).optional(),
  wisdomSeed: z.string().optional(),
  prescribedHabits: z.array(HabitSchema).optional(),
  isConflictDetected: z.boolean().optional(),
  diagnosticQuestions: z.array(z.string()).optional(),
  interpersonalInsight: z.string().optional(),
  otherPersonTemperament: TemperamentBalanceSchema.optional(),
  archetypeDiagnostic: ArchetypeDiagnosticSchema.optional(),
});
export type ReflectionOutput = z.infer<typeof ReflectionOutputSchema>;

export type FullReflection = ReflectionOutput;

export type ArchivedReflection = {
  date: string;
  reflection: FullReflection;
  journal: string;
  symbol: "wind" | "flame" | "water" | "earth";
};
