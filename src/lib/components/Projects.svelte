<script lang="ts">
	import type { Content } from '../content';
	import SectionHeading from './SectionHeading.svelte';

	let { content }: { content: Content['projects'] } = $props();
</script>

<section id="projects">
	<SectionHeading title={content.heading} />
	<div class="projects">
		{#each content.items as project, i (i)}
			<!-- a project without an address is shown, but is not a link -->
			<svelte:element
				this={project.url ? 'a' : 'div'}
				href={project.url || undefined}
				target={project.url ? '_blank' : undefined}
				rel={project.url ? 'noopener' : undefined}
				class="project"
			>
				<div>
					<img src={project.image} alt={project.alt || project.name} width="250" height="200" loading="lazy" />
					<div class="project__info">
						<span>{project.name}</span>
						{#if project.url}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
							/>
						</svg>
						{/if}
					</div>
				</div>
			</svelte:element>
		{/each}
	</div>
</section>
