"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Send, Twitter, Globe, Mail } from "lucide-react";

const socials = [
  {
    icon: Send,
    label: "Telegram",
    href: "https://t.me/aidaddynews",
    color: "hover:shadow-[0_0_30px_rgba(0,136,204,0.4)]",
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    href: "https://x.com/ai_daddyai",
    color: "hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]",
  },
  {
    icon: Globe,
    label: "Website",
    href: "https://aidaddy.space/",
    color: "hover:shadow-gold",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:support@aidaddy.space",
    color: "hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]",
  },
];

export function Community() {
  return (
    <section id="community" className="section-padding relative" aria-label="Community">
      <div className="absolute inset-0 bg-gold-radial opacity-10" />

      <div className="section-container relative z-10">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="heading-lg mb-4">
            Join The <span className="gradient-text">AI Future</span>
          </h2>
          <p className="mx-auto max-w-xl text-white/60">
            Become part of a growing ecosystem building the future of AI infrastructure.
          </p>
        </AnimatedSection>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          {socials.map((social, i) => (
            <AnimatedSection key={social.label} delay={i * 0.1}>
              <motion.a
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className={`group glass-card-hover flex flex-col items-center gap-3 p-8 transition-shadow duration-300 ${social.color}`}
                aria-label={social.label}
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gold/20 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-colors group-hover:border-gold/30">
                    <social.icon className="h-7 w-7 text-white transition-colors group-hover:text-gold" />
                  </div>
                </div>
                <span className="text-sm font-medium text-white/70 transition-colors group-hover:text-white">
                  {social.label}
                </span>
              </motion.a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
