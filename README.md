# Unit 7 · Grammar trainer

A single-page grammar trainer for Unit 7: passive voice, quantifiers (wyrażenia ilościowe) and indefinite pronouns (zaimki nieokreślone).

Each topic is a four-step lesson:

1. Theory — short explanations with examples.
2. Breakdown — a worked example, highlighted step by step.
3. Guided practice — hints and the rule scheme always at hand.
4. Test — the same task types without hints, with an optional exam timer.

Progress is stored in `localStorage`. Every rule has its own mastery score. Two mistakes in a row bring back a mini explanation and an easier task; three correct answers in a row unlock a harder one.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The build is a static site in `dist/`.

## Stack

Vite, vanilla JavaScript, plain CSS. No backend.
