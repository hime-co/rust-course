export interface Module {
  id: number;
  title: string;
  titleTh: string;
  description: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  category: "basic" | "intermediate" | "advanced";
  prerequisites: number[];
  lessons: Lesson[];
  quiz: Quiz;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  codeExamples: CodeExample[];
  keyPoints: string[];
  analogy?: string;
  funFact?: string;
  contentEn?: string;
  analogyEn?: string;
  keyPointsEn?: string[];
  funFactEn?: string;
}

export interface CodeExample {
  code: string;
  explanation: string;
  output?: string;
  explanationEn?: string;
}

export interface Quiz {
  questions: Question[];
  passingScore: number;
  timeLimit?: number;
  canReviewPrevModules: boolean;
}

export interface Question {
  id: string;
  type: "multiple-choice" | "code-completion" | "true-false" | "ordering";
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  difficulty: 1 | 2 | 3;
  relatedModules: number[];
  hints?: string[];
  timeEstimate: number;
  questionEn?: string;
  optionsEn?: string[];
  explanationEn?: string;
  hintsEn?: string[];
}

export interface QuizResult {
  moduleId: number;
  score: number;
  totalQuestions: number;
  timePerQuestion: { questionId: string; seconds: number }[];
  completedAt: string;
  weakAreas: string[];
}

export interface UserProgress {
  completedModules: number[];
  quizResults: QuizResult[];
  currentModule: number;
  totalTimeSpent: number;
  streak: number;
}
