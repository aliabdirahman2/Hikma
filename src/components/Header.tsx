"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { signOut } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { auth } from "@/lib/firebase";
import { useEffect, useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Crown, Menu, Settings, X } from "lucide-react";
import { SeekHikmaLogo } from "./SeekHikmaLogo";
import { usePremium, PREMIUM_CHECKOUT_URL } from "@/hooks/usePremium";

const SUBSTACK_POST_URL =
  "https://seekhikma.substack.com/p/your-worst-fears-are-literally-eating?r=8ryei4&utm_campaign=post-expanded-share&utm_medium=post%20viewer";

const PUBLIC_NAV_LINKS = [
  { href: "/decision-alchemy", label: "Decision Alchemy" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

const APP_NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/reflect", label: "Reflect" },
  { href: "/practices", label: "Practices" },
  { href: "/decision-alchemy", label: "Decision Alchemy" },
  { href: "/surroundedbygeniuses", label: "Surrounded By Geniuses" },
  { href: "/archive", label: "Archive" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const { isPremium, loading: premiumLoading, getIdToken } = usePremium();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);

  const handlePremiumClick = async () => {
    if (PREMIUM_CHECKOUT_URL.startsWith("http")) {
      window.open(PREMIUM_CHECKOUT_URL, "_blank", "noopener,noreferrer");
      return;
    }
    setCheckoutBusy(true);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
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
      setCheckoutBusy(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      toast({ variant: "destructive", title: "Logout Failed" });
    }
  };

  return (
    <>
      {pathname !== "/" && <div className="h-24" />}
      <header className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300">
      {/* Top Substack Announcement Bar — collapses smoothly on scroll */}
      {bannerVisible && (
        <div
          className={cn(
            "w-full bg-[#141619]/95 text-white/90 border-b border-white/10 overflow-hidden transition-all duration-300",
            scrolled ? "max-h-0 opacity-0 border-b-0" : "max-h-9 opacity-100"
          )}
        >
          <div className="mx-auto flex h-9 max-w-screen-2xl items-center justify-between px-4 sm:px-8 text-xs sm:text-[13px] tracking-wide">
            <p className="truncate">
              Come read our{" "}
              <a
                href={SUBSTACK_POST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white font-medium transition-colors"
              >
                latest Substack post
              </a>
            </p>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss announcement"
              className="ml-4 text-white/60 hover:text-white transition-colors p-1"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Navigation Bar — merges seamlessly into the website on scroll (matching screenshot) */}
      <div
        className={cn(
          "transition-all duration-300",
          scrolled ? "px-0 pt-0" : "px-2 sm:px-4 pt-2"
        )}
      >
        <div
          className={cn(
            "mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 sm:px-8 text-white transition-all duration-300",
            scrolled
              ? "rounded-none border-transparent bg-gradient-to-b from-[#120F1D]/80 to-transparent backdrop-blur-[2px] shadow-none"
              : "rounded-md border border-white/15 bg-[#23252c]/55 backdrop-blur-md shadow-lg"
          )}
        >
          {/* Left: SeekHikma Logo */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/" className="flex items-center shrink-0">
                  <SeekHikmaLogo size="md" />
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-headline italic">
                  Hikma (حكمة): Arabic for Wisdom, Insight, and Discernment.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* Center: Navigation Links (public overview when logged out, full app when logged in) */}
          <nav className="hidden items-center gap-7 text-sm md:flex">
            {(mounted && user ? APP_NAV_LINKS : PUBLIC_NAV_LINKS).map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 text-sm font-normal transition-colors hover:text-white",
                    isActive ? "text-white" : "text-white/80"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Get Started + Search/Menu utility group matching target screenshot */}
          <div className="flex items-center gap-2.5">
            {mounted && user && (
              <Link
                href="/settings"
                aria-label="Settings"
                className="text-white/75 hover:text-white transition-colors mr-1"
              >
                <Settings className="size-4" />
              </Link>
            )}

            {mounted && !user && (
              <Link
                href="/signup"
                className="inline-flex h-8 sm:h-9 items-center justify-center rounded-[2px] border border-black/30 bg-white px-5 sm:px-7 text-xs sm:text-sm font-normal text-neutral-950 shadow-sm transition-colors hover:bg-neutral-100"
              >
                Get Started
              </Link>
            )}

            {mounted && user && !isPremium && !premiumLoading && (
              <button
                type="button"
                onClick={handlePremiumClick}
                disabled={checkoutBusy}
                className="inline-flex h-8 sm:h-9 items-center justify-center gap-1.5 rounded-[2px] border border-[#E7C182]/50 bg-gradient-to-r from-[#E7C182] to-[#B9864A] px-4 sm:px-5 text-xs sm:text-sm font-medium text-[#1B1526] shadow-sm transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                <Crown className="size-3.5" /> {checkoutBusy ? "Opening..." : "Premium"}
              </button>
            )}

            <div className="flex h-8 sm:h-9 items-center rounded-[2px] border border-black/30 bg-white text-neutral-900">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open navigation menu"
                    className="flex h-full w-8 sm:w-9 items-center justify-center hover:bg-neutral-100 transition-colors"
                  >
                    <Menu className="size-3.5 sm:size-4 stroke-[1.75]" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  {mounted && user ? (
                    <>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard">Dashboard</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/settings">Settings</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={handleLogout}>
                        Logout
                      </DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <DropdownMenuItem asChild>
                        <Link href="/login">Login</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/signup">Get Started / Sign Up</Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a
                      href={SUBSTACK_POST_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Latest Substack Post
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/decision-alchemy">Decision Alchemy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/about">About</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/faq">FAQ</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/contact">Contact</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
    </header>
    </>
  );
}
