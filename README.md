# portfolio

SvelteKit site, server rendered with `@sveltejs/adapter-node`. `v1` and `v2` are older versions served as static files.

```sh
pnpm install
cp .env.example .env
docker compose up -d   # PostgreSQL on port 5433
pnpm db:import         # load hashnode-export/ into the database
pnpm create-admin      # user for /admin
pnpm dev       # development server
pnpm check     # type check
pnpm build     # production build in build/
node build     # run it (PORT, HOST and ORIGIN set where and how it listens)
```

## Blog

Posts are rows in the `posts` table (`src/lib/server/db/schema.ts`), written with Drizzle. Only rows with status `published` are shown, at `/blog`. After changing the schema run `pnpm db:generate` and commit the new file in `drizzle/`; the app applies migrations when it starts.

The server needs a database and `DATABASE_URL` in `~/apps/portfolio/.env`. To import posts there, tunnel to it and point the import at the tunnel:

```sh
ssh -N -L 5434:127.0.0.1:5432 nanode &
DATABASE_URL=postgres://portfolio:PASSWORD@127.0.0.1:5434/portfolio pnpm db:import
```

Comments are hidden until approved. `pnpm comments` lists those waiting, and `pnpm comments approve <id>` or `delete <id>` handles one. For the server, open the tunnel above and set `DATABASE_URL` the same way.

## Admin

`/admin` manages posts and comments. Create the first user with `pnpm create-admin`; running it again with the same username sets a new password. For the server, open the tunnel described under Blog and run:

```sh
DATABASE_URL=postgres://portfolio:PASSWORD@127.0.0.1:5434/portfolio pnpm create-admin
```

## Deployment

Pushing to `main` builds the site and uploads it with `deploy/deploy.sh`. On the server PM2 runs the app on port 3001, with nginx in front. To set up a server, run `deploy/setup-server.sh`, then `deploy/cutover.sh` on the server with `sudo` to point nginx at the app.

To deploy from your own machine:

```sh
pnpm install --frozen-lockfile && pnpm check && pnpm build
deploy/deploy.sh nanode:apps/portfolio/
```

## Contact form

Messages are saved to the database and read at `/admin/messages`. Nothing is emailed.

## Home page

Everything on the home page is edited at `/admin/home`. What has not been edited comes from `src/lib/content.ts`.

Uploaded files are kept in `uploads/` in the app folder (or `UPLOAD_DIR`), and are part of the nightly backup. nginx refuses uploads over 1 MB until `sudo bash allow-uploads.sh` has been run on the server.

## Backups

On the server, `deploy/backup-db.sh` runs from cron every night (installed by `deploy/setup-server.sh`) and keeps 14 days of dumps in `~/apps/portfolio/backups`. They sit on the same machine as the database, so run `deploy/pull-backups.sh` on your own machine now and then: it takes a fresh backup and copies them to `~/backups/portfolio`, where they are kept for 90 days. To restore into an empty database: `gunzip -c <file> | psql "$DATABASE_URL"`.

## Todo

- [x] Contact section complete
- [x] Projects name on hover, link like indicator
- [x] Tools I Use and blog section loading animations
- [x] Fix anchor links scrolling, make it smooth and consider offset for header
- [ ] Add contact functionality
- [ ] Heading hierarchy and font sizes/weights
- [ ] Navigation bar, hover effects on nav items
