<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { fromAction } from 'svelte/attachments';

	let { data } = $props();

	const formatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

	let tab = $derived(page.url.searchParams.get('status') === 'approved' ? 'approved' : 'waiting');
	let shown = $derived(data.comments.filter((comment) => comment.approved === (tab === 'approved')));
</script>

<header class="admin__header">
	<h1>Comments</h1>
</header>

<nav class="tabs" aria-label="Filter comments">
	<a href="/admin/comments" aria-current={tab === 'waiting' ? 'page' : undefined}>Waiting ({data.waiting})</a>
	<a href="/admin/comments?status=approved" aria-current={tab === 'approved' ? 'page' : undefined}>
		Approved ({data.comments.length - data.waiting})
	</a>
</nav>

<ul class="rows">
	{#each shown as comment (comment.id)}
		<li class="card row">
			<p>
				<strong>{comment.name}</strong>
				<span class="meta">on <a href="/blog/{comment.slug}">{comment.title}</a> · {formatter.format(comment.createdAt)}</span>
			</p>
			<p class="comment__body">{comment.body}</p>
			<!-- the status in the action keeps the same tab open afterwards -->
			<form class="row__actions" method="POST" {@attach fromAction(enhance)}>
				<input type="hidden" name="id" value={comment.id} />
				{#if !comment.approved}
					<button class="chip chip--active" formaction="?/approve&status={tab}">Approve</button>
				{/if}
				<button class="chip" formaction="?/delete&status={tab}">Delete</button>
			</form>
		</li>
	{:else}
		<li class="meta">{tab === 'approved' ? 'No approved comments.' : 'No comments are waiting.'}</li>
	{/each}
</ul>
