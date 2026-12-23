import { and, desc, eq } from 'drizzle-orm';
import { getDb } from './db';
import { posts } from './db/schema';

const published = eq(posts.status, 'published');

export type PostSummary = {
	slug: string;
	title: string;
	brief: string;
	coverImage: string | null;
	publishedAt: Date | null;
};

export function getPosts(limit = 100): Promise<PostSummary[]> {
	return getDb()
		.select({
			slug: posts.slug,
			title: posts.title,
			brief: posts.brief,
			coverImage: posts.coverImage,
			publishedAt: posts.publishedAt
		})
		.from(posts)
		.where(published)
		.orderBy(desc(posts.publishedAt))
		.limit(limit);
}

export async function getPost(slug: string) {
	const [post] = await getDb()
		.select()
		.from(posts)
		.where(and(published, eq(posts.slug, slug)));
	return post;
}
