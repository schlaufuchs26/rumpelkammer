import { describe, expect, spyOn, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "../frontend";
import { ATTIC_OBJECTS } from "../src/data/objects";
import { pickObjects, ROUNDS_PER_GAME, seededRandom } from "../src/game/engine";

/** The box App will deal, given a frozen clock. */
function dealtBox(seed: number) {
  return pickObjects(
    ATTIC_OBJECTS,
    ROUNDS_PER_GAME,
    seededRandom(seed & 0xffffffff),
  );
}

describe("App", () => {
  test("opens on the rules", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Rumpelkammer" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/three guesses each/i)).toBeInTheDocument();
  });

  test("the first object comes with a description and an empty guess field", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open the box" }));

    expect(screen.getByText("object 1 of 8")).toBeInTheDocument();
    expect(screen.getByLabelText("What is it called?")).toHaveValue("");
    expect(screen.getByText("0 points")).toBeInTheDocument();
  });

  test("a wrong guess costs one of the three attempts", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open the box" }));

    fireEvent.change(screen.getByLabelText("What is it called?"), {
      target: { value: "corkscrew" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guess" }));

    expect(screen.getByRole("status")).toHaveTextContent("2 guesses left");
  });

  test("giving up shows the answer and what replaced it, then deals the next object", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open the box" }));

    fireEvent.click(screen.getByRole("button", { name: "Give up" }));

    expect(screen.getByText("it was")).toBeInTheDocument();
    expect(screen.getByText(/What replaced it:/)).toBeInTheDocument();
    expect(screen.getByText("+0 points")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next object" }));
    expect(screen.getByText("object 2 of 8")).toBeInTheDocument();
  });

  test("a hint appears when asked for and cannot be bought twice", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open the box" }));

    const firstHint = screen.getByRole("button", { name: /Where it lived/ });
    fireEvent.click(firstHint);

    const terms = document.querySelectorAll("dl.hints dt");
    expect(terms.length).toBe(1);
    expect(terms[0]).toHaveTextContent("Where it lived");
    expect(firstHint).toBeDisabled();
  });

  test("naming the object pays 100 points on the first guess", () => {
    const clock = spyOn(Date, "now").mockReturnValue(1_700_000_000_000);
    const first = dealtBox(1_700_000_000_000)[0];
    if (!first) throw new Error("no first object dealt");

    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open the box" }));
    fireEvent.change(screen.getByLabelText("What is it called?"), {
      target: { value: first.name },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guess" }));

    expect(screen.getByText("got it")).toBeInTheDocument();
    expect(screen.getByText("+100 points")).toBeInTheDocument();
    clock.mockRestore();
  });

  test("a hint comes off the round's points", () => {
    const clock = spyOn(Date, "now").mockReturnValue(1_700_000_000_000);
    const first = dealtBox(1_700_000_000_000)[0];
    if (!first) throw new Error("no first object dealt");

    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open the box" }));
    fireEvent.click(screen.getByRole("button", { name: /Where it lived/ }));
    fireEvent.change(screen.getByLabelText("What is it called?"), {
      target: { value: first.name },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guess" }));

    expect(screen.getByText("+85 points")).toBeInTheDocument();
    clock.mockRestore();
  });
});
