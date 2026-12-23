import { fail } from '@sveltejs/kit';
import { MOVABLE } from '../../../lib/content';
import { moveSection, setVisible } from '../../../lib/server/content';
import type { Actions } from './$types';

// The content and order come from the root layout

async function read(request: Request) {
	const form = await request.formData();
	return { form, key: MOVABLE.find((key) => key === form.get('key')) };
}

export const actions: Actions = {
	move: async ({ request }) => {
		const { form, key } = await read(request);
		if (!key) return fail(400);
		await moveSection(key, form.get('step') === '-1' ? -1 : 1);
	},
	toggle: async ({ request }) => {
		const { form, key } = await read(request);
		if (!key) return fail(400);
		await setVisible(key, form.get('visible') === 'true');
	}
};
