import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { siteConfig } from "@/config/site";
import { getAllPosts } from "@/lib/posts";
import { websiteJsonLd } from "@/lib/seo";

export default function HomePage() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <section className="hero">
        <h1>{siteConfig.name}</h1>
        <p>{siteConfig.description}</p>
      </section>
      {posts.length === 0 ? (
        <p>Nenhum post publicado ainda.</p>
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
