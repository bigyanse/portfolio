<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		title,
		lead,
		level = 2,
		action
	}: { title: string; lead?: string; level?: 1 | 2; action?: Snippet } = $props();
</script>

<div class="section__header">
	<svelte:element this={`h${level}`} class="section__heading">{title}</svelte:element>
	{@render action?.()}
</div>
{#if lead}
	<p class="section__lead">{lead}</p>
{/if}
