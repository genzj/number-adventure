<script lang="ts">
  import Home from '$lib/Home.svelte';
  import Settings from '$lib/Settings.svelte';
  import Practice from '$lib/Practice.svelte';
  import RoundSummary from '$lib/RoundSummary.svelte';
  import ReviewAnswers from '$lib/ReviewAnswers.svelte';
  import { practiceSession } from '$lib/session.svelte';

  type View = 'home' | 'settings' | 'exercise' | 'summary' | 'review';
  let currentView = $state<View>('home');

  $effect(() => {
    if (practiceSession.isFinished && currentView === 'exercise') {
      currentView = 'summary';
    }
  });

  function goToSettings() {
    currentView = 'settings';
  }

  function startRound() {
    practiceSession.startNewRound();
    currentView = 'exercise';
  }
</script>

<main>
  <header>
    {#if currentView !== 'home'}
      <button class="back-btn" onclick={() => currentView = 'home'}>‹</button>
      <div class="nav-tabs">
        <button class={currentView === 'home' ? 'active' : ''} onclick={() => currentView = 'home'}>Home</button>
        <button class={currentView === 'settings' ? 'active' : ''} onclick={() => currentView = 'settings'}>Settings</button>
        <button class={currentView === 'summary' || currentView === 'review' ? 'active' : ''} disabled={!practiceSession.isFinished} onclick={() => currentView = 'summary'}>Summary</button>
      </div>
    {/if}
  </header>

  <div class="content">
    {#if currentView === 'home'}
      <Home startPractice={goToSettings} />
    {:else if currentView === 'settings'}
      <div class="view-header">
        <h1>Math Settings</h1>
      </div>
      <Settings bind:settings={practiceSession.settings} />
      <div class="action-bar">
        <button class="primary-btn" onclick={startRound}>Begin Round! »</button>
      </div>
    {:else if currentView === 'exercise'}
      <div class="view-header">
        <h1>Practice Time</h1>
      </div>
      <Practice session={practiceSession} />
    {:else if currentView === 'summary'}
      <div class="view-header">
        <h1>Practice Time</h1>
      </div>
      <RoundSummary 
        session={practiceSession} 
        onPlayAgain={startRound} 
        onChangeSettings={goToSettings} 
        onReviewAnswers={() => currentView = 'review'} 
      />
    {:else if currentView === 'review'}
      <div class="view-header">
        <h1>Review Answers</h1>
      </div>
      <ReviewAnswers 
        session={practiceSession}
        onBackToSummary={() => currentView = 'summary'}
        onRestartPractice={startRound}
      />
    {/if}
  </div>
</main>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    background: #e0f7f5;
    font-family: 'Quicksand', sans-serif;
  }

  main {
    max-width: 1024px;
    margin: 0 auto;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  header {
    padding: 1rem 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 4rem;
  }

  .back-btn {
    background: white;
    border: none;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    color: #2c3e50;
    cursor: pointer;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  }

  .nav-tabs {
    background: #f0f0f0;
    padding: 0.25rem;
    border-radius: 2rem;
    display: flex;
    gap: 0.25rem;
  }

  .nav-tabs button {
    padding: 0.5rem 1.5rem;
    border: none;
    background: transparent;
    border-radius: 1.5rem;
    cursor: pointer;
    color: #7f8c8d;
    font-weight: bold;
  }

  .nav-tabs button.active {
    background: white;
    color: #64d2c1;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  }

  .content {
    flex: 1;
    background: white;
    margin: 0 2rem 2rem;
    border-radius: 2rem;
    box-shadow: 0 10px 40px rgba(0,0,0,0.05);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .view-header {
    padding: 1rem 2rem 0;
  }

  .view-header h1 {
    font-size: 1.5rem;
    margin: 0;
  }

  .action-bar {
    padding: 0 2rem 2rem;
    display: flex;
    justify-content: center;
  }

  .primary-btn {
    background: #64d2c1;
    color: white;
    border: none;
    padding: 1rem 4rem;
    border-radius: 1rem;
    font-size: 1.25rem;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 8px 15px rgba(100, 210, 193, 0.4);
    width: 100%;
    max-width: 600px;
  }

  .placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    gap: 1rem;
  }
</style>
