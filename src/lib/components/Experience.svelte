<script lang="ts">
	import SectionHeading from './SectionHeading.svelte';

	const jobs = [
		{
			company: 'Geofinity Solutions Pvt. Ltd.',
			date: 'Jan 2025 - Present',
			points: [
				'Built enterprise event management platform for 5,000+ users with payment processing',
				'Led migration from PHP to Laravel/Django stack, achieving 60% performance improvement',
				'Implemented AWS infrastructure and CI/CD pipelines, reducing deployment time by 87%'
			]
		},
		{
			company: 'The Value Crew',
			date: 'Oct 2023 - Jul 2024',
			points: [
				'Developed government portal using PHP/Laravel with 95% accessibility compliance',
				'Enhanced WordPress platform performance, increasing organic traffic by 50%',
				'Built ChatGPT prompt-sharing platform and quotation automation system'
			]
		},
		{
			company: 'Nepal Health Corps',
			date: 'Oct 2022 - Oct 2023',
			points: [
				'Designed and deployed comprehensive website architecture for healthcare organization',
				'Implemented SEO strategies, boosting website traffic by 35%',
				'Optimized performance and maintained 99.9% uptime'
			]
		}
	];

	const skills = ['html', 'css', 'sass', 'tailwind', 'javascript', 'typescript', 'react', 'redux', 'nodejs', 'express', 'nestjs', 'nextjs', 'php', 'wordpress', 'laravel', 'python', 'flask', 'django', 'java', 'mongodb', 'postgresql', 'mysql', 'git', 'linux', 'windows', 'nix', 'bash', 'powershell', 'go', 'rust', 'tauri', 'docker', 'kubernetes', 'prometheus', 'grafana', 'aws', 'azure'];
</script>

{#snippet middle()}
	<div class="timeline-middle">
		<div class="timeline-circle"></div>
	</div>
{/snippet}

<section id="experience">
	<SectionHeading title="Experience" />
	<div class="timeline">
		<!-- Entries alternate between the left and right side of the timeline -->
		{#each jobs as job, i (job.company)}
			{#if i % 2 === 1}
				<div class="timeline-empty"></div>
				{@render middle()}
			{/if}
			<div class="timeline-component timeline-content">
				<h3 class="timeline__heading">{job.company}</h3>
				<small class="timeline__date">{job.date}</small>
				<div class="timeline__description">
					<ul>
						{#each job.points as point (point)}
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
	<div class="skills">
		<h3 class="section__inner-heading">Tools I Use</h3>
			<div class="skills__list">
				{#each skills as skill (skill)}
					<img src="https://skillicons.dev/icons?i={skill}" alt={skill} title={skill} width="48" height="48" loading="lazy" />
				{/each}
			</div>
	</div>
</section>
