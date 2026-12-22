<script lang="ts">
	import type { Post } from '../server/blog';

	let { posts }: { posts: Post[] } = $props();

	// Fixed time zone so the server and the browser format the same month
	const formatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
</script>

<section id="blog">
	<h2 class="section__heading">Blog</h2>
	<div class="blog__posts">
		{#each posts as post (post.url)}
			<a target="_blank" href={post.url}>
				<div class="blog__post">
					{#if post.coverImage}
						<img src={post.coverImage.url} alt={post.title} loading="lazy" />
					{/if}
					<div class="blog__post-info">
						<div class="blog__post-info-meta">
							<h3 class="line-clamp-2">{post.title}</h3>
							<small>{formatter.format(new Date(post.publishedAt))}</small>
						</div>
						<div class="blog__post-info-excerpt line-clamp-2">{post.brief}</div>
					</div>
				</div>
			</a>
		{:else}
			<div class="loader__container">
				<div class="loader"></div>
			</div>
		{/each}
	</div>
</section>
