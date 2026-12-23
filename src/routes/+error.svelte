<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} | Bigyan Dahal</title>
</svelte:head>

<section class="notice">
	<h1>{page.status}</h1>
	<p>{page.status === 404 ? "This page doesn't exist." : 'Something went wrong. Please try again later.'}</p>
	<a class="button" href="/">Back to home</a>
</section>
