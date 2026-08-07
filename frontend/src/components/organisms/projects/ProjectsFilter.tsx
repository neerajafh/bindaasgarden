"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/types";
import { ProjectCard } from "@/components/organisms/home/ProjectsSection";
import { StaggerChildren, StaggerItem } from "@/components/atoms/Motion";
import { cn } from "@/lib/utils";

export function ProjectsFilter({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => {
    const map = new Map<string, string>();
    projects.forEach((p) => {
      if (p.category) map.set(p.category.slug, p.category.name);
    });
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [projects]);

  const [active, setActive] = useState<string>("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.category?.slug === active);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter projects by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={active === "all"}
          onClick={() => setActive("all")}
          className={cn(
            "rounded-full px-5 py-2.5 text-sm transition",
            active === "all"
              ? "bg-forest-800 text-white"
              : "border border-[var(--line)] bg-white/50 text-forest-800 hover:border-forest-600"
          )}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            role="tab"
            aria-selected={active === cat.slug}
            onClick={() => setActive(cat.slug)}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm transition",
              active === cat.slug
                ? "bg-forest-800 text-white"
                : "border border-[var(--line)] bg-white/50 text-forest-800 hover:border-forest-600"
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <StaggerChildren className="masonry mt-12">
        {filtered.map((project, index) => (
          <StaggerItem key={project.id}>
            <ProjectCard project={project} tall={index % 3 === 1} />
          </StaggerItem>
        ))}
      </StaggerChildren>

      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-muted">
          No projects in this category yet.
        </p>
      ) : null}
    </div>
  );
}
