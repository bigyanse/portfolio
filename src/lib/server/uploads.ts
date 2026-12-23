import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Outside the build folder, so that a deploy leaves the files alone
const folder = () => process.env.UPLOAD_DIR || 'uploads';

export const MAX_BYTES = 5 * 1024 * 1024;

export const TYPES = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', pdf: 'application/pdf' };

// The only names that are ever written or read, so no path can get out of the folder
const NAME = /^[0-9a-f]{32}\.(png|jpg|webp|pdf)$/;

// What a file is goes by its first bytes, never by its name. SVG is left out, as
// it can carry scripts.
function kind(bytes: Buffer): keyof typeof TYPES | undefined {
	const starts = (hex: string, at = 0) => bytes.subarray(at, at + hex.length / 2).toString('hex') === hex;
	if (starts('89504e470d0a1a0a')) return 'png';
	if (starts('ffd8ff')) return 'jpg';
	if (starts('52494646') && starts('57454250', 8)) return 'webp';
	if (starts('255044462d')) return 'pdf';
}

export async function saveUpload(file: File): Promise<{ path: string } | { message: string }> {
	if (file.size > MAX_BYTES) return { message: 'The file is larger than 5 MB.' };
	const bytes = Buffer.from(await file.arrayBuffer());
	const type = kind(bytes);
	if (!type) return { message: 'Only PNG, JPEG, WebP and PDF files can be uploaded.' };

	// Named by content, so that a name never comes to mean another file
	const name = `${createHash('sha256').update(bytes).digest('hex').slice(0, 32)}.${type}`;
	await mkdir(folder(), { recursive: true });
	await writeFile(join(folder(), name), bytes);
	return { path: `/uploads/${name}` };
}

export async function readUpload(name: string) {
	const type = NAME.exec(name)?.[1] as keyof typeof TYPES | undefined;
	if (!type) return;
	try {
		return { bytes: await readFile(join(folder(), name)), type: TYPES[type] };
	} catch {
		return;
	}
}
