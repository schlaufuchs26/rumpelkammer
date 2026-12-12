import { type FormEvent, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ATTIC_OBJECTS,
  type AtticObject,
  SUGGESTIONS,
} from "./src/data/objects";
import {
  HINT_COSTS,
  MAX_GUESSES,
  matchesGuess,
  maxScore,
  pickObjects,
  ROUNDS_PER_GAME,
  type RoundResult,
  rating,
  roundScore,
  seededRandom,
  totalScore,
} from "./src/game/engine";

type Phase = "intro" | "playing" | "revealed" | "summary";

const HINT_LABELS = ["Where it lived", "What replaced it"] as const;

function freshRounds(): AtticObject[] {
  return pickObjects(
    ATTIC_OBJECTS,
    ROUNDS_PER_GAME,
    seededRandom(Date.now() & 0xffffffff),
  );
}

export function App() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [rounds, setRounds] = useState<AtticObject[]>([]);
  const [index, setIndex] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [hints, setHints] = useState(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [results, setResults] = useState<RoundResult[]>([]);
  const [lastPoints, setLastPoints] = useState(0);

  const item = rounds[index];
  const score = totalScore(results);

  function start() {
    setRounds(freshRounds());
    setIndex(0);
    setWrong(0);
    setHints(0);
    setGuess("");
    setMessage("");
    setResults([]);
    setLastPoints(0);
    setPhase("playing");
  }

  function finish(solved: boolean) {
    if (!item) return;
    const points = solved ? roundScore(wrong, hints) : 0;
    setLastPoints(points);
    setResults((previous) => [
      ...previous,
      { id: item.id, name: item.name, points, solved },
    ]);
    setPhase("revealed");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!item || phase !== "playing") return;
    if (guess.trim().length === 0) return;

    if (matchesGuess(guess, item)) {
      finish(true);
      return;
    }

    const attempts = wrong + 1;
    setWrong(attempts);
    setGuess("");
    if (attempts >= MAX_GUESSES) {
      finish(false);
      return;
    }
    const left = MAX_GUESSES - attempts;
    setMessage(`Not that. ${left} ${left === 1 ? "guess" : "guesses"} left.`);
  }

  function next() {
    const following = index + 1;
    if (following >= rounds.length) {
      setPhase("summary");
      return;
    }
    setIndex(following);
    setWrong(0);
    setHints(0);
    setGuess("");
    setMessage("");
    setPhase("playing");
  }

  return (
    <main className="app">
      <header className="masthead">
        <h1>Rumpelkammer</h1>
        <p className="tagline">
          Eight things out of an attic box, and no idea what half of them are
          for.
        </p>
      </header>

      {phase === "intro" && (
        <section className="card">
          <p className="description">
            Every card describes one household object the way a catalogue of
            1900 would have sold it: the material, the shape, the size, what
            your hands do with it. The name is the answer.
          </p>
          <ul className="rules">
            <li>Eight objects per box, three guesses each.</li>
            <li>First guess 100 points, second 60, third 30.</li>
            <li>
              Two hints per object: where it lived costs 15, what replaced it
              costs 25.
            </li>
          </ul>
          <button type="button" className="primary" onClick={start}>
            Open the box
          </button>
        </section>
      )}

      {phase === "playing" && item && (
        <section className="card">
          <div className="meta">
            <span>
              object {index + 1} of {rounds.length}
            </span>
            <span>{score} points</span>
          </div>
          <p className="description">{item.description}</p>

          <dl className="hints">
            {hints > 0 && (
              <div>
                <dt>{HINT_LABELS[0]}</dt>
                <dd>{item.room}</dd>
              </div>
            )}
            {hints > 1 && (
              <div>
                <dt>{HINT_LABELS[1]}</dt>
                <dd>{item.replacedBy}</dd>
              </div>
            )}
          </dl>

          <form className="guess" onSubmit={submit}>
            <label htmlFor="guess">What is it called?</label>
            <div className="row">
              <input
                id="guess"
                name="guess"
                list="attic-names"
                autoComplete="off"
                placeholder="type the name"
                value={guess}
                onChange={(event) => setGuess(event.target.value)}
              />
              <button type="submit" className="primary">
                Guess
              </button>
            </div>
            <datalist id="attic-names">
              {SUGGESTIONS.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </form>

          <p className="feedback" role="status">
            {message}
          </p>

          <div className="controls">
            {HINT_LABELS.map((label, position) => (
              <button
                key={label}
                type="button"
                className="ghost"
                disabled={hints > position}
                onClick={() => setHints(Math.max(hints, position + 1))}
              >
                {label} (−{HINT_COSTS[position]})
              </button>
            ))}
            <button
              type="button"
              className="ghost"
              onClick={() => finish(false)}
            >
              Give up
            </button>
          </div>
        </section>
      )}

      {phase === "revealed" && item && (
        <section className="card">
          <div className="meta">
            <span>{lastPoints > 0 ? "got it" : "it was"}</span>
            <span>+{lastPoints} points</span>
          </div>
          <h2>{item.name}</h2>
          <p className="description">{item.story}</p>
          <p className="replaced">
            <strong>What replaced it:</strong> {item.replacedBy}.
          </p>
          <button type="button" className="primary" onClick={next}>
            {index + 1 >= rounds.length ? "See the total" : "Next object"}
          </button>
        </section>
      )}

      {phase === "summary" && (
        <section className="card">
          <div className="meta">
            <span>the box is empty</span>
            <span>
              {score} of {maxScore(rounds.length)}
            </span>
          </div>
          <p className="verdict">{rating(score, rounds.length)}</p>
          <ol className="summary">
            {results.map((result, position) => (
              <li key={result.id}>
                <span className="index">{position + 1}</span>
                <span>{result.name}</span>
                <span className={result.solved ? "points" : "points none"}>
                  {result.points}
                </span>
              </li>
            ))}
          </ol>
          <button type="button" className="primary" onClick={start}>
            Fill another box
          </button>
        </section>
      )}
    </main>
  );
}

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(<App />);
}
