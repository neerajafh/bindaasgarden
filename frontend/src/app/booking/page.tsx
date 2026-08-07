import type { Metadata } from "next";
import { fetchServices } from "@/lib/api";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { BookingForm } from "@/components/organisms/forms/BookingForm";
import { Container, SectionHeading } from "@/components/atoms/Typography";
import { FadeIn } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "Book Site Visit",
  description:
    "Schedule a complimentary site visit with Bindaas Garden. Share your space, preferred date, and service interest.",
  path: "/booking",
});

export default async function BookingPage() {
  const services = await fetchServices();
  const serviceOptions = services.map((s) => ({
    title: s.title,
    slug: s.slug,
  }));

  return (
    <>
      <PageHero
        eyebrow="Book a Visit"
        title="Let's walk your space together"
        description="A site visit helps us understand light, soil, architecture, and how you live — so every recommendation feels personal."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Book Site Visit" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
            <FadeIn>
              <SectionHeading
                eyebrow="What to expect"
                title="A thoughtful first conversation"
                description="Visits typically last 45–60 minutes. We'll discuss goals, constraints, and next steps — with no pressure."
              />
              <ul className="mt-10 space-y-5 text-forest-800">
                <li className="border-b border-[var(--line)] pb-4">
                  <p className="font-display text-xl">On-site assessment</p>
                  <p className="mt-2 text-sm text-muted">
                    Sunlight, drainage, access, and existing planting reviewed in person.
                  </p>
                </li>
                <li className="border-b border-[var(--line)] pb-4">
                  <p className="font-display text-xl">Vision alignment</p>
                  <p className="mt-2 text-sm text-muted">
                    Lifestyle, maintenance preferences, and aesthetic direction.
                  </p>
                </li>
                <li>
                  <p className="font-display text-xl">Clear next steps</p>
                  <p className="mt-2 text-sm text-muted">
                    Timeline and proposal outline shared after the visit.
                  </p>
                </li>
              </ul>
              <p className="mt-10 text-sm text-muted">
                Prefer to talk first? Call{" "}
                <a
                  href={`tel:${SITE.contact_phone.replace(/\s/g, "")}`}
                  className="text-forest-700 underline-offset-4 hover:underline"
                >
                  {SITE.contact_phone}
                </a>{" "}
                or email{" "}
                <a
                  href={`mailto:${SITE.contact_email}`}
                  className="text-forest-700 underline-offset-4 hover:underline"
                >
                  {SITE.contact_email}
                </a>
                .
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <BookingForm services={serviceOptions} />
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
