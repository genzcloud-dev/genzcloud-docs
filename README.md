# GENZCLOUD Docs

Original, standalone developer documentation inspired by the organization of [Wasmer Docs](https://docs.wasmer.io/). No Wasmer source code, artwork or text is included. The header wordmark and cloud/G icon are the original official GENZCLOUD website PNG assets, copied without modification. The icon is also used for the favicon and footer.

## Local development

Requires Node.js 22.12+; the build has no third-party runtime dependencies.

```sh
npm install
npm run build
npm test
npm run dev
```

Open the printed localhost address. The static output is `dist/`. To deploy on GENZCLOUD, use an approved Developer Beta account and upload a ZIP **containing the contents of dist**, select Static site, and deploy. Do not upload the whole source tree as a React/Vite app. The public source repository builds with the GitHub Pages workflow. The intended live documentation address is https://docs.genzcloud.site/.

## Edit content

- `content/pages.json`: ordered navigation, page titles and descriptions.
- `content/**/*.md`: documentation content; simple Markdown headings, lists, links, code, tables and fenced code blocks.
- `assets/`: original responsive styles, search, theme and menu behavior.
- `scripts/build.mjs`: deterministic static-site generator; validates pages and renders navigation, headings and search data.
- `scripts/serve.mjs`: local preview and optional rebuild/watch.
- `test/`: links, structure, search, content and HTTP preview tests.

The documentation describes the current Developer Beta. CLI v0.2 browser device login is enabled on hosted Developer Beta; other servers require server enablement. Keep feature descriptions aligned with the live server; don't advertise planned capabilities as available.

