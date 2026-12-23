const WINDOW = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

// Kept in memory, which is enough for a single app process
export function allow(key: string, limit: number) {
	const now = Date.now();
	if (hits.size > 10_000) hits.clear();
	const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW);
	const allowed = recent.length < limit;
	if (allowed) recent.push(now);
	hits.set(key, recent);
	return allowed;
}
