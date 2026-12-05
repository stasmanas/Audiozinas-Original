# Audiozinas Refresh — rebuilt site

## Outcome

A modern, responsive rebuild of **TARP audiozinas** — the Lithuanian audio zine made for the TARP audiovisual poetry festival. The imported archive gives us the eight works, their authors and titles, the full Lithuanian descriptions, the surreal black-and-white animated covers, the wordmark and the original credits.

This is a refresh of the presentation, not a new issue: all eight works, their text, artwork, audio and credits stay exactly as they are. The public title remains **TARP audiozinas** ("Refresh" is the rebuild, not a new name on the artefact).

The archive is a saved 2016-era page (Bootstrap + jQuery + archived SoundCloud widgets), not a working git checkout, so I will rebuild the site in the current Next.js static project instead of shipping the old code as-is. That gives a responsive, accessible page and keeps the platform's existing static/SEO setup.

## What the archive contains

| # | Rubrika | Autorius | Kūrinys | Trukmė |
|---|---------|----------|---------|--------|
| 01 | Svečio mix'as | Rosen | mix'as | 24:42 |
| 02 | Svečiai | Žygimantas Kudirka ir Adas Gecevičius | Daktarai | 2:31 |
| 03 | Poezija | Įvairūs autoriai | Poezija | 20:21 |
| 04 | Garsų kompozicija | Autorius — | 13.09.07 & 15.08.25 | 11:28 |
| 05 | Audiokomiksas | Gerda Jord ir Gediminas Jakubka | Pagoniškoji komedija | 4:31 |
| 06 | Audiokomiksas | Dominykas Digimas ir Edmundas Seilius | ∞→1 | 3:01 |
| 07 | Garso koliažas | Armantas Gečiauskas | Protarpiais | 3:20 |
| 08 | Interviu | Alessandro Bosetti | Interviu | 2:54 |

Eight works, 1 h 12 min in total. Each SoundCloud track was verified as still live during planning; the eight tracks are the real audio and the archive's original source. The archive does not include the old MP3/OGG intro teasers, so those are not recreated.

The original intro text and credits are preserved verbatim:

> Audiozinas – tai zinas, pakviestas būti garsu. Prieš porą metų festivaliui „TARP“ kūrėme popierinį ziną, jubiliejiniam nusprendėme vieną mediją paversti kita, išlaikant įsivaizduojamo popierinio zino struktūrą – svečių rubrikas, interviu, poetų eiles ir komiksus.

Redaktoriai: Aistė Jūrė, Vladas Dieninis, Aušra Kaziliūnaitė · Dizainas: Tadas Karpavičius · Programuotojas: Stanislovas Mickus · Balsas: Paulius Markevičius.

The full SoundCloud descriptions (for example the ten poets and texts in "Poezija", or the Sovijus passage in "Pagoniškoji komedija") become the body copy of each work page, kept word for word.

## The refreshed experience

- **Home (`/`)** — a compact masthead with the original wordmark, "Kūriniai" and "Apie". A short cover statement, the total runtime and the eight works in an asymmetric zine grid. Each tile shows its animated cover, number, rubrika, author, title and duration and links to the work; no hover-only controls and no autoplaying sound.
- **Work pages (`/kureniai/…`, eight)** — one page per work: the large animated cover, rubrika and number, author and title, duration, a real SoundCloud player, the full Lithuanian description, and previous/next navigation. These are static pages with their own shareable URLs and metadata.
- **Apie (`/apie`)** — the original black information page, rebuilt as a full page: the complete manifesto text, the credits, the `?nf©` motif and a link back to the works.
- **Footer** — credits, the SoundCloud profile link and a short note that the recordings are streamed by SoundCloud.

The old "hover a tile, hear an intro, then reveal the player" mechanic is replaced by a clear "Klausytis" route into each work page. That is more usable on touch devices and keyboard-accessible; the sound itself is unchanged.

## Design direction

The zine stays black and white. Warm paper background, near-black ink, hairline and heavy rules, the original cut-out wordmark, and one signal red used only for interaction (hover, focus, the play affordance). IBM Plex Sans and Mono — already in the project — carry the type at zine scale, so no new fonts are needed; the wordmark is the display element. Sharp corners, offset shadows, mono metadata stamps (`01 / SVEČIAI / 02:31`), and generous white space.

Each cover is presented as a pasted print: a white panel with a hard black frame on the paper, the GIF animating inside. The archive's GIF for "Protarpiais" is byte-identical to the one used by "Pagoniškoji komedija"; I will use that work's own hand-and-ball cover from the project's SoundCloud artwork for that tile, turning it into one deliberate black page in the grid rather than repeating another work's image. All other covers keep their original animated GIFs.

The about page inverts the palette to black, echoing the original info slide. Motion is limited to the GIFs and restrained hover/focus states, and respects reduced-motion preferences.

## Audio and third parties

- Playback uses the official SoundCloud embed for each work, with a link to the track and to the festival's SoundCloud profile. No audio is re-hosted or downloaded.
- The embed may set SoundCloud's own cookies; I will not add analytics or tracking of our own. The player area will state that the recording is streamed by SoundCloud.
- If SoundCloud is unreachable or a track is removed, the player's own error state and the direct SoundCloud link remain; no fake playback state is shown.

## Technical delivery

- Static, indexable Next.js pages: home, eight work pages and about (10 URLs), prerendered at build time with the project's existing route registry, sitemap, canonical/OG metadata and JSON-LD.
- Single-language Lithuanian site (`lang="lt"`), Lithuanian metadata and dictionary; no English switcher.
- Work data in one typed data module (slug, rubrika, author, title, duration, description, GIF, SoundCloud URL/track ID); no database.
- The home page loads no iframes; each work page loads one SoundCloud iframe. GIFs are lazy-loaded below the fold while the first row stays eager.
- A composed social-sharing image and favicon built from the original wordmark and cover art (no AI-generated artwork, no redrawing of the originals).
- No backend, accounts, payments, newsletter, CMS or analytics; nothing is added that the archive does not need.
- The project's existing Enter instrumentation, SEO tooling, skip link and static-export rules stay intact.

## Deliberately out of scope

- No new works, recordings or editorial content; no rewriting of the original descriptions or credits.
- No self-hosted audio: the archive's MP3/OGG files and intro teasers are absent, and the SoundCloud tracks remain the source.
- No English translation or language switcher.
- No pixel-for-pixel copy of the 2016 page; its fixed-width layout, hover-only playback and archived widget copies are not viable today.
- No changes to the original artwork or wordmark beyond cleaning them for screen use.

## First preview and remaining work

The first preview will show the finished home grid with all eight covers and one complete work page (including its player and full text), plus the about page. After that I will finish the remaining work pages, the social image, and the full metadata/SEO, accessibility and responsive checks.

## Done when

- [ ] The home page presents the wordmark, the original promise, the total runtime and all eight works with their correct art, rubrika, author, title and duration; every tile opens its work page.
- [ ] Each of the eight work pages shows its own cover, author/title, duration, full original description and a working SoundCloud player with a direct link.
- [ ] The about page reproduces the original Lithuanian text and credits exactly, with the black info-page treatment.
- [ ] No work repeats another's cover; "Protarpiais" uses its own artwork.
- [ ] The site is Lithuanian throughout, keyboard operable, readable at 360 px and wide desktop, with visible focus, alt text and titled embeds.
- [ ] All 10 pages are prerendered and indexable with unique titles/descriptions, sitemap entries, social metadata and valid structured data; `seo:verify`, lint and typecheck pass.
- [ ] No dead controls: selecting a work takes you to a real player, and external SoundCloud links work.

## Assumptions and limitations

- The ZIP is a saved copy of the old page, not the repository itself. If the actual repo holds additional originals (intro MP3s, design source, higher-resolution artwork), send them and I will fold them in; this plan does not depend on them.
- Track availability and the exact SoundCloud player appearance are controlled by SoundCloud. All eight tracks were reachable while planning.
- The intro teaser audios and the old hover interaction are not restored; the eight full works are.
