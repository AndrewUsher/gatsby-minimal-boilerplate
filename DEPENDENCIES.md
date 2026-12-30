# Gatsby 5.16.2 dependency review

When we switched to pnpm, `pnpm audit` reported 39 findings, including 18 high-severity ones. We pinned patched versions of `immutable`, `lodash`, `path-to-regexp` and `tmp` in `package.json`. That brought the count down to 31 (12 high, 15 moderate and 4 low). Neither audit reported critical findings.

To check your copy, run `pnpm audit`. Use `pnpm why <package>` to see what pulled in a dependency. After a Gatsby update, check whether you can remove each override and still get a patched version in `pnpm-lock.yaml`.

## Which findings affect the site?

Vercel serves the static files in `public/`. The development server and build tools don't run on the live site. They still handle files and requests on your machine or in CI, so keep the development server local and check where your build inputs come from.

If you add custom URL handling, user submissions or server-rendered pages, check which packages run in the browser and on the server. The audit count alone can't tell you which issues a visitor could trigger.

## Remaining high-severity findings

These packages come in through [Gatsby](https://github.com/gatsbyjs/gatsby/blob/master/packages/gatsby/package.json). The fixes below fall outside the version ranges their parent packages allow. Check for updates to the parent packages before adding more overrides.

| Where the package runs | Dependency path | First version with the high-severity fixes |
| --- | --- | --- |
| Local development | [webpack-dev-middleware](https://github.com/advisories/GHSA-g84c-rxfj-3j2c) | 7.4.6 |
| GraphQL code generation | plugin-helpers → [@graphql-tools/utils](https://github.com/advisories/GHSA-7mx3-vvmw-hjmv) | 12.0.1 |
| CSS build | css-minimizer-webpack-plugin → [serialize-javascript](https://github.com/advisories/GHSA-5c6j-r48x-rmvq) | 7.0.3 |
| HTML and SVG parsing | node-html-parser or SVGO → css-select → [domutils](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) | 4.1.0 |
| Image build | gatsby-sharp → [sharp](https://github.com/advisories/GHSA-wq5f-xc86-pv6w) | 0.35.5 |
| URL handling | query-string → [decode-uri-component](https://github.com/advisories/GHSA-qr28-fpjm-wq7f) | 0.5.1 |

## Which install scripts does pnpm skip?

We built and tested the starter on macOS (arm64) and Ubuntu (x64) with Node 24. Neither build needed dependency install scripts. The lockfile already includes prebuilt binaries for the file watcher and LMDB.

The pnpm settings in `package.json` skip Gatsby and CLI setup scripts, polyfill notices, native builds for the watcher, LMDB and msgpackr, and the sharp binary download. Run `pnpm ignored-builds` to see which scripts pnpm blocked.

If your platform lacks a prebuilt binary, check the package's build script before allowing it. The starter doesn't process images. If you add image resizing, review your version of `sharp` and its install script, allow only the scripts you need and test a resize both locally and on the build server.
