"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { SprintCard } from "@/components/SprintCard";
import { SectionReveal } from "@/components/SectionReveal";
import { slideFromLeft, slideFromRight } from "@/lib/motion";
import type { SprintStage } from "@/lib/content";

const metricBadges: Record<string, string[]> = {
  backlog: ["RISK LOG", "ACCOUNTABILITY", "TRUST"],
  scope: ["BRD", "SRS", "USER JOURNEY"],
  build: ["VELOCITY", "STANDUPS", "CYCLE TIME"],
  ship: ["QA GATE", "ACCEPTANCE", "RELEASE"],
  support: ["MONITOR", "FEEDBACK", "ROADMAP"],
};

type SprintSectionProps = {
  id: string;
  label: string;
  headline: string;
  body: string;
  storyBeat: string;
  image: string;
  visual: "backlog" | "scope" | "build" | "ship" | "support";
  imageLeft: boolean;
  showCard?: boolean;
  cardStage?: SprintStage;
  index: number;
};

export function SprintSection({
  id,
  label,
  headline,
  body,
  storyBeat,
  image,
  visual,
  imageLeft,
  showCard = false,
  cardStage,
  index,
}: SprintSectionProps) {
  const reduce = useReducedMotion();
  const textVariant = imageLeft ? slideFromRight : slideFromLeft;
  const visualVariant = imageLeft ? slideFromLeft : slideFromRight;
  const badges = metricBadges[visual];

  const textBlock = (
    <motion.div
      className="flex flex-col justify-center"
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "visible"}
      viewport={{ once: true, margin: "-15%" }}
      custom={0.1}
      variants={textVariant}
    >
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-signal-violet">
        {label}
      </p>
      <p className="mt-3 font-mono text-[11px] italic text-slate/80">{storyBeat}</p>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
        {headline}
      </h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-slate">{body}</p>
    </motion.div>
  );

  const visualBlock = (
    <motion.div
      className="relative flex flex-col items-center gap-6"
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "visible"}
      viewport={{ once: true, margin: "-15%" }}
      custom={0.2}
      variants={visualVariant}
    >
      <div className="group relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_24px_80px_rgba(21,24,29,0.1)]">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={image}
            alt=""
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 480px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
      {showCard && cardStage && (
        <div className="hidden w-full max-w-xs lg:block">
          <SprintCard stage={cardStage} />
        </div>
      )}
    </motion.div>
  );

  return (
    <SectionReveal
      id={id}
      className={`scroll-mt-28 px-6 py-20 lg:px-8 ${index % 2 === 0 ? "bg-paper" : "bg-surface/50"}`}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {imageLeft ? (
          <>
            {visualBlock}
            {textBlock}
          </>
        ) : (
          <>
            {textBlock}
            {visualBlock}
          </>
        )}
      </div>
    </SectionReveal>
  );
}
