import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/mock";
import { fetchProduct, fetchProducts } from "@/lib/api";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { formatCurrency } from "@/lib/utils";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { ProductCard } from "@/components/molecules/ProductCard";
import { Button } from "@/components/atoms/Button";
import {
  Container,
  OptimizedImage,
  SectionHeading,
} from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) {
    return buildMetadata({ title: "Product not found", noIndex: true });
  }
  return buildMetadata({
    title: product.seo?.meta_title || product.title,
    description: product.seo?.meta_description || product.short_description,
    path: `/products/${product.slug}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) notFound();

  const all = await fetchProducts();
  const related = all
    .filter(
      (p) =>
        p.slug !== product.slug &&
        p.category?.slug === product.category?.slug
    )
    .slice(0, 3);
  const relatedFallback =
    related.length > 0
      ? related
      : all.filter((p) => p.slug !== product.slug).slice(0, 3);

  const gallery = product.gallery?.length
    ? product.gallery
    : [product.image];

  const schema = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: product.title, path: `/products/${product.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow={product.category?.name || "Product"}
        title={product.title}
        description={product.short_description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/products" },
          { label: product.title },
        ]}
      />

      <section className="section-pad">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <FadeIn>
              <div className="space-y-4">
                <div className="relative aspect-square overflow-hidden rounded-[1.75rem]">
                  <OptimizedImage
                    src={gallery[0]}
                    alt={product.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                {gallery.length > 1 ? (
                  <div className="grid grid-cols-3 gap-3">
                    {gallery.slice(1).map((src) => (
                      <div
                        key={src}
                        className="relative aspect-square overflow-hidden rounded-2xl"
                      >
                        <OptimizedImage
                          src={src}
                          alt={`${product.title} detail`}
                          fill
                          sizes="20vw"
                        />
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl text-forest-900">
                    {formatCurrency(product.price)}
                  </span>
                  {product.compare_at_price ? (
                    <span className="text-lg text-muted line-through">
                      {formatCurrency(product.compare_at_price)}
                    </span>
                  ) : null}
                </div>

                <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
                  {product.description || product.short_description}
                </p>

                {product.specifications &&
                Object.keys(product.specifications).length > 0 ? (
                  <div className="mt-10">
                    <h2 className="font-display text-2xl text-forest-900">
                      Specifications
                    </h2>
                    <dl className="mt-4 divide-y divide-[var(--line)]">
                      {Object.entries(product.specifications).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex items-center justify-between gap-4 py-3"
                          >
                            <dt className="text-sm text-muted">{key}</dt>
                            <dd className="text-sm font-medium text-forest-800">
                              {value}
                            </dd>
                          </div>
                        )
                      )}
                    </dl>
                  </div>
                ) : null}

                <div className="mt-10 flex flex-wrap gap-4">
                  <Button asChild variant="gold" size="lg">
                    <Link href="/contact">Enquire to purchase</Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <Link href="/booking">Book a consultation</Link>
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {relatedFallback.length ? (
        <section className="section-pad pt-0">
          <Container>
            <FadeIn>
              <SectionHeading
                eyebrow="You may also like"
                title="Related products"
              />
            </FadeIn>
            <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {relatedFallback.map((item) => (
                <StaggerItem key={item.id}>
                  <ProductCard product={item} />
                </StaggerItem>
              ))}
            </StaggerChildren>
          </Container>
        </section>
      ) : null}
    </>
  );
}
