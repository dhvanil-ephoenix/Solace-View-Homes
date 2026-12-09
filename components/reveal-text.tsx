"use client";

import { motion, type Variants } from "framer-motion";
import type { ElementType } from "react";
import { revealViewport } from "@/lib/motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
};

const word: Variants = {
  hidden: { opacity: 0, y: "0.4em", filter: "blur(6px)" },
  visible: { opacity: 1, y: "0em", filter: "blur(0px)" },
};

interface RevealTextProps {
  /** Each entry renders as its own line (matches the `<br/>` breaks in the design). */
  lines: string[];
  as?: ElementType;
  className?: string;
}

/** Minimal word-by-word "generation" reveal for the site's large display headings. */
export function RevealText({ lines, as: Tag = "span", className }: RevealTextProps) {
  const rows = lines.map((line) => line.split(" "));

  return (
    <Tag className={className}>
      <motion.span initial="hidden" whileInView="visible" viewport={revealViewport} variants={container}>
        {rows.map((words, lineIndex) => (
          <span key={lineIndex} className="block overflow-hidden">
            {words.map((chunk, wordIndex) => (
              <motion.span
                key={`${lineIndex}-${wordIndex}`}
                variants={word}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                {chunk}&nbsp;
              </motion.span>
            ))}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
