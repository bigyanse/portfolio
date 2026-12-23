<script lang="ts">
	import { formatMonth } from '../date';
	import type { PostSummary } from '../server/blog';

	let { posts, level = 3 }: { posts: PostSummary[]; level?: 2 | 3 } = $props();
</script>

<ul class="posts">
	{#each posts as post (post.slug)}
		<li>
			<a class="card post-card" href="/blog/{post.slug}">
				{#if post.coverImage}
					<img src={post.coverImage} alt="" width="192" height="128" loading="lazy" />
				{/if}
				<div class="post-card__body">
					{#if post.publishedAt}
						<small class="meta">{formatMonth(post.publishedAt)}</small>
					{/if}
					<svelte:element this={`h${level}`} class="post-card__title line-clamp-2">{post.title}</svelte:element>
					<p class="post-card__excerpt line-clamp-2">{post.brief}</p>
				</div>
			</a>
		</li>
	{:else}
		<li class="meta">No posts yet.</li>
	{/each}
</ul>
