import { generateProblem } from './generator';
import type { PracticeSettings, Problem, RoundResult, Score } from './types';

export class PracticeSession {
  settings = $state<PracticeSettings>({
    practiceType: 'addition',
    topDigits: 1,
    bottomDigits: 1,
    allowCarrying: false,
    questionCount: 10
  });

  currentRound = $state<RoundResult | null>(null);
  currentIndex = $state(0);
  showAnswer = $state(false);

  constructor() {
    // Load from local storage if exists? 
    // For now just defaults
  }

  startNewRound() {
    const problems: Problem[] = [];
    for (let i = 0; i < this.settings.questionCount; i++) {
      problems.push(generateProblem(this.settings));
    }
    this.currentRound = {
      problems,
      score: { correct: 0, incorrect: 0, percentage: 0 }
    };
    this.currentIndex = 0;
    this.showAnswer = false;
  }

  recordResult(result: 'correct' | 'incorrect') {
    if (!this.currentRound) return;
    
    const problem = this.currentRound.problems[this.currentIndex];
    problem.userResult = result;

    if (result === 'correct') {
      this.currentRound.score.correct++;
    } else {
      this.currentRound.score.incorrect++;
    }
    
    this.currentRound.score.percentage = Math.round(
      (this.currentRound.score.correct / (this.currentIndex + 1)) * 100
    );

    if (this.currentIndex < this.currentRound.problems.length - 1) {
      this.currentIndex++;
      this.showAnswer = false;
    } else {
      // Round finished
    }
  }

  get currentProblem() {
    return this.currentRound?.problems[this.currentIndex] || null;
  }

  get isFinished() {
    if (!this.currentRound) return false;
    return this.currentRound.problems.every(p => p.userResult !== undefined);
  }
}

export const practiceSession = new PracticeSession();
