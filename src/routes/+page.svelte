<script lang="ts">
	import About from '../lib/components/About.svelte';
	import Blog from '../lib/components/Blog.svelte';
	import Contact from '../lib/components/Contact.svelte';
	import Experience from '../lib/components/Experience.svelte';
	import Hero from '../lib/components/Hero.svelte';
	import Projects from '../lib/components/Projects.svelte';

	let { data, form } = $props();
	let site = $derived(data.content.site);
	let title = $derived(`${site.name} | ${data.content.hero.designation}`);
</script>

<svelte:head>
  <link rel="preload" href="/assets/img/starry_sky.webp" as="image" fetchpriority="high" />
  <title>{title}</title>

  <meta name="description"
    content={site.description} />
  <meta name="keywords"
    content="bigyan, dahal, bigyanse, iambigyandahal, mebigyan01, mebigyan1, bigyan, dahal, bigyan dahal, bigyan d, b dahal, computer science, computer, computer engineering, engineer, computer engineer, science, web developer, web development, software engineer, software, web developer nepal, software engineer nepal, computer engineer nepal, computer science world, fullstack developer, backend developer, frontend developer, frontend, backend, fullstack" />
  <link rel="canonical" href="http://bigyandahal.com" />

  <meta itemprop="name" content={title} />
  <meta itemprop="description"
    content={site.description} />
  <meta itemprop="image" content="/assets/img/logo.png" />

  <!-- Open Graph Tags -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://bigyandahal.com" />
  <meta property="og:site_name" content={site.name} />
  <meta property="og:title" content={title} />
  <meta property="og:description"
    content={site.description} />
  <meta property="og:image" content="/assets/img/logo.png" />
  <meta property="og:image:type" content="image/jpg" />
  <meta property="og:locale" content="en_US" />
  <!-- /Open Graph Tags -->

  <!-- Twitter Meta Tags -->
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:url" content="https://bigyandahal.com" />
  <meta name="twitter:site" content={site.name} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description"
    content={site.description} />
  <meta name="twitter:image:src" content="/assets/img/logo.png" />
  <!-- /Twitter Meta Tags -->
</svelte:head>

<Hero content={data.content.hero} />

{#each data.placements.filter((placement) => placement.visible) as { key } (key)}
	{#if key === 'about'}
		<About content={data.content.about} html={data.aboutHtml} name={site.name} />
	{:else if key === 'experience'}
		<Experience content={data.content.experience} />
	{:else if key === 'projects'}
		<Projects content={data.content.projects} />
	{:else if key === 'blog'}
		<Blog posts={data.posts} heading={data.content.blog.heading} />
	{:else}
		<Contact heading={data.content.contact.heading} result={form} />
	{/if}
{/each}
