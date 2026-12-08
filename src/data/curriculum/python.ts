import type { RoadmapTrack } from '../../types/roadmap';

export const PYTHON_TRACK: RoadmapTrack = {
  id: 'python',
  name: 'Python',
  shortName: 'Python',
  tagline: 'Big-O internals, comprehensions, decorators, generators, context managers, AsyncIO, and FastAPI/Django.',
  accentColor: '#34D399',
  nodes: [
    {
      id: 'py-data-structures',
      trackId: 'python',
      tier: 'foundations',
      order: 1,
      title: 'Built-In Data Structures & Big-O',
      subtitle: 'list, dict, set, collections.deque, and hash table internals',
      required: true,
      estimatedMinutes: 25,
      prerequisites: [],
      summary:
        'CPython implements list as a contiguous dynamic array of object pointers (O(1) append/index, O(n) insert/pop(0)), while dict and set are compact open-addressed hash tables preserving insertion order with amortized O(1) lookup. Picking the right container eliminates accidental quadratic bottlenecks in production services.',
      keyPoints: [
        'Use set or dict for `x in container` membership tests—O(1) average vs. O(n) linear scan on list.',
        'Use collections.deque for FIFO queues and sliding windows where popleft() must be O(1) instead of list.pop(0) O(n).',
        'Dictionaries preserve insertion order guaranteed by the language spec since Python 3.7.'
      ],
      codeExample: {
        language: 'python',
        filename: 'containers_bigo.py',
        code: `from collections import Counter, defaultdict, deque

def sliding_window_unique(events: list[str], k: int) -> list[int]:
    window: deque[str] = deque()
    counts: Counter[str] = Counter()
    result: list[int] = []

    for item in events:
        window.append(item)
        counts[item] += 1
        if len(window) > k:
            expired = window.popleft()  # O(1)
            counts[expired] -= 1
            if counts[expired] == 0:
                del counts[expired]
        result.append(len(counts))
    return result`
      },
      proTip: {
        title: 'Never Mutate a dict or set While Iterating Over It',
        body: 'Deleting or inserting keys during `for k in my_dict:` raises RuntimeError: dictionary changed size during iteration. Iterate over `list(my_dict)` or build a filtered dict comprehension instead.'
      },
      skillsChecklist: [
        { id: 'py-ds-1', label: 'Contrast O(1) vs O(n) operations across `list`, `tuple`, `dict`, `set`, and `deque`' },
        { id: 'py-ds-2', label: 'Use `collections.Counter` and `defaultdict` to group and count items cleanly' },
        { id: 'py-ds-3', label: 'Explain why dict keys and set elements must be hashable (immutable)' },
        { id: 'py-ds-4', label: 'Avoid `RuntimeError` when filtering dictionaries during iteration' }
      ],
      definitions: [
        { term: 'Dynamic Array (list)', definition: 'Contiguous resizable pointer array giving O(1) random index access and amortized O(1) `.append()`, but O(n) `.pop(0)`.' },
        { term: 'Hash Table (dict / set)', definition: 'Key-indexed structure mapping `hash(key)` to slots for amortized O(1) lookup, insertion, and membership checks.' },
        { term: 'Hashable', definition: 'An object with an unchanging `__hash__()` and `__eq__()` over its lifetime (e.g., `int`, `str`, `tuple` of immutables).' },
        { term: 'collections.deque', definition: 'Double-ended queue backed by linked fixed-size blocks providing O(1) pops and appends at both ends.' }
      ],
      quiz: [
        {
          question: 'Which Python container provides O(1) pops from both the left and right ends?',
          options: ['list', 'tuple', 'collections.deque', 'set'],
          correctIndex: 2,
          explanation: 'deque uses doubly-linked blocks so `popleft()` and `pop()` both run in O(1).'
        },
        {
          question: 'What happens if you try `{[1, 2]: "value"}` in Python?',
          options: [
            'It stores the list as a key by ID',
            'Raises `TypeError: unhashable type: \'list\'` because mutable lists cannot be hashed',
            'Automatically converts the list to a tuple',
            'Stores `"1,2"` as a string key'
          ],
          correctIndex: 1,
          explanation: 'Lists are mutable and unhashable; use a `tuple` `(1, 2)` as a dictionary key instead.'
        },
        {
          question: 'What is the time complexity of `if user_id in blocked_users:` when `blocked_users` is a `set` of 1,000,000 IDs?',
          options: ['O(N)', 'O(log N)', 'O(1) average', 'O(N log N)'],
          correctIndex: 2,
          explanation: '`set` membership hashes `user_id` directly to a bucket in amortized constant time.'
        },
        {
          question: 'What happens when executing `for k in d: if d[k] == 0: del d[k]`?',
          options: [
            'Removes all zero entries cleanly',
            'Raises `RuntimeError: dictionary changed size during iteration`',
            'Skips every second key silently',
            'Resets the dictionary to empty'
          ],
          correctIndex: 1,
          explanation: 'Mutating dict structure mid-iteration invalidates its iterator; iterate over `list(d.keys())` or use a dict comprehension.'
        }
      ],
      exercise: {
        title: 'Deduplicate Preserving Order & Group Fast',
        prompt: 'Write `first_unique_char(s: str) -> int` returning the index of the first non-repeating character in O(n) time using `Counter`, or `-1` if none exists.',
        language: 'python',
        starterCode: `from collections import Counter

def first_unique_char(s: str) -> int:
    # Return index of first char appearing once, else -1
    pass`,
        hint: 'Count frequencies in one pass with `counts = Counter(s)`, then scan `enumerate(s)` returning the first index where `counts[ch] == 1`.',
        solutionCode: `from collections import Counter

def first_unique_char(s: str) -> int:
    counts = Counter(s)
    for idx, ch in enumerate(s):
        if counts[ch] == 1:
            return idx
    return -1`
      },
      resources: [
        { title: 'Python Lists, Tuples, Sets & Dicts Internals', creatorOrSource: 'Corey Schafer (YouTube)', url: 'https://www.youtube.com/results?search_query=Corey+Schafer+Python+lists+tuples+sets+dictionaries', kind: 'youtube' },
        { title: 'CPython Dict Internals & Big-O', creatorOrSource: 'mCoding / ArjanCodes (YouTube)', url: 'https://www.youtube.com/results?search_query=mCoding+Python+dictionary+internals', kind: 'youtube' },
        { title: 'Data Structures — Python 3 Docs', creatorOrSource: 'Python Software Foundation', url: 'https://docs.python.org/3/tutorial/datastructures.html', kind: 'docs' }
      ]
    },
    {
      id: 'py-comprehensions',
      trackId: 'python',
      tier: 'foundations',
      order: 2,
      title: 'Comprehensions & Idiomatic Iteration',
      subtitle: 'List/dict/set comprehensions, generator expressions, and Walrus (:=)',
      required: true,
      estimatedMinutes: 20,
      prerequisites: ['py-data-structures'],
      summary:
        'Comprehensions execute their loop at C bytecode speed inside CPython without repeated Python-level `.append()` attribute lookups. Switching square brackets `[...]` to parentheses `(...)` turns an eager list into a lazy generator expression that consumes O(1) memory.',
      keyPoints: [
        'Use generator expressions inside sum(), any(), all(), and max() so intermediate lists are never allocated.',
        'Keep comprehensions readable—beyond two nested clauses or complex conditionals, extract a named helper or explicit for-loop.',
        'Use enumerate() and zip(..., strict=True) instead of manual range(len(...)) index counters.'
      ],
      codeExample: {
        language: 'python',
        filename: 'comprehensions.py',
        code: `records = [
    {"id": "u1", "role": "admin", "active": True, "score": 92},
    {"id": "u2", "role": "guest", "active": False, "score": 40},
    {"id": "u3", "role": "engineer", "active": True, "score": 88},
]

active_scores = {
    row["id"]: row["score"]
    for row in records
    if row["active"]
}

# O(1) memory generator expression inside any()
has_high_performer = any(
    score >= 90 for score in active_scores.values()
)`
      },
      proTip: {
        title: 'Beware Late-Binding Closures Inside Comprehensions',
        body: 'Writing `[lambda: i for i in range(3)]` binds all three lambdas to the final value `2`. Capture the iteration value as a default parameter (`lambda i=i: i`) if you ever build callables in a loop.'
      },
      skillsChecklist: [
        { id: 'py-comp-1', label: 'Write clean list, dict, and set comprehensions with filtering clauses' },
        { id: 'py-comp-2', label: 'Pass generator expressions directly to `sum()`, `any()`, `all()`, and `min()`/`max()`' },
        { id: 'py-comp-3', label: 'Pair sequences safely with `enumerate()` and `zip(..., strict=True)`' },
        { id: 'py-comp-4', label: 'Avoid late-binding closure traps when creating functions inside loops' }
      ],
      definitions: [
        { term: 'Generator Expression', definition: 'Parenthesized comprehension `(x for x in seq)` yielding items lazily one at a time in O(1) extra memory.' },
        { term: 'Walrus Operator (:=)', definition: 'Assignment expression allowing a value to be computed, assigned, and tested inside a single `if` or comprehension filter.' },
        { term: 'zip(..., strict=True)', definition: 'Python 3.10+ flag raising `ValueError` if zipped iterables have unequal lengths instead of silently truncating.' },
        { term: 'Late-Binding Closure', definition: 'Python closure lookup behavior where loop variables are resolved when the inner function is called, not when created.' }
      ],
      quiz: [
        {
          question: 'What is the key runtime difference between `sum([x * x for x in range(10_000_000)])` and `sum(x * x for x in range(10_000_000))`?',
          options: [
            'The second syntax raises a SyntaxError',
            'The first allocates a 10-million-item list in RAM upfront; the second streams one item at a time in O(1) memory',
            'The first is lazy and the second is eager',
            'They have identical memory usage'
          ],
          correctIndex: 1,
          explanation: 'List comprehensions build the whole list upfront; generator expressions stream values lazily.'
        },
        {
          question: 'What does `[f() for f in [lambda: i for i in range(3)]]` evaluate to?',
          options: ['[0, 1, 2]', '[2, 2, 2]', '[0, 0, 0]', 'Raises NameError'],
          correctIndex: 1,
          explanation: 'Due to late-binding closures, every lambda looks up `i` after the loop finishes, when `i == 2`.'
        },
        {
          question: 'Why pass `strict=True` to `zip(users, emails, strict=True)`?',
          options: [
            'It sorts both lists automatically',
            'It raises a `ValueError` immediately if one list is shorter instead of silently dropping trailing items',
            'It runs zip in C threads',
            'It deduplicates pairs'
          ],
          correctIndex: 1,
          explanation: 'Default `zip()` stops at the shortest iterable silently; `strict=True` catches length-mismatch bugs loudly.'
        },
        {
          question: 'Which expression uses the Walrus operator `:=` to avoid calling `parse(line)` twice?',
          options: [
            '`[parse(line) for line in lines if parse(line)]`',
            '`[item for line in lines if (item := parse(line)) is not None]`',
            '`[item := parse(line) for line in lines]`',
            '`[parse(line) := item for line in lines]`'
          ],
          correctIndex: 1,
          explanation: '`(item := parse(line))` assigns the parsed object once inside the `if` condition and reuses `item` in the output.'
        }
      ],
      exercise: {
        title: 'Build a Dict Comprehension With Walrus Filtering',
        prompt: 'Write `active_emails(rows)` using a dict comprehension (and `:=` if helpful) mapping `row["id"] -> clean_email` for rows where `row["active"]` is True and `row["email"].strip()` is non-empty.',
        language: 'python',
        starterCode: `def active_emails(rows: list[dict]) -> dict[str, str]:
    # Return {id: stripped_lowercase_email} for active rows with non-empty email
    pass`,
        hint: 'Use `{r["id"]: email for r in rows if r.get("active") and (email := r.get("email", "").strip().lower())}`.',
        solutionCode: `def active_emails(rows: list[dict]) -> dict[str, str]:
    return {
        row["id"]: email
        for row in rows
        if row.get("active") and (email := row.get("email", "").strip().lower())
    }`
      },
      resources: [
        { title: 'Python Comprehensions & Generator Expressions', creatorOrSource: 'Corey Schafer (YouTube)', url: 'https://www.youtube.com/results?search_query=Corey+Schafer+Python+comprehensions', kind: 'youtube' },
        { title: 'Pythonic Loops, enumerate, zip & Walrus', creatorOrSource: 'mCoding (YouTube)', url: 'https://www.youtube.com/results?search_query=mCoding+Python+walrus+zip+comprehensions', kind: 'youtube' },
        { title: 'Built-in Functions — Python 3 Docs', creatorOrSource: 'Python Software Foundation', url: 'https://docs.python.org/3/library/functions.html', kind: 'docs' }
      ]
    },
    {
      id: 'py-decorators',
      trackId: 'python',
      tier: 'intermediate',
      order: 3,
      title: 'Decorators & functools.wraps',
      subtitle: 'Higher-order wrappers, metadata preservation, and parameterized decorators',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['py-comprehensions'],
      summary:
        'A decorator is a callable that receives a function (or class) and returns a wrapped callable, applied via `@decorator` syntax at definition time. Always decorate the inner wrapper with `@functools.wraps(func)` so `__name__`, `__doc__`, type hints, and framework introspection (FastAPI, pytest) keep working properly.',
      keyPoints: [
        'Use @functools.wraps(fn) on every wrapper function to preserve __wrapped__, docstrings, and signatures.',
        'Parameterized decorators like @retry(attempts=3) require three nested functions: factory -> decorator -> wrapper.',
        'Standard library decorators like @functools.lru_cache and @dataclasses.dataclass eliminate boilerplate safely.'
      ],
      codeExample: {
        language: 'python',
        filename: 'retry_decorator.py',
        code: `import functools
import time
from typing import Callable, ParamSpec, TypeVar

P = ParamSpec("P")
R = TypeVar("R")

def retry(max_attempts: int = 3, backoff_s: float = 0.25):
    def decorator(func: Callable[P, R]) -> Callable[P, R]:
        @functools.wraps(func)
        def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except TimeoutError:
                    if attempt == max_attempts:
                        raise
                    time.sleep(backoff_s * attempt)
            raise RuntimeError("Unreachable")
        return wrapper
    return decorator`
      },
      proTip: {
        title: 'Never Use @lru_cache on Instance Methods Carelessly',
        body: 'Caching an instance method with @functools.lru_cache stores `self` in the global cache key, preventing the object instance from ever being garbage collected. Cache pure functions or use per-instance caches.'
      },
      skillsChecklist: [
        { id: 'py-dec-1', label: 'Write zero-argument and parameterized decorators cleanly' },
        { id: 'py-dec-2', label: 'Preserve function identity and signatures with `@functools.wraps(func)`' },
        { id: 'py-dec-3', label: 'Type-annotate decorators using `ParamSpec` and `TypeVar`' },
        { id: 'py-dec-4', label: 'Avoid `self` reference leaks when applying `@lru_cache` / `@cache`' }
      ],
      definitions: [
        { term: 'Decorator', definition: 'Syntactic sugar `@dec` applying `fn = dec(fn)` at function or class definition time.' },
        { term: 'functools.wraps', definition: 'Decorator that copies `__name__`, `__doc__`, `__annotations__`, and sets `__wrapped__` onto the wrapper.' },
        { term: 'ParamSpec', definition: '`typing.ParamSpec` capturing the exact parameter types of a wrapped function for static type checkers.' },
        { term: 'Decorator Stacking', definition: 'Applying multiple `@dec` lines bottom-up (`@a` above `@b` executes as `a(b(fn))`).' }
      ],
      quiz: [
        {
          question: 'What breaks if you omit `@functools.wraps(func)` inside a custom Python decorator?',
          options: [
            'The wrapped function cannot accept keyword arguments',
            'The decorated function loses its original __name__, __doc__, and __wrapped__ metadata',
            'Python refuses to execute the decorator at import time',
            'Arguments are passed by value instead of reference'
          ],
          correctIndex: 1,
          explanation: 'Without `@functools.wraps`, `fn.__name__` becomes `"wrapper"` and docstrings/signatures break.'
        },
        {
          question: 'When `@dec_outer` is written directly above `@dec_inner` on `def f():`, what is the execution equivalent?',
          options: [
            '`f = dec_inner(dec_outer(f))`',
            '`f = dec_outer(dec_inner(f))`',
            'Only `@dec_outer` runs',
            'Both run concurrently'
          ],
          correctIndex: 1,
          explanation: 'Decorators apply bottom-up: `dec_inner` wraps `f` first, and `dec_outer` wraps the result.'
        },
        {
          question: 'Why does `@functools.lru_cache` on a method inside a short-lived class instance risk a memory leak?',
          options: [
            'lru_cache disables Python reference counting',
            'The cache key includes `self`, keeping every created instance alive in the class-level cache',
            'lru_cache copies all RAM every call',
            'Methods cannot be hashed'
          ],
          correctIndex: 1,
          explanation: 'Because `lru_cache` lives on the class method function object, holding `self` in the cache keys prevents GC of instances.'
        },
        {
          question: 'How many nested function levels does a decorator accepting arguments like `@log_slow(threshold_ms=50)` normally require?',
          options: ['1', '2', '3 (factory -> decorator -> wrapper)', '4'],
          correctIndex: 2,
          explanation: 'The outer factory receives `threshold_ms`, returns the decorator receiving `func`, which returns `wrapper(*args, **kwargs)`.'
        }
      ],
      exercise: {
        title: 'Write a Timing Decorator With @functools.wraps',
        prompt: 'Implement `measure_ms(fn)` that logs or records elapsed milliseconds for each call while preserving `fn.__name__` and returning the original return value.',
        language: 'python',
        starterCode: `import functools
import time

def measure_ms(fn):
    # Wrap fn using @functools.wraps(fn), time it with time.perf_counter(), and return result
    pass`,
        hint: 'Use `start = time.perf_counter()`, `try: return fn(*args, **kwargs)` and `finally: elapsed = (time.perf_counter() - start) * 1000`.',
        solutionCode: `import functools
import time

def measure_ms(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return fn(*args, **kwargs)
        finally:
            elapsed_ms = (time.perf_counter() - start) * 1000
            print(f"{fn.__name__} took {elapsed_ms:.2f}ms")
    return wrapper`
      },
      resources: [
        { title: 'Python Decorators Explained Clearly', creatorOrSource: 'Corey Schafer (YouTube)', url: 'https://www.youtube.com/results?search_query=Corey+Schafer+Python+decorators', kind: 'youtube' },
        { title: 'Parameterized Decorators & functools.wraps', creatorOrSource: 'ArjanCodes (YouTube)', url: 'https://www.youtube.com/results?search_query=ArjanCodes+Python+decorators+functools+wraps', kind: 'youtube' },
        { title: 'functools — Python 3 Docs', creatorOrSource: 'Python Software Foundation', url: 'https://docs.python.org/3/library/functools.html', kind: 'docs' }
      ]
    },
    {
      id: 'py-generators',
      trackId: 'python',
      tier: 'intermediate',
      order: 4,
      title: 'Generators & Lazy Streaming',
      subtitle: 'yield, yield from, StopIteration, and memory-bounded pipelines',
      required: true,
      estimatedMinutes: 25,
      prerequisites: ['py-comprehensions'],
      summary:
        'A function containing `yield` compiles into a generator factory that suspends its stack frame and local variables on every yield, resuming seamlessly on the next `next()` call. Generators let you process multi-gigabyte log files, database cursors, and streaming LLM tokens in constant memory.',
      keyPoints: [
        'Generators implement the Iterator protocol (__iter__ and __next__) automatically and exhaust after a single pass.',
        'Use `yield from sub_iterable` to delegate cleanly to nested iterators or recursive tree traversals.',
        'Combine generators with itertools (islice, batched, chain) to compose streaming ETL pipelines.'
      ],
      codeExample: {
        language: 'python',
        filename: 'stream_logs.py',
        code: `from collections.abc import Iterator
from pathlib import Path
import json

def stream_error_events(log_path: Path) -> Iterator[dict]:
    with log_path.open("r", encoding="utf-8") as fh:
        for line in fh:
            if not line.strip():
                continue
            record = json.loads(line)
            if record.get("level") == "ERROR":
                yield record

# Processes 10GB NDJSON file using constant RAM
# for err in stream_error_events(Path("/var/log/app.ndjson")): ...`
      },
      proTip: {
        title: 'Generators Are Single-Use Iterators',
        body: 'Checking `if list(gen):` or calling `len()`-style helpers consumes the entire generator. If downstream code needs multiple passes, document that it returns an Iterator or materialize a tuple explicitly.'
      },
      skillsChecklist: [
        { id: 'py-gen-1', label: 'Build constant-memory file and API cursor pipelines using `yield`' },
        { id: 'py-gen-2', label: 'Delegate nested/recursive iteration cleanly with `yield from`' },
        { id: 'py-gen-3', label: 'Compose lazy pipelines using `itertools.islice`, `chain`, and `batched`' },
        { id: 'py-gen-4', label: 'Avoid accidental exhaustion bugs from iterating a generator twice' }
      ],
      definitions: [
        { term: 'yield', definition: 'Statement pausing a generator function, emitting a value to the caller while preserving local frame state.' },
        { term: 'yield from', definition: 'Delegation syntax forwarding values directly from a sub-iterator without a manual inner `for` loop.' },
        { term: 'Iterator Protocol', definition: 'Object contract implementing `__iter__()` (returning self) and `__next__()` (raising `StopIteration` at end).' },
        { term: 'Lazy Evaluation', definition: 'Deferring computation of each element until requested by a consumer, keeping peak RAM constant.' }
      ],
      quiz: [
        {
          question: 'When does the body of a generator function (`def gen(): yield 1`) actually begin executing?',
          options: [
            'Immediately when `g = gen()` is called',
            'When `next(g)` (or iteration) is invoked for the first time',
            'At module import time',
            'Only after `g.close()` is called'
          ],
          correctIndex: 1,
          explanation: 'Calling a generator function immediately returns a suspended generator object without running the body.'
        },
        {
          question: 'What happens if you run `g = (x for x in range(3)); a = list(g); b = list(g)`?',
          options: ['a is [0,1,2] and b is [0,1,2]', 'a is [0,1,2] and b is []', 'Raises StopIteration', 'Both are []'],
          correctIndex: 1,
          explanation: 'Generators are single-pass iterators; once exhausted by `list(g)`, subsequent iterations yield nothing.'
        },
        {
          question: 'Which `itertools` helper cleanly slices the first 50 items of a 10GB generator without indexing?',
          options: ['itertools.islice(gen, 50)', 'gen[:50]', 'itertools.repeat(gen, 50)', 'list(gen)[:50]'],
          correctIndex: 0,
          explanation: '`itertools.islice` lazily yields up to 50 items and stops pulling from the generator immediately.'
        },
        {
          question: 'What does `yield from children` do inside a recursive tree-walk generator?',
          options: [
            'Returns a list of children',
            'Yields every item produced by the `children` sub-generator directly to the outer caller',
            'Spawns a thread per child',
            'Skips empty iterators with an error'
          ],
          correctIndex: 1,
          explanation: '`yield from` delegates cleanly to sub-iterables, replacing nested `for item in sub: yield item` loops.'
        }
      ],
      exercise: {
        title: 'Lazy Chunked Batch Generator',
        prompt: 'Write a generator `chunked(iterable, size)` that lazily yields lists of length up to `size` from any input iterator without loading the whole input into RAM.',
        language: 'python',
        starterCode: `from collections.abc import Iterable, Iterator
from itertools import islice

def chunked(iterable: Iterable, size: int) -> Iterator[list]:
    # Yield consecutive batches of length <= size
    pass`,
        hint: 'Convert `it = iter(iterable)` and loop `while batch := list(islice(it, size)): yield batch`.',
        solutionCode: `from collections.abc import Iterable, Iterator
from itertools import islice

def chunked(iterable: Iterable, size: int) -> Iterator[list]:
    if size <= 0:
        raise ValueError("size must be positive")
    it = iter(iterable)
    while batch := list(islice(it, size)):
        yield batch`
      },
      resources: [
        { title: 'Python Generators & Yield Explained', creatorOrSource: 'Corey Schafer (YouTube)', url: 'https://www.youtube.com/results?search_query=Corey+Schafer+Python+generators', kind: 'youtube' },
        { title: 'Iterators, Generators & itertools', creatorOrSource: 'mCoding / ArjanCodes (YouTube)', url: 'https://www.youtube.com/results?search_query=Python+generators+yield+from+itertools', kind: 'youtube' },
        { title: 'itertools — Python 3 Docs', creatorOrSource: 'Python Software Foundation', url: 'https://docs.python.org/3/library/itertools.html', kind: 'docs' }
      ]
    },
    {
      id: 'py-context-managers',
      trackId: 'python',
      tier: 'intermediate',
      order: 5,
      title: 'Context Managers & Resource Safety',
      subtitle: 'with statements, __enter__/__exit__, and @contextmanager',
      required: true,
      estimatedMinutes: 25,
      prerequisites: ['py-generators', 'py-decorators'],
      summary:
        'Context managers guarantee deterministic setup and teardown around a block—even if exceptions are raised or early returns execute. Writing custom context managers via `__enter__`/`__exit__` or `@contextlib.contextmanager` ensures database transactions, locks, and file handles never leak.',
      keyPoints: [
        'In @contextmanager, always wrap the `yield` inside `try ... finally` so cleanup still runs if the caller raises an exception.',
        'In class-based context managers, returning a truthy value from `__exit__` suppresses the exception; returning False/None lets it propagate.',
        'Use contextlib.ExitStack when managing a dynamic number of resources at runtime.'
      ],
      codeExample: {
        language: 'python',
        filename: 'tx_manager.py',
        code: `from contextlib import contextmanager
from collections.abc import Iterator

@contextmanager
def db_transaction(conn) -> Iterator[object]:
    cursor = conn.cursor()
    try:
        yield cursor
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()

# with db_transaction(pg_conn) as cur:
#     cur.execute("UPDATE accounts SET balance = balance - 100 WHERE id = %s", (1,))`
      },
      proTip: {
        title: 'Don’t Forget `try/finally` Around `yield` in `@contextmanager`',
        body: 'If the body inside a `with` block raises an error, Python re-throws that exception at the `yield` line inside your generator. Without `try/finally`, cleanup code after `yield` is skipped completely.'
      },
      skillsChecklist: [
        { id: 'py-ctx-1', label: 'Implement class-based context managers with `__enter__` and `__exit__`' },
        { id: 'py-ctx-2', label: 'Write `@contextlib.contextmanager` helpers with `try ... except ... finally` around `yield`' },
        { id: 'py-ctx-3', label: 'Manage dynamic lists of files or locks cleanly using `contextlib.ExitStack`' },
        { id: 'py-ctx-4', label: 'Use `contextlib.asynccontextmanager` for async connections and HTTP clients' }
      ],
      definitions: [
        { term: '__enter__ / __exit__', definition: 'Dunder protocol powering Python `with` statements for deterministic resource acquisition and cleanup.' },
        { term: '@contextmanager', definition: 'Decorator converting a single-`yield` generator function into a reusable context manager.' },
        { term: 'ExitStack', definition: '`contextlib.ExitStack` dynamically registering a variable number of context managers and unwinding them in reverse order.' },
        { term: 'Exception Suppression', definition: 'Returning `True` from `__exit__` to swallow an exception raised inside the `with` block.' }
      ],
      quiz: [
        {
          question: 'What happens if a custom class context manager’s `__exit__` method returns `True` when an exception occurred inside the `with` block?',
          options: [
            'The exception is re-raised with a chained traceback',
            'The exception is suppressed and execution continues after the `with` block',
            'Python enters an infinite retry loop',
            '__enter__ is called a second time'
          ],
          correctIndex: 1,
          explanation: 'Returning truthy from `__exit__` tells Python the exception was handled; returning False/None lets it propagate.'
        },
        {
          question: 'In `@contextmanager`, why must `cleanup()` sit inside a `finally:` block after `yield resource`?',
          options: [
            'Python forbids code after `yield` without `finally`',
            'If the caller raises inside the `with` block, the exception is injected at `yield` and skips unguarded lines below it',
            '`finally` runs before `__enter__`',
            'It prevents `StopIteration` leaks'
          ],
          correctIndex: 1,
          explanation: '`@contextmanager` resumes the generator by calling `.throw()` at `yield`; only `finally:` guarantees teardown runs.'
        },
        {
          question: 'Which tool lets you open a dynamic list of `N` files safely inside one `with` block?',
          options: ['nested `with` loops', 'contextlib.ExitStack', 'functools.partial', 'zip()'],
          correctIndex: 1,
          explanation: '`with ExitStack() as stack: files = [stack.enter_context(open(p)) for p in paths]` closes every file cleanly on exit.'
        },
        {
          question: 'What happens when a `with open("a.txt") as f:` block finishes via an early `return` inside a function?',
          options: [
            'File stays open until process exit',
            '`__exit__` still runs immediately before the function returns',
            'Raises RuntimeError',
            'File closes only after GC runs'
          ],
          correctIndex: 1,
          explanation: 'Python executes `__exit__` on ANY exit from a `with` block—normal completion, `return`, `break`, or exception.'
        }
      ],
      exercise: {
        title: 'Temporary Directory Override Context Manager',
        prompt: 'Implement `@contextmanager def working_directory(path: Path)` that switches `os.chdir(path)` on entry and ALWAYS restores the previous directory in `finally:`.',
        language: 'python',
        starterCode: `from contextlib import contextmanager
from pathlib import Path
import os

@contextmanager
def working_directory(path: Path):
    # Save cwd, chdir(path), yield, and restore in finally
    pass`,
        hint: 'Store `prev = Path.cwd()`, call `os.chdir(path)` inside `try:`, `yield`, and `os.chdir(prev)` inside `finally:`.',
        solutionCode: `from contextlib import contextmanager
from pathlib import Path
import os

@contextmanager
def working_directory(path: Path):
    prev = Path.cwd()
    os.chdir(path)
    try:
        yield path
    finally:
        os.chdir(prev)`
      },
      resources: [
        { title: 'Python Context Managers & `with` Statement', creatorOrSource: 'Corey Schafer (YouTube)', url: 'https://www.youtube.com/results?search_query=Corey+Schafer+Python+context+managers', kind: 'youtube' },
        { title: 'Contextlib, ExitStack & Resource Patterns', creatorOrSource: 'ArjanCodes (YouTube)', url: 'https://www.youtube.com/results?search_query=ArjanCodes+Python+contextmanager+ExitStack', kind: 'youtube' },
        { title: 'contextlib — Python 3 Docs', creatorOrSource: 'Python Software Foundation', url: 'https://docs.python.org/3/library/contextlib.html', kind: 'docs' }
      ]
    },
    {
      id: 'py-type-hints',
      trackId: 'python',
      tier: 'pro-mastery',
      order: 6,
      title: 'Static Type Hints & Protocols',
      subtitle: 'Structural typing (Protocol), generics, TypedDict, and Pydantic boundaries',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['py-data-structures'],
      summary:
        'Modern Python pairs PEP 484 type annotations with static checkers (mypy, pyright) to eliminate whole classes of NoneType and interface mismatch bugs before tests even run. Structural subtyping via `typing.Protocol` unlocks Go-style duck-typed interfaces without brittle inheritance hierarchies.',
      keyPoints: [
        'Use `Protocol` to type dependencies by behavior (e.g., `def send(self, msg: str) -> None`) rather than concrete base classes.',
        'Type hints are not enforced at runtime by Python itself—validate untrusted API/JSON boundaries with Pydantic or dataclasses.',
        'Prefer modern built-in generics (`list[str]`, `dict[str, int]`, `str | None`) introduced in Python 3.9/3.10+.'
      ],
      codeExample: {
        language: 'python',
        filename: 'protocols.py',
        code: `from typing import Protocol

class CacheBackend(Protocol):
    def get(self, key: str) -> bytes | None: ...
    def set(self, key: str, value: bytes, ttl_s: int) -> None: ...

def fetch_profile(user_id: str, cache: CacheBackend) -> bytes:
    cached = cache.get(f"profile:{user_id}")
    if cached is not None:
        return cached
    payload = b'{"status": "ok"}'
    cache.set(f"profile:{user_id}", payload, ttl_s=300)
    return payload`
      },
      proTip: {
        title: 'Never Use Mutable Defaults Like `tags: list[str] = []`',
        body: 'Default arguments are evaluated once at function definition time, sharing one list across all calls. Use `tags: list[str] | None = None` or `field(default_factory=list)` in dataclasses.'
      },
      skillsChecklist: [
        { id: 'py-typ-1', label: 'Define decoupled interfaces using `typing.Protocol` structural subtyping' },
        { id: 'py-typ-2', label: 'Use modern generics (`list[str]`, `dict[str, int]`, `T | None`) and `TypeVar`/`Self`' },
        { id: 'py-typ-3', label: 'Validate untrusted runtime JSON boundaries with Pydantic instead of assuming static hints enforce runtime types' },
        { id: 'py-typ-4', label: 'Avoid shared mutable default arguments in functions and dataclasses' }
      ],
      definitions: [
        { term: 'Structural Subtyping (Protocol)', definition: 'Static duck typing where a class matches an interface simply by defining compatible methods, without explicit inheritance.' },
        { term: 'Runtime Erasure (Annotations)', definition: 'CPython stores type annotations as metadata without raising errors if mismatched arguments are passed at runtime.' },
        { term: 'TypedDict', definition: 'Type annotation describing the exact key names and value types of plain JSON-like `dict` payloads.' },
        { term: 'default_factory', definition: 'Dataclass `field(default_factory=list)` option creating a fresh mutable container per instance.' }
      ],
      quiz: [
        {
          question: 'Why prefer `typing.Protocol` over an Abstract Base Class (ABC) for dependency injection?',
          options: [
            'Protocol enforces types at runtime automatically',
            'Classes satisfy a Protocol structurally just by implementing the matching methods without inheriting from it',
            'ABCs do not work with mypy or pyright',
            'Protocol makes Python skip garbage collection'
          ],
          correctIndex: 1,
          explanation: 'Protocol lets third-party classes and lightweight test doubles satisfy interfaces without coupling via inheritance.'
        },
        {
          question: 'What happens at runtime if you call `def add(a: int, b: int) -> int: return a + b` as `add("hi ", "there")`?',
          options: [
            'Python raises `TypeError` before entering the function',
            'Python ignores the type hints at runtime and returns `"hi there"`',
            'Python casts strings to ints',
            'Raises `SyntaxError`'
          ],
          correctIndex: 1,
          explanation: 'Static type annotations are checked offline by mypy/pyright; CPython does not enforce them at runtime.'
        },
        {
          question: 'What bug occurs in `def append_tag(tag: str, tags: list[str] = []) -> list[str]: tags.append(tag); return tags`?',
          options: [
            'Empty lists are immutable',
            'The default list `[]` is created once at function definition time and shared across all calls that omit `tags`',
            'SyntaxError on `= []`',
            'mypy converts it to a tuple'
          ],
          correctIndex: 1,
          explanation: 'Default argument values evaluate once when `def` runs, causing cross-call state leakage.'
        },
        {
          question: 'Which `dataclass` pattern safely assigns an empty list default to every new instance?',
          options: [
            '`items: list[str] = []`',
            '`items: list[str] = field(default_factory=list)`',
            '`items: list[str] = list()`',
            '`items: tuple[str] = []`'
          ],
          correctIndex: 1,
          explanation: '`field(default_factory=list)` calls `list()` anew for every created dataclass instance.'
        }
      ],
      exercise: {
        title: 'Decouple Notifier Service With typing.Protocol',
        prompt: 'Define a `Notifier(Protocol)` with `send(self, recipient: str, body: str) -> bool` and type-annotate `notify_admin(notifier: Notifier, msg: str) -> bool`.',
        language: 'python',
        starterCode: `from typing import Protocol

# Define Notifier Protocol and notify_admin function
`,
        hint: 'Write `class Notifier(Protocol): def send(self, recipient: str, body: str) -> bool: ...` and call `notifier.send("admin@example.com", msg)`.',
        solutionCode: `from typing import Protocol

class Notifier(Protocol):
    def send(self, recipient: str, body: str) -> bool: ...

def notify_admin(notifier: Notifier, msg: str) -> bool:
    return notifier.send("admin@example.com", msg)`
      },
      resources: [
        { title: 'Python Type Hints & Protocols', creatorOrSource: 'ArjanCodes (YouTube)', url: 'https://www.youtube.com/results?search_query=ArjanCodes+Python+type+hints+Protocol', kind: 'youtube' },
        { title: 'Static Typing with mypy & pyright', creatorOrSource: 'mCoding (YouTube)', url: 'https://www.youtube.com/results?search_query=mCoding+Python+typing+Protocol+generics', kind: 'youtube' },
        { title: 'typing — Python 3 Docs', creatorOrSource: 'Python Software Foundation', url: 'https://docs.python.org/3/library/typing.html', kind: 'docs' }
      ]
    },
    {
      id: 'py-asyncio',
      trackId: 'python',
      tier: 'pro-mastery',
      order: 7,
      title: 'AsyncIO Event Loop & Concurrency',
      subtitle: 'Coroutines, TaskGroup, semaphores, and avoiding blocking traps',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['py-context-managers', 'py-type-hints'],
      summary:
        'AsyncIO provides cooperative multitasking on a single thread via an event loop—ideal for high-concurrency I/O (HTTP clients, database pools, WebSockets). Because tasks yield control only at `await` points, calling a synchronous blocking library like `requests.get()` or `time.sleep()` stalls every concurrent coroutine in the process.',
      keyPoints: [
        'Use Python 3.11+ `async with asyncio.TaskGroup()` for structured concurrency that cancels sibling tasks if one fails.',
        'Wrap unavoidable blocking CPU or sync-SDK calls in `await asyncio.to_thread(fn, *args)` so the event loop stays responsive.',
        'Bound fan-out concurrency with `asyncio.Semaphore(n)` to avoid exhausting DB connections or hitting upstream rate limits.'
      ],
      codeExample: {
        language: 'python',
        filename: 'async_fanout.py',
        code: `import asyncio
import httpx

async def fetch_all_profiles(user_ids: list[str]) -> list[dict]:
    sem = asyncio.Semaphore(10)

    async with httpx.AsyncClient(timeout=5.0) as client:
        async def fetch_one(uid: str) -> dict:
            async with sem:
                resp = await client.get(f"https://api.example.com/users/{uid}")
                resp.raise_for_status()
                return resp.json()

        async with asyncio.TaskGroup() as tg:
            tasks = [tg.create_task(fetch_one(uid)) for uid in user_ids]

    return [t.result() for t in tasks]`
      },
      proTip: {
        title: 'Save References to Background Tasks',
        body: 'Calling `asyncio.create_task(coro())` without keeping a reference allows CPython’s garbage collector to destroy the task mid-execution. Always track fire-and-forget tasks in a `set` or use `TaskGroup`.'
      },
      skillsChecklist: [
        { id: 'py-aio-1', label: 'Run concurrent I/O safely with `asyncio.TaskGroup` structured concurrency' },
        { id: 'py-aio-2', label: 'Throttle outbound concurrency with `asyncio.Semaphore`' },
        { id: 'py-aio-3', label: 'Offload unavoidable blocking SDK/CPU calls via `asyncio.to_thread`' },
        { id: 'py-aio-4', label: 'Prevent background task garbage-collection drops by storing task references' }
      ],
      definitions: [
        { term: 'Coroutine', definition: 'An `async def` function returning an awaitable object that suspends execution at `await` points.' },
        { term: 'Structured Concurrency (TaskGroup)', definition: 'Concurrency block guaranteeing all spawned child tasks complete or get cancelled cleanly before exiting the `async with` scope.' },
        { term: 'asyncio.Semaphore', definition: 'Async counter restricting how many coroutines enter a guarded section simultaneously.' },
        { term: 'Event Loop Starvation', definition: 'Stalling all coroutines on a worker thread by running synchronous blocking I/O (`requests`, `time.sleep`) without `await`.' }
      ],
      quiz: [
        {
          question: 'What happens inside an AsyncIO FastAPI endpoint if you call synchronous `time.sleep(5)` instead of `await asyncio.sleep(5)`?',
          options: [
            'Only that single request pauses while other requests continue normally',
            'The entire event loop thread blocks for 5 seconds, freezing all concurrent requests on that worker',
            'Python automatically offloads time.sleep to a thread pool',
            'FastAPI throws a RuntimeError immediately'
          ],
          correctIndex: 1,
          explanation: 'Synchronous blocking calls never yield control back to the event loop, stalling every concurrent coroutine on that worker.'
        },
        {
          question: 'How do you safely call a legacy synchronous PDF parser (`parse_pdf(data)`) inside an `async def` handler without blocking the loop?',
          options: [
            'Call `parse_pdf(data)` directly',
            'Wrap it in `await asyncio.to_thread(parse_pdf, data)`',
            'Add `async` before the call',
            'Wrap it in `asyncio.create_task`'
          ],
          correctIndex: 1,
          explanation: '`asyncio.to_thread` executes the blocking function on a worker thread while yielding control on the event loop.'
        },
        {
          question: 'What advantage does `async with asyncio.TaskGroup()` have over `asyncio.gather()`?',
          options: [
            'TaskGroup bypasses the GIL',
            'If one task raises, TaskGroup automatically cancels sibling tasks and raises an ExceptionGroup on exit',
            'gather() cannot run coroutines concurrently',
            'TaskGroup runs tasks sequentially'
          ],
          correctIndex: 1,
          explanation: 'TaskGroup enforces structured concurrency so orphaned background tasks never silently continue after a sibling fails.'
        },
        {
          question: 'Why does the Python docs warn against `asyncio.create_task(bg_job())` without assigning the return value?',
          options: [
            'The event loop holds only a weak reference to tasks, so GC can cancel/destroy an unreferenced task mid-run',
            'Python throws a SyntaxError',
            'create_task blocks until completion',
            'It turns the task into a thread'
          ],
          correctIndex: 0,
          explanation: 'Store background tasks in a module-level `set` and discard them via `task.add_done_callback(bg_tasks.discard)`.'
        }
      ],
      exercise: {
        title: 'Rate-Limited Async Batch Processor',
        prompt: 'Complete `process_urls(urls, fetch_fn)` using `asyncio.Semaphore(5)` and `asyncio.TaskGroup` so at most 5 fetches run concurrently.',
        language: 'python',
        starterCode: `import asyncio

async def process_urls(urls: list[str], fetch_fn) -> list[str]:
    # Bound concurrency to 5 with Semaphore and execute with TaskGroup
    pass`,
        hint: 'Define `sem = asyncio.Semaphore(5)`, wrap `async with sem: return await fetch_fn(u)` in a helper, and spawn tasks inside `async with asyncio.TaskGroup() as tg:`.',
        solutionCode: `import asyncio

async def process_urls(urls: list[str], fetch_fn) -> list[str]:
    sem = asyncio.Semaphore(5)

    async def bounded(url: str) -> str:
        async with sem:
            return await fetch_fn(url)

    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(bounded(u)) for u in urls]
    return [t.result() for t in tasks]`
      },
      resources: [
        { title: 'AsyncIO in Python: A Complete Walkthrough', creatorOrSource: 'mCoding / Tech With Tim (YouTube)', url: 'https://www.youtube.com/results?search_query=mCoding+Python+asyncio+complete+guide', kind: 'youtube' },
        { title: 'Structured Concurrency & TaskGroup in Python 3.11+', creatorOrSource: 'ArjanCodes (YouTube)', url: 'https://www.youtube.com/results?search_query=Python+asyncio+TaskGroup+Semaphore', kind: 'youtube' },
        { title: 'asyncio — Python 3 Docs', creatorOrSource: 'Python Software Foundation', url: 'https://docs.python.org/3/library/asyncio.html', kind: 'docs' }
      ]
    },
    {
      id: 'py-fastapi-django',
      trackId: 'python',
      tier: 'pro-mastery',
      order: 8,
      title: 'FastAPI & Django Backend Patterns',
      subtitle: 'ASGI vs. WSGI, dependency injection, Pydantic schemas, and N+1 prevention',
      required: false,
      estimatedMinutes: 35,
      prerequisites: ['py-asyncio', 'py-type-hints'],
      summary:
        'FastAPI builds on Starlette (ASGI) and Pydantic v2 for high-throughput async APIs with automatic OpenAPI validation and clean Dependency Injection (`Depends`). Django provides a batteries-included ORM, migrations, and admin suite where mastering `select_related` / `prefetch_related` prevents N+1 query storms.',
      keyPoints: [
        'In FastAPI, declare CPU-bound or sync-DB endpoints with `def` (runs in AnyIO threadpool) and true async-I/O endpoints with `async def`.',
        'Use `Depends()` for reusable auth, DB session scoping (with `yield`), and tenant context injection.',
        'In Django ORM, pair ForeignKey joins with `select_related()` and reverse/M2M relations with `prefetch_related()`.'
      ],
      codeExample: {
        language: 'python',
        filename: 'fastapi_service.py',
        code: `from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException, status
from pydantic import BaseModel, Field

app = FastAPI()

class OrderCreate(BaseModel):
    sku: str = Field(min_length=3, max_length=32)
    quantity: int = Field(ge=1, le=100)

async def get_current_user_id() -> str:
    # Extracted from verified Bearer token in production
    return "usr_9482"

@app.post("/orders", status_code=status.HTTP_201_CREATED)
async def create_order(
    payload: OrderCreate,
    user_id: Annotated[str, Depends(get_current_user_id)],
) -> dict[str, str | int]:
    if payload.sku.startswith("DISCONTINUED"):
        raise HTTPException(status_code=400, detail="SKU no longer active")
    return {"user_id": user_id, "sku": payload.sku, "quantity": payload.quantity}`
      },
      proTip: {
        title: 'Never Put Sync SQLAlchemy Inside `async def` Routes',
        body: 'In FastAPI, `async def` routes run directly on the event loop thread. Calling synchronous SQLAlchemy or psycopg2 inside `async def` blocks the whole worker—either use async drivers (asyncpg) or change the route to plain `def`.'
      },
      skillsChecklist: [
        { id: 'py-web-1', label: 'Contrast WSGI (sync request-per-thread) vs. ASGI (async event-driven) servers' },
        { id: 'py-web-2', label: 'Validate request/response payloads strictly with Pydantic v2 `BaseModel`' },
        { id: 'py-web-3', label: 'Compose auth and yield-based DB sessions using FastAPI `Depends()`' },
        { id: 'py-web-4', label: 'Eliminate Django/SQLAlchemy N+1 queries using `select_related` and `prefetch_related`' }
      ],
      definitions: [
        { term: 'ASGI', definition: 'Asynchronous Server Gateway Interface enabling Python web frameworks (FastAPI, Starlette) to handle HTTP, WebSockets, and async I/O.' },
        { term: 'Dependency Injection (Depends)', definition: 'FastAPI mechanism resolving shared dependencies (auth user, DB session, pagination) automatically per request.' },
        { term: 'N+1 Query Problem', definition: 'Fetching N parent rows in 1 query and accidentally issuing N extra queries inside a loop for each child relation.' },
        { term: 'select_related vs. prefetch_related', definition: 'Django ORM eager-loading helpers: `select_related` performs a SQL JOIN for single-valued FKs; `prefetch_related` issues a batch `IN` query for M2M/reverse sets.' }
      ],
      quiz: [
        {
          question: 'In Django ORM, how do you avoid issuing 100 extra SQL queries when looping over 100 `Order` rows and accessing `order.customer.email`?',
          options: [
            'Call `Order.objects.all().iterator()`',
            'Use `Order.objects.select_related("customer")` to perform a SQL JOIN in one query',
            'Enable DEBUG=False in settings.py',
            'Convert the QuerySet to a list first'
          ],
          correctIndex: 1,
          explanation: '`select_related("customer")` performs an eager SQL JOIN so related customer fields load in the same query.'
        },
        {
          question: 'Why does changing a FastAPI route from `async def` to `def` fix a stall when using synchronous `psycopg2` database queries?',
          options: [
            'FastAPI compiles `def` routes to C',
            'FastAPI automatically dispatches plain `def` routes onto an AnyIO threadpool instead of blocking the event loop',
            '`def` routes skip Pydantic validation',
            'PostgreSQL detects sync Python functions'
          ],
          correctIndex: 1,
          explanation: '`async def` runs directly on the event loop; `def` runs in a worker threadpool so sync I/O does not freeze the loop.'
        },
        {
          question: 'In a FastAPI `yield` dependency (`def get_db(): db = Session(); try: yield db finally: db.close()`), when does `db.close()` run?',
          options: [
            'Before the endpoint starts',
            'After the endpoint finishes and sends its response (even if an exception occurs)',
            'Only when the server shuts down',
            'Every 60 seconds'
          ],
          correctIndex: 1,
          explanation: 'FastAPI tears down `yield` dependencies cleanly right after the request handler returns or raises.'
        },
        {
          question: 'For a many-to-many relation (`article.tags.all()`), why choose `prefetch_related("tags")` instead of `select_related("tags")` in Django?',
          options: [
            'select_related cannot traverse multi-valued reverse or many-to-many relationships',
            'prefetch_related deletes duplicate tags',
            'select_related is deprecated',
            'prefetch_related runs in Redis'
          ],
          correctIndex: 0,
          explanation: '`select_related` is for single-object ForeignKey/OneToOne joins; `prefetch_related` handles multi-row M2M/reverse sets via a second `WHERE id IN (...)` query.'
        }
      ],
      exercise: {
        title: 'FastAPI Yield DB Dependency + Pydantic Validation',
        prompt: 'Write a FastAPI `get_db()` yield dependency and a `POST /items` endpoint accepting `ItemIn(name: str, price_cents: int >= 1)` returning status 201.',
        language: 'python',
        starterCode: `from fastapi import Depends, FastAPI
from pydantic import BaseModel

app = FastAPI()

# Define ItemIn, get_db() yield dependency, and POST /items
`,
        hint: 'Use `Field(gt=0)` on `price_cents`, `try: yield session finally: session.close()` in `get_db`, and `Annotated[dict, Depends(get_db)]`.',
        solutionCode: `from typing import Annotated
from fastapi import Depends, FastAPI, status
from pydantic import BaseModel, Field

app = FastAPI()

class ItemIn(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    price_cents: int = Field(ge=1)

def get_db():
    session = {"connected": True}
    try:
        yield session
    finally:
        session["connected"] = False

@app.post("/items", status_code=status.HTTP_201_CREATED)
def create_item(item: ItemIn, db: Annotated[dict, Depends(get_db)]):
    return {"name": item.name, "price_cents": item.price_cents, "ok": db["connected"]}`
      },
      resources: [
        { title: 'FastAPI Full Course & Dependency Injection', creatorOrSource: 'ArjanCodes / freeCodeCamp (YouTube)', url: 'https://www.youtube.com/results?search_query=FastAPI+dependency+injection+Pydantic+tutorial', kind: 'youtube' },
        { title: 'Django ORM N+1 Queries & select_related', creatorOrSource: 'BugBytes / Corey Schafer (YouTube)', url: 'https://www.youtube.com/results?search_query=Django+ORM+select_related+prefetch_related+N%2B1', kind: 'youtube' },
        { title: 'FastAPI Dependencies Documentation', creatorOrSource: 'FastAPI Docs', url: 'https://fastapi.tiangolo.com/tutorial/dependencies/', kind: 'docs' }
      ]
    }
  ]
};
