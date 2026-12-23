import { and, arrayContains, count, desc, eq, ilike, or } from 'drizzle-orm';
import { getDb } from './db';
import { posts } from './db/schema';

const published = eq(posts.status, 'published');

export type PostSummary = {
	slug: string;
	title: string;
	brief: string;
	coverImage: string | null;
	publishedAt: Date | null;
	tags: string[];
	minutes: number;
};

export type PostFilter = { tag?: string; search?: string };

// At about 200 words a minute
export const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));

// The published posts that a filter matches
function matching({ tag, search }: PostFilter) {
	// %, _ and \ in a search are ordinary characters, not wildcards
	const pattern = search && `%${search.replace(/[\\%_]/g, '\\$&')}%`;
	return and(
		published,
		tag ? arrayContains(posts.tags, [tag]) : undefined,
		pattern ? or(ilike(posts.title, pattern), ilike(posts.brief, pattern), ilike(posts.content, pattern)) : undefined
	);
}

export async function countPosts(filter: PostFilter = {}) {
	const [{ total }] = await getDb().select({ total: count() }).from(posts).where(matching(filter));
	return total;
}

export async function getPosts(limit = 100, filter: PostFilter = {}, offset = 0): Promise<PostSummary[]> {
	const rows = await getDb()
		.select({
			slug: posts.slug,
			title: posts.title,
			brief: posts.brief,
			coverImage: posts.coverImage,
			publishedAt: posts.publishedAt,
			tags: posts.tags,
			content: posts.content
		})
		.from(posts)
		.where(matching(filter))
		// the id keeps the order the same from page to page
		.orderBy(desc(posts.publishedAt), desc(posts.id))
		.limit(limit)
		.offset(offset);
	return rows.map(({ content, ...post }) => ({ ...post, minutes: readingMinutes(content) }));
}

// Tags of published posts, the most used first
export async function getTags() {
	const rows = await getDb().select({ tags: posts.tags }).from(posts).where(published);
	const totals = new Map<string, number>();
	for (const tag of rows.flatMap((row) => row.tags)) totals.set(tag, (totals.get(tag) ?? 0) + 1);
	return [...totals]
		.map(([name, total]) => ({ name, total }))
		.sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
}

// Posts sharing the most tags first, then the newest
export async function getRelated(slug: string, tags: string[], limit = 3) {
	const shared = (post: PostSummary) => post.tags.filter((tag) => tags.includes(tag)).length;
	return (await getPosts())
		.filter((post) => post.slug !== slug)
		.sort((a, b) => shared(b) - shared(a))
		.slice(0, limit);
}

export async function getPost(slug: string) {
	const [post] = await getDb()
		.select()
		.from(posts)
		.where(and(published, eq(posts.slug, slug)));
	return post;
}
