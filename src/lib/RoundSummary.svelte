<script lang="ts">
  import type { PracticeSession } from './session.svelte';

  let {
    session,
    onPlayAgain,
    onChangeSettings,
    onReviewAnswers
  }: {
    session: PracticeSession;
    onPlayAgain?: () => void;
    onChangeSettings?: () => void;
    onReviewAnswers?: () => void;
  } = $props();

  const score = $derived(
    session.currentRound?.score || { correct: 0, incorrect: 0, percentage: 0 }
  );
</script>

<div class="summary-container">
  <div class="header">
    <div class="trophy">🏆</div>
    <h2>Awesome Job!</h2>
    <p>You're becoming a math superstar! 🌟</p>
  </div>

  <div class="stats-grid">
    <div class="stat-card correct">
      <div class="icon">✓</div>
      <div class="number">{score.correct}</div>
      <div class="label">Correct</div>
    </div>

    <div class="stat-card gauge">
      <div class="percentage-circle">
        <span class="value">{score.percentage}%</span>
      </div>
      <div class="label">Final Score</div>
    </div>

    <div class="stat-card incorrect">
      <div class="icon">×</div>
      <div class="number">{score.incorrect}</div>
      <div class="label">Needs Practice</div>
    </div>
  </div>

  <div class="actions">
    <button class="secondary-btn" onclick={onChangeSettings}>
      <span class="icon">⚙</span> Change Settings
    </button>
    <button class="secondary-btn review-btn" onclick={onReviewAnswers}>
      <span class="icon">≡</span> Review Answers
    </button>
    <button class="primary-btn play-again-btn" onclick={onPlayAgain}>
      <span class="icon">⟳</span> Play Again!
    </button>
  </div>
</div>

<style>
  .summary-container {
    padding: 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    gap: 3rem;
    font-family: 'Quicksand', sans-serif;
  }

  .header {
    text-align: center;
  }

  .trophy {
    font-size: 4rem;
    margin-bottom: 1rem;
  }

  .header h2 {
    font-size: 2.5rem;
    color: #64d2c1;
    margin: 0 0 0.5rem 0;
  }

  .header p {
    color: #7f8c8d;
    font-size: 1.1rem;
    margin: 0;
  }

  .stats-grid {
    display: flex;
    gap: 1.5rem;
    width: 100%;
    max-width: 600px;
    justify-content: center;
  }

  .stat-card {
    flex: 1;
    background: white;
    border-radius: 1.5rem;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }

  .stat-card.correct {
    background: #f0faf9;
    border: 2px solid #e0f7f5;
  }

  .stat-card.correct .icon,
  .stat-card.correct .number {
    color: #64d2c1;
  }

  .stat-card.incorrect {
    background: #fdf2f7;
    border: 2px solid #ffb7d5;
  }

  .stat-card.incorrect .icon,
  .stat-card.incorrect .number {
    color: #ffb7d5;
  }

  .stat-card.gauge {
    background: #fdfdfd;
    border: 2px solid #f0f0f0;
  }

  .icon {
    font-size: 1.5rem;
    font-weight: bold;
    width: 2.5rem;
    height: 2.5rem;
    background: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .number {
    font-size: 3rem;
    font-weight: 800;
  }

  .label {
    font-weight: bold;
    color: #7f8c8d;
    font-size: 0.9rem;
  }

  .percentage-circle {
    width: 5rem;
    height: 5rem;
    border-radius: 50%;
    border: 4px solid #64d2c1;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.5rem;
  }

  .percentage-circle .value {
    font-size: 1.5rem;
    font-weight: bold;
    color: #64d2c1;
  }

  .actions {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 1rem;
    width: 100%;
    max-width: 800px;
  }

  button {
    padding: 1rem;
    border-radius: 1rem;
    font-size: 1.1rem;
    font-weight: bold;
    cursor: pointer;
    border: none;
    transition: transform 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }

  .secondary-btn {
    background: white;
    color: #2c3e50;
    border: 2px solid #f0f0f0;
  }

  .review-btn {
    background: #e0f7f5;
    border-color: #e0f7f5;
    color: #2c3e50;
  }

  .primary-btn {
    background: #64d2c1;
    color: white;
    box-shadow: 0 4px 10px rgba(100, 210, 193, 0.3);
  }

  @media (max-width: 600px) {
    .stats-grid {
      flex-direction: column;
    }
    .actions {
      grid-template-columns: 1fr;
    }
  }
</style>
