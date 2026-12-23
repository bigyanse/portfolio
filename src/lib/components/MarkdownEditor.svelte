<script lang="ts">
	let { name, value }: { name: string; value: string } = $props();

	// Follows what is typed, and resets when another value is passed in
	let text = $derived(value);
	let area: HTMLTextAreaElement;
	// null while writing
	let preview = $state<string | null>(null);
	// Escape lets the next Tab leave the field, so the keyboard is never trapped
	let leaving = false;

	let words = $derived(text.split(/\s+/).filter(Boolean).length);

	// Going through the browser's own editing command keeps undo working
	function replace(start: number, end: number, insert: string, from?: number, to = from) {
		area.focus();
		area.setSelectionRange(start, end);
		if (!document.execCommand(insert ? 'insertText' : 'delete', false, insert)) {
			area.setRangeText(insert, start, end, 'end');
			area.dispatchEvent(new Event('input'));
		}
		if (from !== undefined) area.setSelectionRange(from, to!);
	}

	// Puts markers around the selection, or takes them away again
	function wrap(before: string, after = before) {
		const { selectionStart: start, selectionEnd: end } = area;
		const selected = area.value.slice(start, end);
		if (area.value.slice(start - before.length, start) === before && area.value.startsWith(after, end)) {
			const from = start - before.length;
			replace(from, end + after.length, selected, from, from + selected.length);
		} else {
			replace(start, end, before + selected + after, start + before.length, end + before.length);
		}
	}

	// Changes every line that the selection touches
	function eachLine(change: (lines: string[]) => string[]) {
		const { selectionStart, selectionEnd } = area;
		const start = area.value.lastIndexOf('\n', selectionStart - 1) + 1;
		const next = area.value.indexOf('\n', selectionEnd);
		const end = next < 0 ? area.value.length : next;
		const insert = change(area.value.slice(start, end).split('\n')).join('\n');
		if (selectionStart === selectionEnd) {
			const caret = Math.max(start, selectionStart + insert.length - (end - start));
			replace(start, end, insert, caret);
		} else {
			replace(start, end, insert, start, start + insert.length);
		}
	}

	function prefix(marker: (i: number) => string, existing: RegExp) {
		eachLine((lines) => {
			const remove = lines.every((line, i) => line.startsWith(marker(i)));
			return lines.map((line, i) => (remove ? '' : marker(i)) + line.replace(existing, ''));
		});
	}

	// A link or an image, with the address selected, ready to be pasted over
	function link(bang = '') {
		const { selectionStart: start, selectionEnd: end } = area;
		const label = area.value.slice(start, end);
		const from = start + bang.length + label.length + 3;
		replace(start, end, `${bang}[${label}](url)`, from, from + 3);
	}

	function code() {
		const { selectionStart: start, selectionEnd: end } = area;
		const selected = area.value.slice(start, end);
		const startsLine = start === 0 || area.value[start - 1] === '\n';
		if (!selected.includes('\n') && !(startsLine && !selected)) return wrap('`');
		const open = (startsLine ? '' : '\n') + '```';
		// The caret lands after the opening fence, to name the language
		replace(start, end, `${open}\n${selected}\n\`\`\`\n`, start + open.length);
	}

	const lists = /^(#+ |> |[-*] |\d+\. )/;
	const tools = [
		{ label: 'H', title: 'Heading', run: () => prefix(() => '## ', /^#+ /) },
		{ label: 'B', title: 'Bold (Ctrl+B)', key: 'b', run: () => wrap('**') },
		{ label: 'I', title: 'Italic (Ctrl+I)', key: 'i', run: () => wrap('_') },
		{ label: 'Link', title: 'Link (Ctrl+K)', key: 'k', run: () => link() },
		{ label: 'Image', title: 'Image', run: () => link('!') },
		{ label: 'Quote', title: 'Quote', run: () => prefix(() => '> ', lists) },
		{ label: '• List', title: 'Bulleted list', run: () => prefix(() => '- ', lists) },
		{ label: '1. List', title: 'Numbered list', run: () => prefix((i) => `${i + 1}. `, lists) },
		{ label: 'Code', title: 'Code, or a code block for several lines', run: code }
	];

	// Enter carries a list or quote on to the next line, and ends it on an empty item
	function newItem() {
		const { selectionStart: caret, selectionEnd } = area;
		if (caret !== selectionEnd) return false;
		const start = area.value.lastIndexOf('\n', caret - 1) + 1;
		const item = area.value.slice(start, caret).match(/^(\s*)([-*]|\d+\.|>) (.*)$/);
		if (!item) return false;
		const [, indent, marker, rest] = item;
		if (rest) {
			const next = /\d/.test(marker) ? `${parseInt(marker) + 1}.` : marker;
			replace(caret, caret, `\n${indent}${next} `);
		} else {
			replace(start, caret, '');
		}
		return true;
	}

	function keydown(event: KeyboardEvent) {
		if (event.isComposing) return;
		const command = event.ctrlKey || event.metaKey;
		if (command && event.key.toLowerCase() === 's') {
			event.preventDefault();
			area.form?.requestSubmit();
		} else if (command) {
			const tool = tools.find((tool) => tool.key === event.key.toLowerCase());
			if (tool) {
				event.preventDefault();
				tool.run();
			}
		} else if (event.key === 'Escape') {
			leaving = true;
			return;
		} else if (event.key === 'Tab' && !leaving) {
			event.preventDefault();
			const { selectionStart, selectionEnd } = area;
			if (event.shiftKey) eachLine((lines) => lines.map((line) => line.replace(/^(\t| {1,2})/, '')));
			else if (selectionStart === selectionEnd) replace(selectionStart, selectionEnd, '  ');
			else eachLine((lines) => lines.map((line) => '  ' + line));
		} else if (event.key === 'Enter' && !event.shiftKey && newItem()) {
			event.preventDefault();
		}
		if (event.key !== 'Shift') leaving = false;
	}

	// The same renderer as the public post page, loaded only when first needed
	async function showPreview() {
		const { marked } = await import('marked');
		preview = await marked.parse(text);
	}
</script>

<div class="md">
	<div class="md__bar">
		<div class="md__tabs">
			<button type="button" class={['chip', preview === null && 'chip--active']} aria-pressed={preview === null} onclick={() => (preview = null)}>Write</button>
			<button type="button" class={['chip', preview !== null && 'chip--active']} aria-pressed={preview !== null} onclick={showPreview}>Preview</button>
		</div>
		{#if preview === null}
			<div class="md__tools" role="toolbar" aria-label="Formatting">
				{#each tools as tool (tool.title)}
					<button type="button" title={tool.title} aria-label={tool.title} onclick={tool.run}>{tool.label}</button>
				{/each}
			</div>
		{/if}
	</div>
	<!-- Hidden, not removed, so that it is still sent with the form -->
	<textarea
		bind:this={area}
		bind:value={text}
		{name}
		aria-label="Content, in Markdown"
		placeholder="Write in Markdown…"
		hidden={preview !== null}
		onkeydown={keydown}
	></textarea>
	{#if preview !== null}
		<div class="md__preview prose">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html preview || '<p>Nothing to preview yet.</p>'}
		</div>
	{/if}
	<p class="meta">{words} words · Ctrl+S saves · Esc, then Tab, leaves the text box</p>
</div>
