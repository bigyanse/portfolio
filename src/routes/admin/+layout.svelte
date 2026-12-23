<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import '../../lib/styles/admin.css';

	let { data, children } = $props();
	let path = $derived(page.url.pathname);

	// The sidebar on a small screen; a wide screen always shows it
	let open = $state(false);
	afterNavigate(() => {
		open = false;
	});
</script>

<svelte:window
	onkeydown={(event) => {
		if (event.key === 'Escape') open = false;
	}}
/>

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
		<div class="topbar">
			<button type="button" class="topbar__toggle" aria-label="Menu" aria-expanded={open} aria-controls="sidebar" onclick={() => (open = !open)}>
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
					<path d="M4 7h16M4 12h16M4 17h16" />
				</svg>
			</button>
			<a class="sidebar__brand" href="/admin">Bigyan Dahal <span>Admin</span></a>
		</div>
		{#if open}
			<button type="button" class="backdrop" aria-label="Close menu" onclick={() => (open = false)}></button>
		{/if}
		<aside id="sidebar" class={['sidebar', open && 'sidebar--open']}>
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
				<a href="/admin/home" aria-current={path.startsWith('/admin/home') ? 'page' : undefined}>Home page</a>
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
