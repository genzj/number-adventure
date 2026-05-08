# Specification - Implement Core Practice Logic and Settings

## Overview
This track focuses on the core functionality of the Number Adventure app: configuring math exercises, generating problems, and tracking user performance within a practice round.

## User Stories
- As a user, I want to choose the type of math practice (addition, subtraction, multiplication, division).
- As a user, I want to set the difficulty by choosing the number of digits for each operator.
- As a user, I want to toggle carrying/borrowing logic for appropriate operations.
- As a user, I want to see a math expression and reveal the answer when I'm ready.
- As a user, I want to record if I got the answer right or wrong.
- As a user, I want to see a summary of my performance at the end of a round.

## Technical Requirements
- **State Management:** Use Svelte 5 runes (`$state`, `$derived`) to manage practice settings and current round progress.
- **Problem Generation:** Implement a robust utility to generate random math expressions based on digit constraints and carrying/borrowing rules.
- **Persistent Settings:** Store user preferences in local storage or a store for consistency across sessions.
- **Responsiveness:** Ensure the UI follows the UX designs and works across mobile and desktop.

## Success Criteria
- User can successfully configure a round and start it.
- Problems are generated accurately according to settings (e.g., no carrying when toggled off).
- Round summary accurately reflects correct/incorrect counts.
- Review mode displays all questions from the round with their results.
