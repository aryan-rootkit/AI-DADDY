"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import {
  Megaphone,
  FileText,
  Bot,
  Workflow,
  Store,
  type LucideIcon,
} from "lucide-react";

interface EcosystemCard {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
}

const cards: EcosystemCard[] = [
  {
    icon: Megaphone,
    title: "AI Advertisement Generator",
    description: "Generate high-converting advertisements instantly.",
    gradient: "from-gold/20 to-transparent",
  },
  {
    icon: FileText,
    title: "AI Content Generator",
    description: "Create blogs, social posts, emails and marketing assets.",
    gradient: "from-base/20 to-transparent",
  },
  {
    icon: Bot,
    title: "AI Business Assistant",
    description: "Your intelligent AI-powered business companion.",
    gradient: "from-gold/20 to-transparent",
  },
  {
    icon: Workflow,
    title: "AI Automation Suite",
    description: "Automate repetitive workflows and operations.",
    gradient: "from-base/20 to-transparent",
  },
  {
    icon: Store,
    title: "AI Marketplace",
    description: "Access AI tools, templates and services.",
    gradient: "from-gold/20 to-transparent",
  },
];

export function Ecosystem() {
  return (
    <section id="ecosystem" className="section-padding relative" aria-label="Ecosystem">
      <div className="absolute left-1/2 top-0 h-px w-1/2 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="section-container">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="heading-lg mb-4">
            The <span className="gradient-text">AI.DADDY</span> Ecosystem
          </h2>
          <p className="mx-auto max-w-2xl text-white/60">
            A comprehensive suite of AI-powered tools designed to transform how businesses operate.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group glass-card-hover relative h-full overflow-hidden p-8"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <div className="relative z-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/20 bg-gold/10 transition-all duration-500 group-hover:border-gold/40 group-hover:shadow-gold">
                    <card.icon className="h-7 w-7 text-gold" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-white">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-white/60">{card.description}</p>
                </div>
                <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-gold/5 blur-3xl transition-all duration-500 group-hover:bg-gold/10" />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
