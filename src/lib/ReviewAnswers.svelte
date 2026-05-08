<script lang="ts">
  import type { PracticeSession } from './session.svelte';

  let {
    session,
    onBackToSummary,
    onRestartPractice
  }: { session: PracticeSession; onBackToSummary?: () => void; onRestartPractice?: () => void } =
    $props();

  type Filter = 'all' | 'correct' | 'incorrect';
  let currentFilter = $state<Filter>('all');

  const problems = $derived(session.currentRound?.problems || []);

  const filteredProblems = $derived(
    problems.filter((p) => {
      if (currentFilter === 'all') return true;
      return p.userResult === currentFilter;
    })
  );
</script>

<div class="review-container">
  <div class="filter-tabs">
    <button class={currentFilter === 'all' ? 'active' : ''} onclick={() => (currentFilter = 'all')}
      >All</button
    >
    <button
      class={currentFilter === 'correct' ? 'active' : ''}
      onclick={() => (currentFilter = 'correct')}>Correct</button
    >
    <button
      class={currentFilter === 'incorrect' ? 'active' : ''}
      onclick={() => (currentFilter = 'incorrect')}>Incorrect</button
    >
  </div>

  <div class="problems-list">
    {#each filteredProblems as problem (problem.id)}
      <div class="problem-item {problem.userResult}">
        <div class="icon">
          {#if problem.userResult === 'correct'}
            <span class="correct-icon">✓</span>
          {:else}
            <span class="incorrect-icon">×</span>
          {/if}
        </div>
        <div class="expression">
          {problem.left}
          {problem.operator}
          {problem.right} <span class="equals">= {problem.answer}</span>
        </div>
        <div class="user-answer-label">
          YOUR ANSWER<br />
          <span class="user-answer-value">
            {#if problem.userResult === 'correct'}
              {problem.answer}
            {:else}
              <!-- We don't store what they actually calculated since it's mental math, 
                   so we just show a strike-through generic wrong or leave it blank -->
              <span class="wrong-generic">Wrong</span>
            {/if}
          </span>
        </div>
      </div>
    {/each}
  </div>

  <div class="actions">
    <button class="secondary-btn" onclick={onBackToSummary}> ← Back to Summary </button>
    <button class="primary-btn" onclick={onRestartPractice}> ⟳ Restart Practice </button>
  </div>
</div>

<style>
  .review-container {
    padding: 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
    font-family: 'Quicksand', sans-serif;
  }

  .filter-tabs {
    display: flex;
    gap: 0.5rem;
    background: white;
    padding: 0.5rem;
    border-radius: 2rem;
    margin-bottom: 2rem;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  }

  .filter-tabs button {
    padding: 0.75rem 2rem;
    border: 1px solid #f0f0f0;
    background: white;
    border-radius: 1.5rem;
    cursor: pointer;
    font-weight: bold;
    color: #7f8c8d;
    transition: all 0.2s;
  }

  .filter-tabs button.active {
    background: #64d2c1;
    color: white;
    border-color: #64d2c1;
    box-shadow: 0 4px 8px rgba(100, 210, 193, 0.3);
  }

  .problems-list {
    width: 100%;
    max-width: 700px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 3rem;
  }

  .problem-item {
    display: flex;
    align-items: center;
    padding: 1.5rem;
    background: white;
    border-radius: 1rem;
    border: 2px solid transparent;
  }

  .problem-item.correct {
    border-color: #e0f7f5;
  }

  .problem-item.incorrect {
    border-color: #ffb7d5;
    background: #fdf2f7;
  }

  .icon {
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    margin-right: 1.5rem;
    background: white;
  }

  .problem-item.correct .icon {
    border: 2px solid #64d2c1;
  }

  .correct-icon {
    color: #64d2c1;
  }

  .problem-item.incorrect .icon {
    border: 2px solid #ffb7d5;
  }

  .incorrect-icon {
    color: #e74c3c;
  }

  .expression {
    flex: 1;
    font-size: 1.5rem;
    font-weight: bold;
    color: #2c3e50;
  }

  .equals {
    color: #64d2c1;
  }

  .user-answer-label {
    text-align: right;
    font-size: 0.7rem;
    color: #bdc3c7;
    font-weight: bold;
    letter-spacing: 1px;
  }

  .user-answer-value {
    font-size: 1.25rem;
  }

  .problem-item.correct .user-answer-value {
    color: #64d2c1;
  }

  .problem-item.incorrect .user-answer-value {
    color: #e74c3c;
  }

  .wrong-generic {
    text-decoration: line-through;
  }

  .actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    width: 100%;
    max-width: 700px;
    margin-top: auto;
  }

  .actions button {
    padding: 1.25rem;
    border-radius: 1rem;
    font-size: 1.1rem;
    font-weight: bold;
    cursor: pointer;
    border: none;
    transition: transform 0.2s;
  }

  .secondary-btn {
    background: white;
    color: #2c3e50;
    border: 2px solid #f0f0f0;
  }

  .primary-btn {
    background: #64d2c1;
    color: white;
    box-shadow: 0 4px 10px rgba(100, 210, 193, 0.3);
  }
</style>
