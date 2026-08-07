"use client";

import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import type { Testimonial } from "@/types";
import { Container, SectionHeading } from "@/components/atoms/Typography";
import { FadeIn } from "@/components/atoms/Motion";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  return (
    <section className="section-pad">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Client Stories"
            title="Words from spaces we've transformed"
            description="Trusted by homeowners, hotels, and workplaces who expect quiet excellence."
            align="center"
          />
        </FadeIn>

        <FadeIn delay={0.15} className="mt-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1100: { slidesPerView: 3 },
            }}
            className="!pb-14"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <article className="flex h-full flex-col rounded-[1.75rem] border border-forest-800/8 bg-white/75 p-7 shadow-[var(--shadow-soft)]">
                  <div className="flex gap-1 text-gold-500">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 flex-1 text-base leading-relaxed text-forest-800">
                    “{item.content}”
                  </p>
                  <div className="mt-8 border-t border-forest-800/8 pt-5">
                    <div className="font-medium text-forest-900">{item.name}</div>
                    <div className="text-sm text-muted">
                      {[item.role, item.company].filter(Boolean).join(" · ")}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </FadeIn>
      </Container>
    </section>
  );
}
