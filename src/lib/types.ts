export type PracticeType = 'addition' | 'subtraction' | 'multiplication' | 'division';

export interface PracticeSettings {
  practiceType: PracticeType;
  topDigits: number;
  bottomDigits: number;
  allowCarrying: boolean;
  questionCount: number;
}

export interface Problem {
  id: string;
  left: number;
  right: number;
  operator: string;
  answer: number;
  userResult?: 'correct' | 'incorrect';
}

export interface Score {
  correct: number;
  incorrect: number;
  percentage: number;
}

export interface RoundResult {
  problems: Problem[];
  score: Score;
}
