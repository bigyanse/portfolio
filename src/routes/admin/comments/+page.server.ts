import { approveComment, deleteComment, listComments } from '../../../lib/server/admin';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ comments: await listComments() });

const readId = async (request: Request) => Number((await request.formData()).get('id')) || 0;

export const actions: Actions = {
	approve: async ({ request }) => approveComment(await readId(request)),
	delete: async ({ request }) => deleteComment(await readId(request))
};
