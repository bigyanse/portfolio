import { getPosts } from '../lib/server/blog';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	try {
		return { posts: await getPosts(5) };
	} catch (error) {
		console.error('Could not load blog posts:', error);
		return { posts: [] };
	}
};
