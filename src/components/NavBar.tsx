'use client';

import Link from "next/link";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/translations";

export default function NavBar() {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-800 bg-[#0c0a14]/90 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold hover:text-orange-400 transition-colors"
        >
          <span className="text-2xl" role="img" aria-label="crab">
            🦀
          </span>
          <span>Rust Course</span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link
            href="/"
            className="text-gray-400 hover:text-gray-100 transition-colors"
          >
            {t.home}
          </Link>
          <Link
            href="/analytics"
            className="text-gray-400 hover:text-gray-100 transition-colors"
          >
            {t.stats}
          </Link>
          <LanguageToggle />
        </div>
      </div>
    </nav>
  );
}
