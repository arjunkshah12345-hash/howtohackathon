"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const blurPopUp = {
  initial: { opacity: 0, filter: "blur(10px)", y: "20%" },
  animate: { opacity: 1, filter: "blur(0px)", y: 0 },
};

const illustrate = {
  initial: { opacity: 0, filter: "blur(10px)", x: 50, y: -50, z: 300 },
  animate: { opacity: 1, filter: "blur(0px)", x: 0, y: 0, z: 0 },
};

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "rise" | "soft" | "slide" | "zoom" | "lift";
};

export function Reveal({ children, delay = 0, className = "", variant = "rise" }: RevealProps) {
  const variantMap = {
    rise: blurPopUp,
    soft: { initial: { opacity: 0, filter: "blur(8px)", y: 14 }, animate: { opacity: 1, filter: "blur(0px)", y: 0 } },
    slide: { initial: { opacity: 0, filter: "blur(10px)", x: 22 }, animate: { opacity: 1, filter: "blur(0px)", x: 0 } },
    zoom: { initial: { opacity: 0, filter: "blur(10px)", y: 16, scale: 0.96 }, animate: { opacity: 1, filter: "blur(0px)", y: 0, scale: 1 } },
    lift: { initial: { opacity: 0, filter: "blur(14px)", y: 28, scale: 0.98 }, animate: { opacity: 1, filter: "blur(0px)", y: 0, scale: 1 } },
  } as const;

  return (
    <motion.div
      className={className}
      variants={variantMap[variant]}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.72, ease: "easeOut", delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}

export function RevealWords({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          style={{ wordBreak: "normal", display: "inline-block" }}
          variants={blurPopUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: delay / 1000 + idx * 0.06 }}
        >
          {word}
          {idx + 1 < words.length ? " " : ""}
        </motion.span>
      ))}
    </span>
  );
}

export function IllustrateAnimate({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={illustrate}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration, ease: "easeOut", delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}
