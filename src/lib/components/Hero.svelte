<script lang="ts">
	import type { Content } from '../content';

	let { content }: { content: Content['hero'] } = $props();
</script>

<section id="hero" class="hero">
	<h1 class="hero__heading">{content.heading}</h1>
	<p class="hero__designation">{content.designation}</p>
	<div class="hero__actions">
		{#if content.resume}
			<a class="button" target="_blank" href={content.resume}>Résumé</a>
		{/if}
		<a class="button button--ghost" href="/blog">Read the blog</a>
	</div>
</section>
