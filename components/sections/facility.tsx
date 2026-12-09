"use client";

import { useRef } from "react";
import { MaskedCard } from "@/components/masked-card";
import { RevealText } from "@/components/reveal-text";
import { BUSINESS, IMAGES, services } from "@/lib/content";
import { useImageScale, useIsMobile, useMaskPositions } from "@/lib/hooks";

const textShadow = "[text-shadow:0_1px_6px_rgba(0,0,0,0.5)]";

export function Facility() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isMobile = useIsMobile();

  const positions = useMaskPositions(sectionRef);
  const imageSize = useImageScale(IMAGES.facilityBg, positions[0]?.sw ?? 0, positions[0]?.sh ?? 0);

  const maskProps = {
    bgImage: IMAGES.facilityBg,
    imageSize,
    focalX: isMobile ? 0.65 : 0.8,
  };

  return (
    <section
      id="facility"
      ref={sectionRef}
      className="flex min-h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-1.5 pb-1.5 md:h-screen md:gap-2 md:px-5 md:pt-2 md:pb-2"
    >
      <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[auto_auto_auto_auto] gap-1.5 md:grid-cols-2 md:grid-rows-[1fr_1fr_0.8fr] md:gap-2">
        <MaskedCard
          {...maskProps}
          position={positions[0]}
          index={0}
          className="relative min-h-[160px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
        >
          <RevealText
            as="h2"
            lines={["Our Facility"]}
            className={`absolute top-4 left-5 z-10 text-2xl font-bold text-white md:top-6 md:left-7 md:text-3xl ${textShadow}`}
          />
          <span className={`absolute bottom-4 left-5 z-10 text-xs font-semibold text-white md:bottom-6 md:left-7 md:text-sm ${textShadow}`}>
            Private rooms, patio &amp; large yard
          </span>
        </MaskedCard>

        <MaskedCard
          {...maskProps}
          position={positions[1]}
          index={1}
          className="relative min-h-[200px] overflow-hidden rounded-xl md:row-span-2 md:min-h-0 md:rounded-2xl"
        >
          <p className={`absolute bottom-16 left-5 z-10 text-xs leading-4 font-semibold text-white md:bottom-20 md:left-7 md:text-sm md:leading-5 ${textShadow}`}>
            If you or a loved one needs care,
            <br />
            call us to ask about admission.
          </p>
          <a
            href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
            className="absolute right-4 bottom-4 z-10 rounded-full bg-white px-5 py-3 text-base font-bold text-black transition-transform hover:scale-105 md:right-6 md:bottom-6 md:px-8 md:py-5 md:text-xl"
          >
            Call Us
          </a>
        </MaskedCard>

        <MaskedCard
          {...maskProps}
          position={positions[2]}
          index={2}
          className="relative min-h-[160px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
        >
          <RevealText
            as="h3"
            lines={["Home-like", "Comfort"]}
            className={`absolute top-4 left-5 z-10 text-[clamp(3rem,7vw,6rem)] leading-[0.9] font-bold text-white md:top-6 md:left-7 ${textShadow}`}
          />
        </MaskedCard>

        <MaskedCard
          {...maskProps}
          position={positions[3]}
          index={3}
          className="relative col-span-1 min-h-[200px] overflow-hidden rounded-xl md:col-span-2 md:min-h-0 md:rounded-2xl"
        >
          <div className="absolute inset-0 z-10 flex flex-wrap gap-1.5 p-2 md:flex-nowrap md:gap-2 md:p-3">
            {services.map((svc) => (
              <div
                key={svc.name}
                className={`flex min-w-[calc(50%-4px)] flex-1 flex-col justify-between rounded-xl p-3 md:min-w-0 md:rounded-2xl md:p-5 ${
                  svc.active ? "bg-white/90 backdrop-blur-md" : "bg-white/20 backdrop-blur-xl"
                }`}
              >
                <h3
                  className={`text-xl leading-[1.05] font-bold whitespace-pre-line md:text-4xl ${
                    svc.active ? "text-black" : "text-white"
                  }`}
                >
                  {svc.name}
                </h3>
                {svc.num && (
                  <span
                    className={`flex size-8 items-center justify-center self-end rounded-full border text-xs font-semibold md:size-12 md:text-sm ${
                      svc.active ? "border-brand-orange text-brand-orange" : "border-white text-white"
                    }`}
                  >
                    {svc.num}
                  </span>
                )}
              </div>
            ))}
          </div>
        </MaskedCard>
      </div>
    </section>
  );
}
