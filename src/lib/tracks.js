import { LANGUAGES, DEVOPS, TRACKS } from '../data/index.js';

const safeTrack = (t, id) => ({ id, title: { en: id }, subtitle: { en: '' }, levels: [], units: [], ...(t || {}) });
export const LANGS = Array.isArray(LANGUAGES) ? LANGUAGES : [];
// Programming languages that have a full track (status 'active' and data present)
export const PROG_LANGS = LANGS.filter((l) => l.status === 'active' && TRACKS?.[l.id]);
// DevOps tools (Linux, Docker, Kubernetes, OpenShift) — same shape as LANGS
export const DEVOPS_LIST = Array.isArray(DEVOPS) ? DEVOPS : [];
export const DEVOPS_TOOLS = DEVOPS_LIST.filter((l) => l.status === 'active' && TRACKS?.[l.id]);
export const TRACK_MAP = Object.fromEntries(
  ['uiux', ...PROG_LANGS.map((l) => l.id), ...DEVOPS_TOOLS.map((l) => l.id)].map((id) => [id, safeTrack(TRACKS?.[id], id)]),
);
export const TRACK_LIST = Object.values(TRACK_MAP);
export const PROG_TRACKS = PROG_LANGS.map((l) => TRACK_MAP[l.id]);
export const DEVOPS_TRACKS = DEVOPS_TOOLS.map((l) => TRACK_MAP[l.id]);
export const langOf = (trackId) => LANGS.find((l) => l.id === trackId) || DEVOPS_LIST.find((l) => l.id === trackId) || null;
export const sectionOf = (trackId) => (trackId === 'uiux' ? 'design' : DEVOPS_LIST.some((l) => l.id === trackId) ? 'devops' : 'programming');
export const getTrack = (id) => TRACK_MAP[id] || null;
export const getUnit = (trackId, unitId) => getTrack(trackId)?.units?.find((u) => u.id === unitId) || null;
export const trackOfUnit = (unitId) => TRACK_LIST.find((t) => t.units.some((u) => u.id === unitId)) || null;

// statuses: 'done' (quiz passed), 'current' (first unlocked not passed), 'open' (unlocked, not current), 'locked'
export function unitStatuses(track, progress) {
  const q = progress?.quiz || {};
  let foundCurrent = false;
  return track.units.map((u, i) => {
    if (q[u.id]?.passed) return 'done';
    const unlocked = i === 0 || q[track.units[i - 1].id]?.passed;
    if (!unlocked) return 'locked';
    if (!foundCurrent) {
      foundCurrent = true;
      return 'current';
    }
    return 'open';
  });
}
export function isUnitUnlocked(track, unitId, progress) {
  const i = track.units.findIndex((u) => u.id === unitId);
  if (i <= 0) return i === 0;
  return !!progress?.quiz?.[track.units[i - 1].id]?.passed;
}
export function unitProgress(unit, progress) {
  const lessons = unit.lessons || [];
  const total = lessons.length + 1 + (unit.challenge ? 1 : 0);
  let done = lessons.filter((l) => progress?.lessons?.[l.id]).length;
  if (progress?.quiz?.[unit.id]?.passed) done++;
  if (unit.challenge && progress?.challenges?.[unit.id]) done++;
  return total ? done / total : 0;
}
export function trackProgress(track, progress) {
  if (!track.units.length) return 0;
  return track.units.reduce((s, u) => s + unitProgress(u, progress), 0) / track.units.length;
}
// a track counts as started once a lesson, a quiz attempt or a challenge was done in it
export const startedTracks = (progress) =>
  TRACK_LIST.filter((tr) => tr.units.some((u) => progress?.quiz?.[u.id] || progress?.challenges?.[u.id] || (u.lessons || []).some((l) => progress?.lessons?.[l.id])));
export function levelProgress(track, levelId, progress) {
  const us = track.units.filter((u) => u.level === levelId);
  if (!us.length) return 0;
  return us.reduce((s, u) => s + unitProgress(u, progress), 0) / us.length;
}
export function questionsOf(unit) {
  return Array.isArray(unit?.quiz) ? unit.quiz : [];
}
