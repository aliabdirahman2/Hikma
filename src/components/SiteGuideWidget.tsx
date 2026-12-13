"use client";

import React, { useState, useRef, useEffect } from "react";
import { Sparkles, MessageCircle, X, Send, Loader2 } from "lucide-react";
import { askSiteGuideAction } from "@/app/actions";
import { cn } from "@/lib/utils";

const FEEDBACK_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf0AUsZ1G0TwuamgY7vOuAy8uMrokmA1bLgUtgiYd33ZaeHAQ/viewform?usp=header";

const STARTER_QUESTIONS = [
  "What is SeekHikma?",
  "How do the 4 Elements & 12 Archetypes work?",
  "What is Decision Alchemy?",
  "What's included in Free vs. Premium?",
];

interface GuideMessage {
  role: "user" | "model";
  content: string;
}

export function SiteGuideWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<GuideMessage[]>([
    {
      role: "model",
      content:
        "Welcome to SeekHikma. Ask me anything about the 4 Elements, the 12 Jungian Archetypes, Decision Alchemy, or how any page on the site works.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const sendQuestion = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: GuideMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await askSiteGuideAction({ history: nextMessages });
      setMessages((prev) => [
        ...prev,
        { role: "model", content: res.response },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content:
            "I couldn't reach the guide right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Ask Hikma AI Chat Popover */}
      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[390px] rounded-2xl border border-[#E7C182]/30 bg-[#17131D]/95 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-gradient-to-r from-[#231A2E] to-[#261D18]">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-[#E7C182]" />
              <div>
                <p className="font-headline text-base text-[#F5EFE6] leading-none">
                  Ask SeekHikma AI
                </p>
                <p className="text-[10px] font-mono uppercase tracking-widest text-[#E7C182]/80 mt-1">
                  Site &amp; Ontology Guide
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Guide"
              className="rounded-full p-1 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="max-h-[340px] min-h-[220px] overflow-y-auto p-4 space-y-3"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={cn(
                  "rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed max-w-[88%]",
                  m.role === "user"
                    ? "ml-auto bg-[#E7C182] text-[#17131D] font-medium"
                    : "bg-white/[0.07] border border-white/10 text-[#F5EFE6]/90"
                )}
              >
                {m.content}
              </div>
            ))}

            {loading && (
              <div className="inline-flex items-center gap-2 rounded-xl bg-white/[0.07] border border-white/10 px-3.5 py-2 text-xs text-[#E7C182]">
                <Loader2 className="size-3.5 animate-spin" />
                Consulting the mirror...
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="pt-2 flex flex-wrap gap-1.5">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendQuestion(q)}
                    className="text-left text-[11px] rounded-lg border border-[#E7C182]/30 bg-[#E7C182]/10 px-2.5 py-1.5 text-[#F5EFE6]/85 hover:bg-[#E7C182]/20 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 p-3 bg-black/20"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about SeekHikma..."
              disabled={loading}
              className="flex-1 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-xs sm:text-sm text-[#F5EFE6] placeholder:text-white/40 focus:outline-none focus:border-[#E7C182]/60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              className="flex size-9 items-center justify-center rounded-lg bg-[#E7C182] text-[#17131D] disabled:opacity-40 hover:bg-[#f0cf99] transition-colors"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Bottom-Right Dock: Ask AI + Feedback */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ask SeekHikma AI"
          className="flex items-center gap-2 rounded-full border border-[#E7C182]/45 bg-gradient-to-r from-[#281F35]/95 to-[#33241B]/95 backdrop-blur-md px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-[#E7C182] shadow-[0_0_25px_rgba(231,193,130,0.22)] transition-all hover:border-[#E7C182]/80 hover:scale-[1.03]"
        >
          <Sparkles className="h-4 w-4 text-[#E7C182]" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>

        <a
          href={FEEDBACK_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-[#F5EFE6]/20 bg-[#1A1729]/85 backdrop-blur-md px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-[#F5EFE6]/90 shadow-[0_0_25px_rgba(0,0,0,0.6)] transition-all hover:border-[#F5EFE6]/40 hover:bg-[#26213A]"
        >
          <MessageCircle className="h-4 w-4 text-[#E7C182]" />
          <span className="hidden sm:inline">Feedback</span>
        </a>
      </div>
    </>
  );
}
