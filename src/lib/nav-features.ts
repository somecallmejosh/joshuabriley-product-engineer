import { getCollection } from 'astro:content';
import { writingTopics } from './writing-topics';
import type { HeaderLink } from './nav';

/**
 * The footer index links to blog topic sections, but the blog index leads with
 * the latest post and only renders a topic section when older posts fill it.
 * This filter keeps links to sections that exist.
 */
export async function getLiveLinkFilter() {
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
  const filledCategories = new Set(posts.slice(1).map((post) => post.data.category));
  const topicHrefs = new Set(writingTopics.map((topic) => `/blog/#${topic.id}`));
  const liveTopicHrefs = new Set(writingTopics.filter((topic) => filledCategories.has(topic.category)).map((topic) => `/blog/#${topic.id}`));
  return (href: string) => !topicHrefs.has(href) || liveTopicHrefs.has(href);
}

/** Whether `href` is the current page or a parent section of it. */
export function currentMatcher(pathname: string) {
  const current = pathname.replace(/\/$/, '') || '/';
  return (href: string) => {
    const path = href.replace(/\/$/, '') || '/';
    return current === path || (path !== '/' && current.startsWith(`${path}/`));
  };
}

/**
 * aria-current for a header section link: "page" on the section's own page,
 * "true" anywhere else inside it (a case study, the résumé, a post).
 */
export function sectionCurrent(pathname: string, section: Pick<HeaderLink, 'href' | 'match'>) {
  const isCurrent = currentMatcher(pathname);
  if ((pathname.replace(/\/$/, '') || '/') === section.href.replace(/\/$/, '')) return 'page';
  return section.match.some(isCurrent) ? 'true' : undefined;
}
