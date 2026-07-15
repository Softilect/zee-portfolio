"use client";

import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import type { Project } from "@/lib/content";
import { projectLogo } from "@/lib/content";
import { useScrollLock } from "@/hooks/useScrollLock";

type CaseStudyModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const reduce = useReducedMotion();

  useScrollLock(Boolean(project));

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden p-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-md" aria-hidden="true" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="relative flex max-h-[90vh] w-[80vw] max-w-[80vw] flex-col overflow-hidden rounded-3xl border border-white/50 bg-white/45 shadow-[0_32px_100px_rgba(0,0,0,0.12)] backdrop-blur-2xl"
            initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 shrink-0 overflow-hidden rounded-t-3xl sm:h-64">
              <Image
                src={project.image}
                alt=""
                fill
                className="object-cover object-top"
                sizes="80vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50"
                aria-label="Close case study"
              >
                <X className="h-4 w-4" />
              </button>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center justify-center gap-2 rounded-full bg-accent-emerald px-5 py-2 text-sm font-medium text-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] transition-colors hover:bg-accent-emerald-hover sm:hidden"
              >
                Visit website
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>

            <div
              className="modal-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-b-3xl bg-white/75 backdrop-blur-xl"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-border bg-surface p-1.5">
                      <Image
                        src={projectLogo(project.domain)}
                        alt=""
                        width={32}
                        height={32}
                        className="h-full w-full object-contain"
                        unoptimized
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wide text-accent-purple">
                        {project.categoryLabel}
                      </p>
                      <h2
                        id="case-study-title"
                        className="font-display text-2xl font-semibold text-ink"
                      >
                        {project.name}
                      </h2>
                    </div>
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-full bg-accent-emerald px-7 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-emerald-hover min-w-[11.5rem] sm:inline-flex sm:px-8 sm:py-3"
                  >
                    Visit website
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </a>
                </div>

                <p className="mt-5 text-base font-semibold leading-relaxed text-ink">
                  {project.oneLiner}
                </p>
                <p className="mt-4 text-[15px] leading-[1.75] text-ink/90">
                  {project.caseStudy}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
