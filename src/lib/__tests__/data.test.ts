import { describe, it, expect } from 'vitest';
import { modules, TOTAL_MODULES, getModule } from '../data';
import type { Module, Question } from '../types';

describe('course data integrity', () => {
  it('has exactly 30 modules', () => {
    expect(modules).toHaveLength(30);
    expect(TOTAL_MODULES).toBe(30);
  });

  it('getModule returns correct module by id', () => {
    const mod = getModule(1);
    expect(mod).toBeTruthy();
    expect(mod!.id).toBe(1);
  });

  it('getModule returns null for non-existent id', () => {
    expect(getModule(999)).toBeNull();
  });

  describe('each module has required fields', () => {
    it.each(modules.map((m) => [m.id, m] as const))(
      'module %i has id, title, titleTh, lessons, and quiz',
      (_id, mod) => {
        expect(mod.id).toBeTypeOf('number');
        expect(mod.title).toBeTypeOf('string');
        expect(mod.title.length).toBeGreaterThan(0);
        expect(mod.titleTh).toBeTypeOf('string');
        expect(mod.titleTh.length).toBeGreaterThan(0);
        expect(mod.description).toBeTypeOf('string');
        expect(mod.lessons).toBeDefined();
        expect(mod.quiz).toBeDefined();
      }
    );
  });

  describe('lessons', () => {
    it.each(modules.map((m) => [m.id, m] as const))(
      'module %i has at least 1 lesson',
      (_id, mod) => {
        expect(mod.lessons.length).toBeGreaterThanOrEqual(1);
      }
    );

    it('all lessons have required fields', () => {
      for (const mod of modules) {
        for (const lesson of mod.lessons) {
          expect(lesson.id).toBeTypeOf('string');
          expect(lesson.title).toBeTypeOf('string');
          expect(lesson.content).toBeTypeOf('string');
          expect(lesson.content.length).toBeGreaterThan(0);
          expect(Array.isArray(lesson.codeExamples)).toBe(true);
          expect(Array.isArray(lesson.keyPoints)).toBe(true);
        }
      }
    });

    it('code examples have code and explanation fields', () => {
      for (const mod of modules) {
        for (const lesson of mod.lessons) {
          for (const example of lesson.codeExamples) {
            expect(example.code).toBeTypeOf('string');
            expect(example.code.length).toBeGreaterThan(0);
            expect(example.explanation).toBeTypeOf('string');
            expect(example.explanation.length).toBeGreaterThan(0);
          }
        }
      }
    });
  });

  describe('quiz questions', () => {
    it.each(modules.map((m) => [m.id, m] as const))(
      'module %i has at least 3 quiz questions',
      (_id, mod) => {
        expect(mod.quiz.questions.length).toBeGreaterThanOrEqual(3);
      }
    );

    const validQuestionTypes = ['multiple-choice', 'true-false', 'code-completion', 'ordering'];

    it('all questions have valid types', () => {
      for (const mod of modules) {
        for (const q of mod.quiz.questions) {
          expect(validQuestionTypes).toContain(q.type);
        }
      }
    });

    it('multiple-choice questions have correctAnswer within valid range', () => {
      for (const mod of modules) {
        for (const q of mod.quiz.questions) {
          if (q.type === 'multiple-choice' && q.options) {
            expect(q.correctAnswer).toBeTypeOf('number');
            expect(q.correctAnswer as number).toBeGreaterThanOrEqual(0);
            expect(q.correctAnswer as number).toBeLessThan(q.options.length);
          }
        }
      }
    });

    it('all questions have explanation', () => {
      for (const mod of modules) {
        for (const q of mod.quiz.questions) {
          expect(q.explanation).toBeTypeOf('string');
          expect(q.explanation.length).toBeGreaterThan(0);
        }
      }
    });

    it('question difficulty is 1-3', () => {
      for (const mod of modules) {
        for (const q of mod.quiz.questions) {
          expect(q.difficulty).toBeGreaterThanOrEqual(1);
          expect(q.difficulty).toBeLessThanOrEqual(3);
        }
      }
    });
  });

  describe('no duplicate IDs', () => {
    it('no duplicate module IDs', () => {
      const ids = modules.map((m) => m.id);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it('no duplicate question IDs within a module', () => {
      for (const mod of modules) {
        const qids = mod.quiz.questions.map((q) => q.id);
        expect(new Set(qids).size).toBe(qids.length);
      }
    });
  });

  describe('references', () => {
    const allModuleIds = new Set(modules.map((m) => m.id));

    it('prerequisites reference valid module IDs', () => {
      for (const mod of modules) {
        for (const prereq of mod.prerequisites) {
          expect(allModuleIds.has(prereq)).toBe(true);
        }
      }
    });

    it('relatedModules in questions reference valid module IDs', () => {
      for (const mod of modules) {
        for (const q of mod.quiz.questions) {
          for (const related of q.relatedModules) {
            expect(allModuleIds.has(related)).toBe(true);
          }
        }
      }
    });
  });

  describe('difficulty and scoring', () => {
    it('module difficulty is 1-5', () => {
      for (const mod of modules) {
        expect(mod.difficulty).toBeGreaterThanOrEqual(1);
        expect(mod.difficulty).toBeLessThanOrEqual(5);
      }
    });

    it('all modules have passingScore', () => {
      for (const mod of modules) {
        expect(mod.quiz.passingScore).toBeTypeOf('number');
        expect(mod.quiz.passingScore).toBeGreaterThan(0);
        expect(mod.quiz.passingScore).toBeLessThanOrEqual(100);
      }
    });

    it('category values are valid', () => {
      const validCategories = ['basic', 'intermediate', 'advanced'];
      for (const mod of modules) {
        expect(validCategories).toContain(mod.category);
      }
    });
  });

  describe('module ordering', () => {
    it('modules are ordered by id 1 through 30', () => {
      for (let i = 0; i < modules.length; i++) {
        expect(modules[i].id).toBe(i + 1);
      }
    });

    it('prerequisites only reference earlier modules', () => {
      for (const mod of modules) {
        for (const prereq of mod.prerequisites) {
          expect(prereq).toBeLessThan(mod.id);
        }
      }
    });
  });
});
