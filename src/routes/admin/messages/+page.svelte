<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { fromAction } from 'svelte/attachments';

	let { data } = $props();

	const formatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

	let tab = $derived(page.url.searchParams.get('status') === 'read' ? 'read' : 'new');
	let shown = $derived(data.messages.filter((message) => message.read === (tab === 'read')));
</script>

<header class="admin__header">
	<h1>Messages</h1>
</header>

<nav class="tabs" aria-label="Filter messages">
	<a href="/admin/messages" aria-current={tab === 'new' ? 'page' : undefined}>New ({data.unread})</a>
	<a href="/admin/messages?status=read" aria-current={tab === 'read' ? 'page' : undefined}>
		Read ({data.messages.length - data.unread})
	</a>
</nav>

<ul class="rows">
	{#each shown as message (message.id)}
		<li class="card row">
			<p>
				<strong>{message.name}</strong>
				<span class="meta"><a href="mailto:{message.email}">{message.email}</a> · {formatter.format(message.createdAt)}</span>
			</p>
			<p class="comment__body">{message.body}</p>
			<form class="row__actions" method="POST" {@attach fromAction(enhance)}>
				<input type="hidden" name="id" value={message.id} />
				{#if !message.read}
					<button class="chip chip--active" formaction="?/read&status={tab}">Mark as read</button>
				{/if}
				<button class="chip" formaction="?/delete&status={tab}">Delete</button>
			</form>
		</li>
	{:else}
		<li class="meta">{tab === 'read' ? 'No read messages.' : 'No new messages.'}</li>
	{/each}
</ul>
