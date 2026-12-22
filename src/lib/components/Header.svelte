<script lang="ts">
	const links = [
		['/#', 'Home'],
		['#about', 'About'],
		['#experience', 'Experience'],
		['#projects', 'Projects'],
		['#blog', 'Blog'],
		['#contact', 'Contact']
	];

	let open = $state(false);
	let nav: HTMLElement;
	let height = $state(0);
	let scrollY = $state(0);

	function closeOnOutsideClick(event: MouseEvent) {
		if (!nav.contains(event.target as Node)) open = false;
	}
</script>

<svelte:window bind:scrollY onclick={closeOnOutsideClick} />

<header class={['header', { header__borderize: scrollY > height }]} bind:offsetHeight={height}>
	<h1 class="header__brand">Bigyan Dahal</h1>
	<nav class="header__nav" bind:this={nav}>
		<button class="header__menu-btn" aria-label="Menu" aria-expanded={open} onclick={() => (open = !open)}>
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M4 5C3.44772 5 3 5.44772 3 6C3 6.55228 3.44772 7 4 7H20C20.5523 7 21 6.55228 21 6C21 5.44772 20.5523 5 20 5H4ZM7 12C7 11.4477 7.44772 11 8 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H8C7.44772 13 7 12.5523 7 12ZM13 18C13 17.4477 13.4477 17 14 17H20C20.5523 17 21 17.4477 21 18C21 18.5523 20.5523 19 20 19H14C13.4477 19 13 18.5523 13 18Z"
					fill="var(--text)"
				/>
			</svg>
		</button>
		<ul class={['header__ul', { show: open }]}>
			{#each links as [href, label] (href)}
				<li><a {href}>{label}</a></li>
			{/each}
		</ul>
	</nav>
</header>
