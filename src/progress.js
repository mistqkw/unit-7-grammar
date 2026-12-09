import { RULES, TOPICS } from './data/lessons.js';

const KEY = 'u7-grammar-progress-v1';

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function blankRule() {
  return { mastery: 0, attempts: 0, correct: 0, streak: 0, wrongStreak: 0, level: 1 };
}

function blankState() {
  const rules = {};
  for (const id of Object.keys(RULES)) rules[id] = blankRule();
  return { version: 1, theme: 'dark', rules, sessions: [] };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blankState();
    const parsed = JSON.parse(raw);
    const state = blankState();
    state.theme = parsed.theme === 'light' ? 'light' : 'dark';
    if (parsed.rules) {
      for (const id of Object.keys(state.rules)) {
        if (parsed.rules[id]) state.rules[id] = { ...state.rules[id], ...parsed.rules[id] };
      }
    }
    state.sessions = Array.isArray(parsed.sessions) ? parsed.sessions.slice(-20) : [];
    return state;
  } catch {
    return blankState();
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable — progress stays in memory */
  }
}

export function resetProgress(state) {
  state.rules = blankState().rules;
  state.sessions = [];
  saveProgress(state);
}

export function ruleState(state, ruleId) {
  if (!state.rules[ruleId]) state.rules[ruleId] = blankRule();
  return state.rules[ruleId];
}

export function recordAnswer(state, ruleId, correct) {
  const r = ruleState(state, ruleId);
  r.attempts += 1;
  let event = null;

  if (correct) {
    r.correct += 1;
    r.streak += 1;
    r.wrongStreak = 0;
    r.mastery = clamp(Math.round(r.mastery + (100 - r.mastery) * 0.25 + 4), 0, 100);
    if (r.streak >= 3) {
      r.streak = 0;
      if (r.level < 3) {
        r.level += 1;
        event = 'levelup';
      }
    }
  } else {
    r.streak = 0;
    r.wrongStreak += 1;
    r.mastery = clamp(Math.round(r.mastery * 0.55) - 4, 0, 100);
    if (r.wrongStreak >= 2) event = 'remedial';
  }

  saveProgress(state);
  return event;
}

export function topicRules(topicId) {
  return Object.keys(RULES).filter((id) => RULES[id].topic === topicId);
}

export function topicMastery(state, topicId) {
  const ids = topicRules(topicId);
  if (!ids.length) return 0;
  const sum = ids.reduce((acc, id) => acc + ruleState(state, id).mastery, 0);
  return Math.round(sum / ids.length);
}

export function overallMastery(state) {
  const ids = Object.keys(RULES);
  const sum = ids.reduce((acc, id) => acc + ruleState(state, id).mastery, 0);
  return Math.round(sum / ids.length);
}

export function weakRules(state, min = 65) {
  return Object.keys(RULES)
    .filter((id) => ruleState(state, id).mastery < min)
    .sort((a, b) => ruleState(state, a).mastery - ruleState(state, b).mastery);
}

export function masteredCount(state) {
  return Object.keys(RULES).filter((id) => ruleState(state, id).mastery >= 80).length;
}

export function totalRules() {
  return Object.keys(RULES).length;
}

export function topicTitle(topicId) {
  return TOPICS.find((t) => t.id === topicId)?.title || '';
}
