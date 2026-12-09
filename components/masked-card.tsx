"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { MASK_CARD_ATTR, type ImageScale, type MaskPosition } from "@/lib/hooks";
import { revealTransition, revealVariants, revealViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MaskedCardProps {
  bgImage: string;
  position?: MaskPosition;
  imageSize: ImageScale;
  focalX: number;
  /** Position in the section's reveal stagger. */
  index?: number;
  className?: string;
  children?: ReactNode;
}

export function MaskedCard({
  bgImage,
  position,
  imageSize,
  focalX,
  index = 0,
  className,
  children,
}: MaskedCardProps) {
  const pos = position ?? { x: 0, y: 0, sw: 0, sh: 0 };
  const overflowX = Math.max(0, imageSize.width - pos.sw);
  const overflowY = Math.max(0, imageSize.height - pos.sh);
  const focalOffsetX = overflowX * focalX;
  const centerOffsetY = overflowY / 2;

  return (
    <motion.div
      {...{ [MASK_CARD_ATTR]: "" }}
      className={cn("bg-neutral-200", className)}
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: `${imageSize.width}px ${imageSize.height}px`,
        backgroundPosition: `-${pos.x + focalOffsetX}px -${pos.y + centerOffsetY}px`,
        backgroundRepeat: "no-repeat",
      }}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={revealVariants}
      transition={revealTransition(index)}
    >
      {/* Darkens the top/bottom edges only, so white overlay text stays legible
          against busy photo regions (foliage, brick) without flattening the photo. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/0 to-black/40" />
      {children}
    </motion.div>
  );
}
