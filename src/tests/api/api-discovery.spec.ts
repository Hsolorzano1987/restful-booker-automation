import { test } from "@playwright/test";

test("Open application", async ({ page }) => {
  await page.goto("/");

  //await page.pause();
});
