# Shenghui Wang — Personal Academic Website

Multilingual personal academic website for Shenghui Wang (王盛辉 / 王　盛輝),
an environmental systems and AI researcher.

## Website

[wangshenghui0623.github.io](https://wangshenghui0623.github.io)

The site supports Chinese, Japanese, and English, remembers the visitor's
language choice, and presents research interests, education, frontline work
experience, and teaching.

## Local development

Requires Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

## Builds

- `npm run build:pages` creates the static GitHub Pages site in `out/`.
- `npm run build` verifies the original Sites-compatible build.

Pushing to `main` deploys the static build through GitHub Actions.
