import type { Metadata } from "next";
import { fetchServices } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { ServiceCard } from "@/components/organisms/home/ServicesSection";
import { Container } from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Explore Bindaas Garden services — landscape design, terrace gardens, maintenance, vertical gardens, and more.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await fetchServices();

  return (
    <>
      <PageHero
        eyebrow="What We Craft"
        title="Services for every outdoor vision"
        description="From first sketch to lifelong care — luxury landscaping, living walls, edible gardens, and refined plant experiences."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <FadeIn>
            <p className="max-w-2xl text-muted">
              Each engagement is tailored to your architecture, climate, and
              lifestyle. Browse our full studio offering below.
            </p>
          </FadeIn>

          <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>
    </>
  );
}
