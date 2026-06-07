"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
  animate?: boolean;
}

const sizes = {
  sm: { img: 32, text: "text-lg" },
  md: { img: 48, text: "text-xl" },
  lg: { img: 80, text: "text-3xl" },
  xl: { img: 160, text: "text-5xl" },
};

export function Logo({ size = "md", showText = true, className, animate = false }: LogoProps) {
  const { img, text } = sizes[size];

  const content = (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative">
        {animate && (
          <>
            <div className="absolute inset-0 -m-4 rounded-full bg-gold/20 blur-2xl animate-pulse-glow" />
            <div className="absolute inset-0 -m-2 rounded-full bg-base/10 blur-xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
          </>
        )}
        <Image
          src="/logo.svg"
          alt="AI.DADDY Logo"
          width={img}
          height={img}
          className="relative z-10 drop-shadow-[0_0_20px_rgba(255,215,0,0.4)]"
          priority
        />
      </div>
      {showText && (
        <span className={cn("font-bold tracking-tight", text)}>
          <span className="gradient-text">AI</span>
          <span className="text-white">.DADDY</span>
        </span>
      )}
    </div>
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
