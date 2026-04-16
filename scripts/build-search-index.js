const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const CONTENT_DIR = path.join(__dirname, "..", "content");
const OUTPUT_DIR = path.join(__dirname, "..", "public", "data");
const OUTPUT_FILE = path.join(OUTPUT_DIR, "search-index.json");

if (!fs.existsSync(CONTENT_DIR)) {
  console.log("No content directory found. Skipping search index build.");
  process.exit(0);
}

const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));

const index = files.map((file) => {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
  const { data, content } = matter(raw);

  // Strip MDX/JSX tags and get plain text
  const plainText = content
    .replace(/<[^>]+>/g, "")        // remove HTML/JSX tags
    .replace(/\{`[^`]*`\}/g, "")   // remove template literal props
    .replace(/import\s+.*$/gm, "") // remove import statements
    .replace(/export\s+.*$/gm, "") // remove export statements
    .replace(/```[\s\S]*?```/g, "") // remove code blocks
    .replace(/\n{3,}/g, "\n\n")    // collapse multiple newlines
    .trim();

  return {
    slug,
    title: data.title || slug,
    description: data.description || "",
    text: plainText,
  };
});

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(index));

console.log(
  `Search index built: ${index.length} pages, ${(
    fs.statSync(OUTPUT_FILE).size / 1024
  ).toFixed(1)} KB`
);
