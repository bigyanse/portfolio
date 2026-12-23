// The first paragraph of a Markdown text, as plain text
export function excerpt(markdown: string) {
	const text = markdown.split('\n\n')[0].replace(/[`*#]|\[([^\]]*)\]\([^)]*\)/g, '$1');
	return text.length > 200 ? `${text.slice(0, 197).trimEnd()}...` : text;
}
