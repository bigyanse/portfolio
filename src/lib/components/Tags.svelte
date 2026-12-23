<script lang="ts">
	let { tags }: { tags: string[] } = $props();
</script>

{#if tags.length}
	<ul class="tags">
		{#each tags as tag (tag)}
			<li><a href="/blog?tag={encodeURIComponent(tag)}">{tag}</a></li>
		{/each}
	</ul>
{/if}
