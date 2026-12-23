<script lang="ts">
	import MarkdownEditor from '../../../../lib/components/MarkdownEditor.svelte';

	let { data, form } = $props();

	// After a failed save, show what was typed rather than what is stored
	let input = $derived(form?.input ?? data.input);
	// Follows the field as it is typed in, for the preview
	let cover = $derived(input.coverImage);
</script>

<header class="admin__header">
	<h1>{data.id ? 'Edit post' : 'New post'}</h1>
	<a href="/admin">← All posts</a>
</header>

<p class="status" role="status">
	{#if form?.message}
		{form.message}
	{:else if data.saved}
		Saved.
		{#if input.status === 'published'}<a href="/blog/{input.slug}">View post</a>{/if}
	{/if}
</p>

{#key data.id}
	<form class="form editor" method="POST" action="?/save">
		<div class="editor__main">
			<label>Title <input class="editor__title" name="title" required value={input.title} /></label>
			<MarkdownEditor name="content" value={input.content} />
		</div>
		<div class="editor__side">
			<section class="card panel">
				<h2>Publish</h2>
				<label>
					Status
					<select name="status" value={input.status}>
						<option value="draft">Draft</option>
						<option value="published">Published</option>
					</select>
				</label>
				<button class="button">Save</button>
			</section>
			<section class="card panel">
				<h2>Details</h2>
				<label>Slug <input name="slug" placeholder="Made from the title" value={input.slug} /></label>
				<label>Summary <textarea name="brief" rows="3" placeholder="Taken from the first paragraph" value={input.brief}></textarea></label>
				<label>Tags, separated by commas <input name="tags" value={input.tags} /></label>
			</section>
			<section class="card panel">
				<h2>Cover</h2>
				<label>Image URL <input name="coverImage" bind:value={cover} /></label>
				{#if cover}
					<img class="editor__cover" src={cover} alt="Cover preview" />
				{/if}
			</section>
			{#if data.id}
				<details class="card panel danger">
					<summary>Delete this post</summary>
					<p>This also removes its likes and comments, and cannot be undone.</p>
					<button class="chip" form="delete">Delete permanently</button>
				</details>
			{/if}
		</div>
	</form>
{/key}

<form id="delete" method="POST" action="?/delete"></form>
