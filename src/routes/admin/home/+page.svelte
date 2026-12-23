<script lang="ts">
	import { enhance } from '$app/forms';
	import { fromAction } from 'svelte/attachments';
	import { SECTION_NAMES } from '../../../lib/content';

	let { data } = $props();
</script>

<header class="admin__header">
	<h1>Home page</h1>
	<a href="/">View site</a>
</header>

{#snippet fixed(key: 'site' | 'hero', about: string)}
	<li class="card section-row">
		<p><strong>{SECTION_NAMES[key]}</strong> <span class="meta">{about}</span></p>
		<a class="chip" href="/admin/home/{key}">Edit</a>
	</li>
{/snippet}

<ul class="rows">
	{@render fixed('site', 'Name, description and social links')}
	{@render fixed('hero', 'Always first')}
	{#each data.placements as { key, visible }, i (key)}
		<li class="card section-row">
			<p>
				<strong>{SECTION_NAMES[key]}</strong>
				{#if !visible}<span class="badge badge--draft">Hidden</span>{/if}
			</p>
			<form class="row__actions" method="POST" {@attach fromAction(enhance)}>
				<input type="hidden" name="key" value={key} />
				<button class="chip" formaction="?/move" name="step" value="-1" disabled={i === 0} aria-label="Move {SECTION_NAMES[key]} up">↑</button>
				<button class="chip" formaction="?/move" name="step" value="1" disabled={i === data.placements.length - 1} aria-label="Move {SECTION_NAMES[key]} down">↓</button>
				<button class="chip" formaction="?/toggle" name="visible" value={String(!visible)}>{visible ? 'Hide' : 'Show'}</button>
				<a class="chip" href="/admin/home/{key}">Edit</a>
			</form>
		</li>
	{/each}
</ul>
