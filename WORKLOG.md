# Worklog

## Completed

- [x] Scaffold: flake.nix, .envrc, package.json, tsconfig, astro.config.mjs
- [x] Pages, blog, RSS, search, mobile responsive, deploy, docs
- [x] Fix white flash, scroll restoration, mobile nav, footer
- [x] Reading progress bar (blog post pages)
- [x] Fix `is:inline` listener accumulation on ClientRouter swaps (theme toggle cycled N times per click after N navigations; same for mobile nav + scroll-save) - `window.__*` guards
- [x] Fix ProjectCard nested interactive elements (`<button>` inside `<a>`) - card is now a div, stretched title link covers whole card, external links are real anchors
- [x] Scope `a:visited` to content links (was overriding `.nav-link`/`.site-title` via specificity, turning visited nav purple)
- [x] Consistent trailing slashes on all internal links + `trailingSlash: 'always'` (avoids 301s on GitHub Pages, matches sitemap/RSS/canonical)
- [x] Simplify: drop ClientRouter (plain pages + viewport prefetch, native scroll restoration), remove hamburger nav, `light-dark()` theming, inline CSS, CSS-only reading progress, search filters the rendered post list (no `search.json`)
- [x] Fix KaTeX renderer/stylesheet version mismatch (sub/superscripts rendered full-size); self-host KaTeX CSS
- [x] Fix swapped Older/Newer post links, tag hover style, missing `ExternalLinkIcon` import on project pages, broken mobile table layout, anchors hidden under the header
- [x] `twitter:card`: `summary` when there is no og:image
- [x] Redesign: warm paper + rust accent palette, self-hosted Source Serif 4, serif headings, monospace labels, hairline-separated post/project rows instead of cards
- [x] Render Mermaid diagrams at build time as inline SVG (drops the ~1MB client bundle; diagrams follow the theme)
- [x] Speed: trimmed font weight axes + metric-matched fallback face, speculation-rules prerender, cross-page view transitions, KaTeX CSS only where math is rendered, optimized hero images (`astro:assets`)
- [x] SEO: default social card (`/og.png`), Person/BlogPosting JSON-LD, sitemap `lastmod`, theme-color, apple-touch-icon
- [x] Accessible scrolling tables (wrapper div instead of `display: block` on `<table>`)
- [x] RSS includes full post content
- [x] Deploy caches the resume PDF (Nix only runs when the resume changes)

## Remaining

- [ ] Sidenotes (Tufte-style, CSS-only)
- [ ] Real blog posts (the only post is the feature demo)
- [ ] Analytics (privacy-friendly, e.g., Umami)
- [ ] OG images per post (posts without a heroImage share the site card)
- [ ] Newsletter signup
- [ ] Related posts by tags
- [ ] Full-text search (search filters title/description/tags only, not body)
- [ ] Long-lived caching + Brotli: GitHub Pages fixes `cache-control: max-age=600` and gzip; needs a different host (e.g. Cloudflare Pages)
