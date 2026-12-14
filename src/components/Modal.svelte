<script lang="ts">
  import { t } from "../lib/i18n.svelte";
  import type { Snippet } from "svelte";
  import Icon from "./Icon.svelte";
  import { editors } from "../lib/editor/registry";

  // `top`: the window stays at the top of the screen instead of the middle, for
  // a window whose content grows (search results): it does not jump when they arrive.
  let { title, onclose, width = 640, top = false, children, footer }: { title: string; onclose: () => void; width?: number; top?: boolean; children: Snippet; footer?: Snippet } = $props();

  // The window takes the focus (its [autofocus] field, or itself): otherwise the keys
  // went on to the note behind it (Ctrl+, from a note) or to the ribbon, and the editor's
  // formatting bar stayed over the window. On closing, the focus goes back where it was.
  let modalEl = $state<HTMLDivElement>();
  $effect(() => {
    const el = modalEl;
    if (!el) return;
    const opener = document.activeElement as HTMLElement | null;
    if (!el.contains(document.activeElement)) (el.querySelector<HTMLElement>("[autofocus]") ?? el).focus({ preventScroll: true });
    return () => {
      const now = document.activeElement;
      // Something else took the focus meanwhile (another window): left alone.
      if (now && now !== document.body && !el.contains(now)) return;
      if (opener?.isConnected && opener !== document.body && opener.offsetParent !== null) opener.focus({ preventScroll: true });
      // Opened from a menu (its entry is gone): back to the note.
      else
        setTimeout(() => {
          if (!document.activeElement || document.activeElement === document.body) editors.active()?.focus();
        }, 0);
    };
  });
</script>

<svelte:window onkeydown={(e) => e.key === "Escape" && onclose()} />

<div class="backdrop" class:top role="presentation" onmousedown={onclose}>
  <div class="modal" bind:this={modalEl} role="dialog" aria-modal="true" aria-label={title} tabindex="-1" style:width="min({width}px, 94vw)" onmousedown={(e) => e.stopPropagation()}>
    <header>
      <h2 title={title.length > 90 ? title : undefined}>{title}</h2>
      <button class="icon-btn" aria-label={t("Fermer")} onclick={onclose}><Icon name="x" /></button>
    </header>
    <div class="body">{@render children()}</div>
    {#if footer}<footer>{@render footer()}</footer>{/if}
  </div>
</div>

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 150;
    background: rgb(20 15 30 / 24%);
    display: grid;
    place-items: center;
  }
  .backdrop.top {
    align-items: start;
    padding-top: 7vh;
  }
  .modal {
    max-height: 86vh;
    background: var(--bg-raised);
    border: 1px solid var(--line);
    border-radius: var(--radius-l);
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  /* Focused only to receive the keys: no ring around the whole window. */
  .modal:focus {
    outline: none;
  }
  header {
    display: flex;
    align-items: center;
    padding: 14px 14px 10px 20px;
    border-bottom: 1px solid var(--line);
  }
  h2 {
    flex: 1;
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    /* A very long title (a document's) stays on two lines. */
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .body {
    overflow: auto;
    flex: 1;
    min-height: 0;
  }
  footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--line);
  }
</style>
