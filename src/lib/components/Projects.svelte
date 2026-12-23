<script lang="ts">
	import SectionHeading from './SectionHeading.svelte';

	const projects = [
		{ name: 'Passman', alt: 'Passman', image: 'passman', url: 'https://github.com/bigyanse/passman' },
		{ name: 'LMS', alt: 'Library Management System', image: 'lms', url: 'https://github.com/bigyanse/lms-frontend' },
		{ name: 'Moard', alt: 'Moard', image: 'moard', url: 'https://github.com/bigyanse/moard' },
		{ name: 'SamacharAPI', alt: 'SamacharAPI', image: 'samacharapi' },
		{ name: 'Lesdo', alt: 'Todo App', image: 'todoapp', url: 'https://lesdo.netlify.app' },
		{ name: 'Sweneht', alt: 'Sweneht', image: 'sweneht', url: 'https://sweneht.netlify.app' }
	];
</script>

<section id="projects">
	<SectionHeading title="Projects" />
	<div class="projects">
		{#each projects as project (project.name)}
			<!-- a project without an address is shown, but is not a link -->
			<svelte:element
				this={project.url ? 'a' : 'div'}
				href={project.url}
				target={project.url ? '_blank' : undefined}
				rel={project.url ? 'noopener' : undefined}
				class="project"
			>
				<div>
					<img src="/assets/img/{project.image}.webp" alt={project.alt} width="250" height="200" loading="lazy" />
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
