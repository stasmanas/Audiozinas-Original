// Public route registry: the single list of pages the site exposes.
//
// The restoration is the original single-page audiozine: the grid of eight
// works, their SoundCloud previews and the right-hand information slide all
// live on "/". There are no additional public pages.

import type { RouteDefinition } from "./types.ts";

export const routes = [
  {
    id: "home",
    name: "Pradžia",
    path: "/",
    changeFrequency: "monthly",
    priority: 1,
  },
] satisfies RouteDefinition[];

export type RouteId = (typeof routes)[number]["id"];
