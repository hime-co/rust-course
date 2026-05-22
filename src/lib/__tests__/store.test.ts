import { describe, it, expect, beforeEach } from 'vitest';
import {
  loadProgress,
  saveProgress,
  completeModule,
  saveQuizResult,
  addTimeSpent,
  updateStreak,
  resetProgress,
} from '../store';
import type { UserProgress, QuizResult } from '../types';

const defaultProgress: UserProgress = {
  completedModules: [],
  quizResults: [],
  currentModule: 1,
  totalTimeSpent: 0,
  streak: 0,
};

describe('store', () => {
  beforeEach(() => {
    try { localStorage.clear(); } catch {}
    try { globalThis.localStorage?.clear(); } catch {}
    try { window.localStorage?.clear(); } catch {}
  });

  describe('loadProgress', () => {
    it('returns default when empty', () => {
      const p = loadProgress();
      expect(p).toEqual(defaultProgress);
    });

    it('returns saved data', () => {
      const saved: UserProgress = {
        ...defaultProgress,
        completedModules: [1, 2],
        currentModule: 3,
      };
      localStorage.setItem('rust-course-progress', JSON.stringify(saved));
      const p = loadProgress();
      expect(p.completedModules).toEqual([1, 2]);
      expect(p.currentModule).toBe(3);
    });

    it('handles corrupted data gracefully', () => {
      localStorage.setItem('rust-course-progress', 'not-json');
      const p = loadProgress();
      expect(p).toEqual(defaultProgress);
    });
  });

  describe('saveProgress', () => {
    it('persists data', () => {
      const progress: UserProgress = {
        ...defaultProgress,
        completedModules: [1],
        currentModule: 2,
      };
      saveProgress(progress);
      const raw = localStorage.getItem('rust-course-progress');
      expect(raw).not.toBeNull();
      const parsed = JSON.parse(raw!);
      expect(parsed.completedModules).toEqual([1]);
    });
  });

  describe('completeModule', () => {
    it('adds module to completed list', () => {
      const p = completeModule(1);
      expect(p.completedModules).toContain(1);
    });

    it('does not duplicate completed modules', () => {
      completeModule(1);
      const p = completeModule(1);
      expect(p.completedModules.filter((m) => m === 1).length).toBe(1);
    });

    it('advances currentModule', () => {
      const p = completeModule(1);
      expect(p.currentModule).toBe(2);
    });

    it('persists after completion', () => {
      completeModule(1);
      const p = loadProgress();
      expect(p.completedModules).toContain(1);
    });
  });

  describe('saveQuizResult', () => {
    const result: QuizResult = {
      moduleId: 1,
      score: 5,
      totalQuestions: 7,
      timePerQuestion: [
        { questionId: 'q1', seconds: 10 },
        { questionId: 'q2', seconds: 15 },
      ],
      completedAt: '2026-05-22T00:00:00Z',
      weakAreas: [],
    };

    it('adds quiz result', () => {
      const p = saveQuizResult(result);
      expect(p.quizResults.length).toBe(1);
      expect(p.quizResults[0].score).toBe(5);
    });

    it('replaces existing result for same module', () => {
      saveQuizResult(result);
      const better = { ...result, score: 7 };
      const p = saveQuizResult(better);
      expect(p.quizResults.length).toBe(1);
      expect(p.quizResults[0].score).toBe(7);
    });

    it('keeps results from different modules', () => {
      saveQuizResult(result);
      const p = saveQuizResult({ ...result, moduleId: 2 });
      expect(p.quizResults.length).toBe(2);
    });
  });

  describe('addTimeSpent', () => {
    it('accumulates time', () => {
      addTimeSpent(60);
      const p = addTimeSpent(30);
      expect(p.totalTimeSpent).toBe(90);
    });
  });

  describe('updateStreak', () => {
    it('sets streak on first visit', () => {
      const p = updateStreak();
      expect(p.streak).toBe(1);
    });

    it('does not double-count same day', () => {
      updateStreak();
      const p = updateStreak();
      expect(p.streak).toBe(1);
    });
  });

  describe('resetProgress', () => {
    it('resets to default state', () => {
      completeModule(1);
      completeModule(2);
      resetProgress();
      const p = loadProgress();
      expect(p).toEqual(defaultProgress);
    });
  });
});
