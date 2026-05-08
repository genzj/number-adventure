<script lang="ts">
  import type { PracticeSettings, PracticeType } from './types';

  let { settings = $bindable() }: { settings: PracticeSettings } = $props();

  const practiceTypes: { value: PracticeType; label: string; icon: string; description: string }[] =
    [
      { value: 'addition', label: 'Addition', icon: '+', description: 'Putting numbers together' },
      { value: 'subtraction', label: 'Subtraction', icon: '−', description: 'Taking numbers away' },
      {
        value: 'multiplication',
        label: 'Multiplication',
        icon: '×',
        description: 'Adding groups together'
      },
      { value: 'division', label: 'Division', icon: '÷', description: 'Sharing equally' }
    ];

  const digitOptions = [1, 2, 3];
  const questionCountOptions = [5, 10, 15, 20];
</script>

<div class="settings-container">
  <section class="practice-type">
    <h2 class="section-title"><span>1</span> Choose Practice Type</h2>
    <div class="grid-options">
      {#each practiceTypes as type (type.value)}
        <button
          class="option-card {settings.practiceType === type.value ? 'selected' : ''}"
          onclick={() => (settings.practiceType = type.value)}
        >
          <div class="icon-box">{type.icon}</div>
          <div class="text-box">
            <span class="label">{type.label}</span>
            <span class="description">{type.description}</span>
          </div>
          {#if settings.practiceType === type.value}
            <div class="check-mark">✓</div>
          {/if}
        </button>
      {/each}
    </div>
  </section>

  <section class="number-rules">
    <h2 class="section-title"><span>2</span> Number Rules</h2>
    <div class="rule-row">
      <div class="rule-label">
        <span class="label">Top Number Size</span>
        <span class="description">How big is the first number?</span>
      </div>
      <div class="segmented-control">
        {#each digitOptions as opt (opt)}
          <button
            class={settings.topDigits === opt ? 'active' : ''}
            onclick={() => (settings.topDigits = opt)}>{opt}</button
          >
        {/each}
      </div>
    </div>

    <div class="rule-row">
      <div class="rule-label">
        <span class="label">Bottom Number Size</span>
        <span class="description">How big is the second number?</span>
      </div>
      <div class="segmented-control">
        {#each digitOptions as opt (opt)}
          <button
            class={settings.bottomDigits === opt ? 'active' : ''}
            onclick={() => (settings.bottomDigits = opt)}>{opt}</button
          >
        {/each}
      </div>
    </div>

    {#if settings.practiceType !== 'division'}
      <div class="toggle-row">
        <div class="rule-label">
          <div class="icon-toggle">⇌</div>
          <div class="text-box">
            <span class="label">Carrying / Borrowing</span>
            <span class="description"
              >Include problems that require carrying (addition) or borrowing (subtraction).</span
            >
          </div>
        </div>
        <button
          aria-label="Toggle Carrying or Borrowing"
          class="toggle-switch {settings.allowCarrying ? 'on' : 'off'}"
          onclick={() => (settings.allowCarrying = !settings.allowCarrying)}
        >
          <div class="thumb"></div>
        </button>
      </div>
    {/if}
  </section>

  <section class="question-count">
    <h2 class="section-title"><span>3</span> How Many Questions?</h2>
    <div class="segmented-control full-width">
      {#each questionCountOptions as opt (opt)}
        <button
          class={settings.questionCount === opt ? 'active' : ''}
          onclick={() => (settings.questionCount = opt)}>{opt}</button
        >
      {/each}
    </div>
  </section>
</div>

<style>
  .settings-container {
    padding: 2rem;
    max-width: 800px;
    margin: 0 auto;
    color: #2c3e50;
    font-family: 'Quicksand', sans-serif;
  }

  .section-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.25rem;
    margin-bottom: 1.5rem;
    color: #2c3e50;
  }

  .section-title span {
    background: #fdf2f7;
    color: #ffb7d5;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: 1rem;
    font-weight: bold;
  }

  .grid-options {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .option-card {
    display: flex;
    align-items: center;
    padding: 1rem;
    border: 2px solid #f0f0f0;
    border-radius: 1rem;
    background: white;
    cursor: pointer;
    text-align: left;
    position: relative;
    transition: all 0.2s;
  }

  .option-card.selected {
    border-color: #64d2c1;
    background: #f0faf9;
  }

  .icon-box {
    width: 3rem;
    height: 3rem;
    background: #f0f0f0;
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    margin-right: 1rem;
    color: #7f8c8d;
  }

  .selected .icon-box {
    background: #64d2c1;
    color: white;
  }

  .text-box {
    display: flex;
    flex-direction: column;
  }

  .label {
    font-weight: bold;
    font-size: 1rem;
  }

  .description {
    font-size: 0.8rem;
    color: #7f8c8d;
  }

  .check-mark {
    position: absolute;
    right: 1rem;
    top: 50%;
    transform: translateY(-50%);
    background: #64d2c1;
    color: white;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
  }

  .rule-row,
  .toggle-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    border-bottom: 1px solid #f0f0f0;
  }

  .rule-label {
    display: flex;
    flex-direction: column;
  }

  .segmented-control {
    display: flex;
    background: #f0f0f0;
    padding: 0.25rem;
    border-radius: 0.75rem;
    gap: 0.25rem;
  }

  .segmented-control button {
    padding: 0.5rem 1.5rem;
    border: none;
    background: transparent;
    border-radius: 0.5rem;
    cursor: pointer;
    font-weight: bold;
    color: #7f8c8d;
    transition: all 0.2s;
  }

  .segmented-control button.active {
    background: #64d2c1;
    color: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .toggle-row {
    border-bottom: none;
    margin-top: 1rem;
    background: #fdf9f0;
    padding: 1rem;
    border-radius: 1rem;
  }

  .toggle-row .rule-label {
    flex-direction: row;
    align-items: center;
    gap: 1rem;
  }

  .icon-toggle {
    background: #ffeeb2;
    color: #f39c12;
    width: 2.5rem;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.75rem;
    font-size: 1.25rem;
  }

  .toggle-switch {
    width: 3.5rem;
    height: 1.75rem;
    background: #bdc3c7;
    border-radius: 1rem;
    border: none;
    position: relative;
    cursor: pointer;
    padding: 0.2rem;
    transition: background 0.3s;
  }

  .toggle-switch.on {
    background: #64d2c1;
  }

  .thumb {
    width: 1.35rem;
    height: 1.35rem;
    background: white;
    border-radius: 50%;
    transition: transform 0.3s;
  }

  .toggle-switch.on .thumb {
    transform: translateX(1.75rem);
  }

  .full-width {
    width: 100%;
  }

  .full-width button {
    flex: 1;
  }

  @media (max-width: 600px) {
    .grid-options {
      grid-template-columns: 1fr;
    }
  }
</style>
