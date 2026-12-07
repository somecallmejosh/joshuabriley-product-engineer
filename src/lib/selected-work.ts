/** Case studies. This order is deliberate and used everywhere: IVFCRYO, Logatot, Rudiment UI, VMSpark. The home page features the first one. */
export const selectedWork = [
  {
    name: 'IVFCRYO', href: '/projects/ivfcryo/', kind: 'Client project · Fertility logistics',
    title: 'Getting five parties ready before a shipment moves.',
    summary: 'A shared workflow for patients and staff shipping fertility specimens between clinics. I owned design and front end. I partnered with engineers on the backend.',
    ownership: 'Product design and front end',
    illustration: 'ivfcryo' as const, caption: 'Probe readings on the tracking page', result: '75% fewer', resultNote: 'support calls over the 90 days after launch', action: 'Read the case study',
  },
  {
    name: 'Logatot', href: '/projects/logatot/', kind: 'Product work · Home child care',
    title: 'Cutting paperwork for home child care providers.',
    summary: 'A voice-controlled platform for recording meals, naps, and attendance during the day. I led front-end work on a three-developer team. My work ran from interaction design to reusable components.',
    ownership: 'Lead front end and interaction design',
    illustration: 'logatot' as const, caption: 'Logged by voice, hands free', result: '2+ hours', resultNote: 'a day that providers reported saving', action: 'Read the case study',
  },
  {
    name: 'Rudiment UI', href: '/projects/rudiment-ui/', kind: 'Open-source project · Design systems',
    title: 'An accessible component library that any team can brand.',
    summary: 'An accessible React component library built on React Aria and design tokens, with themes that change only token values. A coding agent builds Frontend Mentor challenges with it from its docs and the challenges’ Figma files.',
    ownership: 'Design and front-end engineering',
    illustration: 'rudiment-ui' as const, caption: 'A kanban board a coding agent built with Rudiment UI', result: '24', resultNote: 'kinds of Rudiment component in the agent-built kanban app', action: 'Read the case study',
  },
  {
    name: 'VMSpark', href: '/projects/vmspark/', kind: 'Client project · Healthcare staffing operations',
    title: 'A new interface for a reliable data pipeline.',
    summary: 'VMSpark’s pipeline was reliable, but the admin app around it looked unfinished and scored 3.5 out of 10 in a heuristic audit. I rebuilt its interface on a new design system. The interface supports light mode, dark mode, and phones. The pipeline itself did not change.',
    ownership: 'Product design and front-end engineering',
    illustration: 'vmspark' as const, caption: 'Rules reorder by drag or arrows', result: '3.5 → 7.5', resultNote: 'average heuristic score out of 10, before and after', action: 'Read the case study',
  },
];
