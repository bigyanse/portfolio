import { and, asc, desc, eq, ne } from 'drizzle-orm';
import { getDb } from './db';
import { comments, posts } from './db/schema';
import { excerpt } from './excerpt';

export const listPosts = () =>
	getDb()
		.select({ id: posts.id, slug: posts.slug, title: posts.title, status: posts.status, updatedAt: posts.updatedAt })
		.from(posts)
		.orderBy(desc(posts.updatedAt));

export async function findPostById(id: number) {
	const [post] = await getDb().select().from(posts).where(eq(posts.id, id));
	return post;
}

export type PostInput = {
	title: string;
	slug: string;
	brief: string;
	content: string;
	coverImage: string;
	tags: string;
	status: 'draft' | 'published';
};

const slugify = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

export function readPost(form: FormData): PostInput {
	const field = (name: string) => String(form.get(name) ?? '').trim();
	return {
		title: field('title'),
		slug: slugify(field('slug') || field('title')),
		brief: field('brief'),
		content: field('content').replace(/\r\n/g, '\n'),
		coverImage: field('coverImage'),
		tags: field('tags'),
		status: form.get('status') === 'published' ? 'published' : 'draft'
	};
}

// Saves a new post, or the post with the given id. Returns a message if the
// input cannot be saved.
export async function savePost(input: PostInput, id?: number) {
	if (!input.title || !input.slug) return { message: 'A title is required.' };

	const db = getDb();
	const taken = await db
		.select({ id: posts.id })
		.from(posts)
		.where(and(eq(posts.slug, input.slug), id ? ne(posts.id, id) : undefined));
	if (taken.length) return { message: 'Another post already uses this slug.' };

	const current = id ? await findPostById(id) : undefined;
	const values = {
		title: input.title,
		slug: input.slug,
		brief: input.brief || excerpt(input.content),
		content: input.content,
		coverImage: input.coverImage || null,
		tags: input.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
		status: input.status,
		// the date of first publication is kept
		publishedAt: current?.publishedAt ?? (input.status === 'published' ? new Date() : null),
		updatedAt: new Date()
	};

	if (id) {
		await db.update(posts).set(values).where(eq(posts.id, id));
		return { id };
	}
	const [created] = await db.insert(posts).values(values).returning({ id: posts.id });
	return { id: created.id };
}

export async function deletePost(id: number) {
	await getDb().delete(posts).where(eq(posts.id, id));
}

// Comments waiting for approval come first
export const listComments = () =>
	getDb()
		.select({
			id: comments.id,
			name: comments.name,
			body: comments.body,
			approved: comments.approved,
			createdAt: comments.createdAt,
			slug: posts.slug,
			title: posts.title
		})
		.from(comments)
		.innerJoin(posts, eq(posts.id, comments.postId))
		.orderBy(asc(comments.approved), desc(comments.createdAt));

export async function approveComment(id: number) {
	await getDb().update(comments).set({ approved: true }).where(eq(comments.id, id));
}

export async function deleteComment(id: number) {
	await getDb().delete(comments).where(eq(comments.id, id));
}
