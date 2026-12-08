import type { RoadmapTrack } from '../../types/roadmap';

export const HTML_TRACK: RoadmapTrack = {
  id: 'html',
  name: 'HTML',
  shortName: 'HTML',
  tagline: 'Document parsing, semantic structure, native forms, ARIA accessibility, and Core Web Vitals.',
  accentColor: '#38BDF8',
  nodes: [
    {
      id: 'html-doc-structure',
      trackId: 'html',
      tier: 'foundations',
      order: 1,
      title: 'Document Structure & Parsing',
      subtitle: 'DOCTYPE, metadata, critical rendering path, and script scheduling',
      required: true,
      estimatedMinutes: 20,
      prerequisites: [],
      summary:
        'Browsers parse HTML incrementally into a DOM tree from top to bottom. Placing <!DOCTYPE html> first locks Standards Mode, while <head> metadata (charset, viewport, preload hints) configures character decoding and layout width before the first paint. Blocking <script> tags without defer or async pause the HTML parser entirely until downloaded and executed.',
      keyPoints: [
        'Declare <meta charset="UTF-8"> within the first 1024 bytes so the parser never restarts.',
        'Use defer on classic scripts or type="module" (deferred by default) to preserve execution order without blocking parsing.',
        'Reserve async for independent third-party scripts like analytics that do not touch the DOM.'
      ],
      codeExample: {
        language: 'html',
        filename: 'index.html',
        code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Production App Shell</title>
    <link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/styles/app.css" />
    <script type="module" src="/src/main.js"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`
      },
      proTip: {
        title: 'Preload Scanner vs. Parser Blocking',
        body: 'Modern browsers run a speculative preload scanner while the main parser is blocked, discovering stylesheets and scripts ahead of time. However, dynamically injecting <script> tags via JavaScript hides them from the preload scanner and hurts Largest Contentful Paint (LCP).'
      },
      skillsChecklist: [
        { id: 'html-doc-1', label: 'Write a valid HTML5 document skeleton with DOCTYPE, lang, charset, and viewport meta' },
        { id: 'html-doc-2', label: 'Explain how classic, defer, async, and type="module" scripts affect HTML parsing' },
        { id: 'html-doc-3', label: 'Use <link rel="preload"> and crossorigin attributes for critical fonts without double-fetching' },
        { id: 'html-doc-4', label: 'Diagnose why render-blocking CSS in <head> delays First Contentful Paint' },
        { id: 'html-doc-5', label: 'Prevent Quirks Mode layout bugs caused by comments or whitespace before DOCTYPE' }
      ],
      definitions: [
        { term: 'DOM (Document Object Model)', definition: 'The live in-memory tree of nodes the browser constructs by tokenizing and parsing HTML bytes.' },
        { term: 'Quirks Mode', definition: 'A legacy browser compatibility mode triggered when <!DOCTYPE html> is missing, causing non-standard box-model sizing.' },
        { term: 'Preload Scanner', definition: 'A lightweight secondary browser parser that scans ahead for asset URLs whenever the main HTML parser is blocked.' },
        { term: 'DOMContentLoaded', definition: 'The browser lifecycle event fired once the HTML is fully parsed and deferred scripts have executed, before images finish downloading.' },
        { term: 'Critical Rendering Path', definition: 'The sequence of steps (DOM -> CSSOM -> Render Tree -> Layout -> Paint) required to turn bytes into pixels.' }
      ],
      quiz: [
        {
          question: 'Which attribute downloads a classic <script> in parallel with HTML parsing and executes it in document order right before DOMContentLoaded?',
          options: ['async', 'defer', 'nomodule', 'blocking="render"'],
          correctIndex: 1,
          explanation: 'defer fetches the script in parallel without pausing HTML parsing and guarantees execution in source order after parsing finishes.'
        },
        {
          question: 'What happens when a browser encounters `<script src="app.js"></script>` inside `<head>` without async or defer?',
          options: [
            'It skips the script until </body> is reached',
            'It pauses HTML parsing until app.js is fetched and executed',
            'It runs app.js inside a Web Worker automatically',
            'It executes app.js only after all images load'
          ],
          correctIndex: 1,
          explanation: 'Synchronous classic scripts block HTML tokenization and DOM construction until the network fetch and JS execution complete.'
        },
        {
          question: 'Look at this `<head>` snippet: `<link rel="preload" href="/font.woff2" as="font" type="font/woff2" />`. Why might the browser download the font TWICE?',
          options: [
            'as="font" is invalid in HTML5',
            'Font preloads require the `crossorigin` attribute even on same-origin requests',
            'type="font/woff2" forces a duplicate fetch',
            'Fonts must be preloaded inside <body>'
          ],
          correctIndex: 1,
          explanation: 'CSS @font-face fetches fonts in anonymous CORS mode. Without `crossorigin` on the preload tag, the credentials mode differs and causes a duplicate download.'
        },
        {
          question: 'Why must `<meta charset="UTF-8">` appear as early as possible inside `<head>`?',
          options: [
            'To enable CSS Grid support',
            'So the parser knows the byte encoding within the first 1024 bytes and does not re-parse the document',
            'To allow Googlebot to execute JavaScript',
            'Because HTML5 ignores charset tags after <title>'
          ],
          correctIndex: 1,
          explanation: 'If the parser encounters non-ASCII characters before seeing charset, it may discard its work and restart parsing from byte 0.'
        }
      ],
      exercise: {
        title: 'Optimize a Parser-Blocking Document Head',
        prompt: 'Refactor this slow HTML shell so it enforces Standards Mode, declares UTF-8 and responsive viewport, preloads the display font properly, and loads app.js + analytics.js without blocking HTML parsing.',
        language: 'html',
        starterCode: `<html>
  <head>
    <title>Slow App</title>
    <script src="/js/analytics.js"></script>
    <script src="/js/app.js"></script>
    <link rel="preload" href="/fonts/sans.woff2" as="font" />
  </head>
  <body>
    <div id="app"></div>
  </body>
</html>`,
        hint: 'Add <!doctype html>, lang="en", <meta charset="UTF-8">, viewport meta, crossorigin on the font preload, async on analytics.js, and defer on app.js.',
        solutionCode: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Fast App</title>
    <link rel="preload" href="/fonts/sans.woff2" as="font" type="font/woff2" crossorigin />
    <script src="/js/analytics.js" async></script>
    <script src="/js/app.js" defer></script>
  </head>
  <body>
    <div id="app"></div>
  </body>
</html>`
      },
      resources: [
        { title: 'HTML in 100 Seconds', creatorOrSource: 'Fireship (YouTube)', url: 'https://www.youtube.com/results?search_query=Fireship+HTML+in+100+Seconds', kind: 'youtube' },
        { title: 'How Browsers Parse HTML & Critical Rendering Path', creatorOrSource: 'Traversy Media / Web Dev (YouTube)', url: 'https://www.youtube.com/results?search_query=critical+rendering+path+html+defer+async', kind: 'youtube' },
        { title: 'Document and website structure — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents', kind: 'docs' }
      ]
    },
    {
      id: 'html-semantic-elements',
      trackId: 'html',
      tier: 'foundations',
      order: 2,
      title: 'Semantic HTML5 Landmarks',
      subtitle: '<main>, <article>, <nav>, <section>, and heading hierarchy',
      required: true,
      estimatedMinutes: 25,
      prerequisites: ['html-doc-structure'],
      summary:
        'Semantic elements encode the structural meaning of content directly into the browser accessibility tree. Screen readers expose <header>, <nav>, <main>, <aside>, and <footer> as navigable landmarks, allowing keyboard and assistive-tech users to jump straight to primary content without tabbing through navigation chrome.',
      keyPoints: [
        'Use exactly one visible <main> landmark per page for the primary document body.',
        'Choose <article> for self-contained, syndicatable units (posts, cards, comments) and <section> for thematic groupings with a heading.',
        'Maintain a strict h1 -> h2 -> h3 heading hierarchy; never skip levels just to resize text.'
      ],
      codeExample: {
        language: 'html',
        filename: 'article-layout.html',
        code: `<body>
  <header>
    <a href="/">DevJournal</a>
    <nav aria-label="Primary">
      <a href="/guides">Guides</a>
      <a href="/benchmarks">Benchmarks</a>
    </nav>
  </header>

  <main id="content">
    <article>
      <header>
        <h1>Understanding Browser Reflow</h1>
        <time datetime="2026-04-12">April 12, 2026</time>
      </header>
      <section aria-labelledby="pipeline-heading">
        <h2 id="pipeline-heading">The Render Pipeline</h2>
        <p>Style calculation precedes layout geometry.</p>
      </section>
    </article>
  </main>

  <aside aria-label="Related guides">
    <h2>Further Reading</h2>
  </aside>
</body>`
      },
      proTip: {
        title: 'Multiple <nav> Elements Need Distinct Labels',
        body: 'When a page has both a primary header <nav> and a footer or pagination <nav>, screen reader landmark menus list them identically unless you differentiate them with aria-label="Primary" and aria-label="Pagination".'
      },
      skillsChecklist: [
        { id: 'html-sem-1', label: 'Structure pages with <header>, <nav>, <main>, <aside>, and <footer> landmarks' },
        { id: 'html-sem-2', label: 'Distinguish when to use <article>, <section>, and plain <div> containers' },
        { id: 'html-sem-3', label: 'Label multiple <nav> or <aside> landmarks uniquely with aria-label' },
        { id: 'html-sem-4', label: 'Maintain sequential h1–h6 document outlines independent of visual font size' },
        { id: 'html-sem-5', label: 'Use machine-readable elements like <time datetime="..."> and <figure>/<figcaption>' }
      ],
      definitions: [
        { term: 'Landmark Region', definition: 'A structural HTML5 section (<main>, <nav>, <header>, <aside>, <footer>) that screen readers expose as quick-jump navigation points.' },
        { term: 'Accessibility Tree', definition: 'A parallel tree built by the browser from the DOM containing semantic roles, names, and states for assistive technologies.' },
        { term: '<article>', definition: 'A self-contained composition (news post, product card, comment) that makes sense if syndicated or viewed on its own.' },
        { term: '<section>', definition: 'A thematic grouping of content, typically introduced by its own heading, that forms part of a larger whole.' },
        { term: 'Skip Link', definition: 'An initially visually-hidden anchor link at the top of <body> allowing keyboard users to jump directly to #main-content.' }
      ],
      quiz: [
        {
          question: 'When should you choose <article> over <section>?',
          options: [
            'Whenever you need a CSS flex container',
            'When the content is self-contained and makes sense syndicated independently',
            'Only for text-heavy blog paragraphs',
            'Whenever the block has no heading'
          ],
          correctIndex: 1,
          explanation: '<article> represents an independent, self-contained composition (a blog post, forum comment, or product card) that remains meaningful on its own.'
        },
        {
          question: 'A developer jumps from `<h1>` straight to `<h4>` because the `<h4>` default font size looks nicer. What is the bug?',
          options: [
            'Browsers refuse to render <h4> without <h2>',
            'Screen reader users navigating by heading level lose structural context and assume content is missing',
            'CSS cannot style <h2> smaller than <h1>',
            'Search engines de-index the page'
          ],
          correctIndex: 1,
          explanation: 'Heading levels communicate document outline hierarchy, not visual size. Always keep h1 -> h2 -> h3 sequential and control font sizes with CSS classes.'
        },
        {
          question: 'How many visible `<main>` landmarks should a standard HTML document have?',
          options: [
            'One per <article>',
            'Exactly one visible <main> landmark per document',
            'Zero if <section> is used',
            'One inside <header> and one inside <body>'
          ],
          correctIndex: 1,
          explanation: 'HTML permits multiple <main> elements only if all others have the `hidden` attribute; only one visible <main> should mark the primary content.'
        },
        {
          question: 'Why add `aria-label="Breadcrumb"` to a secondary `<nav>` element when the page already has a top `<nav>`?',
          options: [
            'Otherwise CSS styles bleed between them',
            'So assistive technologies list distinct landmark names instead of two identical "navigation" entries',
            'HTML5 requires aria-label on every <nav>',
            'It prevents search bots from crawling breadcrumb links'
          ],
          correctIndex: 1,
          explanation: 'Distinct aria-labels let screen reader landmark menus distinguish "Primary navigation" from "Breadcrumb navigation".'
        }
      ],
      exercise: {
        title: 'Refactor Div-Soup Blog Post to Semantic HTML5',
        prompt: 'Replace the generic <div> wrappers in this news page with proper semantic landmarks, heading hierarchy, and a machine-readable publication date.',
        language: 'html',
        starterCode: `<div class="top-bar">
  <div class="nav">
    <a href="/">Home</a>
    <a href="/posts">Posts</a>
  </div>
</div>
<div class="page-body">
  <div class="post">
    <div class="title">CSS Grid Subgrid Guide</div>
    <div class="date">March 4, 2026</div>
    <div class="sub">Why Subgrid Aligns Cards</div>
    <p>Subgrid inherits parent tracks.</p>
  </div>
</div>`,
        hint: 'Use <header>, <nav aria-label="Primary">, <main>, <article>, <h1>, <time datetime="2026-03-04">, and <section> with <h2>.',
        solutionCode: `<header>
  <nav aria-label="Primary">
    <a href="/">Home</a>
    <a href="/posts">Posts</a>
  </nav>
</header>
<main>
  <article>
    <header>
      <h1>CSS Grid Subgrid Guide</h1>
      <time datetime="2026-03-04">March 4, 2026</time>
    </header>
    <section>
      <h2>Why Subgrid Aligns Cards</h2>
      <p>Subgrid inherits parent tracks.</p>
    </section>
  </article>
</main>`
      },
      resources: [
        { title: 'Semantic HTML Explained', creatorOrSource: 'Web Dev Simplified (YouTube)', url: 'https://www.youtube.com/results?search_query=Web+Dev+Simplified+Semantic+HTML', kind: 'youtube' },
        { title: 'HTML Semantics & Accessibility Landmarks', creatorOrSource: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=Kevin+Powell+semantic+HTML+landmarks', kind: 'youtube' },
        { title: 'HTML Elements Reference — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements', kind: 'docs' }
      ]
    },
    {
      id: 'html-forms-validation',
      trackId: 'html',
      tier: 'intermediate',
      order: 3,
      title: 'Forms & Native Validation',
      subtitle: 'Constraint Validation API, inputmodes, and accessible errors',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['html-semantic-elements'],
      summary:
        'HTML5 forms provide built-in client-side validation, virtual keyboard hints (inputmode, autocomplete), and native keyboard submission out of the box. Pairing semantic <label for="..."> associations with the Constraint Validation API (validity, setCustomValidity) lets you combine zero-JS validation rules with custom accessible error UIs.',
      keyPoints: [
        'Every form control needs an explicit <label for="id"> or wrapping <label>—placeholder text disappears on focus and is not a label.',
        'Use inputmode="numeric" or type="email" with autocomplete tokens ("email", "one-time-code") for mobile UX and password managers.',
        'Connect custom error messages to inputs using aria-invalid="true" and aria-describedby pointing to the error message element.'
      ],
      codeExample: {
        language: 'html',
        filename: 'signup-form.html',
        code: `<form id="checkout-form" novalidate>
  <div class="field">
    <label for="work-email">Work email</label>
    <input
      id="work-email"
      name="email"
      type="email"
      autocomplete="email"
      required
      aria-describedby="email-error"
    />
    <p id="email-error" role="status" aria-live="polite"></p>
  </div>

  <div class="field">
    <label for="otp-code">6-digit verification code</label>
    <input
      id="otp-code"
      name="otp"
      type="text"
      inputmode="numeric"
      pattern="[0-9]{6}"
      autocomplete="one-time-code"
      required
    />
  </div>

  <button type="submit">Verify account</button>
</form>`
      },
      proTip: {
        title: 'Never Use type="number" for Credit Cards or OTPs',
        body: 'type="number" strips leading zeros, allows scientific notation ("1e5"), and triggers accidental scroll-wheel increments. Use type="text" paired with inputmode="numeric" and pattern="[0-9]*" instead.'
      },
      skillsChecklist: [
        { id: 'html-form-1', label: 'Associate every <input>, <select>, and <textarea> with a <label for="..."> element' },
        { id: 'html-form-2', label: 'Use inputmode and autocomplete tokens for mobile keyboards and password managers' },
        { id: 'html-form-3', label: 'Group related radio buttons or checkboxes with <fieldset> and <legend>' },
        { id: 'html-form-4', label: 'Query input.validity and call setCustomValidity() via the Constraint Validation API' },
        { id: 'html-form-5', label: 'Bind inline error text with aria-invalid and aria-describedby' }
      ],
      definitions: [
        { term: 'Constraint Validation API', definition: 'Browser DOM API (`checkValidity()`, `validity`, `setCustomValidity()`) for inspecting and customizing HTML5 form validation.' },
        { term: 'inputmode', definition: 'Global attribute hinting which virtual keyboard layout (numeric, decimal, email, tel) mobile devices should display.' },
        { term: 'novalidate', definition: 'Attribute on <form> disabling native browser validation popups so custom JavaScript can render accessible inline errors.' },
        { term: 'aria-describedby', definition: 'ARIA attribute linking an input to supplementary helper or validation error text read after its label.' },
        { term: '<fieldset> / <legend>', definition: 'Semantic container and caption that group related controls (like shipping address or radio choices) for screen readers.' }
      ],
      quiz: [
        {
          question: 'Why should placeholder never replace a <label> element?',
          options: [
            'Placeholders cannot be styled with CSS',
            'Placeholders disappear on typing, have low default contrast, and are not reliably exposed as accessible names',
            'Browsers block form submission without a <label>',
            'Placeholders disable browser autocomplete'
          ],
          correctIndex: 1,
          explanation: 'Placeholders vanish as soon as text is entered, harming memory and accessibility, and do not provide a persistent accessible name.'
        },
        {
          question: 'Why is `<input type="number">` a poor choice for a 6-digit ZIP code or OTP like `042190`?',
          options: [
            'It does not open a numeric keypad on iOS',
            'Numeric parsing can strip leading zeros, permit letters like `e`, and change value on mouse wheel scroll',
            'Browsers refuse to send type="number" in FormData',
            'type="number" disables required validation'
          ],
          correctIndex: 1,
          explanation: 'A ZIP code or OTP is an identifier string, not an arithmetic quantity. Use `type="text" inputmode="numeric" pattern="[0-9]{6}"`.'
        },
        {
          question: 'If you call `input.setCustomValidity("Email already taken")` during validation and never clear it, what happens when the user edits the email and clicks Submit?',
          options: [
            'The browser clears custom validity automatically on input',
            'The input remains invalid forever until `input.setCustomValidity("")` is called',
            'The browser converts it into a warning',
            'FormData omits that field'
          ],
          correctIndex: 1,
          explanation: 'Any non-empty string passed to `setCustomValidity` marks `validity.customError = true` until explicitly reset with an empty string `""`.'
        },
        {
          question: 'Which HTML elements provide an accessible group question label for a set of three radio buttons?',
          options: [
            '<div class="group"> and <h3>',
            '<fieldset> and <legend>',
            '<section> and <label>',
            '<datalist> and <option>'
          ],
          correctIndex: 1,
          explanation: 'Screen readers announce `<legend>` as context before reading each radio option inside `<fieldset>`.'
        }
      ],
      exercise: {
        title: 'Build an Accessible Two-Factor Code Form',
        prompt: 'Complete this form with proper label association, mobile numeric keypad, 6-digit pattern validation, one-time-code autofill, and aria-describedby error linkage.',
        language: 'html',
        starterCode: `<form novalidate>
  <input placeholder="6-digit code" type="number" />
  <p id="otp-err"></p>
  <button>Confirm</button>
</form>`,
        hint: 'Add a <label for="otp">, change type to "text", add inputmode="numeric", pattern="[0-9]{6}", autocomplete="one-time-code", required, and aria-describedby="otp-err".',
        solutionCode: `<form novalidate>
  <label for="otp">Verification code</label>
  <input
    id="otp"
    name="otp"
    type="text"
    inputmode="numeric"
    pattern="[0-9]{6}"
    autocomplete="one-time-code"
    required
    aria-describedby="otp-err"
  />
  <p id="otp-err" role="status" aria-live="polite"></p>
  <button type="submit">Confirm</button>
</form>`
      },
      resources: [
        { title: 'HTML Form Validation & Accessibility', creatorOrSource: 'Web Dev Simplified (YouTube)', url: 'https://www.youtube.com/results?search_query=HTML5+form+validation+constraint+API', kind: 'youtube' },
        { title: 'Better Form UX with inputmode & autocomplete', creatorOrSource: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=html+forms+autocomplete+inputmode+accessibility', kind: 'youtube' },
        { title: 'Client-side form validation — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation', kind: 'docs' }
      ]
    },
    {
      id: 'html-responsive-media',
      trackId: 'html',
      tier: 'intermediate',
      order: 4,
      title: 'Responsive Images & Media',
      subtitle: '<picture>, srcset, sizes, aspect-ratio, and lazy loading',
      required: false,
      estimatedMinutes: 20,
      prerequisites: ['html-doc-structure'],
      summary:
        'Serving a single 3000px JPEG to every device wastes bandwidth and delays LCP. HTML provides srcset and sizes for resolution switching, <picture> for art direction and modern formats (AVIF/WebP), and explicit width/height attributes so the browser reserves layout space before image bytes arrive.',
      keyPoints: [
        'Always include width and height attributes on <img> so the browser computes aspect-ratio and prevents Cumulative Layout Shift (CLS).',
        'Never apply loading="lazy" to above-the-fold hero images; mark your LCP image with fetchpriority="high" instead.',
        'Use decoding="async" for off-screen gallery images to keep main-thread image decoding from blocking scroll.'
      ],
      codeExample: {
        language: 'html',
        filename: 'hero-media.html',
        code: `<picture>
  <source
    type="image/avif"
    srcset="/img/hero-640.avif 640w, /img/hero-1280.avif 1280w, /img/hero-1920.avif 1920w"
    sizes="(max-width: 768px) 100vw, 1200px"
  />
  <img
    src="/img/hero-1280.jpg"
    srcset="/img/hero-640.jpg 640w, /img/hero-1280.jpg 1280w"
    sizes="(max-width: 768px) 100vw, 1200px"
    width="1200"
    height="675"
    alt="Architectural blueprint of distributed microservice nodes"
    fetchpriority="high"
    decoding="sync"
  />
</picture>`
      },
      proTip: {
        title: 'Lazy-Loading Your Hero Destroys LCP',
        body: 'Adding loading="lazy" to an above-the-fold image forces the browser to wait until layout finishes before even starting the image download. Audit LCP elements and ensure fetchpriority="high" with eager loading.'
      },
      skillsChecklist: [
        { id: 'html-med-1', label: 'Write srcset width descriptors (640w, 1280w) paired with accurate sizes media conditions' },
        { id: 'html-med-2', label: 'Use <picture> with <source type="image/avif"> and <source type="image/webp"> fallbacks' },
        { id: 'html-med-3', label: 'Eliminate CLS by declaring intrinsic width and height attributes on every <img>' },
        { id: 'html-med-4', label: 'Configure loading="lazy" for below-the-fold media and fetchpriority="high" for LCP heroes' }
      ],
      definitions: [
        { term: 'srcset', definition: 'Image attribute providing a comma-separated list of candidate URLs paired with pixel width (`w`) or DPR (`x`) descriptors.' },
        { term: 'sizes', definition: 'Image attribute telling the browser what slot width the image will occupy at different viewport conditions before CSS loads.' },
        { term: 'Art Direction', definition: 'Serving differently cropped or composed images per breakpoint using `<picture>` and `<source media="...">`.' },
        { term: 'CLS (Cumulative Layout Shift)', definition: 'A Core Web Vital measuring unexpected visual movement of page content while assets load.' }
      ],
      quiz: [
        {
          question: 'Which attributes on an <img> tag allow the browser to reserve the exact layout space before the image downloads?',
          options: ['srcset and sizes', 'width and height', 'loading="eager" and decoding="async"', 'alt and title'],
          correctIndex: 1,
          explanation: 'Modern browsers compute an intrinsic aspect ratio from width and height attributes, preventing layout jumps.'
        },
        {
          question: 'Why does adding `loading="lazy"` to the main hero banner hurt Core Web Vitals?',
          options: [
            'Lazy images are rendered at lower resolution',
            'The preload scanner skips it and delays fetching the LCP image until layout completes',
            'Lazy loading disables srcset selection',
            'Browsers ignore alt text on lazy images'
          ],
          correctIndex: 1,
          explanation: 'Above-the-fold LCP images must start downloading immediately during initial HTML parsing with eager loading and fetchpriority="high".'
        },
        {
          question: 'When do you need `<picture>` instead of a plain `<img srcset sizes>`?',
          options: [
            'Whenever an image is wider than 1000px',
            'When switching image formats (AVIF -> WebP -> JPEG) or serving distinct crops per screen size (art direction)',
            'Whenever using CSS Grid',
            'Only for decorative SVG icons'
          ],
          correctIndex: 1,
          explanation: '`<img srcset>` handles resolution scaling of the same image; `<picture>` handles format negotiation (`type`) and art direction (`media`).'
        },
        {
          question: 'If `<img src="/a.jpg" srcset="/a-400.jpg 400w, /a-800.jpg 800w" sizes="100vw">` is viewed on a 400px phone with a 2x Retina screen, which file will the browser choose?',
          options: ['/a.jpg', '/a-400.jpg', '/a-800.jpg', 'Both 400 and 800'],
          correctIndex: 2,
          explanation: 'At 100vw on a 400px CSS viewport with 2x DPR, the browser targets 400 * 2 = 800 physical pixels and selects `/a-800.jpg`.'
        }
      ],
      exercise: {
        title: 'Upgrade Hero Image for Modern Formats & Zero CLS',
        prompt: 'Wrap this hero image in <picture> with an AVIF source, responsive 640w/1280w srcset, intrinsic 16:9 dimensions, and high LCP fetch priority.',
        language: 'html',
        starterCode: `<img src="/hero.jpg" loading="lazy" alt="Mountain dashboard" />`,
        hint: 'Remove loading="lazy", add width="1280" height="720", fetchpriority="high", and a <source type="image/avif" srcset="..."> inside <picture>.',
        solutionCode: `<picture>
  <source
    type="image/avif"
    srcset="/hero-640.avif 640w, /hero-1280.avif 1280w"
    sizes="(max-width: 768px) 100vw, 1280px"
  />
  <img
    src="/hero.jpg"
    srcset="/hero-640.jpg 640w, /hero-1280.jpg 1280w"
    sizes="(max-width: 768px) 100vw, 1280px"
    width="1280"
    height="720"
    fetchpriority="high"
    alt="Mountain dashboard"
  />
</picture>`
      },
      resources: [
        { title: 'Responsive Images (srcset, sizes, picture)', creatorOrSource: 'Kevin Powell (YouTube)', url: 'https://www.youtube.com/results?search_query=Kevin+Powell+responsive+images+srcset+picture', kind: 'youtube' },
        { title: 'Optimizing LCP & Image Performance', creatorOrSource: 'Chrome for Developers (YouTube)', url: 'https://www.youtube.com/results?search_query=Chrome+for+Developers+optimize+LCP+images', kind: 'youtube' },
        { title: 'Responsive images — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images', kind: 'docs' }
      ]
    },
    {
      id: 'html-aria-a11y',
      trackId: 'html',
      tier: 'pro-mastery',
      order: 5,
      title: 'ARIA Roles & Keyboard Accessibility',
      subtitle: 'Accessibility tree, live regions, roving tabindex, and focus management',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['html-semantic-elements', 'html-forms-validation'],
      summary:
        'ARIA (Accessible Rich Internet Applications) bridges semantic gaps when building custom widgets like tabs, comboboxes, or dialogs that have no native HTML equivalent. First rule of ARIA: always prefer native <button>, <a href>, and <dialog>—ARIA modifies only the accessibility tree, never browser keyboard behavior or focus.',
      keyPoints: [
        'Use native <button> instead of <div role="button">; native buttons handle Enter, Space, focusability, and disabled states automatically.',
        'Use aria-live="polite" for non-urgent toast/status announcements and aria-live="assertive" sparingly for critical errors.',
        'Implement roving tabindex (tabindex="0" on active item, tabindex="-1" on siblings) inside composite widgets like tab lists.'
      ],
      codeExample: {
        language: 'html',
        filename: 'accessible-tabs.html',
        code: `<div class="tabs-widget">
  <div role="tablist" aria-label="Deployment Environments">
    <button
      role="tab"
      id="tab-prod"
      aria-selected="true"
      aria-controls="panel-prod"
      tabindex="0"
    >
      Production
    </button>
    <button
      role="tab"
      id="tab-staging"
      aria-selected="false"
      aria-controls="panel-staging"
      tabindex="-1"
    >
      Staging
    </button>
  </div>

  <div role="tabpanel" id="panel-prod" aria-labelledby="tab-prod" tabindex="0">
    <p>Live cluster metrics and error budgets.</p>
  </div>
</div>`
      },
      proTip: {
        title: 'Never Put aria-hidden="true" on Focusable Elements',
        body: 'If an element is hidden from the accessibility tree with aria-hidden="true" while still reachable via Tab, keyboard-only screen reader users land on an invisible, silent focus stop. Use the HTML inert attribute to hide subtrees from both focus and assistive tech.'
      },
      skillsChecklist: [
        { id: 'html-aria-1', label: 'Apply the First Rule of ARIA: use native <button>, <a href>, and <dialog> before custom roles' },
        { id: 'html-aria-2', label: 'Implement accessible tablists with role="tablist", role="tab", aria-selected, and roving tabindex' },
        { id: 'html-aria-3', label: 'Announce dynamic UI status changes using aria-live="polite" regions' },
        { id: 'html-aria-4', label: 'Use the HTML `inert` attribute to block focus behind open modal drawers' },
        { id: 'html-aria-5', label: 'Ensure every icon-only button exposes a descriptive accessible name via aria-label' }
      ],
      definitions: [
        { term: 'Roving Tabindex', definition: 'A keyboard navigation pattern where only the active item in a widget has tabindex="0" and Arrow keys move focus across siblings with tabindex="-1".' },
        { term: 'aria-live', definition: 'An ARIA attribute telling screen readers to announce dynamic text updates inside a container (`polite` waits for speech pause; `assertive` interrupts).' },
        { term: 'inert', definition: 'A native HTML boolean attribute that disables clicks, text selection, Tab focus, and accessibility tree exposure for an entire subtree.' },
        { term: 'Accessible Name', definition: 'The short text string computed by the browser (from label, text content, or aria-label) that identifies a control to assistive tech.' },
        { term: 'Focus Trap', definition: 'Keeping keyboard Tab navigation cycling inside an open modal dialog until the user explicitly dismisses it.' }
      ],
      quiz: [
        {
          question: 'What happens if you add role="button" to a <div> without any extra attributes or JavaScript?',
          options: [
            'It automatically becomes focusable via Tab and fires click on Enter/Space',
            'Screen readers announce it as a button, but it cannot receive Tab focus or respond to Enter/Space',
            'The browser converts it into a <button> in the DOM',
            'It submits any enclosing <form> on click'
          ],
          correctIndex: 1,
          explanation: 'ARIA attributes only alter semantics in the accessibility tree—they never add keyboard focusability or event behavior.'
        },
        {
          question: 'Why should an icon-only close button contain `<svg aria-hidden="true">...</svg>` alongside `aria-label="Close modal"` on the `<button>`?',
          options: [
            'Without aria-hidden, the SVG fails to render in Safari',
            'Hiding decorative SVG paths ensures screen readers announce only the clean button label without reading raw path nodes',
            'aria-label only works when SVG has aria-hidden="true"',
            'It improves GPU compositing'
          ],
          correctIndex: 1,
          explanation: 'Marking decorative icons `aria-hidden="true"` keeps the accessibility tree clean and prevents redundant announcements.'
        },
        {
          question: 'Which native HTML attribute prevents keyboard Tab focus from reaching background page content while a drawer is open?',
          options: ['aria-hidden="true"', 'disabled', 'inert', 'tabindex="0"'],
          correctIndex: 2,
          explanation: 'Unlike aria-hidden (which only hides from screen readers), `inert` removes elements from both tab order and pointer events.'
        },
        {
          question: 'What is the purpose of `tabindex="-1"` on inactive tabs in a roving-tabindex tablist?',
          options: [
            'It removes the element from sequential Tab order while still allowing JavaScript `.focus()` on Arrow key press',
            'It disables the button permanently',
            'It hides the element from screen readers',
            'It places the element first in Tab order'
          ],
          correctIndex: 0,
          explanation: 'tabindex="-1" skips the element during Tab presses so users tab through the widget in one stop, while Arrow handlers can still call `.focus()` on it.'
        }
      ],
      exercise: {
        title: 'Fix an Inaccessible Custom Accordion Toggle',
        prompt: 'Convert this inaccessible div-based accordion header into a valid keyboard-accessible button wired with aria-expanded and aria-controls.',
        language: 'html',
        starterCode: `<div class="acc-item">
  <div class="acc-trigger" onclick="toggle()">Billing FAQ</div>
  <div id="billing-panel" hidden>Invoices are sent monthly.</div>
</div>`,
        hint: 'Replace the trigger <div> with <button type="button" aria-expanded="false" aria-controls="billing-panel"> and wrap it in a heading if needed.',
        solutionCode: `<div class="acc-item">
  <h3>
    <button
      type="button"
      aria-expanded="false"
      aria-controls="billing-panel"
    >
      Billing FAQ
    </button>
  </h3>
  <div id="billing-panel" role="region" hidden>
    Invoices are sent monthly.
  </div>
</div>`
      },
      resources: [
        { title: 'ARIA & Accessibility Fundamentals', creatorOrSource: 'Web Dev Simplified / Traversy (YouTube)', url: 'https://www.youtube.com/results?search_query=web+accessibility+ARIA+roving+tabindex', kind: 'youtube' },
        { title: 'Screen Reader Testing & Semantic Landmarks', creatorOrSource: 'Google Chrome Developers (YouTube)', url: 'https://www.youtube.com/results?search_query=Chrome+for+Developers+A11ycasts+ARIA', kind: 'youtube' },
        { title: 'WAI-ARIA Authoring Practices Guide', creatorOrSource: 'W3C WAI', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/', kind: 'docs' }
      ]
    },
    {
      id: 'html-seo-cwv',
      trackId: 'html',
      tier: 'pro-mastery',
      order: 6,
      title: 'SEO, Metadata & Core Web Vitals',
      subtitle: 'LCP, CLS, INP, canonical links, OpenGraph, and JSON-LD',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['html-doc-structure', 'html-responsive-media'],
      summary:
        'HTML metadata directly governs search indexing, link previews, and Core Web Vitals (LCP <= 2.5s, CLS <= 0.1, INP <= 200ms). Canonical tags prevent duplicate-content penalties, JSON-LD structured data enables rich search results, and resource hints (preconnect, preload) trim network round-trips on critical assets.',
      keyPoints: [
        'Specify <link rel="canonical" href="..."> on every indexable route to consolidate ranking signals across query-param variants.',
        'Embed Schema.org JSON-LD inside <script type="application/ld+json"> for structured search snippets without polluting visible DOM.',
        'Monitor INP (Interaction to Next Paint) alongside LCP and CLS—long synchronous HTML/JS tasks delay interaction paint.'
      ],
      codeExample: {
        language: 'html',
        filename: 'seo-head.html',
        code: `<head>
  <title>Distributed Caching Patterns | Engineering Field Guide</title>
  <meta name="description" content="Practical guide to cache stampedes, write-through strategies, and Redis eviction policies." />
  <link rel="canonical" href="https://example.dev/guides/distributed-caching" />

  <meta property="og:type" content="article" />
  <meta property="og:title" content="Distributed Caching Patterns" />
  <meta property="og:description" content="Prevent cache stampedes and tune TTL jitter." />
  <meta property="og:image" content="https://example.dev/og/caching.png" />

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Distributed Caching Patterns",
    "datePublished": "2026-03-15"
  }
  </script>
</head>`
      },
      proTip: {
        title: 'Limit <link rel="preconnect"> to 2–3 Critical Origins',
        body: 'Each preconnect opens a TCP + TLS socket immediately, competing for bandwidth and CPU during page startup. Overusing preconnect slows down your primary HTML and CSS fetch.'
      },
      skillsChecklist: [
        { id: 'html-seo-1', label: 'Write unique <title>, <meta name="description">, and canonical URLs per route' },
        { id: 'html-seo-2', label: 'Configure OpenGraph (og:*) and Twitter card tags for clean social previews' },
        { id: 'html-seo-3', label: 'Author Schema.org structured data using <script type="application/ld+json">' },
        { id: 'html-seo-4', label: 'Explain target thresholds and causes for LCP, CLS, and INP' },
        { id: 'html-seo-5', label: 'Apply preconnect and dns-prefetch selectively for third-party APIs or font CDNs' }
      ],
      definitions: [
        { term: 'LCP (Largest Contentful Paint)', definition: 'Core Web Vital measuring how quickly the largest above-the-fold image or text block renders (target <= 2.5s).' },
        { term: 'INP (Interaction to Next Paint)', definition: 'Core Web Vital measuring worst-case latency from user tap/click/keypress to the next visual frame (target <= 200ms).' },
        { term: 'Canonical URL', definition: 'A `<link rel="canonical">` tag telling crawlers which authoritative URL represents duplicate or parameterized pages.' },
        { term: 'JSON-LD', definition: 'JSON for Linking Data—embedded Schema.org metadata enabling rich search cards without altering visible markup.' },
        { term: 'OpenGraph', definition: 'Meta tag protocol (`og:title`, `og:image`, `og:description`) controlling how shared links preview across messaging and social apps.' }
      ],
      quiz: [
        {
          question: 'Which Core Web Vital measures responsiveness across all user clicks, taps, and key presses during a page lifecycle?',
          options: [
            'LCP (Largest Contentful Paint)',
            'CLS (Cumulative Layout Shift)',
            'INP (Interaction to Next Paint)',
            'TTFB (Time to First Byte)'
          ],
          correctIndex: 2,
          explanation: 'INP replaced FID to measure end-to-end latency from user interaction through JS event callbacks to the next painted frame.'
        },
        {
          question: 'Why add `<link rel="canonical" href="https://shop.dev/shoes/runner">` on a page visited via `?utm_source=newsletter&sort=price`?',
          options: [
            'It redirects the user automatically',
            'It tells search engines to consolidate ranking authority onto the clean URL instead of indexing duplicates',
            'It prevents browsers from caching query strings',
            'It enables HTTPS HSTS'
          ],
          correctIndex: 1,
          explanation: 'Canonical tags unify SEO authority across tracking parameters or duplicate route aliases.'
        },
        {
          question: 'Why can adding 10 `<link rel="preconnect">` tags actually degrade page load speed?',
          options: [
            'Browsers throw a CSP error after 3 preconnects',
            'Opening unused TCP+TLS sockets saturates early connection bandwidth and CPU needed for critical HTML/CSS',
            'Preconnect blocks HTML parsing synchronously',
            'Preconnect disables HTTP/2 multiplexing'
          ],
          correctIndex: 1,
          explanation: 'TCP+TLS handshakes compete with critical first-party assets; reserve preconnect for 2–3 high-priority origins.'
        },
        {
          question: 'Where should Schema.org JSON-LD structured data be placed without affecting page layout?',
          options: [
            'Inside `<meta name="json-ld">`',
            'Inside `<script type="application/ld+json">`',
            'Inside an HTML comment `<!-- -->`',
            'Inside `<style type="application/json">` '
          ],
          correctIndex: 1,
          explanation: '`<script type="application/ld+json">` is parsed by search crawlers as data while the browser skips executing or rendering it.'
        }
      ],
      exercise: {
        title: 'Add Canonical, OpenGraph & JSON-LD Metadata',
        prompt: 'Complete this blog post <head> with a canonical URL, OpenGraph preview tags, and a TechArticle JSON-LD block.',
        language: 'html',
        starterCode: `<head>
  <title>Zero-Downtime Migrations</title>
  <meta name="description" content="Expand-and-contract SQL schema changes." />
</head>`,
        hint: 'Add <link rel="canonical">, og:title/og:type/og:image, and <script type="application/ld+json"> with @context and @type.',
        solutionCode: `<head>
  <title>Zero-Downtime Migrations</title>
  <meta name="description" content="Expand-and-contract SQL schema changes." />
  <link rel="canonical" href="https://example.dev/posts/zero-downtime-migrations" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="Zero-Downtime Migrations" />
  <meta property="og:image" content="https://example.dev/og/migrations.png" />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Zero-Downtime Migrations"
  }
  </script>
</head>`
      },
      resources: [
        { title: 'Core Web Vitals Explained (LCP, CLS, INP)', creatorOrSource: 'Fireship / Chrome Developers (YouTube)', url: 'https://www.youtube.com/results?search_query=Core+Web+Vitals+LCP+CLS+INP+explained', kind: 'youtube' },
        { title: 'Technical SEO & Structured Data for Developers', creatorOrSource: 'Google Search Central (YouTube)', url: 'https://www.youtube.com/results?search_query=Google+Search+Central+JSON-LD+canonical+SEO', kind: 'youtube' },
        { title: 'Web Vitals Overview — web.dev', creatorOrSource: 'web.dev', url: 'https://web.dev/articles/vitals', kind: 'docs' }
      ]
    }
  ]
};
