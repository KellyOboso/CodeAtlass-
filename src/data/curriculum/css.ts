import type { RoadmapTrack } from '../../types/roadmap';

export const CSS_TRACK: RoadmapTrack = {
  id: 'css',
  name: 'CSS',
  shortName: 'CSS',
  tagline: 'Cascade layers, box model geometry, Flexbox & Grid layouts, container queries, and GPU compositing.',
  accentColor: '#60A5FA',
  nodes: [
    {
      id: 'css-cascade-specificity',
      trackId: 'css',
      tier: 'foundations',
      order: 1,
      title: 'Cascade, Specificity & @layer',
      subtitle: 'Specificity tuples (A, B, C), :where(), and Cascade Layers',
      required: true,
      estimatedMinutes: 25,
      prerequisites: [],
      summary:
        'When multiple CSS rules target the same element, the browser resolves conflicts using Origin/Importance, Cascade Layers (@layer), Specificity (ID, Class/Attr/Pseudo-class, Element), and Source Order. Understanding @layer and zero-specificity selectors like :where() eliminates !important wars in large design systems.',
      keyPoints: [
        'Specificity is a 3-column tuple (IDs, Classes/Attributes/Pseudo-classes, Types)—ten classes (0,10,0) never beat one ID (1,0,0).',
        'Rules in an earlier @layer always lose to rules in a later @layer, regardless of selector specificity.',
        'Wrap base resets or utility defaults in :where(...) so any component selector overrides them effortlessly.'
      ],
      codeExample: {
        language: 'css',
        filename: 'layers.css',
        code: `@layer reset, tokens, components, utilities;

@layer reset {
  :where(*, *::before, *::after) {
    box-sizing: border-box;
  }
}

@layer components {
  .btn-primary {
    background-color: #0284c7;
    padding: 0.625rem 1.25rem;
  }
}

@layer utilities {
  /* Wins over .btn-primary even with lower or equal specificity */
  .bg-amber {
    background-color: #d97706;
  }
}`
      },
      proTip: {
        title: 'Unlayered CSS Always Beats @layer CSS',
        body: 'Any normal rule written outside a @layer block sits in an implicit highest-priority layer for normal declarations. When introducing @layer to an existing codebase, wrap legacy stylesheets in @layer legacy first.'
      },
      skillsChecklist: [
        { id: 'css-cas-1', label: 'Calculate (A, B, C) specificity tuples for complex selectors with pseudo-classes' },
        { id: 'css-cas-2', label: 'Declare ordered Cascade Layers (@layer reset, base, components, utilities)' },
        { id: 'css-cas-3', label: 'Differentiate zero-specificity :where() from highest-argument :is()' },
        { id: 'css-cas-4', label: 'Trace inheritance vs. explicit `inherit` / `initial` / `unset` / `revert` keywords' }
      ],
      definitions: [
        { term: 'Specificity', definition: 'A three-part weight (IDs, Classes/Attrs/Pseudo-classes, Elements/Pseudo-elements) breaking ties within the same cascade layer.' },
        { term: '@layer (Cascade Layers)', definition: 'Named priority buckets evaluated BEFORE specificity, allowing utilities to cleanly override components.' },
        { term: ':where()', definition: 'A functional pseudo-class matching a list of selectors while contributing (0, 0, 0) specificity.' },
        { term: ':is()', definition: 'A forgiving selector list whose specificity equals the most specific selector inside its parentheses.' },
        { term: 'Origin & Importance', definition: 'Top-level cascade sorting: User-Agent -> User -> Author, with `!important` reversing priority order.' }
      ],
      quiz: [
        {
          question: 'Which selector has a specificity of (0, 0, 0)?',
          options: ['.card:hover', ':is(.card, #hero)', ':where(.card, #hero)', 'button.primary'],
          correctIndex: 2,
          explanation: ':where() always contributes zero specificity, even if its arguments contain IDs or classes.'
        },
        {
          question: 'Given `@layer base, utils;`, a rule `#nav .link` is in `@layer base` and `.p-4` is in `@layer utils`. Which `color` declaration wins?',
          options: [
            '#nav .link because an ID beats a single class',
            '.p-4 because @layer utils is ordered after @layer base',
            'Whichever appears later in the file',
            'Neither; browser throws a conflict warning'
          ],
          correctIndex: 1,
          explanation: 'Cascade Layers take precedence over selector specificity for normal declarations.'
        },
        {
          question: 'What happens if you add an unlayered rule `p { color: red; }` below `@layer components { .card p { color: blue; } }`?',
          options: [
            'Blue wins because `.card p` is more specific',
            'Red wins because unlayered styles always sit in a higher implicit layer than @layer rules',
            'Blue wins because @layer overrides unlayered CSS',
            'Only inline styles can beat @layer'
          ],
          correctIndex: 1,
          explanation: 'Unlayered normal author CSS outranks every named @layer regardless of selector specificity.'
        },
        {
          question: 'How does the specificity of `.btn.active:focus-visible` compare to `#submit`?',
          options: [
            '.btn.active:focus-visible wins (0,3,0) > (1,0,0)',
            '#submit wins because (1,0,0) always outranks any number of classes (0,3,0)',
            'They tie and source order decides',
            'Pseudo-classes count as IDs'
          ],
          correctIndex: 1,
          explanation: 'Specificity columns never carry over: 1 in column A beats 3 (or 30) in column B.'
        }
      ],
      exercise: {
        title: 'Refactor !important Overrides Using @layer and :where()',
        prompt: 'Eliminate !important by ordering @layer base and @layer utilities, and wrapping the base reset link selector in :where().',
        language: 'css',
        starterCode: `a.nav-link { color: #94a3b8; }
.text-sky { color: #38bdf8 !important; }`,
        hint: 'Declare `@layer base, utilities;`, wrap `a.nav-link` inside `:where(a.nav-link)` in `@layer base`, and place `.text-sky` in `@layer utilities`.',
        solutionCode: `@layer base, utilities;

@layer base {
  :where(a.nav-link) {
    color: #94a3b8;
  }
}

@layer utilities {
  .text-sky {
    color: #38bdf8;
  }
}`
      },
      resources: [
        { title: 'CSS Cascade Layers (@layer) Explained', creatorOrSource: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=Kevin+Powell+CSS+cascade+layers', kind: 'youtube' },
        { title: 'Specificity, :is(), and :where() Deep Dive', creatorOrSource: 'Fireship / Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=CSS+specificity+where+is+selector', kind: 'youtube' },
        { title: 'Cascade and Inheritance — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts', kind: 'docs' }
      ]
    },
    {
      id: 'css-box-model',
      trackId: 'css',
      tier: 'foundations',
      order: 2,
      title: 'Box Model & Formatting Contexts',
      subtitle: 'border-box, margin collapse, BFC, and intrinsic sizing',
      required: true,
      estimatedMinutes: 25,
      prerequisites: ['css-cascade-specificity'],
      summary:
        'Every element generates a rectangular box composed of content, padding, border, and margin. By default (content-box), padding and border add onto declared width; switching to border-box keeps declared dimensions predictable. Block Formatting Contexts (BFC) govern vertical margin collapsing and float containment.',
      keyPoints: [
        'Always set box-sizing: border-box globally so padding never causes unexpected 100% + padding overflow.',
        'Adjacent vertical margins collapse in normal block flow—Flex and Grid containers prevent margin collapse between children.',
        'Use display: flow-root to create a clean BFC without side-effects from overflow: hidden.'
      ],
      codeExample: {
        language: 'css',
        filename: 'box-model.css',
        code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

.article-card {
  display: flow-root; /* Establishes a new BFC cleanly */
  inline-size: min(100%, 42rem);
  padding-block: 1.5rem;
  padding-inline: 2rem;
  border: 1px solid rgba(148, 163, 184, 0.2);
}

.article-card > * + * {
  margin-block-start: 1rem;
}`
      },
      proTip: {
        title: 'Overflow Hidden Breaks position: sticky',
        body: 'If you set overflow: hidden on an ancestor to clip rounded corners or contain floats, every position: sticky child inside it stops sticking. Use overflow: clip instead—it clips paint without creating a scroll container.'
      },
      skillsChecklist: [
        { id: 'css-box-1', label: 'Configure global `box-sizing: border-box` and explain content-box vs. border-box math' },
        { id: 'css-box-2', label: 'Predict when vertical margins collapse and prevent collapse with Flex/Grid or flow-root' },
        { id: 'css-box-3', label: 'Use logical properties (`padding-inline`, `margin-block`) for international layouts' },
        { id: 'css-box-4', label: 'Choose `overflow: clip` instead of `overflow: hidden` around sticky descendants' }
      ],
      definitions: [
        { term: 'border-box', definition: 'Box-sizing mode where declared width and height include content, padding, and border.' },
        { term: 'Margin Collapse', definition: 'Behavior in normal block flow where adjacent vertical margins merge into the larger single margin instead of summing.' },
        { term: 'BFC (Block Formatting Context)', definition: 'An isolated block layout region that contains floats and prevents internal margins from collapsing outside.' },
        { term: 'Logical Properties', definition: 'Writing-mode-aware CSS properties (`inline-size`, `padding-block`) replacing physical left/right/top/bottom.' },
        { term: 'overflow: clip', definition: 'Clips overflowing paint cleanly without creating a scroll container or breaking descendant `position: sticky`.' }
      ],
      quiz: [
        {
          question: 'What happens to a 200px wide box with padding: 20px and border: 5px solid when box-sizing: border-box is set?',
          options: [
            'Total rendered width becomes 250px',
            'Total rendered width stays 200px and content width shrinks to 150px',
            'Padding is ignored unless width is auto',
            'Border collapses into margin'
          ],
          correctIndex: 1,
          explanation: 'With border-box, declared width includes content + padding + border (200 - 40 - 10 = 150px content).'
        },
        {
          question: 'Two stacked `<p>` elements have `margin-bottom: 24px` and `margin-top: 16px` inside normal block flow. What is the vertical gap between them?',
          options: ['40px', '24px', '16px', '8px'],
          correctIndex: 1,
          explanation: 'Adjacent vertical margins collapse to `max(24px, 16px) = 24px` in normal block flow.'
        },
        {
          question: 'A sticky sidebar (`position: sticky; top: 1rem`) stopped sticking after adding `overflow: hidden` to its parent wrapper. How do you clip overflow without breaking sticky?',
          options: [
            'Use `overflow: auto`',
            'Replace `overflow: hidden` with `overflow: clip`',
            'Set `z-index: 999` on the sidebar',
            'Change `position: sticky` to `position: relative`'
          ],
          correctIndex: 1,
          explanation: '`overflow: hidden` turns the ancestor into a scroll container, trapping sticky; `overflow: clip` does not create a scroll container.'
        },
        {
          question: 'Which CSS display value creates a clean Block Formatting Context specifically to contain floats and stop margin collapse without scroll side effects?',
          options: ['display: inline-block', 'display: flow-root', 'display: contents', 'display: table-cell'],
          correctIndex: 1,
          explanation: '`display: flow-root` creates a new BFC explicitly without affecting overflow or clipping.'
        }
      ],
      exercise: {
        title: 'Fix Overflowing Card Width & Sticky Clipping',
        prompt: 'Make `.panel` keep an exact 320px outer width despite padding/borders, clip overflowing decorative glows without breaking sticky children, and space children cleanly with logical margins.',
        language: 'css',
        starterCode: `.panel {
  width: 320px;
  padding: 24px;
  border: 2px solid #1e293b;
  overflow: hidden;
}`,
        hint: 'Add `box-sizing: border-box;`, switch `overflow: hidden` to `overflow: clip`, and add `.panel > * + * { margin-block-start: 1rem; }`.',
        solutionCode: `.panel {
  box-sizing: border-box;
  inline-size: 320px;
  padding: 24px;
  border: 2px solid #1e293b;
  overflow: clip;
}

.panel > * + * {
  margin-block-start: 1rem;
}`
      },
      resources: [
        { title: 'The CSS Box Model & Margin Collapse', creatorOrSource: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=Kevin+Powell+CSS+box+model+margin+collapse', kind: 'youtube' },
        { title: 'CSS Logical Properties & overflow: clip', creatorOrSource: 'Web Dev Simplified / Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=CSS+overflow+clip+position+sticky', kind: 'youtube' },
        { title: 'The box model — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model', kind: 'docs' }
      ]
    },
    {
      id: 'css-flexbox-grid',
      trackId: 'css',
      tier: 'intermediate',
      order: 3,
      title: 'Flexbox (1D) vs. CSS Grid (2D)',
      subtitle: 'Content-driven rows/columns, fr units, minmax(), and auto-fit',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['css-box-model'],
      summary:
        'Flexbox excels at one-dimensional distribution along a single axis where items negotiate space based on content size. CSS Grid excels at two-dimensional alignment where the container defines explicit tracks—making responsive card grids possible in a single line without media queries.',
      keyPoints: [
        'Flex items default to min-width: auto—add min-width: 0 to flex/grid children when truncating long text or wrapping code blocks.',
        'Use grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)) for zero-media-query responsive grids.',
        'Remember: flex: 1 sets flex-basis: 0% (equal widths), whereas flex: auto sets flex-basis: auto (proportional to content).'
      ],
      codeExample: {
        language: 'css',
        filename: 'layouts.css',
        code: `.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.toolbar-title {
  min-width: 0; /* Allows text-overflow truncation inside flex item */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
  gap: 1.5rem;
}`
      },
      proTip: {
        title: 'Why 1fr Columns Blow Out With <pre> Code Blocks',
        body: 'In CSS Grid, 1fr is shorthand for minmax(auto, 1fr). An unbreakable long line inside a <pre> forces the minimum track size to expand past the viewport unless you write minmax(0, 1fr).'
      },
      skillsChecklist: [
        { id: 'css-fg-1', label: 'Choose Flexbox for 1D content-driven rows vs. Grid for 2D track-driven layouts' },
        { id: 'css-fg-2', label: 'Prevent flex/grid item blowout using `min-width: 0` and `minmax(0, 1fr)`' },
        { id: 'css-fg-3', label: 'Build zero-breakpoint responsive grids using `repeat(auto-fit, minmax(...))`' },
        { id: 'css-fg-4', label: 'Distinguish `auto-fit` (collapses empty tracks) from `auto-fill` (preserves empty tracks)' },
        { id: 'css-fg-5', label: 'Control alignment cleanly with `gap`, `align-items`, `justify-content`, and `place-items`' }
      ],
      definitions: [
        { term: 'fr Unit', definition: 'A fractional unit representing a share of remaining free space inside a CSS Grid container (`1fr` implies `minmax(auto, 1fr)`).' },
        { term: 'flex: 1', definition: 'Shorthand for `flex-grow: 1; flex-shrink: 1; flex-basis: 0%`, distributing space equally regardless of initial content size.' },
        { term: 'auto-fit vs. auto-fill', definition: 'Both create as many tracks as fit; `auto-fit` collapses empty trailing tracks to 0px so populated items stretch to fill the row.' },
        { term: 'min-width: 0', definition: 'Overrides the default `min-width: auto` on flex/grid children so long text or code can shrink and truncate or scroll.' }
      ],
      quiz: [
        {
          question: 'Why does a Grid column defined as 1fr expand wider than the container when holding a long unbroken URL or <pre> block?',
          options: [
            '1fr defaults to 100vw minimum width',
            '1fr implies minmax(auto, 1fr), so minimum size respects min-content unless overridden with minmax(0, 1fr)',
            'Grid tracks ignore overflow properties',
            'fr units only apply to rows'
          ],
          correctIndex: 1,
          explanation: 'Replacing `1fr` with `minmax(0, 1fr)` or setting `min-width: 0` on the grid item lets the column shrink below min-content.'
        },
        {
          question: 'In a 1200px grid with `repeat(auto-fit, minmax(250px, 1fr))` containing ONLY 2 cards, how wide is each card?',
          options: ['250px', 'Approx 600px (minus gap), stretching across the full row', '300px', '1200px stacked vertically'],
          correctIndex: 1,
          explanation: '`auto-fit` collapses the unused empty tracks to zero width, allowing the 2 existing cards to expand equally across the full row.'
        },
        {
          question: 'Why does `text-overflow: ellipsis; white-space: nowrap; overflow: hidden;` fail on a `<span class="title">` inside a `display: flex` header?',
          options: [
            'Ellipsis does not work on spans',
            'Flex items default to `min-width: auto`, preventing the item from shrinking below its unwrapped text width',
            'Flex containers ignore `white-space: nowrap`',
            'You must use `float: left` instead'
          ],
          correctIndex: 1,
          explanation: 'Adding `min-width: 0` on the flex child allows it to shrink so `overflow: hidden` and `text-overflow: ellipsis` take effect.'
        },
        {
          question: 'What is the difference between `flex: 1` and `flex: auto` on two sibling buttons with different text lengths?',
          options: [
            'There is no difference',
            '`flex: 1` makes both buttons equal width (flex-basis: 0%); `flex: auto` allocates extra space on top of each button’s content width',
            '`flex: auto` disables wrapping',
            '`flex: 1` prevents shrinking on narrow screens'
          ],
          correctIndex: 1,
          explanation: '`flex: 1` sets `flex-basis: 0%` (equal shares), whereas `flex: auto` keeps `flex-basis: auto` (proportional to intrinsic content).'
        }
      ],
      exercise: {
        title: 'Create a Blowout-Proof Responsive Grid & Truncating Toolbar',
        prompt: 'Fix this grid + flex toolbar so long filenames truncate cleanly with ellipsis and cards auto-wrap down to 260px without horizontal scroll on narrow screens.',
        language: 'css',
        starterCode: `.header {
  display: flex;
  justify-content: space-between;
}
.filename {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cards {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
}`,
        hint: 'Add `min-width: 0;` to `.filename` and replace `1fr 1fr 1fr` with `repeat(auto-fit, minmax(min(260px, 100%), 1fr))`.',
        solutionCode: `.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.filename {
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: 20px;
}`
      },
      resources: [
        { title: 'Flexbox vs CSS Grid — When to Use Which', creatorOrSource: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=Kevin+Powell+flexbox+vs+grid', kind: 'youtube' },
        { title: 'CSS Grid in 100 Seconds', creatorOrSource: 'Fireship (YouTube)', url: 'https://www.youtube.com/results?search_query=Fireship+CSS+Grid+in+100+Seconds', kind: 'youtube' },
        { title: 'CSS Grid Layout — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout', kind: 'docs' }
      ]
    },
    {
      id: 'css-responsive-modern',
      trackId: 'css',
      tier: 'intermediate',
      order: 4,
      title: 'Responsive Design & Container Queries',
      subtitle: 'clamp(), @container, custom properties, and dvh units',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['css-flexbox-grid'],
      summary:
        'Modern responsive CSS shifts from brittle device breakpoints to intrinsic fluidity. Fluid typography with clamp() scales smoothly between viewport bounds, CSS custom properties propagate design tokens dynamically, and @container queries let reusable components adapt to their parent slot rather than the global window width.',
      keyPoints: [
        'Use clamp(min, preferred, max) with a rem + vw middle term (e.g. clamp(1.5rem, 1rem + 2vw, 2.75rem)) so browser zoom still scales text.',
        'Declare container-type: inline-size on parent wrappers before querying them with @container (min-width: 420px).',
        'Prefer 100dvh over 100vh for full-screen mobile shells so dynamic browser toolbars never clip bottom actions.'
      ],
      codeExample: {
        language: 'css',
        filename: 'responsive-tokens.css',
        code: `:root {
  --space-gutter: clamp(1rem, 2.5vw, 2.5rem);
  --text-hero: clamp(2rem, 1.25rem + 3vw, 3.5rem);
}

.widget-slot {
  container-type: inline-size;
  container-name: card;
}

.metric-card {
  display: grid;
  gap: 0.75rem;
}

@container card (min-width: 440px) {
  .metric-card {
    grid-template-columns: 1fr auto;
    align-items: center;
  }
}`
      },
      proTip: {
        title: 'Never Use Pure vw Inside clamp() Without rem',
        body: 'If the preferred value in clamp(16px, 4vw, 32px) has no rem unit, zooming the browser to 200% may fail to scale the text because vw ignores user font-size zoom. Always combine rem + vw.'
      },
      skillsChecklist: [
        { id: 'css-resp-1', label: 'Build fluid type and spacing scales with `clamp(min, rem + vw, max)`' },
        { id: 'css-resp-2', label: 'Configure `container-type: inline-size` and `@container` queries for reusable widgets' },
        { id: 'css-resp-3', label: 'Use container query units (`cqi`) and dynamic viewport units (`dvh`, `svh`)' },
        { id: 'css-resp-4', label: 'Cascade design tokens dynamically using CSS Custom Properties (`var(--token, fallback)`)' }
      ],
      definitions: [
        { term: 'clamp(min, val, max)', definition: 'CSS math function that clamps a fluid preferred value between an explicit lower and upper bound.' },
        { term: '@container Query', definition: 'A rule styling an element based on the inline width or style of its nearest containment ancestor rather than the viewport.' },
        { term: 'dvh (Dynamic Viewport Height)', definition: 'Viewport unit equal to 1% of the visible screen height as mobile browser address bars expand and retract.' },
        { term: 'CSS Custom Property', definition: 'A live, cascading `--variable` resolved at runtime in the browser DOM, enabling dynamic theming without recompiling CSS.' }
      ],
      quiz: [
        {
          question: 'What property must be applied to an ancestor element before @container width queries can match against it?',
          options: ['position: relative', 'container-type: inline-size (or size)', 'display: grid', 'will-change: width'],
          correctIndex: 1,
          explanation: 'A container query evaluates against an ancestor establishing size containment via `container-type: inline-size`.'
        },
        {
          question: 'Why is `clamp(1rem, 3vw, 2rem)` an accessibility bug compared to `clamp(1rem, 0.5rem + 2vw, 2rem)`?',
          options: [
            'Pure `vw` units are invalid inside clamp()',
            'When a user zooms text size to 200%, a pure `vw` middle term does not scale with font zoom',
            '`rem` units are ignored by Safari',
            '`3vw` overflows 4K monitors'
          ],
          correctIndex: 1,
          explanation: 'Mixing a `rem` base with `vw` ensures browser text-zoom preferences continue to scale the computed font size.'
        },
        {
          question: 'Why use `min-height: 100dvh` instead of `min-height: 100vh` for full-screen mobile layouts?',
          options: [
            '100dvh renders faster on GPUs',
            '100vh ignores mobile browser URL bars when expanded, causing bottom CTAs to get pushed below the fold; 100dvh adapts dynamically',
            '100vh is deprecated in CSS4',
            '100dvh excludes horizontal scrollbars'
          ],
          correctIndex: 1,
          explanation: 'Dynamic viewport height (`dvh`) tracks the current unobstructed viewport height on mobile Safari and Chrome.'
        },
        {
          question: 'Can an element with `container-type: inline-size` query its OWN width in `@container (min-width: 400px)`?',
          options: [
            'Yes, `@container` targets self first',
            'No — `@container` always queries an ancestor container, never the element itself',
            'Only if `container-name` is omitted',
            'Yes, when `display: flex` is set'
          ],
          correctIndex: 1,
          explanation: 'Container queries require a wrapper ancestor with `container-type` because querying self would cause circular layout dependencies.'
        }
      ],
      exercise: {
        title: 'Convert a Media-Query Card to an Intrinsic Container Component',
        prompt: 'Make `.product-card` switch to a 2-column horizontal layout whenever its `.slot` parent is at least 420px wide, regardless of screen size.',
        language: 'css',
        starterCode: `.slot {
  padding: 1rem;
}
.product-card {
  display: grid;
  gap: 1rem;
}
@media (min-width: 768px) {
  .product-card {
    grid-template-columns: 160px 1fr;
  }
}`,
        hint: 'Add `container-type: inline-size;` on `.slot` and change `@media (min-width: 768px)` to `@container (min-width: 420px)`.',
        solutionCode: `.slot {
  container-type: inline-size;
  padding: 1rem;
}
.product-card {
  display: grid;
  gap: 1rem;
}
@container (min-width: 420px) {
  .product-card {
    grid-template-columns: 160px 1fr;
    align-items: center;
  }
}`
      },
      resources: [
        { title: 'CSS Container Queries Complete Guide', creatorOrSource: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=Kevin+Powell+CSS+container+queries', kind: 'youtube' },
        { title: 'Fluid Typography with CSS clamp()', creatorOrSource: 'Kevin Powell / Fireship (YouTube)', url: 'https://www.youtube.com/results?search_query=CSS+clamp+fluid+typography+accessibility', kind: 'youtube' },
        { title: 'CSS container queries — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries', kind: 'docs' }
      ]
    },
    {
      id: 'css-subgrid-has',
      trackId: 'css',
      tier: 'pro-mastery',
      order: 5,
      title: 'Subgrid & Relational :has() Selector',
      subtitle: 'Cross-card track alignment and parent-level state styling',
      required: false,
      estimatedMinutes: 25,
      prerequisites: ['css-flexbox-grid'],
      summary:
        'CSS Subgrid allows nested grid children to inherit their parent grid’s row or column tracks, solving misaligned card headers and footers across multi-card rows. Meanwhile, :has() acts as a parent selector, enabling zero-JS layout adaptations based on child state, sibling count, or invalid form inputs.',
      keyPoints: [
        'Apply grid-template-rows: subgrid and grid-row: span 3 on cards so titles, descriptions, and CTAs align horizontally across the row.',
        'Use :has(> input:checked) or :has(:invalid) to style parent cards and form groups purely in CSS.',
        'Keep :has() selectors scoped to specific containers rather than broad :root * matching to keep style recalculation fast.'
      ],
      codeExample: {
        language: 'css',
        filename: 'subgrid-has.css',
        code: `.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.pricing-card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  gap: 0.75rem;
}

.pricing-card:has(input[type="radio"]:checked) {
  border-color: #38bdf8;
  background-color: rgba(56, 189, 248, 0.08);
}`
      },
      proTip: {
        title: 'Subgrid Overrides Child Gap Unless Re-Declared',
        body: 'When a child uses grid-template-rows: subgrid, it inherits the parent grid’s row gap by default. Explicitly set row-gap on the subgrid element if its internal spacing should differ.'
      },
      skillsChecklist: [
        { id: 'css-sub-1', label: 'Align internal card sections across grid rows with `grid-template-rows: subgrid`' },
        { id: 'css-sub-2', label: 'Span the exact number of parent tracks (`grid-row: span N`) matching child sections' },
        { id: 'css-sub-3', label: 'Style parent containers conditionally using `:has()` (checked inputs, empty lists, errors)' },
        { id: 'css-sub-4', label: 'Keep `:has()` rules scoped cleanly to prevent costly DOM-wide invalidations' }
      ],
      definitions: [
        { term: 'subgrid', definition: 'A `grid-template-rows` or `grid-template-columns` value letting a nested grid align directly to its parent grid’s tracks.' },
        { term: ':has() Pseudo-Class', definition: 'Relational CSS selector matching an element if any relative selector inside `:has(...)` matches (often called the parent selector).' },
        { term: 'grid-row: span N', definition: 'Placement instruction reserving N consecutive parent row tracks for a subgrid card’s internal sections.' },
        { term: 'Quantity Query', definition: 'Using `:has(:nth-child(4))` to adapt a container layout dynamically when it holds 4 or more items.' }
      ],
      quiz: [
        {
          question: 'What problem does grid-template-rows: subgrid solve in a 3-column card grid?',
          options: [
            'It automatically creates responsive breakpoints',
            'It aligns internal card sections (headings, bodies, footers) across sibling cards on the same row',
            'It converts flex items into grid items',
            'It removes all gaps between rows'
          ],
          correctIndex: 1,
          explanation: 'Subgrid lets each card participate in the parent grid’s row tracks so titles, paragraphs, and CTAs line up horizontally.'
        },
        {
          question: 'Each `.feature-card` has 3 children (`h3`, `p`, `a`). Why do the card sections overlap if you set `grid-template-rows: subgrid` without `grid-row: span 3`?',
          options: [
            'Subgrid only works on columns',
            'By default a grid item spans only 1 parent row track, forcing all 3 children into the same single track',
            'Anchor tags cannot sit in grid rows',
            'Subgrid requires display: flex on children'
          ],
          correctIndex: 1,
          explanation: 'A subgrid item must explicitly span as many parent tracks (`grid-row: span 3`) as it has rows to distribute.'
        },
        {
          question: 'What does `.form-field:has(input:invalid:not(:placeholder-shown)) label { color: #f87171; }` achieve with zero JavaScript?',
          options: [
            'Highlights the label red only when the user has typed invalid input into that field',
            'Turns every label on the page red on initial load',
            'Submits the form automatically',
            'Disables native validation'
          ],
          correctIndex: 0,
          explanation: '`:has()` lets `.form-field` inspect its child input’s validity and non-empty state and style the sibling `<label>` cleanly.'
        },
        {
          question: 'Does a subgrid child inherit the parent grid’s `row-gap` automatically?',
          options: [
            'No, subgrid resets gap to 0',
            'Yes, unless overridden directly on the subgrid element',
            'Only when `gap: inherit` is written',
            'Only in Firefox'
          ],
          correctIndex: 1,
          explanation: 'Subgrid tracks inherit parent gaps by default; declare `row-gap` on the subgrid if internal spacing should be tighter.'
        }
      ],
      exercise: {
        title: 'Align Feature Cards & Highlight Checked Option With :has()',
        prompt: 'Update `.plan-card` (containing title, description, and CTA) to align across rows via subgrid and highlight in sky-blue when its radio input is checked.',
        language: 'css',
        starterCode: `.plans {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}
.plan-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #334155;
}`,
        hint: 'Switch `.plan-card` to `display: grid; grid-row: span 3; grid-template-rows: subgrid; row-gap: 0.75rem;` and add `.plan-card:has(input:checked)`.',
        solutionCode: `.plans {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}
.plan-card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  row-gap: 0.75rem;
  border: 1px solid #334155;
}
.plan-card:has(input:checked) {
  border-color: #38bdf8;
}`
      },
      resources: [
        { title: 'CSS Subgrid Explained Practically', creatorOrSource: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=Kevin+Powell+CSS+subgrid', kind: 'youtube' },
        { title: 'The CSS :has() Parent Selector', creatorOrSource: 'Fireship / Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=CSS+has+selector+examples', kind: 'youtube' },
        { title: 'Subgrid — MDN Web Docs', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid', kind: 'docs' }
      ]
    },
    {
      id: 'css-gpu-animations',
      trackId: 'css',
      tier: 'pro-mastery',
      order: 6,
      title: 'GPU-Composited Animations & Pipeline',
      subtitle: 'Layout -> Paint -> Composite, transform/opacity, and reduced motion',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['css-responsive-modern'],
      summary:
        'Every frame passes through Style -> Layout -> Paint -> Composite. Animating layout properties (width, top, margin) forces expensive CPU geometry recalculation on every tick, dropping frames. Animating transform, opacity, and filter runs directly on the GPU compositor thread at a locked 60–120fps.',
      keyPoints: [
        'Animate only transform, opacity, or clip-path/filter; replace height/left animations with scale/translate.',
        'Respect @media (prefers-reduced-motion: reduce) by replacing spatial translations with instant transitions or subtle fades.',
        'Use will-change: transform sparingly and only right before an animation—leaving it on hundreds of elements exhausts GPU VRAM.'
      ],
      codeExample: {
        language: 'css',
        filename: 'compositor-motion.css',
        code: `.drawer-panel {
  transform: translate3d(100%, 0, 0);
  opacity: 0;
  transition:
    transform 200ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity 160ms ease-out;
}

.drawer-panel[data-open="true"] {
  transform: translate3d(0, 0, 0);
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .drawer-panel {
    transition-duration: 0.01ms;
    transform: none;
  }
}`
      },
      proTip: {
        title: 'Box-Shadow Transitions Trigger Paint Every Frame',
        body: 'Animating box-shadow forces the browser to repaint textures on the CPU every frame. Instead, place the shadow on a ::after pseudo-element and animate the pseudo-element’s opacity.'
      },
      skillsChecklist: [
        { id: 'css-gpu-1', label: 'Trace the browser rendering pipeline: Style -> Layout -> Paint -> Composite' },
        { id: 'css-gpu-2', label: 'Replace layout-thrashing animations (top/left/width) with compositor-only transform/opacity' },
        { id: 'css-gpu-3', label: 'Implement `@media (prefers-reduced-motion: reduce)` for vestibular accessibility' },
        { id: 'css-gpu-4', label: 'Avoid GPU memory bloat by reserving `will-change` strictly for active transitions' },
        { id: 'css-gpu-5', label: 'Optimize hover shadow transitions by animating pseudo-element `opacity`' }
      ],
      definitions: [
        { term: 'Reflow (Layout)', definition: 'Expensive CPU step computing the exact position and bounding geometry of boxes whenever width, height, margin, or font-size change.' },
        { term: 'Repaint (Paint)', definition: 'Rasterizing pixels (colors, borders, box-shadows, text) into bitmap layers.' },
        { term: 'Compositor Thread', definition: 'Separate GPU-accelerated browser thread that moves, scales, and blends already-painted layers at 60–120fps without blocking JS.' },
        { term: 'prefers-reduced-motion', definition: 'OS-level accessibility media query indicating the user wants minimized parallax, sliding, or spinning animations.' }
      ],
      quiz: [
        {
          question: 'Which CSS property combination runs entirely on the compositor thread without triggering Layout or Paint?',
          options: ['left and width', 'margin-top and height', 'transform and opacity', 'padding and box-shadow'],
          correctIndex: 2,
          explanation: '`transform` and `opacity` are handled directly on the GPU compositor, bypassing Layout and Paint.'
        },
        {
          question: 'Why does animating `box-shadow` on hover across 50 cards feel sluggish on low-power laptops?',
          options: [
            'box-shadow triggers CPU Paint rasterization on every single animation frame',
            'box-shadow triggers a full HTML re-parse',
            'box-shadow cannot use CSS easing curves',
            'box-shadow disables hardware scrolling'
          ],
          correctIndex: 0,
          explanation: 'Blurring and painting shadows happens during Paint. Pre-rendering the shadow on `::after` and animating `opacity` keeps it on the GPU compositor.'
        },
        {
          question: 'What happens if you globally apply `* { will-change: transform, opacity; }` to boost performance?',
          options: [
            'All animations become 10x smoother',
            'Every DOM element is promoted to its own GPU texture layer, exhausting VRAM and crashing mobile tabs',
            'Browsers disable transitions on mobile',
            'CSS variables stop inheriting'
          ],
          correctIndex: 1,
          explanation: 'Each promoted layer allocates GPU texture memory; `will-change` should be applied only to the handful of elements actively animating.'
        },
        {
          question: 'How should `@media (prefers-reduced-motion: reduce)` handle a sliding modal drawer?',
          options: [
            'Hide the drawer completely',
            'Remove spatial slide translation and reduce transition duration to near-instant',
            'Slow the animation down by 5x',
            'Ignore it for modals'
          ],
          correctIndex: 1,
          explanation: 'Users with vestibular sensitivity still need the modal to open—eliminate sliding motion and settle immediately.'
        }
      ],
      exercise: {
        title: 'Convert a Janky Hover Card to GPU-Composited Motion',
        prompt: 'Rewrite this card hover animation so it lifts smoothly using transform and pseudo-element opacity instead of animating `top` and `box-shadow`, and respects reduced motion.',
        language: 'css',
        starterCode: `.card {
  position: relative;
  top: 0;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  transition: top 200ms, box-shadow 200ms;
}
.card:hover {
  top: -6px;
  box-shadow: 0 20px 35px rgba(56, 189, 248, 0.35);
}`,
        hint: 'Animate `transform: translateY(-6px)` on `.card`, put the glowing shadow on `.card::after`, and transition `.card::after { opacity }` inside `@media (prefers-reduced-motion: reduce)` fallback.',
        solutionCode: `.card {
  position: relative;
  transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
}
.card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: 0 20px 35px rgba(56, 189, 248, 0.35);
  opacity: 0;
  transition: opacity 200ms ease-out;
  pointer-events: none;
}
.card:hover {
  transform: translateY(-6px);
}
.card:hover::after {
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .card, .card::after { transition-duration: 0.01ms; }
  .card:hover { transform: none; }
}`
      },
      resources: [
        { title: 'High Performance Browser Animations', creatorOrSource: 'Chrome for Developers (YouTube)', url: 'https://www.youtube.com/results?search_query=high+performance+CSS+animations+compositor', kind: 'youtube' },
        { title: 'CSS Transforms & GPU Acceleration', creatorOrSource: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=Kevin+Powell+CSS+animations+transform+performance', kind: 'youtube' },
        { title: 'Animations and performance — web.dev', creatorOrSource: 'web.dev', url: 'https://web.dev/articles/animations-guide', kind: 'docs' }
      ]
    }
  ]
};
