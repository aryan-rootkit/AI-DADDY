"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import {
  CheckCircle,
  Brain,
  Layers,
  Lock,
  Percent,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const features: { icon: LucideIcon; title: string }[] = [
  { icon: CheckCircle, title: "Real Utility" },
  { icon: Brain, title: "AI Focused" },
  { icon: Layers, title: "Base Ecosystem" },
  { icon: Lock, title: "Fixed Supply" },
  { icon: Percent, title: "Zero Tax" },
  { icon: Target, title: "Long-Term Vision" },
  { icon: TrendingUp, title: "Scalable Business Model" },
  { icon: Users, title: "Community Driven" },
];

export function Why() {
  return (
    <section id="why" className="section-padding relative" aria-label="Why AI.DADDY">
      <div className="absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-container">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="heading-lg mb-4">
            Why <span className="gradient-text">AI.DADDY</span>
          </h2>
          <p className="mx-auto max-w-xl text-white/60">
            Built on fundamentals that matter — utility, innovation, and sustainable growth.
          </p>
        </AnimatedSection>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <AnimatedSection key={feature.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                className="group glass-card-hover flex items-center gap-4 p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 transition-all duration-300 group-hover:border-gold/40 group-hover:shadow-gold">
                  <feature.icon className="h-6 w-6 text-gold" />
                </div>
                <span className="font-semibold text-white">{feature.title}</span>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
