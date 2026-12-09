/**
 * OG image manifest: one entry per page that gets its own Open Graph card.
 * Single source of truth for BOTH the runtime wiring (ogImageForPath, used by
 * BaseLayout) and the generator (scripts/generate-og.mjs). Plain ESM so the
 * headless node script and Astro can both import it.
 *
 * Fields:
 *   slug     - output file name → public/images/og/<slug>.png
 *   path     - the route this card belongs to (with trailing slash)
 *   eyebrow  - Geist Mono label above the headline
 *   headline - Hanken display line in one run (the card sets its end punctuation,
 *              or an appended period, in the accent)
 *   art      - optional visual for the right half of the card:
 *              'portrait' (Josh), 'blog' (a fan of post drawings), 'learn'
 *              (a fan of game and tool drawings) or 'work' (a fan of project close-ups). Project pages pick up their
 *              teaser close-up and posts their drawing automatically, so they
 *              need no `art`. No art at all → a text-only card.
 *   artFrom  - optional path whose teaser close-up this card borrows (a
 *              companion page such as a case study's deep dive).
 *
 * Adding a page: add an entry here, then `node scripts/generate-og.mjs`.
 * A route with no entry falls back to the site default (social/og-image-2026.png), so
 * there are never broken image links.
 */
export const OG_PAGES = [
  // Marketing / core
  { slug: 'home', path: '/', eyebrow: 'Joshua Briley', headline: 'Product design engineer', art: 'portrait' },
  { slug: 'about', path: '/about/', eyebrow: 'Product Design Engineer', headline: 'About Joshua Briley', art: 'portrait' },
  { slug: 'contact', path: '/contact/', eyebrow: 'Contact', headline: 'Contact Joshua Briley', art: 'portrait' },
  { slug: 'resume', path: '/resume/', eyebrow: 'Résumé', headline: 'Joshua Briley, Product Design Engineer', art: 'portrait' },
  { slug: 'projects', path: '/projects/', eyebrow: 'Selected Work', headline: 'Case studies', art: 'work' },
  { slug: 'testimonials', path: '/testimonials/', eyebrow: 'Testimonials', headline: 'Client & colleague recommendations', art: 'portrait' },
  { slug: 'blog', path: '/blog/', eyebrow: 'Writing', headline: 'Writing about interfaces', art: 'blog' },
  { slug: 'learn', path: '/learn/', eyebrow: 'Learn', headline: 'Games and tools for learning about interfaces', art: 'learn' },
  { slug: 'style-guide', path: '/style-guide/', eyebrow: 'Design System · Reference', headline: 'The Editorial-Technical system' },
  { slug: 'privacy', path: '/privacy/', eyebrow: 'Legal', headline: 'Privacy policy' },
  { slug: 'terms', path: '/terms/', eyebrow: 'Legal', headline: 'Terms of use' },

  // Case studies
  { slug: 'project-ivfcryo', path: '/projects/ivfcryo/', eyebrow: 'Case Study · Design & Front-End', headline: 'IVFCRYO' },
  { slug: 'project-ivfcryo-deep-dive', path: '/projects/ivfcryo/deep-dive/', eyebrow: 'Case Study · Deep dive', headline: 'IVFCRYO in detail', artFrom: '/projects/ivfcryo/' },
  { slug: 'project-logatot', path: '/projects/logatot/', eyebrow: 'Case Study · Design & Front-End', headline: 'Logatot' },
  { slug: 'project-logatot-deep-dive', path: '/projects/logatot/deep-dive/', eyebrow: 'Case Study · Deep dive', headline: 'Logatot in detail', artFrom: '/projects/logatot/' },
  { slug: 'project-rudiment-ui', path: '/projects/rudiment-ui/', eyebrow: 'Case Study · Design Systems', headline: 'Rudiment UI' },
  { slug: 'project-rudiment-ui-deep-dive', path: '/projects/rudiment-ui/deep-dive/', eyebrow: 'Case Study · Deep dive', headline: 'Rudiment UI in detail', artFrom: '/projects/rudiment-ui/' },
  { slug: 'project-vmspark', path: '/projects/vmspark/', eyebrow: 'Case Study · Design & Front-End', headline: 'VMSpark' },
  { slug: 'project-vmspark-deep-dive', path: '/projects/vmspark/deep-dive/', eyebrow: 'Case Study · Deep dive', headline: 'VMSpark in detail', artFrom: '/projects/vmspark/' },
  { slug: 'project-berxi', path: '/projects/berxi/', eyebrow: 'Case Study · Design & Front-End', headline: 'Berxi' },

  // Blog posts are NOT listed here. They are derived from the posts collection
  // via postToOgEntry() below, so a new post gets a card automatically (just
  // re-run `npm run og:generate`). The blog INDEX (/blog/) is a manifest entry.
];

/**
 * Derive an OG entry from a blog post's frontmatter. Shared by the render route
 * (fed from astro:content) and the generator (fed from parsed frontmatter), so
 * the "post → card" mapping lives in exactly one place.
 * @param {{ id: string, title: string, category?: string }} post
 */
export function postToOgEntry(post) {
  return {
    slug: `blog-${post.id}`,
    path: `/blog/${post.id}/`,
    eyebrow: post.category ?? 'Writing',
    headline: post.title,
  };
}

/** Normalize a pathname to a canonical "/foo/" form (leading + trailing slash). */
function normalizePath(pathname) {
  if (!pathname) return '/';
  let p = pathname.split('?')[0].split('#')[0];
  if (!p.startsWith('/')) p = '/' + p;
  if (p !== '/' && !p.endsWith('/')) p += '/';
  return p;
}

const BY_PATH = new Map(OG_PAGES.map((e) => [e.path, e]));

/**
 * Root-relative OG image path for a route, or null if the page has no dedicated
 * card (caller falls back to the site default). BaseLayout uses this.
 */
export function ogImageForPath(pathname) {
  const p = normalizePath(pathname);
  const entry = BY_PATH.get(p);
  if (entry) return `/images/og/${entry.slug}.png`;
  // Any single-segment blog post → its derived card (see postToOgEntry).
  const m = p.match(/^\/blog\/([^/]+)\/$/);
  if (m) return `/images/og/blog-${m[1]}.png`;
  return null;
}
