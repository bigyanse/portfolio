<!-- A list of things that can be added to, removed from and reordered -->
<script lang="ts" generics="T">
	import type { Snippet } from 'svelte';

	let {
		items = $bindable(),
		noun,
		create,
		row
	}: { items: T[]; noun: string; create: () => T; row: Snippet<[T]> } = $props();

	function move(i: number, step: number) {
		const next = [...items];
		[next[i], next[i + step]] = [next[i + step], next[i]];
		items = next;
	}
</script>

{#each items as item, i (item)}
	<fieldset class="card panel item">
		<legend class="sr-only">{noun} {i + 1}</legend>
		<div class="item__bar">
			<strong>{noun} {i + 1}</strong>
			<button type="button" class="chip" disabled={i === 0} aria-label="Move {noun} {i + 1} up" onclick={() => move(i, -1)}>↑</button>
			<button type="button" class="chip" disabled={i === items.length - 1} aria-label="Move {noun} {i + 1} down" onclick={() => move(i, 1)}>↓</button>
			<button type="button" class="chip" aria-label="Remove {noun} {i + 1}" onclick={() => items.splice(i, 1)}>Remove</button>
		</div>
		{@render row(item)}
	</fieldset>
{/each}
<button type="button" class="chip item__add" onclick={() => items.push(create())}>+ Add {noun.toLowerCase()}</button>
