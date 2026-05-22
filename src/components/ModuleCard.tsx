"use client";

import Link from "next/link";
import clsx from "clsx";
import { Lock, CheckCircle, Star } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/translations";
import type { Module } from "@/lib/types";

interface ModuleCardProps {
  module: Module;
  unlocked: boolean;
  completed: boolean;
}

export default function ModuleCard({
  module,
  unlocked,
  completed,
}: ModuleCardProps) {
  const { lang } = useLanguage();
  const t = ui[lang];

  const categoryLabel: Record<Module["category"], string> = {
    basic: t.categoryBasic,
    intermediate: t.categoryIntermediate,
    advanced: t.categoryAdvanced,
  };

  const categoryColor: Record<Module["category"], string> = {
    basic: "text-green-400 border-green-400/30",
    intermediate: "text-yellow-400 border-yellow-400/30",
    advanced: "text-red-400 border-red-400/30",
  };

  const title = lang === 'en' ? module.title : module.titleTh;

  const inner = (
    <div
      className={clsx(
        "relative rounded-xl border p-5 transition-all duration-200 h-full flex flex-col",
        unlocked
          ? "border-gray-700 bg-gray-800/60 hover:border-purple-500 hover:bg-gray-800 cursor-pointer"
          : "border-gray-800 bg-gray-900/40 opacity-60 cursor-not-allowed"
      )}
    >
      {/* Header row */}
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-mono text-gray-500">
          #{String(module.id).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-2">
          <span
            className={clsx(
              "text-[10px] px-2 py-0.5 rounded-full border",
              categoryColor[module.category]
            )}
          >
            {categoryLabel[module.category]}
          </span>
          {completed && <CheckCircle className="w-5 h-5 text-green-400" />}
          {!unlocked && <Lock className="w-4 h-4 text-gray-600" />}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-gray-100 mb-1">
        {title}
      </h3>
      <p className="text-sm text-gray-400 mb-3 flex-1">
        {module.description}
      </p>

      {/* Difficulty stars */}
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={clsx(
              "w-4 h-4",
              i < module.difficulty
                ? "text-orange-400 fill-orange-400"
                : "text-gray-700"
            )}
          />
        ))}
        <span className="ml-2 text-xs text-gray-500">
          {t.difficulty} {module.difficulty}/5
        </span>
      </div>
    </div>
  );

  if (!unlocked) return inner;

  return (
    <Link href={`/module/${module.id}`} className="block h-full">
      {inner}
    </Link>
  );
}
