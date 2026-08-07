import Link from "next/link";
import type { Product } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { OptimizedImage } from "@/components/atoms/Typography";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group luxury-card block overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden">
        <OptimizedImage
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        {product.category ? (
          <p className="text-xs tracking-[0.18em] text-olive-600 uppercase">
            {product.category.name}
          </p>
        ) : null}
        <h3 className="mt-2 font-display text-2xl text-forest-900 transition group-hover:text-forest-700">
          {product.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">
          {product.short_description}
        </p>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-base font-medium text-forest-800">
            {formatCurrency(product.price)}
          </span>
          {product.compare_at_price ? (
            <span className="text-sm text-muted line-through">
              {formatCurrency(product.compare_at_price)}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
