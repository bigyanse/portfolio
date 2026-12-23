<!-- The address of a file: typed, or filled in by uploading one -->
<script lang="ts">
	let { value = $bindable(), label, accept }: { value: string; label: string; accept: string } = $props();

	let busy = $state(false);
	let problem = $state('');

	async function upload(input: HTMLInputElement) {
		const file = input.files?.[0];
		if (!file) return;
		busy = true;
		problem = '';
		const body = new FormData();
		body.set('file', file);
		try {
			const response = await fetch('/admin/upload', { method: 'POST', body });
			const result = await response.json().catch(() => null);
			if (response.ok && result?.path) value = result.path;
			else if (response.status === 413) problem = 'The server refused the file as too large.';
			else problem = result?.message ?? 'The upload failed.';
		} catch {
			problem = 'The upload failed.';
		}
		busy = false;
		// so that the same file can be picked again
		input.value = '';
	}
</script>

<div class="file">
	<label>{label} <input bind:value placeholder="Upload a file, or paste an address" /></label>
	<label>
		Upload
		<input type="file" {accept} disabled={busy} onchange={(event) => upload(event.currentTarget)} />
	</label>
	<p class="meta" role="status">{busy ? 'Uploading…' : problem}</p>
	{#if value && accept.startsWith('image')}
		<img class="file__preview" src={value} alt="" />
	{:else if value}
		<a href={value} target="_blank" rel="noopener">Open the current file</a>
	{/if}
</div>
