"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RevealText } from "@/components/reveal-text";
import { IMAGES } from "@/lib/content";
import { revealTransition, revealVariants, revealViewport } from "@/lib/motion";

function ArrowIcon({ light }: { light?: boolean }) {
  return (
    <span
      className={`flex size-9 items-center justify-center self-end rounded-full border md:size-12 ${
        light ? "border-white text-white" : "border-black text-black"
      }`}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="rotate-[-45deg]">
        <path
          d="M1 7h12m0 0L8 2m5 5L8 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Rehabilitation() {
  return (
    <section
      id="care"
      className="flex min-h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-1.5 pb-1.5 md:h-screen md:gap-2 md:px-5 md:pt-2 md:pb-2"
    >
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-1.5 md:grid-cols-2 md:gap-2">
        <div className="flex flex-col gap-1.5 md:gap-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={revealVariants}
            transition={revealTransition(0)}
            className="flex min-h-[180px] flex-[1.2] flex-col justify-between rounded-xl bg-stone-50 p-5 md:min-h-0 md:rounded-2xl md:p-7"
          >
            <RevealText
              as="h2"
              lines={["Rehabilitation"]}
              className="text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-bold text-black"
            />
            <p className="text-xs font-semibold text-black md:text-sm">Regain Your Independence</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={revealVariants}
            transition={revealTransition(1)}
            className="flex min-h-[140px] flex-1 gap-1.5 md:min-h-0 md:gap-2"
          >
            <div className="relative flex-1 overflow-hidden rounded-xl md:rounded-2xl">
              <Image
                src={IMAGES.interior}
                alt="Common room and dining area at Solace View Homes"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative flex-1 overflow-hidden rounded-xl md:rounded-2xl">
              <Image
                src={IMAGES.exterior}
                alt="Solace View Homes building and entrance sign"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={revealVariants}
            transition={revealTransition(2)}
            className="flex min-h-[160px] flex-[0.8] items-end justify-between rounded-xl bg-zinc-200 p-5 md:min-h-0 md:rounded-2xl md:p-7"
          >
            <div>
              <p className="mb-2 text-xs font-semibold text-black md:mb-3 md:text-sm">Admissions</p>
              <h3 className="text-xl leading-6 font-bold text-black md:text-3xl md:leading-8">
                Insurance
                <br />
                Accepted
              </h3>
            </div>
            <a
              href="#contact"
              className="rounded-full bg-white px-5 py-3 text-base font-bold text-black transition-transform hover:scale-105 md:px-8 md:py-5 md:text-xl"
            >
              Contact Us
            </a>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={revealVariants}
          transition={revealTransition(3)}
          className="relative min-h-[350px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
        >
          <Image
            src={IMAGES.interior}
            alt="Vaulted common room with fireplace at Solace View Homes"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />

          <div className="absolute right-3 bottom-3 left-3 flex gap-1.5 md:right-5 md:bottom-5 md:left-5 md:gap-2">
            <div className="flex h-36 flex-1 flex-col justify-between rounded-xl bg-white p-3 md:h-52 md:rounded-2xl md:p-5">
              <h4 className="text-lg leading-5 font-bold text-black md:text-2xl md:leading-7">
                Our Approach
                <br />
                to One-on-One
                <br />
                Care
              </h4>
              <ArrowIcon />
            </div>

            <div className="flex h-36 flex-1 flex-col justify-between rounded-xl bg-white/20 p-3 backdrop-blur-xl md:h-52 md:rounded-2xl md:p-5">
              <h4 className="text-lg leading-5 font-bold text-white md:text-2xl md:leading-7">
                Insurance
                <br />
                &amp; Admissions
              </h4>
              <ArrowIcon light />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
