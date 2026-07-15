"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ContactIcons } from "@/components/ContactIcons";
import { MeshGradient } from "@/components/effects/MeshGradient";
import { TextReveal } from "@/components/effects/TextReveal";
import { connectImage } from "@/lib/assets";
import { contactLinks, siteConfig } from "@/lib/content";
import { fadeUp, scaleIn, staggerContainer } from "@/lib/motion";

export function ConnectPageClient() {
  const reduce = useReducedMotion();

  return (
    <>
      <Nav />
      <main className="relative flex flex-1 flex-col overflow-hidden">
        <MeshGradient />

        <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 pt-32 pb-24 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={reduce ? false : "hidden"}
            animate={reduce ? undefined : "visible"}
            variants={staggerContainer}
          >
            <TextReveal
              as="h1"
              text="Let's connect"
              className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl"
            />
            <motion.p
              variants={fadeUp}
              custom={0.2}
              className="mt-5 text-lg leading-relaxed text-slate"
            >
              Based in Lahore, Pakistan — relocating to the UK for postgraduate
              study in Cybersecurity. Open to remote TPM engagements and UK-based
              roles.
            </motion.p>

            <motion.a
              href={siteConfig.resumePath}
              download
              variants={fadeUp}
              custom={0.35}
              className="mt-10 inline-flex items-center justify-center rounded-full bg-accent-emerald px-8 py-3.5 text-sm font-medium text-white shadow-[0_12px_40px_rgba(6,95,70,0.35)] transition-colors hover:bg-accent-emerald-hover"
              whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              Download Resume (PDF)
            </motion.a>

            <div className="mt-12 space-y-4">
              {contactLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/80 p-5 backdrop-blur-sm transition-colors hover:border-signal-violet/30"
                  variants={fadeUp}
                  custom={0.45 + i * 0.1}
                  whileHover={reduce ? undefined : { x: 6 }}
                >
                  <ContactIcons type={link.icon} />
                  <div className="text-left">
                    <p className="font-medium text-ink group-hover:text-signal-violet">
                      {link.label}
                    </p>
                    {link.hint && (
                      <p className="mt-0.5 text-sm text-slate">{link.hint}</p>
                    )}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative hidden lg:block"
            initial={reduce ? false : "hidden"}
            animate={reduce ? undefined : "visible"}
            variants={scaleIn}
            custom={0.2}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border shadow-[0_32px_100px_rgba(21,24,29,0.12)]">
              <Image
                src={connectImage}
                alt="Let's connect"
                fill
                className="object-cover"
                sizes="560px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              <motion.div
                className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md"
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/70">
                  Status
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-white">
                  Open for new projects
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
