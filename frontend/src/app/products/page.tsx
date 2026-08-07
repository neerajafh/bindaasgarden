import type { Metadata } from "next";
import { fetchProducts } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { ProductCard } from "@/components/molecules/ProductCard";
import { Container } from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "Shop",
  description:
    "Premium planters, tools, soils, and garden essentials curated by Bindaas Garden.",
  path: "/products",
});

export default async function ProductsPage() {
  const products = await fetchProducts();

  return (
    <>
      <PageHero
        eyebrow="Shop"
        title="Essentials for refined gardens"
        description="Curated planters, tools, soils, and finishing touches — selected for beauty and lasting quality."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shop" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <FadeIn>
            <p className="max-w-2xl text-muted">
              Every product is chosen to complement the gardens we design —
              thoughtful materials, quiet finishes, professional performance.
            </p>
          </FadeIn>

          <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>
    </>
  );
}
