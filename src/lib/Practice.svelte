<script lang="ts">
  import type { PracticeSession } from './session.svelte';

  let { session }: { session: PracticeSession } = $props();

  const problem = $derived(session.currentProblem);
  const progressText = $derived(
    `Question ${session.currentIndex + 1} of ${session.currentRound?.problems.length}`
  );
</script>

<div class="practice-container">
  <div class="progress-badge">
    <span class="star">★</span>
    {progressText}
  </div>

  {#if problem}
    <div class="problem-card">
      <div class="expression">
        <span class="number">{problem.left}</span>
        <span class="operator">{problem.operator}</span>
        <span class="number">{problem.right}</span>
        <span class="equals">=</span>
      </div>

      <div class="answer-box">
        {#if session.showAnswer}
          <div class="revealed-answer">{problem.answer}</div>
        {:else}
          <div class="hidden-answer">?</div>
        {/if}
      </div>
    </div>

    <div class="interaction-area">
      {#if !session.showAnswer}
        <button class="primary-btn show-btn" onclick={() => (session.showAnswer = true)}>
          Show Answer <span class="icon">👁</span>
        </button>
      {:else}
        <div class="result-buttons">
          <button class="secondary-btn oops-btn" onclick={() => session.recordResult('incorrect')}>
            <span class="icon">×</span> Oops, No
          </button>
          <button class="primary-btn got-it-btn" onclick={() => session.recordResult('correct')}>
            I Got It! <span class="icon">✓</span>
          </button>
        </div>
        <p class="auto-advance-hint">⚡ Auto-advances after selection</p>
      {/if}
    </div>
  {/if}
</div>

<style>
  .practice-container {
    padding: 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    gap: 2rem;
    font-family: 'Quicksand', sans-serif;
  }

  .progress-badge {
    background: #f0faf9;
    color: #64d2c1;
    padding: 0.5rem 1.5rem;
    border-radius: 2rem;
    font-weight: bold;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .star {
    color: #f1c40f;
  }

  .problem-card {
    background: #fdfdfd;
    border: 1px solid #f0f0f0;
    padding: 3rem;
    border-radius: 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    width: 100%;
    max-width: 500px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.02);
  }

  .expression {
    font-size: 5rem;
    font-weight: 800;
    color: #2c3e50;
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .operator {
    color: #64d2c1;
  }

  .equals {
    color: #bdc3c7;
  }

  .answer-box {
    width: 200px;
    height: 120px;
    border: 3px solid #64d2c1;
    border-radius: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
  }

  .revealed-answer {
    font-size: 4rem;
    font-weight: bold;
    color: #64d2c1;
  }

  .hidden-answer {
    font-size: 4rem;
    color: #f0f0f0;
    font-weight: bold;
  }

  .interaction-area {
    width: 100%;
    max-width: 500px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
  }

  .primary-btn,
  .secondary-btn {
    padding: 1rem 2rem;
    border-radius: 1rem;
    font-size: 1.25rem;
    font-weight: bold;
    cursor: pointer;
    border: none;
    transition: transform 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }

  .primary-btn {
    background: #64d2c1;
    color: white;
    box-shadow: 0 8px 15px rgba(100, 210, 193, 0.4);
    width: 100%;
  }

  .secondary-btn {
    background: white;
    color: #2c3e50;
    border: 2px solid #f0f0f0;
    width: 100%;
  }

  .result-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    width: 100%;
  }

  .oops-btn {
    color: #e74c3c;
  }

  .got-it-btn {
    background: #64d2c1;
  }

  .auto-advance-hint {
    color: #f39c12;
    font-size: 0.8rem;
    margin: 0;
  }

  .icon {
    font-size: 1.5rem;
  }
</style>
