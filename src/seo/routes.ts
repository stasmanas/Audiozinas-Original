// Public route registry: the single list of pages the site exposes.
//
// Every public page must be registered here with a stable `id`.
// The id keys seo.config.json overrides and stays the same when the URL
// changes. Dynamic paths ("/blog/[slug]") must provide `entries` so the
// static export, sitemap and hreflang alternates know every public URL.
// Use `access: "restricted"` (or `indexing: "noindex"`) for pages that need
// login or should stay out of search results.

import type { RouteDefinition } from "./types.ts";
import { audiozinasWorks } from "../lib/audiozinas.ts";

export const routes = [
  {
    id: "home",
    name: "Pradžia",
    path: "/",
    changeFrequency: "monthly",
    priority: 1,
  },
  {
    id: "kureinys",
    name: "Kūrinys",
    path: "/kureniai/[slug]",
    changeFrequency: "yearly",
    priority: 0.8,
    entries: () =>
      audiozinasWorks.map((work) => ({
        params: { slug: work.slug },
      })),
  },
  {
    id: "apie",
    name: "Apie",
    path: "/apie",
    changeFrequency: "yearly",
    priority: 0.6,
  },
] satisfies RouteDefinition[];

export type RouteId = (typeof routes)[number]["id"];
