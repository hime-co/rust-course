import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import QuizQuestion from '../QuizQuestion';
import type { Question } from '@/lib/types';

const mockQuestion: Question = {
  id: 'q1-1',
  type: 'multiple-choice',
  question: 'Rust ถูกสร้างโดยบริษัทอะไร?',
  options: ['Google', 'Mozilla', 'Microsoft', 'Apple'],
  correctAnswer: 1,
  explanation: 'Rust ถูกสร้างโดย Mozilla ผู้สร้าง Firefox',
  difficulty: 1,
  relatedModules: [1],
  timeEstimate: 30,
};

describe('QuizQuestion', () => {
  it('renders question text', () => {
    render(
      <QuizQuestion
        question={mockQuestion}
        index={0}
        total={5}
        selectedAnswer={null}
        onSelect={() => {}}
        showResult={false}
      />
    );
    expect(screen.getByText('Rust ถูกสร้างโดยบริษัทอะไร?')).toBeInTheDocument();
  });

  it('renders all options', () => {
    render(
      <QuizQuestion
        question={mockQuestion}
        index={0}
        total={5}
        selectedAnswer={null}
        onSelect={() => {}}
        showResult={false}
      />
    );
    expect(screen.getByText('Google')).toBeInTheDocument();
    expect(screen.getByText('Mozilla')).toBeInTheDocument();
    expect(screen.getByText('Microsoft')).toBeInTheDocument();
    expect(screen.getByText('Apple')).toBeInTheDocument();
  });

  it('renders question progress indicator', () => {
    render(
      <QuizQuestion
        question={mockQuestion}
        index={2}
        total={7}
        selectedAnswer={null}
        onSelect={() => {}}
        showResult={false}
      />
    );
    expect(screen.getByText(/ข้อ 3 จาก 7/)).toBeInTheDocument();
  });

  it('clicking option calls onSelect with correct index', () => {
    const onSelect = vi.fn();
    render(
      <QuizQuestion
        question={mockQuestion}
        index={0}
        total={5}
        selectedAnswer={null}
        onSelect={onSelect}
        showResult={false}
      />
    );

    fireEvent.click(screen.getByText('Mozilla'));
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it('does not call onSelect when showResult is true', () => {
    const onSelect = vi.fn();
    render(
      <QuizQuestion
        question={mockQuestion}
        index={0}
        total={5}
        selectedAnswer={1}
        onSelect={onSelect}
        showResult={true}
      />
    );

    fireEvent.click(screen.getByText('Google'));
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('shows correct answer feedback when result is shown', () => {
    render(
      <QuizQuestion
        question={mockQuestion}
        index={0}
        total={5}
        selectedAnswer={1}
        onSelect={() => {}}
        showResult={true}
      />
    );
    expect(screen.getByText('ถูกต้อง!')).toBeInTheDocument();
    expect(screen.getByText(mockQuestion.explanation)).toBeInTheDocument();
  });

  it('shows incorrect answer feedback when wrong answer selected', () => {
    render(
      <QuizQuestion
        question={mockQuestion}
        index={0}
        total={5}
        selectedAnswer={0}
        onSelect={() => {}}
        showResult={true}
      />
    );
    expect(screen.getByText('ยังไม่ถูก')).toBeInTheDocument();
    expect(screen.getByText(mockQuestion.explanation)).toBeInTheDocument();
  });

  it('renders difficulty dots', () => {
    const { container } = render(
      <QuizQuestion
        question={mockQuestion}
        index={0}
        total={5}
        selectedAnswer={null}
        onSelect={() => {}}
        showResult={false}
      />
    );
    // difficulty: 1 => 1 orange dot
    const dots = container.querySelectorAll('.bg-orange-400');
    expect(dots.length).toBe(mockQuestion.difficulty);
  });
});
