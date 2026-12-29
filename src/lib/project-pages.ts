import type { ImageMetadata } from 'astro';
import type { IllustratedProject } from '~/lib/project-illustrations';

export interface ProjectPage {
  name: string;
  kind: string;
  /** Shown in the browser frames' address field: the product's real domain, or its name if it's no longer live. */
  address: string;
  /** ProjectIllustration drawing shown in the page hero and the work lists. */
  illustration: IllustratedProject;
  /** A real image to show in the hero instead of the drawing. */
  heroImage?: { src: ImageMetadata; alt: string };
  headline: string;
  emphasis: string;
  intro: string;
  facts: { label: string; value: string }[];
  figures: { value: string; label: string; note?: string }[];
  actions?: { href: string; label: string }[];
  next: { name: string; href: string; description: string };
}

export const projectPages = {
  vmspark: {
    illustration: 'vmspark',
    address: 'VMSpark', // The admin app is behind a login, so no domain.
    name: 'VMSpark', kind: 'Client project, healthcare staffing operations',
    headline: 'A new interface for', emphasis: 'a reliable data pipeline.',
    intro: 'VMSpark moves hospital job feeds into staffing agencies’ applicant tracking systems. The pipeline was reliable, but the admin app looked unfinished just as the company began showing it to investors. I audited it, then rebuilt its interface on a design system made for the people who use it all day.',
    facts: [
      { label: 'My role', value: 'Product design and front-end engineering' },
      { label: 'Owned', value: 'Usability audit, navigation, design system, style guide, every view' },
      { label: 'Built with', value: 'Rails 7, Stimulus, HTMX, plain CSS on three-tier tokens, PostgreSQL' },
    ],
    figures: [
      { value: '3.5 → 7.5', label: 'heuristic score, same rubric, re-scored from the code' },
      { value: '178', label: 'color pairings passing WCAG AA, light and dark' },
    ],
    next: { name: 'IVFCRYO', href: '/projects/ivfcryo/', description: 'A shared workflow for patients and staff shipping fertility specimens between clinics.' },
  },
  ivfcryo: {
    illustration: 'ivfcryo',
    address: 'ivfcryo.com',
    name: 'IVFCRYO', kind: 'Client project, fertility logistics',
    headline: 'Five parties working from', emphasis: 'one shipment record.',
    intro: 'Shipping fertility specimens means coordinating a patient, two clinics, a courier, and IVFCRYO. I designed and built the shared interface where everyone confirms readiness before a shipment moves, along with its public site.',
    facts: [
      { label: 'My role', value: 'Product design and front end' },
      { label: 'Owned', value: 'Research, workflows, components' },
      { label: 'Partnered on', value: 'Rails backend and tracking' },
      { label: 'Team', value: 'Three developers' },
    ],
    figures: [
      { value: '75%', label: 'fewer support calls' },
      { value: '55%', label: 'fewer shipping errors' },
    ],
    next: { name: 'Berxi', href: '/projects/berxi/', description: 'Moving an online insurance product off a no-code platform, starting with quotes.' },
  },
  logatot: { // Next links follow the portfolio order and loop: IVFCRYO, Berxi, Rudiment UI, Logatot, VMSpark.
    illustration: 'logatot',
    address: 'Logatot', // The company closed, so no domain.
    name: 'Logatot', kind: 'Product work, home child care',
    headline: 'Helping child care providers', emphasis: 'log their day by voice.',
    intro: 'Providers can record meals, naps, and attendance while caring for children. I led front-end work on a three-developer team, covering voice interaction, error recovery, and shared components in a paid product.',
    facts: [
      { label: 'My role', value: 'Lead front end and interaction design' },
      { label: 'Owned', value: 'Provider research, voice interaction, repair flows, shared components' },
      { label: 'Team', value: 'Three developers' },
      { label: 'Built with', value: 'Rails, ViewComponents, Alpine' },
    ],
    figures: [
      { value: '2+ hrs', label: 'saved on daily data entry', note: 'Reported by providers' },
      { value: '21', label: 'reusable ViewComponents', note: 'Across nine namespaces' },
    ],
    next: { name: 'VMSpark', href: '/projects/vmspark/', description: 'An admin app rebuilt on a design system for the people who use it all day.' },
  },
  'rudiment-ui': {
    illustration: 'rudiment-ui',
    address: 'rudimentui.com',
    name: 'Rudiment UI', kind: 'Open-source project, design systems',
    headline: 'Accessible components', emphasis: 'any team can brand.',
    intro: 'Rudiment UI is an accessible React component library built on React Aria and design tokens. I designed its components, tokens, and brand in a Figma library that mirrors the code, and wrote its docs and tests. To test it on designs I didn’t make, I have a coding agent build Frontend Mentor challenges with it, working from the library’s docs and each challenge’s Figma file. The agent notes every place a build has to work around the library. A team of 13 AI agents also helps me build and check the library, and I approve what ships.',
    facts: [
      { label: 'My role', value: 'Design and front-end engineering' },
      { label: 'Owned', value: 'Component APIs, tokens and themes, brand, docs, tests, the demo apps' },
      { label: 'Team', value: 'Solo project, with 13 AI agents' },
      { label: 'Built with', value: 'React 19, TypeScript, React Aria, Style Dictionary, Storybook, Vitest' },
    ],
    figures: [
      { value: '24', label: 'kinds of Rudiment component in the kanban app', note: 'Built by a coding agent from the docs' },
      { value: '3,629', label: 'automated tests, including axe accessibility checks', note: 'Across 222 test files' },
    ],
    actions: [
      { href: 'https://rudimentui.com/', label: 'Read the docs' },
      { href: 'https://storybook.rudimentui.com/', label: 'Explore Storybook' },
      { href: 'https://github.com/Rudiment-UI/rudiment-ui-components', label: 'View on GitHub' },
    ],
    next: { name: 'Logatot', href: '/projects/logatot/', description: 'Voice input, repair flows, and reusable UI for home child care.' },
  },
  berxi: {
    illustration: 'berxi',
    address: 'quote.berxi.com',
    name: 'Berxi', kind: 'Company work, business insurance',
    headline: 'Moving online insurance quotes', emphasis: 'off a no-code platform.',
    intro: 'Berxi is Berkshire Hathaway Specialty Insurance’s direct-to-consumer brand for professionals and small businesses. Its product ran on Mendix, a no-code platform chosen before there was a development team. I prototyped the alternative, then led the front end that replaced it, starting with the questionnaire and quoting engine.',
    facts: [
      { label: 'My role', value: 'Principal Design Engineer' },
      { label: 'Owned', value: 'Front-end architecture, user flows, design system' },
      { label: 'Partnered with', value: 'Product, design, marketing, and legal' },
      { label: 'Built with', value: 'Vue, Nuxt, TypeScript, Tailwind CSS' },
    ],
    figures: [
      { value: '4', label: 'insurance lines on one front end' },
      { value: 'Days → hours', label: 'to change a layout', note: 'Days or weeks on the old platform' },
    ],
    next: { name: 'Rudiment UI', href: '/projects/rudiment-ui/', description: 'A React component library, tested by building a working app with it.' },
  },
} satisfies Record<string, ProjectPage>;
export type ProjectKey = keyof typeof projectPages;
