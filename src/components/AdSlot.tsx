import { siteConfig } from "@/config/site";

type Props = {
  id: string;
  /** Altura reservada em px (evita layout shift). */
  minHeight?: number;
  className?: string;
};

/**
 * Espaço de anúncio com rótulo "Publicidade" e altura reservada.
 * Quando a rede de anúncios for integrada, o código dela entra dentro de `.ad-slot__body`.
 */
export function AdSlot({ id, minHeight = siteConfig.ads.minHeight, className }: Props) {
  return (
    <aside
      className={["ad-slot", className].filter(Boolean).join(" ")}
      aria-label={siteConfig.ads.label}
      data-ad-slot={id}
    >
      <span className="ad-slot__label">{siteConfig.ads.label}</span>
      <div className="ad-slot__body" style={{ minHeight }}>
        {!siteConfig.ads.enabled && <span className="ad-slot__placeholder">Espaço reservado para anúncio</span>}
      </div>
    </aside>
  );
}
