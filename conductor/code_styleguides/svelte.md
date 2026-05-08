# Svelte 5 Style Guide

## Runes
- **State:** Use `$state()` for reactive state. Avoid `$state.raw()` unless performance for large immutable objects is critical.
- **Derived:** Use `$derived()` for state that depends on other reactive values.
- **Effects:** Use `$effect()` sparingly. Prefer `$derived()` or event handlers for synchronization.
- **Props:** Use the `$props()` rune for component props. Destructure them for clarity: `let { propA, propB } = $props();`.

## Components
- **Naming:** Use PascalCase for component files (e.g., `Button.svelte`).
- **Structure:** 
  1. `<script>` (logic)
  2. HTML (markup)
  3. `<style>` (scoped CSS)
- **Logic:** Keep logic out of the markup. Use helper functions in the script tag for complex conditions or formatting.

## Reactive Logic (non-component)
- Use `.svelte.ts` files for shared reactive logic (e.g., stores, state machines) using runes.

## Snippets
- Use `{#snippet name()}` for reusable markup within a component.
- Use `{@render name()}` to execute a snippet.
