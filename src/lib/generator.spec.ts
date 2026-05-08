import { describe, it, expect } from 'vitest';
import { generateProblem, generateNumberWithDigits } from './generator';
import type { PracticeSettings } from './types';

describe('Problem Generator Utilities', () => {
  describe('generateNumberWithDigits', () => {
    it('should generate a 1-digit number', () => {
      const num = generateNumberWithDigits(1);
      expect(num).toBeGreaterThanOrEqual(0);
      expect(num).toBeLessThan(10);
    });

    it('should generate a 2-digit number (10-99)', () => {
      const num = generateNumberWithDigits(2);
      expect(num).toBeGreaterThanOrEqual(10);
      expect(num).toBeLessThan(100);
    });

    it('should generate a 3-digit number (100-999)', () => {
      const num = generateNumberWithDigits(3);
      expect(num).toBeGreaterThanOrEqual(100);
      expect(num).toBeLessThan(1000);
    });
  });

  describe('generateProblem', () => {
    it('should generate an addition problem without carrying when disabled', () => {
      const settings: PracticeSettings = {
        practiceType: 'addition',
        topDigits: 2,
        bottomDigits: 2,
        allowCarrying: false,
        questionCount: 1
      };
      
      // Run many times to ensure randomness doesn't accidentally pass
      for (let i = 0; i < 100; i++) {
        const problem = generateProblem(settings);
        const leftStr = problem.left.toString().padStart(2, '0');
        const rightStr = problem.right.toString().padStart(2, '0');
        
        for (let digit = 0; digit < 2; digit++) {
          const l = parseInt(leftStr[digit]);
          const r = parseInt(rightStr[digit]);
          expect(l + r).toBeLessThan(10);
        }
      }
    });

    it('should generate a subtraction problem without borrowing when disabled', () => {
      const settings: PracticeSettings = {
        practiceType: 'subtraction',
        topDigits: 2,
        bottomDigits: 2,
        allowCarrying: false,
        questionCount: 1
      };
      
      for (let i = 0; i < 100; i++) {
        const problem = generateProblem(settings);
        const leftStr = problem.left.toString().padStart(2, '0');
        const rightStr = problem.right.toString().padStart(2, '0');
        
        expect(problem.left).toBeGreaterThanOrEqual(problem.right); // No negative answers

        for (let digit = 0; digit < 2; digit++) {
          const l = parseInt(leftStr[digit]);
          const r = parseInt(rightStr[digit]);
          expect(l).toBeGreaterThanOrEqual(r);
        }
      }
    });

    it('should generate a multiplication problem without carrying when disabled', () => {
      const settings: PracticeSettings = {
        practiceType: 'multiplication',
        topDigits: 1,
        bottomDigits: 1,
        allowCarrying: false,
        questionCount: 1
      };
      
      for (let i = 0; i < 100; i++) {
        const problem = generateProblem(settings);
        expect(problem.left * problem.right).toBeLessThan(10);
      }
    });

    it('should allow carrying in addition when enabled', () => {
      const settings: PracticeSettings = {
        practiceType: 'addition',
        topDigits: 1,
        bottomDigits: 1,
        allowCarrying: true,
        questionCount: 1
      };
      
      let foundCarrying = false;
      for (let i = 0; i < 200; i++) {
        const problem = generateProblem(settings);
        if (problem.left + problem.right >= 10) {
          foundCarrying = true;
          break;
        }
      }
      expect(foundCarrying).toBe(true);
    });

    it('should allow borrowing in subtraction when enabled', () => {
        const settings: PracticeSettings = {
          practiceType: 'subtraction',
          topDigits: 2,
          bottomDigits: 2,
          allowCarrying: true,
          questionCount: 1
        };
        
        let foundBorrowing = false;
        for (let i = 0; i < 500; i++) {
          const problem = generateProblem(settings);
          const leftStr = problem.left.toString().padStart(2, '0');
          const rightStr = problem.right.toString().padStart(2, '0');
          if (parseInt(leftStr[1]) < parseInt(rightStr[1])) {
            foundBorrowing = true;
            break;
          }
        }
        expect(foundBorrowing).toBe(true);
      });
  });
});
