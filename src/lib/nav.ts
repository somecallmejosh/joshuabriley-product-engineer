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
  /** The footer index: the section's pages, each with a one-line description. */
  links: NavIndexLink[]
  /** Linked after the section's links in the footer when it isn't one of them. */
  overview?: NavLink
}

export interface HeaderLink extends NavLink {
  /** Path prefixes that make this link current. */
  match: string[]
}

/** Header links, in order, followed by the contact link. Writing lives in the footer only. */
export const HEADER_LINKS: HeaderLink[] = [
  { label: 'Case studies', href: '/projects/', match: ['/projects/'] },
  { label: 'About', href: '/about/', match: ['/about/', '/testimonials/'] },
  { label: 'Résumé', href: '/resume/', match: ['/resume/'] },
]

/** Sections outside the header. The mobile menu lists them under the header links. */
export const SECONDARY_LINKS: HeaderLink[] = [
  { label: 'Testimonials', href: '/testimonials/', match: ['/testimonials/'] },
  { label: 'Writing', href: '/blog/', match: ['/blog/'] },
  { label: 'Games and tools', href: '/learn/', match: ['/learn/', '/play/', '/tools/'] },
]

/** Footer index groups, in order. */
export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'work',
    label: 'Case studies',
    href: '/projects/',
    links: selectedWork
      .filter((work) => work.href.startsWith('/projects/'))
      .map((work) => ({ href: work.href, label: work.name, description: work.title })),
    overview: { href: '/projects/', label: 'All case studies' },
  },
  {
    id: 'profile',
    label: 'Profile',
    href: '/about/',
    links: [
      { href: '/about/', label: 'About', description: '20+ years framing, designing, and building products.' },
      { href: '/resume/', label: 'Résumé', description: 'Roles, skills, and a PDF to download.' },
      { href: '/testimonials/', label: 'Testimonials', description: 'Recommendations from clients and colleagues.' },
    ],
  },
  {
    id: 'writing',
    label: 'Writing',
    href: '/blog/',
    links: writingTopics.map((topic) => ({ href: `/blog/#${topic.id}`, label: topic.category, description: topic.description })),
    overview: { href: '/blog/', label: 'All writing' },
  },
  {
    id: 'learn',
    label: 'Learn',
    href: '/learn/',
    links: [
      { href: '/learn/#games', label: 'Games', description: 'Short games about accessibility, front-end code, and design systems.' },
      { href: '/learn/#tools', label: 'Tools', description: 'Free tools for planning design system work.' },
    ],
  },
]
