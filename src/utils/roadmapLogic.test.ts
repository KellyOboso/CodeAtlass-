import test from 'node:test';
import assert from 'node:assert/strict';
import { ROADMAP_TRACKS } from '../data/curriculum/index';
import {
  answerQuizQuestion,
  buildGlossaryEntries,
  calculateStudyStreak,
  computeLearningSummary,
  computeOverallProgress,
  computeTrackProgress,
  createDefaultUiSession,
  createEmptyLearningState,
  cycleNodeStatus,
  filterGlossaryEntries,
  generateLearningFeedback,
  getAdjacentNodes,
  getNodeQuizStats,
  getNodeSkillProgress,
  getNodeStatus,
  getPrerequisiteEdges,
  groupNodesByTier,
  parseImportedLearningBackup,
  parseStoredLearningState,
  parseStoredProgress,
  parseStoredUiSession,
  resetNodeQuiz,
  resetTrackInState,
  searchCurriculum,
  serializeLearningStateForExport,
  setDailySkillGoal,
  setNodeStatusInState,
  TIER_ORDER,
  toggleBookmarkNode,
  toggleExerciseCompleted,
  toggleSkillCheck,
  updateExerciseDraft,
  updateTopicNote,
} from './roadmapLogic';

test('curriculum contains all 6 required tracks with complete e-learning content on all 45 nodes', () => {
  assert.equal(ROADMAP_TRACKS.length, 6);
  const trackIds = ROADMAP_TRACKS.map((t) => t.id);
  assert.deepEqual(trackIds, [
    'html',
    'css',
    'javascript',
    'python',
    'ai-ml',
    'pro-engineering',
  ]);

  const seenNodeIds = new Set<string>();
  const seenSkillIds = new Set<string>();
  let totalNodes = 0;

  for (const track of ROADMAP_TRACKS) {
    assert.ok(track.nodes.length >= 6, `${track.id} should have at least 6 nodes`);
    const nodeIdsInTrack = new Set(track.nodes.map((n) => n.id));
    const tiersPresent = new Set(track.nodes.map((n) => n.tier));

    for (const tier of TIER_ORDER) {
      assert.ok(tiersPresent.has(tier), `${track.id} must include tier ${tier}`);
    }

    for (const node of track.nodes) {
      totalNodes += 1;
      assert.ok(!seenNodeIds.has(node.id), `Duplicate node id ${node.id}`);
      seenNodeIds.add(node.id);

      assert.ok(node.title.trim().length > 0);
      assert.ok(node.summary.trim().length > 40);
      assert.ok(node.keyPoints.length >= 2);
      assert.ok(node.codeExample.code.trim().length > 20);
      assert.ok(node.proTip.title.trim().length > 0);
      assert.ok(node.proTip.body.trim().length > 20);

      assert.ok(
        node.skillsChecklist.length >= 4 && node.skillsChecklist.length <= 6,
        `${node.id} must have 4-6 skillsChecklist items (got ${node.skillsChecklist.length})`
      );
      for (const skill of node.skillsChecklist) {
        assert.ok(skill.id.trim().length > 0);
        assert.ok(!seenSkillIds.has(skill.id), `Duplicate skill id ${skill.id}`);
        seenSkillIds.add(skill.id);
        assert.ok(skill.label.trim().length > 5);
      }

      assert.ok(
        node.definitions.length >= 4 && node.definitions.length <= 6,
        `${node.id} must have 4-6 definitions (got ${node.definitions.length})`
      );
      for (const def of node.definitions) {
        assert.ok(def.term.trim().length > 0);
        assert.ok(def.definition.trim().length > 15);
      }

      assert.ok(
        node.quiz.length >= 4 && node.quiz.length <= 5,
        `${node.id} must have 4-5 quiz questions (got ${node.quiz.length})`
      );
      for (const q of node.quiz) {
        assert.ok(q.question.trim().length > 10);
        assert.ok(q.options.length >= 3);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
        assert.ok(q.explanation.trim().length > 15);
      }

      assert.ok(node.exercise.title.trim().length > 0);
      assert.ok(node.exercise.prompt.trim().length > 20);
      assert.ok(node.exercise.starterCode.trim().length > 10);
      assert.ok(node.exercise.hint.trim().length > 10);
      assert.ok(node.exercise.solutionCode.trim().length > 20);

      const ytCount = node.resources.filter((r) => r.kind === 'youtube').length;
      const docsCount = node.resources.filter((r) => r.kind === 'docs').length;
      assert.ok(ytCount >= 2, `${node.id} must include >=2 YouTube resource links`);
      assert.ok(docsCount >= 1, `${node.id} must include >=1 docs resource link`);
      for (const res of node.resources) {
        assert.ok(res.url.startsWith('https://'), `${node.id} invalid resource URL ${res.url}`);
        assert.ok(res.title.trim().length > 0);
        assert.ok(res.creatorOrSource.trim().length > 0);
      }

      for (const prereq of node.prerequisites) {
        assert.ok(
          nodeIdsInTrack.has(prereq),
          `Node ${node.id} references unknown prerequisite ${prereq}`
        );
        assert.notEqual(prereq, node.id, `Node ${node.id} cannot depend on itself`);
      }
    }
  }

  assert.equal(totalNodes, 45);
});

test('skill checklist toggles auto-sync parent node status and allow manual override', () => {
  const htmlNode = ROADMAP_TRACKS[0].nodes[0];
  let state = createEmptyLearningState();

  assert.equal(getNodeStatus(state.nodeStatuses, htmlNode.id), 'not-started');
  state = toggleSkillCheck(state, htmlNode, htmlNode.skillsChecklist[0].id, '2026-12-08');
  assert.equal(getNodeStatus(state.nodeStatuses, htmlNode.id), 'in-progress');
  assert.equal(state.lastStudiedNodeId, htmlNode.id);
  assert.deepEqual(state.studyDates, ['2026-12-08']);
  assert.equal(state.dailyActivityCounts['2026-12-08'], 1);

  for (let i = 1; i < htmlNode.skillsChecklist.length; i += 1) {
    state = toggleSkillCheck(state, htmlNode, htmlNode.skillsChecklist[i].id, '2026-12-08');
  }
  assert.equal(getNodeStatus(state.nodeStatuses, htmlNode.id), 'completed');
  assert.equal(getNodeSkillProgress(htmlNode, state.checkedSkills).percentage, 100);

  state = setNodeStatusInState(state, htmlNode.id, 'in-progress', '2026-12-08');
  assert.equal(getNodeStatus(state.nodeStatuses, htmlNode.id), 'in-progress');
});

test('notes, bookmarks, exercise drafts, daily goals, and personalized feedback report work cleanly', () => {
  const htmlNode = ROADMAP_TRACKS[0].nodes[0];
  const jsNode = ROADMAP_TRACKS[2].nodes[0];
  let state = createEmptyLearningState();

  state = setDailySkillGoal(state, 5);
  assert.equal(state.dailySkillGoal, 5);

  // Complete HTML node skills + fail JS quiz to verify weak-spot feedback
  for (const s of htmlNode.skillsChecklist) {
    state = toggleSkillCheck(state, htmlNode, s.id, '2026-12-08');
  }
  state = updateTopicNote(state, htmlNode.id, 'Always include meta charset within first 1024 bytes.');
  state = toggleBookmarkNode(state, jsNode.id);
  state = updateExerciseDraft(state, jsNode.id, 'const custom = true;', jsNode.exercise.starterCode);
  state = toggleExerciseCompleted(state, htmlNode.id, '2026-12-08');

  // Answer JS quiz all wrong so accuracy = 0%
  jsNode.quiz.forEach((q, idx) => {
    const wrongIdx = (q.correctIndex + 1) % q.options.length;
    state = answerQuizQuestion(state, jsNode.id, idx, wrongIdx, '2026-12-08');
  });

  const report = generateLearningFeedback(ROADMAP_TRACKS, state, '2026-12-08');
  assert.equal(report.readinessTier, 'Building Momentum');
  assert.equal(report.averageQuizAccuracyPct, 0);
  assert.equal(report.quizReviews.length, 1);
  assert.equal(report.quizReviews[0].passed, false);
  assert.ok(report.focusAreas.some((f) => f.includes(jsNode.title)));
  assert.ok(report.activityItems.some((a) => a.nodeId === htmlNode.id && a.note.includes('1024 bytes')));
  assert.ok(report.activityItems.some((a) => a.nodeId === jsNode.id && a.bookmarked));
  assert.ok(report.todayProgressCount >= 5);
});

test('interactive quiz scoring, reset, and exercise tracking compute accurately', () => {
  const jsNode = ROADMAP_TRACKS[2].nodes[0];
  let state = createEmptyLearningState();

  jsNode.quiz.forEach((q, idx) => {
    state = answerQuizQuestion(state, jsNode.id, idx, q.correctIndex, '2026-12-08');
  });

  const stats = getNodeQuizStats(jsNode, state.quizAnswers);
  assert.equal(stats.answered, jsNode.quiz.length);
  assert.equal(stats.correct, jsNode.quiz.length);
  assert.equal(stats.passed, true);

  state = toggleExerciseCompleted(state, jsNode.id, '2026-12-08');
  assert.equal(state.completedExercises[jsNode.id], true);

  state = resetNodeQuiz(state, jsNode.id);
  assert.equal(getNodeQuizStats(jsNode, state.quizAnswers).answered, 0);
  assert.equal(getNodeQuizStats(jsNode, state.quizAnswers).passed, false);
});

test('study streak counter handles consecutive days, yesterday carry-over, and broken gaps', () => {
  assert.equal(calculateStudyStreak([], '2026-12-08'), 0);
  assert.equal(calculateStudyStreak(['2026-12-08'], '2026-12-08'), 1);
  assert.equal(
    calculateStudyStreak(['2026-12-06', '2026-12-07', '2026-12-08'], '2026-12-08'),
    3
  );
  assert.equal(calculateStudyStreak(['2026-12-06', '2026-12-07'], '2026-12-08'), 2);
  assert.equal(calculateStudyStreak(['2026-12-01', '2026-12-05'], '2026-12-08'), 0);
});

test('glossary builds alphabetically sorted entries and filters by query and track', () => {
  const entries = buildGlossaryEntries(ROADMAP_TRACKS);
  assert.ok(entries.length >= 180);

  for (let i = 1; i < entries.length; i += 1) {
    const cmp = entries[i - 1].term.localeCompare(entries[i].term, 'en', {
      sensitivity: 'base',
    });
    assert.ok(cmp <= 0, `Glossary order violation: ${entries[i - 1].term} before ${entries[i].term}`);
  }

  const pyOnly = filterGlossaryEntries(entries, '', 'python');
  assert.ok(pyOnly.length > 0);
  assert.ok(pyOnly.every((e) => e.trackId === 'python'));

  const decoratorQuery = filterGlossaryEntries(entries, 'decorator', 'all');
  assert.ok(decoratorQuery.some((e) => e.trackId === 'python'));
});

test('status cycling, track progress, and learning summary compute exact values', () => {
  assert.equal(cycleNodeStatus('not-started'), 'in-progress');
  assert.equal(cycleNodeStatus('in-progress'), 'completed');
  assert.equal(cycleNodeStatus('completed'), 'not-started');

  const htmlTrack = ROADMAP_TRACKS[0];
  const progress = {
    [htmlTrack.nodes[0].id]: 'completed' as const,
    [htmlTrack.nodes[1].id]: 'in-progress' as const,
    [htmlTrack.nodes[2].id]: 'completed' as const,
  };

  assert.equal(getNodeStatus(progress, htmlTrack.nodes[0].id), 'completed');
  assert.equal(getNodeStatus(progress, 'missing-id'), 'not-started');

  const trackStats = computeTrackProgress(htmlTrack, progress);
  assert.equal(trackStats.completed, 2);
  assert.equal(trackStats.inProgress, 1);
  assert.equal(trackStats.notStarted, htmlTrack.nodes.length - 3);
  assert.equal(trackStats.percentage, Math.round((2 / htmlTrack.nodes.length) * 100));

  const overall = computeOverallProgress(ROADMAP_TRACKS, progress);
  assert.equal(overall.completed, 2);
  assert.equal(overall.inProgress, 1);
  assert.equal(overall.total, 45);

  let state = createEmptyLearningState();
  state = toggleSkillCheck(state, htmlTrack.nodes[0], htmlTrack.nodes[0].skillsChecklist[0].id, '2026-12-08');
  const summary = computeLearningSummary(ROADMAP_TRACKS, state, '2026-12-08');
  assert.equal(summary.completedSkills, 1);
  assert.equal(summary.currentStreakDays, 1);
  assert.equal(summary.totalQuizzes, 45);

  state = resetTrackInState(state, htmlTrack);
  assert.equal(computeLearningSummary(ROADMAP_TRACKS, state, '2026-12-08').completedSkills, 0);
});

test('searchCurriculum searches titles, study notes, definitions, quizzes, checklists, and code', () => {
  const titleMatches = searchCurriculum(ROADMAP_TRACKS, 'Event Loop');
  assert.ok(titleMatches.length >= 1);
  assert.equal(titleMatches[0].node.id, 'js-event-loop');
  assert.ok(titleMatches[0].matchedIn.includes('title'));

  const fetchMatches = searchCurriculum(ROADMAP_TRACKS, 'allSettled');
  assert.ok(fetchMatches.some((m) => m.node.id === 'js-async-fetch'));

  const cicdMatches = searchCurriculum(ROADMAP_TRACKS, 'Testing Trophy');
  assert.ok(cicdMatches.some((m) => m.node.id === 'pro-testing-cicd'));

  assert.deepEqual(searchCurriculum(ROADMAP_TRACKS, '   '), []);
});

test('groupNodesByTier, prerequisite edges, and adjacent node navigation', () => {
  const jsTrack = ROADMAP_TRACKS.find((t) => t.id === 'javascript')!;
  const grouped = groupNodesByTier(jsTrack.nodes);
  assert.ok(grouped.foundations.length >= 2);
  assert.ok(grouped.intermediate.length >= 3);
  assert.ok(grouped['pro-mastery'].length >= 3);

  const edges = getPrerequisiteEdges(jsTrack);
  assert.ok(edges.some((e) => e.fromId === 'js-closures-scope' && e.toId === 'js-dom-delegation'));

  const first = jsTrack.nodes[0];
  const adjFirst = getAdjacentNodes(jsTrack, first.id);
  assert.equal(adjFirst.prev, null);
  assert.ok(adjFirst.next !== null);
});

test('storage parsers, UI session persistence, and JSON backup import/export work safely', () => {
  assert.deepEqual(parseStoredProgress(null), {});
  assert.deepEqual(parseStoredProgress('{bad json'), {});
  assert.deepEqual(parseStoredProgress('["not-an-object"]'), {});

  const migrated = parseStoredLearningState(null, '{"html-doc-structure":"completed"}');
  assert.equal(migrated.nodeStatuses['html-doc-structure'], 'completed');

  const corrupt = parseStoredLearningState('{bad json');
  assert.deepEqual(corrupt, createEmptyLearningState());

  // Export & Import round-trip
  let state = createEmptyLearningState();
  state = updateTopicNote(state, 'html-doc-structure', 'Great note');
  state = toggleBookmarkNode(state, 'html-doc-structure');
  const exported = serializeLearningStateForExport(state);
  const reimported = parseImportedLearningBackup(exported);
  assert.ok(reimported !== null);
  assert.equal(reimported!.topicNotes['html-doc-structure'], 'Great note');
  assert.equal(reimported!.bookmarkedNodes['html-doc-structure'], true);
  assert.equal(parseImportedLearningBackup('{"unrelated": 123}'), null);

  // UI session persistence
  const validTracks = ROADMAP_TRACKS.map((t) => t.id);
  assert.deepEqual(parseStoredUiSession(null, validTracks), createDefaultUiSession());
  assert.deepEqual(
    parseStoredUiSession('{"activeView":"progress","activeTrackId":"python"}', validTracks),
    { activeView: 'progress', activeTrackId: 'python' }
  );
  assert.deepEqual(
    parseStoredUiSession('{"activeView":"bogus","activeTrackId":"invalid"}', validTracks),
    createDefaultUiSession()
  );
});
