import { getPosts } from '../../lib/server/blog';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ posts: await getPosts() });
