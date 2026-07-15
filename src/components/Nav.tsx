"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useLenis } from "@/components/providers/SmoothScroll";
import { siteConfig } from "@/lib/content";

const sectionLinks = [
  { label: "Problems", id: "backlog" },
  { label: "Proofs", id: "release" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;

      if (lenis) {
        lenis.scrollTo(target, { offset: -112 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis],
  );

  return (
    <motion.header
      initial={reduce ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/80 bg-surface/85 shadow-[0_8px_32px_rgba(21,24,29,0.06)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-8">
        <BrandLogo
          imageClassName="h-[56px] w-auto sm:h-[64px]"
        />
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {sectionLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.id);
              }}
              className="text-sm font-medium text-slate transition-colors hover:text-signal-violet"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <a
            href={siteConfig.resumePath}
            download
            className="text-sm font-medium text-slate transition-colors hover:text-signal-violet"
          >
            Resume
          </a>
          <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
            <Link
              href="/connect"
              className="inline-block rounded-full bg-accent-emerald px-4 py-2 text-sm font-medium text-white shadow-[0_8px_24px_rgba(6,95,70,0.32)] transition-colors hover:bg-accent-emerald-hover"
            >
              Ping Me
            </Link>
          </motion.div>
        </div>
      </nav>
    </motion.header>
  );
}
