# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Next.js dev server at http://localhost:3000
- `npm run build` — builds the search index (`scripts/build-search-index.js`), then `next build`. The search index step is required; `npm run dev` does not run it, so `/data/search-index.json` will be stale until the next build
- `npm start` — run the production build
- `npm run lint` — no linter configured (prints a message)
- No test runner is configured

## Architecture

This is a Next.js 16 App Router portfolio template (JavaScript, not TypeScript) that renders MDX case studies. MUI v9 + Emotion drive styling. Path alias: `@/*` → `./src/*`.

### site.config.js is the single source of truth

The file at the repo root (`site.config.js`) is imported directly by runtime code — not just configuration data. Changing it affects:

- `src/middleware.js` — builds the protected-route map and matching cookie names (`auth_<slug>`) at import time from `pages[].password`
- `src/app/api/unlock/route.js` — reads `masterPassword` and per-page passwords to validate unlock submissions
- `src/lib/theme.js` — reads `colors` to build the MUI theme
- `src/app/layout.js` — builds the Google Fonts URL from `fonts.heading` / `fonts.body` and injects `--font-heading` / `--font-body` CSS variables
- `src/components/CommonLayout.jsx` — builds the sidebar nav from `pages[]`
- `src/app/page.js` — home page cards come from `pages[]` cross-referenced with MDX frontmatter

Adding a page requires **both** creating `content/<slug>.mdx` **and** adding `{ slug, label }` to `pages[]` in `site.config.js`. The MDX file alone won't appear in the nav.

### Password protection flow

1. Middleware (matcher excludes `api`, `_next`, `unlock`, `favicon.ico`) checks each request against the protected-page map. Missing/invalid cookie → redirect to `/unlock?section=<slug>&redirect=<path>`.
2. `UnlockForm` POSTs `{ section, password }` to `/api/unlock`.
3. The API route sets httpOnly cookie `auth_<slug>=granted` (1-year maxAge). `masterPassword` sets all cookies at once.
4. Cookies are checked by name match — renaming a slug invalidates existing unlocks.

Passwords are stored in plaintext in `site.config.js` and committed. The repo is expected to be private.

### MDX rendering

`src/lib/mdx.js` uses `next-mdx-remote/rsc` `compileMDX` with an explicit `components` allowlist. **MDX files can only use components listed in that map** (`CaptionedImage`, `CaptionedVideo`, `Head`, `Admonition`, `CodeBlock`, `Quotation`, `LinkTo`, `BodyParagraph`). To expose a new component to content authors, add it to both the import block and the `components` object in `src/lib/mdx.js`.

Routing: `src/app/[slug]/page.jsx` uses `generateStaticParams` over `content/*.mdx` — pages are statically generated at build time. Frontmatter (`title`, `description`) is parsed with `gray-matter`.

### Search

Build-time: `scripts/build-search-index.js` strips JSX/imports/code fences from each `.mdx` and writes `public/data/search-index.json`.

Client-time: `SearchBox.jsx` fetches that JSON and builds a Fuse.js index (weighted title > description > text). It degrades silently if the JSON is missing. Because the index is a build artifact, search results don't reflect content edits during `next dev` until you re-run `npm run build` (or the script directly).

## Editing boundaries

Template consumers are expected to touch only `site.config.js`, `content/*.mdx`, and `public/assets/**`. Everything under `src/` is framework code. When making framework changes, preserve this boundary — don't push styling/copy decisions that belong in `site.config.js` into component code.

## Further docs

`docs/GUIDE.md` is the end-user (artist) guide — component props, config reference, deploy steps. Treat it as user-facing documentation: keep it in sync when changing the allowlisted MDX components or `site.config.js` shape.
