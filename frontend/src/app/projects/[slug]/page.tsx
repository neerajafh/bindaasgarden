import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Calendar, User } from "lucide-react";
import { projects } from "@/data/mock";
import { fetchProject, fetchProjects } from "@/lib/api";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { BeforeAfterSlider } from "@/components/organisms/shared/BeforeAfterSlider";
import { ProjectCard } from "@/components/organisms/home/ProjectsSection";
import { Button } from "@/components/atoms/Button";
import {
  Container,
  OptimizedImage,
  SectionHeading,
} from "@/components/atoms/Typography";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/atoms/Motion";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchProject(slug);
  if (!project) {
    return buildMetadata({ title: "Project not found", noIndex: true });
  }
  return buildMetadata({
    title: project.seo?.meta_title || project.title,
    description: project.seo?.meta_description || project.short_description,
    path: `/projects/${project.slug}`,
    image: project.cover_image,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await fetchProject(slug);
  if (!project) notFound();

  const all = await fetchProjects();
  const related = all
    .filter(
      (p) =>
        p.slug !== project.slug &&
        p.category?.slug === project.category?.slug
    )
    .slice(0, 3);
  const relatedFallback =
    related.length > 0
      ? related
      : all.filter((p) => p.slug !== project.slug).slice(0, 3);

  const schema = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  const gallery = project.images?.length
    ? project.images
    : [{ id: 0, image: project.cover_image, caption: project.title, sort_order: 1 }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow={project.category?.name || "Project"}
        title={project.title}
        description={project.short_description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section className="section-pad">
        <Container>
          <FadeIn>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem]">
              <OptimizedImage
                src={project.cover_image}
                alt={project.title}
                fill
                priority
                sizes="100vw"
              />
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
            <FadeIn>
              <div>
                <h2 className="font-display text-3xl text-forest-900 md:text-4xl">
                  Project story
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                  {project.description || project.short_description}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <aside className="glass space-y-5 rounded-[1.75rem] p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-olive-600" />
                  <div>
                    <p className="text-xs tracking-[0.16em] text-olive-600 uppercase">
                      Location
                    </p>
                    <p className="mt-1 text-forest-800">{project.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 text-olive-600" />
                  <div>
                    <p className="text-xs tracking-[0.16em] text-olive-600 uppercase">
                      Client
                    </p>
                    <p className="mt-1 text-forest-800">{project.client_name}</p>
                  </div>
                </div>
                {project.completed_at ? (
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 text-olive-600" />
                    <div>
                      <p className="text-xs tracking-[0.16em] text-olive-600 uppercase">
                        Completed
                      </p>
                      <p className="mt-1 text-forest-800">
                        {formatDate(project.completed_at)}
                      </p>
                    </div>
                  </div>
                ) : null}
                <Button asChild variant="gold" className="mt-2 w-full">
                  <Link href="/booking">Start your project</Link>
                </Button>
              </aside>
            </FadeIn>
          </div>

          {project.before_image && project.after_image ? (
            <div className="mt-16">
              <FadeIn>
                <SectionHeading
                  eyebrow="Transformation"
                  title="Before & after"
                  description="Drag the slider to compare the space before and after our work."
                />
              </FadeIn>
              <FadeIn delay={0.1} className="mt-10">
                <BeforeAfterSlider
                  beforeImage={project.before_image}
                  afterImage={project.after_image}
                />
              </FadeIn>
            </div>
          ) : null}

          <div className="mt-16">
            <FadeIn>
              <SectionHeading eyebrow="Gallery" title="Project details" />
            </FadeIn>
            <StaggerChildren className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((img) => (
                <StaggerItem key={img.id}>
                  <figure className="overflow-hidden rounded-[1.5rem]">
                    <div className="relative aspect-[4/3]">
                      <OptimizedImage
                        src={img.image}
                        alt={img.caption || project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    {img.caption ? (
                      <figcaption className="mt-3 text-sm text-muted">
                        {img.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </Container>
      </section>

      {relatedFallback.length ? (
        <section className="section-pad bg-forest-950 text-white">
          <div className="noise-overlay" />
          <Container className="relative">
            <FadeIn>
              <SectionHeading
                light
                eyebrow="More work"
                title="Related projects"
              />
            </FadeIn>
            <StaggerChildren className="masonry mt-12">
              {relatedFallback.map((item, index) => (
                <StaggerItem key={item.id}>
                  <ProjectCard project={item} tall={index % 3 === 1} />
                </StaggerItem>
              ))}
            </StaggerChildren>
          </Container>
        </section>
      ) : null}
    </>
  );
}
