"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Play } from "lucide-react";
import { SITE, IMAGES } from "@/lib/constants";
import { Button } from "@/components/atoms/Button";
import { OptimizedImage } from "@/components/atoms/Typography";

const floatingCards = [
  { title: "Landscape Design", meta: "Bespoke estates", delay: 0 },
  { title: "Terrace Gardens", meta: "Sky sanctuaries", delay: 0.15 },
  { title: "Plant Care", meta: "Year-round support", delay: 0.3 },
];

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-line]",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.2,
        }
      );
      gsap.fromTo(
        "[data-hero-card]",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.8,
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <OptimizedImage
          src={IMAGES.hero}
          alt="Luxury landscaped garden by Bindaas Garden"
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/55 via-forest-950/45 to-forest-950/80" />
        <div className="noise-overlay" />
      </div>

      <div className="container-luxury relative flex min-h-[100svh] flex-col justify-end pb-16 pt-36 md:pb-20 md:pt-40">
        <div className="max-w-4xl">
          <p
            data-hero-line
            className="mb-5 text-xs tracking-[0.28em] text-gold-400 uppercase"
          >
            Luxury Landscaping Studio
          </p>
          <h1
            data-hero-line
            className="font-display text-5xl leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            <span className="block">{SITE.site_name}</span>
          </h1>
          <p
            data-hero-line
            className="mt-4 font-display text-2xl text-white/85 italic md:text-3xl"
          >
            {SITE.tagline}
          </p>
          <p
            data-hero-line
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
          >
            {SITE.homepage_hero_subtitle}
          </p>

          <div data-hero-line className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href="/booking">
                {SITE.homepage_cta_label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/projects">
                <Play className="h-4 w-4" />
                View Projects
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-14 grid gap-3 sm:grid-cols-3 lg:max-w-3xl">
          {floatingCards.map((card) => (
            <motion.div
              key={card.title}
              data-hero-card
              className="glass-dark animate-float rounded-3xl px-5 py-4 text-white"
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="text-sm text-gold-400">{card.meta}</div>
              <div className="mt-1 font-display text-xl">{card.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
