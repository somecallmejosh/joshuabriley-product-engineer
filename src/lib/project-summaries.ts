/** The Berxi decision record, from Josh's own account of the migration. */
export const berxiSummary = {
  problem: `Changes to core features were difficult on Mendix, and pages were slow. The back button didn’t work, and customers couldn’t link directly to the page they needed.`,
  decision: `I built <strong class="text-ink font-semibold">working prototypes in Vue</strong> to show the business what would improve: simpler changes, faster pages, a better experience, and easier tracking of how people used the product. The prototypes convinced them to go ahead, and we migrated gradually.`,
  evidence: `Layout changes went from days or weeks to hours. Usage data helped us ask better questions and give clearer feedback. Quotes that needed an underwriter’s review arrived with useful data, which saved underwriters time.`,
};

/** The same decision record is shown in the case study and style guide. */
export const ivfcryoSummary = {
  problem: `Interviews with the owner, COO, and office manager showed that the hardest part was getting the patient, two clinics, a courier, and IVFCRYO confirmed and ready before a shipment could start.`,
  decision: `I chose <strong class="text-ink font-semibold">one shared record</strong> over two separate apps, so patients and staff always see the same status.`,
  evidence: `Support calls dropped 75% and shipping errors 55% once patients could see that both clinics had signed off.`,
};

/** The Logatot decision record, from notes/interview-notes/tldr.md. */
export const logatotSummary = {
  problem: `Three providers, interviewed separately, described the same problem. The job leaves no time for paperwork, so they filled it in from memory at night. Inspectors and auditors care most about those records.`,
  decision: `I chose <strong class="text-ink font-semibold">matching speech against a known list</strong>, with AI used only ahead of time, because compliance records can't contain guessed entries.`,
  evidence: `Attendance, meal, and safety records now come from entries logged during the day, so reviewing them takes minutes instead of an evening.`,
};

/** The Rudiment UI decision record, from DEPARTURES.md and CHANGELOG.md in the rudiment-ui repo and tasks/todo.md in the Vitrea repo. */
export const rudimentSummary = {
  problem: `Building 26 demo pages with Rudiment UI took about 476 inline styles. A working app then found keyboard, contrast, and narrow-screen bugs that had passed every unit, axe, and story test.`,
  decision: `I chose <strong class="text-ink font-semibold">to build behavior on React Aria and every visual value on design tokens</strong>, so a team gets accessible components and brings its own brand. To test that on a real screen, I built a demo app from library components only and fixed each gap in the library instead of in the app.`,
  evidence: `The library ships 741 unit tests with axe checks and eight themes that change only token values. The demo app, Vitrea, uses 905 library components and no inline styles. Building it added a data table, forms, date pickers, toasts, and app chrome to the library, and fixed about 30 bugs the tests had missed.`,
};
