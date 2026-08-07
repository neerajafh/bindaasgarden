import Link from "next/link";
import type { Plant } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { OptimizedImage } from "@/components/atoms/Typography";

export function PlantCard({
  plant,
  href,
}: {
  plant: Plant;
  href?: string;
}) {
  const content = (
    <>
      <div className="relative aspect-[4/5] overflow-hidden">
        <OptimizedImage
          src={plant.image}
          alt={plant.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        {plant.scientific_name ? (
          <p className="text-xs tracking-[0.14em] text-olive-600 italic">
            {plant.scientific_name}
          </p>
        ) : null}
        <h3 className="mt-2 font-display text-2xl text-forest-900">{plant.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">
          {plant.short_description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted">
          {plant.care_level ? <span>{plant.care_level} care</span> : null}
          {plant.light ? (
            <>
              <span className="h-1 w-1 rounded-full bg-gold-500" />
              <span>{plant.light}</span>
            </>
          ) : null}
        </div>
        {plant.price != null ? (
          <p className="mt-4 text-base font-medium text-forest-800">
            {formatCurrency(plant.price)}
          </p>
        ) : null}
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className="group luxury-card block overflow-hidden">
        {content}
      </Link>
    );
  }

  return (
    <article className="group luxury-card overflow-hidden">{content}</article>
  );
}
