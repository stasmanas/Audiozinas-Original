// Structured data for the audiozine. It describes only what the pages visibly
// show: the eight works, their creators and the SoundCloud recordings they
// link to.

import { resolveContext } from "./config.ts";
import { localizedPath } from "./resolve.ts";
import type { ResolveContext } from "./types.ts";
import type { AudiozinasWork } from "../lib/audiozinas.ts";
import { audiozinasWorks } from "../lib/audiozinas.ts";

export type AudiozinasJsonLd = Record<string, unknown>;

function workUrl(ctx: ResolveContext, lang: string, work: AudiozinasWork): string | null {
  if (!ctx.origin) return null;
  return `${ctx.origin}${localizedPath(lang, `/kureniai/${work.slug}`, ctx)}`;
}

function creatorJson(work: AudiozinasWork) {
  if (!work.people.length) return undefined;
  return work.people.map((name) => ({ "@type": "Person", name }));
}

export function audiozinasCollectionJsonLd(lang: string): AudiozinasJsonLd | null {
  const ctx = resolveContext();
  if (!ctx.origin) return null;
  const home = `${ctx.origin}${localizedPath(lang, "/", ctx)}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "TARP audiozinas",
    description:
      "Audiozinas – tai zinas, pakviestas būti garsu. Aštuoni garso kūriniai iš TARP audiovizualinės poezijos festivalio.",
    url: home,
    inLanguage: lang,
    hasPart: audiozinasWorks.map((work) => ({
      "@type": "AudioObject",
      name: work.pageTitle,
      url: workUrl(ctx, lang, work),
      sameAs: work.soundcloudUrl,
      duration: work.durationIso,
      inLanguage: lang,
      ...(creatorJson(work) ? { creator: creatorJson(work) } : {}),
    })),
  };
}
