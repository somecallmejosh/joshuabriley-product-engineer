import type { HeroBand } from './hero-bands';

interface WritingTopic {
  id: string;
  category: string;
  band: HeroBand;
  title: string;
  emphasis: string;
  description: string;
}

/**
 * Writing topics. The blog index renders one section per topic (anchored by
 * `id`) from each post's frontmatter `category`; the footer's Writing index
 * links to the same anchors. `band` is the category's colour, on its posts and
 * wherever the index shows them; no two share one, and blush is the index's own.
 */
export const writingTopics: WritingTopic[] = [
  { id: 'design-systems', category: 'Design Systems', band: 'denim', title: 'Design', emphasis: 'systems', description: 'Architecture, adoption, and the effort behind a dependable component system.' },
  { id: 'ai-and-engineering', category: 'AI & Engineering', band: 'aqua', title: 'AI &', emphasis: 'engineering', description: 'Posts about AI coding agents and how they change engineering work.' },
  { id: 'ui-engineering', category: 'UI Engineering', band: 'butter', title: 'UI', emphasis: 'engineering', description: 'Interface craft beyond the component library, and the skills behind it.' },
  { id: 'ui-court', category: 'UI Court', band: 'lavender', title: 'UI', emphasis: 'Court', description: 'Bad interface patterns stand trial. Each case has witnesses, cross-examination, and a verdict.' },
  { id: 'fictional-ux-engineers', category: 'Fictional UX Engineers', band: 'apricot', title: 'Fictional UX', emphasis: 'Engineers', description: 'Famous characters imagined as members of a product team. Each profile covers what their habits teach about interface work.' },
  { id: 'wild-interfaces', category: 'Wild Interfaces', band: 'sage', title: 'Wild', emphasis: 'Interfaces', description: 'Interface patterns described in the style of a nature documentary.' },
];

/** The colour for a post's category. Unlisted categories use the index's blush. */
export const bandForCategory = (category: string): HeroBand =>
  writingTopics.find((topic) => topic.category === category)?.band ?? 'blush';
