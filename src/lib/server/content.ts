import {
	DEFAULTS,
	LINK_KINDS,
	MOVABLE,
	SECTION_KEYS,
	type Content,
	type Movable,
	type Placement,
	type SectionKey
} from '../content';
import { getDb } from './db';
import { sections } from './db/schema';

// Everything the home page shows. If the database cannot be read, the defaults
// are shown, so that the page still renders.
export async function readContent() {
	let rows: (typeof sections.$inferSelect)[] = [];
	try {
		rows = await getDb().select().from(sections);
	} catch (error) {
		console.error('Could not load the home page content:', error);
	}
	const byKey = new Map(rows.map((row) => [row.key, row]));
	const content = Object.fromEntries(
		SECTION_KEYS.map((key) => [key, { ...DEFAULTS[key], ...(byKey.get(key)?.content as object) }])
	) as Content;
	const position = (key: Movable) => byKey.get(key)?.position ?? MOVABLE.indexOf(key);
	const placements: Placement[] = [...MOVABLE]
		.sort((a, b) => position(a) - position(b))
		.map((key) => ({ key, visible: byKey.get(key)?.visible ?? true }));
	return { content, placements };
}

export async function saveSection(key: SectionKey, content: Content[SectionKey]) {
	await getDb()
		.insert(sections)
		.values({ key, content })
		.onConflictDoUpdate({ target: sections.key, set: { content } });
}

export async function setVisible(key: Movable, visible: boolean) {
	await getDb()
		.insert(sections)
		.values({ key, visible })
		.onConflictDoUpdate({ target: sections.key, set: { visible } });
}

// Swaps a section with the one above (-1) or below (1) it
export async function moveSection(key: Movable, step: -1 | 1) {
	const order = (await readContent()).placements.map((placement) => placement.key);
	const from = order.indexOf(key);
	const to = from + step;
	if (from < 0 || to < 0 || to >= order.length) return;
	[order[from], order[to]] = [order[to], order[from]];
	await getDb().transaction(async (tx) => {
		for (const [position, key] of order.entries()) {
			await tx
				.insert(sections)
				.values({ key, position })
				.onConflictDoUpdate({ target: sections.key, set: { position } });
		}
	});
}

// What the editor sends is checked field by field; nothing else is stored

class Invalid extends Error {}

type Fields = Record<string, unknown>;
const fields = (value: unknown) => (value && typeof value === 'object' ? value : {}) as Fields;

function text(value: unknown, label: string, max = 200, required = true) {
	const result = typeof value === 'string' ? value.replace(/\r\n/g, '\n').trim() : '';
	if (required && !result) throw new Invalid(`${label} is required.`);
	if (result.length > max) throw new Invalid(`${label} is longer than ${max} characters.`);
	return result;
}

// A web or email address, or a path on this site. This keeps out javascript:
// links and the like.
function address(value: unknown, label: string, required = true) {
	const result = text(value, label, 500, required);
	// browsers read "\" as "/", which would turn a path into another site
	const local = result.startsWith('/') && !result.startsWith('//') && !result.includes('\\');
	if (result && !local && !/^(https?:\/\/|mailto:)/i.test(result)) {
		throw new Invalid(`${label} must start with https://, http://, mailto: or /.`);
	}
	return result;
}

function list<T>(value: unknown, label: string, read: (item: unknown, i: number) => T, max = 50) {
	const items = Array.isArray(value) ? value : [];
	if (items.length > max) throw new Invalid(`${label}: at most ${max}.`);
	return items.map(read);
}

const lines = (value: unknown, label: string, max: number) =>
	list(value, label, (line) => text(line, label, max, false), 100).filter(Boolean);

const readers: { [K in SectionKey]: (input: Fields) => Content[K] } = {
	site: (input) => ({
		name: text(input.name, 'Name', 60),
		description: text(input.description, 'Description', 300),
		links: list(input.links, 'Links', (item, i) => {
			const { kind, url } = fields(item);
			return {
				kind: LINK_KINDS.find((known) => known === kind) ?? 'link',
				url: address(url, `Link ${i + 1}`)
			};
		}, 8)
	}),
	hero: (input) => ({
		heading: text(input.heading, 'Heading', 80),
		designation: text(input.designation, 'Designation', 80),
		resume: address(input.resume, 'Résumé', false)
	}),
	about: (input) => ({
		heading: text(input.heading, 'Heading', 40),
		text: text(input.text, 'Text', 5000),
		image: address(input.image, 'Image', false)
	}),
	experience: (input) => ({
		heading: text(input.heading, 'Heading', 40),
		jobs: list(input.jobs, 'Jobs', (item, i) => {
			const job = fields(item);
			return {
				company: text(job.company, `Company of job ${i + 1}`, 100),
				date: text(job.date, `Dates of job ${i + 1}`, 60),
				points: lines(job.points, `Points of job ${i + 1}`, 300)
			};
		}),
		toolsHeading: text(input.toolsHeading, 'Tools heading', 40),
		tools: lines(input.tools, 'Tools', 40)
	}),
	projects: (input) => ({
		heading: text(input.heading, 'Heading', 40),
		items: list(input.items, 'Projects', (item, i) => {
			const project = fields(item);
			return {
				name: text(project.name, `Name of project ${i + 1}`, 60),
				image: address(project.image, `Image of project ${i + 1}`),
				alt: text(project.alt, `Image description of project ${i + 1}`, 150, false),
				url: address(project.url, `Link of project ${i + 1}`, false)
			};
		})
	}),
	blog: (input) => ({ heading: text(input.heading, 'Heading', 40) }),
	contact: (input) => ({ heading: text(input.heading, 'Heading', 40) })
};

export function readSection(key: SectionKey, json: string): { value: Content[SectionKey] } | { message: string } {
	try {
		return { value: readers[key](fields(JSON.parse(json))) };
	} catch (error) {
		if (error instanceof Invalid) return { message: error.message };
		if (error instanceof SyntaxError) return { message: 'The form could not be read.' };
		throw error;
	}
}
