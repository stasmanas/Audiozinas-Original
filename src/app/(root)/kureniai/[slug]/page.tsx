import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { SoundCloudPlayer } from "@/components/audiozinas/soundcloud-player";
import { getT } from "@/i18n/server";
import { fallbackLng, languagePath } from "@/i18n/util";
import { audiozinasWorkJsonLd } from "@/seo/audiozinas-jsonld";
import { buildPageMetadata } from "@/seo/metadata";
import { staticParamsFor } from "@/seo/registry";
import { getAudiozinasWork, getWorkNeighbours } from "@/lib/audiozinas";
import { cn } from "@/lib/utils";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return staticParamsFor("kureinys");
}

export async function generateMetadata({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = getAudiozinasWork(slug);
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "kureinys",
    lang: fallbackLng,
    params: { slug },
    defaults: work
      ? { title: work.pageTitle, description: work.seoDescription }
      : { title: t("seo.kureinys.title"), description: t("seo.kureinys.description") },
    file: "src/app/(root)/kureniai/[slug]/page.tsx",
  });
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = getAudiozinasWork(slug);
  if (!work) notFound();

  const t = await getT(fallbackLng);
  const { previous, next } = getWorkNeighbours(work.slug);
  const home = languagePath(fallbackLng, "/");
  const worksHref = `${home}#kureniai`;
  const previousHref = languagePath(fallbackLng, `/kureniai/${previous.slug}`);
  const nextHref = languagePath(fallbackLng, `/kureniai/${next.slug}`);
  const isBlack = work.blackCover === true;

  return (
    <>
      <JsonLd data={[audiozinasWorkJsonLd(work, fallbackLng)]} />
      <article>
        <div className="mx-auto max-w-[1400px] px-4 py-6 md:px-8 md:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            <Link
              href={worksHref}
              className="underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              ← {t("work.all")}
            </Link>
            <span>
              {work.number} / {work.category} / {work.duration}
            </span>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-16">
            <figure
              className={cn(
                "border-2 border-foreground p-3 md:p-5",
                isBlack ? "bg-foreground" : "bg-card",
              )}
            >
              <div className="flex min-h-[300px] items-center justify-center">
                <Image
                  src={work.cover}
                  alt={work.coverAlt}
                  width={work.coverWidth}
                  height={work.coverHeight}
                  priority
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="h-auto max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>
              <figcaption
                className={cn(
                  "mt-4 flex items-center justify-between gap-3 border-t pt-3 font-mono text-[10px] uppercase tracking-[0.14em]",
                  isBlack
                    ? "border-background/25 text-background/60"
                    : "border-border text-muted-foreground",
                )}
              >
                <span>{work.number}</span>
                <span>{work.category}</span>
              </figcaption>
            </figure>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {work.category} · {work.duration}
              </p>
              <h1 className="mt-3 text-[2.7rem] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-6xl">
                {work.title}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground md:text-xl">{work.author}</p>

              <div className="mt-8">
                <SoundCloudPlayer
                  work={work}
                  playerLabel={t("work.player")}
                  openLabel={t("work.soundcloud")}
                  newTabLabel={t("work.newTab")}
                  note={t("work.playerNote")}
                />
              </div>

              <section className="mt-10 border-t-2 border-foreground pt-5">
                <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t("work.description")}
                </h2>
                <div
                  className={cn(
                    "mt-4 max-w-[62ch] whitespace-pre-line text-[15px] leading-relaxed text-foreground/85 md:text-base",
                    work.description.includes("°") && "font-mono text-base",
                  )}
                >
                  {work.description}
                </div>
              </section>
            </div>
          </div>

          <nav
            aria-label={t("nav.works")}
            className="mt-14 grid gap-6 border-t-2 border-foreground pt-6 sm:grid-cols-2"
          >
            <Link
              href={previousHref}
              className="group border-2 border-foreground bg-card p-4 transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                ← {t("work.prev")}
              </span>
              <span className="mt-2 block text-xl font-semibold leading-tight group-hover:text-accent">
                {previous.title}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">{previous.author}</span>
            </Link>
            <Link
              href={nextHref}
              className="group border-2 border-foreground bg-card p-4 transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:text-right"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {t("work.next")} →
              </span>
              <span className="mt-2 block text-xl font-semibold leading-tight group-hover:text-accent">
                {next.title}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">{next.author}</span>
            </Link>
          </nav>
        </div>
      </article>
    </>
  );
}
