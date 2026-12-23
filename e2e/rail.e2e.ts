import { expect, test } from "@playwright/test";

// The rail and the plate exist from 80rem up: a click must mark the item that
// was clicked, not the one below it, and the frame must line up with the header.
test.skip(({ viewport }) => (viewport?.width ?? 0) < 1280, "wide screens only");

for (const [path, keys] of [
  ["/", ["work:libretto", "work:himnova-live", "experience", "stack", "about"]],
  ["/projects/libretto", ["constraints", "hard:0", "hard:2", "result"]],
] as const) {
  test(`clicking the rail on ${path} marks what was clicked`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    for (const key of keys) {
      const link = page.locator(`[data-rail="${key}"]`);
      await link.click();
      await page.waitForTimeout(250);
      await expect(link).toHaveAttribute("aria-current", "location");
    }
  });
}

test("every section of the home page has a plate beside it", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const keys = await page.locator("[data-spy]").evaluateAll((marks) => marks.map((mark) => (mark as HTMLElement).dataset.spy));
  for (const key of keys) {
    await page.evaluate((k) => {
      const top = document.querySelector(`[data-spy="${k}"]`)!.getBoundingClientRect().top;
      window.scrollTo({ top: scrollY + top - innerHeight * 0.38, behavior: "instant" });
    }, key);
    await page.waitForTimeout(60);
    await expect(page.locator(".slide[data-on]"), key).toHaveCount(1);
  }
});

test("the header lines up with the rail and the plate", async ({ page }) => {
  await page.goto("/");
  const edges = await page.evaluate(() => {
    const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
    return { header: box("header .column"), rail: box("main nav"), plate: box("main aside") };
  });
  expect(Math.abs(edges.header.left - edges.rail.left)).toBeLessThanOrEqual(1);
  expect(Math.abs(edges.header.right - edges.plate.right)).toBeLessThanOrEqual(1);
});

test("the timeline lights the role being read, and only that one", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const keys = await page.locator('[data-spy^="experience"]').evaluateAll((marks) => marks.map((mark) => (mark as HTMLElement).dataset.spy!));
  for (const key of keys) {
    await page.evaluate((k) => {
      const top = document.querySelector(`[data-spy="${k}"]`)!.getBoundingClientRect().top;
      window.scrollTo({ top: scrollY + top - innerHeight * 0.38, behavior: "instant" });
    }, key);
    // One bar and one title block, both for the key being read.
    const lit = page.locator(".slide[data-on] [data-lit]");
    await expect(lit, key).toHaveCount(2);
    for (const part of await lit.all()) expect((await part.getAttribute("data-lit-on"))!.split(" "), key).toContain(key);
  }
});
