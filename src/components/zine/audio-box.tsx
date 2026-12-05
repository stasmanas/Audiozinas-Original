"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { loadSoundCloudWidgetApi, type SoundCloudWidget } from "@/lib/soundcloud";
import { cn } from "@/lib/utils";
import type { ZineLabels, ZineWork } from "./types";

type AudioBoxProps = {
  work: ZineWork;
  active: boolean;
  eager: boolean;
  labels: Pick<ZineLabels, "listen" | "backToIllustration" | "playerError">;
  onActivate: (slug: string) => void;
  onFinish: () => void;
};

function soundCloudSrc(trackId: string): string {
  return `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    `https://api.soundcloud.com/tracks/${trackId}`,
  )}&color=%23ff5500&auto_play=true&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false`;
}

export function AudioBox({ work, active, eager, labels, onActivate, onFinish }: AudioBoxProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    let widget: SoundCloudWidget | null = null;
    const iframe = iframeRef.current;
    if (!iframe) return;

    loadSoundCloudWidgetApi()
      .then((SC) => {
        if (cancelled) return;
        widget = SC.Widget(iframe);
        widget.bind(SC.Widget.Events.FINISH, () => {
          if (!cancelled) onFinish();
        });
        // auto_play starts the track; play() is a harmless retry for late-ready widgets.
        try {
          widget.play();
        } catch {
          // The visible SoundCloud controls remain usable.
        }
      })
      .catch(() => {
        if (!cancelled) setApiError(true);
      });

    return () => {
      cancelled = true;
      try {
        widget?.pause();
      } catch {
        // Unmounting the iframe already stops playback.
      }
    };
  }, [active, onFinish]);

  return (
    <li className="m-4 min-w-0 md:m-5 lg:min-h-0">
      <div className="relative lg:h-full">
        <button
          type="button"
          disabled={active}
          onClick={() => {
            setApiError(false);
            onActivate(work.slug);
          }}
          aria-label={`${labels.listen}: ${work.title} — ${work.author}`}
          className="group relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 lg:h-full"
        >
          <div
            className={cn("relative mx-auto max-w-full", work.gifBell && "-ml-[15%] lg:ml-0", "lg:flex lg:h-full lg:w-full lg:items-center lg:justify-center lg:!pt-0")}
            style={{
              width: `${work.gifWidth}%`,
              paddingTop: work.gifPaddingTop ? `${work.gifPaddingTop}%` : undefined,
            }}
          >
            <Image
              src={work.cover}
              alt=""
              width={work.coverWidth}
              height={work.coverHeight}
              loading={eager ? "eager" : "lazy"}
              sizes="(min-width: 1024px) 25vw, 50vw"
              className={cn(
                "h-auto w-full transition-opacity duration-200 lg:h-full lg:w-full lg:object-contain",
                active && "opacity-0",
              )}
            />
          </div>

          <span
            className={cn(
              "zine-copy pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1 flex-col items-center gap-0.5 bg-white/90 px-2 py-2 text-center opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100",
              active && "hidden",
            )}
          >
            <span className="text-[11px] font-bold uppercase leading-tight md:text-[13px]">
              {work.author}
            </span>
            <span className="text-[12px] capitalize leading-tight md:text-[14px]">
              {work.title}
            </span>
          </span>
        </button>

        {active && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-white p-2">
            <button
              type="button"
              onClick={onFinish}
              aria-label={labels.backToIllustration}
              className="absolute right-1 top-1 z-30 inline-flex h-7 w-7 items-center justify-center border border-black bg-white text-black hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <div className="w-full max-w-[440px]">
              <iframe
                ref={iframeRef}
                title={`${labels.listen}: ${work.title}`}
                width="100%"
                height="166"
                scrolling="no"
                allow="autoplay"
                src={soundCloudSrc(work.soundcloudTrackId)}
                className="block max-h-full w-full border-0"
              />
              {apiError && (
                <p
                  role="status"
                  className="zine-copy mt-1 hidden text-center text-[10px] leading-tight text-black/65 sm:block"
                >
                  {labels.playerError}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </li>
  );
}
