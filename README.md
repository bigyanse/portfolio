# portfolio

SvelteKit site, server rendered with `@sveltejs/adapter-node`. `v1` and `v2` are older versions served as static files.

```sh
pnpm install
pnpm dev       # development server
pnpm check     # type check
pnpm build     # production build in build/
node build     # run it (PORT, HOST and ORIGIN set where and how it listens)
```

## Deployment

Pushing to `main` builds the site and uploads it with `deploy/deploy.sh`. On the server the app runs as a systemd user service on port 3001 (units in `deploy/`), with nginx in front. `deploy/cutover.sh` is the one-time `sudo` step that points nginx at it.

To deploy from your own machine:

```sh
pnpm install --frozen-lockfile && pnpm check && pnpm build
deploy/deploy.sh nanode:apps/portfolio/
```

## Todo

- [x] Contact section complete
- [x] Projects name on hover, link like indicator
- [x] Tools I Use and blog section loading animations
- [x] Fix anchor links scrolling, make it smooth and consider offset for header
- [ ] Add contact functionality
- [ ] Heading hierarchy and font sizes/weights
- [ ] Navigation bar, hover effects on nav items
