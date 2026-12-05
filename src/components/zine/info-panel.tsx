"use client";

import Image from "next/image";
import type { RefObject } from "react";
import { cn } from "@/lib/utils";
import type { ZineCredits, ZineLabels } from "./types";

type InfoPanelProps = {
  open: boolean;
  onClose: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
  manifesto: string;
  credits: ZineCredits;
  labels: Pick<
    ZineLabels,
    "info" | "close" | "editors" | "design" | "developer" | "voice"
  >;
};

export function InfoPanel({ open, onClose, closeRef, manifesto, credits, labels }: InfoPanelProps) {
  return (
    <aside
      id="info-slide"
      aria-label={labels.info}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed bottom-0 right-0 top-[var(--title-h)] z-30 w-full max-w-[600px] bg-black text-white transition-transform duration-500 ease-out",
        open ? "translate-x-0" : "translate-x-full",
      )}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={labels.close}
        tabIndex={open ? 0 : -1}
        className="absolute left-4 top-4 z-20 inline-flex h-8 w-8 items-center justify-center hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black"
      >
        <Image
          src="/audiozinas/close.png"
          alt=""
          width={23}
          height={23}
          className="h-6 w-6"
        />
      </button>

      <div className="h-full overflow-y-auto overscroll-contain px-6 pb-20 pt-16 md:px-[50px] md:pt-[72px]">
        <h2 className="sr-only">{labels.info}</h2>
        <p className="zine-copy text-[17px] leading-[1.45] md:text-[22px]">{manifesto}</p>

        <div className="zine-copy mt-10 text-[14px] leading-[1.6] md:text-[19px]">
          <p className="font-bold uppercase tracking-wide">{labels.editors}:</p>
          <ul className="mt-1">
            {credits.editors.map((editor) => (
              <li key={editor}>{editor}</li>
            ))}
          </ul>

          <p className="mt-6 font-bold uppercase tracking-wide">{labels.design}:</p>
          <p>{credits.design}</p>

          <p className="mt-6 font-bold uppercase tracking-wide">{labels.developer}:</p>
          <p>{credits.developer}</p>

          <p className="mt-6 font-bold uppercase tracking-wide">{labels.voice}:</p>
          <p>{credits.voice}</p>
        </div>

      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black to-transparent"
      />
    </aside>
  );
}
