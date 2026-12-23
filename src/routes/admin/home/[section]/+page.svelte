<script lang="ts">
	import SectionEditor from '../../../../lib/components/admin/SectionEditor.svelte';
	import { SECTION_NAMES } from '../../../../lib/content';

	let { data, form } = $props();
</script>

<header class="admin__header">
	<h1>{SECTION_NAMES[data.key]}</h1>
	<a href="/admin/home">← Home page</a>
</header>

<!-- A new editor for each section, holding what is being typed -->
{#key data.key}
	<SectionEditor section={data.key} initial={data.content[data.key]} result={form} />
{/key}
