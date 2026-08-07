import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CalendarDays, Leaf, Sparkles } from "lucide-react";
import { fetchPlants } from "@/lib/api";
import { IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { PlantRentalInquiryForm } from "@/components/organisms/forms/PlantRentalInquiryForm";
import { PlantCard } from "@/components/molecules/PlantCard";
import { Button } from "@/components/atoms/Button";
import {
  Container,
  OptimizedImage,
  SectionHeading,
} from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "Plant Rental",
  description:
    "Corporate and event plant rental by Bindaas Garden — styled greenery for offices, weddings, and hospitality.",
  path: "/plant-rental",
});

const BENEFITS = [
  {
    icon: Building2,
    title: "Corporate-ready",
    description:
      "Reception desks, meeting rooms, and campuses styled and maintained for you.",
  },
  {
    icon: CalendarDays,
    title: "Event staging",
    description:
      "Temporary installations for weddings, launches, and private celebrations.",
  },
  {
    icon: Leaf,
    title: "Healthy specimens",
    description:
      "Only camera-ready plants from our nursery — swapped if anything underperforms.",
  },
  {
    icon: Sparkles,
    title: "Full styling",
    description:
      "Vessels, placement, and seasonal refresh included in every rental plan.",
  },
];

const PLANS = [
  {
    name: "Event Day",
    price: "From ₹8,999",
    description: "Single-day styling for weddings, launches, and celebrations.",
    features: ["Delivery & setup", "Styled vessels", "Same-day pickup"],
  },
  {
    name: "Office Monthly",
    price: "From ₹14,999",
    description: "Ongoing greenery for workplaces with scheduled care visits.",
    features: ["Plant rotation", "Weekly watering", "Seasonal refresh"],
  },
  {
    name: "Hospitality",
    price: "Custom",
    description: "Lobbies, suites, and dining rooms kept photo-ready year-round.",
    features: ["Design consultation", "Premium specimens", "Dedicated florist"],
  },
];

export default async function PlantRentalPage() {
  const plants = await fetchPlants();
  const rentable = plants.filter((p) => p.is_rentable).slice(0, 6);

  return (
    <>
      <PageHero
        eyebrow="Plant Rental"
        title="Greenery that arrives styled and ready"
        description="Corporate programs and event installations — premium plants, refined vessels, and effortless maintenance."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Plant Rental" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                <OptimizedImage
                  src={IMAGES.indoor}
                  alt="Styled indoor plant rental"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <SectionHeading
                eyebrow="Why rent"
                title="Biophilic presence without ownership"
                description="Whether you need a boardroom forest or wedding aisle greens, we deliver, style, and care for every leaf."
              />
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {BENEFITS.map((item) => (
                  <div key={item.title}>
                    <item.icon className="h-5 w-5 text-olive-600" />
                    <h3 className="mt-3 font-display text-xl text-forest-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-sand-100/60">
        <Container>
          <FadeIn>
            <SectionHeading
              align="center"
              eyebrow="Plans"
              title="Rental programs"
              description="Transparent starting points — final proposals are tailored to your space and schedule."
            />
          </FadeIn>
          <StaggerChildren className="mt-14 grid gap-6 md:grid-cols-3">
            {PLANS.map((plan) => (
              <StaggerItem key={plan.name}>
                <div className="glass h-full rounded-[1.75rem] p-8">
                  <p className="text-xs tracking-[0.2em] text-olive-600 uppercase">
                    {plan.name}
                  </p>
                  <p className="mt-3 font-display text-3xl text-forest-900">
                    {plan.price}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {plan.description}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="text-sm text-forest-800">
                        — {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>

      {rentable.length ? (
        <section className="section-pad">
          <Container>
            <FadeIn>
              <SectionHeading
                eyebrow="Collection"
                title="Popular rental plants"
                description="A sample of specimens frequently requested for offices and events."
              />
            </FadeIn>
            <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {rentable.map((plant) => (
                <StaggerItem key={plant.id}>
                  <PlantCard plant={plant} />
                </StaggerItem>
              ))}
            </StaggerChildren>
          </Container>
        </section>
      ) : null}

      <section className="section-pad pt-0" id="inquire">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <FadeIn>
              <SectionHeading
                eyebrow="Inquire"
                title="Request a plant rental proposal"
                description="Share your space, timeline, and style — we'll respond with a tailored plan."
              />
              <Button asChild variant="secondary" className="mt-8">
                <Link href="/booking">Or book a site visit</Link>
              </Button>
            </FadeIn>
            <FadeIn delay={0.1}>
              <PlantRentalInquiryForm />
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
