import { render, screen, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import RoundSummary from './RoundSummary.svelte';
import { PracticeSession } from './session.svelte';
import '@testing-library/jest-dom/vitest';

describe('RoundSummary.svelte (JSDOM)', () => {
  afterEach(() => {
    cleanup();
  });

  it('should render the summary title and stats', () => {
    const session = new PracticeSession();
    session.startNewRound();
    // Simulate finishing a round
    if (session.currentRound) {
        session.currentRound.score = { correct: 8, incorrect: 2, percentage: 80 };
    }
    
    render(RoundSummary, { session });
    
    expect(screen.getByText('Awesome Job!')).toBeInTheDocument();
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('80%')).toBeInTheDocument();
  });

  it('should render navigation buttons', () => {
    const session = new PracticeSession();
    render(RoundSummary, { session });

    expect(screen.getByText('Change Settings')).toBeInTheDocument();
    expect(screen.getByText('Review Answers')).toBeInTheDocument();
    expect(screen.getByText('Play Again!')).toBeInTheDocument();
  });
});
