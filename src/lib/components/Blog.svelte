<script lang="ts">
	import type { PostSummary } from '../server/blog';
	import PostList from './PostList.svelte';
	import SectionHeading from './SectionHeading.svelte';

	let { posts }: { posts: PostSummary[] } = $props();
</script>

<section id="blog">
	<SectionHeading title="Blog">
		{#snippet action()}
			{#if posts.length}
				<a href="/blog">All posts →</a>
			{/if}
		{/snippet}
	</SectionHeading>
	<PostList {posts} />
</section>
