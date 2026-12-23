import { json } from '@sveltejs/kit';
import { saveUpload } from '../../../lib/server/uploads';
import type { RequestHandler } from './$types';

// Signed-in only: the guard in hooks.server.ts covers every /admin route
export const POST: RequestHandler = async ({ request }) => {
	const file = (await request.formData()).get('file');
	if (!(file instanceof File)) return json({ message: 'No file was sent.' }, { status: 400 });
	const result = await saveUpload(file);
	return json(result, { status: 'path' in result ? 200 : 400 });
};
