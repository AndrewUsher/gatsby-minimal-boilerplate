# Gatsby starter with TypeScript

[See the live site](https://gatsby-minimal-boilerplate.vercel.app/) or start your own copy on GitHub. Choose **Use this template → Create a new repository**, then clone your repository.

## Run the site locally

Open the project directory in a shell with nvm installed. The `.nvmrc` file tells nvm to use Node 24. Corepack picks up the pnpm version from `package.json`.

```sh
nvm install
nvm use
corepack enable
pnpm --version
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Change the heading in `src/pages/index.tsx` and save the file. You should see the new heading in your browser. Press Ctrl+C in the terminal to stop the server.

If you need environment variables, copy [.env.example](.env.example) to `.env.development` or `.env.production`. Anyone who visits your site can read values with the `GATSBY_` prefix.

## Before you publish

- [ ] Set the project name and version in `package.json`. Leave `"private": true` in place unless you plan to publish a package to npm.
- [ ] Write your homepage in `src/pages/index.tsx`. Update the title and description in `Head` and check the wording in `src/pages/404.tsx`.
- [ ] If your site uses another language, change `<html lang="en" />` in each page's `Head` export.
- [ ] Update the heading and demo link in this README, the website in GitHub's About section and your deployment settings.
- [ ] Keep the original MIT notice in [LICENSE](LICENSE). You can add a copyright notice for your own work.
- [ ] Search the repository and the built site in `public/` for any remaining references to `gatsby-minimal-boilerplate`.

## Check your changes

| Command | What it does |
| --- | --- |
| `pnpm lint` | Reports lint errors without editing files. |
| `pnpm lint:fix` | Applies the fixes ESLint can make automatically. |
| `pnpm typecheck` | Checks TypeScript without building the site. |
| `pnpm build` | Checks types and writes the site to `public/`. |
| `pnpm serve` | Serves the last build at [localhost:9000](http://localhost:9000). |

Edit lint rules in `eslint.config.mjs`. Keep the `eslintConfig` entry in `package.json` too. Without it, Gatsby 5 loads a Flow preset that breaks the development server with ESLint 10.

### Browser tests

Install Chromium once with `pnpm exec playwright install chromium`. Stop `pnpm serve` if it's running, then run `pnpm build && pnpm test`. Playwright starts its own server and shuts it down when the tests finish.

To check navigation alone, run `pnpm test routing` after a build. The test follows the link home from the 404 page and checks that Back and Forward work without a full page reload. Run `TEST_DEV=1 pnpm test routing` to try the same steps on Gatsby's development server on port 9300.

## Deploy to Vercel

Choose **Add New → Project** in Vercel and import your GitHub repository. Select Gatsby and Node 24. Set the production branch to your repository's default branch.

| Setting | Value |
| --- | --- |
| Install command | `pnpm install --frozen-lockfile` |
| Build command | `pnpm build` |
| Output directory | `public` |

Push a feature branch to get a preview URL. Once you merge into the production branch, Vercel publishes the site. To check which commit went live, compare the deployment's Source commit with `git rev-parse HEAD` on your local production branch.

Keep `.vercel/` and local credentials out of Git.

## Update dependencies

Run `pnpm up` and commit `pnpm-lock.yaml` alongside any changes to `package.json`. You can skip old updates to `yarn.lock` and `@drewster/eslint-config`. Neither is part of this starter anymore.

Run `pnpm audit` to see which advisories apply to your copy. The [dependency review](DEPENDENCIES.md) explains why the starter pins a few packages and which updates still need work.
