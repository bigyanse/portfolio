import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Lets `pnpm dev` read DATABASE_URL from .env
try {
	process.loadEnvFile();
} catch {
	// no .env file
}

export default defineConfig({
	plugins: [sveltekit({ adapter: adapter() })]
});
