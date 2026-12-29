/**
 * Code for the Rudiment UI case study's Engineering section. Every snippet is
 * copied verbatim from the rudiment-ui repo (react/rudiment-ui), including the
 * "before" versions, which come from git history (commit noted per snippet).
 * `…` marks a trim; indentation is shifted left only.
 */
import type { Snippet } from '~/lib/case-code';

export type { Snippet };

/** Themes are token values: one property traced from the semantic tier (which names the
 * primitive, color.neutral.500) to the stylesheet, and what it replaced. */
export const themes = {
  before: [
    {
      file: 'src/components/Checkbox/checkbox.css (before, removed in 7882c9e)',
      lang: 'css',
      code: `[data-theme='teal'] .rudi-checkbox__input:focus-visible + .rudi-checkbox__control,
[data-theme='teal-dark'] .rudi-checkbox__input:focus-visible + .rudi-checkbox__control {
  outline: none;
}

[data-theme='teal'] .rudi-checkbox__input:focus-visible + .rudi-checkbox__control {
  box-shadow:
    0 0 0 2px var(--rudi-color-neutral-0),
    0 0 0 4px var(--rudi-color-border-focus),
    …;
}
…`,
    },
  ] satisfies Snippet[],
  after: [
    {
      file: 'tokens/semantic.json (semantic)',
      lang: 'json',
      code: `"border": {
  "default": { "$value": "{color.neutral.200}" },
  "control": { "$value": "{color.neutral.500}" },
  …`,
    },
    {
      file: 'tokens/components.json (component)',
      lang: 'json',
      code: `"checkbox": {
  "control-size": { "$value": "1rem" },
  "control-border": { "$value": "{color.border.control}" },
  …`,
    },
    {
      file: 'src/components/Checkbox/checkbox.css',
      lang: 'css',
      code: `width: var(--rudi-component-checkbox-control-size);
height: var(--rudi-component-checkbox-control-size);
border: 1px solid var(--rudi-component-checkbox-control-border);
border-radius: var(--rudi-component-checkbox-control-radius);
background-color: var(--rudi-component-checkbox-control-bg);`,
    },
  ] satisfies Snippet[],
};

/** React Aria supplies the behavior; Rudiment supplies the API and the look. */
export const behavior: Snippet[] = [
  {
    file: 'src/components/Checkbox/CheckboxGroup.tsx',
    lang: 'tsx',
    code: `import { useCheckboxGroup } from 'react-aria'
import { useCheckboxGroupState } from 'react-stately'
…
  /** Called with the full array of checked values (not an event) whenever one changes. */
  onChange?: (value: string[]) => void
…
export function RudiCheckboxGroup(props: RudiCheckboxGroupProps) {
  // isInvalid links the error message to the group and marks it invalid for assistive tech.
  const ariaProps = { ...props, isInvalid: !!props.errorMessage }
  const state = useCheckboxGroupState(ariaProps)
  const { groupProps, labelProps, descriptionProps, errorMessageProps } =
    useCheckboxGroup(ariaProps, state)
  …
    <CheckboxGroupContext.Provider value={state}>
    <div
      {...groupProps}
      className={cn('rudi-checkbox-group', props.className)}`,
  },
  {
    file: 'src/components/Checkbox/CheckboxGroup.test.tsx',
    lang: 'tsx',
    code: `render(<Tissues />)
expect(screen.getByRole('checkbox', { name: 'Embryos' })).toBeChecked()
expect(screen.getByRole('checkbox', { name: 'Eggs' })).not.toBeChecked()
await userEvent.click(screen.getByText('Eggs'))
expect(onChange).toHaveBeenLastCalledWith(['embryos', 'eggs'])
expect(screen.getByRole('checkbox', { name: 'Eggs' })).toBeChecked()`,
  },
];

/** The API reference agents read is generated from the TypeScript source. */
export const agentDocs: Snippet[] = [
  {
    file: 'scripts/component-docs.mjs',
    lang: 'js',
    code: `const api = buildManifest()
fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'components.json'), JSON.stringify(api, null, 2) + '\\n')
fs.writeFileSync(path.join(outDir, 'llms.txt'), renderMarkdown(api, { full: false }))
fs.writeFileSync(path.join(outDir, 'llms-full.txt'), renderMarkdown(api))`,
  },
  {
    file: 'dist/llms-full.txt (generated)',
    lang: 'md',
    code: `### RudiCheckboxGroup

A labelled set of \`RudiCheckbox\` options whose selection is a string array. \`label\` is required. Each child
checkbox must have a \`value\`.
…
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| \`label\` *(required)* | \`string\` |  | Group legend and accessible name. Required. |
| \`children\` *(required)* | \`React.ReactNode\` |  | The \`RudiCheckbox\` elements. Each needs a \`value\`. |
| \`description\` | \`string\` |  | Help text under the group. Hidden while \`errorMessage\` is shown. |
…`,
  },
];

/** A bug only a real screen found: text fields in table cells lost their arrow keys (commit 843ef85). */
export const tableCell: Snippet[] = [
  {
    file: 'src/components/Table/TableCell.tsx',
    lang: 'tsx',
    code: `// While a text field in this cell has focus, switch the grid into React Aria's
// edit mode (the one column resizing uses): arrow keys, Home/End and type-to-select
// stay with the field instead of moving focus between cells and rows. Tab still leaves.
const setEditing = (e: FocusEvent, editing: boolean) => {
  if (isTextEntry(e.target)) state?.setKeyboardNavigationDisabled(editing)
}
return (
  <div
    className="rudi-table__cell-content"
    data-align={resolved ?? 'start'}
    onFocus={(e) => setEditing(e, true)}
    onBlur={(e) => setEditing(e, false)}
  >`,
  },
];

/** How the agent team is instructed. Trimmed from the private rudiment-team repo. */
export const agentTeam: Snippet[] = [
  {
    file: 'team/PLAYBOOK.md',
    lang: 'md',
    code: `## Change: a fix or feature in the library

1. rudi-designer … Produces a spec.
2. rudi-developer. Produces the change with tests.
   Gate: type check and affected tests pass,
   with output pasted.
3. rudi-a11y and rudi-designer in parallel.
4. rudi-qa. Tests the built package as a consumer.
5. rudi-writer. Updates docs … and the changelog entry.
…
- A failed gate sends the work back one step
  with the failing report attached.
- Two failed attempts at the same gate stop the pipeline.`,
  },
  {
    file: 'agents/rudi-qa.md',
    lang: 'md',
    code: `---
name: rudi-qa
description: Quality assurance (QA) tester for Rudiment UI …
model: sonnet
effort: high
memory: user`,
  },
];
