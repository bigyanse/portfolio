// PM2 config, copied to the app folder on the server by setup-server.sh
module.exports = {
	apps: [
		{
			name: 'portfolio',
			cwd: __dirname,
			script: 'build/index.js',
			// DATABASE_URL is kept on the server, in the app folder's .env
			node_args: '--env-file-if-exists=.env',
			// deploy.sh rewrites the "deployed" file after every upload, which restarts the app
			watch: ['deployed'],
			env: {
				NODE_ENV: 'production',
				HOST: '127.0.0.1',
				PORT: '3001',
				ORIGIN: 'https://bigyandahal.com',
				// the visitor's address as set by Cloudflare, for rate limiting
				ADDRESS_HEADER: 'cf-connecting-ip'
			}
		}
	]
};
