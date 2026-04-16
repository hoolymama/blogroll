import { notFound } from "next/navigation";
import { getContentBySlug, getContentSlugs } from "@/lib/mdx";
import Article from "@/components/Article";

export const generateStaticParams = () => {
  return getContentSlugs().map((slug) => ({ slug }));
};

const ContentPage = async ({ params }) => {
  const { slug } = await params;
  const result = await getContentBySlug(slug);

  if (!result) return notFound();

  return <Article>{result.content}</Article>;
};

export default ContentPage;
