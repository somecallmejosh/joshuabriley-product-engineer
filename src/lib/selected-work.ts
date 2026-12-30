/** Case studies. This order is deliberate and used everywhere: IVFCRYO, Berxi, Rudiment UI, Logatot, VMSpark. The home page features IVFCRYO (picked by name in src/pages/index.astro). */
export const selectedWork = [
  {
    name: 'IVFCRYO', href: '/projects/ivfcryo/', kind: 'Client project, fertility logistics',
    title: 'Getting five parties ready before a shipment moves.',
    summary: 'Before a fertility specimen can ship, a patient, two clinics, a courier, and IVFCRYO all have to be ready. I designed and built the front end for one shared shipment record, so patients and staff always see the same status. I partnered with engineers on the backend.',
    bestFor: 'Research and workflow design',
    ownership: 'Product design and front end',
    illustration: 'ivfcryo' as const, caption: 'Probe readings on the tracking page', result: '75% fewer', resultNote: 'support calls over the 90 days after launch', action: 'Read the case study',
  },
  {
    name: 'Berxi', href: '/projects/berxi/', kind: 'Company work, business insurance',
    title: 'Moving online insurance quotes off a no-code platform.',
    summary: 'Berxi sold insurance online through a no-code platform that was slow to change and slow to use. I built Vue prototypes that convinced the business to replace it, then led the new front end for four lines of insurance. Quotes that need an underwriter’s review now arrive with useful data, which saves underwriters time.',
    bestFor: 'Leading a platform migration at a large insurer',
    ownership: 'Front-end architecture, user flows, and design system',
    illustration: 'berxi' as const, caption: 'Quotes for four kinds of insurance', result: 'Hours', resultNote: 'to change a layout, down from days or weeks', action: 'Read the case study',
  },
  {
    name: 'Rudiment UI', href: '/projects/rudiment-ui/', kind: 'Open-source project, design systems',
    title: 'Accessible components any team can brand.',
    summary: 'Accessible React components that a team can restyle to its own brand without rewriting them. To test the library on real screens, I built a demo app using only its components. That turned up about 30 bugs the tests had missed, and I fixed each one in the library so every team using it gets the fix.',
    bestFor: 'Component engineering',
    ownership: 'Design and front-end engineering',
    illustration: 'rudiment-ui' as const, caption: 'One set of components, eight themes', result: '3,629', resultNote: 'automated tests, including accessibility checks', action: 'Read the case study',
  },
  {
    name: 'Logatot', href: '/projects/logatot/', kind: 'Product work, home child care',
    title: 'Cutting paperwork for home child care providers.',
    summary: 'Home child care providers were filling in required paperwork from memory at night. I led front-end work on a three-developer team for a product that let them log meals, naps, and attendance by voice during the day.',
    bestFor: 'Interaction design and front-end leadership',
    ownership: 'Lead front end and interaction design',
    illustration: 'logatot' as const, caption: 'Logged by voice, hands free', result: '2+ hours', resultNote: 'a day that providers reported saving', action: 'Read the case study',
  },
  {
    name: 'VMSpark', href: '/projects/vmspark/', kind: 'Client project, healthcare staffing operations',
    title: 'A new interface for a reliable data pipeline.',
    summary: 'Staffing operators spend their day in VMSpark fixing hospital job feeds that won’t import. I audited the admin app, then rebuilt its interface on a new design system. Problems are now explained in words, every delete asks for confirmation, and unmatched values wait in one inbox.',
    bestFor: 'A design system built from scratch for an enterprise admin app',
    ownership: 'Product design and front-end engineering',
    illustration: 'vmspark' as const, caption: 'Rules reorder by drag or arrows', result: '1 list', resultNote: 'shows every stuck job, biggest backlog first, instead of 14 separate pages', action: 'Read the case study',
  },
];
