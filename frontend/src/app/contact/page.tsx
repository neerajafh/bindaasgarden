import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/utils";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { ContactForm } from "@/components/organisms/forms/ContactForm";
import { Container, SectionHeading } from "@/components/atoms/Typography";
import { FadeIn } from "@/components/atoms/Motion";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Bindaas Garden — enquiries for landscaping, plant rental, kitchen gardens, and more.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you"
        description="Tell us about your space. We'll respond with thoughtful next steps."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <FadeIn>
              <SectionHeading
                eyebrow="Studio"
                title="Visit or reach out"
                description="Our team is based in Pune and works across India."
              />

              <div className="mt-10 space-y-6">
                <div className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-olive-600" />
                  <div>
                    <p className="text-xs tracking-[0.16em] text-olive-600 uppercase">
                      Address
                    </p>
                    <p className="mt-1 text-forest-800">{SITE.contact_address}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-olive-600" />
                  <div>
                    <p className="text-xs tracking-[0.16em] text-olive-600 uppercase">
                      Phone
                    </p>
                    <a
                      href={`tel:${SITE.contact_phone.replace(/\s/g, "")}`}
                      className="mt-1 block text-forest-800 hover:underline"
                    >
                      {SITE.contact_phone}
                    </a>
                    <a
                      href={whatsappUrl(
                        SITE.whatsapp_number,
                        "Hello Bindaas Garden!"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm text-olive-600 hover:underline"
                    >
                      WhatsApp us
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-olive-600" />
                  <div>
                    <p className="text-xs tracking-[0.16em] text-olive-600 uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE.contact_email}`}
                      className="mt-1 block text-forest-800 hover:underline"
                    >
                      {SITE.contact_email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-sand-200/50">
                <div
                  className="flex aspect-[16/10] items-center justify-center bg-[radial-gradient(circle_at_30%_40%,rgba(139,154,91,0.25),transparent_55%),radial-gradient(circle_at_70%_60%,rgba(196,163,90,0.15),transparent_50%),#e6ebe4]"
                  role="img"
                  aria-label="Map placeholder for Bindaas Garden studio location"
                >
                  <div className="text-center">
                    <MapPin className="mx-auto h-8 w-8 text-forest-700" />
                    <p className="mt-3 font-display text-xl text-forest-900">
                      Map coming soon
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {SITE.contact_address}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <ContactForm />
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
