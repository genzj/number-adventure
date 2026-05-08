import { render, screen, cleanup, fireEvent } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import ReviewAnswers from './ReviewAnswers.svelte';
import { PracticeSession } from './session.svelte';
import '@testing-library/jest-dom/vitest';

describe('ReviewAnswers.svelte (JSDOM)', () => {
  afterEach(() => {
    cleanup();
  });

  function setupSession() {
    const session = new PracticeSession();
    session.settings.questionCount = 3;
    session.startNewRound(); // 3 questions
    
    if (session.currentRound) {
      // Mock results: 2 correct, 1 incorrect
      session.currentRound.problems[0].userResult = 'correct';
      session.currentRound.problems[0].answer = 10;
      
      session.currentRound.problems[1].userResult = 'incorrect';
      session.currentRound.problems[1].answer = 20;

      session.currentRound.problems[2].userResult = 'correct';
      session.currentRound.problems[2].answer = 30;
    }
    return session;
  }

  it('should render all answered questions initially', () => {
    const session = setupSession();
    const { container } = render(ReviewAnswers, { session });
    
    // We expect to see the answers for the 3 answered questions
    const problemItems = container.querySelectorAll('.problem-item');
    expect(problemItems.length).toBe(3);
  });

  it('should filter correctly when "Correct" tab is clicked', async () => {
    const session = setupSession();
    const { container } = render(ReviewAnswers, { session });

    const correctTab = screen.getByText('Correct', { selector: 'button' });
    await fireEvent.click(correctTab);

    const problemItems = container.querySelectorAll('.problem-item');
    expect(problemItems.length).toBe(2);
    // Should have 'correct' class
    expect(problemItems[0]).toHaveClass('correct');
  });

  it('should filter correctly when "Incorrect" tab is clicked', async () => {
    const session = setupSession();
    const { container } = render(ReviewAnswers, { session });

    const incorrectTab = screen.getByText('Incorrect', { selector: 'button' });
    await fireEvent.click(incorrectTab);

    const problemItems = container.querySelectorAll('.problem-item');
    expect(problemItems.length).toBe(1);
    expect(problemItems[0]).toHaveClass('incorrect');
  });
});
