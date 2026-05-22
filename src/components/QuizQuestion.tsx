"use client";

import clsx from "clsx";
import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/translations";
import type { Question } from "@/lib/types";
import { getModule } from "@/lib/data";

interface QuizQuestionProps {
  question: Question;
  index: number;
  total: number;
  selectedAnswer: number | null;
  onSelect: (answerIndex: number) => void;
  showResult: boolean;
}

export default function QuizQuestion({
  question,
  index,
  total,
  selectedAnswer,
  onSelect,
  showResult,
}: QuizQuestionProps) {
  const { lang } = useLanguage();
  const t = ui[lang];
  const isCorrect = selectedAnswer === question.correctAnswer;

  const questionText = lang === 'en' && question.questionEn ? question.questionEn : question.question;
  const options = lang === 'en' && question.optionsEn ? question.optionsEn : question.options;
  const explanation = lang === 'en' && question.explanationEn ? question.explanationEn : question.explanation;

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="flex items-center justify-between text-sm text-gray-400">
        <span>
          {t.questionOf.replace('{0}', String(index + 1)).replace('{1}', String(total))}
        </span>
        <span className="flex items-center gap-1">
          {Array.from({ length: question.difficulty }).map((_, i) => (
            <span key={i} className="w-2 h-2 rounded-full bg-orange-400" />
          ))}
        </span>
      </div>

      {/* Question */}
      <h2 className="text-xl font-bold text-gray-100 leading-relaxed">
        {questionText}
      </h2>

      {/* Related modules badge */}
      {question.relatedModules.length > 0 && (
        <div className="text-sm text-gray-400 bg-gray-800/60 rounded-lg px-3 py-2 border border-gray-700">
          &#128218; {t.relatedModules}:{" "}
          {question.relatedModules.map((rm, i) => {
            const related = getModule(rm);
            return (
              <span key={rm}>
                {i > 0 && ", "}
                <span className="text-purple-300">
                  {t.module} {rm}{related ? ` (${lang === 'en' ? related.title : related.titleTh})` : ""}
                </span>
              </span>
            );
          })}
        </div>
      )}

      {/* Options */}
      <div className="space-y-3">
        {options?.map((option, i) => {
          let optionStyle = "border-gray-700 bg-gray-800/60 hover:border-purple-500";
          if (selectedAnswer === i && !showResult) {
            optionStyle = "border-purple-500 bg-purple-500/10";
          }
          if (showResult) {
            if (i === question.correctAnswer) {
              optionStyle = "border-green-500 bg-green-500/10";
            } else if (selectedAnswer === i && !isCorrect) {
              optionStyle = "border-red-500 bg-red-500/10";
            } else {
              optionStyle = "border-gray-800 bg-gray-900/40 opacity-50";
            }
          }

          return (
            <button
              key={i}
              onClick={() => !showResult && onSelect(i)}
              disabled={showResult}
              className={clsx(
                "w-full text-left p-4 rounded-lg border transition-all duration-150 flex items-center gap-3",
                optionStyle
              )}
            >
              <span className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-sm font-mono shrink-0">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-gray-200">{option}</span>
            </button>
          );
        })}
      </div>

      {/* Explanation after submit */}
      {showResult && (
        <div
          className={clsx(
            "p-4 rounded-lg border mt-4",
            isCorrect
              ? "border-green-500/30 bg-green-500/5"
              : "border-red-500/30 bg-red-500/5"
          )}
        >
          <p className="font-bold mb-1">
            {isCorrect ? t.correct : t.incorrect}
          </p>
          <p className="text-sm text-gray-300 leading-relaxed">
            {explanation}
          </p>
        </div>
      )}
    </div>
  );
}
