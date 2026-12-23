<script lang="ts">
	import { enhance } from '$app/forms';
	import { fromAction } from 'svelte/attachments';
	import { onMount } from 'svelte';

	let { likes, url, title }: { likes: { total: number; liked: boolean }; url: string; title: string } =
		$props();

	let canShare = $state(false);
	let copied = $state(false);

	// Only known in the browser
	onMount(() => (canShare = 'share' in navigator));

	let networks = $derived([
		['X', `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`],
		['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`],
		['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`]
	]);

	async function copy() {
		await navigator.clipboard.writeText(url);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}

	// Closing the share sheet rejects the promise, which is not an error
	const share = () => navigator.share({ title, url }).catch(() => {});
</script>

<div class="actions">
	<form method="POST" action="?/like" {@attach fromAction(enhance)}>
		<button class={['chip', { 'chip--active': likes.liked }]} aria-pressed={likes.liked}>
			<span aria-hidden="true">{likes.liked ? '♥' : '♡'}</span>
			{likes.total}
			{likes.total === 1 ? 'like' : 'likes'}
		</button>
	</form>
	<div class="actions__share">
		<span class="meta">Share</span>
		{#each networks as [name, href] (name)}
			<a class="chip" {href} target="_blank" rel="noopener">{name}</a>
		{/each}
		<button class="chip" type="button" onclick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy link'}</button>
		{#if canShare}
			<button class="chip" type="button" onclick={share}>More…</button>
		{/if}
	</div>
</div>
