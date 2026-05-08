import type { PracticeSettings, Problem } from './types';

export function generateNumberWithDigits(digits: number): number {
  if (digits === 1) {
    return Math.floor(Math.random() * 10);
  }
  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits) - 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function hasCarryingAddition(a: number, b: number): boolean {
  const sA = a.toString().split('').reverse();
  const sB = b.toString().split('').reverse();
  const len = Math.max(sA.length, sB.length);
  for (let i = 0; i < len; i++) {
    const digitA = parseInt(sA[i] || '0');
    const digitB = parseInt(sB[i] || '0');
    if (digitA + digitB >= 10) return true;
  }
  return false;
}

function hasBorrowingSubtraction(a: number, b: number): boolean {
  if (a < b) return true;
  const sA = a.toString().split('').reverse();
  const sB = b.toString().split('').reverse();
  const len = Math.max(sA.length, sB.length);
  for (let i = 0; i < len; i++) {
    const digitA = parseInt(sA[i] || '0');
    const digitB = parseInt(sB[i] || '0');
    if (digitA < digitB) return true;
  }
  return false;
}

function hasCarryingMultiplication(a: number, b: number): boolean {
  const sA = a.toString().split('').reverse();
  const sB = b.toString().split('').reverse();
  for (let i = 0; i < sA.length; i++) {
    for (let j = 0; j < sB.length; j++) {
      if (parseInt(sA[i]) * parseInt(sB[j]) >= 10) return true;
    }
  }
  // Also check if adding partial products carries?
  // For kids, "no carrying" multiplication usually means each digit product < 10.
  return false;
}

export function generateProblem(settings: PracticeSettings): Problem {
  let left = 0;
  let right = 0;
  let operator = '';
  let answer = 0;

  let isValid = false;
  let attempts = 0;

  while (!isValid && attempts < 1000) {
    attempts++;
    left = generateNumberWithDigits(settings.topDigits);
    right = generateNumberWithDigits(settings.bottomDigits);

    switch (settings.practiceType) {
      case 'addition':
        operator = '+';
        answer = left + right;
        isValid = settings.allowCarrying || !hasCarryingAddition(left, right);
        break;
      case 'subtraction':
        operator = '-';
        answer = left - right;
        isValid =
          left >= right && (settings.allowCarrying || !hasBorrowingSubtraction(left, right));
        break;
      case 'multiplication':
        operator = '×';
        answer = left * right;
        isValid = settings.allowCarrying || !hasCarryingMultiplication(left, right);
        break;
      case 'division':
        operator = '÷';
        if (right === 0) {
          isValid = false;
        } else {
          answer = left / right;
          isValid = left % right === 0 && left >= right;
        }
        break;
    }
  }

  return {
    id: Math.random().toString(36).substring(2, 9),
    left,
    right,
    operator,
    answer
  };
}
