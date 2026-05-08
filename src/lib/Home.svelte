<script lang="ts">
  let { startPractice }: { startPractice: () => void } = $props();
</script>

<div class="home-container">
  <div class="hero">
    <div class="mascot">
      <!-- Mascot image placeholder -->
      <img src="/src/lib/assets/favicon.svg" alt="Math Owl" class="owl-img" />
    </div>
    <h1>Welcome to <br /><span>Math Adventures!</span></h1>
    <p>Let's practice math and have fun! Tap the big button below to begin your journey.</p>

    <button class="start-btn" onclick={startPractice}>
      <span class="arrow">→</span>
    </button>
  </div>
</div>

<style>
  .home-container {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2rem;
  }

  .hero {
    background: white;
    padding: 3rem;
    border-radius: 2rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    max-width: 500px;
    width: 100%;
  }

  .owl-img {
    width: 150px;
    margin-bottom: 2rem;
  }

  h1 {
    font-size: 2.5rem;
    color: #2c3e50;
    line-height: 1.2;
    margin-bottom: 1rem;
  }

  h1 span {
    color: #64d2c1;
  }

  p {
    color: #7f8c8d;
    margin-bottom: 3rem;
    font-size: 1.1rem;
  }

  .start-btn {
    background: #64d2c1;
    color: white;
    width: 5rem;
    height: 5rem;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    font-size: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
    box-shadow: 0 8px 15px rgba(100, 210, 193, 0.4);
    transition: transform 0.2s;
  }

  .start-btn:hover {
    transform: scale(1.05);
  }
</style>
