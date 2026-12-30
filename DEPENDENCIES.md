# Gatsby 5.16.2 dependency review

At the pnpm migration, `pnpm audit` reported 39 findings (18 high). Targeted overrides for immutable, lodash, path-to-regexp and tmp reduced that to 31 (12 high, 15 moderate, 4 low, zero critical). These are audit findings, not counts of exploitable paths. Recheck with `pnpm audit` and `pnpm why <package>` when Gatsby updates. Remove each override once its parent resolves a fixed version independently.

## Remaining high-severity findings

The following paths start at [Gatsby](https://github.com/gatsbyjs/gatsby/blob/master/packages/gatsby/package.json). Patched versions require changes outside the installed parents’ dependency ranges. Review upstream releases before forcing incompatible upgrades.

| Context | Dependency path | First version covering the reported high findings |
| --- | --- | --- |
| Local development | [webpack-dev-middleware](https://github.com/advisories/GHSA-g84c-rxfj-3j2c) | 7.4.6 |
| GraphQL code generation | plugin-helpers → [@graphql-tools/utils](https://github.com/advisories/GHSA-7mx3-vvmw-hjmv) | 12.0.1 |
| CSS build | css-minimizer-webpack-plugin → [serialize-javascript](https://github.com/advisories/GHSA-5c6j-r48x-rmvq) | 7.0.3 |
| HTML and SVG parsing | node-html-parser or SVGO → css-select → [domutils](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) | 4.1.0 |
| Image build | gatsby-sharp → [sharp](https://github.com/advisories/GHSA-wq5f-xc86-pv6w) | 0.35.5 |
| URL handling | query-string → [decode-uri-component](https://github.com/advisories/GHSA-qr28-fpjm-wq7f) | 0.5.1 |

The deployed site serves static output. Development middleware and build tools are not running as production servers. Keep development servers local, review untrusted build inputs and recheck client bundles when adding URL handling, user content or server-rendered routes. The starter does not process images. Review sharp before enabling image transforms.
