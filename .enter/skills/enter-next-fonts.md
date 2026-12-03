---
name: enter-next-fonts
description: Load web fonts from committed WOFF2 files through next/font/local. Use before adding or changing fonts, or when a build or preview fails with next/font/google errors (e.g. Can't resolve '@vercel/turbopack-next/internal/font/google/font').
---

## Why `next/font/google` is not allowed

The Next 16.4 font loader can fail on Google's extensionless, multi-query font URLs (`https://fonts.gstatic.com/l/font?kit=...&skey=...`), in both Turbopack and Webpack. Google serves those URLs intermittently, so a site that compiled yesterday can stop compiling with no code change. When it fails, the root layout cannot compile, every route returns 500, and the preview and publish both break. Typical output:

```
Module not found: Can't resolve '@vercel/turbopack-next/internal/font/google/font'
next/font/google queries have exactly one entry
Import trace: ... src/app/layout.tsx
```

Older projects, including sites upgraded from Vite before this rule existed, may still import from `next/font/google`. A local `CodeGuideline.md` that only says "`next/font` is allowed" predates this rule; follow this skill.

## Rules

- Search the project before editing: `grep -rn "next/font/google" src`. Replace every import you find, not only the one in the error trace.
- Keep the chosen typography exactly: the same families, weights, styles (normal/italic), CSS variable names, `display: "swap"`, and the `className`/`variable` usage on `<html>`/`<body>`. A font repair is not a redesign.
- Put the font files under `src/assets/fonts/<family>/` and declare them in `src/lib/fonts.ts`, which layouts import.
- Keep each family's license file next to its font files.
- Don't fetch fonts during `next build` or `next dev`, and don't add `<link href="https://fonts.googleapis.com/...">` or a CSS `@import` from Google Fonts. That is render-blocking (`perf.font.render_blocking`).
- Don't swap the family for a system font or another typeface, delete the typography, switch bundlers, or change the Next version to make the error go away.
- Don't edit files under `node_modules`.

## IBM Plex is already bundled

`src/lib/fonts.ts` exports IBM Plex Sans (400/500/600) and Mono (400/500) as `fontSans` / `fontMono` with `--font-sans` / `--font-mono`, and `fontVariables` for both. The files and licenses are in `src/assets/fonts/ibm-plex/`. When the site uses that pairing, import `fontVariables` into the layout instead of adding anything.

## Get other font files

Fontsource publishes the Google Fonts families as npm packages with per-weight WOFF2 files and their SIL Open Font License. Download the package into a temporary directory and copy only the files you need:

```bash
tmp="$(mktemp -d)"
(cd "$tmp" && npm pack --silent @fontsource/inter && tar -xzf fontsource-inter-*.tgz)
mkdir -p src/assets/fonts/inter
cp "$tmp"/package/files/inter-latin-{400,500,600}-normal.woff2 src/assets/fonts/inter/
cp "$tmp"/package/LICENSE src/assets/fonts/inter/LICENSE.txt
rm -rf "$tmp"
```

- The package name is the family in lower-case kebab case: `Instrument_Serif` → `@fontsource/instrument-serif`, `JetBrains_Mono` → `@fontsource/jetbrains-mono`.
- File names are `<family>-<subset>-<weight>-<style>.woff2`, for example `instrument-serif-latin-400-italic.woff2`. List `package/files/` when unsure.
- Copy one file per weight and style the code uses. Add a subset beyond `latin` (such as `latin-ext`, `cyrillic`, `vietnamese`) only when the site's content needs it, with one `src` entry per file.
- If a family has no Fontsource package, ask the user for licensed WOFF2 files instead of substituting another typeface.

## Declare the fonts

`path` is relative to the file that calls `localFont`.

```ts
// src/lib/fonts.ts
import localFont from "next/font/local";

export const inter = localFont({
  src: [
    { path: "../assets/fonts/inter/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/inter/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/inter/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});
```

Then import these exports in the layouts that used the Google ones, keeping the same variable names so existing CSS and Tailwind configuration keep working.

## Verify

- `grep -rn "next/font/google" src` returns nothing.
- The preview's home page and at least one other route render without a compile error, and the text still uses the intended families.
- `pnpm typecheck` and `pnpm seo:verify` pass with no `perf.font.*` issues. Report anything you could not run.
