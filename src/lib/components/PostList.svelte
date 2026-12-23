<script lang="ts">
	import { formatMonth } from '../date';
	import type { PostSummary } from '../server/blog';
	import Tags from './Tags.svelte';

	let {
		posts,
		level = 3,
		empty = 'No posts yet.'
	}: { posts: PostSummary[]; level?: 2 | 3; empty?: string } = $props();
</script>

<ul class="posts">
	{#each posts as post (post.slug)}
		<!-- The title link covers the whole card; the tags sit above it -->
		<li class="card post-card">
			{#if post.coverImage}
				<img src={post.coverImage} alt="" width="192" height="128" loading="lazy" />
			{/if}
			<div class="post-card__body">
				<small class="meta">
					{post.publishedAt ? `${formatMonth(post.publishedAt)} · ` : ''}{post.minutes} min read
				</small>
				<svelte:element this={`h${level}`} class="post-card__title line-clamp-2">
					<a class="post-card__link" href="/blog/{post.slug}">{post.title}</a>
				</svelte:element>
				<p class="post-card__excerpt line-clamp-2">{post.brief}</p>
				<Tags tags={post.tags} />
			</div>
		</li>
	{:else}
		<li class="meta">{empty}</li>
	{/each}
</ul>
