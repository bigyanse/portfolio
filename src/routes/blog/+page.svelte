<script lang="ts">
	import PostList from '../../lib/components/PostList.svelte';
	import SectionHeading from '../../lib/components/SectionHeading.svelte';

	let { data } = $props();

	// Picking a tag keeps the search, and starts again at the first page
	function link(tag: string, page = 1) {
		const query = new URLSearchParams();
		if (tag) query.set('tag', tag);
		if (data.search) query.set('q', data.search);
		if (page > 1) query.set('page', String(page));
		return query.size ? `/blog?${query}` : '/blog';
	}
</script>

<svelte:head>
	<title>Blog | Bigyan Dahal</title>
	<meta name="description" content="Articles by Bigyan Dahal on software engineering." />
	<link rel="canonical" href="https://bigyandahal.com/blog" />
</svelte:head>

<section>
	<SectionHeading title="Blog" lead="Notes to myself that others might find useful." level={1} />
	<form class="form search" role="search" action="/blog" data-sveltekit-reset="false">
		{#if data.tag}<input type="hidden" name="tag" value={data.tag} />{/if}
		<input type="search" name="q" placeholder="Search posts" aria-label="Search posts" maxlength="100" value={data.search} />
		<button class="button">Search</button>
	</form>
	{#if data.tags.length}
		<nav class="filters" aria-label="Filter by tag">
			<a class={['chip', !data.tag && 'chip--active']} href={link('')} aria-current={!data.tag ? 'true' : undefined}>All</a>
			{#each data.tags as tag (tag.name)}
				<a class={['chip', data.tag === tag.name && 'chip--active']} href={link(tag.name)} aria-current={data.tag === tag.name ? 'true' : undefined}>
					{tag.name} <span class="meta">{tag.total}</span>
				</a>
			{/each}
		</nav>
	{/if}
	<PostList posts={data.posts} level={2} empty={data.tag || data.search ? 'No posts match.' : 'No posts yet.'} />
	{#if data.pages > 1}
		<nav class="pagination" aria-label="Pages">
			{#if data.page > 1}
				<a class="chip" rel="prev" href={link(data.tag, data.page - 1)}>← Newer</a>
			{:else}
				<span></span>
			{/if}
			<span class="meta">Page {data.page} of {data.pages}</span>
			{#if data.page < data.pages}
				<a class="chip" rel="next" href={link(data.tag, data.page + 1)}>Older →</a>
			{:else}
				<span></span>
			{/if}
		</nav>
	{/if}
</section>
