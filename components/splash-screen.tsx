"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useEventCallback } from "@/lib/hooks";

const PANEL_COUNT = 5;
const PANEL_STAGGER = 0.08;
const PANEL_DURATION = 0.7;
const HOLD_MS = 200;

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);
  const complete = useEventCallback(onComplete);

  useEffect(() => {
    let step = 0;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const interval = setInterval(() => {
      step += 1;
      setCount(step);
      if (step >= 100) {
        clearInterval(interval);
        const exitMs = HOLD_MS + ((PANEL_COUNT - 1) * PANEL_STAGGER + PANEL_DURATION) * 1000;
        timeouts.push(setTimeout(() => setExiting(true), HOLD_MS));
        timeouts.push(setTimeout(complete, exitMs));
      }
    }, 15);

    return () => {
      clearInterval(interval);
      timeouts.forEach(clearTimeout);
    };
  }, [complete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex ${exiting ? "pointer-events-none" : ""}`}
      aria-hidden={exiting}
    >
      {Array.from({ length: PANEL_COUNT }, (_, i) => (
        <motion.div
          key={i}
          className="h-full flex-1 bg-white"
          initial={false}
          animate={exiting ? { y: "-100%" } : { y: "0%" }}
          transition={{
            duration: PANEL_DURATION,
            delay: exiting ? i * PANEL_STAGGER : 0,
            ease: [0.76, 0, 0.24, 1],
          }}
        />
      ))}

      <span
        className={`absolute bottom-0 left-0 p-6 text-7xl leading-none font-bold tabular-nums text-black transition-opacity duration-300 md:p-10 md:text-9xl ${
          exiting ? "opacity-0" : "opacity-100"
        }`}
      >
        {count}
      </span>
    </div>
  );
}
