import '@fontsource/unbounded/600.css';
import '@fontsource/unbounded/800.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './style.css';

import { TOPICS, RULES, THEORY, BREAKDOWNS } from './data/lessons.js';
import { ITEMS, ITEMS_BY_TOPIC, ITEMS_BY_RULE } from './data/items.js';
import {
  loadProgress, saveProgress, resetProgress, ruleState, recordAnswer,
  topicRules, topicMastery, overallMastery, weakRules, masteredCount,
  totalRules
} from './progress.js';

document.documentElement.classList.add('js');

const app = document.getElementById('app');
const progress = loadProgress();
let view = { name: 'home' };
let session = null;
let timerHandle = null;

/* ---------- helpers ---------- */

const esc = (s) => String(s)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const norm = (s) => String(s)
  .toLowerCase()
  .replace(/[’‘`´]/g, "'")
  .replace(/\s+/g, ' ')
  .trim()
  .replace(/[.!?]+$/, '')
  .trim();

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const fmtTime = (sec) => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const topic = (id) => TOPICS.find((t) => t.id === id);
const ruleIdsForTopic = (id) => Object.keys(RULES).filter((r) => RULES[r].topic === id);

const typeLabel = {
  gap: 'Пропуск',
  choice: 'Выбор',
  transform: 'Трансформация',
  translation: 'Перевод PL → EN'
};

const taskInstruction = {
  gap: 'Впиши пропущенную форму в поле ниже.',
  choice: 'Выбери один правильный вариант.',
  transform: 'Перепиши предложение по подсказке в скобках.',
  translation: 'Переведи фразу с польского на английский.'
};

const modeLabel = {
  guided: 'Практика',
  test: 'Проверка',
  exam: 'Контрольная',
  weak: 'Слабое'
};

function meter(pct, cls = '') {
  return `<div class="meter ${cls}"><span style="width:${Math.max(0, Math.min(100, pct))}%"></span></div>`;
}

function applyTheme() {
  document.documentElement.dataset.theme = progress.theme === 'light' ? 'light' : 'dark';
}

/* ---------- topbar ---------- */

function topbar({ back = false, backAction = 'home' } = {}) {
  const themeLabel = progress.theme === 'light' ? 'Тёмная' : 'Светлая';
  return `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="topbar-left">
          ${back ? `<button class="back-btn" data-action="${backAction}" aria-label="Назад">←</button>` : ''}
          <button class="brand" data-action="home">
            <span class="brand-mark" aria-hidden="true">U7</span>
            <span class="brand-text">Unit 7 · Grammar</span>
          </button>
        </div>
        <nav class="nav" aria-label="Разделы">
          <button class="nav-link" data-action="home">Уроки</button>
          <button class="nav-link" data-action="cheatsheet">Правила</button>
          <button class="nav-link" data-action="theme">${themeLabel}</button>
        </nav>
      </div>
    </header>`;
}

function schemeDock(text, sub, extra = '') {
  return `
    <div class="scheme-dock" id="scheme-dock">
      <div class="scheme-text">
        <span class="label">Схема</span>
        <span class="scheme-formula">${esc(text)}</span>
        ${sub ? `<span class="scheme-sub">${esc(sub)}</span>` : ''}
      </div>
      ${extra}
    </div>`;
}

/* ---------- home ---------- */

function homeTemplate() {
  const overall = overallMastery(progress);
  const weak = weakRules(progress, 65);
  const rulesTotal = totalRules();
  const mastered = masteredCount(progress);
  const hasProgress = Object.values(progress.rules).some((r) => r.attempts > 0);

  const lessonCards = TOPICS.map((t) => {
    const pct = topicMastery(progress, t.id);
    const attempts = topicRules(t.id).reduce((a, r) => a + ruleState(progress, r).attempts, 0);
    return `
      <article class="card lesson-card">
        <div class="lesson-card-top">
          <span class="label">Урок ${t.num}</span>
          <span class="tag">${esc(t.pl)}</span>
        </div>
        <h3>${esc(t.title)}</h3>
        <p class="lesson-desc">${esc(t.desc)}</p>
        <div class="lesson-meter">
          <div class="lesson-meter-head">
            <span class="label">Освоено</span>
            <span class="mono-value">${pct}%</span>
          </div>
          ${meter(pct)}
        </div>
        <div class="lesson-card-actions">
          <button class="btn" data-action="start-lesson" data-topic="${t.id}">
            ${attempts > 0 ? 'Продолжить урок' : 'Начать урок'}
          </button>
          <button class="btn btn--ghost" data-action="cheatsheet">Шпаргалка</button>
        </div>
      </article>`;
  }).join('');

  const rulesList = TOPICS.map((t) => {
    const rows = ruleIdsForTopic(t.id).map((id) => {
      const r = RULES[id];
      const rs = ruleState(progress, id);
      return `
        <div class="rule-row">
          <div class="rule-row-main">
            <span class="rule-name">${esc(r.name)}</span>
            <span class="rule-formula">${esc(r.formula)}</span>
          </div>
          <div class="rule-row-meter">
            ${meter(rs.mastery)}
            <span class="mono-value">${rs.mastery}%</span>
          </div>
        </div>`;
    }).join('');
    return `
      <div class="rules-group">
        <div class="rules-group-head">
          <span class="label">${t.num}</span>
          <h3>${esc(t.title)}</h3>
        </div>
        ${rows}
      </div>`;
  }).join('');

  return `
    ${topbar()}
    <main class="page">
      <section class="hero">
        <div class="hero-copy">
          <span class="label hero-label">Technikum · sprawdzian · unit 7</span>
          <h1>Грамматика<br><em>по шагам</em>.</h1>
          <p class="lede">Passive voice, quantifiers и indefinite pronouns: короткая теория, разбор примера, практика с подсказками и проверка как на контрольной.</p>
          <div class="hero-actions">
            <button class="btn" data-action="start-lesson" data-topic="passive">Начать с урока 01</button>
            <button class="btn btn--ghost" data-action="start-exam">Как на контрольной</button>
          </div>
          <div class="hero-facts">
            <span>3 урока</span><span>${rulesTotal} правил</span><span>${ITEMS.length} заданий</span><span>прогресс в браузере</span>
          </div>
        </div>
        <div class="hero-panel card">
          <div class="hero-panel-head">
            <span class="label">Общий прогресс</span>
            <span class="hero-percent">${overall}%</span>
          </div>
          ${meter(overall, 'meter--lg')}
          <p class="hero-note">${mastered} из ${rulesTotal} правил освоено на 80% и выше.</p>
          <div class="hero-panel-foot">
            ${weak.length
              ? `<button class="btn btn--ghost" data-action="start-weak">Прогнать слабое (${weak.length})</button>`
              : `<span class="label">${hasProgress ? 'Слабых правил нет' : 'Начни с любого урока'}</span>`}
          </div>
        </div>
      </section>

      <section class="section" id="lessons">
        <div class="section-head reveal">
          <span class="section-num">01</span>
          <h2>Уроки</h2>
        </div>
        <div class="lessons-grid reveal">
          ${lessonCards}
        </div>
      </section>

      <section class="section">
        <div class="section-head reveal">
          <span class="section-num">02</span>
          <h2>Правила</h2>
        </div>
        <p class="section-note reveal">Каждое правило считается отдельно: 0–100%. Ошибся два раза подряд — сайт вернёт к мини-объяснению и даст задание проще.</p>
        <div class="rules-grid reveal">
          ${rulesList}
        </div>
      </section>

      <footer class="footer">
        <span class="label">Unit 7 · grammar trainer</span>
        <button class="link-btn" data-action="reset-open">Сбросить прогресс</button>
      </footer>
    </main>`;
}

/* ---------- lesson header ---------- */

function lessonSteps(active) {
  const steps = [
    ['theory', 'Теория'],
    ['breakdown', 'Разбор'],
    ['guided', 'Практика'],
    ['test', 'Проверка']
  ];
  return `<div class="steps">${steps.map(([id, label], i) => `
    <div class="step ${active === id ? 'is-active' : ''}">
      <span class="step-num">${i + 1}</span>
      <span class="step-name">${label}</span>
    </div>`).join('')}</div>`;
}

function lessonShell(t, active, body, backAction = 'home') {
  return `
    ${topbar({ back: true, backAction })}
    <main class="page page--lesson">
      <div class="lesson-head">
        <div>
          <span class="label">Урок ${t.num} · ${esc(t.pl)}</span>
          <h1 class="lesson-title">${esc(t.title)}</h1>
        </div>
        <span class="tag">${esc(t.mainScheme)}</span>
      </div>
      ${lessonSteps(active)}
      ${body}
    </main>`;
}

/* ---------- theory ---------- */

function renderTheory() {
  const t = topic(view.topic);
  const slides = THEORY[t.id];
  const index = view.theoryIndex || 0;
  const slide = slides[index];
  const rule = RULES[slide.rule];
  const last = index === slides.length - 1;

  const examples = slide.examples.map((ex) => `
    <div class="example">
      <div class="example-en">${esc(ex.en)}</div>
      ${ex.note ? `<div class="example-note label">${esc(ex.note)}</div>` : ''}
    </div>`).join('');

  const dots = slides.map((_, i) => `<span class="dot ${i === index ? 'is-on' : ''}"></span>`).join('');

  return lessonShell(t, 'theory', `
    <article class="card theory-card">
      <div class="card-top">
        <span class="label">Теория · ${index + 1} / ${slides.length}</span>
        <span class="tag tag--accent">${esc(rule.name)}</span>
      </div>
      <h2 class="theory-title">${esc(slide.title)}</h2>
      <p class="theory-text">${esc(slide.text)}</p>
      <div class="examples">${examples}</div>
      <div class="dots">${dots}</div>
      <div class="controls">
        <button class="btn btn--ghost" data-action="theory-prev" ${index === 0 ? 'disabled' : ''}>← Назад</button>
        <button class="btn" data-action="${last ? 'to-breakdown' : 'theory-next'}">${last ? 'К разбору →' : 'Дальше →'}</button>
      </div>
    </article>
    ${schemeDock(rule.formula, rule.name)}
  `);
}

/* ---------- breakdown ---------- */

function renderBreakdown() {
  const t = topic(view.topic);
  const data = BREAKDOWNS[t.id];
  const index = view.breakdownIndex || 0;
  const step = data.steps[index];
  const last = index === data.steps.length - 1;

  const line = (segments, empty) => {
    if (!segments || !segments.length) {
      return `<div class="bd-line bd-line--empty">${empty || '…'}</div>`;
    }
    return `<div class="bd-line">${segments.map((s) => `<span class="seg ${s.hl ? 'is-hl' : ''}">${esc(s.t)}</span>`).join('')}</div>`;
  };

  const dots = data.steps.map((_, i) => `<span class="dot ${i === index ? 'is-on' : ''}"></span>`).join('');

  return lessonShell(t, 'breakdown', `
    <article class="card breakdown-card">
      <div class="card-top">
        <span class="label">Разбор · шаг ${index + 1} / ${data.steps.length}</span>
        <span class="tag tag--accent">${esc(t.mainScheme)}</span>
      </div>
      <div class="bd-block">
        <span class="label">${esc(data.sourceLabel)}</span>
        ${line(step.source)}
      </div>
      <div class="bd-arrow" aria-hidden="true">↓</div>
      <div class="bd-block">
        <span class="label">${esc(data.targetLabel)}</span>
        ${line(step.target, 'пока пусто')}
      </div>
      <div class="note">
        <span class="label">Почему</span>
        <p>${esc(step.note)}</p>
      </div>
      <div class="dots">${dots}</div>
      <div class="controls">
        <button class="btn btn--ghost" data-action="bd-prev" ${index === 0 ? 'disabled' : ''}>← Назад</button>
        <button class="btn" data-action="${last ? 'to-guided' : 'bd-next'}">${last ? 'К практике →' : 'Следующий шаг →'}</button>
      </div>
    </article>
    ${schemeDock(t.mainScheme, 'правило урока')}
  `);
}

/* ---------- session ---------- */

function startSession(opts) {
  const { title, topicId = null, ruleIds = null, total = 10, hints = false, mode = 'test', lessonTopic = null } = opts;
  const ids = ruleIds && ruleIds.length ? ruleIds : (topicId ? ruleIdsForTopic(topicId) : Object.keys(RULES));
  session = {
    title,
    topicId,
    mode,
    hints,
    lessonTopic,
    plan: buildPlan(ids, total),
    total,
    index: 0,
    used: new Set(),
    answers: [],
    current: null,
    answered: false,
    feedback: null,
    control: false,
    timerOn: false,
    timerStart: null,
    elapsed: 0,
    hintShown: false,
    remedialPending: null,
    remedial: null,
    boostRule: null,
    remediated: new Set(),
    startedAt: Date.now()
  };
  view = { name: 'session' };
  loadTask();
}

function buildPlan(ids, total) {
  const plan = [];
  while (plan.length < total) {
    const shuffled = shuffle(ids);
    for (const id of shuffled) {
      plan.push(id);
      if (plan.length >= total) break;
    }
  }
  return plan;
}

function pickItem(ruleId, targetD) {
  let pool = ITEMS_BY_RULE[ruleId].filter((i) => !session.used.has(i.id));
  if (!pool.length) {
    ITEMS_BY_RULE[ruleId].forEach((i) => session.used.delete(i.id));
    pool = [...ITEMS_BY_RULE[ruleId]];
  }
  const ranked = pool
    .map((i) => ({ i, score: Math.abs(i.d - targetD) + Math.random() * 0.5 }))
    .sort((a, b) => a.score - b.score);
  const item = ranked[0].i;
  session.used.add(item.id);
  return item;
}

function loadTask(forcedRule = null, forcedD = null) {
  if (!forcedRule && session.boostRule) {
    const boosted = session.boostRule;
    session.boostRule = null;
    session.total += 1;
    forcedRule = boosted;
    forcedD = 3;
  }
  if (!forcedRule) {
    if (session.index >= session.plan.length) {
      finishSession();
      return;
    }
    forcedRule = session.plan[session.index];
    session.index += 1;
  }
  const rs = ruleState(progress, forcedRule);
  const target = forcedD ?? (session.mode === 'guided' ? Math.min(2, Math.max(1, rs.level)) : Math.max(1, rs.level));
  session.current = pickItem(forcedRule, target);
  session.answered = false;
  session.feedback = null;
  session.hintShown = false;
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function submitAnswer(given, displayGiven) {
  if (!session || session.answered) return;
  const item = session.current;
  let correct;
  let givenIndex = null;
  if (item.type === 'choice') {
    givenIndex = Number(given);
    correct = givenIndex === item.answer;
    displayGiven = item.options[givenIndex];
  } else {
    correct = item.answers.some((a) => norm(a) === norm(given));
    displayGiven = String(given).trim();
  }
  const event = recordAnswer(progress, item.rule, correct);
  session.answers.push({ item, correct, given: displayGiven, givenIndex });
  session.answered = true;

  if (session.control) {
    session.feedback = { deferred: true, correct };
  } else {
    session.feedback = {
      correct,
      event,
      rule: item.rule
    };
    if (event === 'remedial' && !session.remediated.has(item.rule)) {
      session.remedialPending = item.rule;
      session.remediated.add(item.rule);
    }
    if (event === 'levelup') session.boostRule = item.rule;
  }

  render();
  const fb = document.querySelector('.feedback');
  if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function finishSession() {
  if (session.timerOn && session.timerStart) {
    session.elapsed += Math.floor((Date.now() - session.timerStart) / 1000);
    session.timerStart = null;
    session.timerOn = false;
    session.control = false;
  }
  stopTimer();
  const answers = session.answers;
  const correct = answers.filter((a) => a.correct).length;
  progress.sessions.push({
    date: Date.now(),
    title: session.title,
    correct,
    total: answers.length
  });
  if (progress.sessions.length > 20) progress.sessions = progress.sessions.slice(-20);
  saveProgress(progress);

  if (session.mode === 'guided') {
    view = { name: 'guided-done' };
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  view = { name: 'summary' };
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function sessionWeakRules(s) {
  const wrong = new Set(s.answers.filter((a) => !a.correct).map((a) => a.item.rule));
  const weak = weakRules(progress, 60);
  return [...new Set([...wrong, ...weak])]
    .sort((a, b) => ruleState(progress, a).mastery - ruleState(progress, b).mastery)
    .slice(0, 8);
}

function startWeakSession() {
  const weak = weakRules(progress, 70);
  if (!weak.length) return;
  startSession({
    title: 'Слабое',
    ruleIds: weak,
    total: Math.min(10, Math.max(6, weak.length * 2)),
    hints: false,
    mode: 'weak'
  });
}

/* ---------- session UI ---------- */

function currentAnswerView() {
  const item = session.current;
  const answered = session.answered;
  const fb = session.feedback;
  const reveal = answered && !(fb && fb.deferred);

  if (item.type === 'choice') {
    return `
      <div class="options" role="group" aria-label="Варианты ответа">
        ${item.options.map((opt, i) => {
          let cls = 'option';
          if (answered) {
            if (reveal) {
              if (i === item.answer) cls += ' is-correct';
              if (i === answeredIndex() && i !== item.answer) cls += ' is-wrong';
            } else if (i === answeredIndex()) {
              cls += ' is-chosen';
            }
          }
          return `<button class="${cls}" data-action="choice" data-index="${i}" ${answered ? 'disabled' : ''}>
            <span class="option-key">${String.fromCharCode(65 + i)}</span>
            <span class="option-text">${esc(opt)}</span>
          </button>`;
        }).join('')}
      </div>`;
  }

  const value = answered ? session.answers[session.answers.length - 1].given : '';
  if (answered && item.type === 'gap') return '';
  if (answered) {
    return `<div class="given-answer"><span class="label">Твой ответ</span><span>${esc(value) || '—'}</span></div>`;
  }
  return `
    <div class="answer-row">
      <input id="answer-input" class="text-input" type="text" autocomplete="off" autocapitalize="off"
        spellcheck="false" data-answer-input
        placeholder="Напиши ответ…" aria-label="Ответ">
      <button class="btn" data-action="check">Проверить</button>
    </div>`;
}

function answeredIndex() {
  const last = session.answers[session.answers.length - 1];
  if (!last || last.item.id !== session.current.id) return -1;
  return typeof last.givenIndex === 'number' ? last.givenIndex : -1;
}

function promptView(item) {
  if (item.type === 'gap') {
    const cue = item.hint.includes('(') ? (item.hint.match(/\([^)]*\)/) || [''])[0] : item.hint.split('·')[0].trim();
    const answered = session.answered;
    const answer = answered ? session.answers[session.answers.length - 1].given : '';
    return `
      <div class="gap-sentence">
        <span>${esc(item.before)}</span>
        <span class="gap-blank ${answered ? 'is-filled' : ''}">${answered ? esc(answer) : '…'}</span>
        <span>${esc(item.after)}</span>
      </div>
      <div class="gap-cue label">${esc(cue)}</div>`;
  }
  return `<div class="task-prompt">${esc(item.prompt)}</div>`;
}

function feedbackView() {
  const item = session.current;
  const fb = session.feedback;
  if (!fb) return '';

  if (fb.deferred) {
    return `
      <div class="feedback feedback--neutral">
        <div class="feedback-head"><span class="label">Ответ записан</span></div>
        <p>Режим контрольной: разбор и правильные ответы появятся в конце.</p>
        <div class="controls"><button class="btn" data-action="next">Дальше →</button></div>
      </div>`;
  }

  const correctText = displayAnswer(item);
  const rule = RULES[item.rule];
  const remedial = session.remedialPending === item.rule;

  return `
    <div class="feedback ${fb.correct ? 'feedback--ok' : 'feedback--bad'}">
      <div class="feedback-head">
        <span class="label">${fb.correct ? 'Верно' : 'Ошибка'}</span>
        ${fb.event === 'levelup' ? '<span class="tag tag--accent">Уровень выше</span>' : ''}
        ${fb.event === 'remedial' && !remedial ? '<span class="tag">Повторим правило</span>' : ''}
      </div>
      ${fb.correct ? '' : `<p class="feedback-answer">Правильно: <strong>${esc(correctText)}</strong></p>`}
      <p class="feedback-explain">${esc(item.explain)}</p>
      <div class="feedback-rule"><span class="label">Схема</span><span>${esc(rule.formula)}</span></div>
      <div class="controls">
        <button class="btn" data-action="next">${remedial ? 'Разобрать правило →' : 'Дальше →'}</button>
      </div>
    </div>`;
}

function displayAnswer(item) {
  if (item.type === 'choice') return item.options[item.answer];
  if (item.type === 'gap') return `${item.before}${item.answers[0]}${item.after}`.trim();
  return item.answers[0];
}

function sessionTemplate() {
  const item = session.current;
  if (!item) return '';
  const rule = RULES[item.rule];
  const answeredCount = session.answers.length;
  const correctCount = session.answers.filter((a) => a.correct).length;
  const pct = session.total ? Math.round((answeredCount / session.total) * 100) : 0;
  const inLesson = Boolean(session.lessonTopic);
  const t = inLesson ? topic(session.lessonTopic) : null;
  const activeStep = session.mode === 'guided' ? 'guided' : 'test';

  const shellOpen = inLesson
    ? lessonShell(t, activeStep, '', 'exit-session')
    : `${topbar({ back: true, backAction: 'exit-session' })}<main class="page page--lesson">`;

  const body = `
    <div class="session">
      <div class="session-head">
        <div class="session-title">
          <span class="label">${esc(session.title)}</span>
          <div class="session-meta">
            <span class="tag tag--accent">${modeLabel[session.mode] || session.mode}</span>
            <span class="tag">${answeredCount} / ${session.total}</span>
            <span class="tag">верно ${correctCount}</span>
          </div>
        </div>
        <button class="timer-btn ${session.timerOn ? 'is-on' : ''}" data-action="toggle-control">
          <span class="label">Режим контрольной</span>
          <span class="timer-value" id="session-timer">${session.timerOn ? fmtTime(currentElapsed()) : 'таймер'}</span>
        </button>
      </div>
      ${meter(pct, 'meter--session')}

      <article class="card task-card">
        <div class="card-top">
          <span class="label">${typeLabel[item.type]}</span>
          <span class="tag">${esc(rule.name)}</span>
        </div>
        <p class="task-instruction">${taskInstruction[item.type]}</p>
        ${promptView(item)}
        <div class="task-rule" id="task-rule"><span class="label">Схема</span><span>${esc(rule.formula)}</span></div>
        ${currentAnswerView()}
        ${session.hints && !session.answered ? `
          <div class="hint-row">
            <button class="hint-btn" data-action="hint">Подсказка</button>
            <button class="hint-btn" data-action="show-rule">Покажи правило</button>
          </div>
          <div class="hint-text" id="hint-text" hidden>${esc(item.hint)}</div>` : ''}
        ${session.answered && session.answers[session.answers.length - 1].item.id === item.id
          ? feedbackView()
          : ''}
      </article>
    </div>
  `;

  if (!inLesson) return `${shellOpen}${body}</main>`;
  return shellOpen.replace(/<\/main>$/, `${body}</main>`);
}

function remediationTemplate() {
  const ruleId = session.remedial;
  const rule = RULES[ruleId];
  const t = session.lessonTopic ? topic(session.lessonTopic) : null;
  const shellOpen = t
    ? lessonShell(t, 'guided', '', 'exit-session')
    : `${topbar({ back: true, backAction: 'exit-session' })}<main class="page page--lesson">`;

  const body = `
    <article class="card remediation-card">
      <span class="label">Мини-разбор</span>
      <h2 class="theory-title">${esc(rule.name)}</h2>
      <p class="theory-text">${esc(rule.mini)}</p>
      <div class="big-formula">${esc(rule.formula)}</div>
      <p class="section-note">Сейчас будет задание на шаг проще — чтобы закрепить именно это правило.</p>
      <div class="controls">
        <button class="btn" data-action="remedial-go" data-rule="${ruleId}">Задание проще →</button>
      </div>
    </article>`;

  if (!t) return `${shellOpen}${body}</main>`;
  return shellOpen.replace(/<\/main>$/, `${body}</main>`);
}

/* ---------- guided done ---------- */

function guidedDoneTemplate() {
  const t = topic(session.lessonTopic);
  const correct = session.answers.filter((a) => a.correct).length;
  const total = session.answers.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return lessonShell(t, 'guided', `
    <article class="card finish-card">
      <span class="label">Практика завершена</span>
      <h2 class="theory-title">${correct} из ${total} верно</h2>
      ${meter(pct, 'meter--lg')}
      <p class="theory-text">${pct >= 70
        ? 'Хорошо. Теперь те же задания без подсказок — как на контрольной.'
        : 'Есть над чем поработать. Следующий шаг — проверка без подсказок; ошибки потом можно прогнать отдельно.'}</p>
      <div class="controls">
        <button class="btn btn--ghost" data-action="practice-again">Ещё практика</button>
        <button class="btn" data-action="to-test">К проверке →</button>
      </div>
    </article>
  `);
}

/* ---------- summary ---------- */

function summaryTemplate() {
  const s = session;
  const correct = s.answers.filter((a) => a.correct).length;
  const total = s.answers.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const weak = sessionWeakRules(s);
  const mistakes = s.answers.filter((a) => !a.correct);
  const elapsed = s.timerOn ? currentElapsed() : s.elapsed;

  const mistakesHtml = mistakes.length ? mistakes.map((a) => {
    const item = a.item;
    const rule = RULES[item.rule];
    return `
      <details class="mistake">
        <summary>
          <span class="mistake-q">${esc(item.type === 'gap' ? `${item.before}___${item.after}` : item.prompt)}</span>
          <span class="tag">${esc(rule.name)}</span>
        </summary>
        <div class="mistake-body">
          <p><span class="label">Твой ответ</span> <span class="bad-text">${esc(a.given || '—')}</span></p>
          <p><span class="label">Правильно</span> <span class="ok-text">${esc(displayAnswer(item))}</span></p>
          <p class="mistake-explain">${esc(item.explain)}</p>
        </div>
      </details>`;
  }).join('') : `<p class="theory-text">Ни одной ошибки — отличная работа.</p>`;

  const weakHtml = weak.length ? weak.map((id) => {
    const r = RULES[id];
    const rs = ruleState(progress, id);
    return `
      <div class="rule-row">
        <div class="rule-row-main">
          <span class="rule-name">${esc(r.name)}</span>
          <span class="rule-formula">${esc(r.formula)}</span>
        </div>
        <div class="rule-row-meter">${meter(rs.mastery)}<span class="mono-value">${rs.mastery}%</span></div>
      </div>`;
  }).join('') : `<p class="theory-text">Слабых правил не осталось.</p>`;

  return `
    ${topbar({ back: true })}
    <main class="page page--lesson">
      <article class="card summary-card">
        <div class="card-top">
          <span class="label">${esc(s.title)} · итог</span>
          ${elapsed ? `<span class="tag">${fmtTime(elapsed)}</span>` : ''}
        </div>
        <div class="summary-score">
          <span class="summary-percent">${pct}%</span>
          <span class="summary-ratio">${correct} из ${total} верно</span>
        </div>
        ${meter(pct, 'meter--lg')}
        <div class="summary-actions">
          ${weak.length ? `<button class="btn" data-action="weak-from-summary" data-rules="${weak.join(',')}">Прогнать только слабое</button>` : ''}
          <button class="btn btn--ghost" data-action="home">К урокам</button>
          <button class="btn btn--ghost" data-action="cheatsheet">Шпаргалка</button>
        </div>
      </article>

      <section class="summary-section">
        <div class="section-head">
          <span class="section-num">01</span>
          <h2>Слабые правила</h2>
        </div>
        <div class="rules-group">${weakHtml}</div>
      </section>

      <section class="summary-section">
        <div class="section-head">
          <span class="section-num">02</span>
          <h2>Ошибки</h2>
        </div>
        <div class="mistakes">${mistakesHtml}</div>
      </section>
    </main>`;
}

/* ---------- dialogs ---------- */

function cheatsheetHtml() {
  const groups = TOPICS.map((t) => {
    const rows = ruleIdsForTopic(t.id).map((id) => {
      const r = RULES[id];
      return `
        <div class="cheat-row">
          <div class="cheat-name">${esc(r.name)}</div>
          <div class="cheat-formula">${esc(r.formula)}</div>
          <div class="cheat-example">${esc(r.example)}</div>
        </div>`;
    }).join('');
    return `
      <section class="cheat-group">
        <div class="rules-group-head"><span class="label">${t.num}</span><h3>${esc(t.title)}</h3></div>
        ${rows}
      </section>`;
  }).join('');

  return `
    <div class="cheat-extra">
      <p><strong>Пассив:</strong> be + V3. Время задаёт be, V3 не меняется. Агент — by, только если важен.</p>
      <p><strong>Количество:</strong> some — утверждение, any — вопрос и отрицание, no = not any. many + исчисляемое, much + неисчисляемое. a few / a little = немного, few / little = почти нет.</p>
      <p><strong>Местоимения:</strong> some- в утверждениях, any- в вопросах и отрицаниях, no- с утвердительным глаголом, every- = все. Глагол 3-е лицо ед. ч., прилагательное после (something nice), else сразу после, притяжательное — somebody’s.</p>
    </div>
    ${groups}`;
}

/* ---------- render ---------- */

function render() {
  if (view.name === 'home') {
    app.innerHTML = homeTemplate();
  } else if (view.name === 'lesson') {
    if (view.step === 'theory') app.innerHTML = renderTheory();
    else app.innerHTML = renderBreakdown();
  } else if (view.name === 'session') {
    app.innerHTML = session.remedial ? remediationTemplate() : sessionTemplate();
    const input = document.getElementById('answer-input');
    if (input && !session.answered) {
      setTimeout(() => input.focus({ preventScroll: true }), 30);
    }
  } else if (view.name === 'guided-done') {
    app.innerHTML = guidedDoneTemplate();
  } else if (view.name === 'summary') {
    app.innerHTML = summaryTemplate();
  }
  initReveals();
  startTimerIfNeeded();
}

function initReveals() {
  const nodes = document.querySelectorAll('.reveal');
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nodes.forEach((n) => n.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  nodes.forEach((n, i) => {
    n.style.setProperty('--delay', `${Math.min(i * 70, 300)}ms`);
    io.observe(n);
  });
  setTimeout(() => nodes.forEach((n) => n.classList.add('in')), 1600);
}

/* ---------- actions ---------- */

function startLesson(topicId) {
  view = { name: 'lesson', topic: topicId, step: 'theory', theoryIndex: 0, breakdownIndex: 0 };
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function startGuided() {
  const topicId = session?.lessonTopic || view.topic;
  session = null;
  startSession({
    title: `Практика · ${topic(topicId).title}`,
    topicId,
    total: 8,
    hints: true,
    mode: 'guided',
    lessonTopic: topicId
  });
}

function startTest() {
  const topicId = session?.lessonTopic || view.topic;
  const t = topic(topicId);
  startSession({
    title: `Проверка · ${t.title}`,
    topicId: t.id,
    total: 10,
    hints: false,
    mode: 'test',
    lessonTopic: t.id
  });
}

function exitSession() {
  stopTimer();
  if (session && session.lessonTopic) {
    view = { name: 'lesson', topic: session.lessonTopic, step: 'breakdown', theoryIndex: 0, breakdownIndex: BREAKDOWNS[session.lessonTopic].steps.length - 1 };
    session = null;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else {
    session = null;
    view = { name: 'home' };
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function toggleControl() {
  if (!session) return;
  if (session.timerOn) {
    session.elapsed += Math.floor((Date.now() - session.timerStart) / 1000);
    session.timerStart = null;
    session.timerOn = false;
    session.control = false;
    stopTimer();
  } else {
    session.timerOn = true;
    session.control = true;
    session.timerStart = Date.now();
    startTimerIfNeeded();
  }
  const btn = document.querySelector('.timer-btn');
  if (btn) {
    btn.classList.toggle('is-on', session.timerOn);
    const v = document.getElementById('session-timer');
    if (v) v.textContent = session.timerOn ? fmtTime(currentElapsed()) : 'таймер';
  }
}

function currentElapsed() {
  if (!session) return 0;
  let base = session.elapsed;
  if (session.timerOn && session.timerStart) {
    base += Math.floor((Date.now() - session.timerStart) / 1000);
  }
  return base;
}

function startTimerIfNeeded() {
  if (timerHandle) clearInterval(timerHandle);
  timerHandle = null;
  if (session && session.timerOn) {
    timerHandle = setInterval(() => {
      const el = document.getElementById('session-timer');
      if (el) el.textContent = fmtTime(currentElapsed());
    }, 500);
  }
}

function stopTimer() {
  if (timerHandle) clearInterval(timerHandle);
  timerHandle = null;
}

/* ---------- event wiring ---------- */

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  const item = session?.current;

  switch (action) {
    case 'home':
      if (session) { session = null; stopTimer(); }
      view = { name: 'home' };
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;
    case 'theme':
      progress.theme = progress.theme === 'light' ? 'dark' : 'light';
      saveProgress(progress);
      applyTheme();
      el.textContent = progress.theme === 'light' ? 'Тёмная' : 'Светлая';
      break;
    case 'cheatsheet':
      document.getElementById('cheatsheet').showModal();
      break;
    case 'reset-open':
      document.getElementById('reset-dialog').showModal();
      break;
    case 'start-lesson':
      startLesson(el.dataset.topic);
      break;
    case 'start-exam':
      startSession({
        title: 'Как на контрольной',
        total: 15,
        hints: false,
        mode: 'exam'
      });
      break;
    case 'start-weak':
      startWeakSession();
      break;
    case 'theory-prev':
      view.theoryIndex = Math.max(0, view.theoryIndex - 1);
      render();
      break;
    case 'theory-next':
      view.theoryIndex = Math.min(THEORY[view.topic].length - 1, view.theoryIndex + 1);
      render();
      break;
    case 'to-breakdown':
      view.step = 'breakdown';
      view.breakdownIndex = 0;
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;
    case 'bd-prev':
      view.breakdownIndex = Math.max(0, view.breakdownIndex - 1);
      render();
      break;
    case 'bd-next':
      view.breakdownIndex = Math.min(BREAKDOWNS[view.topic].steps.length - 1, view.breakdownIndex + 1);
      render();
      break;
    case 'to-guided':
      startGuided();
      break;
    case 'to-test':
      startTest();
      break;
    case 'practice-again':
      startGuided();
      break;
    case 'choice':
      submitAnswer(Number(el.dataset.index));
      break;
    case 'check': {
      const input = document.getElementById('answer-input');
      if (!input || !input.value.trim()) {
        input?.focus();
        input?.classList.add('is-shake');
        setTimeout(() => input?.classList.remove('is-shake'), 400);
        return;
      }
      submitAnswer(input.value);
      break;
    }
    case 'hint': {
      const hint = document.getElementById('hint-text');
      if (hint) hint.hidden = !hint.hidden;
      break;
    }
    case 'show-rule': {
      const dock = document.getElementById('task-rule') || document.getElementById('scheme-dock');
      if (dock) {
        dock.scrollIntoView({ behavior: 'smooth', block: 'center' });
        dock.classList.add('is-flash');
        setTimeout(() => dock.classList.remove('is-flash'), 900);
      }
      break;
    }
    case 'next':
      if (session.remedialPending) {
        session.remedial = session.remedialPending;
        session.remedialPending = null;
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        loadTask();
      }
      break;
    case 'remedial-go': {
      const ruleId = el.dataset.rule;
      session.remedial = null;
      session.total += 1;
      loadTask(ruleId, 1);
      break;
    }
    case 'toggle-control':
      toggleControl();
      break;
    case 'weak-from-summary': {
      const ids = el.dataset.rules.split(',').filter(Boolean);
      startSession({
        title: 'Слабое',
        ruleIds: ids,
        total: Math.min(10, Math.max(6, ids.length * 2)),
        hints: false,
        mode: 'weak'
      });
      break;
    }
    case 'exit-session':
      exitSession();
      break;
    default:
      break;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const target = e.target;
  if (target && target.matches && target.matches('[data-answer-input]') && session && !session.answered) {
    e.preventDefault();
    const btn = document.querySelector('[data-action="check"]');
    if (btn) btn.click();
  }
});

/* ---------- boot ---------- */

applyTheme();
document.getElementById('cheatsheet-body').innerHTML = cheatsheetHtml();

document.getElementById('reset-confirm').addEventListener('click', () => {
  resetProgress(progress);
  session = null;
  stopTimer();
  view = { name: 'home' };
  document.getElementById('reset-dialog').close();
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
});

render();
