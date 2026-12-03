import { siteConfig } from "@/config/site";
import { amazonProductUrl } from "@/lib/affiliate";

type Props = {
  asin: string;
  title: string;
  image?: string;
  /** Texto de preço opcional. Preço da Amazon muda; prefira "Ver preço". */
  price?: string;
  description?: string;
  cta?: string;
};

/** Card de produto da Amazon com link de afiliado (rel="sponsored"). */
export function AmazonProduct({ asin, title, image, price, description, cta = "Ver na Amazon" }: Props) {
  const href = amazonProductUrl(asin);
  return (
    <aside className="amazon-product" data-asin={asin.toUpperCase()}>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="amazon-product__image" src={image} alt={title} width={120} height={160} loading="lazy" />
      )}
      <div className="amazon-product__info">
        <span className="amazon-product__badge">Link de afiliado</span>
        <p className="amazon-product__title">{title}</p>
        {description && <p className="amazon-product__desc">{description}</p>}
        {price && <p className="amazon-product__price">{price}</p>}
        <a className="amazon-product__cta" href={href} target="_blank" rel="sponsored nofollow noopener noreferrer">
          {cta}
        </a>
        <p className="amazon-product__disclosure">{siteConfig.amazon.disclosure}</p>
      </div>
    </aside>
  );
}
