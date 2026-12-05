import Image from "next/image";
import Link from "next/link";
import { getT } from "@/i18n/server";
import { fallbackLng, languagePath } from "@/i18n/util";
import { buildPageMetadata } from "@/seo/metadata";
import {
  audiozinasCredits,
  audiozinasIntro,
  audiozinasManifesto,
  audiozinasSoundcloudUrl,
  audiozinasTotalLabel,
  audiozinasWorks,
} from "@/lib/audiozinas";

export async function generateMetadata() {
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "apie",
    lang: fallbackLng,
    defaults: {
      title: t("seo.apie.title"),
      description: t("seo.apie.description"),
    },
    file: "src/app/(root)/apie/page.tsx",
  });
}

export default async function AboutPage() {
  const t = await getT(fallbackLng);
  const home = languagePath(fallbackLng, "/");
  const worksHref = `${home}#kureniai`;
  const manifestoRest = audiozinasManifesto.replace(audiozinasIntro, "").trim();

  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-background/25 pb-5">
          <Link
            href={home}
            className="inline-block outline-none ring-accent focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-foreground"
            aria-label={t("common.appName")}
          >
            <Image
              src="/audiozinas/logo-invert.png"
              alt={t("common.appName")}
              width={617}
              height={101}
              priority
              className="h-8 w-auto"
            />
          </Link>
          <Link
            href={worksHref}
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-background/65 underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-foreground"
          >
            ← {t("about.back")}
          </Link>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] lg:gap-16">
          <div className="flex flex-col items-start">
            <Image
              src="/audiozinas/info-invert.png"
              alt=""
              width={201}
              height={81}
              className="h-10 w-auto"
              aria-hidden="true"
            />
            <h1 className="mt-8 text-3xl font-semibold tracking-[-0.035em] md:text-4xl">
              {t("about.title")}
            </h1>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-background/65">
              {t("about.festival")}
            </p>
            <Link
              href={worksHref}
              className="mt-8 inline-flex items-center gap-2 border border-background/40 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors hover:border-background hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-foreground"
            >
              {t("about.listen")} →
            </Link>
          </div>

          <div>
            <p className="text-[2.1rem] font-semibold leading-[1.02] tracking-[-0.045em] md:text-[3.3rem]">
              {audiozinasIntro}
            </p>
            <p className="mt-8 max-w-[54ch] text-base leading-relaxed text-background/70 md:text-lg">
              {manifestoRest}
            </p>

            <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-background/25 pt-6 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-background/60">
                  {t("about.editors")}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed">
                  {audiozinasCredits.editors.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-background/60">
                  {t("about.design")}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed">{audiozinasCredits.design}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-background/60">
                  {t("about.developer")}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed">{audiozinasCredits.developer}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-background/60">
                  {t("about.voice")}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed">{audiozinasCredits.voice}</dd>
              </div>
            </dl>

            <a
              href={audiozinasSoundcloudUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-background/70 underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-foreground"
            >
              SoundCloud ↗
              <span className="sr-only"> ({t("work.newTab")})</span>
            </a>
          </div>
        </div>

        <p className="mt-14 border-t border-background/25 pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-background/60">
          TARP audiozinas · {audiozinasWorks.length} kūriniai · {audiozinasTotalLabel}
        </p>
      </div>
    </section>
  );
}
