import type { Metadata } from "next";
import Link from "next/link";
import { PROCESS_STEPS, SITE, WHY_CHOOSE, IMAGES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { Button } from "@/components/atoms/Button";
import {
  Container,
  OptimizedImage,
  SectionHeading,
} from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Meet Bindaas Garden — luxury landscaping studio crafting gardens, terraces, and living spaces across India.",
  path: "/about",
});

const TEAM = [
  {
    name: "Neha Sharma",
    role: "Founder & Creative Director",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Arjun Mehta",
    role: "Lead Horticulturist",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Priya Nair",
    role: "Project Manager",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={SITE.tagline}
        description="We design and nurture luxury landscapes for homes, estates, and workplaces — where nature feels intentional and effortless."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                <OptimizedImage
                  src={IMAGES.about}
                  alt="Bindaas Garden studio work"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <SectionHeading
                eyebrow="Our story"
                title="A studio rooted in craft and calm"
                description="Bindaas Garden began with a simple belief: outdoor spaces should feel as considered as interiors. Today we blend horticultural science with quiet luxury — native planting, refined materials, and care that lasts."
              />
              <p className="mt-6 text-base leading-relaxed text-muted">
                From Koregaon Park courtyards to Mumbai terraces and Lonavala
                estates, every project is shaped by listening first. We design
                for how you live — mornings with coffee, evenings with friends,
                and gardens that age beautifully.
              </p>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-sand-100/60">
        <Container>
          <FadeIn>
            <SectionHeading
              align="center"
              eyebrow="Why us"
              title="What sets Bindaas Garden apart"
            />
          </FadeIn>
          <StaggerChildren className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((item) => (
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
              title="How we work"
              description="A clear path from first conversation to lifelong garden care."
            />
          </FadeIn>
          <StaggerChildren className="mt-14 grid gap-8 md:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.number}>
                <p className="text-xs tracking-[0.22em] text-gold-400">
                  {step.number}
                </p>
                <h3 className="mt-3 font-display text-xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>

      <section className="section-pad">
        <Container>
          <FadeIn>
            <SectionHeading
              align="center"
              eyebrow="Team"
              title="The people behind the gardens"
              description="Designers, horticulturists, and project leads working as one studio."
            />
          </FadeIn>
          <StaggerChildren className="mt-14 grid gap-8 sm:grid-cols-3">
            {TEAM.map((member) => (
              <StaggerItem key={member.name}>
                <article>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem]">
                    <OptimizedImage
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-forest-900">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{member.role}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerChildren>

          <div className="mt-16 text-center">
            <Button asChild variant="gold" size="lg">
              <Link href="/booking">Work with us</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
