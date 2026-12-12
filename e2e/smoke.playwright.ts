import { expect, test } from "@playwright/test";

/**
 * Browser contract for Rumpelkammer (ticket #1197): the page mounts, the
 * attic opens, a round can be given up to reach the reveal, and the layout
 * stays inside a laptop viewport without a horizontal scrollbar.
 */

const LAPTOP = { width: 1280, height: 757 };

test("the attic opens in a real browser", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.setViewportSize(LAPTOP);
  await page.goto("/");

  await expect(page.locator("#root")).not.toBeEmpty();
  await expect(
    page.getByRole("heading", { name: "Rumpelkammer" }),
  ).toBeVisible();
  await expect(page).toHaveTitle(/Rumpelkammer/);
  expect(pageErrors).toEqual([]);
});

test("a round can be opened and given up to reach the reveal", async ({
  page,
}) => {
  await page.setViewportSize(LAPTOP);
  await page.goto("/");

  await page.getByRole("button", { name: "Open the box" }).click();
  await expect(page.getByText("object 1 of 8")).toBeVisible();
  await expect(page.getByLabel("What is it called?")).toBeVisible();

  await page.getByRole("button", { name: "Give up" }).click();
  await expect(page.getByText(/What replaced it:/)).toBeVisible();
  await page.getByRole("button", { name: "Next object" }).click();
  await expect(page.getByText("object 2 of 8")).toBeVisible();
});

test("the layout stays inside the laptop viewport", async ({ page }) => {
  await page.setViewportSize(LAPTOP);
  await page.goto("/");
  await page.getByRole("button", { name: "Open the box" }).click();

  const doc = await page.evaluate(() => {
    const el = document.scrollingElement;
    return {
      scrollWidth: el?.scrollWidth ?? 0,
      innerWidth: window.innerWidth,
    };
  });
  expect(doc.scrollWidth).toBeLessThanOrEqual(doc.innerWidth);

  const card = await page.locator(".card").boundingBox();
  if (!card) throw new Error("the card has no layout box");
  const center = card.x + card.width / 2;
  expect(Math.abs(center - LAPTOP.width / 2)).toBeLessThanOrEqual(1);
});
