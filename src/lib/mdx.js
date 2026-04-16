import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import Article from "@/components/Article";
import CaptionedImage from "@/components/CaptionedImage";
import CaptionedVideo from "@/components/CaptionedVideo";
import Head from "@/components/Head";
import Admonition from "@/components/Admonition";
import CodeBlock from "@/components/CodeBlock";
import Quotation from "@/components/Quotation";
import LinkTo from "@/components/LinkTo";
import BodyParagraph from "@/components/BodyParagraph";

const CONTENT_DIR = path.join(process.cwd(), "content");

const components = {
  CaptionedImage,
  CaptionedVideo,
  Head,
  Admonition,
  CodeBlock,
  Quotation,
  LinkTo,
  BodyParagraph,
  pre: CodeBlock,
};

export const getContentSlugs = () => {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
};

export const getContentBySlug = async (slug) => {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data: frontmatter, content: source } = matter(raw);

  const { content } = await compileMDX({
    source,
    components,
    options: { parseFrontmatter: false },
  });

  return { frontmatter, content };
};

export const getAllFrontmatter = () => {
  const slugs = getContentSlugs();
  return slugs.map((slug) => {
    const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(raw);
    return { slug, ...data };
  });
};
