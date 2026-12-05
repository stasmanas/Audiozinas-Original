import { ZineExperience } from "@/components/zine/zine-experience";
import { JsonLd } from "@/components/seo/json-ld";
import { getT } from "@/i18n/server";
import { fallbackLng } from "@/i18n/util";
import {
  audiozinasCredits,
  audiozinasManifesto,
  audiozinasWorks,
} from "@/lib/audiozinas";
import { audiozinasCollectionJsonLd } from "@/seo/audiozinas-jsonld";
import { organizationJsonLd, websiteJsonLd } from "@/seo/jsonld";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata() {
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "home",
    lang: fallbackLng,
    defaults: {
      title: t("seo.home.title"),
      description: t("seo.home.description"),
    },
    file: "src/app/(root)/page.tsx",
  });
}

export default async function HomePage() {
  const t = await getT(fallbackLng);
  const works = audiozinasWorks.map((work) => ({
    slug: work.slug,
    number: work.number,
    category: work.category,
    author: work.author,
    title: work.title,
    cover: work.cover,
    coverWidth: work.coverWidth,
    coverHeight: work.coverHeight,
    coverAlt: work.coverAlt,
    blackCover: work.blackCover,
    gifWidth: work.gifWidth,
    gifPaddingTop: work.gifPaddingTop,
    gifBell: work.gifBell,
    soundcloudTrackId: work.soundcloudTrackId,
    duration: work.duration,
  }));

  const labels = {
    appName: t("common.appName"),
    skip: t("zine.skip"),
    works: t("zine.works"),
    info: t("zine.info"),
    close: t("zine.close"),
    listen: t("work.listen"),
    backToIllustration: t("zine.backToIllustration"),
    playerError: t("zine.playerError"),
    credits: t("about.credits"),
    editors: t("about.editors"),
    design: t("about.design"),
    developer: t("about.developer"),
    voice: t("about.voice"),
  };

  return (
    <>
      <JsonLd
        data={[
          websiteJsonLd(fallbackLng),
          organizationJsonLd(fallbackLng),
          audiozinasCollectionJsonLd(fallbackLng),
        ]}
      />
      <ZineExperience
        works={works}
        manifesto={audiozinasManifesto}
        credits={audiozinasCredits}
        labels={labels}
      />
    </>
  );
}
