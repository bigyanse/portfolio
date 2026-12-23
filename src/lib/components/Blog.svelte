<script lang="ts">
	import type { PostSummary } from '../server/blog';
	import PostList from './PostList.svelte';
	import SectionHeading from './SectionHeading.svelte';

	let { posts, heading }: { posts: PostSummary[]; heading: string } = $props();
</script>

<section id="blog">
	<SectionHeading title={heading}>
		{#snippet action()}
			{#if posts.length}
				<a href="/blog">All posts →</a>
			{/if}
		{/snippet}
	</SectionHeading>
	<PostList {posts} />
</section>
