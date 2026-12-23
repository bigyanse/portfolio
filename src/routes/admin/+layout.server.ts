import { listComments } from '../../lib/server/admin';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ route }) => {
	// The sign-in page is open to anyone, so it gets no figures
	if (route.id === '/admin/login') return { waiting: 0 };
	return { waiting: (await listComments()).filter((comment) => !comment.approved).length };
};
