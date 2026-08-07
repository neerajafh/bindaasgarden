import { Award, Clock, Gem, Heart, Users } from "lucide-react";
import { WHY_CHOOSE } from "@/lib/constants";
import { Container, SectionHeading } from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

const icons = {
  award: Award,
  users: Users,
  gem: Gem,
  clock: Clock,
  heart: Heart,
} as const;

export function WhyChooseSection() {
  return (
    <section className="section-pad">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Why Bindaas Garden"
            title="Luxury care, rooted in craft"
            description="A studio built for clients who expect beauty, reliability, and gardens that deepen with time."
            align="center"
          />
        </FadeIn>

        <StaggerChildren className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {WHY_CHOOSE.map((item) => {
            const Icon = icons[item.icon as keyof typeof icons] || Award;
            return (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-[1.75rem] border border-forest-800/8 bg-white/70 p-6 shadow-[var(--shadow-soft)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-800 text-gold-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-forest-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </Container>
    </section>
  );
}
