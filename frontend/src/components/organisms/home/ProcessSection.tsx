import { PROCESS_STEPS } from "@/lib/constants";
import { Container, SectionHeading } from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export function ProcessSection() {
  return (
    <section className="section-pad bg-sand-100/60">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Our Process"
            title="From first conversation to lifelong green"
            description="A clear, calm journey designed for premium results without chaos."
          />
        </FadeIn>

        <StaggerChildren className="mt-14 grid gap-4 md:grid-cols-5">
          {PROCESS_STEPS.map((step) => (
            <StaggerItem key={step.number}>
              <div className="relative h-full rounded-[1.75rem] bg-white/80 p-6 shadow-[var(--shadow-soft)]">
                <div className="font-display text-4xl text-gold-500">{step.number}</div>
                <h3 className="mt-4 font-display text-2xl text-forest-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  );
}
