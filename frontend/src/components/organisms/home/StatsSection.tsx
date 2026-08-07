import { STATS } from "@/lib/constants";
import { AnimatedCounter } from "@/components/atoms/AnimatedCounter";
import { Container } from "@/components/atoms/Typography";
import { FadeIn } from "@/components/atoms/Motion";

export function StatsSection() {
  return (
    <section className="relative overflow-hidden border-y border-forest-800/8 bg-sand-100/70 py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {STATS.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.08}>
              <div className="text-center md:text-left">
                <div className="font-display text-4xl text-forest-900 md:text-5xl">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    decimals={stat.value % 1 !== 0 ? 1 : 0}
                  />
                </div>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
