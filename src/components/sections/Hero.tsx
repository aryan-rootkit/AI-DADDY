"use client";

import { motion } from "framer-motion";
import { Shield, Cpu, Globe, Percent } from "lucide-react";
import { CircuitNetwork } from "@/components/animations/CircuitNetwork";
import { Logo } from "@/components/ui/Logo";

const trustBadges = [
  { icon: Globe, label: "Built on Base" },
  { icon: Cpu, label: "AI Infrastructure" },
  { icon: Shield, label: "Web3 Powered" },
  { icon: Percent, label: "0% Tax" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      <CircuitNetwork />
      <div className="absolute inset-0 bg-gold-radial opacity-40" />
      <div className="absolute inset-0 bg-base-radial opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      <div className="section-container relative z-10 flex flex-col items-center px-4 pt-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
          className="mb-8"
        >
          <Logo size="xl" showText={false} animate />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="heading-xl mb-6 max-w-4xl text-balance"
        >
          <span className="gradient-text">BUILDING THE FUTURE</span>
          <br />
          <span className="text-white">OF AI INFRASTRUCTURE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-10 max-w-2xl text-lg text-white/60 sm:text-xl"
        >
          AI-powered tools, intelligent automation, and Web3 innovation built on Base Chain.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-16 flex flex-col gap-4 sm:flex-row"
        >
          <a href="#ecosystem" className="btn-primary">
            Launch Ecosystem
          </a>
          <a href="#roadmap" className="btn-secondary">
            View Vision 2027
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          {trustBadges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="glass-card flex items-center gap-2 px-4 py-2.5"
            >
              <badge.icon className="h-4 w-4 text-gold" />
              <span className="text-xs font-medium text-white/80 sm:text-sm">{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1"
        >
          <motion.div className="h-2 w-1 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
