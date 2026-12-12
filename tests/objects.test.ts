import { describe, expect, test } from "bun:test";
import { ATTIC_OBJECTS, DECOY_NAMES, SUGGESTIONS } from "../src/data/objects";

const answers = ATTIC_OBJECTS.flatMap((item) => [item.name, ...item.aliases]);

describe("attic inventory", () => {
  test("has enough objects for several boxes", () => {
    expect(ATTIC_OBJECTS.length).toBeGreaterThanOrEqual(20);
    expect(new Set(ATTIC_OBJECTS.map((item) => item.id)).size).toBe(
      ATTIC_OBJECTS.length,
    );
  });

  test("every object carries a name, a room, a successor and a story", () => {
    for (const item of ATTIC_OBJECTS) {
      expect(item.name.length).toBeGreaterThan(3);
      expect(item.room.length).toBeGreaterThan(5);
      expect(item.replacedBy.length).toBeGreaterThan(5);
      expect(item.story.length).toBeGreaterThan(80);
      expect(item.description.length).toBeGreaterThan(120);
    }
  });

  // The series' design rule: the surface must not contain the answer.
  test("no description names its own object", () => {
    const offenders: string[] = [];
    for (const item of ATTIC_OBJECTS) {
      const text = item.description.toLowerCase();
      for (const answer of [item.name, ...item.aliases]) {
        if (text.includes(answer.toLowerCase())) {
          offenders.push(`${item.id} contains "${answer}"`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  test("decoys never collide with an answer", () => {
    const lowerAnswers = new Set(answers.map((name) => name.toLowerCase()));
    const clashes = DECOY_NAMES.filter((name) =>
      lowerAnswers.has(name.toLowerCase()),
    );
    expect(clashes).toEqual([]);
  });

  test("the suggestion list offers every answer and no duplicates", () => {
    for (const name of ATTIC_OBJECTS.map((item) => item.name)) {
      expect(SUGGESTIONS).toContain(name);
    }
    expect(new Set(SUGGESTIONS).size).toBe(SUGGESTIONS.length);
    expect(SUGGESTIONS.length).toBeGreaterThan(ATTIC_OBJECTS.length * 3);
  });
});
