<script lang="ts">
	import { enhance } from '$app/forms';
	import { untrack } from 'svelte';
	import { fromAction } from 'svelte/attachments';
	import { LINK_KINDS, type Content, type SectionKey } from '../../content';
	import FileField from './FileField.svelte';
	import Items from './Items.svelte';

	type Result = { saved?: boolean; message?: string } | null;

	let { section, initial, result }: { section: SectionKey; initial: Content[SectionKey]; result: Result } = $props();

	const IMAGES = 'image/png,image/jpeg,image/webp';

	// Holds what is being typed; a later load does not overwrite it
	const start = untrack(() => $state.snapshot(initial)) as Content[SectionKey];
	const value = $state(start);

	// The section says which shape the value has; these are the same object
	const site = value as Content['site'];
	const hero = value as Content['hero'];
	const about = value as Content['about'];
	const experience = value as Content['experience'];
	const projects = value as Content['projects'];
	const headed = value as { heading: string };

	const lines = (text: string) => text.split('\n');

	// Keeps the form as it is after saving
	const submit = () => async ({ update }: { update: (options: { reset: boolean }) => Promise<void> }) =>
		update({ reset: false });
</script>

<p class="status" role="status">
	{#if result?.message}
		{result.message}
	{:else if result?.saved}
		Saved. <a href="/">View site</a>
	{/if}
</p>

<form class="form section-editor" method="POST" {@attach fromAction(enhance, () => submit)}>
	<input type="hidden" name="data" value={JSON.stringify(value)} />

	{#if section === 'site'}
		<label>Name <input bind:value={site.name} required /></label>
		<label>Description, for search engines <textarea rows="3" bind:value={site.description} required></textarea></label>
		<h2>Social links</h2>
		<Items bind:items={site.links} noun="Link" create={() => ({ kind: 'link' as const, url: '' })}>
			{#snippet row(link)}
				<label>
					Icon
					<select bind:value={link.kind}>
						{#each LINK_KINDS as kind (kind)}
							<option value={kind}>{kind}</option>
						{/each}
					</select>
				</label>
				<label>Address <input bind:value={link.url} placeholder="https://" /></label>
			{/snippet}
		</Items>
	{:else if section === 'hero'}
		<label>Heading <input bind:value={hero.heading} required /></label>
		<label>Designation <input bind:value={hero.designation} required /></label>
		<FileField bind:value={hero.resume} label="Résumé (leave empty to hide the button)" accept="application/pdf" />
	{:else}
		<label>Section heading <input bind:value={headed.heading} required /></label>
	{/if}

	{#if section === 'about'}
		<label>Text, in Markdown. **Bold** is highlighted. <textarea rows="8" bind:value={about.text} required></textarea></label>
		<FileField bind:value={about.image} label="Image" accept={IMAGES} />
	{:else if section === 'experience'}
		<h2>Jobs</h2>
		<Items bind:items={experience.jobs} noun="Job" create={() => ({ company: '', date: '', points: [] })}>
			{#snippet row(job)}
				<label>Company <input bind:value={job.company} /></label>
				<label>Dates <input bind:value={job.date} /></label>
				<label>
					Points, one per line
					<textarea rows="5" value={job.points.join('\n')} oninput={(event) => (job.points = lines(event.currentTarget.value))}></textarea>
				</label>
			{/snippet}
		</Items>
		<h2>Tools</h2>
		<label>Tools heading <input bind:value={experience.toolsHeading} required /></label>
		<label>
			Icon names from skillicons.dev, separated by commas
			<textarea
				rows="4"
				value={experience.tools.join(', ')}
				onchange={(event) => (experience.tools = event.currentTarget.value.split(',').map((tool) => tool.trim()).filter(Boolean))}
			></textarea>
		</label>
	{:else if section === 'projects'}
		<Items bind:items={projects.items} noun="Project" create={() => ({ name: '', image: '', alt: '', url: '' })}>
			{#snippet row(project)}
				<label>Name <input bind:value={project.name} /></label>
				<label>Link (optional) <input bind:value={project.url} placeholder="https://" /></label>
				<FileField bind:value={project.image} label="Image" accept={IMAGES} />
				<label>Image description (optional) <input bind:value={project.alt} /></label>
			{/snippet}
		</Items>
	{/if}

	<div class="section-editor__save">
		<button class="button">Save</button>
	</div>
</form>
