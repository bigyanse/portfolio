import { error } from '@sveltejs/kit';
import { readUpload } from '../../../lib/server/uploads';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
	const file = await readUpload(params.name);
	if (!file) error(404, 'File not found');
	return new Response(new Uint8Array(file.bytes), {
		headers: {
			'content-type': file.type,
			// the name changes with the content
			'cache-control': 'public, max-age=31536000, immutable',
			'x-content-type-options': 'nosniff'
		}
	});
};
