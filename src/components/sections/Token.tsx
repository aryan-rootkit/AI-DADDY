"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";

const tokenData = [
  { label: "Token Name", value: "AI.DADDY" },
  { label: "Symbol", value: "DADDY" },
  { label: "Network", value: "Base" },
  { label: "Supply", value: "1,000,000,000" },
  { label: "Buy Tax", value: "0%" },
  { label: "Sell Tax", value: "0%" },
  { label: "Mint", value: "Disabled" },
];

export function Token() {
  return (
    <section id="token" className="section-padding relative overflow-hidden" aria-label="DADDY Token">
      <div className="absolute inset-0 bg-gold-radial opacity-20" />
      <motion.div
        className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-gold/5 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full bg-base/5 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="section-container relative z-10">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="heading-lg mb-4">
            <span className="gradient-text">DADDY</span> Token
          </h2>
          <p className="mx-auto max-w-xl text-white/60">
            The native utility token powering the AI.DADDY ecosystem on Base Chain.
          </p>
        </AnimatedSection>

        <div className="mx-auto max-w-4xl">
          <div className="glass-card relative overflow-hidden p-8 sm:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-base/5" />
            <motion.div
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-gold/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />

            <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tokenData.map((item, i) => (
                <AnimatedSection key={item.label} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="rounded-xl border border-white/5 bg-white/[0.03] p-5 transition-colors hover:border-gold/20"
                  >
                    <p className="mb-1 text-xs font-medium uppercase tracking-wider text-white/40">
                      {item.label}
                    </p>
                    <p className="text-lg font-semibold text-white sm:text-xl">
                      {item.value === "DADDY" || item.value === "AI.DADDY" ? (
                        <span className="gradient-text">{item.value}</span>
                      ) : item.value === "0%" ? (
                        <span className="text-gold">{item.value}</span>
                      ) : (
                        item.value
                      )}
                    </p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
