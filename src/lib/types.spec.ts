import { describe, it, expect } from 'vitest';
import type { PracticeSettings, Problem, RoundResult } from './types';

describe('Core Types', () => {
  it('should have correct PracticeSettings structure', () => {
    // This is mostly for type checking during compilation, but we can use a dummy assignment
    const settings: PracticeSettings = {
      practiceType: 'addition',
      topDigits: 2,
      bottomDigits: 1,
      allowCarrying: true,
      questionCount: 10
    };
    expect(settings.practiceType).toBe('addition');
  });

  it('should have correct Problem structure', () => {
    const problem: Problem = {
      id: '1',
      left: 12,
      right: 5,
      operator: '+',
      answer: 17
    };
    expect(problem.answer).toBe(17);
  });

  it('should have correct RoundResult structure', () => {
    const result: RoundResult = {
      problems: [],
      score: {
        correct: 0,
        incorrect: 0,
        percentage: 0
      }
    };
    expect(result.score.percentage).toBe(0);
  });
});
