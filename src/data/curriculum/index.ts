import type { RoadmapTrack, TrackId } from '../../types/roadmap';
import { HTML_TRACK } from './html';
import { CSS_TRACK } from './css';
import { JAVASCRIPT_TRACK } from './javascript';
import { PYTHON_TRACK } from './python';
import { AI_ML_TRACK } from './aiMl';
import { PRO_ENGINEERING_TRACK } from './proEngineering';

export const ROADMAP_TRACKS: RoadmapTrack[] = [
  HTML_TRACK,
  CSS_TRACK,
  JAVASCRIPT_TRACK,
  PYTHON_TRACK,
  AI_ML_TRACK,
  PRO_ENGINEERING_TRACK,
];

export const TRACK_BY_ID: Record<TrackId, RoadmapTrack> = {
  html: HTML_TRACK,
  css: CSS_TRACK,
  javascript: JAVASCRIPT_TRACK,
  python: PYTHON_TRACK,
  'ai-ml': AI_ML_TRACK,
  'pro-engineering': PRO_ENGINEERING_TRACK,
};
