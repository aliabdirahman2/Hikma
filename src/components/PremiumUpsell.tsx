"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Crown, Loader2, Lock, Sparkles } from "lucide-react";
import { PREMIUM_CHECKOUT_URL, usePremium } from "@/hooks/usePremium";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface PremiumUpsellProps {
  title: string;
  description: string;
  perks?: string[];
  className?: string;
  /** "dark" for cosmic sections, "tan" for parchment cards */
  tone?: "dark" | "tan";
}

export function PremiumBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-[#E7C182]/50 bg-gradient-to-r from-[#E7C182]/25 to-[#B9864A]/25 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#E7C182]",
        className
      )}
    >
      <Crown className="size-3" /> Premium
    </span>
  );
}

export function PremiumUpsell({
  title,
  description,
  perks = [],
  className,
  tone = "dark",
}: PremiumUpsellProps) {
  const { user, getIdToken } = usePremium();
  const { toast } = useToast();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const isExternal = PREMIUM_CHECKOUT_URL.startsWith("http");
  const dark = tone === "dark";

  const handleCheckout = async () => {
    if (isExternal) {
      window.open(PREMIUM_CHECKOUT_URL, "_blank", "noopener,noreferrer");
      return;
    }
    if (!user) {
      toast({
        title: "Sign in to upgrade",
        description: "Create or sign in to your account first so Premium links to you.",
      });
      router.push("/login");
      return;
    }

    setBusy(true);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Could not start checkout.");
      }
      window.location.href = data.url;
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Checkout unavailable",
        description: err.message || "Please try again shortly.",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border p-6 sm:p-8",
        dark
          ? "border-[#E7C182]/30 bg-gradient-to-br from-[#1B1526]/90 via-[#231A2E]/85 to-[#2C1F18]/90 text-[#F5EFE6] shadow-[0_0_60px_rgba(231,193,130,0.12)]"
          : "border-[#C9A56B]/60 bg-gradient-to-br from-[#FBF5EA] to-[#F1E3C8] text-[#2A211B] shadow-xl",
        className
      )}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[#E7C182]/20 blur-3xl" />
      <div className="relative space-y-4">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex size-10 items-center justify-center rounded-xl border",
              dark ? "border-[#E7C182]/40 bg-[#E7C182]/10" : "border-[#C9A56B]/60 bg-white/60"
            )}
          >
            <Lock className={cn("size-4", dark ? "text-[#E7C182]" : "text-[#8C6A3A]")} />
          </div>
          <PremiumBadge className={dark ? "" : "text-[#8C6A3A] border-[#C9A56B]/60"} />
        </div>
        <h3 className="font-headline text-2xl sm:text-3xl">{title}</h3>
        <p className={cn("text-sm sm:text-base leading-relaxed", dark ? "text-[#F5EFE6]/75" : "text-[#4A3B31]")}>
          {description}
        </p>
        {perks.length > 0 && (
          <ul className="space-y-1.5 text-sm">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <Sparkles className={cn("mt-0.5 size-3.5 shrink-0", dark ? "text-[#E7C182]" : "text-[#8C6A3A]")} />
                <span className={dark ? "text-[#F5EFE6]/85" : "text-[#3D3027]"}>{p}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleCheckout}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#E7C182] to-[#B9864A] px-5 py-2.5 text-sm font-medium text-[#1B1526] shadow-lg transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Crown className="size-4" />}
            Unlock Premium
          </button>
        </div>
      </div>
    </div>
  );
}
