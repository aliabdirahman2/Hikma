"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";

/**
 * Client-side premium status, read from the Firebase Auth custom claim `premium`.
 * This only controls the UI — premium server actions re-verify the ID token
 * (see `src/lib/premium-server.ts`).
 */
export function usePremium() {
  const { user, loading: authLoading } = useAuth();
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    if (authLoading) return;
    if (!user) {
      setIsPremium(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    // Force refresh so a freshly-granted claim shows up without re-login.
    user
      .getIdTokenResult(true)
      .then((res) => {
        if (!cancelled) setIsPremium(res.claims.premium === true);
      })
      .catch(() => {
        if (!cancelled) setIsPremium(false);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  /** Fresh ID token to pass to premium server actions. */
  const getIdToken = useCallback(async () => {
    if (!user) return null;
    return user.getIdToken();
  }, [user]);

  return { user, isPremium, loading: loading || authLoading, getIdToken };
}

export const PREMIUM_CHECKOUT_URL =
  process.env.NEXT_PUBLIC_PREMIUM_CHECKOUT_URL || "/contact?topic=premium";

