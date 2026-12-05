import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { languagePath } from "@/i18n/util";
import type { AudiozinasWork } from "@/lib/audiozinas";
import { cn } from "@/lib/utils";

type WorkCardProps = {
  work: AudiozinasWork;
  lang: string;
  listenLabel: string;
  numberLabel: string;
  eager: boolean;
};

export function WorkCard({ work, lang, listenLabel, numberLabel, eager }: WorkCardProps) {
  const href = languagePath(lang, `/kureniai/${work.slug}`);
  const isBlack = work.blackCover === true;

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col border-2 border-foreground transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        isBlack ? "bg-foreground text-background" : "bg-card text-card-foreground",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-2 border-b px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em]",
          isBlack ? "border-background/25 text-background/60" : "border-foreground text-muted-foreground",
        )}
      >
        <span>
          {numberLabel} {work.number}
        </span>
        <span className="truncate">{work.category}</span>
      </div>

      <div
        className={cn(
          "relative flex aspect-[4/5] items-center justify-center overflow-hidden p-3",
          isBlack ? "bg-foreground" : "bg-white",
        )}
      >
        <Image
          src={work.cover}
          alt={work.coverAlt}
          width={work.coverWidth}
          height={work.coverHeight}
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p
          className={cn(
            "text-[11px] uppercase tracking-[0.12em]",
            isBlack ? "text-background/60" : "text-muted-foreground",
          )}
        >
          {work.author}
        </p>
        <h3 className="mt-1.5 text-xl font-semibold leading-tight tracking-[-0.02em] md:text-2xl">
          {work.title}
        </h3>
        <div
          className={cn(
            "mt-auto flex items-center justify-between gap-3 pt-6 font-mono text-[11px] uppercase tracking-[0.12em]",
            isBlack ? "text-background/70" : "text-muted-foreground",
          )}
        >
          <span>{work.duration}</span>
          <span
            className={cn(
              "inline-flex items-center gap-1 font-semibold group-hover:text-accent group-focus-visible:text-accent",
              isBlack ? "text-background" : "text-foreground",
            )}
          >
            {listenLabel}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
