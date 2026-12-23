import { deleteMessage, listMessages, markRead } from '../../../lib/server/messages';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ messages: await listMessages() });

const readId = async (request: Request) => Number((await request.formData()).get('id')) || 0;

export const actions: Actions = {
	read: async ({ request }) => markRead(await readId(request)),
	delete: async ({ request }) => deleteMessage(await readId(request))
};
