/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      // Corner scale: site.css --radius-*. `rounded-full` is the pill.
      borderRadius: {
        sm: 'var(--radius-sm)',
        DEFAULT: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      fontFamily: {
        // One grotesk does display/heading/body/logo; one mono does the rest.
        // Legacy token names are kept and pointed at the new families so every
        // page that still references font-display/-heading/-body reflows cleanly.
        sans: ['var(--font-hanken)', 'system-ui', 'sans-serif'],
        // Display serif — the character face. Applied deliberately (Heading
        // primitive's display/h1/h2 variants + oversized numerals), never as a
        // blanket override, so small functional text keeps the legible grotesk.
        serif: ['var(--font-fraunces)', 'Georgia', 'Times New Roman', 'serif'],
        display: ['var(--font-hanken)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-hanken)', 'system-ui', 'sans-serif'],
        body: ['var(--font-hanken)', 'system-ui', 'sans-serif'],
        // Signature script — reserved for the Logo wordmark. Applying it
        // anywhere else is a bug: it has one weight, no mono/tabular figures,
        // and is unreadable below ~20px.
        script: ['var(--font-script)', 'Snell Roundhand', 'cursive'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Core neutrals resolve through site.css custom properties so they follow
        // the theme (dark values live under :root[data-theme='dark']).
        // color-mix keeps opacity modifiers (text-paper/80) working.
        // ── New "Editorial Technical" system ──────────────────────────────
        paper: 'color-mix(in srgb, var(--paper) calc(<alpha-value> * 100%), transparent)', // page background — soft white
        raised: 'color-mix(in srgb, var(--raised) calc(<alpha-value> * 100%), transparent)', // cards / raised surfaces (near-white, lifts off paper)
        'surface-warm': 'var(--surface-warm)', // warm tint for small inline callouts only (e.g. blog author card), not section washes
        ink: {
          DEFAULT: 'color-mix(in srgb, var(--ink) calc(<alpha-value> * 100%), transparent)', // primary text + dark surfaces (deep blue)
          soft: '#2A3448',
          muted: 'color-mix(in srgb, var(--ink-muted) calc(<alpha-value> * 100%), transparent)', // secondary text (~6:1 on paper — AA with margin)
          faint: 'color-mix(in srgb, var(--ink-faint) calc(<alpha-value> * 100%), transparent)', // metadata / disabled
        },
        line: {
          DEFAULT: 'color-mix(in srgb, var(--line) calc(<alpha-value> * 100%), transparent)', // hairline rules / borders
          strong: 'color-mix(in srgb, var(--line-strong) calc(<alpha-value> * 100%), transparent)',
        },
        accent: {
          // Channel-based so the accent can FOLLOW the surface: deep denim navy
          // on light paper (AA 6.7:1), a brightened sky-denim on dark ink (AA
          // 5.9:1). --accent-rgb is overridden per-surface in site.css;
          // <alpha-value> keeps `accent/NN` working.
          DEFAULT: 'rgb(var(--accent-rgb) / <alpha-value>)',
          ink: '#234A70', // pressed / darker (light-surface press state)
        },

        // ── Legacy tokens remapped to monochrome ──────────────────────────
        // Kept so un-migrated pages render in-system until each is hand-finished.
        // `cream` is the live page-background class (BaseLayout html/body), so it
        // tracks `paper`. The near-black + muted text aliases are cooled to match
        // the new cool-slate ink so body copy doesn't stay warm on a cool page.
        cream: '#ffffff', // = paper (page background)
        coral: 'rgb(var(--accent-rgb) / <alpha-value>)', // legacy alias → follows surface like accent
        sunset: '#8A4B2E', // decorative gradient stop (blog cards, testimonial slabs)
        plum: '#1C2536',
        navy: '#1C2536',
        charcoal: '#1C2536',
        sage: '#525A6B',
        'sage-deep': '#45464C', // Choice checked-state fill
        sky: '#525A6B',
        lemon: '#EAE7DD', // decorative gradient stop (blog cards, testimonial slabs)
      },
    },
  },
}
