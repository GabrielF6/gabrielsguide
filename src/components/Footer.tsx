import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          © {year} {siteConfig.name}. {siteConfig.tagline}.
        </p>
        <p className="site-footer__disclosure">{siteConfig.amazon.disclosure}</p>
      </div>
    </footer>
  );
}
