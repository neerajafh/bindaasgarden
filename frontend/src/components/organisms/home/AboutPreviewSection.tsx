import Link from "next/link";
import { IMAGES } from "@/lib/constants";
import { Button } from "@/components/atoms/Button";
import { Container, OptimizedImage } from "@/components/atoms/Typography";
import { FadeIn, ParallaxImage } from "@/components/atoms/Motion";

export function AboutPreviewSection() {
  return (
    <section className="section-pad">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <div className="relative">
              <ParallaxImage className="image-reveal aspect-[4/5]">
                <OptimizedImage
                  src={IMAGES.about}
                  alt="Bindaas Garden design team crafting a luxury landscape"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </ParallaxImage>
              <div className="absolute -right-4 -bottom-4 hidden max-w-[220px] rounded-[1.5rem] bg-forest-800 p-5 text-white shadow-[var(--shadow-lift)] md:block">
                <div className="font-display text-3xl text-gold-400">7+</div>
                <p className="mt-1 text-sm text-white/70">
                  Years shaping luxury gardens across India
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p className="eyebrow">The Studio</p>
            <h2 className="mt-4 font-display text-4xl text-forest-900 md:text-5xl lg:text-6xl">
              A landscaping atelier for modern living
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              Bindaas Garden is a premium landscape studio crafting immersive
              outdoor experiences for villas, farmhouses, hotels, and workplaces.
              We blend horticultural science with quiet luxury — designing spaces
              that feel effortless, enduring, and deeply personal.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              From first consultation to lifelong maintenance, every detail is
              considered: soil, light, proportion, scent, and the way a garden
              invites you to linger.
            </p>
            <div className="mt-8">
              <Button asChild variant="primary">
                <Link href="/about">Discover our story</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
