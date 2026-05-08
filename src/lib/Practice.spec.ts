import { render, screen, cleanup, fireEvent } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import Practice from './Practice.svelte';
import { PracticeSession } from './session.svelte';
import '@testing-library/jest-dom/vitest';

describe('Practice.svelte (JSDOM)', () => {
  afterEach(() => {
    cleanup();
  });

  it('should render the current question', () => {
    const session = new PracticeSession();
    session.startNewRound(); // Generates 10 problems by default
    const problem = session.currentProblem!;
    
    render(Practice, { session });
    
    expect(screen.getByText(`${problem.left}`)).toBeInTheDocument();
    expect(screen.getByText(`${problem.operator}`)).toBeInTheDocument();
    expect(screen.getByText(`${problem.right}`)).toBeInTheDocument();
    expect(screen.getByText('=')).toBeInTheDocument();
  });

  it('should reveal the answer when "Show Answer" is clicked', async () => {
    const session = new PracticeSession();
    session.startNewRound();
    const problem = session.currentProblem!;
    
    render(Practice, { session });
    
    expect(screen.queryByText(`${problem.answer}`)).not.toBeInTheDocument();
    
    const showBtn = screen.getByText('Show Answer');
    await fireEvent.click(showBtn);
    
    expect(screen.getByText(`${problem.answer}`)).toBeInTheDocument();
  });

  it('should show result buttons after answer is revealed', async () => {
    const session = new PracticeSession();
    session.startNewRound();
    
    render(Practice, { session });
    
    const showBtn = screen.getByText('Show Answer');
    await fireEvent.click(showBtn);
    
    expect(screen.getByText('I Got It!')).toBeInTheDocument();
    expect(screen.getByText('Oops, No')).toBeInTheDocument();
  });
});
