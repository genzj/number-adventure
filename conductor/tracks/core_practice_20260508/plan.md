# Implementation Plan - Implement Core Practice Logic and Settings

## Phase 1: Core State & Utilities [checkpoint: ca43a9e]
- [x] Task: Define TypeScript interfaces for `PracticeSettings`, `Problem`, and `RoundResult`. (6f29fb9)
- [x] Task: Implement math problem generation logic. (0decac3)
    - [x] Add utility for generating random numbers with specific digit counts. (309)
    - [x] Add logic for addition/multiplication carrying constraints. (6f29fb9)
    - [x] Add logic for subtraction borrowing constraints. (6f29fb9)
- [x] Task: Unit tests for problem generator. (0decac3)
- [x] Task: Conductor - User Manual Verification 'Phase 1: Core State & Utilities' (Protocol in workflow.md) (ca43a9e)

## Phase 2: Settings View [checkpoint: d171670]
- [x] Task: Implement the Settings screen UI components. (ca43a9e)
    - [x] Practice type selector. (ca43a9e)
    - [x] Number rules (digit counts, carrying toggle). (ca43a9e)
    - [x] Question count selection. (ca43a9e)
- [x] Task: Connect UI to reactive state using Svelte runes. (b960044)
- [x] Task: Conductor - User Manual Verification 'Phase 2: Settings View' (Protocol in workflow.md) (d171670)

## Phase 3: Exercise Interaction [checkpoint: 881aa39]
- [x] Task: Implement the Practice view. (abd8e40)
    - [x] Question display (e.g., "12 + 5 ="). (abd8e40)
    - [x] "Show Answer" workflow. (abd8e40)
    - [x] Correct/Incorrect recording buttons. (abd8e40)
- [x] Task: Implement round progress tracking (e.g., "Question 3 of 10"). (abd8e40)
- [x] Task: Conductor - User Manual Verification 'Phase 3: Exercise Interaction' (Protocol in workflow.md) (881aa39)

## Phase 4: Summary & Review [checkpoint: 6da9985]
- [x] Task: Implement the Round Summary view with score gauge and stats. (c7878c3)
- [x] Task: Implement the Review Answers view with filtering (All/Correct/Incorrect). (c7878c3)
- [x] Task: Implement "Play Again" and "Change Settings" navigation. (c7878c3)
- [x] Task: Conductor - User Manual Verification 'Phase 4: Summary & Review' (Protocol in workflow.md) (6da9985)
