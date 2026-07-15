"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/content";

type BootSequenceProps = {
  onComplete: () => void;
};

type Phase = "dot" | "logo-in" | "logo-hold" | "logo-out" | "exit";

export function BootSequence({ onComplete }: BootSequenceProps) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("dot");

  useEffect(() => {
    if (reduce) {
      onComplete();
      return;
    }

    const timers = [
      setTimeout(() => setPhase("logo-in"), 900),
      setTimeout(() => setPhase("logo-hold"), 2100),
      setTimeout(() => setPhase("logo-out"), 3200),
      setTimeout(() => setPhase("exit"), 4000),
      setTimeout(() => onComplete(), 4600),
    ];

    return () => timers.forEach(clearTimeout);
  }, [reduce, onComplete]);

  if (reduce) return null;

  const showDot = phase === "dot";
  const showLogo = phase !== "dot" && phase !== "exit";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
      initial={{ opacity: 1 }}
      animate={phase === "exit" ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="relative flex flex-col items-center justify-center">
        {showDot && (
          <motion.div
            className="absolute h-2.5 w-2.5 rounded-full bg-accent-blue"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.35, 1],
              boxShadow: [
                "0 0 0 rgba(37, 99, 235, 0)",
                "0 0 24px rgba(37, 99, 235, 0.55)",
                "0 0 0 rgba(37, 99, 235, 0)",
              ],
            }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        {showLogo && (
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={
              phase === "logo-in"
                ? {
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                  }
                : phase === "logo-hold"
                  ? {
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                    }
                  : {
                      opacity: 0,
                      scale: 1.04,
                      filter: "blur(6px)",
                    }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="pointer-events-none absolute -inset-8 rounded-full bg-accent-blue/20 blur-3xl"
              animate={
                phase === "logo-out"
                  ? { opacity: 0, scale: 0.85 }
                  : phase === "logo-in"
                    ? { opacity: [0, 0.7, 0.45], scale: [0.8, 1.15, 1] }
                    : {
                        opacity: [0.35, 0.55, 0.35],
                        scale: [1, 1.08, 1],
                      }
              }
              transition={{
                duration: phase === "logo-in" ? 0.85 : 1.4,
                repeat: phase === "logo-hold" ? Infinity : 0,
                ease: "easeInOut",
              }}
            />
            <Image
              src={siteConfig.logoPath}
              alt={siteConfig.name}
              width={280}
              height={84}
              className="relative h-auto w-[min(72vw,280px)]"
              priority
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
