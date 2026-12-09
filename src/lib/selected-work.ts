/** Case studies. This order is deliberate and used everywhere: VMSpark, Berxi, Rudiment UI, IVFCRYO, Logatot. The home page features the first one. */
export const selectedWork = [
  {
    name: 'VMSpark', href: '/projects/vmspark/', kind: 'Client project · Healthcare staffing operations',
    title: 'A new interface for a reliable data pipeline.',
    summary: 'VMSpark’s pipeline was reliable, but the admin app around it looked unfinished. VMSpark hired me to audit it, and I scored it 3.5 out of 10 against Nielsen’s heuristics. I then rebuilt its interface on a new design system. The interface supports light mode, dark mode, and phones. The pipeline itself did not change.',
    bestFor: 'A design system built from scratch for an enterprise admin app',
    ownership: 'Product design and front-end engineering',
    illustration: 'vmspark' as const, caption: 'Rules reorder by drag or arrows', result: '3.5 → 7.5', resultNote: 'average heuristic score out of 10, before and after', action: 'Read the case study',
  },
  {
    name: 'Berxi', href: '/projects/berxi/', kind: 'Company work · Business insurance',
    title: 'Moving online insurance quotes off a no-code platform.',
    summary: 'Berxi’s product ran on a no-code platform that was slow to change and slow to use. I won approval to replace it by prototyping the alternative in Vue. I then led the new front end for four lines of insurance, starting with quotes.',
    bestFor: 'Leading a platform migration at a large insurer',
    ownership: 'Front-end architecture, user flows, and design system',
    illustration: 'berxi' as const, caption: 'Quotes for four kinds of insurance', result: 'Days → hours', resultNote: 'to change a layout', action: 'Read the case study',
  },
  {
    name: 'Rudiment UI', href: '/projects/rudiment-ui/', kind: 'Open-source project · Design systems',
    title: 'Accessible components any team can brand.',
    summary: 'An accessible React component library built on React Aria and design tokens, with themes that change only token values. A coding agent builds Frontend Mentor challenges with it from its docs and the challenges’ Figma files.',
    bestFor: 'Component engineering',
    ownership: 'Design and front-end engineering',
    illustration: 'rudiment-ui' as const, caption: 'One set of components, eight themes', result: '741', resultNote: 'automatic checks on every change, including accessibility', action: 'Read the case study',
  },
  {
    name: 'IVFCRYO', href: '/projects/ivfcryo/', kind: 'Client project · Fertility logistics',
    title: 'Getting five parties ready before a shipment moves.',
    summary: 'A shared workflow for patients and staff shipping fertility specimens between clinics. I owned design and front end. I partnered with engineers on the backend.',
    bestFor: 'Research and workflow design',
    ownership: 'Product design and front end',
    illustration: 'ivfcryo' as const, caption: 'Probe readings on the tracking page', result: '75% fewer', resultNote: 'support calls over the 90 days after launch', action: 'Read the case study',
  },
  {
    name: 'Logatot', href: '/projects/logatot/', kind: 'Product work · Home child care',
    title: 'Cutting paperwork for home child care providers.',
    summary: 'A voice-controlled platform for recording meals, naps, and attendance during the day. I led front-end work on a three-developer team. My work ran from interaction design to reusable components.',
    bestFor: 'Interaction design and front-end leadership',
    ownership: 'Lead front end and interaction design',
    illustration: 'logatot' as const, caption: 'Logged by voice, hands free', result: '2+ hours', resultNote: 'a day that providers reported saving', action: 'Read the case study',
  },
];
