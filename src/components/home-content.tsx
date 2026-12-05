import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { WorkCard } from "@/components/audiozinas/work-card";
import { getT } from "@/i18n/server";
import { languagePath } from "@/i18n/util";
import { audiozinasCollectionJsonLd } from "@/seo/audiozinas-jsonld";
import { organizationJsonLd, websiteJsonLd } from "@/seo/jsonld";
import { buildPageMetadata } from "@/seo/metadata";
import {
  audiozinasIntro,
  audiozinasManifesto,
  audiozinasTotalLabel,
  audiozinasWorks,
} from "@/lib/audiozinas";

export async function homeMetadata(lang: string, file: string) {
  const t = await getT(lang);
  return buildPageMetadata({
    routeId: "home",
    lang,
    defaults: { title: t("seo.home.title"), description: t("seo.home.description") },
    file,
  });
}

export async function HomeContent({ lang }: { lang: string }) {
  const t = await getT(lang);
  const aboutHref = languagePath(lang, "/apie");
  const manifestoRest = audiozinasManifesto.replace(audiozinasIntro, "").trim();

  return (
    <>
      <JsonLd
        data={[
          websiteJsonLd(lang),
          organizationJsonLd(lang),
          audiozinasCollectionJsonLd(lang),
        ]}
      />

      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-[1400px] px-4 pb-12 pt-5 md:px-8 md:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            <span>{t("home.hero.eyebrow")}</span>
            <span className="text-foreground">
              {t("home.hero.count")} · {t("home.hero.runtime")}
            </span>
          </div>

          <div className="grid gap-10 pt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16 lg:pt-14">
            <div>
              <Image
                src="/audiozinas/logo.png"
                alt={t("common.appName")}
                width={617}
                height={101}
                priority
                className="h-auto w-full max-w-[600px]"
              />
              <h1 className="mt-8 max-w-[13ch] text-[3.1rem] font-semibold leading-[0.9] tracking-[-0.055em] sm:text-[4.4rem] lg:text-[5.1rem]">
                {t("home.hero.tagline")}
              </h1>
            </div>

            <div className="flex flex-col justify-end gap-7 lg:pb-1">
              <p className="max-w-[44ch] text-lg leading-relaxed text-foreground/85 md:text-xl">
                {t("home.hero.lead")}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#kureniai"
                  className="inline-flex items-center gap-2 border-2 border-foreground bg-foreground px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-background transition-colors hover:border-accent hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                >
                  {t("home.hero.listen")}
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {audiozinasWorks.length} kūriniai · {audiozinasTotalLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kureniai" className="scroll-mt-8 border-b-2 border-foreground">
        <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-foreground pb-4">
            <h2 className="text-3xl font-semibold tracking-[-0.035em] md:text-5xl">
              {t("home.works.title")}
            </h2>
            <p className="max-w-[38ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
              {t("home.works.note")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
            {audiozinasWorks.map((work, index) => (
              <WorkCard
                key={work.slug}
                work={work}
                lang={lang}
                listenLabel={t("work.listen")}
                numberLabel={t("work.number")}
                eager={index < 4}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b-2 border-foreground">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="flex items-start gap-4 md:gap-6">
            <Image
              src="/audiozinas/info.png"
              alt=""
              width={201}
              height={81}
              className="mt-1 h-8 w-auto shrink-0 md:h-10"
              aria-hidden="true"
            />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {t("home.about.title")}
              </p>
              <h2 className="mt-3 max-w-[22ch] text-2xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">
                {audiozinasIntro}
              </h2>
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-foreground/75 md:text-base">
                {manifestoRest}
              </p>
            </div>
          </div>
          <Link
            href={aboutHref}
            className="inline-flex w-fit items-center gap-2 border-2 border-foreground px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            {t("home.about.cta")}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
