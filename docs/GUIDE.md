# Blogroll — Artist's Guide

A portfolio template for case studies and project write-ups. Write in markdown, customize the theme, deploy to Vercel.

## Contents

- [Quick Start](#quick-start)
  - [Commands](#commands)
- [Project Structure](#project-structure)
- [Writing Content](#writing-content)
  - [Creating a New Page](#creating-a-new-page)
  - [Markdown Basics](#markdown-basics)
  - [Components](#components) — `CaptionedImage`, `CaptionedVideo`, `Admonition`, code blocks, `Quotation`
  - [Adding Images and Videos](#adding-images-and-videos)
  - [Search](#search)
- [Customization](#customization)
  - [site.config.js Reference](#siteconfigjs-reference)
  - [Changing Colors](#changing-colors)
  - [Changing Fonts](#changing-fonts)
  - [Password Protection](#password-protection)
- [From template to live site](#from-template-to-live-site)
  - [1. Create your own copy on GitHub](#1-create-your-own-copy-on-github)
  - [2. Clone it to your computer](#2-clone-it-to-your-computer)
  - [3. Run it locally](#3-run-it-locally)
  - [4. Edit your site](#4-edit-your-site)
  - [5. Deploy on Vercel](#5-deploy-on-vercel)
  - [6. (Optional) Add a custom domain](#6-optional-add-a-custom-domain)
  - [Troubleshooting](#troubleshooting)

## Quick Start

1. Click **"Use this template"** on GitHub to create your own copy
2. Clone your new repo and run `npm install`
3. Edit `site.config.js` with your details (name, bio, colors, etc.)
4. Create your first page: add a `.mdx` file in `content/`
5. Add images to `public/assets/your-project/`
6. Run `npm run dev` to preview at http://localhost:3000
7. Push to GitHub — Vercel deploys automatically

> **Important:** Keep your GitHub repo **private**. Passwords are stored in `site.config.js`.

### Commands

- `npm run dev` — local preview with hot reload
- `npm run build` — production build (Vercel runs this for you; use it locally if you want to double-check before pushing)
- `npm start` — serve the production build locally after `npm run build`

## Project Structure

You only need to touch 3 things:

| What | Where | Purpose |
|------|-------|---------|
| **Config** | `site.config.js` | Your name, colors, fonts, nav, passwords |
| **Content** | `content/*.mdx` | Your case study pages |
| **Media** | `public/assets/` | Images and videos |

Everything in `src/` is framework code — you don't need to edit it.

## Writing Content

### Creating a New Page

1. Create a file in `content/` — e.g. `content/my-project.mdx`
2. Add frontmatter at the top:

```yaml
---
title: "My Project"
description: "A short description for the home page card."
---
```

3. Add the page to your nav in `site.config.js`:

```js
pages: [
  { slug: "my-project", label: "My Project" },
],
```

4. Write your content below the frontmatter using markdown.

### Markdown Basics

Full reference: [Markdown Guide — Basic Syntax](https://www.markdownguide.org/basic-syntax/).

```markdown
# Heading 1
## Heading 2
### Heading 3

Regular paragraph text. **Bold text**. *Italic text*.

- Bullet point
- Another bullet

1. Numbered list
2. Second item

[Link text](https://example.com)

> Block quote
```

### Components

For richer content, use these components directly in your `.mdx` files. No imports needed. Only the components listed below are available — other components can't be used in MDX without editing framework code.

#### CaptionedImage

Display an image with an optional caption:

```jsx
<CaptionedImage
  src="/assets/my-project/screenshot.png"
  alt="Description of the image"
  caption="This appears below the image"
  size={600}
/>
```

Props:
- `src` — path to image (required)
- `alt` — description for accessibility (required)
- `caption` — text below the image
- `size` — max width in pixels (default: 500)

#### CaptionedVideo

Embed a video with play / pause / rewind / fullscreen controls. A "View at actual size" link under the player opens the file in a new tab at its native resolution.

```jsx
<CaptionedVideo
  src="/assets/my-project/demo.mp4"
  caption="A walkthrough of the feature"
  size={600}
/>
```

Props:
- `src` — path to video file (required)
- `caption` — text below the video
- `size` — max width in pixels (default: 500)
- `showFullSizeLink` — set to `false` to hide the "View at actual size" link (default: `true`)

#### Admonition

A highlighted callout box:

```jsx
<Admonition title="Note">
  Important information goes here.
</Admonition>
```

Props:
- `title` — heading text (default: "Note")

#### Code blocks

Use standard markdown fenced code blocks with the language tag. They are syntax-highlighted automatically:

````markdown
```python
def hello():
    print("Hello, world!")
```
````

Common language tags: `python`, `javascript`, `typescript`, `jsx`, `bash`, `cpp`, `c`, `rust`, `go`, `sql`, `json`, `yaml`.

#### Quotation

A styled pull quote:

```jsx
<Quotation
  quote="Design is not just what it looks like. Design is how it works."
  author="Steve Jobs"
/>
```

Props:
- `quote` — the quote text (required)
- `author` — attribution (required)

### Adding Images and Videos

1. Create a folder for your project: `public/assets/my-project/`
2. Drop your files in there (`.png`, `.jpg`, `.mp4`)
3. Reference them by path in your MDX: `src="/assets/my-project/photo.png"`

### Search

The sidebar includes a search box that matches against page titles, descriptions, and body text.

- **Build-time index.** The index is generated during `npm run build` and written to `public/data/search-index.json`. New or edited pages will not appear in search results while running `npm run dev`. Re-run `npm run build` (or deploy) to refresh the index.
- **Protected pages are excluded.** Any page whose config entry has a `password` is skipped when the index is built. The title, description, and body text of a protected page are never shipped to the browser — not even after the visitor unlocks the page. If you want a page to be searchable, don't give it a password.

## Customization

### site.config.js Reference

```js
export default {
  // Your name — shown on the home page
  name: "Your Name",

  // Browser tab title
  title: "My Portfolio",

  // Short bio — shown on the home page
  bio: "A short bio.",

  // Avatar image path (optional — set to null to hide)
  avatar: "/assets/home/avatar.jpg",

  // Social links shown in footer (all optional — remove lines you don't need)
  socials: {
    github: "https://github.com/you",
    linkedin: "https://linkedin.com/in/you",
    twitter: "https://twitter.com/you",
  },

  // Theme colors
  colors: {
    primary: "#f58343",       // Accent: nav highlights, headings
    text: "#f0e0bb",          // Main body text
    textSecondary: "#a69686", // Muted/secondary text
    background: "#0c0c0c",   // Page background
    surface: "#181818",       // Cards, sidebar
    border: "#203040",        // Borders and dividers
    link: "#05d3c3",          // Inline links in body text
  },

  // Fonts — any name from https://fonts.google.com
  fonts: {
    heading: "Montserrat",
    body: "Montserrat",
  },

  // Navigation — order here = order in sidebar
  pages: [
    { slug: "my-project", label: "My Project" },
    { slug: "secret-work", label: "Secret Work", password: "mypassword" },
  ],

  // Master password unlocks ALL protected pages (optional)
  masterPassword: "masterkey",
}

 

```

### Changing Colors

All color values are hex codes. Change them in `site.config.js` and the entire site updates.

| Color | What it affects |
|-------|----------------|
| `primary` | Nav highlights, headings, buttons |
| `text` | Main body text |
| `textSecondary` | Captions, muted text |
| `background` | Page background |
| `surface` | Cards, sidebar background |
| `border` | Borders and dividers |
| `link` | Inline links in body copy (pick something legible against `background`) |

### Changing Fonts

Browse fonts at [fonts.google.com](https://fonts.google.com). Copy the exact font name and paste it into your config:

```js
fonts: {
  heading: "Playfair Display",
  body: "Inter",
},
```

### Password Protection

Add a `password` field to any page in the `pages` array:

```js
{ slug: "client-work", label: "Client Work", password: "secretpass" }
```

The page shows a lock icon in the nav. Visitors must enter the password once — a cookie remembers them for a year.

The `masterPassword` unlocks all protected pages at once. Set it to `null` to disable.

## From template to live site

This walks you through the full setup: forking the template on GitHub, cloning it locally, editing content, and deploying on Vercel. If you already have a GitHub account and Git installed, this takes ~15 minutes.

### 1. Create your own copy on GitHub

1. Open the template repo on GitHub in a browser.
2. Click the green **"Use this template"** button, then **"Create a new repository"**.
3. Pick an owner (your user or an org) and a name. Anything you like — this guide uses `my-portfolio` as a stand-in; substitute yours wherever it appears below.
4. **Set visibility to Private.** This is important: passwords are stored in plaintext in `site.config.js`, so a public repo would expose them.
5. Click **"Create repository"**. GitHub gives you a fresh copy of the template under your account.

### 2. Clone it to your computer

Open a terminal and run (replace `<your-username>` and `<your-repo>` with what you picked in step 1):

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
```

If `git` isn't installed, grab it from [git-scm.com](https://git-scm.com). If `npm` isn't installed, install [Node.js](https://nodejs.org) (v20 or later) — `npm` comes bundled.

### 3. Run it locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll see the default "Your Name" placeholder home page. Leave this running — it hot-reloads every time you save a file.

### 4. Edit your site

In a separate terminal (or your editor), make it yours:

1. **`site.config.js`** — replace `name`, `title`, `bio`, socials, and colors. Save. The browser should reload instantly.
2. **`content/example.mdx`** — either edit this file in place or rename it (e.g. to `content/first-project.mdx`) and add a matching entry in `pages[]`.
3. **`public/assets/`** — drop your images and videos into a subfolder per project.

Commit your changes as you go:

```bash
git add .
git commit -m "make it mine"
git push
```

### 5. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account. If this is your first Vercel project, accept the GitHub permission prompt so Vercel can read your repos.
2. On the dashboard click **"Add New…" → "Project"**.
3. Find your repo in the list and click **"Import"**. (If you don't see it, click **"Adjust GitHub App Permissions"** and grant access to the repo.)
4. Vercel auto-detects Next.js. Leave every setting at its default — build command and output directory are already correct.
5. Click **"Deploy"**. The first build takes ~1–2 minutes.
6. When it finishes, Vercel gives you a URL based on your repo name (e.g. `my-portfolio-abc123.vercel.app`). That's your site — live on the public internet.

From now on, every `git push` to your `main` branch auto-deploys a new version. Pull requests get preview deployments with their own URLs.

### 6. (Optional) Add a custom domain

1. In the Vercel dashboard, open your project → **Settings** → **Domains**.
2. Enter your domain (e.g. `mysite.com`) and click **Add**.
3. Vercel shows you the DNS records to create at your registrar (usually an `A` record pointing to `76.76.21.21`, or a `CNAME` for a subdomain).
4. Add those records at your domain registrar (GoDaddy, Namecheap, Cloudflare, Squarespace, etc.). Propagation takes anywhere from seconds to a couple of hours.
5. Once DNS resolves, Vercel auto-issues an SSL certificate. Your site is then live at your custom domain.

### Troubleshooting

- **Build fails on Vercel with "Module not found"** — you probably forgot to commit a file. Run `git status`, then commit and push the missing files.
- **Passwords don't persist after a page refresh** — check that you're running on `localhost` (dev) or HTTPS (prod). The cookie is `httpOnly` and in production it's also `secure`, so plain-HTTP prod deploys won't store it.
- **New pages don't appear in search** — search is indexed at build time. Re-deploy (any push) or run `npm run build` locally.
