import Link from "next/link";
import type { Project } from "@/types";
import { Button } from "@/components/atoms/Button";
import { Container, OptimizedImage, SectionHeading } from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export function ProjectCard({
  project,
  tall,
}: {
  project: Project;
  tall?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group masonry-item relative block overflow-hidden rounded-[1.75rem] ${
        tall ? "aspect-[3/4]" : "aspect-[4/5]"
      }`}
    >
      <OptimizedImage
        src={project.cover_image}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="text-xs tracking-[0.18em] text-gold-400 uppercase">
          {project.location}
        </p>
        <h3 className="mt-2 font-display text-2xl md:text-3xl">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-white/70">
          {project.short_description}
        </p>
      </div>
    </Link>
  );
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section className="section-pad bg-forest-950 text-white">
      <div className="noise-overlay" />
      <Container className="relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <FadeIn>
            <SectionHeading
              light
              eyebrow="Selected Work"
              title="Gardens that feel like destinations"
              description="A curated look at residences, terraces, estates, and workplaces transformed by Bindaas Garden."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <Button asChild variant="ghost">
              <Link href="/projects">Explore portfolio</Link>
            </Button>
          </FadeIn>
        </div>

        <StaggerChildren className="masonry mt-14">
          {projects.slice(0, 6).map((project, index) => (
            <StaggerItem key={project.id}>
              <ProjectCard project={project} tall={index % 3 === 1} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  );
}
