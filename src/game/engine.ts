import type { AtticObject } from "../data/objects";

export const ROUNDS_PER_GAME = 8;
export const MAX_GUESSES = 3;
/** Points for a right answer on the first, second and third guess. */
const POINTS_BY_ATTEMPT = [100, 60, 30] as const;
/** Each hint costs a little of the round's points. */
export const HINT_COSTS = [15, 25] as const;

export interface RoundResult {
  id: string;
  name: string;
  points: number;
  solved: boolean;
}

/** Lowercase, punctuation to spaces, collapsed whitespace. */
export function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function singularVariants(normalised: string): string[] {
  const variants = [normalised];
  if (normalised.length > 4 && normalised.endsWith("s")) {
    variants.push(normalised.slice(0, -1));
  }
  return variants;
}

/**
 * A guess counts when it names the object, an alias, or the object's head
 * noun ("scissors" for "grape scissors"): a player who has worked out what
 * the thing does should not lose the round to a missing adjective.
 */
export function matchesGuess(guess: string, item: AtticObject): boolean {
  const guessVariants = singularVariants(normalise(guess)).filter(
    (variant) => variant.length > 0,
  );
  if (guessVariants.length === 0) return false;

  const answers = [item.name, ...item.aliases].map(normalise);
  const answerVariants = answers.flatMap(singularVariants);

  for (const guessVariant of guessVariants) {
    for (const answer of answerVariants) {
      if (guessVariant === answer) return true;
      if (guessVariant.length >= 5 && answer.endsWith(` ${guessVariant}`)) {
        return true;
      }
    }
  }
  return false;
}

/** mulberry32: small, fast, and the same sequence for the same seed. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates over a copy: the pool itself is never reordered. */
export function pickObjects(
  pool: readonly AtticObject[],
  count: number,
  random: () => number,
): AtticObject[] {
  const deck = [...pool];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const at = deck[i];
    const swap = deck[j];
    if (at === undefined || swap === undefined) continue;
    deck[i] = swap;
    deck[j] = at;
  }
  return deck.slice(0, Math.max(0, Math.min(count, deck.length)));
}

/** Points for a right answer given the number of guesses before it. */
export function guessPoints(attempt: number): number {
  if (!Number.isInteger(attempt)) return 0;
  return POINTS_BY_ATTEMPT[attempt] ?? 0;
}

/** Total cost of the first `hintsUsed` hints. */
export function hintTotal(hintsUsed: number): number {
  const used = Math.max(0, Math.min(Math.trunc(hintsUsed), HINT_COSTS.length));
  return HINT_COSTS.slice(0, used).reduce((sum, cost) => sum + cost, 0);
}

/** A round's points; unsolved rounds pay nothing. */
export function roundScore(attempt: number | null, hintsUsed: number): number {
  if (attempt === null) return 0;
  return Math.max(0, guessPoints(attempt) - hintTotal(hintsUsed));
}

export function totalScore(results: readonly RoundResult[]): number {
  return results.reduce((sum, result) => sum + result.points, 0);
}

export function maxScore(rounds: number): number {
  return rounds * (POINTS_BY_ATTEMPT[0] ?? 0);
}

/** A verdict on the total, for the summary screen. */
export function rating(total: number, rounds: number): string {
  const share = maxScore(rounds) === 0 ? 0 : total / maxScore(rounds);
  if (share >= 0.85) return "you have been in this attic before";
  if (share >= 0.6) return "a good eye for a strange tool";
  if (share >= 0.35) return "half of these you have met somewhere";
  if (share > 0) return "the box won this round";
  return "the attic keeps its secrets";
}
