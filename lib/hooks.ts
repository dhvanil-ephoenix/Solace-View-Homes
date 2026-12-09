"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

export interface MaskPosition {
  x: number;
  y: number;
  sw: number;
  sh: number;
}

/** Marks an element as a window into its section's shared background image. */
export const MASK_CARD_ATTR = "data-mask-card";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeToMobile(onChange: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function useIsMobile() {
  return useSyncExternalStore(
    subscribeToMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

/**
 * Measures where each masked card sits inside its section, so every card can
 * show a different window into one shared background image.
 */
export function useMaskPositions(sectionRef: RefObject<HTMLElement | null>) {
  const [positions, setPositions] = useState<MaskPosition[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const measure = () => {
      const sectionRect = section.getBoundingClientRect();
      const cards = section.querySelectorAll<HTMLElement>(`[${MASK_CARD_ATTR}]`);
      setPositions(
        Array.from(cards, (card) => {
          const cardRect = card.getBoundingClientRect();
          return {
            x: cardRect.left - sectionRect.left,
            y: cardRect.top - sectionRect.top,
            sw: sectionRect.width,
            sh: sectionRect.height,
          };
        }),
      );
    };

    // Reading layout is a pull from an external system; it can only happen once
    // the DOM has been painted, so the initial measure has to run here.
     
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(section);
    section.querySelectorAll<HTMLElement>(`[${MASK_CARD_ATTR}]`).forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [sectionRef]);

  return positions;
}

export interface ImageScale {
  width: number;
  height: number;
}

/**
 * How large the image renders when "cover"-fit to the section: scaled by
 * whichever axis (width or height) needs the bigger factor, so the image is
 * guaranteed to fully cover the section regardless of its natural aspect
 * ratio. Real photos rarely land at the exact aspect a height-only scale
 * would need, so this avoids gaps where the fallback card color shows through.
 */
export function useImageScale(src: string, sectionWidth: number, sectionHeight: number): ImageScale {
  const [natural, setNatural] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const img = new Image();
    img.onload = () => setNatural({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = src;
  }, [src]);

  if (!natural.w || !natural.h || !sectionWidth || !sectionHeight) return { width: 0, height: 0 };

  const scale = Math.max(sectionWidth / natural.w, sectionHeight / natural.h);
  return { width: natural.w * scale, height: natural.h * scale };
}

export function useScrollSpy(ids: readonly string[]) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const onScroll = () => {
      // Whichever section has crossed the middle of the viewport wins.
      const midpoint = window.innerHeight / 2;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= midpoint) current = id;
      }
      setActiveId(current);
    };

     
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  return activeId;
}

/** Keeps a callback addressable from an effect without making it a dependency. */
export function useEventCallback<T extends (...args: never[]) => void>(fn: T) {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  return useCallback((...args: Parameters<T>) => ref.current(...args), []);
}
