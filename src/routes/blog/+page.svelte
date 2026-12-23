<script lang="ts">
	import PostList from '../../lib/components/PostList.svelte';
	import SectionHeading from '../../lib/components/SectionHeading.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Blog | Bigyan Dahal</title>
	<meta name="description" content="Articles by Bigyan Dahal on software engineering." />
	<link rel="canonical" href="https://bigyandahal.com/blog" />
</svelte:head>

<section>
	<SectionHeading title="Blog" lead="Notes to myself that others might find useful." level={1} />
	<PostList posts={data.posts} level={2} />
</section>
