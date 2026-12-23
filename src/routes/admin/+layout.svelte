<script lang="ts">
	import { page } from '$app/state';
	import '../../lib/styles/admin.css';

	let { data, children } = $props();
	let path = $derived(page.url.pathname);
</script>

<svelte:head>
	<title>Admin | Bigyan Dahal</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if path === '/admin/login'}
	<main class="admin admin--centered">
		{@render children()}
	</main>
{:else}
	<div class="admin admin--shell">
		<aside class="sidebar">
			<a class="sidebar__brand" href="/admin">Bigyan Dahal <span>Admin</span></a>
			<nav class="sidebar__nav" aria-label="Admin">
				<a href="/admin" aria-current={path === '/admin' || path.startsWith('/admin/posts') ? 'page' : undefined}>Posts</a>
				<a href="/admin/comments" aria-current={path === '/admin/comments' ? 'page' : undefined}>
					Comments
					{#if data.waiting}
						<span class="count" title="Waiting for approval">{data.waiting}</span>
					{/if}
				</a>
				<a href="/admin/messages" aria-current={path === '/admin/messages' ? 'page' : undefined}>
					Messages
					{#if data.unread}
						<span class="count" title="Unread">{data.unread}</span>
					{/if}
				</a>
			</nav>
			<div class="sidebar__foot">
				<a href="/">View site</a>
				<form method="POST" action="/admin/login?/logout">
					<button>Sign out</button>
				</form>
			</div>
		</aside>
		<main class="admin__content">
			{@render children()}
		</main>
	</div>
{/if}
