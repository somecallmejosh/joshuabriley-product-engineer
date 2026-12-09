export const CONTACT = {
  name: 'Joshua K. Briley',
  title: 'Product Design Engineer',
  location: 'Barkhamsted, CT',
  phone: '860.232.8250',
  email: 'josh@thebrileys.com',
  site: 'joshuabriley.com',
  linkedin: 'linkedin.com/in/joshuabriley',
  github: 'github.com/somecallmejosh',
}

/** Kept deliberately short. The bullets carry the proof; this just places me. */
export const SUMMARY =
  'Product design engineer with 20+ years of designing and building accessible production interfaces with product, design, and engineering teams. Works across design systems, reusable components, Web Components, and interaction design, in Vue, Stencil, React, TypeScript, HTML, and CSS, and in server-rendered Rails apps with htmx. Currently builds and maintains Stencil components for a design system used by about 3,500 designers and engineers.'

/** Short version of SUMMARY for the /resume/ hero. The PDF keeps the full one. */
export const HERO_INTRO =
  '20+ years of designing and building accessible interfaces with product, design, and engineering teams. Currently building components for a design system used by about 3,500 designers and engineers.'

/**
 * `role` describes the work. Where an employer's HR title differs, `officialRole`
 * carries it verbatim so background checks still match; both résumé views print it.
 */
export const EXPERIENCE = [
  {
    period: '2025 - Present',
    company: 'Travelers',
    role: 'UX Engineer, Design System',
    officialRole: 'Software Engineer II',
    bullets: [
      'Build and maintain accessible Stencil Web Components for a design system used by about 3,500 designers and engineers, published with semantic versioning for HTML and CSS, React, and native Web Components.',
      'Document component APIs, accessibility expectations, and cross-framework usage, so consuming teams ship correct patterns without asking.',
      'Cut more than 10 hours of setup per component story by automating Storybook story generation, returning that time to feature work.',
      'Automate Figma Code Connect mapping, so designers and engineers no longer translate the same components by hand.',
    ],
  },
  {
    period: '2010 - 2025',
    company: 'Independent',
    role: 'Product Designer & Front-End Developer',
    bullets: [
      "Rebuilt the front end of VMSpark's Rails admin app on a design system made for its operators, after VMSpark hired me to audit it and I scored it 3.5 out of 10 against Nielsen's heuristics. The production release re-scored 7.5 on the same rubric, and every delete now asks for confirmation.",
      "Moved VMSpark's widgets into thirteen native custom elements that Rails renders and HTMX can swap, so every screen gets the same keyboard, focus, and screen reader behavior without per-view wiring.",
      "Gave five parties one shipment record at IVFCRYO after interviews showed the hard part was getting everyone ready before a shipment could start, cutting support calls 75% and shipping errors 55%.",
      "Built IVFCRYO's interface in Rails with HTML, Tailwind CSS, JavaScript, and shared view partials and helpers tested in RSpec, working with the back-end team that owned the shipment-tracking integration.",
    ],
  },
  {
    period: '2023 - 2024',
    company: 'Logatot, Inc.',
    role: 'Senior UX Designer & Developer',
    bullets: [
      'Built the provider and family interfaces in Ruby on Rails with ViewComponent, htmx, and Alpine.js, working with the back-end developers.',
      'Moved documentation from evening paperwork to hands-free voice capture after interviews showed providers were filling in records from memory at night. Providers reported saving more than two hours a day.',
      'Designed and built a review step for uncertain voice entries: speech is matched against a known list of children, and anything that does not match waits for the provider to correct it, so compliance records never contain guesses.',
      'Turned compliance into a by-product of daily work: attendance records, signed releases, CACFP claims, and drill logs all generate from events providers log during the day.',
      'Shipped to market as a paid product in English and Spanish, sold direct and through child care associations.',
    ],
  },
  {
    period: '2022 - 2023',
    company: "America's Test Kitchen",
    role: 'Senior UX Engineer',
    officialRole: 'Senior Software Engineer (UI)',
    bullets: [
      'Moved consumer-facing experiences off a legacy Rails platform onto one documented React and Next.js component library that serves multiple editorial brands without separate implementations.',
      'Kept behavior in components and brand differences in tokens, so every brand gets the same keyboard and focus handling.',
      "Settled design questions with Optimizely A/B tests and the site's analytics stack.",
      'Protected performance, accessibility, and security by weighing every third-party script against what it cost the page.',
      "Returned to formalize the company's first accessibility team and mission, closing the gap to WCAG 2.2 on every platform.",
    ],
  },
  {
    period: '2018 - 2022',
    company: 'Berkshire Hathaway Specialty Insurance',
    role: 'Principal Design Engineer',
    bullets: [
      "Won approval to move Berxi, the company's direct-to-consumer insurance platform, off the Mendix no-code platform by prototyping the alternative in Vue, then started with the quoting engine, the part most useful to customers.",
      'Led the Vue and Nuxt build for four lines of business, owning front-end architecture, user flows, and the design system.',
      'Gave Berxi a design system with two-tier tokens, so marketing could launch landing pages without waiting on engineering.',
      'Used Segment and Heap data to focus the roadmap on the screens underwriters used most, improve quote questions, and send underwriters data with referred quotes, which saved them time.',
      'Made underwriting, administration, and customer service work usable at scale with data-heavy tables, forms, and dashboards.',
      'Gave internal and customer portals one documented, WCAG AA Vue component library, used by 14 developers.',
    ],
  },
  {
    period: '2016 - 2018',
    company: "America's Test Kitchen",
    role: 'Lead UX/UI Developer',
    officialRole: 'Lead UI Developer',
    bullets: [
      'Sped up development while improving consistency, accessibility, SEO, and performance across digital properties with a scalable UI utility system.',
      "Raised the team's baseline by training engineers on accessible markup, performance, and durable UI practices.",
      "Earned the Breaking Bread Award for strengthening the brand's digital engagement.",
    ],
  },
]

/**
 * `group` and `items` print on the PDF; `title`, `description`, and the optional
 * work link appear only on /resume/.
 */
export const SKILLS = [
  {
    group: 'Front end',
    title: 'Front-end engineering',
    description: 'Markup, styling, and the component frameworks I have shipped production interfaces in.',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'Vue',
      'Nuxt',
      'Stencil Web Components',
      'React',
      'Next.js',
      'Storybook',
      'Sass',
      'Tailwind',
      'htmx',
      'Alpine.js',
      'Hotwire',
      'Stimulus',
      'Astro',
    ],
  },
  {
    group: 'Design systems & accessibility',
    title: 'Design systems & accessibility',
    description: 'Shared components with documented APIs, design tokens, and the keyboard, focus, and screen reader behavior each component needs.',
    href: '/projects/rudiment-ui/',
    link: 'Rudiment UI component library',
    items: [
      'Component libraries',
      'Component APIs',
      'Design tokens',
      'Figma Code Connect',
      'WCAG 2.1 / 2.2',
      'Semantic HTML',
      'ARIA',
      'Keyboard and focus management',
    ],
  },
  {
    group: 'Product design',
    title: 'Product design',
    description: 'Research, workflow framing, interaction states, and prototypes, worked out with product, design, and engineering.',
    href: '/projects/ivfcryo/',
    link: 'IVFCRYO case study',
    items: [
      'User interviews',
      'Workflow design',
      'Interaction design',
      'Prototyping',
      'Heuristic evaluation',
      'Journey mapping',
      'Responsive design',
      'Figma',
    ],
  },
  {
    group: 'Testing & quality',
    title: 'Testing & quality',
    description: 'Component, end-to-end, accessibility, and performance tests that catch problems before release.',
    items: ['Playwright', 'Jest', 'Vitest', 'Cypress', 'RSpec', 'Lighthouse', 'Core Web Vitals', 'Git', 'CI workflows'],
  },
  {
    group: 'Application development',
    title: 'Application development',
    description: 'Rails views, ViewComponents, and deploys that support the interfaces I build and the prototypes I test.',
    items: ['Ruby on Rails', 'ViewComponent', 'Node scripts', 'Heroku', 'Netlify'],
  },
  {
    group: 'Analytics & experimentation',
    title: 'Analytics & experimentation',
    description: 'Analytics and A/B tests to find friction and check whether a change to an interface helped.',
    items: ['Optimizely', 'Segment', 'Heap', 'Google Analytics', 'Hotjar'],
  },
]

export const EDUCATION = [
  {
    title: 'Bachelor of Science',
    major: 'Biology',
    minor: 'Chemistry',
    org: 'Troy University',
    note: 'Majored in biology with a minor in chemistry. Research-based projects built my analytical and technical-writing habits.',
  },
]

export const CONTINUING_ED = [
  {
    title: 'UX Designer + AI Career Program Certificate',
    org: 'Interaction Design Foundation (IxDF)',
    href: 'https://ixdf.org/members/joshua-briley/certificate/career-program/cpc-170863-2026-4312',
    note: 'Completed IxDF’s multi-course career program in user research, interaction design, and product design, including how to design products that use AI.',
    // The PDF lists earned certificates on their own Certifications line.
    certificate: true,
  },
  {
    title: 'Product Designer + AI Career Program Certificate',
    org: 'Interaction Design Foundation (IxDF)',
    href: 'https://ixdf.org/members/joshua-briley/certificate/career-program/cpc-170863-2026-3875',
    note: 'Completed IxDF’s multi-course career program for product designers, including how to design products that use AI.',
    certificate: true,
  },
  {
    title: 'Web Accessibility',
    org: 'Deque University',
    href: 'https://dequeuniversity.com/',
    note: 'Courses on building accessible websites and apps, covering WCAG, ARIA, and testing with screen readers and other assistive technology.',
  },
]

export const CERT_FOCUS = 'IAAP CPACC and WAS accessibility exams'

export const UPDATED = 'December 2026'
