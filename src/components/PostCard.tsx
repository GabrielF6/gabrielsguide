import Link from "next/link";
import { getCategory } from "@/config/site";
import { formatDate, type Post } from "@/lib/posts";
import { categoryPath, postPath } from "@/lib/url";

type Props = {
  post: Pick<Post, "slug" | "title" | "description" | "date" | "category" | "cover" | "coverAlt" | "readingMinutes">;
};

export function PostCard({ post }: Props) {
  const category = getCategory(post.category);
  return (
    <article className="post-card">
      {post.cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="post-card__cover" src={post.cover} alt={post.coverAlt ?? ""} width={640} height={360} loading="lazy" />
      )}
      <div className="post-card__body">
        {category && (
          <Link className="post-card__category" href={categoryPath(category.slug)}>
            {category.name}
          </Link>
        )}
        <h2 className="post-card__title">
          <Link href={postPath(post.slug)}>{post.title}</Link>
        </h2>
        <p className="post-card__desc">{post.description}</p>
        <p className="post-card__meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min de leitura
        </p>
      </div>
    </article>
  );
}
