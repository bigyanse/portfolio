<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import ContactForm from './ContactForm.svelte';
	import SectionHeading from './SectionHeading.svelte';

	let { heading, result }: { heading: string; result: ComponentProps<typeof ContactForm>['result'] } = $props();
</script>

<section id="contact">
	<SectionHeading title={heading} />
	<div class="contact">
		<ContactForm {result} />
	</div>
</section>
