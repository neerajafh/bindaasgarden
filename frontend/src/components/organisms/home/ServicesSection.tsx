import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types";
import { OptimizedImage } from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";
import { SectionHeading, Container } from "@/components/atoms/Typography";
import { Button } from "@/components/atoms/Button";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group luxury-card block overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <OptimizedImage
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
        <div className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-forest-800 opacity-0 transition group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl text-forest-900">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {service.short_description}
        </p>
        <span className="mt-4 inline-flex text-sm font-medium text-olive-600">
          Explore service
        </span>
      </div>
    </Link>
  );
}

export function ServicesSection({ services }: { services: Service[] }) {
  const featured = services.filter((s) => s.is_featured).slice(0, 6);

  return (
    <section className="section-pad">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <FadeIn>
            <SectionHeading
              eyebrow="What We Craft"
              title="Services for every outdoor vision"
              description="From first sketch to lifelong care — luxury landscaping, living walls, edible gardens, and refined plant experiences."
            />
          </FadeIn>
          <FadeIn delay={0.15}>
            <Button asChild variant="secondary">
              <Link href="/services">View all services</Link>
            </Button>
          </FadeIn>
        </div>

        <StaggerChildren className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  );
}
