import type { Metadata } from "next";
import { fetchProjects } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { ProjectsFilter } from "@/components/organisms/projects/ProjectsFilter";
import { Container } from "@/components/atoms/Typography";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Explore the Bindaas Garden portfolio — residences, terraces, estates, and corporate landscapes across India.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await fetchProjects();

  return (
    <>
      <PageHero
        eyebrow="Selected Work"
        title="Gardens that feel like destinations"
        description="A curated look at residences, terraces, estates, and workplaces transformed by Bindaas Garden."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <ProjectsFilter projects={projects} />
        </Container>
      </section>
    </>
  );
}
