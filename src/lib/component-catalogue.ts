/** Components reached by public pages, excluding style-guide-only examples. */
export const componentCatalogue = [
  {
    "name": "Analytics",
    "path": "src/components/chrome/Analytics.astro",
    "group": "chrome",
    "note": "The site analytics snippet in the document head.",
    "href": "/"
  },
  {
    "name": "DesktopNav",
    "path": "src/components/chrome/DesktopNav.astro",
    "group": "chrome",
    "note": "Desktop primary navigation: Work and About disclosure panels on one shared surface that resizes between them.",
    "href": "/"
  },
  {
    "name": "Footer",
    "path": "src/components/chrome/Footer.astro",
    "group": "chrome",
    "note": "Site navigation, contact information, and supporting links.",
    "href": "/"
  },
  {
    "name": "Header",
    "path": "src/components/chrome/Header.astro",
    "group": "chrome",
    "note": "The shared wordmark, primary navigation, and contact link.",
    "href": "/"
  },
  {
    "name": "MobileNav",
    "path": "src/components/chrome/MobileNav.astro",
    "group": "chrome",
    "note": "The mobile navigation modal with outside-click and Escape dismissal, focus containment, and scroll locking.",
    "href": "/"
  },
  {
    "name": "ThemeToggle",
    "path": "src/components/chrome/ThemeToggle.astro",
    "group": "chrome",
    "note": "Light/dark switch (aria-pressed). Follows the OS until the visitor picks a theme, then remembers it.",
    "href": "/"
  },
  {
    "name": "SkipLink",
    "path": "src/components/chrome/SkipLink.astro",
    "group": "chrome",
    "note": "The first keyboard stop, taking readers directly to main content.",
    "href": "/"
  },
  {
    "name": "Field",
    "path": "src/components/form/Field.astro",
    "group": "form",
    "note": "A visible label with optional hint, required marker, and a speech-bubble error.",
    "href": "/style-guide/#field"
  },
  {
    "name": "FormAlert",
    "path": "src/components/form/FormAlert.astro",
    "group": "form",
    "note": "Polite success status or assertive error feedback.",
    "href": "/style-guide/#form-alert"
  },
  {
    "name": "Input",
    "path": "src/components/form/Input.astro",
    "group": "form",
    "note": "Text, email, and phone inputs.",
    "href": "/style-guide/#input"
  },
  {
    "name": "SubmitButton",
    "path": "src/components/form/SubmitButton.astro",
    "group": "form",
    "note": "Primary action with ready, busy, and disabled states.",
    "href": "/style-guide/#submit-button"
  },
  {
    "name": "Textarea",
    "path": "src/components/form/Textarea.astro",
    "group": "form",
    "note": "Multiline input with explicit label and description references.",
    "href": "/style-guide/#textarea"
  },
  {
    "name": "ContrastGame",
    "path": "src/components/islands/ContrastGame.astro",
    "group": "islands",
    "note": "A ten-round WCAG contrast guessing game built from faded site tokens.",
    "href": "/404/"
  },
  {
    "name": "CopyButton",
    "path": "src/components/islands/CopyButton.astro",
    "group": "islands",
    "note": "A clipboard action with visible and announced feedback.",
    "href": "/projects/ivfcryo/deep-dive/"
  },
  {
    "name": "Diagnostic",
    "path": "src/components/islands/Diagnostic.astro",
    "group": "islands",
    "note": "An interactive sample audit with review findings and proposed fixes.",
    "href": "/tools/audit-findings/"
  },
  {
    "name": "InspectorMode",
    "path": "src/components/islands/InspectorMode.astro",
    "group": "islands",
    "note": "A keyboard-activated layout overlay for inspecting the site.",
    "href": "/"
  },
  {
    "name": "DriftGame",
    "path": "src/components/islands/DriftGame.astro",
    "group": "islands",
    "note": "Compare two copies of a component and pick the properties that drifted.",
    "href": "/play/spot-the-drift/"
  },
  {
    "name": "JustEnoughGame",
    "path": "src/components/islands/JustEnoughGame.astro",
    "group": "islands",
    "note": "Slide faded text down to the edge of WCAG AA and score how close you land.",
    "href": "/play/just-enough-contrast/"
  },
  {
    "name": "OutlineGame",
    "path": "src/components/islands/OutlineGame.astro",
    "group": "islands",
    "note": "Raise and lower heading levels with a live outline check.",
    "href": "/play/fix-the-outline/"
  },
  {
    "name": "QuizGame",
    "path": "src/components/islands/QuizGame.astro",
    "group": "islands",
    "note": "A multiple-choice game with explanations, used by the /play/ games.",
    "href": "/play/alt-or-not/"
  },
  {
    "name": "RoiCalculator",
    "path": "src/components/islands/RoiCalculator.astro",
    "group": "islands",
    "note": "A rework estimate that recalculates from the reader’s inputs.",
    "href": "/tools/roi-calculator/"
  },
  {
    "name": "ScorecardEngine",
    "path": "src/components/islands/ScorecardEngine.astro",
    "group": "islands",
    "note": "A design-system self-assessment with local progress and report output.",
    "href": "/tools/scorecard/"
  },
  {
    "name": "SnapGridGame",
    "path": "src/components/islands/SnapGridGame.astro",
    "group": "islands",
    "note": "Nudge pieces onto an 8px grid with buttons, arrow keys, or dragging.",
    "href": "/play/snap-to-grid/"
  },
  {
    "name": "TabOrderGame",
    "path": "src/components/islands/TabOrderGame.astro",
    "group": "islands",
    "note": "Reorder form controls and replay the focus order across the layout.",
    "href": "/play/tab-order/"
  },
  {
    "name": "GameArcade",
    "path": "src/components/islands/GameArcade.astro",
    "group": "islands",
    "note": "The Learn page's list of games: one playable round of the contrast game, then an illustrated tile for each of the others.",
    "href": "/learn/#games"
  },
  {
    "name": "ToolBench",
    "path": "src/components/islands/ToolBench.astro",
    "group": "islands",
    "note": "The Learn page's list of tools: a small working piece of each tool on tiles that share radius and spacing values.",
    "href": "/learn/#tools"
  },
  {
    "name": "TokenPlayground",
    "path": "src/components/islands/TokenPlayground.astro",
    "group": "islands",
    "note": "Live controls showing how shared tokens change several UI elements.",
    "href": "/tools/token-playground/"
  },
  {
    "name": "ViewSource",
    "path": "src/components/islands/ViewSource.astro",
    "group": "islands",
    "note": "An optional Alt/Option-hover overlay for elements carrying source metadata.",
    "href": "/projects/ivfcryo/deep-dive/"
  },
  {
    "name": "Container",
    "path": "src/components/layout/Container.astro",
    "group": "layout",
    "note": "Content widths with a shared 24px horizontal gutter.",
    "href": "/"
  },
  {
    "name": "Section",
    "path": "src/components/layout/Section.astro",
    "group": "layout",
    "note": "Surface and spacing wrapper used by case studies and supporting pages.",
    "href": "/privacy/"
  },
  {
    "name": "CaseReview",
    "path": "src/components/patterns/CaseReview.astro",
    "group": "patterns",
    "note": "Case-study shortcuts to the summary, interface, and outcomes.",
    "href": "/projects/ivfcryo/deep-dive/"
  },
  {
    "name": "CaseSection",
    "path": "src/components/patterns/case/CaseSection.astro",
    "group": "patterns",
    "note": "One case-study section: sticky heading, body column, and a media slot for full-width plates.",
    "href": "/projects/ivfcryo/deep-dive/#context"
  },
  {
    "name": "CaseFindings",
    "path": "src/components/patterns/case/CaseFindings.astro",
    "group": "patterns",
    "note": "Counted audit findings: a large figure, what it counts, and one line of detail.",
    "href": "/projects/logatot/deep-dive/#research"
  },
  {
    "name": "CaseProse",
    "path": "src/components/patterns/case/CaseProse.astro",
    "group": "patterns",
    "note": "Case-study body paragraphs, in the body column or continued between plates.",
    "href": "/projects/ivfcryo/deep-dive/#decision-shared-record"
  },
  {
    "name": "CaseCards",
    "path": "src/components/patterns/case/CaseCards.astro",
    "group": "patterns",
    "note": "A grid of titled points with icons, with optional checklists for audience needs.",
    "href": "/projects/ivfcryo/deep-dive/#context"
  },
  {
    "name": "HeuristicScores",
    "path": "src/components/patterns/case/HeuristicScores.astro",
    "group": "patterns",
    "note": "Nielsen heuristic scores before and after, with the fix and what's still open.",
    "href": "/projects/ivfcryo/deep-dive/#research"
  },
  {
    "name": "CasePersonas",
    "path": "src/components/patterns/case/CasePersonas.astro",
    "group": "patterns",
    "note": "Personas with needs, frustrations, and a line saying what each one is based on.",
    "href": "/projects/ivfcryo/deep-dive/#research"
  },
  {
    "name": "CaseJourney",
    "path": "src/components/patterns/case/CaseJourney.astro",
    "group": "patterns",
    "note": "A journey map as live text on a route of stage icons that draws in on scroll: stages side by side on large screens, a vertical timeline on small ones, with design responses in one accent-tinted band.",
    "href": "/projects/ivfcryo/deep-dive/#research"
  },
  {
    "name": "CaseFor",
    "path": "src/components/patterns/case/CaseFor.astro",
    "group": "patterns",
    "note": "A line tying a design decision to its personas and journey stage, with links to both.",
    "href": "/projects/ivfcryo/deep-dive/#decisions"
  },
  {
    "name": "CaseResults",
    "path": "src/components/patterns/case/CaseResults.astro",
    "group": "patterns",
    "note": "Headline metrics and results grouped by who they changed things for.",
    "href": "/projects/ivfcryo/deep-dive/#outcomes"
  },
  {
    "name": "CaseQuote",
    "path": "src/components/patterns/case/CaseQuote.astro",
    "group": "patterns",
    "note": "A client or user testimonial with name, role, and optional photo.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "CaseHero",
    "path": "src/components/patterns/case/CaseHero.astro",
    "group": "patterns",
    "note": "Case-study opening on the project's own band: kind, title, and the main screen; a browser with a phone beside it on one baseline. Every project uses this layout.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "DeviceFrame",
    "path": "src/components/patterns/case/DeviceFrame.astro",
    "group": "patterns",
    "note": "A screen capture in a browser window or a phone; the frame keeps its colours in both themes.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "CaseOverview",
    "path": "src/components/patterns/case/CaseOverview.astro",
    "group": "patterns",
    "note": "What the project is and what I did: the intro as a lede, the facts in one ruled row, and outside links.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "CaseStats",
    "path": "src/components/patterns/case/CaseStats.astro",
    "group": "patterns",
    "note": "Headline numbers on the tint band, figures in the project's accent.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "CaseSummary",
    "path": "src/components/patterns/case/CaseSummary.astro",
    "group": "patterns",
    "note": "The decision record (problem, decision, result) beside what it gave the product's users.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "CaseStrip",
    "path": "src/components/patterns/case/CaseStrip.astro",
    "group": "patterns",
    "note": "Three product screens in browser frames, each with a one-line caption.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "CaseApproach",
    "path": "src/components/patterns/case/CaseApproach.astro",
    "group": "patterns",
    "note": "How it was built, on the project band: stack and tool pills, a screen collage, three decisions in short, and the link to the deep dive.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "CaseLimitations",
    "path": "src/components/patterns/case/CaseLimitations.astro",
    "group": "patterns",
    "note": "The closing list of limitations and next steps, with an optional later group.",
    "href": "/projects/ivfcryo/deep-dive/#edges"
  },
  {
    "name": "DriftSample",
    "path": "src/components/patterns/DriftSample.astro",
    "group": "patterns",
    "note": "A component drawn as designed or with drifted properties, for Spot the drift.",
    "href": "/play/spot-the-drift/"
  },
  {
    "name": "GameStage",
    "path": "src/components/patterns/GameStage.astro",
    "group": "patterns",
    "note": "Picks the right game island for a game page or a post embed.",
    "href": "/play/tab-order/"
  },
  {
    "name": "QuizVisual",
    "path": "src/components/patterns/QuizVisual.astro",
    "group": "patterns",
    "note": "The image or interface scene shown above a game question.",
    "href": "/play/alt-or-not/"
  },
  {
    "name": "CodeBlock",
    "path": "src/components/patterns/CodeBlock.astro",
    "group": "patterns",
    "note": "A captioned code artifact with article-matched syntax highlighting, line numbers, and a copy action. Renders fenced code in posts and tool essays."
  },
  {
    "name": "FidelityBand",
    "path": "src/components/patterns/FidelityBand.astro",
    "group": "patterns",
    "note": "A case-study comparison of design fidelity and implementation.",
    "href": "/projects/ivfcryo/deep-dive/"
  },
  {
    "name": "Lightbox",
    "path": "src/components/patterns/Lightbox.astro",
    "group": "patterns",
    "note": "The shared artifact viewer, with zoom and keyboard dismissal.",
    "href": "/projects/ivfcryo/deep-dive/"
  },
  {
    "name": "Metric",
    "path": "src/components/patterns/Metric.astro",
    "group": "patterns",
    "note": "A measured result with a label and supporting context.",
    "href": "/projects/ivfcryo/deep-dive/"
  },
  {
    "name": "Plate",
    "path": "src/components/patterns/Plate.astro",
    "group": "patterns",
    "note": "A full design sheet with a caption and keyboard-accessible zoom.",
    "href": "/projects/ivfcryo/deep-dive/"
  },
  {
    "name": "PageHero",
    "path": "src/components/patterns/PageHero.astro",
    "group": "patterns",
    "note": "A page opening: the title on a pastel band, with artwork that bridges the band and the page.",
    "href": "/about/"
  },
  {
    "name": "HeroArt",
    "path": "src/components/patterns/HeroArt.astro",
    "group": "patterns",
    "note": "The screens, drawings, and photos shown in each page opening.",
    "href": "/projects/"
  },
  {
    "name": "HeroDrawing",
    "path": "src/components/patterns/HeroDrawing.astro",
    "group": "patterns",
    "note": "The postcard and design-system drawings made for page openings.",
    "href": "/contact/"
  },
  {
    "name": "Portrait",
    "path": "src/components/patterns/Portrait.astro",
    "group": "patterns",
    "note": "The responsive photograph on the home, about and contact pages.",
    "href": "/about/"
  },
  {
    "name": "Breadcrumbs",
    "path": "src/components/patterns/Breadcrumbs.astro",
    "group": "patterns",
    "note": "The trail at the top of every page below a section index.",
    "href": "/projects/logatot/gallery/"
  },
  {
    "name": "GalleryLink",
    "path": "src/components/patterns/GalleryLink.astro",
    "group": "patterns",
    "note": "Points from a case study to its gallery of extra screens and wireframes.",
    "href": "/projects/ivfcryo/deep-dive/"
  },
  {
    "name": "ProjectNext",
    "path": "src/components/patterns/ProjectNext.astro",
    "group": "patterns",
    "note": "A large link to the next project, using the shared project data.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "Recommendation",
    "path": "src/components/patterns/Recommendation.astro",
    "group": "patterns",
    "note": "A quotation attributed to a named colleague, in regular and featured layouts.",
    "href": "/testimonials/"
  },
  {
    "name": "ScrollShot",
    "path": "src/components/patterns/ScrollShot.astro",
    "group": "patterns",
    "note": "A scrollable long-page screenshot with an inspection control.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "SiteShot",
    "path": "src/components/patterns/SiteShot.astro",
    "group": "patterns",
    "note": "A website screenshot with a caption and optional image viewer.",
    "href": "/projects/ivfcryo/"
  },
  {
    "name": "Tldr",
    "path": "src/components/patterns/Tldr.astro",
    "group": "patterns",
    "note": "A project summary with expandable decisions, evidence, and reflection.",
    "href": "/projects/ivfcryo/deep-dive/#tldr"
  },
  {
    "name": "ToolIllustration",
    "path": "src/components/patterns/ToolIllustration.astro",
    "group": "patterns",
    "note": "An explanatory SVG for each of the four tools.",
    "href": "/learn/#tools"
  },
  {
    "name": "GameIllustration",
    "path": "src/components/patterns/GameIllustration.astro",
    "group": "patterns",
    "note": "A playful explanatory SVG for each /play/ game.",
    "href": "/learn/#games"
  },
  {
    "name": "RoleIllustration",
    "path": "src/components/patterns/RoleIllustration.astro",
    "group": "patterns",
    "note": "A decorative SVG for each job title in the about page's roles section.",
    "href": "/about/"
  },
  {
    "name": "ProjectIllustration",
    "path": "src/components/patterns/ProjectIllustration.astro",
    "group": "patterns",
    "note": "An explanatory SVG for each case-study hero, drawn in the same style as the tool illustrations.",
    "href": "/"
  },
  {
    "name": "ProjectScreenshot",
    "path": "src/components/patterns/ProjectScreenshot.astro",
    "group": "patterns",
    "note": "A cropped app screen for each project in WorkList, in the same mat and frame as the illustrations.",
    "href": "/projects/"
  },
  {
    "name": "ArticleIllustration",
    "path": "src/components/patterns/ArticleIllustration.astro",
    "group": "patterns",
    "note": "An explanatory SVG for each article, drawn in the same style as the tool illustrations.",
    "href": "/blog/"
  },
  {
    "name": "WorkList",
    "path": "src/components/patterns/WorkList.astro",
    "group": "patterns",
    "note": "Selected case studies with interface images, roles, and results.",
    "href": "/projects/"
  },
  {
    "name": "Heading",
    "path": "src/components/primitives/Heading.astro",
    "group": "primitives",
    "note": "Heading semantics and visual size controlled independently.",
    "href": "/projects/ivfcryo/deep-dive/"
  },
  {
    "name": "Icon",
    "path": "src/components/primitives/Icon.astro",
    "group": "primitives",
    "note": "Iconify icons with decorative or explicitly labeled semantics.",
    "href": "/contact/"
  },
  {
    "name": "Link",
    "path": "src/components/primitives/Link.astro",
    "group": "primitives",
    "note": "Navigation, inline, and arrow links used by the site chrome and legal pages.",
    "href": "/privacy/"
  },
  {
    "name": "Logo",
    "path": "src/components/primitives/Logo.astro",
    "group": "primitives",
    "note": "The Style Script wordmark used in the header and footer.",
    "href": "/"
  },
  {
    "name": "Text",
    "path": "src/components/primitives/Text.astro",
    "group": "primitives",
    "note": "Body, caption, and supporting text used by case studies and supporting pages.",
    "href": "/privacy/"
  },
  {
    "name": "ArticleTable",
    "path": "src/components/writing/ArticleTable.astro",
    "group": "writing",
    "note": "A labeled, keyboard-scrollable table region that preserves column headings. Renders any Markdown table in a post. No current post has one."
  }
] as const;
