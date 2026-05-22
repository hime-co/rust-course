import type { UserProgress, QuizResult } from "./types";

const STORAGE_KEY = "rust-course-progress";

const defaultProgress: UserProgress = {
  completedModules: [],
  quizResults: [],
  currentModule: 1,
  totalTimeSpent: 0,
  streak: 0,
};

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return { ...defaultProgress, completedModules: [], quizResults: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProgress, completedModules: [], quizResults: [] };
    return JSON.parse(raw) as UserProgress;
  } catch {
    return { ...defaultProgress, completedModules: [], quizResults: [] };
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function completeModule(moduleId: number): UserProgress {
  const progress = loadProgress();
  if (!progress.completedModules.includes(moduleId)) {
    progress.completedModules.push(moduleId);
  }
  if (moduleId >= progress.currentModule) {
    progress.currentModule = moduleId + 1;
  }
  saveProgress(progress);
  return progress;
}

export function saveQuizResult(result: QuizResult): UserProgress {
  const progress = loadProgress();
  // Replace existing result for this module or add new
  const idx = progress.quizResults.findIndex(
    (r) => r.moduleId === result.moduleId
  );
  if (idx >= 0) {
    progress.quizResults[idx] = result;
  } else {
    progress.quizResults.push(result);
  }
  saveProgress(progress);
  return progress;
}

export function addTimeSpent(seconds: number): UserProgress {
  const progress = loadProgress();
  progress.totalTimeSpent += seconds;
  saveProgress(progress);
  return progress;
}

export function updateStreak(): UserProgress {
  const progress = loadProgress();
  const today = new Date().toISOString().slice(0, 10);
  const lastActiveKey = "rust-course-last-active";

  if (typeof window === "undefined") return progress;

  const lastActive = localStorage.getItem(lastActiveKey);
  if (lastActive === today) return progress;

  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (lastActive === yesterday) {
    progress.streak += 1;
  } else if (lastActive !== today) {
    progress.streak = 1;
  }

  localStorage.setItem(lastActiveKey, today);
  saveProgress(progress);
  return progress;
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem("rust-course-last-active");
}
