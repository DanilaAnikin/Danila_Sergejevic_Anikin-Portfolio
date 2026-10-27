# Danila Sergejevič Anikin

Personal site of Danila Sergejevič Anikin, a software engineer in Prague. It is served from a self-hosted homelab at [anikin.cz](https://anikin.cz).

It is one server-rendered page in six languages. The content is selected work with a short explanation of how each system works, followed by other projects, experience, education, tools and contact.

## Principles

- **Content over decoration.** Every number on the page comes from a real system. There are no stat counters, skill bars, chat widgets or blanket fade-ins.
- **Colour that belongs to something.**
  - Each featured project is a scene in its product's own brand colour: green for Perennial, terracotta for Ripieno, Telegram blue for the mail agent, violet for Faktura and LED amber for the Homelab.
  - The rest of the page is paper and ink. Green marks live values and the current position.
  - The same colours mark the projects in the tools table.
- **Two faces of one family.** IBM Plex Sans for text, IBM Plex Mono for measured values, dates and stacks.
- **Motion explains something.**
  - The hero name rises in once.
  - The live trace runs a packet out to the server and back, then draws the timing waterfall.
  - While you scroll, the whole page blends into the colours of the project in the middle of the viewport. Each project title rises in the first time it appears.
  - Flow diagrams advance step by step as they scroll into view.
  - The Homelab stack assembles from the hardware up.
  - Screenshots open out of a narrower frame, and the career chart draws its bars.
  - Switching language is a cross-document view transition.
  - Everything respects `prefers-reduced-motion`. Without JavaScript the page is complete and static, and each project paints its own background.
- **Live data, measured not claimed.**
  - The trace reads the browser's Navigation Timing and Cloudflare's `/cdn-cgi/trace`: protocol, edge location, TLS, connection, first byte and download.
  - Next to the Homelab stack, the page reports the CPU, memory and load of the machine that rendered it. Pages revalidate every 60 seconds.
- **Platform defaults first.**
  - Light and dark themes follow `prefers-color-scheme`.
  - Every language has its own URL, plus `hreflang` alternates.
  - The print stylesheet turns the page into a CV.

## Structure

```txt
src/
  app/
    [lang]/layout.tsx      root layout: <html lang>, metadata, hreflang
    [lang]/page.tsx        the page
    global-not-found.tsx   404 for unmatched URLs
    globals.css            all styles, including the scene palettes
    fonts.ts, sitemap.ts, robots.ts
  components/
    scenes.tsx             blends the page into the colours of the project in view
    live-trace.tsx         request path and timing waterfall measured in the browser
    flow.tsx               pipeline diagram (ordered list) with a scroll-driven packet
    stack.tsx              layered diagram of the homelab
    career-chart.tsx       positions on a shared time axis
    section-nav.tsx        sticky in-page navigation with the current section marked
    render-info.tsx        reads node:os for the trace and the Homelab readout
    copy-email.tsx         copy-to-clipboard button
    format.ts              Intl date and number formatting
  content/
    i18n.ts                locales and paths
    shared.ts              links, stacks, dates, tools table
    types.ts               the Dictionary type every language implements
    dictionaries/          en, cs, ru, de, es, fr
```

English is served at `/`, and the other languages at `/cs`, `/ru`, `/de`, `/es` and `/fr`. `/en` redirects to `/`.

## Editing content

- Facts that do not change between languages go in `src/content/shared.ts`: links, stacks, dates and the tools table.
- Text goes in `src/content/dictionaries/*.ts`.
- `Dictionary` in `src/content/types.ts` is the contract. TypeScript fails the build if any language misses a string.
- The CV lives in `public/cv/`. Bump `?v=` in `person.cv` whenever the PDF changes.

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Deployment

The `Dockerfile` builds a Next.js standalone server, which runs as a non-root user. Dokploy deploys it on the homelab behind a Cloudflare Tunnel.
