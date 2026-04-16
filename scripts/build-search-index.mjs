import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import matter from "gray-matter";
import siteConfig from "../site.config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const CONTENT_DIR = path.join(__dirname, "..", "content");
const OUTPUT_DIR = path.join(__dirname, "..", "public", "data");
const OUTPUT_FILE = path.join(OUTPUT_DIR, "search-index.json");

if (!fs.existsSync(CONTENT_DIR)) {
  console.log("No content directory found. Skipping search index build.");
  process.exit(0);
}

const protectedSlugs = new Set(
  siteConfig.pages.filter((p) => p.password).map((p) => p.slug)
);

const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));

const index = files
  .map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    if (protectedSlugs.has(slug)) return null;

    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const { data, content } = matter(raw);

    const plainText = content
      .replace(/<[^>]+>/g, "")
      .replace(/\{`[^`]*`\}/g, "")
      .replace(/import\s+.*$/gm, "")
      .replace(/export\s+.*$/gm, "")
      .replace(/```[\s\S]*?```/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    return {
      slug,
      title: data.title || slug,
      description: data.description || "",
      text: plainText,
    };
  })
  .filter(Boolean);

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(index));

const skipped = files.length - index.length;
console.log(
  `Search index built: ${index.length} public pages` +
    (skipped ? `, ${skipped} protected page${skipped === 1 ? "" : "s"} skipped` : "") +
    `, ${(fs.statSync(OUTPUT_FILE).size / 1024).toFixed(1)} KB`
);
