import { describe, expect, test } from "bun:test";
import { ATTIC_OBJECTS } from "../src/data/objects";
import {
  guessPoints,
  HINT_COSTS,
  hintTotal,
  matchesGuess,
  maxScore,
  normalise,
  pickObjects,
  rating,
  roundScore,
  seededRandom,
  totalScore,
} from "../src/game/engine";

const grapeScissors = ATTIC_OBJECTS.find(
  (item) => item.id === "grape-scissors",
);
const bootJack = ATTIC_OBJECTS.find((item) => item.id === "boot-jack");
if (!grapeScissors || !bootJack) throw new Error("test fixtures missing");

describe("normalise", () => {
  test("lowercases, strips punctuation and collapses spaces", () => {
    expect(normalise("  Boot-Jack!  ")).toBe("boot jack");
    expect(normalise("candle   douter")).toBe("candle douter");
    expect(normalise("")).toBe("");
  });
});

describe("matchesGuess", () => {
  test("accepts the name, an alias and any capitalisation", () => {
    expect(matchesGuess("grape scissors", grapeScissors)).toBe(true);
    expect(matchesGuess("Grape Scissors", grapeScissors)).toBe(true);
    expect(matchesGuess("grape shears", grapeScissors)).toBe(true);
    expect(matchesGuess("boot jack", bootJack)).toBe(true);
    expect(matchesGuess("bootjack", bootJack)).toBe(true);
  });

  test("accepts the head noun, so a missing adjective does not cost the round", () => {
    expect(matchesGuess("scissors", grapeScissors)).toBe(true);
    expect(matchesGuess("jack", bootJack)).toBe(false);
  });

  test("tolerates a trailing plural", () => {
    expect(matchesGuess("grape scissor", grapeScissors)).toBe(true);
  });

  test("rejects other objects and empty guesses", () => {
    expect(matchesGuess("boot jack", grapeScissors)).toBe(false);
    expect(matchesGuess("corkscrew", bootJack)).toBe(false);
    expect(matchesGuess("", bootJack)).toBe(false);
    expect(matchesGuess("   ", bootJack)).toBe(false);
  });
});

describe("scoring", () => {
  test("a later guess pays less, never more", () => {
    expect(guessPoints(0)).toBe(100);
    expect(guessPoints(1)).toBe(60);
    expect(guessPoints(2)).toBe(30);
    expect(guessPoints(3)).toBe(0);
    expect(guessPoints(-1)).toBe(0);
    expect(guessPoints(1.5)).toBe(0);
    expect(guessPoints(0)).toBeGreaterThan(guessPoints(1));
    expect(guessPoints(1)).toBeGreaterThan(guessPoints(2));
  });

  test("hints add up in order", () => {
    expect(hintTotal(0)).toBe(0);
    expect(hintTotal(1)).toBe(HINT_COSTS[0] ?? 0);
    expect(hintTotal(2)).toBe((HINT_COSTS[0] ?? 0) + (HINT_COSTS[1] ?? 0));
    expect(hintTotal(9)).toBe((HINT_COSTS[0] ?? 0) + (HINT_COSTS[1] ?? 0));
  });

  test("a round pays its guess minus the hints, and never goes negative", () => {
    expect(roundScore(0, 0)).toBe(100);
    expect(roundScore(0, 1)).toBe(85);
    expect(roundScore(0, 2)).toBe(60);
    expect(roundScore(2, 2)).toBe(0);
    expect(roundScore(null, 0)).toBe(0);
  });

  test("the total is the sum of the rounds", () => {
    const results = [
      { id: "a", name: "a", points: 100, solved: true },
      { id: "b", name: "b", points: 0, solved: false },
      { id: "c", name: "c", points: 45, solved: true },
    ];
    expect(totalScore(results)).toBe(145);
    expect(totalScore([])).toBe(0);
    expect(maxScore(8)).toBe(800);
  });

  test("the verdict answers the total", () => {
    expect(rating(800, 8)).toBe("you have been in this attic before");
    expect(rating(0, 8)).toBe("the attic keeps its secrets");
    expect(rating(400, 8)).not.toBe(rating(800, 8));
    expect(rating(400, 8)).not.toBe(rating(0, 8));
    expect(new Set([0, 100, 300, 500, 700].map((t) => rating(t, 8))).size).toBe(
      5,
    );
  });
});

describe("pickObjects", () => {
  test("returns the requested number without repeats", () => {
    const rounds = pickObjects(ATTIC_OBJECTS, 8, seededRandom(7));
    expect(rounds.length).toBe(8);
    expect(new Set(rounds.map((item) => item.id)).size).toBe(8);
  });

  test("the same seed deals the same box", () => {
    const first = pickObjects(ATTIC_OBJECTS, 8, seededRandom(42));
    const second = pickObjects(ATTIC_OBJECTS, 8, seededRandom(42));
    expect(first.map((item) => item.id)).toEqual(second.map((item) => item.id));
  });

  test("a different seed deals a different box", () => {
    const first = pickObjects(ATTIC_OBJECTS, 8, seededRandom(1)).map(
      (item) => item.id,
    );
    const second = pickObjects(ATTIC_OBJECTS, 8, seededRandom(2)).map(
      (item) => item.id,
    );
    expect(first).not.toEqual(second);
  });

  test("leaves the pool in its original order and caps at its size", () => {
    const before = ATTIC_OBJECTS.map((item) => item.id);
    const all = pickObjects(ATTIC_OBJECTS, 999, seededRandom(3));
    expect(all.length).toBe(ATTIC_OBJECTS.length);
    expect(ATTIC_OBJECTS.map((item) => item.id)).toEqual(before);
  });
});
