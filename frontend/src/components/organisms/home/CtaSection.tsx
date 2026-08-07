import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMAGES, SITE } from "@/lib/constants";
import { Button } from "@/components/atoms/Button";
import { Container, OptimizedImage } from "@/components/atoms/Typography";
import { FadeIn, ParallaxImage } from "@/components/atoms/Motion";

export function CtaSection() {
  return (
    <section className="section-pad pt-0">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem]">
          <ParallaxImage className="absolute inset-0">
            <OptimizedImage
              src={IMAGES.about}
              alt="Lush garden path"
              fill
              sizes="100vw"
            />
          </ParallaxImage>
          <div className="absolute inset-0 bg-forest-950/70" />
          <div className="noise-overlay" />

          <FadeIn className="relative px-8 py-20 text-center md:px-16 md:py-28">
            <p className="text-xs tracking-[0.24em] text-gold-400 uppercase">
              Begin your garden story
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl text-white md:text-6xl">
              Ready to bring nature into your life?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-white/70">
              Book a site visit with our design team. We&apos;ll walk your space,
              understand your vision, and craft a pathway to a living sanctuary.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button asChild variant="gold" size="lg">
                <Link href="/booking">
                  {SITE.homepage_cta_label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="/contact">Talk to us</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
