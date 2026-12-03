import Link from "next/link";
import { siteConfig } from "@/config/site";
import { categoryPath } from "@/lib/url";

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-header__logo">
          {siteConfig.name}
        </Link>
        <nav aria-label="Principal">
          <ul className="site-header__nav">
            {siteConfig.categories.map((c) => (
              <li key={c.slug}>
                <Link href={categoryPath(c.slug)}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
