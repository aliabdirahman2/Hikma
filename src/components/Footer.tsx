import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/contact", label: "Contact" },
  { href: "/resources", label: "Resources" },
];

export function Footer() {
  return (
    <footer className="bg-[#07090d] border-t border-white/10">
      <div className="container py-10 text-center text-white/55 font-sans">
        <div className="flex justify-center gap-6 md:gap-8 mb-6">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-mono uppercase tracking-widest text-white/50 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="max-w-xl mx-auto text-sm">
          <p className="font-arabic text-white/80 text-base" dir="rtl">
            وَمَن يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا
          </p>
          <p className="italic mt-1.5 text-white/50">
            “Whoever is given wisdom has truly been given abundant good.” — Qur’an 2:269
          </p>
        </div>
      </div>
    </footer>
  );
}
