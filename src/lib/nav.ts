import { selectedWork } from './selected-work'
import { writingTopics } from './writing-topics'

/** Site-wide navigation structure. Single source of truth for header + footer. */

export interface NavLink {
  href: string
  label: string
}

export interface NavIndexLink extends NavLink {
  description: string
}

export interface NavSection extends NavLink {
  id: string
  /** Path prefixes that make this section current. */
  match: string[]
  /** The footer index: the section's pages, each with a one-line description. */
  links: NavIndexLink[]
  /** Linked after the section's links in the footer when it isn't one of them. */
  overview?: NavLink
}

/** Header links (followed by the contact link) and footer index groups, in order. */
export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'work',
    label: 'Work',
    href: '/projects/',
    match: ['/projects/'],
    links: selectedWork
      .filter((work) => work.href.startsWith('/projects/'))
      .map((work) => ({ href: work.href, label: work.name, description: work.title })),
    overview: { href: '/projects/', label: 'All case studies' },
  },
  {
    id: 'about',
    label: 'About',
    href: '/about/',
    match: ['/about/', '/resume/', '/testimonials/'],
    links: [
      { href: '/about/', label: 'Biography', description: '20+ years framing, designing, and building products.' },
      { href: '/resume/', label: 'Résumé', description: 'Roles, skills, and a PDF to download.' },
      { href: '/testimonials/', label: 'Testimonials', description: 'Recommendations from clients and colleagues.' },
    ],
  },
  {
    id: 'writing',
    label: 'Writing',
    href: '/blog/',
    match: ['/blog/'],
    links: writingTopics.map((topic) => ({ href: `/blog/#${topic.id}`, label: topic.category, description: topic.description })),
    overview: { href: '/blog/', label: 'All writing' },
  },
]
