import type { AudiozinasWork } from "@/lib/audiozinas";

type SoundCloudPlayerProps = {
  work: AudiozinasWork;
  playerLabel: string;
  openLabel: string;
  newTabLabel: string;
  note: string;
};

export function SoundCloudPlayer({
  work,
  playerLabel,
  openLabel,
  newTabLabel,
  note,
}: SoundCloudPlayerProps) {
  // Embed by track id: it stays stable even when the public permalink changes.
  const src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    `https://api.soundcloud.com/tracks/${work.soundcloudTrackId}`,
  )}&color=%23e23218&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false`;

  return (
    <div className="border-2 border-foreground bg-card p-3">
      <div className="flex items-center justify-between gap-3 border-b border-border pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        <span>{playerLabel}</span>
        <span>{work.duration}</span>
      </div>
      <iframe
        title={`${work.pageTitle} — ${playerLabel}`}
        width="100%"
        height="166"
        scrolling="no"
        allow="autoplay"
        src={src}
        className="mt-2 block w-full border-0"
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
        <a
          href={work.soundcloudUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-foreground underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          {openLabel} ↗
          <span className="sr-only"> ({newTabLabel})</span>
        </a>
        <span>{note}</span>
      </div>
    </div>
  );
}
