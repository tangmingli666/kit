<script>
  let title = "SvelteKit 全场景交互工作台";
</script>

<svelte:head>
  <title>{title}</title>
</svelte:head>

<div class="app-container">
  <header class="app-header">
    <h1>{title}</h1>
  </header>
  <main class="app-main">
    <slot />
  </main>
</div>

<style>
  .app-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  }

  .app-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 1rem 2rem;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  .app-header h1 {
    margin: 0;
    font-size: 1.8rem;
    font-weight: 600;
  }

  .app-main {
    flex: 1;
    padding: 2rem;
  }
</style>
