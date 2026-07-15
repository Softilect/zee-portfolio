"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

type StoryBridgeProps = {
  act: string;
  title: string;
  subtitle: string;
};

export function StoryBridge({ act, title, subtitle }: StoryBridgeProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto max-w-4xl px-6 py-16 text-center lg:px-8"
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "visible"}
      viewport={{ once: true, margin: "-15%" }}
      variants={fadeUp}
    >
      <div className="mx-auto mb-6 h-px w-16 bg-gradient-to-r from-transparent via-signal-violet to-transparent" />
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-signal-violet">
        {act}
      </p>
      <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate">
        {subtitle}
      </p>
    </motion.div>
  );
}
