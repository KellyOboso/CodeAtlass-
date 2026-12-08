import type { RoadmapTrack } from '../../types/roadmap';

export const PRO_ENGINEERING_TRACK: RoadmapTrack = {
  id: 'pro-engineering',
  name: 'Pro Engineering',
  shortName: 'Pro Eng',
  tagline: 'CS core & Big-O, Git internals, SQL indexing, HTTP/TLS, OAuth2/OWASP security, Linux, Docker & System Design.',
  accentColor: '#38BDF8',
  nodes: [
    {
      id: 'pro-dsa-bigo',
      trackId: 'pro-engineering',
      tier: 'foundations',
      order: 1,
      title: 'Big-O, Data Structures & Algorithms',
      subtitle: 'Hash maps, trees, heaps, graphs (BFS/DFS), and amortized complexity',
      required: true,
      estimatedMinutes: 35,
      prerequisites: [],
      summary:
        'Big-O characterizes worst-case or amortized growth of runtime and memory as input size N scales. Mastering core primitives—hash maps for O(1) lookup, heaps for top-K priority queues, tries for prefix search, and BFS/DFS for graph traversal—lets engineers diagnose slow endpoints and design scalable algorithms under pressure.',
      keyPoints: [
        'Distinguish time complexity from space complexity; hash-based memoization often trades O(n) memory to cut O(n^2) time down to O(n).',
        'Use a min-heap of size K to find the top-K largest elements from a stream in O(N log K) time and O(K) space.',
        'Use BFS for shortest unweighted paths and topological sort (Kahn’s algorithm) for dependency DAG scheduling.'
      ],
      codeExample: {
        language: 'typescript',
        filename: 'topo-sort.ts',
        code: `export function topologicalSort(
  nodes: string[],
  edges: Array<[prereq: string, dependent: string]>
): string[] {
  const inDegree = new Map<string, number>(nodes.map((n) => [n, 0]));
  const adj = new Map<string, string[]>(nodes.map((n) => [n, []]));

  for (const [u, v] of edges) {
    adj.get(u)?.push(v);
    inDegree.set(v, (inDegree.get(v) ?? 0) + 1);
  }

  const queue = nodes.filter((n) => inDegree.get(n) === 0);
  const order: string[] = [];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    order.push(curr);
    for (const next of adj.get(curr) ?? []) {
      const deg = (inDegree.get(next) ?? 0) - 1;
      inDegree.set(next, deg);
      if (deg === 0) queue.push(next);
    }
  }
  if (order.length !== nodes.length) throw new Error('Cycle detected');
  return order;
}`
      },
      proTip: {
        title: 'Beware O(N) Hidden Inside String Concatenation or `array.shift()`',
        body: 'Calling `queue.shift()` on a standard JS array inside a loop is O(N) per pop, turning an O(V+E) BFS into O(V^2) on large graphs. Use a head-index pointer (`head++`) or ring buffer for production queues.'
      },
      skillsChecklist: [
        { id: 'pro-dsa-1', label: 'Analyze worst-case and amortized Big-O time & space complexity' },
        { id: 'pro-dsa-2', label: 'Apply hash maps, sliding windows, and two-pointer patterns to eliminate O(N^2) scans' },
        { id: 'pro-dsa-3', label: 'Solve top-K streaming problems in O(N log K) using heaps' },
        { id: 'pro-dsa-4', label: 'Traverse graphs with BFS/DFS and detect cycles via Kahn’s topological sort' }
      ],
      definitions: [
        { term: 'Amortized Complexity', definition: 'Average cost per operation over a worst-case sequence (e.g., dynamic array resize gives O(1) amortized append).' },
        { term: 'Min-Heap / Priority Queue', definition: 'Complete binary tree keeping the smallest element at the root with O(log N) insert/pop and O(1) peek.' },
        { term: 'Topological Sort', definition: 'Linear ordering of vertices in a Directed Acyclic Graph (DAG) where every prerequisite edge `u -> v` puts `u` before `v`.' },
        { term: 'Sliding Window', definition: 'Two-pointer range pattern maintaining running state across contiguous subarrays/substrings in O(N) time.' }
      ],
      quiz: [
        {
          question: 'What is the time and space complexity of finding the 10 largest scores in a stream of 10 million events using a min-heap?',
          options: [
            'O(N log N) time, O(N) space',
            'O(N log K) time, O(K) space (where K = 10)',
            'O(N^2) time, O(1) space',
            'O(K log N) time, O(N) space'
          ],
          correctIndex: 1,
          explanation: 'A min-heap capped at size K = 10 runs O(log K) per element and uses O(K) memory.'
        },
        {
          question: 'Why does replacing `const curr = queue.shift()` with `const curr = queue[head++]` fix a latency spike in a 100,000-node JS BFS?',
          options: [
            'Array.shift() copies and shifts every remaining index down by 1 in O(N), making total BFS O(N^2)',
            'head++ uses WebAssembly automatically',
            'Array.shift() triggers garbage collection on every item',
            'head++ sorts the queue'
          ],
          correctIndex: 0,
          explanation: 'Shifting elements in a contiguous array costs O(N) per pop; advancing a head index is O(1).'
        },
        {
          question: 'Which traversal guarantees finding the shortest path (fewest hops) between two nodes in an unweighted social graph?',
          options: ['DFS', 'BFS', 'Topological Sort', 'Binary Search'],
          correctIndex: 1,
          explanation: 'Breadth-First Search explores nodes level-by-level by hop count, guaranteeing the shortest unweighted path first.'
        },
        {
          question: 'What does `order.length < nodes.length` indicate at the end of Kahn’s topological sort?',
          options: [
            'The graph is disconnected',
            'The graph contains at least one cycle (circular dependency)',
            'There are duplicate edges',
            'Every node has in-degree 0'
          ],
          correctIndex: 1,
          explanation: 'Nodes inside a cycle never reach in-degree 0, leaving them unprocessed after the queue empties.'
        }
      ],
      exercise: {
        title: 'Longest Substring Without Repeating Characters (O(N))',
        prompt: 'Implement `lengthOfLongestUnique(s: string): number` in O(n) time using a sliding window and a `Map<string, number>` tracking last seen index.',
        language: 'typescript',
        starterCode: `export function lengthOfLongestUnique(s: string): number {
  // Return length of longest substring without duplicate characters
  return 0;
}`,
        hint: 'Maintain `left = 0`; when `lastSeen.has(ch)` and `lastSeen.get(ch)! >= left`, jump `left = lastSeen.get(ch)! + 1`.',
        solutionCode: `export function lengthOfLongestUnique(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right += 1) {
    const ch = s[right];
    const prev = lastSeen.get(ch);
    if (prev !== undefined && prev >= left) {
      left = prev + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`
      },
      resources: [
        { title: 'Algorithms & Data Structures Full Course', creatorOrSource: 'freeCodeCamp / NeetCode (YouTube)', url: 'https://www.youtube.com/results?search_query=NeetCode+data+structures+algorithms+big+o', kind: 'youtube' },
        { title: 'Graph Algorithms: BFS, DFS & Topological Sort', creatorOrSource: 'WilliamFiset (YouTube)', url: 'https://www.youtube.com/results?search_query=WilliamFiset+topological+sort+BFS+DFS', kind: 'youtube' },
        { title: 'VisuAlgo — Algorithm Visualizations', creatorOrSource: 'VisuAlgo', url: 'https://visualgo.net/en', kind: 'docs' }
      ]
    },
    {
      id: 'pro-git-workflows',
      trackId: 'pro-engineering',
      tier: 'foundations',
      order: 2,
      title: 'Git Internals, Workflows & Rebasing',
      subtitle: 'Commit DAGs, interactive rebase, cherry-pick, bisect, and reflog recovery',
      required: true,
      estimatedMinutes: 25,
      prerequisites: [],
      summary:
        'Git stores content as an immutable Directed Acyclic Graph (DAG) of blob, tree, and commit snapshots—branches are simply 41-byte files pointing to a commit SHA. Mastering `git rebase -i`, `git bisect`, and `git reflog` keeps team history clean, locates regressions in O(log N) commits, and recovers almost any botched reset.',
      keyPoints: [
        'Use `git rebase main` to replay local feature commits onto an updated main branch; never rebase commits already pushed to a shared branch.',
        'Always use `git push --force-with-lease` instead of `--force` so you never overwrite a teammate’s newly pushed commits.',
        'Use `git bisect start HEAD v1.4.0` to binary-search thousands of commits in ~10 steps to pinpoint a regression.'
      ],
      codeExample: {
        language: 'bash',
        filename: 'git-ops.sh',
        code: `# 1. Update local feature branch cleanly onto latest origin/main
git fetch origin
git rebase origin/main

# 2. Squash WIP commits before opening PR
git rebase -i HEAD~4

# 3. Safely push rebased personal branch (fails if remote moved unexpectedly)
git push --force-with-lease origin feat/oauth-pkce

# 4. Recover an accidentally reset branch using local reflog
git reflog -n 10
git checkout -b recovered-work HEAD@{2}`
      },
      proTip: {
        title: 'Commit History Is Almost Never Lost Locally',
        body: 'Even after `git reset --hard` or a bad rebase, dangling commits remain in Git’s object store for ~30 days. `git reflog` lists every recent HEAD pointer so you can restore any prior state in seconds.'
      },
      skillsChecklist: [
        { id: 'pro-git-1', label: 'Explain Git’s content-addressable object model (blob, tree, commit, ref)' },
        { id: 'pro-git-2', label: 'Squash/fixup messy WIP commits with `git rebase -i` and push safely via `--force-with-lease`' },
        { id: 'pro-git-3', label: 'Hunt down regression commits in O(log N) steps using `git bisect`' },
        { id: 'pro-git-4', label: 'Recover lost commits after a bad reset or rebase using `git reflog`' }
      ],
      definitions: [
        { term: 'Rebase', definition: 'Replaying commits from one branch on top of another base commit, creating new commit SHAs for a linear history.' },
        { term: '--force-with-lease', definition: 'Safer force push that rejects the update if the remote branch contains commits you have not fetched yet.' },
        { term: 'git bisect', definition: 'Binary-search workflow isolating the exact commit that introduced a bug between a known good and bad ref.' },
        { term: 'git reflog', definition: 'Local journal recording every movement of `HEAD` and branch pointers for recovery.' }
      ],
      quiz: [
        {
          question: 'Why is `git push --force-with-lease` strongly preferred over `git push --force` after rebasing a feature branch?',
          options: [
            'It compresses the packfile twice as fast',
            'It aborts the push if the remote branch was updated by someone else since your last fetch',
            'It automatically creates a pull request',
            'It skips Git pre-push hooks'
          ],
          correctIndex: 1,
          explanation: '`--force-with-lease` checks the expected remote SHA first so collaborators’ commits aren’t wiped.'
        },
        {
          question: 'Why should you NEVER rebase commits that are already on a shared `main` branch?',
          options: [
            'Git forbids rebasing `main`',
            'Rebasing rewrites commit SHAs, diverging history for every teammate and causing duplicate merge nightmares',
            'Rebase deletes untracked files',
            'Rebase strips commit authors'
          ],
          correctIndex: 1,
          explanation: 'Rewriting shared history forces everyone else to reconcile divergent SHAs for identical changes.'
        },
        {
          question: 'You accidentally ran `git reset --hard HEAD~3` on unpushed work. How can you recover those 3 commits?',
          options: [
            'They are permanently erased from disk',
            'Find the previous commit SHA in `git reflog` and run `git checkout -b rescue <sha>` or `git reset --hard <sha>`',
            'Run `git pull --rebase`',
            'Run `git clean -fd`'
          ],
          correctIndex: 1,
          explanation: 'Committed snapshots stay in `.git/objects` until GC runs and are indexed in `git reflog`.'
        },
        {
          question: 'Roughly how many steps does `git bisect` take to locate a regression across 1,024 commits?',
          options: ['~10 steps (log2 1024)', '~512 steps', '~100 steps', '1,024 steps'],
          correctIndex: 0,
          explanation: '`git bisect` uses binary search (`O(log2 N)`), finding the breaking commit in 10 checks.'
        }
      ],
      exercise: {
        title: 'Automate Regression Discovery With git bisect run',
        prompt: 'Write the bash command sequence to bisect between `v2.0.0` (good) and `HEAD` (bad) automatically using `npm test` as the bisect predicate.',
        language: 'bash',
        starterCode: `# Start bisect, mark bad and good refs, and run automated bisect with npm test
`,
        hint: 'Use `git bisect start HEAD v2.0.0`, `git bisect run npm test`, and `git bisect reset` when done.',
        solutionCode: `git bisect start HEAD v2.0.0
git bisect run npm test
# Inspect the printed first bad commit, then exit bisect mode:
git bisect reset`
      },
      resources: [
        { title: 'Git Internals & How Git Actually Works', creatorOrSource: 'Fireship / ByteByteGo (YouTube)', url: 'https://www.youtube.com/results?search_query=Git+internals+DAG+blob+tree+commit', kind: 'youtube' },
        { title: 'Git Rebase, Bisect & Reflog Mastery', creatorOrSource: 'Corey Schafer / Traversy (YouTube)', url: 'https://www.youtube.com/results?search_query=git+rebase+interactive+bisect+reflog', kind: 'youtube' },
        { title: 'Pro Git Book — Git Internals', creatorOrSource: 'Git SCM Docs', url: 'https://git-scm.com/book/en/v2/Git-Internals-Git-Objects', kind: 'docs' }
      ]
    },
    {
      id: 'pro-sql-indexing',
      trackId: 'pro-engineering',
      tier: 'intermediate',
      order: 3,
      title: 'Relational DB Indexing & SQL Optimization',
      subtitle: 'B-Tree indexes, composite column order, EXPLAIN ANALYZE, and N+1 queries',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['pro-dsa-bigo'],
      summary:
        'A missing index turns a 0.4ms B-Tree lookup into a multi-second sequential table scan under load. Understanding leftmost prefix ordering on composite indexes, covering indexes (`INCLUDE`), keyset pagination (`WHERE id > last_id`), and `EXPLAIN (ANALYZE, BUFFERS)` eliminates 90% of database production incidents.',
      keyPoints: [
        'Composite index `(tenant_id, created_at)` speeds up queries on `(tenant_id)` and `(tenant_id, created_at)`, NOT `(created_at)` alone.',
        'Order composite index columns: Equality predicates first (`=`), then Range predicates (`>`, `BETWEEN`, `ORDER BY`).',
        'Replace deep `OFFSET 50000` pagination with keyset (cursor) pagination using an indexed `(created_at, id)` tuple.'
      ],
      codeExample: {
        language: 'sql',
        filename: 'index_tuning.sql',
        code: `-- Composite partial index: equality column first, sort column second
CREATE INDEX CONCURRENTLY idx_orders_tenant_open_created
  ON orders (tenant_id, created_at DESC)
  INCLUDE (total_cents)
  WHERE status = 'open';

-- Keyset pagination: constant O(log N) regardless of page depth
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total_cents, created_at
FROM orders
WHERE tenant_id = 'ten_842'
  AND status = 'open'
  AND (created_at, id) < ('2026-04-01T12:00:00Z', 99412)
ORDER BY created_at DESC, id DESC
LIMIT 25;`
      },
      proTip: {
        title: 'Use `CREATE INDEX CONCURRENTLY` in Production Postgres',
        body: 'Standard `CREATE INDEX` acquires a SHARE lock that blocks all writes (`INSERT`, `UPDATE`, `DELETE`) on the table until finished. Always pass `CONCURRENTLY` on live production tables.'
      },
      skillsChecklist: [
        { id: 'pro-sql-1', label: 'Order composite B-Tree index columns using the Equality -> Range -> Sort rule' },
        { id: 'pro-sql-2', label: 'Read `EXPLAIN (ANALYZE, BUFFERS)` plans to spot Seq Scans vs Index-Only Scans' },
        { id: 'pro-sql-3', label: 'Replace slow `OFFSET` pagination with O(log N) keyset cursor pagination' },
        { id: 'pro-sql-4', label: 'Add partial and covering (`INCLUDE`) indexes without locking live writes' }
      ],
      definitions: [
        { term: 'B-Tree Index', definition: 'Balanced search tree storing sorted keys and heap pointers for O(log N) equality and range scans.' },
        { term: 'Covering Index (INCLUDE)', definition: 'Index storing non-key payload columns so Postgres answers queries via Index-Only Scan without touching heap pages.' },
        { term: 'Keyset Pagination', definition: 'Cursor paging (`WHERE (ts, id) < ($1, $2)`) that jumps directly via index instead of scanning and discarding `OFFSET` rows.' },
        { term: 'Partial Index', definition: 'Smaller index filtered by a `WHERE` predicate (e.g. `WHERE deleted_at IS NULL`) indexing only hot active rows.' }
      ],
      quiz: [
        {
          question: 'Given a composite B-Tree index on `(organization_id, status, created_at)`, which query CANNOT effectively use the index?',
          options: [
            "WHERE organization_id = 5 AND status = 'active'",
            'WHERE organization_id = 5 ORDER BY status',
            "WHERE created_at >= '2026-01-01'",
            "WHERE organization_id = 5 AND status = 'active' AND created_at > '2026-01-01'"
          ],
          correctIndex: 2,
          explanation: 'A B-Tree index sorts from the leftmost column (`organization_id`); querying `created_at` alone skips the prefix.'
        },
        {
          question: 'Why does `SELECT * FROM events ORDER BY id LIMIT 20 OFFSET 500000` degrade as page number grows?',
          options: [
            'SQL forbids OFFSET above 10,000',
            'The database must still scan and count past all 500,020 rows before discarding the first 500,000',
            'OFFSET disables primary keys',
            'LIMIT runs before ORDER BY'
          ],
          correctIndex: 1,
          explanation: 'Deep `OFFSET` scales linearly O(offset + limit); keyset pagination (`WHERE id > last_id LIMIT 20`) stays O(log N).'
        },
        {
          question: 'Why does adding `WHERE LOWER(email) = \'ada@dev.io\'` bypass a standard index on `orders(email)`?',
          options: [
            'LOWER() returns NULL',
            'Wrapping an indexed column in a function prevents matching raw B-Tree keys unless you create an expression index on `(LOWER(email))`',
            'Strings cannot be indexed',
            'Single quotes disable indexes'
          ],
          correctIndex: 1,
          explanation: 'Keep predicates sargable (avoid functions on indexed columns) or index the exact expression `(LOWER(email))`.'
        },
        {
          question: 'What is the operational risk of running `CREATE INDEX idx_users_email ON users(email);` on a 100M-row live Postgres table?',
          options: [
            'It deletes duplicate rows',
            'It holds a lock blocking all INSERT/UPDATE/DELETE writes until index construction finishes; use `CONCURRENTLY` instead',
            'It restarts Postgres',
            'It drops foreign keys'
          ],
          correctIndex: 1,
          explanation: '`CREATE INDEX CONCURRENTLY` builds the index in two passes without blocking concurrent table writes.'
        }
      ],
      exercise: {
        title: 'Design a Covering Partial Index & Keyset Query',
        prompt: 'Write a non-blocking partial covering index on `jobs(queue_name, scheduled_at, id)` covering `payload` ONLY for `status = \'pending\'`, plus the keyset query fetching the next 20 jobs.',
        language: 'sql',
        starterCode: `-- 1. Create non-blocking partial covering index
-- 2. Select next 20 pending jobs for queue = 'emails' after cursor (ts, id)
`,
        hint: 'Use `CREATE INDEX CONCURRENTLY ... ON jobs (queue_name, scheduled_at, id) INCLUDE (payload) WHERE status = \'pending\';`.',
        solutionCode: `CREATE INDEX CONCURRENTLY idx_jobs_pending_queue
  ON jobs (queue_name, scheduled_at ASC, id ASC)
  INCLUDE (payload)
  WHERE status = 'pending';

SELECT id, scheduled_at, payload
FROM jobs
WHERE queue_name = 'emails'
  AND status = 'pending'
  AND (scheduled_at, id) > ('2026-04-01T00:00:00Z', 1000)
ORDER BY scheduled_at ASC, id ASC
LIMIT 20;`
      },
      resources: [
        { title: 'Database Indexing & B-Trees Explained', creatorOrSource: 'Hussein Nasser (YouTube)', url: 'https://www.youtube.com/results?search_query=Hussein+Nasser+database+indexing+B-Tree', kind: 'youtube' },
        { title: 'Postgres EXPLAIN ANALYZE & Query Tuning', creatorOrSource: 'Hussein Nasser / ByteByteGo (YouTube)', url: 'https://www.youtube.com/results?search_query=PostgreSQL+EXPLAIN+ANALYZE+tuning', kind: 'youtube' },
        { title: 'Indexes in PostgreSQL — Official Docs', creatorOrSource: 'PostgreSQL Docs', url: 'https://www.postgresql.org/docs/current/indexes.html', kind: 'docs' }
      ]
    },
    {
      id: 'pro-http-caching',
      trackId: 'pro-engineering',
      tier: 'intermediate',
      order: 4,
      title: 'HTTP/HTTPS, TLS & Caching Architecture',
      subtitle: 'HTTP/2 multiplexing, HTTP/3 QUIC, Cache-Control directives, and ETags',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['pro-git-workflows'],
      summary:
        'HTTP/2 eliminates application-layer head-of-line blocking by multiplexing streams over one TCP connection, while HTTP/3 over QUIC removes TCP-level packet stall across mobile networks. Combined with CDN-friendly `Cache-Control` headers (`immutable` for hashed assets, `stale-while-revalidate` + `ETag` for dynamic JSON), well-tuned HTTP cuts backend load dramatically.',
      keyPoints: [
        'Use `Cache-Control: public, max-age=31536000, immutable` strictly for content-hashed static bundles (`app.8f3a1c.js`).',
        'Set `Cache-Control: no-cache` on `index.html` (which means "revalidate with ETag/Last-Modified before serving", not "never store").',
        'Understand TLS 1.3 1-RTT handshakes and why HSTS (`Strict-Transport-Security`) blocks SSL-stripping downgrades.'
      ],
      codeExample: {
        language: 'typescript',
        filename: 'cache-headers.ts',
        code: `import type { Request, Response } from 'express';
import crypto from 'node:crypto';

export function sendCacheableJson(req: Request, res: Response, payload: unknown): void {
  const body = JSON.stringify(payload);
  const etag = \`"\${crypto.createHash('sha256').update(body).digest('base64url').slice(0, 16)}"\`;

  res.setHeader('Cache-Control', 'private, max-age=60, stale-while-revalidate=300');
  res.setHeader('ETag', etag);

  if (req.headers['if-none-match'] === etag) {
    res.status(304).end();
    return;
  }
  res.type('application/json').send(body);
}`
      },
      proTip: {
        title: '`no-cache` Does Not Mean "Do Not Store"',
        body: 'In HTTP caching, `no-cache` tells caches they MAY store the response but MUST revalidate with the origin server before reusing it. Use `Cache-Control: no-store` for sensitive PII or financial responses.'
      },
      skillsChecklist: [
        { id: 'pro-http-1', label: 'Contrast HTTP/1.1, HTTP/2 multiplexed TCP, and HTTP/3 QUIC UDP transport' },
        { id: 'pro-http-2', label: 'Configure `Cache-Control` policies for hashed bundles, HTML shells, and private APIs' },
        { id: 'pro-http-3', label: 'Implement conditional GET validation using `ETag`, `If-None-Match`, and `304 Not Modified`' },
        { id: 'pro-http-4', label: 'Explain TLS 1.3 handshake flow and `Strict-Transport-Security` (HSTS)' }
      ],
      definitions: [
        { term: 'ETag', definition: 'Opaque response version token validated via `If-None-Match` so unchanged resources return lightweight `304 Not Modified`.' },
        { term: 'Cache-Control: no-store', definition: 'Strongest privacy directive forbidding browsers and CDNs from storing response bytes anywhere.' },
        { term: 'Head-of-Line (HoL) Blocking', definition: 'Stall where one lost TCP packet delays all multiplexed HTTP/2 streams sharing that single TCP socket (solved by HTTP/3 QUIC).' },
        { term: 'HSTS', definition: 'Response header forcing browsers to upgrade all future requests for a domain directly to HTTPS.' }
      ],
      quiz: [
        {
          question: 'Which `Cache-Control` directive prevents browsers and proxies from writing sensitive response bytes to disk or memory cache at all?',
          options: ['no-cache', 'must-revalidate', 'no-store', 'max-age=0'],
          correctIndex: 2,
          explanation: 'Only `no-store` forbids caching the response completely; `no-cache` still stores it for conditional revalidation.'
        },
        {
          question: 'Why should `public, max-age=31536000, immutable` NEVER be set on `/index.html`?',
          options: [
            'Browsers ignore immutable on HTML',
            'Users would remain stuck on stale HTML referencing old/deleted JS chunk hashes for up to a year',
            'immutable disables HTTPS',
            'CDNs return 404 for HTML'
          ],
          correctIndex: 1,
          explanation: 'Only content-hashed filenames (`app.92f1a.js`) are safe for 1-year `immutable` caching; `index.html` must revalidate (`no-cache`).'
        },
        {
          question: 'What problem does HTTP/3 over QUIC solve that HTTP/2 over TCP still suffers from on lossy cellular networks?',
          options: [
            'Missing JSON compression',
            'TCP-level head-of-line blocking where one dropped packet stalls all multiplexed streams',
            'Lack of TLS encryption',
            'Port 443 conflicts'
          ],
          correctIndex: 1,
          explanation: 'QUIC multiplexes independent UDP streams so packet loss in one stream does not block unrelated streams.'
        },
        {
          question: 'When a client sends `If-None-Match: "abc123"` and the resource still matches `"abc123"`, what HTTP status code should the server return?',
          options: ['200 OK with empty body', '304 Not Modified with no body', '204 No Content', '412 Precondition Failed'],
          correctIndex: 1,
          explanation: '`304 Not Modified` lets the client reuse its cached payload while skipping body transfer.'
        }
      ],
      exercise: {
        title: 'Choose & Apply Correct Cache-Control Headers',
        prompt: 'Write `applyCachePolicy(res, kind)` setting proper headers for `"hashed-asset"`, `"html-entry"`, and `"sensitive-pii"`.',
        language: 'typescript',
        starterCode: `import type { Response } from 'express';

export function applyCachePolicy(
  res: Response,
  kind: 'hashed-asset' | 'html-entry' | 'sensitive-pii'
): void {
  // Set Cache-Control appropriately for each kind
}`,
        hint: 'Use `public, max-age=31536000, immutable` for hashed-asset, `no-cache` for html-entry, and `no-store` for sensitive-pii.',
        solutionCode: `import type { Response } from 'express';

export function applyCachePolicy(
  res: Response,
  kind: 'hashed-asset' | 'html-entry' | 'sensitive-pii'
): void {
  if (kind === 'hashed-asset') {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (kind === 'html-entry') {
    res.setHeader('Cache-Control', 'no-cache');
  } else {
    res.setHeader('Cache-Control', 'no-store');
  }
}`
      },
      resources: [
        { title: 'HTTP/1.1 vs HTTP/2 vs HTTP/3 QUIC', creatorOrSource: 'ByteByteGo / Hussein Nasser (YouTube)', url: 'https://www.youtube.com/results?search_query=HTTP+2+vs+HTTP+3+QUIC+explained', kind: 'youtube' },
        { title: 'HTTP Caching, ETags & Cache-Control', creatorOrSource: 'Hussein Nasser / Fireship (YouTube)', url: 'https://www.youtube.com/results?search_query=HTTP+Cache-Control+ETag+304+explained', kind: 'youtube' },
        { title: 'HTTP caching — MDN Web Docs', creatorOrSource: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching', kind: 'docs' }
      ]
    },
    {
      id: 'pro-auth-owasp',
      trackId: 'pro-engineering',
      tier: 'intermediate',
      order: 5,
      title: 'Auth (JWT, OAuth2) & OWASP Security',
      subtitle: 'OAuth2 PKCE, HttpOnly cookies, CSRF, XSS, SQLi, and Argon2id',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['pro-http-caching', 'pro-sql-indexing'],
      summary:
        'Modern auth separates Authentication (OIDC / who you are) from Authorization (OAuth2 / what scopes you hold). SPAs must use Authorization Code Flow with PKCE rather than the deprecated Implicit flow. Defending against OWASP Top 10 requires parameterized SQL queries, strict output encoding against XSS, `HttpOnly; SameSite=Lax; Secure` cookies, and server-side RBAC checks on every endpoint.',
      keyPoints: [
        'Store session IDs or refresh tokens in `HttpOnly; Secure; SameSite=Lax` cookies—never in `localStorage` where XSS can exfiltrate them.',
        'Always verify JWT `alg`, `iss`, `aud`, and `exp` claims server-side; never trust client-supplied user IDs without ownership checks (IDOR).',
        'Hash passwords with Argon2id (or bcrypt) with per-user salts, never raw SHA-256.'
      ],
      codeExample: {
        language: 'typescript',
        filename: 'auth-middleware.ts',
        code: `import type { Request, Response, NextFunction } from 'express';

// Always enforce ownership (prevents Broken Object Level Authorization / IDOR)
export async function getInvoice(req: Request, res: Response, next: NextFunction) {
  try {
    const authUserId = req.user?.id;
    if (!authUserId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    // Parameterized query scoped by authenticated owner
    const invoice = await db.queryOne(
      'SELECT id, amount_cents, status FROM invoices WHERE id = $1 AND owner_id = $2',
      [req.params.invoiceId, authUserId]
    );
    if (!invoice) {
      return res.status(404).json({ error: 'Invoice not found' });
    }
    return res.json(invoice);
  } catch (err) {
    return next(err);
  }
}`
      },
      proTip: {
        title: 'Broken Access Control (IDOR) Is #1 in OWASP Top 10',
        body: 'Checking `if (!req.user)` is not enough. If `/api/orders/1042` queries `WHERE id = 1042` without checking `AND owner_id = req.user.id`, any logged-in user can enumerate every customer’s orders.'
      },
      skillsChecklist: [
        { id: 'pro-sec-1', label: 'Explain OAuth2 Authorization Code + PKCE flow and why Implicit flow is deprecated' },
        { id: 'pro-sec-2', label: 'Harden session cookies with `HttpOnly`, `Secure`, and `SameSite=Lax`' },
        { id: 'pro-sec-3', label: 'Eliminate SQLi (parameterized queries), XSS (safe DOM bindings/CSP), and IDOR (ownership checks)' },
        { id: 'pro-sec-4', label: 'Hash passwords with memory-hard `Argon2id` or `bcrypt` instead of fast SHA-256' }
      ],
      definitions: [
        { term: 'PKCE', definition: 'Proof Key for Code Exchange—cryptographic `code_verifier`/`code_challenge` preventing OAuth2 authorization code interception.' },
        { term: 'IDOR / BOLA', definition: 'Insecure Direct Object Reference where an endpoint checks login status but forgets to verify the caller owns the requested record ID.' },
        { term: 'XSS vs. CSRF', definition: 'XSS injects malicious JavaScript into a site; CSRF tricks a user’s browser into sending unintended authenticated cookies to a site.' },
        { term: 'Argon2id', definition: 'Modern memory-hard password hashing algorithm resistant to GPU/ASIC brute-force cracking.' }
      ],
      quiz: [
        {
          question: 'Why should long-lived refresh tokens or session cookies be stored in `HttpOnly` cookies instead of `localStorage`?',
          options: [
            'localStorage is cleared every 5 minutes',
            'HttpOnly cookies cannot be read by JavaScript, protecting credentials from XSS token theft',
            'HttpOnly cookies automatically prevent SQL injection',
            'Browsers limit localStorage to 64 bytes'
          ],
          correctIndex: 1,
          explanation: 'Any XSS payload or compromised third-party script can read `localStorage`; `HttpOnly` blocks JS access.'
        },
        {
          question: 'Why is SHA-256 unsafe for storing user passwords even with a random per-user salt?',
          options: [
            'SHA-256 is reversible',
            'SHA-256 is designed to be blazingly fast on GPUs, enabling billions of password guesses per second; use Argon2id/bcrypt',
            'SHA-256 outputs variable lengths',
            'Salts break SHA-256'
          ],
          correctIndex: 1,
          explanation: 'Password hashing requires intentionally slow, memory-hard key derivation functions (Argon2id).'
        },
        {
          question: "What vulnerability exists in `db.query(\`SELECT * FROM users WHERE email = '${req.body.email}'\`)`?",
          options: [
            'CSRF',
            'SQL Injection — user input is concatenated directly into SQL syntax instead of parameterized `$1` placeholders',
            'IDOR',
            'Open Redirect'
          ],
          correctIndex: 1,
          explanation: 'Always pass user inputs as bound query parameters (`$1`, `?`), never interpolated SQL strings.'
        },
        {
          question: 'In JWT verification, why must your server explicitly pass an allowlist of algorithms (e.g. `algorithms: ["RS256"]`)?',
          options: [
            'To compress the JWT payload',
            'To prevent `alg: "none"` or asymmetric-to-HMAC key-confusion signature bypass attacks',
            'To skip expiration checks',
            'Because JWTs expire without `algorithms`'
          ],
          correctIndex: 1,
          explanation: 'Trusting the unverified token header’s `alg` field historically allowed attackers to forge tokens.'
        }
      ],
      exercise: {
        title: 'Patch SQL Injection & IDOR in an Express Handler',
        prompt: 'Fix both vulnerabilities in this order-cancellation handler: eliminate string-interpolated SQL and enforce ownership (`user_id = authUserId`).',
        language: 'typescript',
        starterCode: `export async function cancelOrder(req, res, db) {
  const orderId = req.params.id;
  await db.query(\`UPDATE orders SET status = 'cancelled' WHERE id = '\${orderId}'\`);
  res.json({ cancelled: true });
}`,
        hint: 'Check `req.user?.id` (401 if missing), pass `[orderId, req.user.id]` as `$1, $2` parameters, and check `rowCount === 0` for 404.',
        solutionCode: `export async function cancelOrder(req, res, db) {
  const authUserId = req.user?.id;
  if (!authUserId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const result = await db.query(
    "UPDATE orders SET status = 'cancelled' WHERE id = $1 AND user_id = $2 RETURNING id",
    [req.params.id, authUserId]
  );
  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'Order not found' });
  }
  return res.json({ cancelled: true });
}`
      },
      resources: [
        { title: 'OAuth 2.0, OIDC & PKCE Clearly Explained', creatorOrSource: 'OktaDev / ByteByteGo (YouTube)', url: 'https://www.youtube.com/results?search_query=OAuth2+PKCE+OIDC+explained+simply', kind: 'youtube' },
        { title: 'OWASP Top 10 Vulnerabilities for Developers', creatorOrSource: 'Fireship / LiveOverflow (YouTube)', url: 'https://www.youtube.com/results?search_query=OWASP+top+10+XSS+CSRF+SQL+injection+IDOR', kind: 'youtube' },
        { title: 'OWASP Cheat Sheet Series', creatorOrSource: 'OWASP Foundation', url: 'https://cheatsheetseries.owasp.org/', kind: 'docs' }
      ]
    },
    {
      id: 'pro-linux-cli',
      trackId: 'pro-engineering',
      tier: 'pro-mastery',
      order: 6,
      title: 'Linux CLI, Processes & Networking',
      subtitle: 'Signals (SIGTERM/SIGKILL), pipes, ss/lsof, systemd, and exit codes',
      required: false,
      estimatedMinutes: 30,
      prerequisites: ['pro-http-caching'],
      summary:
        'Production backend services run overwhelmingly on Linux containers and VMs. Knowing how processes handle `SIGTERM` vs. `SIGKILL`, diagnosing port conflicts and open file descriptors with `ss` and `lsof`, and composing `jq`/`awk`/`grep` pipelines lets you debug live outages without guesswork.',
      keyPoints: [
        'Handle `SIGTERM` in Node/Python servers to drain in-flight HTTP requests gracefully before Kubernetes sends `SIGKILL` after the grace period.',
        'Use `ss -tulpn` to inspect listening sockets and `df -h` / `du -sh *` to pinpoint full-disk crashes.',
        'Set `set -euo pipefail` at the top of production bash scripts so failed commands never silently continue.'
      ],
      codeExample: {
        language: 'bash',
        filename: 'debug-node.sh',
        code: `#!/usr/bin/env bash
set -euo pipefail

# Inspect processes listening on port 3000 or 5432
ss -tulpn | grep -E ':(3000|5432)\b' || true

# Check top 10 memory consumers
ps -eo pid,ppid,cmd,%mem,%cpu --sort=-%mem | head -n 11

# Stream structured JSON error logs with jq
tail -n 200 /var/log/api.jsonl | jq -r 'select(.level == "error") | "\(.ts) \(.msg)"'`
      },
      proTip: {
        title: '`SIGKILL` (kill -9) Cannot Be Caught or Cleaned Up',
        body: 'Always terminate services with `SIGTERM` (`kill -15`) first so database pools and open files close cleanly. Reserve `kill -9` strictly for hung processes.'
      },
      skillsChecklist: [
        { id: 'pro-lin-1', label: 'Handle `SIGTERM` graceful shutdowns vs. uncatchable `SIGKILL`' },
        { id: 'pro-lin-2', label: 'Inspect listening ports, open sockets, and processes with `ss`, `lsof`, and `ps`' },
        { id: 'pro-lin-3', label: 'Diagnose disk pressure (`df -h`, `du -sh`) and inode exhaustion' },
        { id: 'pro-lin-4', label: 'Write fail-fast automation scripts using `set -euo pipefail` and `jq`' }
      ],
      definitions: [
        { term: 'SIGTERM vs. SIGKILL', definition: '`SIGTERM` (15) politely asks a process to shut down and flush buffers; `SIGKILL` (9) terminates immediately at the kernel level.' },
        { term: 'File Descriptor', definition: 'Per-process integer handle pointing to an open file, socket, or pipe (`ulimit -n` caps maximum count).' },
        { term: 'ss -tulpn', definition: 'Fast netlink socket utility listing active TCP/UDP listening ports and owning PIDs.' },
        { term: 'pipefail', definition: 'Bash option ensuring a pipeline fails if ANY stage exits non-zero, rather than masking errors with the last command.' }
      ],
      quiz: [
        {
          question: 'What does `set -euo pipefail` accomplish in a Bash deployment script?',
          options: [
            'Runs every command in parallel background jobs',
            'Exits on non-zero status, treats unset variables as errors, and propagates failures inside pipelines',
            'Elevates script execution to root privileges',
            'Compresses stdout and stderr into a log file'
          ],
          correctIndex: 1,
          explanation: '`-e` aborts on error, `-u` errors on unset vars, and `-o pipefail` catches early pipe failures.'
        },
        {
          question: 'Why does Kubernetes send `SIGTERM` first and wait `terminationGracePeriodSeconds` before sending `SIGKILL`?',
          options: [
            'SIGTERM compresses container logs',
            'So the server can stop accepting new connections, finish in-flight HTTP requests, and close DB pools cleanly',
            'SIGKILL only works on Python',
            'SIGTERM deletes unused volumes'
          ],
          correctIndex: 1,
          explanation: 'Graceful shutdown prevents dropped 502 responses during rolling deploys.'
        },
        {
          question: '`df -h` shows 100% disk usage, yet `du -sh /*` only sums to 40% of the disk. What common Linux condition causes this?',
          options: [
            'CPU thermal throttling',
            'A running process still holds an open file descriptor to a large deleted log file; kernel frees blocks only when the FD closes',
            'RAM swap is full',
            'DNS cache overflow'
          ],
          correctIndex: 1,
          explanation: 'Find unlinked open files with `lsof +L1` and gracefully reload or restart the holding daemon.'
        },
        {
          question: 'Which command reveals what process is currently occupying TCP port `3000`?',
          options: ['ping :3000', 'ss -tulpn | grep :3000', 'chmod 3000', 'cat /etc/ports'],
          correctIndex: 1,
          explanation: '`ss -tulpn` displays TCP/UDP sockets, listening state, and process IDs.'
        }
      ],
      exercise: {
        title: 'Write a Fail-Fast Log Health Summary Script',
        prompt: 'Write a safe bash script starting with `set -euo pipefail` that inspects `/var/log/app.jsonl`, counts `"level":"error"` lines safely even if count is 0, and fails if the file is missing.',
        language: 'bash',
        starterCode: `#!/usr/bin/env bash
# Check /var/log/app.jsonl exists, then count error lines cleanly without failing when count is 0
`,
        hint: 'Use `[[ -f "$LOG_FILE" ]] || { echo "Missing log"; exit 1; }` and `grep -c \'"level":"error"\' "$LOG_FILE" || true`.',
        solutionCode: `#!/usr/bin/env bash
set -euo pipefail

LOG_FILE="/var/log/app.jsonl"
if [[ ! -f "$LOG_FILE" ]]; then
  echo "Log file not found: $LOG_FILE" >&2
  exit 1
fi

error_count=$(grep -c '"level":"error"' "$LOG_FILE" || true)
echo "Error events: $error_count"`
      },
      resources: [
        { title: 'Linux Commands & Troubleshooting for Backend Engineers', creatorOrSource: 'NetworkChuck / TechWorld with Nana (YouTube)', url: 'https://www.youtube.com/results?search_query=Linux+troubleshooting+ss+lsof+SIGTERM+processes', kind: 'youtube' },
        { title: 'Bash Scripting Best Practices (set -euo pipefail)', creatorOrSource: 'Fireship / Learn Linux TV (YouTube)', url: 'https://www.youtube.com/results?search_query=bash+set+-euo+pipefail+best+practices', kind: 'youtube' },
        { title: 'Linux Man Pages — ss(8)', creatorOrSource: 'man7.org', url: 'https://man7.org/linux/man-pages/man8/ss.8.html', kind: 'docs' }
      ]
    },
    {
      id: 'pro-docker-containers',
      trackId: 'pro-engineering',
      tier: 'pro-mastery',
      order: 7,
      title: 'Docker & Multi-Stage Container Builds',
      subtitle: 'UnionFS layer caching, non-root users, distroless/alpine images, and healthchecks',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['pro-auth-owasp'],
      summary:
        'Containers isolate processes using Linux namespaces and cgroups over layered copy-on-write filesystems. Ordering Dockerfile instructions from least-frequently changed (OS deps, `package-lock.json`) to most-frequently changed (source code) maximizes build cache hits, while multi-stage builds drop compilers and devDependencies from the final runtime image.',
      keyPoints: [
        'Copy `package*.json` and run `npm ci` BEFORE `COPY . .` so source edits never invalidate dependency installation layers.',
        'Use multi-stage builds to shrink images by 70–90% and minimize CVE attack surface.',
        'Run the application as a non-root `USER` and ship a `.dockerignore` excluding `node_modules`, `.git`, and `.env`.'
      ],
      codeExample: {
        language: 'bash',
        filename: 'Dockerfile',
        code: `# syntax=docker/dockerfile:1
FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --from=builder --chown=appuser:appgroup /app/dist ./dist
COPY --from=builder --chown=appuser:appgroup /app/node_modules ./node_modules
COPY --from=builder --chown=appuser:appgroup /app/package.json ./
USER appuser
EXPOSE 3000
CMD ["node", "dist/server.js"]`
      },
      proTip: {
        title: 'Never Run `node` Through `npm start` as PID 1 in Containers',
        body: '`npm` swallows or mishandles `SIGTERM` signals inside Docker, causing 10-second shutdown timeouts on every deploy. Launch `CMD ["node", "dist/server.js"]` directly using exec-form JSON array syntax.'
      },
      skillsChecklist: [
        { id: 'pro-doc-1', label: 'Order Dockerfile steps to maximize layer cache reuse across builds' },
        { id: 'pro-doc-2', label: 'Build lean multi-stage images stripping compilers, tests, and devDependencies' },
        { id: 'pro-doc-3', label: 'Harden runtime images with non-root `USER`, `.dockerignore`, and minimal base images' },
        { id: 'pro-doc-4', label: 'Use exec-form `CMD ["node", ...]` so PID 1 receives `SIGTERM` cleanly' }
      ],
      definitions: [
        { term: 'Multi-Stage Build', definition: 'Using separate `FROM ... AS builder` and `runner` stages so build tools stay out of the shipped production image.' },
        { term: 'Namespaces & cgroups', definition: 'Linux kernel primitives isolating container visibility (PIDs, network, filesystem) and capping CPU/RAM resources.' },
        { term: '.dockerignore', definition: 'Ignore file preventing `.git`, local `node_modules`, and `.env` secrets from entering the Docker build context.' },
        { term: 'Exec Form vs. Shell Form', definition: '`CMD ["node", "app.js"]` runs `node` directly as PID 1; `CMD node app.js` wraps it inside `/bin/sh -c`, swallowing signals.' }
      ],
      quiz: [
        {
          question: 'Why should `COPY package*.json ./` and `RUN npm ci` appear before `COPY . .` in a Dockerfile?',
          options: [
            'Docker forbids copying source files before running npm',
            'So changing application source files does not invalidate the cached dependency-install layer',
            'To run npm ci inside the host machine instead of the container',
            'Because COPY . . deletes node_modules'
          ],
          correctIndex: 1,
          explanation: 'Changing any input to a layer invalidates every downstream layer; placing `npm ci` before `COPY . .` keeps dependencies cached.'
        },
        {
          question: 'Why launch `CMD ["node", "dist/server.js"]` instead of `CMD npm start`?',
          options: [
            'npm start runs on port 8080',
            'Exec-form runs `node` directly as PID 1 so SIGTERM graceful shutdown handlers fire immediately',
            'npm start ignores NODE_ENV',
            'Exec-form enables hot reload'
          ],
          correctIndex: 1,
          explanation: 'Shell wrappers and `npm` often fail to forward `SIGTERM` cleanly to child Node processes.'
        },
        {
          question: 'Why is `RUN apt-get update && apt-get install -y curl` placed in a single `RUN` instruction rather than two separate `RUN` lines?',
          options: [
            'Two RUN lines fail syntax checks',
            'Separating `apt-get update` into its own cached layer can leave stale package indexes when a later install package changes',
            'Single RUN runs faster on ARM64',
            'Docker limits RUN layers to 3'
          ],
          correctIndex: 1,
          explanation: 'Combining update + install + cache cleanup in one `RUN` avoids stale apt cache bugs and shrinks image layers.'
        },
        {
          question: 'What risk does running a container as default `root` pose if an attacker exploits an RCE bug in your Node/Python app?',
          options: [
            'Container logs stop streaming',
            'Process has UID 0 privileges inside the container (and potentially over mounted host volumes)',
            'Docker disables TCP networking',
            'Multi-stage builds fail'
          ],
          correctIndex: 1,
          explanation: 'Dropping privileges via `USER appuser` enforces defense-in-depth inside the container.'
        }
      ],
      exercise: {
        title: 'Convert a Bloated Single-Stage Dockerfile to Multi-Stage',
        prompt: 'Refactor this single-stage Python Dockerfile into a secure multi-stage build running as a non-root user with exec-form CMD.',
        language: 'bash',
        starterCode: `FROM python:3.12
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt
CMD python main.py`,
        hint: 'Install wheels or a venv in `builder`, copy them into `python:3.12-slim` runner, create `appuser`, switch `USER appuser`, and use `CMD ["python", "main.py"]`.',
        solutionCode: `FROM python:3.12-slim AS builder
WORKDIR /app
RUN python -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

FROM python:3.12-slim AS runner
WORKDIR /app
RUN adduser --disabled-password --gecos "" appuser
COPY --from=builder /opt/venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"
COPY --chown=appuser:appuser . .
USER appuser
EXPOSE 8000
CMD ["python", "main.py"]`
      },
      resources: [
        { title: 'Docker Multi-Stage Builds & Layer Caching', creatorOrSource: 'TechWorld with Nana / Fireship (YouTube)', url: 'https://www.youtube.com/results?search_query=Docker+multi+stage+builds+best+practices', kind: 'youtube' },
        { title: 'Containers from Scratch: Namespaces & cgroups', creatorOrSource: 'ByteByteGo / Liz Rice (YouTube)', url: 'https://www.youtube.com/results?search_query=Docker+namespaces+cgroups+explained', kind: 'youtube' },
        { title: 'Dockerfile Best Practices — Docker Docs', creatorOrSource: 'Docker Docs', url: 'https://docs.docker.com/build/building/best-practices/', kind: 'docs' }
      ]
    },
    {
      id: 'pro-system-design',
      trackId: 'pro-engineering',
      tier: 'pro-mastery',
      order: 8,
      title: 'System Design & Distributed Architecture',
      subtitle: 'Load balancing, consistent hashing, rate limiting, queues, and CAP theorem',
      required: true,
      estimatedMinutes: 40,
      prerequisites: ['pro-sql-indexing', 'pro-docker-containers'],
      summary:
        'Distributed systems trade off consistency, availability, and latency under network partitions (CAP / PACELC). Scaling beyond a single node relies on stateless API tiers behind L7 load balancers, read replicas + Redis caching, asynchronous message queues (Kafka/SQS) for spiky workloads, idempotency keys on retries, and token-bucket rate limiting.',
      keyPoints: [
        'Keep application servers stateless (store sessions in Redis or signed tokens) so autoscalers can add/drain nodes freely.',
        'Require an `Idempotency-Key` header on mutating payment/order endpoints so network retries never double-charge.',
        'Use asynchronous queues + dead-letter queues (DLQ) to decouple slow tasks (video encoding, emails, webhooks) from HTTP request latency.'
      ],
      codeExample: {
        language: 'typescript',
        filename: 'token-bucket.ts',
        code: `export class TokenBucketLimiter {
  private tokens: number;
  private lastRefillMs: number;

  constructor(
    private readonly capacity: number,
    private readonly refillPerSec: number
  ) {
    this.tokens = capacity;
    this.lastRefillMs = Date.now();
  }

  allow(cost = 1, nowMs = Date.now()): boolean {
    const elapsedSec = Math.max(0, (nowMs - this.lastRefillMs) / 1000);
    this.tokens = Math.min(this.capacity, this.tokens + elapsedSec * this.refillPerSec);
    this.lastRefillMs = nowMs;

    if (this.tokens < cost) return false;
    this.tokens -= cost;
    return true;
  }
}`
      },
      proTip: {
        title: 'Add Jitter to Exponential Backoff Retries',
        body: 'When a downstream database blips and 10,000 clients all retry at exact 1s -> 2s -> 4s intervals, they create synchronized thundering herds that keep the service down. Multiply backoff delays by random jitter (`0.5..1.5`).'
      },
      skillsChecklist: [
        { id: 'pro-sys-1', label: 'Apply CAP and PACELC trade-offs when choosing consistency vs. availability' },
        { id: 'pro-sys-2', label: 'Design stateless horizontal API scaling with Redis caches and read replicas' },
        { id: 'pro-sys-3', label: 'Protect mutating endpoints with `Idempotency-Key` deduplication and rate limiting' },
        { id: 'pro-sys-4', label: 'Decouple bursty background work using queues, DLQs, and jittered exponential backoff' }
      ],
      definitions: [
        { term: 'Idempotency Key', definition: 'Client-generated unique token sent with mutating requests so safe network retries return the first result without re-executing side effects.' },
        { term: 'Consistent Hashing', definition: 'Hash-ring partitioning scheme minimizing key remapping to ~1/N when cache or shard nodes join/leave.' },
        { term: 'Backpressure & DLQ', definition: 'Protecting consumers from overload via queues and routing repeatedly failing messages to a Dead-Letter Queue for inspection.' },
        { term: 'Thundering Herd', definition: 'Failure cascade when thousands of clients retry or expire caches simultaneously, overwhelming recovering backends.' }
      ],
      quiz: [
        {
          question: 'Why are idempotency keys essential for distributed payment or order-creation APIs?',
          options: [
            'They encrypt the HTTP request body',
            'They allow clients to safely retry timed-out requests without executing the side effect twice',
            'They bypass load balancer TLS termination',
            'They eliminate the need for database transactions'
          ],
          correctIndex: 1,
          explanation: 'Replaying the same `Idempotency-Key` after a dropped response lets the server return the cached outcome safely.'
        },
        {
          question: 'What problem does adding random jitter (`delay * (0.5 + Math.random())`) to exponential backoff solve?',
          options: [
            'Speeds up TLS handshakes',
            'Desynchronizes retries across thousands of clients so they do not slam a recovering dependency simultaneously',
            'Reduces JSON payload size',
            'Prevents DNS caching'
          ],
          correctIndex: 1,
          explanation: 'Jitter spreads retry traffic smoothly over time instead of creating synchronized spike waves.'
        },
        {
          question: 'Why does Consistent Hashing outperform `hash(key) % N` when scaling a 10-node Redis cluster to 11 nodes?',
          options: [
            'Modulo hashing crashes when N is prime',
            'Modulo remaps ~91% of keys across nodes (causing a massive cache miss storm); consistent hashing moves only ~1/11th',
            'Consistent hashing stores data on disk',
            'Modulo hashing cannot hash strings'
          ],
          correctIndex: 1,
          explanation: 'Consistent hashing maps nodes and keys onto a ring so adding a node only steals keys from its immediate neighbor.'
        },
        {
          question: 'In a cache-aside architecture, a popular celebrity profile key expires at 12:00:00 and 5,000 requests miss simultaneously. What pattern prevents 5,000 duplicate DB queries?',
          options: [
            'Remove all TTLs',
            'Singleflight / request coalescing (only 1 worker queries DB while 4,999 await its result) plus TTL jitter',
            'Disable Redis persistence',
            'Switch to HTTP/1.0'
          ],
          correctIndex: 1,
          explanation: 'Request coalescing (singleflight) and early/probabilistic refresh prevent cache stampedes on hot keys.'
        }
      ],
      exercise: {
        title: 'Idempotent Request Handler Wrapper',
        prompt: 'Implement `executeIdempotent(key, store, fn)` that returns any cached result for `key` immediately or runs `fn()` once and stores the result.',
        language: 'typescript',
        starterCode: `export async function executeIdempotent<T>(
  key: string,
  store: Map<string, T>,
  fn: () => Promise<T>
): Promise<T> {
  // Return cached response if present, else compute, store, and return
  throw new Error('Not implemented');
}`,
        hint: 'Check `if (store.has(key)) return store.get(key)!;`, then `const res = await fn(); store.set(key, res); return res;`.',
        solutionCode: `export async function executeIdempotent<T>(
  key: string,
  store: Map<string, T>,
  fn: () => Promise<T>
): Promise<T> {
  if (store.has(key)) {
    return store.get(key)!;
  }
  const result = await fn();
  store.set(key, result);
  return result;
}`
      },
      resources: [
        { title: 'System Design Concepts Every Engineer Must Know', creatorOrSource: 'ByteByteGo (YouTube)', url: 'https://www.youtube.com/results?search_query=ByteByteGo+system+design+rate+limiter+consistent+hashing', kind: 'youtube' },
        { title: 'Idempotency, Retries & Distributed Systems Patterns', creatorOrSource: 'Martin Kleppmann / Hussein Nasser (YouTube)', url: 'https://www.youtube.com/results?search_query=distributed+systems+idempotency+exponential+backoff+jitter', kind: 'youtube' },
        { title: 'AWS Builders’ Library — Timeouts, Retries & Jitter', creatorOrSource: 'AWS Architecture', url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/', kind: 'docs' }
      ]
    },
    {
      id: 'pro-testing-cicd',
      trackId: 'pro-engineering',
      tier: 'pro-mastery',
      order: 9,
      title: 'Testing, Observability & CI/CD',
      subtitle: 'Testing pyramid, structured JSON logs, OpenTelemetry traces & safe rollouts',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['pro-git-workflows', 'pro-docker-containers'],
      summary:
        'Shipping fast without breaking production requires automated confidence gates and deep runtime visibility. Follow the testing trophy (fast pure unit tests, realistic integration tests over real databases/APIs, targeted Playwright E2E flows), automate lint/test/build checks on every pull request, and emit structured JSON logs with correlation IDs and OpenTelemetry traces.',
      keyPoints: [
        'Test behavior and public contracts rather than private implementation details so refactoring does not shatter tests.',
        'Include a unique `requestId` / `traceId` in every structured JSON log line so distributed errors can be correlated across services.',
        'Automate lint -> typecheck -> unit/integration tests -> build -> canary/blue-green deploy in CI/CD so broken commits never reach main.'
      ],
      codeExample: {
        language: 'typescript',
        filename: 'structured-logger.ts',
        code: `export interface LogContext {
  requestId: string;
  userId?: string;
  route: string;
}

export function logEvent(
  level: 'info' | 'warn' | 'error',
  message: string,
  ctx: LogContext,
  extra?: Record<string, unknown>
): void {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...ctx,
    ...extra,
  };
  console.log(JSON.stringify(entry));
}`
      },
      proTip: {
        title: 'Never Mock Everything in Integration Tests',
        body: 'If your unit test mocks the database, HTTP client, and auth middleware, you are only testing your mocks. Keep pure logic unit-tested with zero mocks, and run integration tests against real test containers or real HTTP handlers.'
      },
      skillsChecklist: [
        { id: 'pro-test-1', label: 'Balance unit, integration, and end-to-end Playwright tests via the testing trophy' },
        { id: 'pro-test-2', label: 'Configure CI pipelines running typecheck, tests, and production builds on every PR' },
        { id: 'pro-test-3', label: 'Emit structured JSON logs with `requestId` correlation instead of unstructured strings' },
        { id: 'pro-test-4', label: 'Apply canary and blue-green rollouts with healthcheck rollback gates' }
      ],
      definitions: [
        { term: 'Testing Trophy', definition: 'Testing strategy emphasizing static analysis, fast unit tests for pure logic, heavy integration coverage, and focused E2E critical paths.' },
        { term: 'Structured Logging', definition: 'Emitting machine-parseable JSON log objects with consistent fields (`level`, `requestId`, `latencyMs`) for fast querying.' },
        { term: 'Canary Deployment', definition: 'Routing a small percentage (e.g. 5%) of live traffic to a new release while monitoring error rates before full rollout.' },
        { term: 'Correlation / Trace ID', definition: 'Unique identifier propagated across HTTP headers and logs to trace one user request through multiple backend services.' }
      ],
      quiz: [
        {
          question: 'Why should backend services emit structured JSON logs instead of plain `console.log("User failed login " + id)` strings?',
          options: [
            'JSON logs are smaller on disk',
            'Log aggregators can index, filter, and alert on exact fields like `requestId`, `status`, and `latencyMs` reliably',
            'Plain strings are illegal in Node.js production mode',
            'JSON logs automatically encrypt PII'
          ],
          correctIndex: 1,
          explanation: 'Structured fields enable instant queries like `level:error AND route:"/checkout"` without brittle regex parsing.'
        },
        {
          question: 'What is the main risk of mocking every dependency (DB, validation, router) inside your test suite?',
          options: [
            'Tests run too slowly',
            'Tests can pass 100% while real SQL syntax, serialization, or middleware integration bugs ship to production',
            'Mocks increase bundle size',
            'TypeScript forbids mocks'
          ],
          correctIndex: 1,
          explanation: 'Over-mocking tests your assumptions about dependencies rather than real system behavior.'
        },
        {
          question: 'In a CI/CD pipeline, what is the primary advantage of a canary deployment over an all-at-once replacement?',
          options: [
            'Canary skips running unit tests',
            'Exposes only a small slice of traffic to the new version so regressions trigger fast rollback before impacting all users',
            'Eliminates the need for Docker',
            'Doubles database write throughput'
          ],
          correctIndex: 1,
          explanation: 'Canary rollouts limit blast radius and validate real production metrics (error rate, p99 latency) incrementally.'
        },
        {
          question: 'What is the difference between a liveness probe (`/livez`) and a readiness probe (`/readyz`) in container orchestration?',
          options: [
            'They are identical endpoints',
            'Readiness removes a busy/warming pod from load-balancer traffic; liveness restarts a wedged/deadlocked process',
            'Liveness logs user sessions; readiness runs SQL migrations',
            'Readiness only runs once at build time'
          ],
          correctIndex: 1,
          explanation: 'Putting DB connectivity checks in `/livez` can trigger cascading restart loops during transient DB blips—put dependency checks in `/readyz`.'
        }
      ],
      exercise: {
        title: 'Build a Request Timing & Structured Error Wrapper',
        prompt: 'Implement `withObservability(route, requestId, handler)` that measures duration in milliseconds, logs an `"info"` JSON event on success or `"error"` JSON event before rethrowing.',
        language: 'typescript',
        starterCode: `export async function withObservability<T>(
  route: string,
  requestId: string,
  handler: () => Promise<T>,
  logger: (payload: Record<string, unknown>) => void = console.log
): Promise<T> {
  // Measure start time, run handler, log structured JSON on success or error
  throw new Error('Not implemented');
}`,
        hint: 'Record `const start = Date.now();`, wrap `await handler()` in `try { ... } catch (err) { ... throw err; }`, and pass `{ level, route, requestId, durationMs }` to `logger`.',
        solutionCode: `export async function withObservability<T>(
  route: string,
  requestId: string,
  handler: () => Promise<T>,
  logger: (payload: Record<string, unknown>) => void = console.log
): Promise<T> {
  const start = Date.now();
  try {
    const result = await handler();
    logger({ level: 'info', route, requestId, durationMs: Date.now() - start });
    return result;
  } catch (err) {
    logger({
      level: 'error',
      route,
      requestId,
      durationMs: Date.now() - start,
      error: err instanceof Error ? err.message : String(err),
    });
    throw err;
  }
}`
      },
      resources: [
        { title: 'Modern Testing Pyramid & Playwright E2E Strategy', creatorOrSource: 'Fireship / ByteByteGo (YouTube)', url: 'https://www.youtube.com/results?search_query=software+testing+pyramid+integration+vs+unit+tests', kind: 'youtube' },
        { title: 'CI/CD Pipelines & OpenTelemetry Observability Explained', creatorOrSource: 'TechWorld with Nana / ByteByteGo (YouTube)', url: 'https://www.youtube.com/results?search_query=CI+CD+pipeline+canary+deployment+opentelemetry+logging', kind: 'youtube' },
        { title: 'OpenTelemetry Documentation', creatorOrSource: 'CNCF OpenTelemetry', url: 'https://opentelemetry.io/docs/concepts/observability-primer/', kind: 'docs' }
      ]
    }
  ]
};
