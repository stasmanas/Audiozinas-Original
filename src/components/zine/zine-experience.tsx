"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { AudioBox } from "./audio-box";
import { InfoPanel } from "./info-panel";
import type { ZineCredits, ZineLabels, ZineWork } from "./types";

type ZineExperienceProps = {
  works: ZineWork[];
  manifesto: string;
  credits: ZineCredits;
  labels: ZineLabels;
};

export function ZineExperience({ works, manifesto, credits, labels }: ZineExperienceProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const infoButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleActivate = useCallback((slug: string) => {
    setActiveSlug(slug);
  }, []);

  const handleFinish = useCallback(() => {
    setActiveSlug(null);
  }, []);

  const closeInfo = useCallback(() => {
    setInfoOpen(false);
    infoButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!infoOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setInfoOpen(false);
        infoButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeydown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleKeydown);
      document.body.style.overflow = previousOverflow;
    };
  }, [infoOpen]);

  return (
    <>
      <a
        href="#kureniai"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border-2 focus:border-black focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:outline-none"
      >
        {labels.skip}
      </a>

      <header className="fixed inset-x-0 top-0 z-40 h-[var(--title-h)] border-b-[3px] border-black bg-white">
        <div className="relative mx-auto h-full w-full px-3 md:px-6">
          <div className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src="/audiozinas/logo.png"
              alt={labels.appName}
              width={617}
              height={101}
              priority
              className="h-auto w-[min(50vw,520px)] transition-opacity duration-200 group-hover:opacity-0 md:w-[min(52vw,520px)]"
            />
            <Image
              src="/audiozinas/logo-red.png"
              alt=""
              width={617}
              height={101}
              aria-hidden="true"
              className="absolute inset-0 h-auto w-full opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          </div>

          <div className="absolute inset-y-0 right-0 flex items-center border-l-2 border-black px-1 md:border-l-[3px] md:px-8">
            <button
              ref={infoButtonRef}
              type="button"
              onClick={() => setInfoOpen((open) => !open)}
              aria-expanded={infoOpen}
              aria-controls="info-slide"
              aria-label={labels.info}
              className="group relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
            >
              <Image
                src="/audiozinas/info-white.jpg"
                alt=""
                width={209}
                height={81}
                priority
                className={cn(
                  "h-7 w-auto transition-opacity duration-150 md:h-10",
                  infoOpen && "opacity-0",
                )}
              />
              <Image
                src="/audiozinas/info-black.png"
                alt=""
                width={209}
                height={81}
                priority
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100",
                  infoOpen && "opacity-100",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <div className="min-h-dvh overflow-x-clip bg-white pt-[var(--title-h)] lg:h-dvh lg:min-h-0 lg:overflow-hidden">
        <h1 className="sr-only">{labels.appName}</h1>
        <section aria-labelledby="zine-works-title">
          <h2 id="zine-works-title" className="sr-only">
            {labels.works}
          </h2>
          <ul id="kureniai" className="grid grid-cols-2 lg:h-[calc(100dvh-var(--title-h))] lg:grid-cols-4 lg:grid-rows-2">
            {works.map((work, index) => (
              <AudioBox
                key={work.slug}
                work={work}
                active={activeSlug === work.slug}
                eager={index < 4}
                labels={labels}
                onActivate={handleActivate}
                onFinish={handleFinish}
              />
            ))}
          </ul>
        </section>
      </div>

      <InfoPanel
        open={infoOpen}
        onClose={closeInfo}
        closeRef={closeButtonRef}
        manifesto={manifesto}
        credits={credits}
        labels={labels}
      />
    </>
  );
}
