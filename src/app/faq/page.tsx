"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CosmicNebulaBackground } from "@/components/CosmicNebulaBackground";

const faqs = [
  {
    id: "item-1",
    index: "/0.1",
    question: "What change will this platform create?",
    answer:
      "SeekHikma is designed to cultivate deeper self-honesty and authenticity. By unveiling your blind spots and showing you how your elemental energies are operating beneath the surface, the platform helps produce a truer inner clarity—which naturally leads to greater outer alignment between how you live, how you relate to others, and your deepest inner values.",
  },
  {
    id: "item-2",
    index: "/0.2",
    question: "How are the Four Temperaments calculated?",
    answer:
      "Your temperament map begins with an initial baseline collected when you start your journey. From there, your balance is continuously refined through the journal entries, unveiling dialogues, and conflict reflections you share. Each response is analyzed for both your Primary State (balanced expression) and Shadow State (where energy is excessive or stagnant), allowing your Soul Mapping wheel to evolve as you grow.",
  },
  {
    id: "item-3",
    index: "/0.3",
    question: "How do the Four Temperaments compare with Myers-Briggs (MBTI)?",
    answer:
      "The Myers-Briggs Type Indicator (MBTI) was developed from Carl Jung's theory of psychological types—and Jung himself built his framework directly upon the ancient Four Temperaments (Sanguine/Air, Choleric/Fire, Melancholic/Earth, and Phlegmatic/Water). Whereas Myers-Briggs tends to categorize people into static personality boxes, the classical Four Temperaments view these four elements as living forces present within everyone. The goal is not to label yourself, but to recognize which element is dominating or out of balance in a given season and restore harmony.",
  },
  {
    id: "item-4",
    index: "/0.4",
    question: "Why did we name this SeekHikma?",
    answer:
      "In Arabic, Hikma (حكمة) means wisdom, insight, and discernment. At the heart of this platform is the timeless principle that the root of all true wisdom lies in self-knowledge and in bringing the self into balance. To 'Seek Hikma' is to pursue wisdom by looking honestly into the mirror of your own heart and harmonizing the elements within you.",
  },
];

export default function FAQPage() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] inner-bronze-cosmos py-16 px-4 overflow-hidden">
      <CosmicNebulaBackground variant="bronze" />

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#E7C182] mb-3 flex items-center justify-center gap-2">
            <Sparkles className="size-3.5" /> Foundations &amp; Philosophy
          </p>
          <h1 className="font-headline text-4xl md:text-5xl text-[#F5EFE6] tracking-wide mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-[#F5EFE6]/75 max-w-2xl mx-auto text-base md:text-lg font-sans leading-relaxed">
            Understanding the roots of the four elements, psychological
            telemetry, and the pursuit of inner balance.
          </p>
        </div>

        {/* Warm Tan / Parchment FAQ Container */}
        <div className="tan-surface rounded-2xl p-6 sm:p-10 border border-[#D8CBB8] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <Accordion
            type="multiple"
            defaultValue={["item-1", "item-2", "item-3", "item-4"]}
            className="space-y-4"
          >
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="tan-card rounded-xl px-6 py-1 border border-[#DFD3C0]"
              >
                <AccordionTrigger className="hover:no-underline py-5 text-left gap-4">
                  <div className="flex items-baseline gap-3.5">
                    <span className="text-xs font-mono text-[#8C7A6B] shrink-0">
                      {faq.index}
                    </span>
                    <span className="font-headline text-xl sm:text-2xl text-[#2A211B]">
                      {faq.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-base text-[#4A3B31] leading-relaxed pl-9 pr-2 pb-5 font-sans">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Bottom Call to Action */}
          <div className="mt-10 pt-8 border-t border-[#D8CBB8] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-headline text-xl text-[#2A211B]">
                Ready to step into the mirror?
              </h3>
              <p className="text-sm text-[#6E5D4F]">
                Begin mapping your temperament and aligning your inner world.
              </p>
            </div>
            <Button
              asChild
              className="bg-gradient-to-r from-[#87ADA2] to-[#638D82] hover:from-[#96BBAF] hover:to-[#719B90] text-[#17131D] font-headline text-base px-6 h-11 rounded-lg shadow-md shrink-0"
            >
              <Link href="/reflect">
                Begin Reflection <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
