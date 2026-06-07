"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const allocations = [
  { name: "Ecosystem & Growth", value: 40, color: "#FFD700" },
  { name: "Liquidity", value: 20, color: "#F5C542" },
  { name: "Strategic Investors", value: 15, color: "#0052FF" },
  { name: "Marketing", value: 10, color: "#3B7FFF" },
  { name: "Team & Development", value: 10, color: "#C9A227" },
  { name: "Community Rewards", value: 5, color: "#6B8CFF" },
];

export function Tokenomics() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="tokenomics" className="section-padding relative" aria-label="Tokenomics">
      <div className="section-container">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="heading-lg mb-4">
            Designed for <span className="gradient-text">Sustainable Growth</span>
          </h2>
          <p className="mx-auto max-w-xl text-white/60">
            A balanced token distribution model built for long-term ecosystem success.
          </p>
        </AnimatedSection>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection direction="left">
            <div className="glass-card relative mx-auto aspect-square max-w-md p-8">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocations}
                    cx="50%"
                    cy="50%"
                    innerRadius="55%"
                    outerRadius="85%"
                    paddingAngle={3}
                    dataKey="value"
                    onMouseEnter={(_, index) => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    {allocations.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                        opacity={activeIndex === null || activeIndex === index ? 1 : 0.4}
                        stroke="transparent"
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "rgba(5,5,5,0.9)",
                      border: "1px solid rgba(255,215,0,0.2)",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                    formatter={(value: number) => [`${value}%`, "Allocation"]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <p className="text-3xl font-bold gradient-text">1B</p>
                  <p className="text-xs text-white/50">Total Supply</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="space-y-4">
              {allocations.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className="glass-card-hover flex items-center gap-4 p-4"
                >
                  <div
                    className="h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-white">{item.name}</span>
                      <span className="font-bold text-gold">{item.value}%</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
