<script lang="ts">
	import { page } from '$app/state';
	import Footer from '../lib/components/Footer.svelte';
	import Header from '../lib/components/Header.svelte';
	import '../lib/styles/main.css';

	let { data, children } = $props();

	// The admin panel brings its own layout
	let admin = $derived(page.route.id?.startsWith('/admin'));
</script>

{#if admin}
	{@render children()}
{:else}
	<a class="skip-link" href="#content">Skip to content</a>
	<Header name={data.content.site.name} content={data.content} placements={data.placements} />
	<main id="content" class="container main">
		{@render children()}
	</main>
	<Footer site={data.content.site} />
{/if}
