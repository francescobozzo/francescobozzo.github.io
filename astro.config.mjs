import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { readdirSync, readFileSync } from 'node:fs';
import { remarkMathFlag, rehypeTableWrap } from './src/lib/markdown.mjs';

// Sitemap <lastmod> for blog posts, from their frontmatter dates
const postDates = new Map(
  readdirSync('./src/blog')
    .filter((name) => /^[^_].*\.mdx?$/.test(name))
    .map((name) => {
      const frontmatter = readFileSync(`./src/blog/${name}`, 'utf8').split('---')[1] ?? '';
      const date = (key) => frontmatter.match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+)`, 'm'))?.[1];
      return [`/blog/${name.replace(/\.mdx?$/, '')}/`, date('updatedDate') ?? date('pubDate')];
    }),
);

export default defineConfig({
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        const date = postDates.get(new URL(item.url).pathname);
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      },
    }),
  ],
  site: 'https://francescobozzo.github.io',
  output: 'static',
  // Pages build as /path/index.html; all internal links use trailing
  // slashes to match (avoids 301 redirects on GitHub Pages).
  trailingSlash: 'always',
  // Plain multi-page site: every page is one self-contained HTML response
  // (CSS inlined), and links are prefetched as they scroll into view.
  build: { inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, remarkMathFlag],
      rehypePlugins: [rehypeKatex, rehypeTableWrap],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      // No inline colors - global.css picks --shiki-light / --shiki-dark
      defaultColor: false,
    },
  },
});
