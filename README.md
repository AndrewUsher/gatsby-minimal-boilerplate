# Gatsby minimal boilerplate

Select **Use this template → Create a new repository** on GitHub. Clone your copy and open its directory. With nvm installed, run

```sh
nvm install
nvm use
corepack enable
pnpm --version
pnpm install --frozen-lockfile
pnpm dev
```

The version file selects Node 24. Corepack reads the pnpm version from `package.json`. Open [localhost:3000](http://localhost:3000) and edit `src/pages/index.tsx`. Stop the server with Ctrl+C. Run `pnpm typecheck` to check types or `pnpm build` to type-check and generate `public/`.

The site is private to npm to prevent accidental publication. Remove `private` only when deliberately converting it into a distributable package.

[Live demo](https://gatsby-minimal-boilerplate.vercel.app/)

## Make it yours

- [ ] Update the package name and version in `package.json`.
- [ ] Replace the heading, editing hint, title and description in `src/pages/index.tsx`. Check the document language and 404 copy.
- [ ] Retain the original MIT notice and add your own copyright notice for new work as appropriate.
- [ ] Replace the README title and demo link, then update the GitHub About website and deployment settings.
- [ ] Search for `gatsby-minimal-boilerplate` in tracked files and generated pages to catch leftover identifiers.

## Deploy with Vercel

In Vercel, choose **Add New → Project**, import your GitHub copy and select Gatsby. Use Node 24, `pnpm install --frozen-lockfile`, `pnpm build` and output directory `public`. Set the production branch to your default branch in project settings.

Push a feature branch to check its preview URL before merging. A push to the production branch publishes the site. Match the commit SHA under the deployment’s Source with `git rev-parse HEAD` for the revision you pushed. Keep `.vercel/` and local credentials out of Git.

Set the language with `<html lang="en" />` in each page’s Head export.

Run `pnpm build` followed by `pnpm serve` to preview the production site at http://localhost:9000.

For browser tests, run `pnpm exec playwright install chromium` once, then `pnpm build && pnpm test`. Playwright starts and stops the local production server.

## Dependency maintenance

Use `pnpm up` and commit `pnpm-lock.yaml` with manifest changes. Discard updates targeting the retired Yarn lockfile or the removed @drewster preset. Check `pnpm audit` against the current tree before carrying a security update forward.

### Install scripts

The text-only starter requires no dependency lifecycle scripts on macOS arm64 or Ubuntu x64 with Node 24. The pnpm policy in `package.json` skips Gatsby and CLI setup, polyfill notices, native fallback builds for the watcher, LMDB and msgpackr, and sharp’s binary download. The lockfile includes platform-specific prebuilt packages for the watcher and database.

Image processing with sharp is outside this baseline. Before adding an image pipeline, review the installed sharp version and its install script, allow only the required packages and test a real image transform on both platforms. If native prebuilds are unavailable on another platform, review the affected fallback individually. Keep new script requests visible with `pnpm ignored-builds`.

### React routing checks

`pnpm test routing` uses the production build. Run `TEST_DEV=1 pnpm test routing` to repeat the same navigation on a temporary Gatsby development server at port 9300. The test starts at the 404 page, follows the home link and checks Back and Forward without a full reload.

Gatsby 5 checks for a legacy `eslintConfig` before loading its bundled Flow preset. The root marker in package.json keeps that preset from breaking development builds with ESLint 10. Maintain the actual lint rules in `eslint.config.mjs` and run `pnpm lint` or `pnpm lint:fix`.
