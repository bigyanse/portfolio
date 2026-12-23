<script lang="ts">
	import Blog from '../lib/components/Blog.svelte';
	import Experience from '../lib/components/Experience.svelte';
	import Projects from '../lib/components/Projects.svelte';
	import SectionHeading from '../lib/components/SectionHeading.svelte';

	let { data } = $props();
</script>

<svelte:head>
  <link rel="preload" href="/assets/img/starry_sky.webp" as="image" fetchpriority="high" />
  <title>Bigyan Dahal | Software Engineer</title>

  <meta name="description"
    content="Bigyan Dahal is a software engineer, founder of Computer Science World and Linux Users Nepal, am a tech enthusiast and a Software/Computer Engineer." />
  <meta name="keywords"
    content="bigyan, dahal, bigyanse, iambigyandahal, mebigyan01, mebigyan1, bigyan, dahal, bigyan dahal, bigyan d, b dahal, computer science, computer, computer engineering, engineer, computer engineer, science, web developer, web development, software engineer, software, web developer nepal, software engineer nepal, computer engineer nepal, computer science world, fullstack developer, backend developer, frontend developer, frontend, backend, fullstack" />
  <link rel="canonical" href="http://bigyandahal.com" />

  <meta itemprop="name" content="Bigyan Dahal | Software Engineer" />
  <meta itemprop="description"
    content="Bigyan Dahal is a software engineer, founder of Computer Science World and Linux Users Nepal, am a tech enthusiast and a Software/Computer Engineer." />
  <meta itemprop="image" content="/assets/img/logo.png" />

  <!-- Open Graph Tags -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://bigyandahal.com" />
  <meta property="og:site_name" content="Bigyan Dahal" />
  <meta property="og:title" content="Bigyan Dahal | Software Engineer" />
  <meta property="og:description"
    content="Bigyan Dahal is a software engineer, founder of Computer Science World and Linux Users Nepal, am a tech enthusiast and a Software/Computer Engineer." />
  <meta property="og:image" content="/assets/img/logo.png" />
  <meta property="og:image:type" content="image/jpg" />
  <meta property="og:locale" content="en_US" />
  <!-- /Open Graph Tags -->

  <!-- Twitter Meta Tags -->
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:url" content="https://bigyandahal.com" />
  <meta name="twitter:site" content="Bigyan Dahal" />
  <meta name="twitter:title" content="Bigyan Dahal | Software Engineer" />
  <meta name="twitter:description"
    content="Bigyan Dahal is a software engineer, founder of Computer Science World and Linux Users Nepal, am a tech enthusiast and a Software/Computer Engineer." />
  <meta name="twitter:image:src" content="/assets/img/logo.png" />
  <!-- /Twitter Meta Tags -->
</svelte:head>

	<section id="hero" class="hero">
	<h1 class="hero__heading">Hi, I'm Bigyan</h1>
	<p class="hero__designation">Software Engineer</p>
	<div class="hero__actions">
		<a class="button" target="_blank" href="/assets/file/Bigyan_Dahal_Résumé.pdf">Résumé</a>
		<a class="button button--ghost" href="/blog">Read the blog</a>
	</div>
</section>
<section id="about">
		<SectionHeading title="About" />
		<div class="about">
			<img class="about__logo" src="/assets/img/logo-png.webp" width="140" height="140" alt="Bigyan Dahal"
				loading="lazy" />
			<div class="about__description">
				Bigyan Dahal is a <span class="about__highlight">software engineer</span> with <span
					class="about__highlight">over two years</span> of industry experience. Throughout his career, he has worked
				with diverse clients and teams, focusing on, but not limited to <span class="about__highlight">web
					development</span>. He is aspiring toward a career that will allow him to challenge his skills and
				creativity.</div>
		</div>
	</section>
	<Experience />
	<Projects />
	<Blog posts={data.posts} />
	<section id="contact">
		<SectionHeading title="Contact" />
		<div class="contact">
			<form class="form">
				<input type="text" name="name" autocomplete="name" placeholder="Name" aria-label="Name" />
				<input type="email" name="email" autocomplete="email" placeholder="Email" aria-label="Email" />
				<textarea name="message" placeholder="Message" aria-label="Message"></textarea>
				<button class="button">Send message</button>
			</form>
		</div>
	</section>
