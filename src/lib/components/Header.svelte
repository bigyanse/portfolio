<script lang="ts">
	import { page } from '$app/state';
	import type { Content, Placement } from '../content';

	let { name, content, placements }: { name: string; content: Content; placements: Placement[] } = $props();

	// The menu follows the home page sections. The blog has a page of its own,
	// so its link stays when the section is hidden.
	let links = $derived(
		placements
			.filter((placement) => placement.visible || placement.key === 'blog')
			.map(({ key }) => [key === 'blog' ? '/blog' : `/#${key}`, content[key].heading])
	);

	let open = $state(false);
	let header: HTMLElement;
	let scrollY = $state(0);

	const current = (href: string) =>
		href === '/blog' && page.url.pathname.startsWith('/blog') ? 'page' : undefined;
</script>

<svelte:window
	bind:scrollY
	onclick={(event) => {
		if (!header.contains(event.target as Node)) open = false;
	}}
	onkeydown={(event) => {
		if (event.key === 'Escape') open = false;
	}}
/>

<header class={['header', { 'header--scrolled': scrollY > 0 }]} bind:this={header}>
	<div class="container header__inner">
		<a class="header__brand" href="/">{name}</a>
		<button class="header__toggle" aria-label="Menu" aria-expanded={open} aria-controls="nav" onclick={() => (open = !open)}>
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
				<path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
			</svg>
		</button>
		<nav id="nav" class={['header__nav', { 'header__nav--open': open }]} aria-label="Main">
			{#each links as [href, label] (href)}
				<a {href} aria-current={current(href)} onclick={() => (open = false)}>{label}</a>
			{/each}
		</nav>
	</div>
</header>
