<script lang="ts">
	import type { Content } from '../content';
	import SectionHeading from './SectionHeading.svelte';

	let { content }: { content: Content['experience'] } = $props();
</script>

{#snippet middle()}
	<div class="timeline-middle">
		<div class="timeline-circle"></div>
	</div>
{/snippet}

<section id="experience">
	<SectionHeading title={content.heading} />
	<div class="timeline">
		<!-- Entries alternate between the left and right side of the timeline -->
		{#each content.jobs as job, i (i)}
			{#if i % 2 === 1}
				<div class="timeline-empty"></div>
				{@render middle()}
			{/if}
			<div class="timeline-component timeline-content">
				<h3 class="timeline__heading">{job.company}</h3>
				<small class="timeline__date">{job.date}</small>
				<div class="timeline__description">
					<ul>
						{#each job.points as point, j (j)}
							<li>{point}</li>
						{/each}
					</ul>
				</div>
			</div>
			{#if i % 2 === 0}
				{@render middle()}
				<div class="timeline-empty"></div>
			{/if}
		{/each}
	</div>
	{#if content.tools.length}
		<div class="skills">
			<h3 class="section__inner-heading">{content.toolsHeading}</h3>
			<div class="skills__list">
				{#each content.tools as tool, i (i)}
					<img src="https://skillicons.dev/icons?i={encodeURIComponent(tool)}" alt={tool} title={tool} width="48" height="48" loading="lazy" />
				{/each}
			</div>
		</div>
	{/if}
</section>
