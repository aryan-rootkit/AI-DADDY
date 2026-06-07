"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Rocket, Megaphone, FileText, Bot, Workflow, Store, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Phase {
  phase: string;
  title: string;
  icon: LucideIcon;
  status: "completed" | "current" | "upcoming";
}

const phases: Phase[] = [
  { phase: "Phase 1", title: "Token Launch", icon: Rocket, status: "completed" },
  { phase: "Phase 2", title: "AI Advertisement Generator", icon: Megaphone, status: "current" },
  { phase: "Phase 3", title: "AI Content Generator", icon: FileText, status: "upcoming" },
  { phase: "Phase 4", title: "AI Business Assistant", icon: Bot, status: "upcoming" },
  { phase: "Phase 5", title: "AI Automation Suite", icon: Workflow, status: "upcoming" },
  { phase: "Phase 6", title: "AI Marketplace", icon: Store, status: "upcoming" },
];

const statusColors = {
  completed: "border-gold bg-gold/20 text-gold",
  current: "border-base bg-base/20 text-base-light",
  upcoming: "border-white/20 bg-white/5 text-white/50",
};

export function Roadmap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="roadmap" className="section-padding relative overflow-hidden" aria-label="Roadmap">
      <div className="absolute inset-0 bg-base-radial opacity-20" />

      <div className="section-container relative z-10">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="heading-lg mb-4">
            Vision <span className="gradient-text">2027</span> Roadmap
          </h2>
          <p className="mx-auto max-w-xl text-white/60">
            A strategic roadmap driving innovation from token launch to full ecosystem deployment.
          </p>
        </AnimatedSection>

        <div ref={containerRef} className="relative mx-auto max-w-3xl">
          <div className="absolute left-6 top-0 h-full w-px bg-white/10 sm:left-1/2 sm:-translate-x-px">
            <motion.div
              className="w-full bg-gradient-to-b from-gold via-base to-gold"
              style={{ height: lineHeight }}
            />
          </div>

          {phases.map((phase, i) => (
            <AnimatedSection key={phase.phase} delay={i * 0.15}>
              <div
                className={`relative mb-12 flex items-center gap-8 last:mb-0 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "sm:text-right" : "sm:text-left"} hidden sm:block`}>
                  {i % 2 === 0 && (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass-card-hover inline-block p-6 text-left"
                    >
                      <PhaseCard phase={phase} />
                    </motion.div>
                  )}
                </div>

                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 ${statusColors[phase.status]}`}
                >
                  {phase.status === "completed" ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <phase.icon className="h-5 w-5" />
                  )}
                </motion.div>

                <div className={`flex-1 ${i % 2 !== 0 ? "sm:text-right" : "sm:text-left"} hidden sm:block`}>
                  {i % 2 !== 0 && (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass-card-hover inline-block p-6 text-left"
                    >
                      <PhaseCard phase={phase} />
                    </motion.div>
                  )}
                </div>

                <div className="flex-1 sm:hidden">
                  <motion.div whileHover={{ scale: 1.02 }} className="glass-card-hover p-6">
                    <PhaseCard phase={phase} />
                  </motion.div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhaseCard({ phase }: { phase: Phase }) {
  return (
    <>
      <span className="text-xs font-medium uppercase tracking-wider text-gold">{phase.phase}</span>
      <h3 className="mt-1 text-lg font-semibold text-white">{phase.title}</h3>
      <span
        className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-medium ${
          phase.status === "completed"
            ? "bg-gold/10 text-gold"
            : phase.status === "current"
              ? "bg-base/10 text-base-light"
              : "bg-white/5 text-white/40"
        }`}
      >
        {phase.status === "completed" ? "Completed" : phase.status === "current" ? "In Progress" : "Upcoming"}
      </span>
    </>
  );
}
