import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { services } from "@/data/mock";
import { fetchService, fetchServices } from "@/lib/api";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { formatCurrency } from "@/lib/utils";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { ServiceCard } from "@/components/organisms/home/ServicesSection";
import { Button } from "@/components/atoms/Button";
import {
  Container,
  OptimizedImage,
  SectionHeading,
} from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await fetchService(slug);
  if (!service) {
    return buildMetadata({ title: "Service not found", noIndex: true });
  }
  return buildMetadata({
    title: service.seo?.meta_title?.replace(" | Bindaas Garden", "") || service.title,
    description: service.seo?.meta_description || service.short_description,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await fetchService(slug);
  if (!service) notFound();

  const all = await fetchServices();
  const related = all.filter((s) => s.slug !== service.slug).slice(0, 3);

  const schema = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.short_description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="section-pad">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <FadeIn>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                <OptimizedImage
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div>
                {service.price_from ? (
                  <p className="text-sm tracking-[0.18em] text-olive-600 uppercase">
                    From {formatCurrency(service.price_from)}
                  </p>
                ) : null}
                <h2 className="mt-3 font-display text-3xl text-forest-900 md:text-4xl">
                  Crafted with horticultural expertise
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                  {service.description}
                </p>

                {service.features?.length ? (
                  <ul className="mt-8 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-forest-800"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-800/10 text-forest-700">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-10 flex flex-wrap gap-4">
                  <Button asChild variant="gold" size="lg">
                    <Link href="/booking">Book site visit</Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <Link href="/contact">Ask a question</Link>
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {related.length ? (
        <section className="section-pad pt-0">
          <Container>
            <FadeIn>
              <SectionHeading
                eyebrow="Continue exploring"
                title="Related services"
              />
            </FadeIn>
            <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => (
                <StaggerItem key={item.id}>
                  <ServiceCard service={item} />
                </StaggerItem>
              ))}
            </StaggerChildren>
          </Container>
        </section>
      ) : null}
    </>
  );
}
