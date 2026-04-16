# Blogroll — Artist's Guide

A portfolio template for case studies and project write-ups. Write in markdown, customize the theme, deploy to Vercel.

## Quick Start

1. Click **"Use this template"** on GitHub to create your own copy
2. Clone your new repo and run `npm install`
3. Edit `site.config.js` with your details (name, bio, colors, etc.)
4. Create your first page: add a `.mdx` file in `content/`
5. Add images to `public/assets/your-project/`
6. Run `npm run dev` to preview at http://localhost:3000
7. Push to GitHub — Vercel deploys automatically

> **Important:** Keep your GitHub repo **private**. Passwords are stored in `site.config.js`.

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

For richer content, use these components directly in your `.mdx` files. No imports needed.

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

Embed a video with play/pause controls:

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

#### Admonition

A highlighted callout box:

```jsx
<Admonition title="Note">
  Important information goes here.
</Admonition>
```

Props:
- `title` — heading text (default: "Note")

#### CodeBlock

Syntax-highlighted code:

```jsx
<CodeBlock language="python">
{`def hello():
    print("Hello, world!")`}
</CodeBlock>
```

Props:
- `language` — programming language (e.g. "javascript", "python", "bash")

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
    primary: "#f58343",       // Accent: nav highlights, links, headings
    text: "#f0e0bb",          // Main body text
    textSecondary: "#a69686", // Muted/secondary text
    background: "#0c0c0c",   // Page background
    surface: "#181818",       // Cards, sidebar
    border: "#203040",        // Borders and dividers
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

All 6 color values are hex codes. Change them in `site.config.js` and the entire site updates.

| Color | What it affects |
|-------|----------------|
| `primary` | Nav highlights, links, headings, buttons |
| `text` | Main body text |
| `textSecondary` | Captions, muted text |
| `background` | Page background |
| `surface` | Cards, sidebar background |
| `border` | Borders and dividers |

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

## Deploying to Vercel

1. Push your repo to GitHub (make sure it's **private**)
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" and import your repo
4. Vercel auto-detects Next.js — click "Deploy"
5. Your site is live at `your-project.vercel.app`

### Custom Domain (Optional)

In Vercel dashboard → your project → Settings → Domains → add your domain and follow the DNS instructions.
