"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Building2, HeartPulse, Home, Phone } from "lucide-react";
import { NotchNav, type NotchItemData } from "@/components/notch-nav";
import { SplashScreen } from "@/components/splash-screen";
import { Hero } from "@/components/sections/hero";
import { Rehabilitation } from "@/components/sections/rehabilitation";
import { Facility } from "@/components/sections/facility";
import { Contact } from "@/components/sections/contact";
import { BUSINESS, IMAGES, SECTION_IDS } from "@/lib/content";
import { useScrollSpy } from "@/lib/hooks";

const NAV_ITEMS: NotchItemData[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "care", label: "Care", icon: HeartPulse },
  { id: "facility", label: "Facility", icon: Building2 },
  { id: "contact", label: "Contact", icon: Phone },
];

export default function Page() {
  const [showSplash, setShowSplash] = useState(true);
  const activeId = useScrollSpy(SECTION_IDS);

  const handleNavigate = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const logo = (
    <div className="flex min-w-0 items-center gap-2">
      <Image
        src={IMAGES.logo}
        alt={`${BUSINESS.name} logo`}
        width={64}
        height={64}
        priority
        className="size-12 shrink-0 object-contain sm:size-13 md:size-14"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="truncate text-xs font-bold tracking-tight uppercase md:text-sm">
          Solace View
        </span>
        <span className="mt-0.5 hidden truncate text-[9px] font-medium text-zinc-400 sm:block">
          Residential &amp; Rehabilitation
        </span>
      </span>
    </div>
  );

  const rightContent = (
    <div className="flex shrink-0 items-center gap-3">
      <span className="hidden text-xs font-semibold text-zinc-300 md:inline">
        24/7 Admissions
      </span>
      <a
        href="#contact"
        className="bg-brand-orange hover:bg-brand-orange-dark rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white transition-colors sm:px-3.5 sm:py-2 md:px-5 md:py-2.5 md:text-sm"
      >
        Contact Us
      </a>
    </div>
  );

  return (
    <div className="bg-white">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <NotchNav
        items={NAV_ITEMS}
        activeId={activeId}
        logo={logo}
        rightContent={rightContent}
        onActiveChange={handleNavigate}
      />

      <Hero />
      <Rehabilitation />
      <Facility />
      <Contact />
    </div>
  );
}
