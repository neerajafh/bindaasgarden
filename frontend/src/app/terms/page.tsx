import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { Container } from "@/components/atoms/Typography";
import { FadeIn } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: `Terms of service for ${SITE.site_name}.`,
  path: "/terms",
});

const SECTIONS = [
  {
    title: "Agreement",
    body: `By accessing the ${SITE.site_name} website or engaging our services, you agree to these terms. If you do not agree, please do not use the site or submit service requests.`,
  },
  {
    title: "Services",
    body: "Project scopes, timelines, and pricing are confirmed in written proposals or agreements. Website content is informational and does not constitute a binding offer unless explicitly confirmed.",
  },
  {
    title: "Bookings & enquiries",
    body: "Site visit bookings and form submissions are requests, not confirmed appointments until we acknowledge them. We reserve the right to reschedule visits based on availability and site conditions.",
  },
  {
    title: "Intellectual property",
    body: "All website content, branding, and design materials remain the property of Bindaas Garden unless otherwise stated. Designs prepared for clients are governed by the applicable project agreement.",
  },
  {
    title: "Limitation of liability",
    body: "To the fullest extent permitted by law, Bindaas Garden is not liable for indirect or consequential damages arising from use of this website. Project-related liability is limited as set out in individual contracts.",
  },
  {
    title: "Contact",
    body: `For questions about these terms, email ${SITE.contact_email} or call ${SITE.contact_phone}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="The terms that govern use of our website and services."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Service" },
        ]}
      />
      <section className="section-pad">
        <Container narrow>
          <FadeIn>
            <div className="space-y-10">
              {SECTIONS.map((section) => (
                <div key={section.title}>
                  <h2 className="font-display text-2xl text-forest-900 md:text-3xl">
                    {section.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {section.body}
                  </p>
                </div>
              ))}
              <p className="text-sm text-muted">Last updated: August 2026.</p>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
