# Audiozinas Refresh — public site

## What we're building

Audiozinas Refresh is an independent audio newsroom with a five-minute weekday briefing: the news, refreshed. This plan turns the blank template into that product's public website — an editorial home page with the latest edition ready to listen to, a browsable archive, full edition pages with chapters and transcripts, and a newsroom page.

**Working interpretation (please confirm):** "Audiozinas" (Latvian for *audio news*) is the newsroom brand, and "Refresh" is its flagship daily briefing. The site is English-language and non-partisan, and its six sample editions use illustrative reporting with no real people or organizations named. If `Refresh` was meant as something else, tell me before approving and I will rework the plan.

## Pages and experience

- **Home (`/`)** — Masthead with wordmark, nav and a "Listen to the latest" action. Hero states the promise in one line, with the newest edition (Friday, 4 December 2026) presented as a large card: edition number, runtime, cover, chapters and an immediate play control. Below: the three most recent editions, a "Five minutes, three voices" explanation of the format, the newsroom voices, a short manifesto (no autoplay, no doomscroll, no outrage bait), and a closing listen action.
- **Archive (`/episodes`)** — All six editions as an editorial list, filterable by category (World, Cities, Climate, Tech, Culture) and searchable by headline. Working empty state when nothing matches. Each entry links to its edition page and can start playback.
- **Edition pages (`/episodes/[slug]`, six)** — Prerendered page per edition: large edition cover and title, the player, chapter list with rough timestamps, an expandable transcript, "in this edition" summary, the voices, and a related edition. These are real static pages, not a client-side fake.
- **Newsroom (`/about`)** — What Refresh is and is not, how an edition gets made (reporting → writing for the ear → voicing → fact check), editorial standards (sourcing, corrections, no hot takes), the three voices, and a small Riga masthead detail that explains the name.

Navigation only contains pages that exist. No dead links, placeholder routes or disabled buttons.

## Listening experience and its limits

No recorded audio is supplied with this build, so I will not fake playback. The player is a **real narration preview**: on play, the edition's written transcript is read aloud by the browser's built-in voice, with play/pause, stop, 1×/1.25×/1.5× speed and a follow-along transcript highlight. It is labelled "Preview narration" so nobody mistakes it for studio audio. If the browser has no speech voice, the control clearly states that narration is unavailable there and the transcript remains readable — no silent "playing" state.

Supplying studio audio files (or adding AI voice narration later) would upgrade this to full audio; that is deliberately not part of this build.

## Design direction

Editorial newsroom, not a generic SaaS page. Warm paper background, deep ink text, a single vermilion signal accent and hairline rules; IBM Plex Sans for tight, oversized headlines and IBM Plex Mono for metadata (`EDITION 048 · 05:00 · WORLD`). Typographic CSS/SVG edition covers with numbered grids and waveform marks instead of stock photography. Layout is a responsive editorial grid with generous whitespace, keyboard-visible focus, AA contrast, and motion restricted to restrained player and hover feedback (honouring reduced motion). One generated abstract social-card image; no stock photos.

## Content

Six editions dated 27 November – 4 December 2026, each with a unique headline, summary, category, runtime, three chapters and a written transcript excerpt. Three fictional voices with roles and one-line bios. Content is original and written to sound like a real briefing while avoiding real-world claims about identifiable people or events.

## Technical delivery

- Static, search-ready site: every route prerendered at build time, indexable, no server runtime, no backend.
- Home, archive, six edition pages and about registered in the project's route registry; build-time entries enumerated for the dynamic route; sitemap, canonical URLs, Open Graph/Twitter data and unique titles/descriptions for every page.
- Structured data for the series and its episodes alongside the existing website/organization data.
- Episode content lives in one typed local data module; UI strings live in the English dictionary. Filters and player are client components; pages stay server components.
- Brand tokens replace the template palette in the existing token system; IBM Plex Sans/Mono (already committed) used throughout, with no new font downloads.
- Lint, typecheck, SEO verification and a static build must pass. No paid services are used.

## Deliberately out of scope

- No accounts, login, subscriptions, payments or membership tiers.
- No newsletter/contact forms, since there is no backend to store submissions and I will not show a fake success state.
- No podcast-platform links, embed players or download buttons, since those destinations do not exist.
- No CMS, analytics activation, multi-language version or theme switcher.
- No audio files; narration is the browser-voice preview described above.

## Preserved

The Next.js static-export setup, Enter platform files and preview/analytics instrumentation, the SEO/i18n tooling, skip link, accessibility baseline and existing fonts all stay intact. Only the template's placeholder home copy, header/footer, metadata and palette are replaced.

## Done when

- [ ] Home shows the latest edition with a working listen control, latest three editions, format explanation, voices and manifesto; it reads as one finished publication on desktop and mobile.
- [ ] The player narrates the transcript with play/pause, speed and follow-along highlight, and degrades honestly when the browser has no voice.
- [ ] `/episodes` filters by category and searches by headline with a useful empty state.
- [ ] All six edition pages render their own content and are reachable from the archive.
- [ ] `/about` explains the format, standards and voices.
- [ ] Every page has unique title, description, social metadata and appears in the sitemap; structured data validates; SEO verification, lint and typecheck pass.
- [ ] Layout works from 360px to wide desktop, is keyboard operable, and has no broken links or dead actions.
