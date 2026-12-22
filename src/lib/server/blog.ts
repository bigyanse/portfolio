export type Post = {
	title: string;
	brief: string;
	url: string;
	publishedAt: string;
	coverImage: { url: string } | null;
};

const ENDPOINT = 'https://gql.hashnode.com';
const QUERY = `query Publication {
	publication(host: "blog.bigyandahal.com") {
		posts(first: 10) {
			edges { node { title brief url publishedAt coverImage { url } } }
		}
	}
}`;
const TTL = 10 * 60 * 1000;

let posts: Post[] = [];
let expires = 0;

// Cached so that page views don't each wait on Hashnode. On failure the last
// good list is served and the next request after the TTL tries again.
export async function getPosts(fetch: typeof globalThis.fetch): Promise<Post[]> {
	if (Date.now() < expires) return posts;
	expires = Date.now() + TTL;

	try {
		const res = await fetch(ENDPOINT, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ query: QUERY }),
			signal: AbortSignal.timeout(3000)
		});
		if (!res.ok) throw new Error(`Hashnode responded ${res.status}`);
		const body = await res.json();
		posts = body.data.publication.posts.edges.map((edge: { node: Post }) => edge.node);
	} catch (error) {
		console.error('Could not load blog posts:', error);
	}

	return posts;
}
