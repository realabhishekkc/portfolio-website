"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** stagger helper — delay in seconds */
  delay?: number;
  /** distance to travel on the y axis */
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
};

/**
 * Lightweight scroll-reveal wrapper. Uses whileInView so animations fire once
 * as a section enters the viewport, and disables motion for users who ask for
 * reduced motion.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </MotionTag>
  );
}
