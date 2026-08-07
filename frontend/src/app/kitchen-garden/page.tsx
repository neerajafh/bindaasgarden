import type { Metadata } from "next";
import Link from "next/link";
import { IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { FaqAccordion } from "@/components/organisms/shared/FaqAccordion";
import { Button } from "@/components/atoms/Button";
import {
  Container,
  OptimizedImage,
  SectionHeading,
} from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "Kitchen Garden",
  description:
    "Design and install edible kitchen gardens — fresh herbs, vegetables, and organic produce at home with Bindaas Garden.",
  path: "/kitchen-garden",
});

const BENEFITS = [
  {
    title: "Fresh every day",
    description:
      "Harvest herbs and vegetables steps from your kitchen — flavour you can't buy.",
  },
  {
    title: "Organic by design",
    description:
      "Soil blends, companion planting, and natural pest strategies without harsh chemicals.",
  },
  {
    title: "Space-smart",
    description:
      "Balconies, terraces, and courtyards transformed into productive edible landscapes.",
  },
  {
    title: "Guided care",
    description:
      "Seasonal planting calendars and optional maintenance so harvests stay consistent.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Assess",
    description: "Sun path, water access, and container or bed suitability.",
  },
  {
    step: "02",
    title: "Plan",
    description: "Crop rotation, irrigation, and aesthetic layout for your space.",
  },
  {
    step: "03",
    title: "Install",
    description: "Beds, soil, seedlings, and drip systems installed with care.",
  },
  {
    step: "04",
    title: "Harvest",
    description: "Ongoing coaching or full maintenance through every season.",
  },
];

const VEGETABLES = [
  "Tomatoes & cherry tomatoes",
  "Basil, mint & coriander",
  "Leafy greens & lettuce",
  "Peppers & chillies",
  "Beans & peas",
  "Seasonal root vegetables",
];

const PACKAGES = [
  {
    name: "Balcony Starter",
    price: "From ₹8,999",
    description: "Compact herb and salad garden for apartment balconies.",
  },
  {
    name: "Terrace Harvest",
    price: "From ₹24,999",
    description: "Raised beds, drip irrigation, and a full seasonal crop plan.",
  },
  {
    name: "Estate Kitchen Garden",
    price: "Custom",
    description: "Large edible landscapes with pathways, composting, and orchard accents.",
  },
];

const FAQ = [
  {
    question: "How much sunlight do I need?",
    answer:
      "Most edible plants thrive with 4–6 hours of direct sun. We design shade-tolerant herb mixes for lower-light balconies.",
  },
  {
    question: "Can you work with containers only?",
    answer:
      "Yes. Many of our kitchen gardens are fully container-based with premium soils and drip systems — ideal for terraces and rentals.",
  },
  {
    question: "Do you offer ongoing care?",
    answer:
      "Absolutely. Monthly maintenance plans cover watering checks, pest monitoring, pruning, and seasonal replanting.",
  },
  {
    question: "How soon can I harvest?",
    answer:
      "Herbs and leafy greens can be ready in a few weeks. Fruiting crops typically begin producing within 6–10 weeks depending on season.",
  },
];

const GALLERY = [
  IMAGES.kitchen,
  IMAGES.plants,
  IMAGES.terrace,
  IMAGES.about,
];

export default function KitchenGardenPage() {
  return (
    <>
      <PageHero
        eyebrow="Kitchen Garden"
        title="Grow what you cook"
        description="Edible gardens designed for beauty and harvest — herbs, vegetables, and organic abundance at home."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Kitchen Garden" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Benefits"
              title="Why a kitchen garden"
              description="A living pantry that looks as refined as it tastes."
            />
          </FadeIn>
          <StaggerChildren className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((item) => (
              <StaggerItem key={item.title}>
                <h3 className="font-display text-2xl text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>

      <section className="section-pad bg-forest-950 text-white">
        <div className="noise-overlay" />
        <Container className="relative">
          <FadeIn>
            <SectionHeading
              light
              eyebrow="Process"
              title="From empty terrace to first harvest"
            />
          </FadeIn>
          <StaggerChildren className="mt-14 grid gap-8 md:grid-cols-4">
            {PROCESS.map((item) => (
              <StaggerItem key={item.step}>
                <p className="text-xs tracking-[0.22em] text-gold-400">
                  {item.step}
                </p>
                <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>

      <section className="section-pad">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <FadeIn>
              <SectionHeading
                eyebrow="What we grow"
                title="Vegetables & herbs"
                description="Seasonal selections tailored to your climate, cuisine, and available light."
              />
              <ul className="mt-8 space-y-3">
                {VEGETABLES.map((item) => (
                  <li
                    key={item}
                    className="border-b border-[var(--line)] py-3 text-forest-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                <OptimizedImage
                  src={IMAGES.kitchen}
                  alt="Kitchen garden vegetables"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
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
              eyebrow="Packages"
              title="Kitchen garden packages"
              description="Starting points for balconies, terraces, and estates."
            />
          </FadeIn>
          <StaggerChildren className="mt-14 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <StaggerItem key={pkg.name}>
                <div className="glass h-full rounded-[1.75rem] p-8 text-center">
                  <h3 className="font-display text-2xl text-forest-900">
                    {pkg.name}
                  </h3>
                  <p className="mt-3 text-lg text-olive-600">{pkg.price}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {pkg.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
          <div className="mt-12 text-center">
            <Button asChild variant="gold" size="lg">
              <Link href="/booking">Book a kitchen garden visit</Link>
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-pad">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="Gallery" title="Edible spaces we love" />
          </FadeIn>
          <StaggerChildren className="mt-12 grid gap-4 sm:grid-cols-2">
            {GALLERY.map((src, i) => (
              <StaggerItem key={src}>
                <div
                  className={`relative overflow-hidden rounded-[1.5rem] ${
                    i % 3 === 0 ? "aspect-[4/3]" : "aspect-[16/10]"
                  }`}
                >
                  <OptimizedImage
                    src={src}
                    alt={`Kitchen garden gallery ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>

      <section className="section-pad pt-0">
        <Container narrow>
          <FadeIn>
            <SectionHeading
              align="center"
              eyebrow="FAQ"
              title="Common questions"
            />
          </FadeIn>
          <FadeIn delay={0.1} className="mt-10">
            <FaqAccordion items={FAQ} />
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
