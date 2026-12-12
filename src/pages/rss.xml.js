import rss from '@astrojs/rss';
import sanitizeHtml from 'sanitize-html';
import { getPosts } from '../lib/posts';

const mathTags = ['math', 'semantics', 'mrow', 'mi', 'mo', 'mn', 'msup', 'msub', 'msubsup', 'mfrac', 'msqrt', 'mroot', 'munder', 'mover', 'munderover', 'mtext', 'mspace', 'mtable', 'mtr', 'mtd', 'mstyle'];

/** Post HTML for feed readers: no styles or classes, absolute URLs, MathML-only math. */
function feedContent(html, site) {
  const absolute = (attr) => (tagName, attribs) => ({
    tagName,
    attribs: attribs[attr] ? { ...attribs, [attr]: new URL(attribs[attr], site).href } : attribs,
  });

  return sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', ...mathTags],
    allowedAttributes: {
      a: ['href'],
      img: ['src', 'alt', 'width', 'height'],
      math: ['display'],
      '*': ['class'],
    },
    // KaTeX renders each formula twice (MathML + styled HTML); without its
    // stylesheet only the MathML copy is readable.
    exclusiveFilter: (frame) => frame.attribs.class === 'katex-html',
    nonTextTags: ['style', 'script', 'textarea', 'option', 'noscript', 'annotation'],
    transformTags: { a: absolute('href'), img: absolute('src') },
  })
    // Classes were only kept for the filter above; spans are Shiki/KaTeX wrappers
    .replace(/ class="[^"]*"/g, '')
    .replace(/<\/?span>/g, '');
}

/** @param {import('astro').APIContext} context */
export async function GET(context) {
  const posts = await getPosts();

  return rss({
    title: 'Francesco Bozzo - Blog',
    description: 'Thoughts on software, math, and everything in between.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: `/blog/${post.id}/`,
      // `rendered` is set for .md posts; .mdx posts fall back to the description
      content: post.rendered && feedContent(post.rendered.html, context.site),
    })),
    customData: `<language>en-us</language>`,
  });
}
