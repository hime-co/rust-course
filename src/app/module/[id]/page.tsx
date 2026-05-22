"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, ChevronRight, BookOpen, Lightbulb, Sparkles } from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import ProgressBar from "@/components/ProgressBar";
import { getModule, TOTAL_MODULES } from "@/lib/data";
import { loadProgress, completeModule } from "@/lib/store";
import type { Module, UserProgress } from "@/lib/types";

export default function ModulePage() {
  const params = useParams();
  const moduleId = Number(params.id);
  const [mod, setMod] = useState<Module | undefined>(undefined);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [currentLesson, setCurrentLesson] = useState(0);

  useEffect(() => {
    setMod(getModule(moduleId) ?? undefined);
    setProgress(loadProgress());
  }, [moduleId]);

  if (!mod) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-400 text-lg">ไม่พบบทเรียนนี้</p>
        <Link href="/" className="text-purple-400 hover:underline mt-4 inline-block">
          กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  const lesson = mod.lessons[currentLesson];
  const hasLessons = mod.lessons.length > 0;
  const isCompleted = progress?.completedModules.includes(mod.id) ?? false;

  function handleComplete() {
    const p = completeModule(mod!.id);
    setProgress(p);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-300 transition-colors">
          หน้าหลัก
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-300">
          บทที่ {mod.id}: {mod.titleTh}
        </span>
      </div>

      {/* Module header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <BookOpen className="w-4 h-4" />
          <span>บทที่ {mod.id} / {TOTAL_MODULES}</span>
        </div>
        <h1 className="text-3xl font-bold mb-2">{mod.titleTh}</h1>
        <p className="text-gray-400">{mod.description}</p>
      </div>

      {/* Lesson content */}
      {hasLessons && lesson ? (
        <div className="space-y-6">
          {/* Lesson nav */}
          {mod.lessons.length > 1 && (
            <div className="mb-4">
              <ProgressBar
                value={((currentLesson + 1) / mod.lessons.length) * 100}
                label={`ส่วนที่ ${currentLesson + 1} / ${mod.lessons.length}`}
                size="sm"
              />
            </div>
          )}

          <h2 className="text-xl font-bold text-purple-300">{lesson.title}</h2>

          {/* Content */}
          <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed text-lg">
            <MarkdownRenderer content={lesson.content} />
          </div>

          {/* Analogy */}
          {lesson.analogy && (
            <div className="p-4 rounded-lg border border-purple-500/30 bg-purple-500/5 flex gap-3">
              <Lightbulb className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-purple-300 mb-1">เปรียบเทียบให้เข้าใจ</p>
                <p className="text-sm text-gray-300">{lesson.analogy}</p>
              </div>
            </div>
          )}

          {/* Code examples */}
          {lesson.codeExamples.map((example, i) => (
            <CodeBlock
              key={i}
              code={example.code}
              output={example.output}
              explanation={example.explanation}
            />
          ))}

          {/* Key points */}
          {lesson.keyPoints.length > 0 && (
            <div className="p-4 rounded-lg border border-orange-500/30 bg-orange-500/5">
              <h3 className="text-sm font-bold text-orange-300 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                จุดสำคัญ
              </h3>
              <ul className="space-y-2">
                {lesson.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="text-orange-400 mt-1">&#9679;</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Fun fact */}
          {lesson.funFact && (
            <div className="p-4 rounded-lg bg-gray-800/60 border border-gray-700 text-sm text-gray-400">
              <span className="text-yellow-400 mr-1">&#9889;</span> {lesson.funFact}
            </div>
          )}

          {/* Rust Playground */}
          {lesson.codeExamples.length > 0 && (
            <div className="p-6 rounded-lg border border-purple-500/30 bg-purple-500/5 text-center">
              <p className="text-gray-300 text-lg mb-1">
                &#128187; ลองเขียนดู
              </p>
              <p className="text-gray-500 text-sm mb-4">
                เปิด Rust Playground พร้อมโค้ดตัวอย่างจากบทนี้
              </p>
              <a
                href={`https://play.rust-lang.org/?version=stable&mode=debug&edition=2021&code=${encodeURIComponent(lesson.codeExamples[0].code)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg text-white font-bold transition-colors"
              >
                &#9654; เปิด Rust Playground
              </a>
            </div>
          )}

          {/* Lesson navigation */}
          {mod.lessons.length > 1 && (
            <div className="flex justify-between">
              <button
                onClick={() => setCurrentLesson((p) => Math.max(0, p - 1))}
                disabled={currentLesson === 0}
                className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 disabled:opacity-30 hover:bg-gray-700 transition-colors flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> ก่อนหน้า
              </button>
              <button
                onClick={() =>
                  setCurrentLesson((p) => Math.min(mod!.lessons.length - 1, p + 1))
                }
                disabled={currentLesson === mod.lessons.length - 1}
                className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 disabled:opacity-30 hover:bg-gray-700 transition-colors flex items-center gap-1"
              >
                ถัดไป <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 rounded-lg border-2 border-dashed border-gray-700 text-center">
          <p className="text-gray-400 text-lg">
            &#128679; กำลังเตรียมเนื้อหา...
          </p>
          <p className="text-gray-500 text-sm mt-1">
            เนื้อหาบทนี้จะพร้อมเร็ว ๆ นี้
          </p>
        </div>
      )}

      {/* Bottom actions */}
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-800">
        {/* Module nav */}
        <div className="flex gap-3">
          {mod.id > 1 && (
            <Link
              href={`/module/${mod.id - 1}`}
              className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors flex items-center gap-1 text-sm"
            >
              <ChevronLeft className="w-4 h-4" /> บทก่อนหน้า
            </Link>
          )}
          {mod.id < TOTAL_MODULES && (
            <Link
              href={`/module/${mod.id + 1}`}
              className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors flex items-center gap-1 text-sm"
            >
              บทถัดไป <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="flex gap-3">
          {!isCompleted && (
            <button
              onClick={handleComplete}
              className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold transition-colors text-sm"
            >
              &#10003; เรียนจบบทนี้แล้ว
            </button>
          )}
          {mod.quiz.questions.length > 0 && (
            <Link
              href={`/module/${mod.id}/quiz`}
              className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold transition-colors text-sm"
            >
              ทำแบบทดสอบ
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
