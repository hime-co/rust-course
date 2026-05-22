"use client";

import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import ModuleCard from "@/components/ModuleCard";
import ProgressBar from "@/components/ProgressBar";
import { modules, TOTAL_MODULES } from "@/lib/data";
import { updateStreak } from "@/lib/store";
import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/translations";
import type { UserProgress } from "@/lib/types";

export default function HomePage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const { lang } = useLanguage();
  const t = ui[lang];

  useEffect(() => {
    const p = updateStreak();
    setProgress(p);
  }, []);

  if (!progress) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center text-gray-500">
        {t.loading}
      </div>
    );
  }

  const completedCount = progress.completedModules.length;
  const progressPercent = (completedCount / TOTAL_MODULES) * 100;

  function isUnlocked(moduleId: number): boolean {
    const mod = modules.find((m) => m.id === moduleId);
    if (!mod) return false;
    if (mod.prerequisites.length === 0) return true;
    return mod.prerequisites.every((prereq) =>
      progress!.completedModules.includes(prereq)
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          <span className="text-3xl md:text-4xl mr-2" role="img" aria-label="crab">
            🦀
          </span>
          {t.title}
        </h1>
        <p className="text-lg text-gray-400">
          {t.subtitle}
        </p>
      </div>

      {/* Stats bar */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 p-4 rounded-xl bg-gray-800/40 border border-gray-800">
        <div className="flex-1 w-full">
          <ProgressBar
            value={progressPercent}
            label={`${t.completed} ${completedCount}/${TOTAL_MODULES} ${t.modules}`}
            size="md"
          />
        </div>
        <div className="flex items-center gap-2 text-sm shrink-0">
          <Flame className="w-5 h-5 text-orange-400" />
          <span className="text-gray-300">
            {t.streak}: <span className="font-bold text-orange-400">{progress.streak}</span> {t.days}
          </span>
        </div>
      </div>

      {/* Module grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((mod) => (
          <ModuleCard
            key={mod.id}
            module={mod}
            unlocked={isUnlocked(mod.id)}
            completed={progress.completedModules.includes(mod.id)}
          />
        ))}
      </div>
    </div>
  );
}
