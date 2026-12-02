import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { productHref, type Product } from "@/lib/products";

export const enquireHref = (requirement: string) => `/contact-us/?requirement=${encodeURIComponent(requirement)}#enquire`;

/** Compact product card with a stretched link and a separate Enquire action. */
export function ProductCard({ product, index = 0, tone = "teal" }: { product: Product; index?: number; tone?: "teal" | "coral" }) {
  return (
    <article className={`p-card p-card--${tone}`} data-reveal style={{ "--reveal-delay": (index % 3) * 90 } as React.CSSProperties}>
      <span className="p-card__icon" aria-hidden="true">
        <Icon name={product.icon} />
      </span>
      <h3 className="p-card__title">
        <Link href={productHref(product.slug)} className="p-card__link">
          {product.name}
        </Link>
      </h3>
      <p className="p-card__text">{product.short}</p>
      <div className="p-card__foot">
        <span className="link" aria-hidden="true">
          Learn more <Icon name="arrow-right" />
        </span>
        <Link href={enquireHref(product.requirement)} className="p-card__enquire" aria-label={`Enquire about ${product.name}`}>
          Enquire Now
        </Link>
      </div>
    </article>
  );
}
