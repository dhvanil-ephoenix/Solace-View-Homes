"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RevealText } from "@/components/reveal-text";
import {
  BUSINESS,
  IMAGES,
  amenities,
  getInvolved,
  insurance,
} from "@/lib/content";
import { revealTransition, revealVariants, revealViewport } from "@/lib/motion";

export function Contact() {
  return (
    <section
      id="contact"
      className="flex min-h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-1.5 pb-1.5 md:h-screen md:gap-2 md:px-5 md:pt-2 md:pb-2"
    >
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-1.5 md:grid-cols-2 md:grid-rows-[1.1fr_0.9fr] md:gap-2">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={revealVariants}
          transition={revealTransition(0)}
          className="bg-brand-orange flex min-h-[260px] flex-col justify-between rounded-xl p-5 md:min-h-0 md:rounded-2xl md:p-7"
        >
          <div>
            <p className="mb-2 text-xs font-semibold text-white/80 md:mb-3 md:text-sm">
              {BUSINESS.status}
            </p>
            <RevealText
              as="h2"
              lines={["Get in", "Touch"]}
              className="text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] font-bold text-white"
            />
          </div>

          <address className="flex flex-col gap-1 text-sm font-semibold text-white not-italic md:text-base">
            <span className="text-white/80">{BUSINESS.address}</span>
            <a
              href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
              className="hover:underline"
            >
              {BUSINESS.phone}
            </a>
            <a
              href={`tel:${BUSINESS.phoneAlt.replace(/[^\d]/g, "")}`}
              className="hover:underline"
            >
              {BUSINESS.phoneAlt}
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="hover:underline">
              {BUSINESS.email}
            </a>
          </address>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={revealVariants}
          transition={revealTransition(1)}
          className="flex min-h-[220px] flex-col justify-between rounded-xl bg-stone-50 p-5 md:min-h-0 md:row-span-2 md:rounded-2xl md:p-7"
        >
          <div>
            <h3 className="mb-4 text-xl font-bold text-black md:mb-6 md:text-3xl">
              What We Offer
            </h3>
            <ul className="flex flex-col gap-1.5 md:gap-2.5">
              {amenities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs font-semibold text-black md:text-sm"
                >
                  <span className="bg-brand-orange mt-1.5 size-1.5 shrink-0 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-neutral-200 pt-4 md:pt-6">
            <p className="mb-2 text-xs font-semibold text-neutral-500 md:text-sm">
              Insurance accepted
            </p>
            <p className="text-xs font-semibold text-black md:text-sm">
              {insurance.join(" · ")}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={revealVariants}
          transition={revealTransition(2)}
          className="flex min-h-[200px] flex-col justify-between rounded-xl bg-zinc-200 p-5 md:min-h-0 md:rounded-2xl md:p-7"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <RevealText
                as="h3"
                lines={["Get", "Involved"]}
                className="text-xl leading-6 font-bold text-black md:text-3xl md:leading-8"
              />
              <ul className="mt-3 flex flex-col gap-1 md:mt-4 md:gap-1.5">
                {getInvolved.map((item) => (
                  <li
                    key={item}
                    className="text-xs font-semibold text-black md:text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Image
              src={IMAGES.logo}
              alt={`${BUSINESS.name} logo`}
              width={96}
              height={96}
              className="size-16 shrink-0 object-contain md:size-24"
            />
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-semibold text-neutral-500 md:text-xs">
              © {new Date().getFullYear()} {BUSINESS.name}. {BUSINESS.tagline}.
            </p>
            <span className="text-[10px] font-semibold text-neutral-400  md:text-xs">
              Powered by &nbsp;
              <a
                href="https://www.ephoenixsolutions.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-600"
              >
                ePhoenix Solutions
              </a>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
