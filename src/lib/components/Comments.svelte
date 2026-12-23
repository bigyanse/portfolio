<script lang="ts">
	import { enhance } from '$app/forms';
	import { fromAction } from 'svelte/attachments';

	type Comment = { id: number; name: string; body: string; createdAt: Date };
	type Result = { sent?: boolean; message?: string; name?: string; body?: string } | null;

	let { comments, result }: { comments: Comment[]; result: Result } = $props();

	// Fixed time zone so the server and the browser format the same day
	const formatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });
</script>

<section class="comments" id="comments">
	<h2>Comments{comments.length ? ` (${comments.length})` : ''}</h2>

	{#each comments as comment (comment.id)}
		<article class="card comment">
			<p><strong>{comment.name}</strong> <span class="meta">{formatter.format(comment.createdAt)}</span></p>
			<p class="comment__body">{comment.body}</p>
		</article>
	{:else}
		<p class="meta">No comments yet.</p>
	{/each}

	<form class="form" method="POST" action="?/comment" {@attach fromAction(enhance)}>
		<input name="name" placeholder="Name" aria-label="Name" autocomplete="name" maxlength="60" required value={result?.name ?? ''} />
		<textarea name="body" placeholder="Write a comment" aria-label="Comment" maxlength="2000" required value={result?.body ?? ''}></textarea>
		<input class="form__trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
		<button class="button">Post comment</button>
		<p role="status">
			{#if result?.sent}
				Thanks! Your comment will appear once it is approved.
			{:else if result?.message}
				{result.message}
			{/if}
		</p>
	</form>
</section>
