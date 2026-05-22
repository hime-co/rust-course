"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, Clock, Target, Flame, TrendingUp } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";
import { loadProgress } from "@/lib/store";
import { modules, TOTAL_MODULES, getModule } from "@/lib/data";
import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/translations";
import type { UserProgress } from "@/lib/types";

export default function AnalyticsPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const { lang } = useLanguage();
  const t = ui[lang];

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  if (!progress) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-gray-500">
        {t.loading}
      </div>
    );
  }

  const completedCount = progress.completedModules.length;
  const overallPercent = (completedCount / TOTAL_MODULES) * 100;

  // Quiz scores
  const quizResults = progress.quizResults;
  const avgScore =
    quizResults.length > 0
      ? Math.round(
          quizResults.reduce(
            (a, r) => a + (r.score / r.totalQuestions) * 100,
            0
          ) / quizResults.length
        )
      : 0;

  // Time analysis
  const allQuestionTimes = quizResults.flatMap((r) =>
    r.timePerQuestion.map((tq) => tq.seconds)
  );
  const avgTimePerQuestion =
    allQuestionTimes.length > 0
      ? Math.round(
          allQuestionTimes.reduce((a, b) => a + b, 0) /
            allQuestionTimes.length
        )
      : 0;

  // Weak areas (collected from all quiz results)
  const weakAreaCounts: Record<string, number> = {};
  quizResults.forEach((r) => {
    r.weakAreas.forEach((area) => {
      weakAreaCounts[area] = (weakAreaCounts[area] || 0) + 1;
    });
  });
  const sortedWeakAreas = Object.entries(weakAreaCounts).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <BarChart3 className="w-8 h-8 text-purple-400" />
        {t.statsTitle}
      </h1>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard
          icon={<Target className="w-5 h-5 text-purple-400" />}
          label={t.completedModules}
          value={`${completedCount}/${TOTAL_MODULES}`}
        />
        <StatCard
          icon={<TrendingUp className="w-5 h-5 text-green-400" />}
          label={t.avgScore}
          value={quizResults.length > 0 ? `${avgScore}%` : "-"}
        />
        <StatCard
          icon={<Clock className="w-5 h-5 text-orange-400" />}
          label={t.avgTimePerQ}
          value={
            allQuestionTimes.length > 0
              ? `${avgTimePerQuestion}s`
              : "-"
          }
        />
        <StatCard
          icon={<Flame className="w-5 h-5 text-red-400" />}
          label={t.streak}
          value={`${progress.streak} ${t.days}`}
        />
      </div>

      {/* Overall progress */}
      <section className="mb-10">
        <h2 className="text-lg font-bold mb-3 text-gray-300">
          {t.overallProgress}
        </h2>
        <ProgressBar value={overallPercent} size="lg" />
      </section>

      {/* Quiz scores chart */}
      <section className="mb-10">
        <h2 className="text-lg font-bold mb-4 text-gray-300">
          {t.quizScoresByModule}
        </h2>
        {quizResults.length === 0 ? (
          <p className="text-gray-500 text-sm">{t.noResults}</p>
        ) : (
          <div className="space-y-3">
            {modules.map((mod) => {
              const result = quizResults.find(
                (r) => r.moduleId === mod.id
              );
              if (!result) return null;
              const pct = Math.round(
                (result.score / result.totalQuestions) * 100
              );
              const passing = mod.quiz.passingScore;
              const title = lang === 'en' ? mod.title : mod.titleTh;
              return (
                <div key={mod.id} className="flex items-center gap-3">
                  <span className="text-sm text-gray-500 w-32 truncate">
                    {title}
                  </span>
                  <div className="flex-1 h-6 rounded bg-gray-800 overflow-hidden relative">
                    <div
                      className={`h-full rounded transition-all ${
                        pct >= passing ? "bg-purple-600" : "bg-red-500"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                    {/* Passing line */}
                    <div
                      className="absolute top-0 bottom-0 w-px bg-yellow-400/60"
                      style={{ left: `${passing}%` }}
                    />
                  </div>
                  <span className="text-sm font-mono text-gray-400 w-12 text-right">
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Weak areas */}
      <section className="mb-10">
        <h2 className="text-lg font-bold mb-3 text-gray-300">
          {t.reviewPoints}
        </h2>
        {sortedWeakAreas.length === 0 ? (
          <p className="text-gray-500 text-sm">
            {quizResults.length === 0
              ? t.doQuizFirst
              : t.noWeakAreas}
          </p>
        ) : (
          <div className="space-y-2">
            {sortedWeakAreas.map(([area, count]) => (
              <div
                key={area}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-800/60 border border-gray-700"
              >
                <span className="text-sm text-gray-300">{area}</span>
                <span className="text-xs text-orange-400 font-mono">
                  {t.wrongCount.replace('{0}', String(count))}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Time analysis */}
      <section className="mb-10">
        <h2 className="text-lg font-bold mb-3 text-gray-300">
          {t.timeAnalysis}
        </h2>
        {quizResults.length === 0 ? (
          <p className="text-gray-500 text-sm">{t.noTimeData}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quizResults.map((result) => {
              const mod = getModule(result.moduleId);
              if (!mod) return null;
              const times = result.timePerQuestion.map((tq) => tq.seconds);
              const avg = Math.round(
                times.reduce((a, b) => a + b, 0) / times.length
              );
              const max = Math.max(...times);
              const min = Math.min(...times);
              const title = lang === 'en' ? mod.title : mod.titleTh;
              return (
                <div
                  key={result.moduleId}
                  className="p-4 rounded-lg bg-gray-800/60 border border-gray-700"
                >
                  <h4 className="text-sm font-bold text-gray-300 mb-2">
                    {title}
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-lg font-mono text-green-400">
                        {min}s
                      </p>
                      <p className="text-[10px] text-gray-500">{t.fastest}</p>
                    </div>
                    <div>
                      <p className="text-lg font-mono text-orange-400">
                        {avg}s
                      </p>
                      <p className="text-[10px] text-gray-500">{t.average}</p>
                    </div>
                    <div>
                      <p className="text-lg font-mono text-red-400">
                        {max}s
                      </p>
                      <p className="text-[10px] text-gray-500">{t.slowest}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="text-center">
        <Link
          href="/"
          className="text-purple-400 hover:underline text-sm"
        >
          {t.backHome}
        </Link>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="p-4 rounded-xl bg-gray-800/60 border border-gray-700 text-center">
      <div className="flex justify-center mb-2">{icon}</div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}
