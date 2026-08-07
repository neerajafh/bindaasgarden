import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { Container } from "@/components/atoms/Typography";
import { FadeIn } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE.site_name}.`,
  path: "/privacy",
});

const SECTIONS = [
  {
    title: "Information we collect",
    body: "When you contact us, book a site visit, or submit an inquiry, we collect information you provide such as your name, email, phone number, location, and message details. We may also collect basic technical data such as browser type when you visit our website.",
  },
  {
    title: "How we use information",
    body: "We use your information to respond to enquiries, schedule visits, prepare proposals, improve our services, and communicate about projects. We do not sell your personal information.",
  },
  {
    title: "Sharing",
    body: "We may share information with trusted service providers who help us operate our website and business (for example, hosting or email delivery), solely as needed to perform those services. We may also disclose information if required by law.",
  },
  {
    title: "Data retention",
    body: "We retain enquiry and project-related information for as long as needed to provide services and meet legitimate business or legal requirements.",
  },
  {
    title: "Your choices",
    body: `You may request access, correction, or deletion of your personal information by emailing ${SITE.contact_email}.`,
  },
  {
    title: "Updates",
    body: "We may update this privacy policy from time to time. The latest version will always be available on this page.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Bindaas Garden collects, uses, and protects your information."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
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
              <p className="text-sm text-muted">
                Last updated: August 2026. Questions? Contact{" "}
                <a
                  href={`mailto:${SITE.contact_email}`}
                  className="text-forest-700 underline-offset-4 hover:underline"
                >
                  {SITE.contact_email}
                </a>
                .
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
