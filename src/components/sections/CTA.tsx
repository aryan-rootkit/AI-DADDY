"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { CircuitNetwork } from "@/components/animations/CircuitNetwork";

export function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden py-32 sm:py-40"
      aria-label="Call to action"
    >
      <CircuitNetwork />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-gold/5 to-background" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="section-container relative z-10 px-4 text-center">
        <AnimatedSection>
          <motion.h2
            className="heading-xl mb-4"
            animate={{ textShadow: ["0 0 20px rgba(255,215,0,0)", "0 0 40px rgba(255,215,0,0.3)", "0 0 20px rgba(255,215,0,0)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="gradient-text">AI.DADDY</span>
          </motion.h2>
          <h3 className="mb-6 text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
            Building The AI Future
          </h3>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/60">
            Empowering businesses through AI-powered tools and intelligent automation.
          </p>
          <motion.a
            href="https://aidaddy.space/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary inline-flex text-base"
          >
            Join The Ecosystem
          </motion.a>
        </AnimatedSection>
      </div>
    </section>
  );
}
