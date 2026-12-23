import { error, fail } from '@sveltejs/kit';
import { SECTION_KEYS } from '../../../../lib/content';
import { readSection, saveSection } from '../../../../lib/server/content';
import type { Actions, PageServerLoad } from './$types';

function sectionKey(param: string) {
	const key = SECTION_KEYS.find((key) => key === param);
	if (!key) error(404, 'Section not found');
	return key;
}

export const load: PageServerLoad = ({ params }) => ({ key: sectionKey(params.section) });

export const actions: Actions = {
	default: async ({ params, request }) => {
		const key = sectionKey(params.section);
		const result = readSection(key, String((await request.formData()).get('data') ?? ''));
		if ('message' in result) return fail(400, { message: result.message });
		await saveSection(key, result.value);
		return { saved: true };
	}
};
