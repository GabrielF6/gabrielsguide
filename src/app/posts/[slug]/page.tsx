import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { MdxContent } from "@/components/MdxContent";
import { PostCard } from "@/components/PostCard";
import { getCategory } from "@/config/site";
import { formatDate, getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { categoryPath, postPath } from "@/lib/url";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = postPath(post.slug);
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      tags: post.tags,
      ...(post.cover ? { images: [{ url: post.cover, alt: post.coverAlt ?? post.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const category = getCategory(post.category);
  const related = getRelatedPosts(post);

  return (
    <article className="post">
      <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]} />
      <header className="post__header">
        {category && (
          <Link className="post__category" href={categoryPath(category.slug)}>
            {category.name}
          </Link>
        )}
        <h1>{post.title}</h1>
        <p className="post__desc">{post.description}</p>
        <p className="post__meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && (
            <>
              {" "}· atualizado em <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </>
          )}{" "}
          · {post.readingMinutes} min de leitura
        </p>
      </header>
      <div className="prose">
        <MdxContent source={post.content} />
      </div>
      <AdSlot id="after-article" />
      {related.length > 0 && (
        <section className="related">
          <h2>Leia também</h2>
          <div className="post-grid">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
