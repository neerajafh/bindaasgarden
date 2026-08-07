import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-forest-950 pt-36 pb-20 text-white md:pt-44 md:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(196,163,90,0.16),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(139,154,91,0.18),transparent_35%)]" />
      <div className="noise-overlay" />
      <div className="container-luxury relative">
        {breadcrumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/55">
              {breadcrumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/80">{crumb.label}</span>
                  )}
                  {index < breadcrumbs.length - 1 ? (
                    <ChevronRight className="h-3.5 w-3.5" />
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {eyebrow ? (
          <p className="text-xs tracking-[0.24em] text-gold-400 uppercase">{eyebrow}</p>
        ) : null}
        <h1
          className={cn(
            "mt-4 max-w-4xl font-display text-4xl leading-[1.05] md:text-6xl lg:text-7xl"
          )}
        >
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
