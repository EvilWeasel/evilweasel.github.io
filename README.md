# Tobias Wehrle · Portfolio

A static Astro site at <https://evilweasel.github.io/>. The teaching material
is deployed independently from [EvilWeasel/docs](https://github.com/EvilWeasel/docs).

## Development

Use Node.js 24 LTS.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

The page and portfolio content are in `src/pages/index.astro`; styles live in
`src/styles/portfolio.css`. The site builds without browser-side JavaScript.
GitHub Actions publishes the static output to GitHub Pages from `main`.
