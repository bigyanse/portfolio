<script lang="ts">
	import { page } from '$app/state';

	let { data } = $props();

	const formatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });
	const tabs = [
		['', 'All'],
		['published', 'Published'],
		['draft', 'Drafts']
	];

	let tab = $derived(page.url.searchParams.get('status') ?? '');
	let shown = $derived(data.posts.filter((post) => !tab || post.status === tab));
	let published = $derived(data.posts.filter((post) => post.status === 'published').length);
</script>

<header class="admin__header">
	<h1>Posts</h1>
	<a class="button" href="/admin/posts/new">New post</a>
</header>

<dl class="stats">
	<div class="card"><dt>Published</dt><dd>{published}</dd></div>
	<div class="card"><dt>Drafts</dt><dd>{data.posts.length - published}</dd></div>
	<a class="card" href="/admin/comments"><dt>Comments waiting</dt><dd>{data.waiting}</dd></a>
</dl>

<nav class="tabs" aria-label="Filter posts">
	{#each tabs as [value, label] (value)}
		<a href={value ? `/admin?status=${value}` : '/admin'} aria-current={tab === value ? 'page' : undefined}>{label}</a>
	{/each}
</nav>

<table class="card table">
	<thead>
		<tr><th>Title</th><th>Status</th><th>Edited</th><th><span class="sr-only">Actions</span></th></tr>
	</thead>
	<tbody>
		{#each shown as post (post.id)}
			<tr>
				<td class="table__title"><a href="/admin/posts/{post.id}">{post.title}</a></td>
				<td><span class={['badge', `badge--${post.status}`]}>{post.status === 'published' ? 'Published' : 'Draft'}</span></td>
				<td class="meta">{formatter.format(post.updatedAt)}</td>
				<td class="table__actions">
					{#if post.status === 'published'}
						<a href="/blog/{post.slug}">View</a>
					{/if}
					<a href="/admin/posts/{post.id}">Edit</a>
				</td>
			</tr>
		{:else}
			<tr><td colspan="4" class="meta">No posts here.</td></tr>
		{/each}
	</tbody>
</table>
