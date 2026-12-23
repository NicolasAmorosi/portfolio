import { expect, test } from "@playwright/test";

test("copying the email confirms it without moving anything", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const button = page.locator("#contact button");
  const width = (await button.boundingBox())!.width;
  await button.click();
  await expect(button.getByRole("status")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("nicolasamorosi@gmail.com");
  expect((await button.boundingBox())!.width).toBe(width);
});

for (const path of ["/projects/legacy-migration", "/pt/projects/legacy-migration", "/projects/libretto"]) {
  test(`changing the option in the figure of ${path} doesn't move the page`, async ({ page }) => {
    await page.goto(path);
    const heights = new Set<number>();
    for (const option of await page.locator("figure fieldset label").all()) {
      await option.click();
      heights.add((await page.locator("figure:has(fieldset)").boundingBox())!.height);
    }
    expect(heights.size).toBe(1);
  });
}

test("a project opens from its row and goes back to it", async ({ page }) => {
  await page.goto("/");
  await page.locator("#project-himnova-live a").click();
  await expect(page).toHaveURL(/\/projects\/himnova-live$/);
  await page.locator('article a[href$="#project-himnova-live"]').click();
  await expect(page.locator("#project-himnova-live")).toBeInViewport();
});
