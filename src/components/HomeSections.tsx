"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { ProjectCard, ProjectCompactCard } from "@/components/ProjectCard";
import { SectionReveal } from "@/components/SectionReveal";
import { GlassPmBackground } from "@/components/effects/GlassPmBackground";
import { FloatingDashboard } from "@/components/effects/FloatingDashboard";
import { TextReveal } from "@/components/effects/TextReveal";
import { FloatingSprintCard } from "@/components/story/StoryTimeline";
import {
  featuredProjects,
  heroStats,
  secondaryProjects,
  siteConfig,
  stackGroups,
} from "@/lib/content";
import type { SprintStage, Project } from "@/lib/content";
import { fadeUp, staggerContainer } from "@/lib/motion";

type HeroProps = {
  stage: SprintStage;
};

export function Hero({ stage }: HeroProps) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-20 lg:px-8 lg:pt-36 lg:pb-28">
      <GlassPmBackground />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-6 lg:hidden">
          <FloatingSprintCard stage={stage} />
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <motion.div
            initial={reduce ? false : "hidden"}
            animate={reduce ? undefined : "visible"}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} custom={0}>
              <p className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                {siteConfig.name}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-accent-purple">
                {siteConfig.role}
              </p>
            </motion.div>

            <TextReveal
              as="h1"
              text="I Turn Software Ideas Into Scalable Products."
              className="mt-8 max-w-2xl font-display text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]"
              delay={0.1}
            />

            <motion.p
              variants={fadeUp}
              custom={0.25}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg"
            >
              {siteConfig.tagline} Technical Project Manager helping startups
              and enterprises design, build, and launch high-performing digital
              products across AI, SaaS, Healthcare, Blockchain, FinTech, Web,
              and Mobile.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={0.4}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href={`mailto:${siteConfig.email}?subject=Discovery%20Call%20Request`}
                className="inline-flex items-center justify-center rounded-full bg-accent-emerald px-7 py-3.5 text-sm font-medium text-white shadow-[0_12px_40px_rgba(6,95,70,0.28)] transition-all hover:-translate-y-0.5 hover:bg-accent-emerald-hover hover:shadow-[0_16px_48px_rgba(6,95,70,0.35)]"
              >
                Schedule a Discovery Call
              </a>
              <a
                href="#release"
                className="glass-card inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-ink transition-all hover:text-accent-purple"
              >
                View My Work
                <ArrowDown className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={0.5}
              className="mt-12 grid gap-3 sm:grid-cols-3"
            >
              {heroStats.map((stat) => (
                <div key={stat} className="glass-card rounded-2xl p-4">
                  <p className="font-mono text-xs leading-relaxed text-slate">{stat}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <FloatingDashboard stage={stage} />
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const reduce = useReducedMotion();

  return (
    <SectionReveal id="cta" className="relative scroll-mt-28 overflow-hidden px-6 py-28 lg:px-8">
      <GlassPmBackground />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-purple">
          Ready for handoff
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          Let&apos;s scope your build.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate">
          Tell me what you&apos;re trying to ship — I&apos;ll tell you honestly
          what it takes to get there. Execution, ownership, delivery.
        </p>
        <motion.a
          href={`mailto:${siteConfig.email}?subject=Project%20Inquiry`}
          className="mt-10 inline-flex items-center justify-center rounded-full bg-accent-emerald px-8 py-4 text-sm font-medium text-white shadow-[0_12px_40px_rgba(6,95,70,0.28)] transition-colors hover:bg-accent-emerald-hover"
          whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.98 }}
        >
          Schedule a Discovery Call
        </motion.a>
      </div>
    </SectionReveal>
  );
}

export function ReleaseNotesSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <>
      <SectionReveal id="release" className="scroll-mt-28 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-purple">
            Selected Work
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Products I&apos;ve delivered end-to-end
          </h2>
          <p className="mt-3 max-w-xl text-slate">
            Four builds that prove range — Web3 fintech, healthcare, marketplace,
            and e-commerce ops.
          </p>

          <div className="mt-12 grid grid-cols-12 gap-5">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpenCaseStudy={setActiveProject}
              />
            ))}
          </div>
        </div>
      </SectionReveal>
      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}

export function SecondaryProjectsSection() {
  return (
    <SectionReveal id="all-projects" className="scroll-mt-28 bg-surface/30 px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-blue">
          More Projects
        </p>
        <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Additional builds &amp; ecosystems
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {secondaryProjects.map((project, index) => (
            <ProjectCompactCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

export function StackSection() {
  const reduce = useReducedMotion();

  return (
    <SectionReveal id="stack" className="scroll-mt-28 px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-purple">
          Delivery Stack
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          What&apos;s in the toolbox
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {stackGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              className="glass-card rounded-3xl p-6"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.1 }}
              whileHover={reduce ? undefined : { y: -4 }}
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item, i) => (
                  <motion.span
                    key={item}
                    className="rounded-lg border border-border bg-paper/80 px-3 py-1.5 font-mono text-xs text-ink"
                    initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                    whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: groupIndex * 0.1 + i * 0.03 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
