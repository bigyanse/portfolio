import { countPosts, getPosts, getTags } from '../../lib/server/blog';
import type { PageServerLoad } from './$types';

const PER_PAGE = 5;

export const load: PageServerLoad = async ({ url }) => {
	const tag = url.searchParams.get('tag') ?? '';
	const search = (url.searchParams.get('q') ?? '').trim().slice(0, 100);
	const filter = { tag, search };
	const [total, tags] = await Promise.all([countPosts(filter), getTags()]);
	const pages = Math.max(1, Math.ceil(total / PER_PAGE));
	// A page number that does not exist shows the nearest one that does
	const page = Math.min(pages, Math.max(1, Math.floor(Number(url.searchParams.get('page'))) || 1));
	const posts = await getPosts(PER_PAGE, filter, (page - 1) * PER_PAGE);
	return { posts, tags, tag, search, page, pages };
};
