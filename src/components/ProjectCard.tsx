"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projectLogo, type Project } from "@/lib/content";

function handleProjectClick(
  project: Project,
  onOpenCaseStudy?: (project: Project) => void,
) {
  if (project.hasFullCaseStudy && onOpenCaseStudy) {
    onOpenCaseStudy(project);
    return;
  }
  window.open(project.url, "_blank", "noopener,noreferrer");
}

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpenCaseStudy?: (project: Project) => void;
};

function tileClasses(project: Project) {
  const colSpan =
    project.gridColSpan === 8
      ? "col-span-12 md:col-span-8"
      : project.gridColSpan === 4
        ? "col-span-12 md:col-span-4"
        : "col-span-12";

  const height = "min-h-[280px] md:min-h-[320px]";

  return `${colSpan} ${height}`;
}

export function ProjectCard({
  project,
  index,
  onOpenCaseStudy,
}: ProjectCardProps) {
  const reduce = useReducedMotion();
  const logo = projectLogo(project.domain);

  return (
    <motion.article
      role="button"
      tabIndex={0}
      onClick={() => handleProjectClick(project, onOpenCaseStudy)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleProjectClick(project, onOpenCaseStudy);
        }
      }}
      className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.04)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-purple ${tileClasses(project)}`}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ delay: index * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -8 }}
    >
      <Image
        src={project.image}
        alt={`${project.name} website preview`}
        fill
        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        sizes={
          project.gridColSpan === 8
            ? "(max-width: 768px) 100vw, 800px"
            : "(max-width: 768px) 100vw, 400px"
        }
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-white/90 p-1.5 shadow-sm">
              <Image
                src={logo}
                alt=""
                width={32}
                height={32}
                className="h-full w-full object-contain"
                unoptimized
              />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wide text-white/70">
                {project.categoryLabel}
              </span>
              <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                {project.name}
              </h3>
            </div>
          </div>
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-white/25"
            aria-hidden="true"
          >
            <ExternalLink className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-white/85 opacity-0 transition-all duration-300 group-hover:opacity-100">
          {project.oneLiner}
        </p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-white/50 opacity-0 transition-opacity group-hover:opacity-100">
          {project.hasFullCaseStudy ? "Click for case study" : "Click to visit site"}
        </p>
      </div>
    </motion.article>
  );
}

type ProjectCompactCardProps = {
  project: Project;
  index: number;
  onOpenCaseStudy?: (project: Project) => void;
};

export function ProjectCompactCard({
  project,
  index,
  onOpenCaseStudy,
}: ProjectCompactCardProps) {
  const reduce = useReducedMotion();
  const logo = projectLogo(project.domain);
  const Wrapper = project.hasFullCaseStudy ? "button" : "a";
  const wrapperProps = project.hasFullCaseStudy
    ? {
        type: "button" as const,
        onClick: () => onOpenCaseStudy?.(project),
      }
    : {
        href: project.url,
        target: "_blank" as const,
        rel: "noopener noreferrer" as const,
      };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      whileHover={reduce ? undefined : { y: -4 }}
    >
      <Wrapper
        {...wrapperProps}
        className="glass-card group flex w-full gap-4 rounded-2xl p-4 text-left transition-all hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
      >
        {project.image ? (
          <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-border">
            <Image
              src={project.image}
              alt=""
              fill
              className="object-cover object-top"
              sizes="96px"
            />
          </div>
        ) : (
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border bg-surface p-2">
            <Image
              src={logo}
              alt=""
              width={32}
              height={32}
              className="h-full w-full object-contain"
              unoptimized
            />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg font-semibold text-ink">{project.name}</h3>
            <ExternalLink className="h-3.5 w-3.5 text-slate opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wide text-accent-purple">
            {project.categoryLabel}
          </p>
          <p className="mt-1 line-clamp-2 text-sm text-slate">{project.oneLiner}</p>
        </div>
      </Wrapper>
    </motion.div>
  );
}
