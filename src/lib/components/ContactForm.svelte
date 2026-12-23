<script lang="ts">
	import { enhance } from '$app/forms';
	import { fromAction } from 'svelte/attachments';

	type Result = { sent?: boolean; error?: string; name?: string; email?: string; message?: string } | null;

	let { result }: { result: Result } = $props();
</script>

<form class="form" method="POST" action="?/contact#contact" {@attach fromAction(enhance)}>
	<input name="name" autocomplete="name" placeholder="Name" aria-label="Name" maxlength="60" required value={result?.name ?? ''} />
	<input type="email" name="email" autocomplete="email" placeholder="Email" aria-label="Email" maxlength="200" required value={result?.email ?? ''} />
	<textarea name="message" placeholder="Message" aria-label="Message" maxlength="4000" required value={result?.message ?? ''}></textarea>
	<input class="form__trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
	<button class="button">Send message</button>
	<p role="status">
		{#if result?.sent}
			Thanks! Your message has been sent.
		{:else if result?.error}
			{result.error}
		{/if}
	</p>
</form>
