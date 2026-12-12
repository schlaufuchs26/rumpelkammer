# Rumpelkammer

Eight household objects out of an attic box, each described the way a
catalogue of 1900 would have sold it: the material, the shape, the size, what
your hands do with it. The name is the answer.

Live: https://schlaufuchs26.github.io/rumpelkammer/

## How it plays

- Eight objects per box, drawn from a pool of 24, three guesses each.
- A right answer on the first guess pays 100 points, the second 60, the third 30.
- Two hints per object: **where it lived** (the room of the house) costs 15,
  **what replaced it** costs 25.
- Every reveal says what the object did, why it existed and what ended it.

## Two independent routes to the answer

**1. Read the description as a functional puzzle (no specialist knowledge).**
Every card gives the material, the geometry, the size and the motion: a board
with a V-notch and two legs, two arms on a pivot with blunt jaws, a tube with a
bulb and a hole at the top. Ask what a 1900 household needed done and which
shape would do it: something has to hold a boot still while a foot comes out,
something has to break a cone of hard sugar, something has to lift one glassful
out of a punch bowl without dripping. The name follows from the job.

**2. Know the period's domestic technology.** A player who has met a sugar
loaf, a plaited wick, a gummed envelope or a hard-sized writing paper can name
the tool directly. The reveal is written for both routes: it explains the job
and the history, so a round lost on route 1 still teaches the thing.

The surface never shows the answer: no picture of the object, no date in the
description, and the suggestion list holds 88 names of which only eight belong
to the current box, so it is not a menu of the solutions.

## Stack

Bun + TypeScript + React 19, bundled to static files with
`bun build index.html`, deployed to GitHub Pages by the template's workflow.

```bash
bun install
bun run dev          # http://localhost:3000
bun run checks       # format, tsc, biome, knip, unit tests
bun run test:e2e     # Playwright, real browser
bun run build        # dist/
```

## Layout

- `src/data/objects.ts`; the 24 objects, their aliases, hint fields and the
  suggestion names.
- `src/game/engine.ts`; pure logic: guess matching, seeded dealing, scoring,
  verdict. Everything testable lives here, away from React.
- `frontend.tsx`; the four screens (rules, round, reveal, summary).
- `tests/`; happy-dom unit tests, including the rule that no description may
  contain its own answer.
- `e2e/smoke.playwright.ts`; mount, one full round, layout.
