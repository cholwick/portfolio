"use client";

import { useState } from "react";
import { ArrowUpRight, Code2, Cpu, Gamepad2, Layers, X, CheckCircle2 } from "lucide-react";
import GitHubIcon from "@/components/GitHubIcon";
import { useCloseOnEscape } from "@/lib/useCloseOnEscape";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";

type FilterOption = "All" | ProjectCategory;

const FILTERS: { label: FilterOption; bg: string }[] = [
  { label: "All", bg: "#111118" },
  { label: "Web & Full-Stack", bg: "#2D5BFF" },
  { label: "Game Dev", bg: "#FF3B8D" },
  { label: "IoT & Systems", bg: "#FF5C35" },
];

function CategoryIcon({ category }: { category: ProjectCategory }) {
  if (category === "Game Dev") return <Gamepad2 className="h-5 w-5" />;
  if (category === "IoT & Systems") return <Cpu className="h-5 w-5" />;
  return <Code2 className="h-5 w-5" />;
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  useCloseOnEscape(selectedProject !== null, () => setSelectedProject(null));

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111118] bg-[#C8FF00] px-4 py-1 font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_#111118]">
            <Layers className="h-3.5 w-3.5" />
            Selected Builds
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Things I&apos;ve Built
          </h2>
          <p className="mt-2 max-w-xl text-base text-[#3A3A48] sm:text-lg">
            Real projects from my workspace — spanning full-stack web apps, smart
            energy dashboards, procedural Godot worlds, and C# systems.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.label;
            return (
              <button
                key={filter.label}
                type="button"
                onClick={() => setActiveFilter(filter.label)}
                style={
                  isActive
                    ? { backgroundColor: filter.bg, color: "#FFFFFF" }
                    : undefined
                }
                className={`brutal-btn cursor-pointer rounded-xl px-4 py-2 text-sm font-bold ${
                  isActive ? "" : "bg-white text-[#111118]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="brutal-card brutal-card-hover group flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-white"
          >
            <div
              className="flex items-center justify-between border-b-2 border-[#111118] px-5 py-4"
              style={{
                backgroundColor: project.accent,
                color: project.accentText ?? "#111118",
              }}
            >
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wide">
                <CategoryIcon category={project.category} />
                <span>{project.status}</span>
              </div>
              <span className="rounded-lg border-2 border-[#111118] bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-[#111118]">
                {project.year}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl font-bold leading-snug group-hover:text-[#2D5BFF]">
                {project.title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-[#111118]">
                {project.tagline}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#454555]">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border-2 border-[#111118] bg-[#FFFBF0] px-2.5 py-1 font-mono text-xs font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t-2 border-dashed border-[#111118]/20 pt-4">
                <button
                  type="button"
                  aria-label={`Inspect details of ${project.title}`}
                  className="inline-flex cursor-pointer items-center gap-1 text-sm font-bold text-[#111118]"
                >
                  Inspect details
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#111118] bg-[#111118] px-3 py-1 text-xs font-bold text-white hover:bg-[#2D5BFF]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    Code
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111118]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="brutal-card relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-start justify-between border-b-2 border-[#111118] p-6"
              style={{
                backgroundColor: selectedProject.accent,
                color: selectedProject.accentText ?? "#111118",
              }}
            >
              <div>
                <span className="inline-block rounded-lg border-2 border-[#111118] bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-[#111118]">
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 className="mt-3 font-display text-3xl font-bold">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="brutal-btn flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white text-[#111118]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-base leading-relaxed text-[#2D2D3A]">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#555566]">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#111118]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5BFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border-2 border-[#111118] bg-[#FFFBF0] px-3 py-1 font-mono text-xs font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap justify-end gap-3">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="brutal-btn inline-flex items-center gap-2 rounded-xl bg-[#111118] px-5 py-2.5 text-sm font-bold text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    View on GitHub
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="brutal-btn cursor-pointer rounded-xl bg-[#C8FF00] px-5 py-2.5 text-sm font-bold text-[#111118]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
