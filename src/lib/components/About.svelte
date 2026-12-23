<script lang="ts">
	import type { Content } from '../content';
	import SectionHeading from './SectionHeading.svelte';

	let { content, html, name }: { content: Content['about']; html: string; name: string } = $props();
</script>

<section id="about">
	<SectionHeading title={content.heading} />
	<div class="about">
		{#if content.image}
			<img class="about__logo" src={content.image} width="140" height="140" alt={name} loading="lazy" />
		{/if}
		<div class="about__description">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html html}
		</div>
	</div>
</section>
