import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/Header";
import { AuthProvider } from "@/hooks/useAuth";
import { Footer } from "@/components/Footer";
import { SiteGuideWidget } from "@/components/SiteGuideWidget";

export const metadata: Metadata = {
  title: "SeekHikma — Operating System for the Soul",
  description: "An AI-guided diagnostic space blending ancient temperament wisdom with modern psychological telemetry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Belleza&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Literata:ital,opsz,wght@0,7..72,300..800;1,7..72,300..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-[#120F1D] font-body text-[#F5EFE6] antialiased selection:bg-[#E7C182]/30 selection:text-white"
        )}
      >
        <AuthProvider>
          <div className="relative isolate flex min-h-screen flex-col">
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
            <SiteGuideWidget />
          </div>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
