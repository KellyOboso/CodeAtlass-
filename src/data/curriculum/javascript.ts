import type { RoadmapTrack } from '../../types/roadmap';

export const JAVASCRIPT_TRACK: RoadmapTrack = {
  id: 'javascript',
  name: 'JavaScript',
  shortName: 'JavaScript',
  tagline: 'ES6+ idioms, lexical closures, DOM delegation, prototypes, the Event Loop, and TypeScript.',
  accentColor: '#FBBF24',
  nodes: [
    {
      id: 'js-es6-arrays',
      trackId: 'javascript',
      tier: 'foundations',
      order: 1,
      title: 'ES6+ & Functional Array Patterns',
      subtitle: 'Destructuring, optional chaining, map/filter/reduce, and Object.groupBy',
      required: true,
      estimatedMinutes: 25,
      prerequisites: [],
      summary:
        'Modern JavaScript favors immutable data transformations, concise destructuring, nullish coalescing (??), and declarative array methods over imperative mutation loops. Using pure transforms avoids shared-reference bugs in React state and makes business logic trivial to test.',
      keyPoints: [
        'Use ?? (nullish coalescing) instead of || when 0, false, or "" are valid values.',
        'Prefer toSorted(), toReversed(), and with() over sort()/reverse() when you must not mutate the original array.',
        'Use Set and Map for O(1) membership checks and non-string keys instead of nested Array.includes() scans.'
      ],
      codeExample: {
        language: 'javascript',
        filename: 'data-pipeline.js',
        code: `const orders = [
  { id: 'ord_1', tier: 'pro', amountCents: 4900, paid: true },
  { id: 'ord_2', tier: 'free', amountCents: 0, paid: true },
  { id: 'ord_3', tier: 'pro', amountCents: 9900, paid: false },
];

const paidRevenueByTier = orders
  .filter(({ paid }) => paid)
  .reduce((acc, { tier, amountCents }) => {
    acc[tier] = (acc[tier] ?? 0) + amountCents;
    return acc;
  }, {});

const sortedIds = orders
  .toSorted((a, b) => b.amountCents - a.amountCents)
  .map((order) => order.id);`
      },
      proTip: {
        title: 'Array.prototype.sort Mutates In Place',
        body: 'Calling items.sort() directly on React state or props mutates the underlying array reference and silently skips re-renders. Always clone first ([...items].sort()) or use ES2023 items.toSorted().'
      },
      skillsChecklist: [
        { id: 'js-es6-1', label: 'Destructure nested objects and arrays cleanly with default fallback values' },
        { id: 'js-es6-2', label: 'Use `??` and `?.` safely without swallowing valid falsy numbers like `0`' },
        { id: 'js-es6-3', label: 'Transform collections immutably with `map`, `filter`, `reduce`, and `toSorted()`' },
        { id: 'js-es6-4', label: 'Replace quadratic nested `.includes()` loops with `Set` or `Map` O(1) lookups' }
      ],
      definitions: [
        { term: 'Nullish Coalescing (??)', definition: 'Operator returning the right-hand fallback ONLY when the left operand is `null` or `undefined` (preserving `0`, `false`, and `""`).' },
        { term: 'Immutability', definition: 'Creating new transformed objects/arrays instead of mutating existing references in place, preventing stale UI bugs.' },
        { term: 'toSorted() / toReversed()', definition: 'ES2023 non-mutating array methods that return a new sorted/reversed copy instead of altering the source array.' },
        { term: 'Destructuring', definition: 'Syntax extracting properties from objects or positions from arrays directly into local bindings.' }
      ],
      quiz: [
        {
          question: 'What does `const retries = config.retries ?? 3;` evaluate to when `config.retries` is `0`?',
          options: ['3', '0', 'undefined', 'Throws a TypeError'],
          correctIndex: 1,
          explanation: '`??` only falls back on null or undefined, preserving valid falsy values like 0.'
        },
        {
          question: 'What does `[10, 2, 1].sort()` return in JavaScript if you omit a comparator?',
          options: ['[1, 2, 10]', '[1, 10, 2]', '[10, 2, 1]', 'Throws a TypeError'],
          correctIndex: 1,
          explanation: 'Default `Array.prototype.sort()` converts elements to UTF-16 strings ("1", "10", "2") and mutates the array in place.'
        },
        {
          question: 'What is the output of `const a = [1, 2]; const b = a.toSorted((x, y) => y - x); console.log(a[0], b[0]);`?',
          options: ['2 2', '1 2', '2 1', '1 1'],
          correctIndex: 1,
          explanation: '`toSorted()` returns a fresh sorted array `[2, 1]` while leaving `a` intact as `[1, 2]`.'
        },
        {
          question: 'You need to check whether each of 50,000 log userIds exists in a blocklist of 10,000 IDs. Which approach avoids O(N*M) slowdown?',
          options: [
            'Call `blocklist.includes(id)` inside `logs.filter`',
            'Convert blocklist into `new Set(blocklist)` once and call `blockedSet.has(id)`',
            'Use `blocklist.find()`',
            'Sort both arrays inside the filter'
          ],
          correctIndex: 1,
          explanation: '`Set.prototype.has()` runs in O(1) average time, cutting total work from 500 million comparisons to 50,000.'
        }
      ],
      exercise: {
        title: 'Immutable Revenue Aggregation Without Mutation',
        prompt: 'Write `summarizeActive(users)` that filters `active === true`, sorts descending by `spend` WITHOUT mutating the input array, and returns `{ totalSpend, topUserIds }`.',
        language: 'javascript',
        starterCode: `export function summarizeActive(users) {
  // Return { totalSpend: number, topUserIds: string[] }
}`,
        hint: 'Chain `.filter(u => u.active)` with `.toSorted((a, b) => b.spend - a.spend)` and `.reduce(...)`.',
        solutionCode: `export function summarizeActive(users) {
  const sorted = users
    .filter((u) => u.active)
    .toSorted((a, b) => b.spend - a.spend);

  const totalSpend = sorted.reduce((sum, u) => sum + (u.spend ?? 0), 0);
  const topUserIds = sorted.map((u) => u.id);
  return { totalSpend, topUserIds };
}`
      },
      resources: [
        { title: 'JavaScript Array Methods & Functional Patterns', creatorOrSource: 'Fireship / Web Dev Simplified (YouTube)', url: 'https://www.youtube.com/results?search_query=JavaScript+map+filter+reduce+array+methods', kind: 'youtube' },
        { title: 'Modern ES2023+ Features You Should Use', creatorOrSource: 'Web Dev Simplified (YouTube)', url: 'https://www.youtube.com/results?search_query=modern+JavaScript+toSorted+nullish+coalescing', kind: 'youtube' },
        { title: 'Array — MDN Web Docs', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array', kind: 'docs' }
      ]
    },
    {
      id: 'js-closures-scope',
      trackId: 'javascript',
      tier: 'foundations',
      order: 2,
      title: 'Closures & Lexical Scope',
      subtitle: 'Execution contexts, scope chains, encapsulation, and stale closures',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['js-es6-arrays'],
      summary:
        'A closure is formed whenever a function retains access to variables from its lexical (creation-time) outer scope even after that outer function has returned. Closures power private module state, memoization, debouncing, and React hooks—and also explain why stale state bugs happen when callbacks capture outdated snapshots.',
      keyPoints: [
        'JavaScript uses lexical (static) scoping: variable lookup follows where the function was written, not where it is called.',
        'const and let are block-scoped (with a Temporal Dead Zone before initialization), whereas var is function-scoped and hoisted.',
        'In React hooks, stale closures occur when an effect or timer captures an older render’s state because dependencies were omitted.'
      ],
      codeExample: {
        language: 'javascript',
        filename: 'rate-limiter.js',
        code: `export function createRateLimiter(limit, windowMs) {
  // Private state preserved across calls via closure
  const timestamps = [];

  return function allowRequest(now = Date.now()) {
    while (timestamps.length > 0 && now - timestamps[0] >= windowMs) {
      timestamps.shift();
    }
    if (timestamps.length >= limit) {
      return false;
    }
    timestamps.push(now);
    return true;
  };
}

const allow = createRateLimiter(3, 1000);
allow(); // true`
      },
      proTip: {
        title: 'Closures Capture Bindings, Not Values',
        body: 'In classic `for (var i = 0; i < 3; i++)` loops, all callbacks share one function-scoped `i` binding and log 3. Switching `var` to `let` creates a fresh lexical binding per iteration.'
      },
      skillsChecklist: [
        { id: 'js-clo-1', label: 'Trace variable resolution across nested lexical environment records' },
        { id: 'js-clo-2', label: 'Build encapsulated factories, memoizers, and debounce helpers with closures' },
        { id: 'js-clo-3', label: 'Explain Temporal Dead Zone (TDZ) differences between `let`/`const` and `var`' },
        { id: 'js-clo-4', label: 'Diagnose and fix stale closure bugs inside `setInterval` or React `useEffect`' }
      ],
      definitions: [
        { term: 'Closure', definition: 'A function bundled together with references to its surrounding lexical environment, preserving outer bindings after the outer call returns.' },
        { term: 'Lexical Scope', definition: 'Static scoping rule where variable visibility is determined by physical placement in source code rather than runtime call stack.' },
        { term: 'Temporal Dead Zone (TDZ)', definition: 'The region from the start of a block until a `let` or `const` declaration is evaluated, throwing ReferenceError if accessed early.' },
        { term: 'Stale Closure', definition: 'A callback holding onto an outdated variable snapshot from an earlier render or loop iteration instead of reading the latest value.' }
      ],
      quiz: [
        {
          question: 'Why does an inner function still access outer variables after the outer function finishes executing?',
          options: [
            'The variables are copied onto the global window object',
            'The inner function holds a live reference to its lexical environment record, preventing garbage collection',
            'JavaScript automatically serializes outer variables to JSON',
            'Only arrow functions retain outer variables'
          ],
          correctIndex: 1,
          explanation: 'Reachable closures keep their referenced outer lexical environment alive on the heap.'
        },
        {
          question: 'What does this log? `for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }`',
          options: ['0, 1, 2', '3, 3, 3', '0, 0, 0', 'undefined, undefined, undefined'],
          correctIndex: 1,
          explanation: '`var` is function-scoped, so all three callbacks close over the same `i` variable, which equals `3` when timers run.'
        },
        {
          question: 'What does this log? `let x = 10; function show() { console.log(x); } function run() { let x = 99; show(); } run();`',
          options: ['99', '10', 'undefined', 'ReferenceError'],
          correctIndex: 1,
          explanation: 'Because JS uses lexical scope, `show()` looks up `x` where `show` was defined (`10`), not where `show` was called (`99`).'
        },
        {
          question: 'In React, `useEffect(() => { const id = setInterval(() => setCount(count + 1), 1000); return () => clearInterval(id); }, []);` stalls at `1`. Why?',
          options: [
            'setInterval runs only once in React 19',
            'The interval callback closes over the initial render’s `count` (0) forever; use functional `setCount(c => c + 1)`',
            'clearInterval cancels the state update',
            'useEffect cannot update numbers'
          ],
          correctIndex: 1,
          explanation: 'With an empty dependency array, the callback captures `count = 0` in a stale closure; `setCount(c => c + 1)` reads the latest queued state.'
        }
      ],
      exercise: {
        title: 'Implement a Once-Only Initializer With Closure State',
        prompt: 'Write `once(fn)` that accepts a function `fn`, invokes it at most once (forwarding arguments), and caches/returns that first result on every subsequent call.',
        language: 'javascript',
        starterCode: `export function once(fn) {
  // Track whether fn has already run and store its result
}`,
        hint: 'Store `let called = false; let result;` inside `once` and check `if (!called)` inside the returned wrapper.',
        solutionCode: `export function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}`
      },
      resources: [
        { title: 'Closures in JavaScript Explained', creatorOrSource: 'Web Dev Simplified (YouTube)', url: 'https://www.youtube.com/results?search_query=Web+Dev+Simplified+closures+JavaScript', kind: 'youtube' },
        { title: 'Lexical Scope, Hoisting & TDZ', creatorOrSource: 'Fireship / Akshay Saini (YouTube)', url: 'https://www.youtube.com/results?search_query=JavaScript+closures+lexical+scope+TDZ', kind: 'youtube' },
        { title: 'Closures — MDN Web Docs', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures', kind: 'docs' }
      ]
    },
    {
      id: 'js-dom-delegation',
      trackId: 'javascript',
      tier: 'intermediate',
      order: 3,
      title: 'DOM & Event Delegation',
      subtitle: 'Capture/bubble phases, target vs. currentTarget, and AbortController',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['js-closures-scope'],
      summary:
        'Events travel down from window to the target (Capture phase) and back up (Bubble phase). Event delegation leverages bubbling to attach a single listener on a parent container instead of hundreds of child nodes, lowering memory overhead and automatically handling dynamically added elements.',
      keyPoints: [
        'Use event.target.closest("[data-action]") to find the interactive element even if the user clicks an SVG icon inside a button.',
        'Distinguish event.target (deepest clicked element) from event.currentTarget (the element with the listener attached).',
        'Pass { signal: controller.signal } to addEventListener to tear down groups of listeners cleanly in one controller.abort() call.'
      ],
      codeExample: {
        language: 'javascript',
        filename: 'delegated-list.js',
        code: `const listEl = document.querySelector('#task-list');
const controller = new AbortController();

listEl.addEventListener(
  'click',
  (event) => {
    const deleteBtn = event.target.closest('button[data-delete-id]');
    if (!deleteBtn || !event.currentTarget.contains(deleteBtn)) return;

    const taskId = deleteBtn.dataset.deleteId;
    deleteTask(taskId);
  },
  { signal: controller.signal }
);

// Clean up all listeners bound to this signal on unmount:
// controller.abort();`
      },
      proTip: {
        title: 'focus and blur Do Not Bubble',
        body: 'If you need event delegation for input focus or blur states on a form container, listen for focusin and focusout instead—they bubble just like click and keydown.'
      },
      skillsChecklist: [
        { id: 'js-dom-1', label: 'Trace DOM event propagation across Capture, Target, and Bubble phases' },
        { id: 'js-dom-2', label: 'Implement delegated handlers using `event.target.closest(...)` safely' },
        { id: 'js-dom-3', label: 'Differentiate `event.target` vs. `event.currentTarget` and `stopPropagation` vs. `preventDefault`' },
        { id: 'js-dom-4', label: 'Tear down multiple event listeners cleanly using `AbortController` signals' }
      ],
      definitions: [
        { term: 'Event Delegation', definition: 'Attaching a single event listener to a common ancestor instead of individual child elements by relying on event bubbling.' },
        { term: 'event.target', definition: 'The deepest DOM node on which the event originally occurred (e.g., an SVG path inside a button).' },
        { term: 'event.currentTarget', definition: 'The DOM element to which the currently executing event listener was attached.' },
        { term: 'AbortController', definition: 'Web API whose `.signal` can be passed to `addEventListener` and `fetch` to cancel or unbind listeners in one call.' }
      ],
      quiz: [
        {
          question: 'When a user clicks an <svg> icon nested inside a <button>, what is event.target vs. event.currentTarget for a listener attached to the <button>?',
          options: [
            'Both are the <button>',
            'target is the <svg> (or its child path), while currentTarget is the <button>',
            'target is the <button>, while currentTarget is document',
            'SVG elements cannot be event targets'
          ],
          correctIndex: 1,
          explanation: '`event.target` is the innermost clicked node; `event.currentTarget` is the element holding the handler.'
        },
        {
          question: 'Why does delegated `form.addEventListener("focus", handler)` fail to fire when a user tabs into an `<input>` inside the form?',
          options: [
            'Forms cannot receive focus events',
            '`focus` and `blur` do not bubble; use `focusin` and `focusout` (or `{ capture: true }`) for delegation',
            'Tabbing only fires keydown',
            'Inputs call stopPropagation by default'
          ],
          correctIndex: 1,
          explanation: '`focus` does not bubble up the DOM tree, whereas `focusin` and `focusout` bubble natively.'
        },
        {
          question: 'What does `event.stopPropagation()` do that `event.preventDefault()` does NOT?',
          options: [
            'Cancels link navigation or form submit',
            'Stops the event from bubbling to ancestor listeners while still allowing default browser actions',
            'Removes the listener from the DOM',
            'Prevents future clicks on that element'
          ],
          correctIndex: 1,
          explanation: '`preventDefault()` cancels native browser behavior (like form submission); `stopPropagation()` stops DOM tree travel.'
        },
        {
          question: 'How can you unbind five different `window` and `document` listeners without keeping five separate function references?',
          options: [
            'Call `window.removeAllListeners()`',
            'Pass `{ signal: controller.signal }` to each `addEventListener` and call `controller.abort()`',
            'Wrap each listener in a Promise',
            'Set `window.onclick = null`'
          ],
          correctIndex: 1,
          explanation: 'AbortSignal unregisters every attached listener sharing that signal in one `controller.abort()` call.'
        }
      ],
      exercise: {
        title: 'Delegated Action Toolbar With AbortController Cleanup',
        prompt: 'Attach a single click listener to `toolbar` that reads `data-action` from any clicked button (even if an inner icon span is clicked) and calls `onAction(action)`, returning a cleanup function.',
        language: 'javascript',
        starterCode: `export function bindToolbar(toolbar, onAction) {
  // Return a cleanup function that removes the listener
}`,
        hint: 'Create `const ac = new AbortController();`, use `e.target.closest("button[data-action]")`, verify `toolbar.contains(btn)`, and return `() => ac.abort()`.',
        solutionCode: `export function bindToolbar(toolbar, onAction) {
  const controller = new AbortController();

  toolbar.addEventListener(
    'click',
    (event) => {
      const btn = event.target.closest('button[data-action]');
      if (!btn || !toolbar.contains(btn)) return;
      onAction(btn.dataset.action);
    },
    { signal: controller.signal }
  );

  return () => controller.abort();
}`
      },
      resources: [
        { title: 'JavaScript Event Bubbling, Capturing & Delegation', creatorOrSource: 'Web Dev Simplified (YouTube)', url: 'https://www.youtube.com/results?search_query=Web+Dev+Simplified+event+delegation+bubbling', kind: 'youtube' },
        { title: 'AbortController for Event Listeners & Fetch', creatorOrSource: 'Matt Pocock / Web Dev (YouTube)', url: 'https://www.youtube.com/results?search_query=JavaScript+AbortController+addEventListener', kind: 'youtube' },
        { title: 'EventTarget.addEventListener() — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener', kind: 'docs' }
      ]
    },
    {
      id: 'js-prototypes-this',
      trackId: 'javascript',
      tier: 'intermediate',
      order: 4,
      title: 'Prototypes, Classes & this Binding',
      subtitle: '[[Prototype]] chain, call/apply/bind, new, and lexical arrow this',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['js-closures-scope'],
      summary:
        'JavaScript objects delegate missing property lookups along an internal [[Prototype]] chain. Unlike lexical scope, a regular function’s `this` value is determined dynamically at call time (method call, explicit bind, new constructor, or undefined in strict standalone calls), whereas arrow functions inherit `this` lexically from their enclosing scope.',
      keyPoints: [
        'ES6 class syntax is clean syntactic sugar over prototype delegation and constructor functions.',
        'Detaching a method (`const fn = obj.save; fn();`) loses its `this` binding unless wrapped in an arrow or `.bind(obj)`.',
        'Precedence order for `this`: new binding > explicit call/apply/bind > implicit object method > default (undefined in strict mode).'
      ],
      codeExample: {
        language: 'javascript',
        filename: 'prototype-this.js',
        code: `class ConnectionPool {
  #active = 0;

  constructor(maxSize) {
    this.maxSize = maxSize;
  }

  acquire() {
    if (this.#active >= this.maxSize) {
      throw new Error('Pool exhausted');
    }
    this.#active += 1;
    // Arrow function preserves ConnectionPool instance as \`this\`
    return () => {
      this.#active = Math.max(0, this.#active - 1);
    };
  }
}

const pool = new ConnectionPool(4);
const release = pool.acquire();
release();`
      },
      proTip: {
        title: 'Never Use Arrow Functions for Object Prototype Methods',
        body: 'Defining methods as arrow fields (`handleClick = () => {}`) allocates a new closure on every single class instance instead of sharing one method on Class.prototype. Use prototype methods unless you explicitly need a pre-bound callback.'
      },
      skillsChecklist: [
        { id: 'js-proto-1', label: 'Trace property lookups up the `[[Prototype]]` chain to `Object.prototype` and `null`' },
        { id: 'js-proto-2', label: 'Predict `this` across method calls, `call`/`apply`/`bind`, `new`, and arrow functions' },
        { id: 'js-proto-3', label: 'Use ES2022 private class fields (`#count`) for true runtime encapsulation' },
        { id: 'js-proto-4', label: 'Fix detached callback `this` loss without bloating instance memory unnecessarily' }
      ],
      definitions: [
        { term: '[[Prototype]] Chain', definition: 'Internal link from an object to its fallback prototype object searched sequentially when a property is missing.' },
        { term: 'Dynamic `this`', definition: 'Execution-time receiver binding determined by how a non-arrow function is invoked (call site).' },
        { term: 'Lexical `this`', definition: 'Arrow function behavior where `this` is captured permanently from the enclosing scope at creation time.' },
        { term: 'Private Class Field (#)', definition: 'Syntax enforcing hard encapsulation on class properties so external code cannot read or mutate `#field`.' }
      ],
      quiz: [
        {
          question: 'In strict mode (and ES modules), what is `this` inside a detached method called directly as `const fn = service.fetch; fn();`?',
          options: ['The service object', 'globalThis / window', 'undefined', 'null'],
          correctIndex: 2,
          explanation: 'Detaching a method removes the receiver object; in strict mode, standalone invocation sets `this` to `undefined`.'
        },
        {
          question: 'What does `const obj = { id: 7, getId: () => this.id }; obj.getId();` evaluate to inside an ES module?',
          options: ['7', 'Throws TypeError (reading `id` of `undefined`)', 'Returns obj', 'Returns "obj"'],
          correctIndex: 1,
          explanation: 'Arrow functions do not bind `this` to `obj`; they inherit module-level `this` (`undefined`), throwing on `undefined.id`.'
        },
        {
          question: 'What are the exact 4 steps JavaScript performs when executing `new User("Ada")`?',
          options: [
            'Runs User as a normal function and mutates globalThis',
            'Creates an object linked to User.prototype, binds `this` to it, runs constructor body, and returns the object (unless constructor returns an object)',
            'Clones User.prototype deeply',
            'Converts User into a Proxy'
          ],
          correctIndex: 1,
          explanation: '`new` allocates a fresh object whose `[[Prototype]]` is `User.prototype` and executes the constructor with `this` bound to it.'
        },
        {
          question: 'What does `fn.bind(a).bind(b)()` use as `this`?',
          options: ['b', 'a — `.bind()` locks `this` permanently on the first bind', 'undefined', 'Throws an error'],
          correctIndex: 1,
          explanation: 'Hard binding via `.bind()` cannot be overridden by subsequent `.bind()`, `.call()`, or `.apply()` calls.'
        }
      ],
      exercise: {
        title: 'Fix Detached Method `this` Loss in a Timer',
        prompt: 'In `startHeartbeat`, `setInterval(this.ping, 1000)` loses `this` and fails to increment `#beats`. Fix `startHeartbeat` cleanly and expose `getBeats()`.',
        language: 'javascript',
        starterCode: `export class Monitor {
  #beats = 0;
  ping() {
    this.#beats += 1;
  }
  startHeartbeat() {
    return setInterval(this.ping, 1000);
  }
  getBeats() {
    return this.#beats;
  }
}`,
        hint: 'Pass an arrow callback `() => this.ping()` to `setInterval` so `this` stays bound to the Monitor instance.',
        solutionCode: `export class Monitor {
  #beats = 0;
  ping() {
    this.#beats += 1;
  }
  startHeartbeat() {
    return setInterval(() => this.ping(), 1000);
  }
  getBeats() {
    return this.#beats;
  }
}`
      },
      resources: [
        { title: 'JavaScript Prototypes & `this` Demystified', creatorOrSource: 'ColorCode / Fireship (YouTube)', url: 'https://www.youtube.com/results?search_query=JavaScript+prototypes+this+keyword+explained', kind: 'youtube' },
        { title: 'Object Prototypes & Classes Deep Dive', creatorOrSource: 'Web Dev Simplified (YouTube)', url: 'https://www.youtube.com/results?search_query=JavaScript+classes+prototypes+call+apply+bind', kind: 'youtube' },
        { title: 'Inheritance and the prototype chain — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain', kind: 'docs' }
      ]
    },
    {
      id: 'js-async-fetch',
      trackId: 'javascript',
      tier: 'intermediate',
      order: 5,
      title: 'Async/Await, Fetch API & Resilience',
      subtitle: 'Promise combinators, response.ok guards, AbortSignal timeouts & retries',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['js-closures-scope', 'js-dom-delegation'],
      summary:
        'Modern web apps depend on concurrent network I/O. Because `fetch()` only rejects on network failure (not HTTP 404 or 500!), production wrappers always check `response.ok`, combine independent requests with `Promise.all` or `Promise.allSettled`, and cancel stale requests using `AbortController` and `AbortSignal.timeout`.',
      keyPoints: [
        'Always check `if (!res.ok)` before parsing JSON; HTTP 4xx/5xx responses resolve the `fetch` promise normally.',
        'Avoid sequential `await` waterfalls when requests are independent—run them concurrently with `Promise.all` or `Promise.allSettled`.',
        'Use `AbortController` or `AbortSignal.timeout(ms)` so slow tabs or unmounted views cancel in-flight requests instead of racing stale UI updates.'
      ],
      codeExample: {
        language: 'javascript',
        filename: 'resilient-fetch.js',
        code: `export async function fetchJsonWithTimeout(url, { timeoutMs = 5000, signal } = {}) {
  const combinedSignal = signal
    ? AbortSignal.any([signal, AbortSignal.timeout(timeoutMs)])
    : AbortSignal.timeout(timeoutMs);

  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal: combinedSignal,
  });

  if (!response.ok) {
    throw new Error(\`HTTP \${response.status} fetching \${url}\`);
  }

  return response.json();
}`
      },
      proTip: {
        title: '`fetch()` Does Not Reject on HTTP 404 or 500 Errors',
        body: 'Beginners wrap `fetch()` in `try/catch` expecting 500 responses to jump to `catch`. In reality, `fetch()` only rejects on network loss or aborted requests—you must inspect `response.ok` explicitly.'
      },
      skillsChecklist: [
        { id: 'js-fetch-1', label: 'Guard `fetch()` calls with `response.ok` checks before calling `.json()`' },
        { id: 'js-fetch-2', label: 'Eliminate async waterfalls using `Promise.all` and `Promise.allSettled`' },
        { id: 'js-fetch-3', label: 'Cancel stale requests cleanly via `AbortController` and `AbortSignal.timeout`' },
        { id: 'js-fetch-4', label: 'Handle partial batch failures gracefully without crashing the entire view' }
      ],
      definitions: [
        { term: 'response.ok', definition: 'Boolean property on a Fetch `Response` that is `true` only for HTTP status codes in the 200–299 range.' },
        { term: 'Promise.allSettled', definition: 'Combinator awaiting every promise in a list and returning `{ status: "fulfilled" | "rejected" }` objects without short-circuiting on the first failure.' },
        { term: 'Async Waterfall', definition: 'Slow sequential `await a(); await b();` pattern when `b` does not depend on `a` and both could run concurrently.' },
        { term: 'AbortSignal', definition: 'Standard cancellation token passed to `fetch()` or event listeners to abort pending work cleanly.' }
      ],
      quiz: [
        {
          question: 'A server returns HTTP `500 Internal Server Error` to `await fetch("/api/orders")`. What happens inside `try { const res = await fetch(...); } catch (err) { ... }`?',
          options: [
            'The `catch` block runs immediately',
            'The `fetch` Promise resolves normally with `res.ok === false` and `res.status === 500`',
            'The browser automatically retries 3 times',
            '`res.json()` returns `null` automatically'
          ],
          correctIndex: 1,
          explanation: '`fetch()` only rejects on transport failures or aborts; HTTP error status codes still resolve the Response.'
        },
        {
          question: 'You need both `/api/user` and `/api/notifications` to render a dashboard, and neither depends on the other. Which approach minimizes total wait time?',
          options: [
            'Await `/api/user`, then await `/api/notifications`',
            'Start both fetches concurrently and await `Promise.all([fetchUser(), fetchNotifications()])`',
            'Wrap both inside `setTimeout`',
            'Run them inside a `forEach` async loop'
          ],
          correctIndex: 1,
          explanation: 'Running independent fetches concurrently reduces latency from `T1 + T2` down to `max(T1, T2)`.'
        },
        {
          question: 'When loading 5 optional dashboard widgets where 1 failing endpoint should NOT hide the other 4 widgets, which combinator fits best?',
          options: [
            'Promise.all',
            'Promise.race',
            'Promise.allSettled',
            'Promise.any'
          ],
          correctIndex: 2,
          explanation: '`Promise.allSettled` waits for all outcomes so you can render fulfilled widgets and show localized fallbacks for rejected ones.'
        },
        {
          question: 'Why pass an `AbortController.signal` to `fetch()` inside a search-as-you-type handler?',
          options: [
            'To compress JSON payloads',
            'To abort superseded in-flight requests so an older slow response cannot overwrite newer search results',
            'To cache GET responses in localStorage',
            'To skip CORS preflight checks'
          ],
          correctIndex: 1,
          explanation: 'Aborting the previous controller prevents out-of-order network responses from flickering stale UI state.'
        }
      ],
      exercise: {
        title: 'Concurrent Dashboard Fetcher With Graceful Partial Failure',
        prompt: 'Write `loadWidgets(urls)` using `Promise.allSettled` that checks `res.ok`, parses JSON, and returns `{ ok: data[], failed: string[] }` containing fulfilled payloads and failed URLs.',
        language: 'javascript',
        starterCode: `export async function loadWidgets(urls) {
  // Fetch all URLs concurrently with Promise.allSettled and return { ok, failed }
}`,
        hint: 'Map each URL to an async helper that checks `if (!res.ok) throw new Error(url)` and returns `res.json()`, then inspect `settled.status === "fulfilled"`.',
        solutionCode: `export async function loadWidgets(urls) {
  const settled = await Promise.allSettled(
    urls.map(async (url) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
      return res.json();
    })
  );

  const ok = [];
  const failed = [];
  settled.forEach((result, idx) => {
    if (result.status === 'fulfilled') ok.push(result.value);
    else failed.push(urls[idx]);
  });
  return { ok, failed };
}`
      },
      resources: [
        { title: 'Async JS, Promises & Fetch API Crash Course', creatorOrSource: 'Fireship / Web Dev Simplified (YouTube)', url: 'https://www.youtube.com/results?search_query=JavaScript+async+await+fetch+Promise+allSettled+AbortController', kind: 'youtube' },
        { title: 'Stop Writing Sequential Fetch Waterfalls', creatorOrSource: 'Theo / Matt Pocock (YouTube)', url: 'https://www.youtube.com/results?search_query=JavaScript+Promise+all+vs+allSettled+waterfalls', kind: 'youtube' },
        { title: 'Using the Fetch API — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch', kind: 'docs' }
      ]
    },
    {
      id: 'js-event-loop',
      trackId: 'javascript',
      tier: 'pro-mastery',
      order: 6,
      title: 'The Event Loop & Concurrency Model',
      subtitle: 'Call Stack, Microtasks (Promises) vs. Macrotasks (Timers) & Render frames',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['js-dom-delegation', 'js-prototypes-this'],
      summary:
        'JavaScript executes user code on a single main thread using a LIFO Call Stack. Whenever the Call Stack empties, the Event Loop drains the entire Microtask Queue (Promise callbacks, queueMicrotask, MutationObserver) BEFORE moving to the next Macrotask (setTimeout, I/O, UI events) or painting a browser animation frame.',
      keyPoints: [
        'Microtasks always run to completion before the next macrotask or browser paint—infinite recursive microtasks freeze the UI.',
        'async/await is syntax over Promises: code before the first await runs synchronously; code after await resumes as a microtask.',
        'Use requestAnimationFrame to synchronize visual DOM updates right before the browser’s vsync paint phase.'
      ],
      codeExample: {
        language: 'javascript',
        filename: 'event-loop-order.js',
        code: `console.log('1: sync start');

setTimeout(() => console.log('4: macrotask timeout'), 0);

Promise.resolve()
  .then(() => {
    console.log('3a: microtask 1');
    queueMicrotask(() => console.log('3b: nested microtask'));
  });

console.log('2: sync end');
// Output order: 1 -> 2 -> 3a -> 3b -> 4`
      },
      proTip: {
        title: 'Starving the Renderer With Microtasks',
        body: 'Because the Event Loop drains the microtask queue completely before repainting, scheduling a Promise chain that endlessly queues another Promise blocks scrolling, clicks, and paints indefinitely. Yield heavy CPU chunks with setTimeout(..., 0) or scheduler.yield().'
      },
      skillsChecklist: [
        { id: 'js-ev-1', label: 'Predict exact console output across synchronous code, Promises, queueMicrotask, and setTimeout' },
        { id: 'js-ev-2', label: 'Explain how `async`/`await` suspends function execution and schedules microtask resumption' },
        { id: 'js-ev-3', label: 'Coordinate parallel async operations cleanly with `Promise.all`, `Promise.allSettled`, and `Promise.race`' },
        { id: 'js-ev-4', label: 'Prevent main-thread UI freezes by yielding long tasks between frames' }
      ],
      definitions: [
        { term: 'Call Stack', definition: 'LIFO execution stack tracking active synchronous function frames.' },
        { term: 'Microtask Queue', definition: 'High-priority queue (Promise `.then`/`.catch`, `queueMicrotask`, `await` continuations) drained completely after every task.' },
        { term: 'Macrotask Queue', definition: 'Task queue holding timers (`setTimeout`), DOM events, and network I/O callbacks executed one per event loop turn.' },
        { term: 'requestAnimationFrame', definition: 'Browser hook running a callback right before the next display repaint (~60Hz/120Hz) for smooth visual updates.' }
      ],
      quiz: [
        {
          question: 'Which queue is completely drained immediately after each synchronous Call Stack finishes, before the next setTimeout callback executes?',
          options: [
            'The Macrotask Queue',
            'The Microtask Queue',
            'The RequestAnimationFrame Queue',
            'The Web Worker Message Queue'
          ],
          correctIndex: 1,
          explanation: 'The Event Loop drains every queued microtask (including newly scheduled microtasks) before moving to the next macrotask or paint.'
        },
        {
          question: 'What is the output order of: `async function f() { console.log("A"); await null; console.log("B"); } console.log("C"); f(); console.log("D");`?',
          options: ['C, D, A, B', 'C, A, D, B', 'A, B, C, D', 'C, A, B, D'],
          correctIndex: 1,
          explanation: 'Everything before `await` runs synchronously (`C`, then `A`). `await null` suspends `f` and queues `B` as a microtask after `D`.'
        },
        {
          question: 'Why does `Promise.all([p1, p2, p3])` fail early if `p2` rejects, and what should you use if you still need results from `p1` and `p3`?',
          options: [
            'Use `Promise.any`',
            'Use `Promise.allSettled` so every promise reports `{ status: "fulfilled" | "rejected" }`',
            'Use `Promise.race`',
            'Wrap `Promise.all` in `setTimeout`'
          ],
          correctIndex: 1,
          explanation: '`Promise.all` short-circuits on the first rejection; `Promise.allSettled` waits for all promises to complete.'
        },
        {
          question: 'If a recursive function calls `queueMicrotask(loop)` infinitely, can the user still click a "Cancel" button on the page?',
          options: [
            'Yes, UI click events interrupt microtasks',
            'No — the microtask queue never empties, starving macrotasks and browser rendering indefinitely',
            'Only in Firefox',
            'Yes, after 100ms timeout'
          ],
          correctIndex: 1,
          explanation: 'Because microtasks drain completely before the next event/paint turn, infinite microtasks lock up the tab completely.'
        }
      ],
      exercise: {
        title: 'Run Concurrent Fetches With Partial-Failure Resilience',
        prompt: 'Write `fetchAllProfiles(urls, fetcher)` that runs all fetches concurrently and returns `{ ok: data[], failedCount: number }` even if some URLs fail.',
        language: 'javascript',
        starterCode: `export async function fetchAllProfiles(urls, fetcher) {
  // Use Promise.allSettled to collect fulfilled results and count rejections
}`,
        hint: 'Await `Promise.allSettled(urls.map(fetcher))`, then split results by `r.status === "fulfilled"`.',
        solutionCode: `export async function fetchAllProfiles(urls, fetcher) {
  const settled = await Promise.allSettled(urls.map((url) => fetcher(url)));
  const ok = [];
  let failedCount = 0;

  for (const item of settled) {
    if (item.status === 'fulfilled') ok.push(item.value);
    else failedCount += 1;
  }
  return { ok, failedCount };
}`
      },
      resources: [
        { title: 'What the heck is the Event Loop anyway?', creatorOrSource: 'Philip Roberts / JSConf (YouTube)', url: 'https://www.youtube.com/results?search_query=Philip+Roberts+what+the+heck+is+the+event+loop', kind: 'youtube' },
        { title: 'The Event Loop & Microtasks Visualized', creatorOrSource: 'Lydia Hallie / Fireship (YouTube)', url: 'https://www.youtube.com/results?search_query=JavaScript+event+loop+microtasks+macrotasks+visualized', kind: 'youtube' },
        { title: 'The event loop — MDN Web Docs', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model', kind: 'docs' }
      ]
    },
    {
      id: 'js-typescript-basics',
      trackId: 'javascript',
      tier: 'pro-mastery',
      order: 7,
      title: 'TypeScript Fundamentals & Narrowing',
      subtitle: 'Discriminated unions, exhaustiveness checks, generics, and type guards',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['js-es6-arrays', 'js-prototypes-this'],
      summary:
        'TypeScript layers structural static typing onto JavaScript, catching null errors, mismatched payloads, and unhandled state branches at compile time with zero runtime overhead. Modeling domain states as discriminated unions instead of bags of optional booleans makes impossible states unrepresentable.',
      keyPoints: [
        'Prefer discriminated unions (`status: "loading" | "error" | "ready"`) over `{ isLoading?: boolean; data?: T; error?: Error }`.',
        'Use `unknown` instead of `any` for untrusted JSON or caught errors, then narrow with typeof, instanceof, or custom type predicates.',
        'Enforce compile-time exhaustiveness in switch statements with a `never` helper.'
      ],
      codeExample: {
        language: 'typescript',
        filename: 'state-machine.ts',
        code: `type FetchState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

function assertNever(value: never): never {
  throw new Error(\`Unhandled state: \${JSON.stringify(value)}\`);
}

export function describeState<T>(state: FetchState<T>): string {
  switch (state.status) {
    case 'idle':
      return 'Waiting to start';
    case 'loading':
      return 'Fetching records...';
    case 'success':
      return 'Loaded successfully';
    case 'error':
      return \`Failed: \${state.message}\`;
    default:
      return assertNever(state);
  }
}`
      },
      proTip: {
        title: 'Use `satisfies` to Validate Config Without Widening',
        body: 'Annotating `const routes: Record<string, Route> = ...` widens the keys to arbitrary strings and loses autocomplete. Writing `... satisfies Record<string, Route>` validates the contract while preserving exact literal key types.'
      },
      skillsChecklist: [
        { id: 'js-ts-1', label: 'Model mutually exclusive domain states with discriminated unions' },
        { id: 'js-ts-2', label: 'Write custom type predicates (`val is User`) and exhaustiveness checks via `never`' },
        { id: 'js-ts-3', label: 'Use generics with constraints (`<T extends { id: string }>`) cleanly' },
        { id: 'js-ts-4', label: 'Validate config literals with `satisfies` while preserving exact key autocomplete' }
      ],
      definitions: [
        { term: 'Discriminated Union', definition: 'A union of object types sharing a literal discriminant property (e.g. `kind` or `status`) that TypeScript narrows automatically.' },
        { term: 'unknown vs. any', definition: '`any` disables type checking; `unknown` is the type-safe top type requiring narrowing before property access.' },
        { term: 'Type Predicate', definition: 'A function return type like `value is User` telling TypeScript that a `true` return narrows the argument’s type.' },
        { term: 'satisfies Operator', definition: 'Validates an expression matches a target type without widening away literal property types.' }
      ],
      quiz: [
        {
          question: 'Why is `unknown` safer than `any` when typing parsed API responses or caught errors?',
          options: [
            'unknown skips all TypeScript checks at runtime',
            'unknown forbids accessing properties or calling methods until you narrow the type first',
            'unknown automatically validates JSON schemas at runtime',
            'any is deprecated in TypeScript 5+'
          ],
          correctIndex: 1,
          explanation: '`unknown` forces explicit narrowing (`typeof`, `instanceof`, or schema validation) before unsafe access.'
        },
        {
          question: 'You add a fourth member `{ status: "retrying" }` to `FetchState<T>`. How does `default: return assertNever(state)` help?',
          options: [
            'It fixes the switch statement at runtime',
            'TypeScript throws a compile-time error because `{ status: "retrying" }` is not assignable to `never`',
            'It automatically returns "retrying"',
            'It casts `state` to `any`'
          ],
          correctIndex: 1,
          explanation: 'Exhaustiveness checking with `never` turns forgotten switch cases into immediate compiler errors.'
        },
        {
          question: 'What is the main advantage of `const palette = { primary: "#38bdf8" } satisfies Record<string, string>` over `: Record<string, string>`?',
          options: [
            '`satisfies` freezes the object at runtime',
            '`palette.primary` remains known to exist as `"#38bdf8"` instead of widening keys to arbitrary `string`',
            '`satisfies` removes unused properties',
            '`satisfies` emits runtime type assertions'
          ],
          correctIndex: 1,
          explanation: '`satisfies` validates the shape constraint while preserving the exact inferred object keys and literal values.'
        },
        {
          question: 'Do TypeScript interfaces or type aliases add any runtime overhead to your JavaScript bundle?',
          options: [
            'Yes, each interface compiles to a class',
            'No — TypeScript types are completely erased during compilation',
            'Only generic types emit runtime wrappers',
            'Only in strict mode'
          ],
          correctIndex: 1,
          explanation: 'TypeScript performs static structural checking at compile time and erases all type annotations from emitted JS.'
        }
      ],
      exercise: {
        title: 'Type-Safe Event Handler With Discriminated Union',
        prompt: 'Define a `PaymentEvent` union (`paid` with `amountCents: number`, `refunded` with `reason: string`) and implement `formatEvent` with an exhaustiveness `never` check.',
        language: 'typescript',
        starterCode: `// Define PaymentEvent discriminated union and formatEvent(evt: PaymentEvent): string
export function formatEvent(evt: unknown): string {
  return '';
}`,
        hint: 'Use `type: "paid" | "refunded"` as the discriminant tag and switch on `evt.type` with `const _exhaustive: never = evt;` in `default`.',
        solutionCode: `type PaymentEvent =
  | { type: 'paid'; amountCents: number }
  | { type: 'refunded'; reason: string };

export function formatEvent(evt: PaymentEvent): string {
  switch (evt.type) {
    case 'paid':
      return \`Paid \${evt.amountCents} cents\`;
    case 'refunded':
      return \`Refunded: \${evt.reason}\`;
    default: {
      const _exhaustive: never = evt;
      return _exhaustive;
    }
  }
}`
      },
      resources: [
        { title: 'TypeScript in 100 Seconds & Narrowing', creatorOrSource: 'Fireship / Matt Pocock (YouTube)', url: 'https://www.youtube.com/results?search_query=Matt+Pocock+TypeScript+discriminated+unions+satisfies', kind: 'youtube' },
        { title: 'TypeScript Generics & Type Guards', creatorOrSource: 'Web Dev Simplified (YouTube)', url: 'https://www.youtube.com/results?search_query=TypeScript+generics+type+guards+narrowing', kind: 'youtube' },
        { title: 'TypeScript Handbook — Narrowing', creatorOrSource: 'TypeScript Docs', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html', kind: 'docs' }
      ]
    },
    {
      id: 'js-workers-memory',
      trackId: 'javascript',
      tier: 'pro-mastery',
      order: 8,
      title: 'Web Workers & Memory Profiling',
      subtitle: 'Off-main-thread compute, Transferable objects, and leak prevention',
      required: false,
      estimatedMinutes: 25,
      prerequisites: ['js-event-loop'],
      summary:
        'Heavy parsing, encryption, or image processing on the main thread drops UI frame rates. Web Workers run scripts in separate OS threads communicating via structured cloning or zero-copy Transferable ArrayBuffers. Meanwhile, detached DOM references, unclosed timers, and global caches are the primary causes of browser memory leaks.',
      keyPoints: [
        'Use Transferable objects (`worker.postMessage(buffer, [buffer])`) to move large ArrayBuffers in O(1) without copying.',
        'Clean up global listeners, MutationObservers, and setInterval timers when components unmount.',
        'Use WeakMap / WeakSet when caching metadata keyed by DOM nodes or object instances so garbage collection is never blocked.'
      ],
      codeExample: {
        language: 'javascript',
        filename: 'worker-transfer.js',
        code: `const worker = new Worker(new URL('./hash-worker.js', import.meta.url), {
  type: 'module',
});

export function processLargeBuffer(bytes) {
  return new Promise((resolve, reject) => {
    worker.onmessage = (event) => resolve(event.data);
    worker.onerror = (err) => reject(err);
    // Transfer ownership with zero-copy semantics
    worker.postMessage({ bytes }, [bytes.buffer]);
  });
}`
      },
      proTip: {
        title: 'Console Logs Retain Objects in Memory',
        body: 'In Chrome DevTools, passing large objects to console.log keeps a reference to them in the DevTools console buffer for inspection—never leave heavy object logging active in production loops.'
      },
      skillsChecklist: [
        { id: 'js-mem-1', label: 'Offload CPU-heavy parsing or cryptography to a dedicated Web Worker thread' },
        { id: 'js-mem-2', label: 'Move large binary buffers in O(1) time using Transferable ArrayBuffers' },
        { id: 'js-mem-3', label: 'Prevent detached-DOM and timer memory leaks on component teardown' },
        { id: 'js-mem-4', label: 'Associate metadata with objects safely using `WeakMap` without blocking GC' }
      ],
      definitions: [
        { term: 'Web Worker', definition: 'A background browser thread with its own JS global scope (no direct DOM access) communicating via `postMessage`.' },
        { term: 'Transferable Object', definition: 'Binary buffer (`ArrayBuffer`, `MessagePort`) whose memory ownership transfers across threads in O(1) without copying.' },
        { term: 'Detached DOM Leak', definition: 'DOM nodes removed from the document that remain pinned in memory because a JS variable or closure still references them.' },
        { term: 'WeakMap', definition: 'Key-value collection holding weak references to object keys so garbage collection can reclaim them when no other references exist.' }
      ],
      quiz: [
        {
          question: 'What happens to a Float32Array’s underlying ArrayBuffer in the main thread after you transfer it to a Web Worker via postMessage(msg, [buffer])?',
          options: [
            'Both threads share simultaneous mutable access',
            'It is copied deeply into the worker',
            'It becomes detached (byteLength 0) on the sending thread as ownership moves to the worker',
            'It becomes read-only on the main thread'
          ],
          correctIndex: 2,
          explanation: 'Transferring moves buffer ownership in O(1) without copying, detaching it on the sender for thread safety.'
        },
        {
          question: 'Can a Web Worker directly mutate `document.getElementById("title").textContent`?',
          options: [
            'Yes, via `self.document`',
            'No — Workers have no DOM access and must send computed results back via `postMessage`',
            'Only if `type: "module"` is enabled',
            'Only for `<canvas>` elements'
          ],
          correctIndex: 1,
          explanation: 'The DOM is single-threaded on the main thread; Workers compute data or render OffscreenCanvas and message results back.'
        },
        {
          question: 'Why choose `WeakMap` instead of `Map` when caching computed metadata keyed by DOM element instances?',
          options: [
            'WeakMap supports string keys faster',
            'WeakMap allows entries to be garbage-collected automatically once the DOM element is removed and unreferenced',
            'WeakMap serializes directly to JSON',
            'WeakMap is iterable with `for...of`'
          ],
          correctIndex: 1,
          explanation: 'A standard `Map` holds strong references to its keys, leaking removed DOM nodes forever.'
        },
        {
          question: 'Which Chrome DevTools Memory technique best pinpoints objects leaking between opening and closing a modal 5 times?',
          options: [
            'Checking FPS meter',
            'Taking Heap Snapshots before/after and comparing retained objects via the "Comparison" view',
            'Inspecting CSS Computed tab',
            'Clearing localStorage'
          ],
          correctIndex: 1,
          explanation: 'Comparing Heap Snapshots across repeated mount/unmount cycles surfaces retained detached nodes and growing listener arrays.'
        }
      ],
      exercise: {
        title: 'WeakMap Metadata Cache & Clean Worker Termination',
        prompt: 'Write `createNodeCache()` backed by a `WeakMap` so attaching metadata to temporary objects never causes a memory leak.',
        language: 'javascript',
        starterCode: `export function createNodeCache() {
  // Implement get(node) and set(node, meta) using WeakMap
}`,
        hint: 'Instantiate `const cache = new WeakMap();` and return `{ get: (node) => cache.get(node), set: (node, meta) => cache.set(node, meta) }`.',
        solutionCode: `export function createNodeCache() {
  const cache = new WeakMap();
  return {
    get(node) {
      return cache.get(node);
    },
    set(node, meta) {
      cache.set(node, meta);
    },
  };
}`
      },
      resources: [
        { title: 'Web Workers & Off-Main-Thread Performance', creatorOrSource: 'Fireship / Chrome Developers (YouTube)', url: 'https://www.youtube.com/results?search_query=Web+Workers+JavaScript+performance+tutorial', kind: 'youtube' },
        { title: 'Finding Memory Leaks in Chrome DevTools', creatorOrSource: 'Chrome for Developers (YouTube)', url: 'https://www.youtube.com/results?search_query=Chrome+DevTools+memory+leaks+heap+snapshot', kind: 'youtube' },
        { title: 'Using Web Workers — MDN', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers', kind: 'docs' }
      ]
    }
  ]
};
