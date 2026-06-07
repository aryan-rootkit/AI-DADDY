"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { ParallaxWrapper } from "@/components/animations/ParallaxWrapper";
import { Brain, Network, Zap, Layers } from "lucide-react";

const ecosystemNodes = [
  { icon: Brain, label: "AI Core", x: 50, y: 30, delay: 0 },
  { icon: Network, label: "Web3", x: 20, y: 60, delay: 0.2 },
  { icon: Zap, label: "Automation", x: 80, y: 55, delay: 0.4 },
  { icon: Layers, label: "Tools", x: 35, y: 85, delay: 0.6 },
  { icon: Brain, label: "Marketplace", x: 70, y: 80, delay: 0.8 },
];

export function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden" aria-label="About AI.DADDY">
      <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-base/5 blur-3xl" />

      <div className="section-container">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="heading-lg mb-4">
            Bridging <span className="gradient-text">Artificial Intelligence</span> and Web3
          </h2>
        </AnimatedSection>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <AnimatedSection direction="left">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-white/70">
                AI.DADDY is building an ecosystem of intelligent AI products designed to help businesses
                automate workflows, create content, optimize marketing, and scale faster.
              </p>
              <p className="text-lg leading-relaxed text-white/70">
                Our mission is to make powerful AI tools accessible to everyone through decentralized
                technology and practical real-world utility.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                {["Automation", "Content", "Marketing", "Web3", "Base Chain"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gold/20 bg-gold/5 px-4 py-1.5 text-sm text-gold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <ParallaxWrapper offset={30}>
            <div className="relative mx-auto aspect-square max-w-md">
              <div className="absolute inset-0 rounded-full bg-gold-radial" />
              <div className="glass-card relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  {ecosystemNodes.map((node, i) =>
                    ecosystemNodes.slice(i + 1).map((other) => (
                      <line
                        key={`${node.label}-${other.label}`}
                        x1={node.x}
                        y1={node.y}
                        x2={other.x}
                        y2={other.y}
                        stroke="rgba(255,215,0,0.15)"
                        strokeWidth="0.3"
                      />
                    ))
                  )}
                </svg>

                {ecosystemNodes.map((node) => (
                  <motion.div
                    key={node.label}
                    className="absolute"
                    style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(-50%, -50%)" }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: node.delay }}
                  >
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: node.delay }}
                      className="glass-card flex flex-col items-center gap-1.5 px-3 py-2.5"
                    >
                      <node.icon className="h-5 w-5 text-gold" />
                      <span className="text-[10px] font-medium text-white/70">{node.label}</span>
                    </motion.div>
                  </motion.div>
                ))}

                <motion.div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
                    <Brain className="h-8 w-8 text-gold" />
                  </div>
                </motion.div>
              </div>
            </div>
            </ParallaxWrapper>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
