import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/PostCard";
import { categories, getCategory } from "@/config/site";
import { getPostsByCategory } from "@/lib/posts";
import { categoryPath } from "@/lib/url";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: categoryPath(category.slug) },
    openGraph: { url: categoryPath(category.slug), title: category.name, description: category.description },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const posts = getPostsByCategory(category.slug);
  return (
    <>
      <section className="hero">
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </section>
      {posts.length === 0 ? (
        <p>Nenhum post nesta categoria ainda.</p>
      ) : (
        <div className="post-grid">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </>
  );
}
