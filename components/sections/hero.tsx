"use client";

import { useRef } from "react";
import { MaskedCard } from "@/components/masked-card";
import { RevealText } from "@/components/reveal-text";
import { BUSINESS, IMAGES, featureBars } from "@/lib/content";
import { useImageScale, useIsMobile, useMaskPositions } from "@/lib/hooks";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isMobile = useIsMobile();

  const positions = useMaskPositions(sectionRef);
  const imageSize = useImageScale(IMAGES.heroBg, positions[0]?.sw ?? 0, positions[0]?.sh ?? 0);
  const focalX = isMobile ? 0.7 : 0.8;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="flex h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-24 pb-1.5 md:gap-2 md:px-5 md:pt-24 md:pb-2"
    >
      {featureBars.map((label, i) => (
        <MaskedCard
          key={label}
          bgImage={IMAGES.heroBg}
          position={positions[i]}
          imageSize={imageSize}
          focalX={focalX}
          index={i}
          className="relative h-14 w-full shrink-0 overflow-hidden rounded-xl md:h-20 md:rounded-2xl"
        >
          <span className="[text-shadow:0_1px_6px_rgba(0,0,0,0.5)] relative z-10 flex h-full items-center justify-center text-center text-lg font-bold text-white md:text-3xl">
            {label}
          </span>
        </MaskedCard>
      ))}

      <MaskedCard
        bgImage={IMAGES.heroBg}
        position={positions[3]}
        imageSize={imageSize}
        focalX={focalX}
        index={3}
        className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xl md:rounded-2xl"
      >
        <p className="absolute top-4 left-4 z-10 max-w-[200px] rounded-lg bg-black/45 px-3 py-2 text-xs leading-4 font-semibold text-white backdrop-blur-sm md:top-7 md:left-7 md:max-w-[300px] md:text-sm md:leading-5">
          Personalized, one-on-one care in a comfortable
          <br />
          home-like setting.
        </p>

        <div className="absolute bottom-5 left-3 z-10 md:bottom-8 md:left-4">
          <span className="[text-shadow:0_1px_6px_rgba(0,0,0,0.5)] mb-1 block text-xs font-semibold text-white md:mb-2 md:text-sm">
            {BUSINESS.tagline}
          </span>
          <RevealText
            as="h1"
            lines={["Solace", "View"]}
            className="[text-shadow:0_2px_16px_rgba(0,0,0,0.45)] text-[clamp(3rem,11vw,11rem)] leading-[0.79] font-bold tracking-tight text-white"
          />
        </div>

        <span className="[text-shadow:0_1px_6px_rgba(0,0,0,0.5)] absolute right-4 bottom-6 z-10 text-xs font-semibold text-white md:right-8 md:bottom-10 md:text-sm">
          {BUSINESS.status}
        </span>
      </MaskedCard>
    </section>
  );
}
