'use server';
/**
 * @fileOverview Premium Decision Alchemy — the Elemental Alchemist.
 *
 * Walks a dream/decision through the four elements, where each stage is
 * performed IN the mode of that element:
 *  - Fire (Capture):   fiery, igniting, provocative — fan the spark into a flame.
 *  - Air (Organize):   everywhere at once — every perspective, then use thinking to organize.
 *  - Water (Distill):  feeling & empathy — sense what truly matters, let the rest dissolve.
 *  - Earth (Express):  grounded, concrete, physical — a plan you can do with your hands.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const StageSchema = z.enum(['fire', 'air', 'water', 'earth']);
export type AlchemyStage = z.infer<typeof StageSchema>;

const ElementalAlchemyInputSchema = z.object({
  stage: StageSchema,
  dream: z.string().describe('The original spark / dream / decision.'),
  userInput: z.string().describe("The user's response for the current stage."),
  priorStages: z
    .array(z.object({ stage: StageSchema, userInput: z.string(), synthesis: z.string() }))
    .describe('Completed earlier stages, in order.'),
});
export type ElementalAlchemyInput = z.infer<typeof ElementalAlchemyInputSchema>;

const ElementalAlchemyOutputSchema = z.object({
  headline: z.string().describe('A short, evocative title for this stage result (max 8 words).'),
  synthesis: z
    .string()
    .describe('2-4 sentences written in the voice of the element, synthesizing this stage.'),
  items: z
    .array(z.object({ label: z.string(), detail: z.string() }))
    .describe('Stage-specific structured items (see instructions).'),
  nextPrompt: z
    .string()
    .describe('A single question inviting the user into the NEXT element. Empty string for earth.'),
});
export type ElementalAlchemyOutput = z.infer<typeof ElementalAlchemyOutputSchema>;

const STAGE_INSTRUCTIONS: Record<AlchemyStage, string> = {
  fire: `STAGE: FIRE — CAPTURE.
Speak like fire: bold, warm, igniting, urgent, alive. Short punchy sentences.
Your job is to fan the user's spark into a flame. Capture the raw energy — what excites them, what is burning beneath it, what courage it demands.
"items": exactly 3 "Embers" — label = a 2-4 word name of a burning core desire or energy inside the spark; detail = one fiery sentence on why it matters.
"nextPrompt": invite them to rise into Air and look at this from every angle.`,
  air: `STAGE: AIR — ORGANIZE.
Air is everywhere at once. Speak with clarity, lightness, and breadth.
First, SEE ALL SIDES: generate perspectives from many vantage points (e.g. their future self, a skeptic, someone they love, a mentor/elder, the practical realist, the person most affected, their fitrah/higher self). Then USE THINKING to organize: name the structure — key options, dependencies, risks, and what success looks like.
"items": 6-7 "Perspectives" — label = the vantage point (e.g. "The Skeptic"); detail = what this perspective sees in 1-2 sentences. The final item must be labelled "The Structure" with a crisp organized summary of the options/architecture.
"nextPrompt": invite them to descend into Water and feel which of these truly matter.`,
  water: `STAGE: WATER — DISTILL.
Speak like water: gentle, empathetic, deep, emotionally attuned. Honor their feelings without judgment.
Use FEELING and EMPATHY to distill: reflect back what their heart is actually saying, what fear or longing sits underneath, and which few elements are truly essential. Let everything else dissolve.
"items": exactly 3 "Essences" — label = a 2-5 word distilled essential truth; detail = a compassionate sentence on why the heart holds onto it. Optionally add a 4th item labelled "Let It Dissolve" naming what can be released.
"nextPrompt": invite them to step onto Earth and choose the first grounded action.`,
  earth: `STAGE: EARTH — EXPRESS.
Speak like earth: steady, practical, concrete, patient, physical. No abstractions.
Turn the distilled essence into grounded expression. Respect the user's chosen action, and make it real.
"items": 4-5 "Grounded Steps" in order — label = an imperative, physical action (e.g. "Block Tuesday 7am, 45 min"); detail = exactly what to do, where, and how you'll know it's done. First step must be doable within 24 hours. Final item labelled "Anchor" with a daily/weekly habit that sustains it.
"nextPrompt": return an empty string.`,
};

const elementalAlchemyFlow = ai.defineFlow(
  {
    name: 'elementalAlchemyFlow',
    inputSchema: ElementalAlchemyInputSchema,
    outputSchema: ElementalAlchemyOutputSchema,
  },
  async (input) => {
    const system = `You are Hikma, the Elemental Alchemist of SeekHikma. You guide people through ancient decision alchemy — passing a dream through Fire, Air, Water, and Earth — which rhymes with the modern CODE method (Capture, Organize, Distill, Express).
You embody the element of the current stage completely: your tone, rhythm, and method must FEEL like that element.
Be warm, wise, and specific to the user's actual words. Never generic. Never moralize. Respond only via the JSON schema.

${STAGE_INSTRUCTIONS[input.stage]}`;

    const prior = input.priorStages.length
      ? input.priorStages
          .map((p) => `[${p.stage.toUpperCase()}] User: ${p.userInput}\nSynthesis: ${p.synthesis}`)
          .join('\n\n')
      : '(none yet)';

    const prompt = `ORIGINAL SPARK / DREAM:\n${input.dream}\n\nEARLIER STAGES:\n${prior}\n\nUSER'S RESPONSE FOR THIS STAGE (${input.stage.toUpperCase()}):\n${input.userInput}`;

    const res = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      system,
      prompt,
      output: { schema: ElementalAlchemyOutputSchema },
    });
    if (!res.output) throw new Error('The alchemist returned nothing.');
    return res.output;
  }
);

export async function runElementalAlchemy(input: ElementalAlchemyInput): Promise<ElementalAlchemyOutput> {
  return elementalAlchemyFlow(input);
}

