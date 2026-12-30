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
