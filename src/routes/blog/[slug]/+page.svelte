<script lang="ts">
	import Comments from '../../../lib/components/Comments.svelte';
	import PostActions from '../../../lib/components/PostActions.svelte';
	import PostList from '../../../lib/components/PostList.svelte';
	import SectionHeading from '../../../lib/components/SectionHeading.svelte';
	import Tags from '../../../lib/components/Tags.svelte';
	import { formatMonth } from '../../../lib/date';

	let { data, form } = $props();
	let post = $derived(data.post);
</script>

<svelte:head>
	<title>{post.title} | Bigyan Dahal</title>
	<meta name="description" content={post.brief} />
	<link rel="canonical" href="https://bigyandahal.com/blog/{post.slug}" />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={post.title} />
	<meta property="og:description" content={post.brief} />
	{#if post.coverImage}
		<!-- social sites need the full address -->
		<meta property="og:image" content={new URL(post.coverImage, 'https://bigyandahal.com').href} />
	{/if}
</svelte:head>

<article class="post">
	<a class="post__back" href="/blog">← All posts</a>
	<header class="post__header">
		<h1>{post.title}</h1>
		<p class="meta">
			{post.publishedAt ? `${formatMonth(post.publishedAt)} · ` : ''}{data.minutes} min read
		</p>
		<Tags tags={post.tags} />
	</header>
	{#if post.coverImage}
		<img class="post__cover" src={post.coverImage} alt="" />
	{/if}
	<div class="prose">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html data.html}
	</div>
	{#key post.id}
		<PostActions likes={data.likes} url="https://bigyandahal.com/blog/{post.slug}" title={post.title} />
		<Comments comments={data.comments} result={form} />
	{/key}
</article>

{#if data.related.length}
	<section>
		<SectionHeading title="More posts" />
		<PostList posts={data.related} />
	</section>
{/if}
