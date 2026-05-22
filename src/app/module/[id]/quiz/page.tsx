"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Clock, ChevronRight, Trophy, AlertTriangle } from "lucide-react";
import QuizQuestion from "@/components/QuizQuestion";
import ProgressBar from "@/components/ProgressBar";
import Timer from "@/components/Timer";
import { getModule } from "@/lib/data";
import { saveQuizResult, completeModule } from "@/lib/store";
import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/translations";
import type { Module, QuizResult } from "@/lib/types";

type Phase = "intro" | "active" | "review" | "results";

export default function QuizPage() {
  const params = useParams();
  const moduleId = Number(params.id);
  const [mod, setMod] = useState<Module | undefined>(undefined);
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [questionTimes, setQuestionTimes] = useState<number[]>([]);
  const [timerRunning, setTimerRunning] = useState(false);
  const questionStartRef = useRef(Date.now());
  const { lang } = useLanguage();
  const t = ui[lang];

  useEffect(() => {
    const m = getModule(moduleId);
    setMod(m ?? undefined);
    if (m) {
      setAnswers(new Array(m.quiz.questions.length).fill(null));
      setQuestionTimes(new Array(m.quiz.questions.length).fill(0));
    }
  }, [moduleId]);

  const questions = mod?.quiz.questions ?? [];
  const total = questions.length;

  function startQuiz() {
    setPhase("active");
    setTimerRunning(true);
    questionStartRef.current = Date.now();
  }

  function selectAnswer(index: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentQ] = index;
      return next;
    });
  }

  function nextQuestion() {
    const elapsed = Math.round((Date.now() - questionStartRef.current) / 1000);
    setQuestionTimes((prev) => {
      const next = [...prev];
      next[currentQ] = elapsed;
      return next;
    });

    if (currentQ < total - 1) {
      setCurrentQ((p) => p + 1);
      questionStartRef.current = Date.now();
    }
  }

  function submitQuiz() {
    const elapsed = Math.round((Date.now() - questionStartRef.current) / 1000);
    setQuestionTimes((prev) => {
      const next = [...prev];
      next[currentQ] = elapsed;
      return next;
    });
    setTimerRunning(false);
    setPhase("review");
  }

  function showResults() {
    if (!mod) return;

    const score = questions.reduce((acc, q, i) => {
      return acc + (answers[i] === q.correctAnswer ? 1 : 0);
    }, 0);

    const weakAreas: string[] = [];
    questions.forEach((q, i) => {
      if (answers[i] !== q.correctAnswer) {
        q.relatedModules.forEach((rm) => {
          const related = getModule(rm);
          if (related && !weakAreas.includes(related.titleTh)) {
            weakAreas.push(related.titleTh);
          }
        });
      }
    });

    const result: QuizResult = {
      moduleId: mod.id,
      score,
      totalQuestions: total,
      timePerQuestion: questions.map((q, i) => ({
        questionId: q.id,
        seconds: questionTimes[i] || 0,
      })),
      completedAt: new Date().toISOString(),
      weakAreas,
    };

    saveQuizResult(result);

    const percent = (score / total) * 100;
    if (percent >= mod.quiz.passingScore) {
      completeModule(mod.id);
    }

    setPhase("results");
  }

  if (!mod) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-400">{t.notFound}</p>
        <Link href="/" className="text-purple-400 hover:underline mt-4 inline-block">
          {t.backHome}
        </Link>
      </div>
    );
  }

  const moduleTitle = lang === 'en' ? mod.title : mod.titleTh;

  if (total === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-400 text-lg">&#128679; {t.noQuizYet}</p>
        <Link
          href={`/module/${mod.id}`}
          className="text-purple-400 hover:underline mt-4 inline-block"
        >
          {t.backToLesson}
        </Link>
      </div>
    );
  }

  // --- INTRO ---
  if (phase === "intro") {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-2">
          {t.quizFor}: {moduleTitle}
        </h1>
        <p className="text-gray-400 mb-6">
          {total} {t.questions} &middot; {t.passingScore} {mod.quiz.passingScore}%
          {mod.quiz.timeLimit && ` · ${t.time} ${mod.quiz.timeLimit} ${t.minutes}`}
        </p>
        <button
          onClick={startQuiz}
          className="px-8 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-lg transition-colors"
        >
          {t.startQuiz}
        </button>
      </div>
    );
  }

  // --- ACTIVE ---
  if (phase === "active") {
    const q = questions[currentQ];
    const isLast = currentQ === total - 1;
    const answered = answers[currentQ] !== null;

    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <ProgressBar
            value={((currentQ + 1) / total) * 100}
            size="sm"
            showPercent={false}
          />
          <div className="flex items-center gap-2 ml-4 shrink-0">
            <Clock className="w-4 h-4 text-gray-500" />
            <Timer running={timerRunning} />
          </div>
        </div>

        <QuizQuestion
          question={q}
          index={currentQ}
          total={total}
          selectedAnswer={answers[currentQ]}
          onSelect={selectAnswer}
          showResult={false}
        />

        <div className="flex justify-end mt-6">
          {isLast ? (
            <button
              onClick={submitQuiz}
              disabled={!answered}
              className="px-6 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 disabled:opacity-30 text-white font-bold transition-colors"
            >
              {t.submitQuiz}
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              disabled={!answered}
              className="px-6 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-30 text-white font-bold transition-colors flex items-center gap-1"
            >
              {t.nextQuestion} <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // --- REVIEW ---
  if (phase === "review") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        <h2 className="text-2xl font-bold text-center">{t.reviewAnswers}</h2>

        {questions.map((q, i) => (
          <div key={q.id} className="border border-gray-800 rounded-xl p-5">
            <QuizQuestion
              question={q}
              index={i}
              total={total}
              selectedAnswer={answers[i]}
              onSelect={() => {}}
              showResult={true}
            />
            <p className="text-xs text-gray-500 mt-2">
              {t.timeUsed}: {questionTimes[i] || 0} {t.seconds}
            </p>
          </div>
        ))}

        <div className="text-center">
          <button
            onClick={showResults}
            className="px-8 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-lg transition-colors"
          >
            {t.viewScore}
          </button>
        </div>
      </div>
    );
  }

  // --- RESULTS ---
  const score = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.correctAnswer ? 1 : 0),
    0
  );
  const percent = Math.round((score / total) * 100);
  const passed = percent >= mod.quiz.passingScore;
  const totalTime = questionTimes.reduce((a, b) => a + b, 0);

  const weakAreas: string[] = [];
  questions.forEach((q, i) => {
    if (answers[i] !== q.correctAnswer) {
      q.relatedModules.forEach((rm) => {
        const related = getModule(rm);
        if (related && !weakAreas.includes(lang === 'en' ? related.title : related.titleTh)) {
          weakAreas.push(lang === 'en' ? related.title : related.titleTh);
        }
      });
    }
  });

  return (
    <div className="max-w-xl mx-auto px-4 py-12 text-center">
      <div className="mb-6">
        {passed ? (
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-3" />
        ) : (
          <AlertTriangle className="w-16 h-16 text-orange-400 mx-auto mb-3" />
        )}
        <h1 className="text-3xl font-bold mb-1">
          {passed ? t.passed : t.notPassed}
        </h1>
        <p className="text-gray-400">
          {passed ? t.passedDesc : t.notPassedDesc}
        </p>
      </div>

      {/* Score */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-lg bg-gray-800/60 border border-gray-700">
          <p className="text-3xl font-bold text-purple-400">{percent}%</p>
          <p className="text-xs text-gray-500">{t.score}</p>
        </div>
        <div className="p-4 rounded-lg bg-gray-800/60 border border-gray-700">
          <p className="text-3xl font-bold text-orange-400">
            {score}/{total}
          </p>
          <p className="text-xs text-gray-500">{t.correct}</p>
        </div>
        <div className="p-4 rounded-lg bg-gray-800/60 border border-gray-700">
          <p className="text-3xl font-bold text-green-400">{totalTime}s</p>
          <p className="text-xs text-gray-500">{t.totalTime}</p>
        </div>
      </div>

      {/* Time per question */}
      <div className="mb-8 text-left">
        <h3 className="text-sm font-bold text-gray-400 mb-3">
          {t.timePerQuestion}
        </h3>
        <div className="space-y-2">
          {questions.map((q, i) => {
            const tq = questionTimes[i] || 0;
            const maxTime = Math.max(...questionTimes, 1);
            const correct = answers[i] === q.correctAnswer;
            return (
              <div key={q.id} className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-8">#{i + 1}</span>
                <div className="flex-1 h-5 rounded bg-gray-800 overflow-hidden">
                  <div
                    className={`h-full rounded transition-all ${
                      correct ? "bg-green-600" : "bg-red-500"
                    }`}
                    style={{
                      width: `${(tq / maxTime) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-xs font-mono text-gray-400 w-8 text-right">
                  {tq}s
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weak areas grouped by module */}
      {weakAreas.length > 0 && (() => {
        const moduleWrongMap = new Map<number, number[]>();
        questions.forEach((q, i) => {
          if (answers[i] !== q.correctAnswer) {
            q.relatedModules.forEach((rm) => {
              if (!moduleWrongMap.has(rm)) moduleWrongMap.set(rm, []);
              moduleWrongMap.get(rm)!.push(i + 1);
            });
          }
        });

        return (
          <div className="mb-8 text-left p-4 rounded-lg border border-orange-500/30 bg-orange-500/5">
            <h3 className="text-sm font-bold text-orange-300 mb-3">
              &#128218; {t.shouldReview}
            </h3>
            <div className="space-y-3">
              {Array.from(moduleWrongMap.entries()).map(([rmId, wrongQs]) => {
                const related = getModule(rmId);
                const relatedTitle = related ? (lang === 'en' ? related.title : related.titleTh) : `Module ${rmId}`;
                return (
                  <div key={rmId} className="flex items-start gap-3">
                    <Link
                      href={`/module/${rmId}`}
                      className="text-sm text-purple-400 hover:text-purple-300 hover:underline transition-colors font-medium shrink-0"
                    >
                      {t.module} {rmId}: {relatedTitle}
                    </Link>
                    <span className="text-xs text-gray-500 mt-0.5">
                      ({t.wrongQuestions}: {wrongQs.join(", ")})
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* Actions */}
      <div className="flex justify-center gap-3">
        <Link
          href={`/module/${mod.id}`}
          className="px-5 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors text-sm"
        >
          {t.backToLesson}
        </Link>
        <Link
          href="/"
          className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold transition-colors text-sm"
        >
          {t.home}
        </Link>
      </div>
    </div>
  );
}
