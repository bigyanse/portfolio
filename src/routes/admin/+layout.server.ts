import { listComments } from '../../lib/server/admin';
import { countUnread } from '../../lib/server/messages';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ route }) => {
	// The sign-in page is open to anyone, so it gets no figures
	if (route.id === '/admin/login') return { waiting: 0, unread: 0 };
	const [comments, unread] = await Promise.all([listComments(), countUnread()]);
	return { waiting: comments.filter((comment) => !comment.approved).length, unread };
};
