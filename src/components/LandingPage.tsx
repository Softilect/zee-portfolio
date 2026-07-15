"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useState } from "react";
import { Footer } from "@/components/Footer";
import {
  FinalCta,
  Hero,
  ReleaseNotesSection,
  SecondaryProjectsSection,
  StackSection,
} from "@/components/HomeSections";
import { Nav } from "@/components/Nav";
import { SprintSection } from "@/components/SprintSection";
import { BootSequence } from "@/components/effects/BootSequence";
import { Marquee } from "@/components/effects/Marquee";
import { StoryBridge } from "@/components/story/StoryBridge";
import { StoryTimeline } from "@/components/story/StoryTimeline";
import { useSprintProgress } from "@/hooks/useSprintProgress";
import { storyChapters } from "@/lib/assets";
import { marqueeItems, sprintSections } from "@/lib/content";

const sectionIds = [
  "hero",
  "backlog",
  "scope",
  "build",
  "ship",
  "support",
  "release",
  "stack",
  "cta",
];

export function LandingPage() {
  const reduce = useReducedMotion();
  const [booted, setBooted] = useState(!!reduce);
  const stage = useSprintProgress(sectionIds);
  const onBootComplete = useCallback(() => setBooted(true), []);

  return (
    <>
      {!booted && <BootSequence onComplete={onBootComplete} />}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: booted ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Nav />
        <StoryTimeline />
        <main className="flex-1">
          <div id="hero">
            <Hero stage={stage} />
          </div>

          <Marquee items={marqueeItems} />

          <StoryBridge {...storyChapters[0]} />
          <StoryBridge {...storyChapters[1]} />

          {sprintSections.slice(0, 1).map((section, index) => (
            <SprintSection
              key={section.id}
              {...section}
              index={index}
              showCard
              cardStage={stage}
            />
          ))}

          <StoryBridge {...storyChapters[2]} />

          {sprintSections.slice(1).map((section, index) => (
            <SprintSection key={section.id} {...section} index={index + 1} />
          ))}

          <StoryBridge {...storyChapters[3]} />

          <ReleaseNotesSection />
          <SecondaryProjectsSection />
          <StackSection />

          <StoryBridge {...storyChapters[4]} />

          <FinalCta />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
